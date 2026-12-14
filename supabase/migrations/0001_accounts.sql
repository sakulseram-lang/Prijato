-- Přijato: účty, role, propojení rodič–dítě, souhlasy, předplatné.
-- Zásady: každá tabulka má zapnuté RLS; zápisy citlivých věcí jen přes funkce (security definer),
-- nikdy přímým INSERT/UPDATE z prohlížeče. Platby zapisuje jen service_role (webhook).

-- ---------- profily ----------
create table public.profiles (
  id          uuid primary key references auth.users (id) on delete cascade,
  role        text not null check (role in ('zak', 'rodic')),
  name        text not null default '' check (char_length(name) <= 60),
  under_15    boolean not null default false,       -- žák mladší 15 let: nutný souhlas rodiče
  news_opt_in boolean not null default false,
  created_at  timestamptz not null default now()
);
alter table public.profiles enable row level security;

-- ---------- souhlasy (append-only) ----------
create table public.consents (
  id        uuid primary key default gen_random_uuid(),
  user_id   uuid not null references public.profiles (id) on delete cascade,
  kind      text not null check (kind in ('gdpr', 'terms', 'parent_consent')),
  version   text not null,                              -- verze znění textu, ke kterému se souhlasilo
  given_by  uuid references public.profiles (id),       -- u parent_consent: rodič, který souhlas dal
  given_at  timestamptz not null default now()
);
create index on public.consents (user_id, kind);
alter table public.consents enable row level security;

-- ---------- propojení rodič–dítě ----------
create table public.guardian_links (
  id            uuid primary key default gen_random_uuid(),
  parent_id     uuid references public.profiles (id) on delete cascade,
  child_id      uuid references public.profiles (id) on delete cascade,
  invited_email text,                                   -- pozvánka e-mailem: druhá strana ještě není známá
  initiated_by  text not null check (initiated_by in ('parent', 'child')),
  state         text not null default 'pending' check (state in ('pending', 'active', 'revoked')),
  created_at    timestamptz not null default now(),
  accepted_at   timestamptz,
  check (parent_id is not null or child_id is not null),
  check (parent_id is distinct from child_id),
  check (state <> 'active' or (parent_id is not null and child_id is not null))
);
create unique index guardian_links_pair on public.guardian_links (parent_id, child_id) where state <> 'revoked' and parent_id is not null and child_id is not null;
create index on public.guardian_links (child_id) where state = 'active';
create index on public.guardian_links (lower(invited_email)) where state = 'pending';
alter table public.guardian_links enable row level security;

create table public.link_codes (
  user_id    uuid primary key references public.profiles (id) on delete cascade,
  code       text not null unique check (code ~ '^[A-Z]{4}-[0-9]{4}$'),
  expires_at timestamptz not null
);
alter table public.link_codes enable row level security;

create table public.link_attempts (        -- omezení hádání kódů
  user_id uuid not null references public.profiles (id) on delete cascade,
  at      timestamptz not null default now()
);
create index on public.link_attempts (user_id, at);
alter table public.link_attempts enable row level security;

-- ---------- předplatné ----------
create table public.subscriptions (
  id                  uuid primary key default gen_random_uuid(),
  payer_id            uuid not null references public.profiles (id),
  beneficiary_id      uuid not null references public.profiles (id),   -- komu patří přístup (dítě, nebo sám plátce)
  plan                text not null check (plan in ('matematika', 'cestina', 'komplet')),
  provider            text not null default 'stripe',
  provider_payment_id text not null unique,
  status              text not null default 'active' check (status in ('active', 'refunded')),
  paid_at             timestamptz not null default now(),
  valid_until         date not null,                                   -- do kdy platí (konec sezóny přijímaček)
  guarantee_until     timestamptz not null                             -- do kdy lze vrátit peníze ([14] dní)
);
create index on public.subscriptions (beneficiary_id) where status = 'active';
alter table public.subscriptions enable row level security;

create table public.payment_events (       -- idempotentní log webhooků, jen service_role
  provider_event_id text primary key,
  payload           jsonb not null,
  received_at       timestamptz not null default now(),
  processed_at      timestamptz
);
alter table public.payment_events enable row level security;

-- ---------- pomocné funkce ----------
create function public.is_guardian(child uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.guardian_links l
                 where l.parent_id = auth.uid() and l.child_id = child and l.state = 'active');
$$;

create function public.has_parent_consent(child uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select not p.under_15 or exists (
    select 1 from public.consents c
    join public.guardian_links l on l.parent_id = c.given_by and l.child_id = c.user_id and l.state = 'active'
    where c.user_id = child and c.kind = 'parent_consent')
  from public.profiles p where p.id = child;
$$;

-- Má přihlášený uživatel aktivní balíček? sub: 'ma' (matematika) nebo 'cz' (čeština)
create function public.entitled(sub text) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.subscriptions s
                 where s.beneficiary_id = auth.uid() and s.status = 'active' and s.valid_until >= current_date
                   and (s.plan = 'komplet' or s.plan = case sub when 'ma' then 'matematika' when 'cz' then 'cestina' end));
$$;

-- ---------- založení profilu při registraci ----------
create function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = '' as $$
declare
  meta jsonb := coalesce(new.raw_user_meta_data, '{}'::jsonb);
  r text := case meta->>'role' when 'rodic' then 'rodic' else 'zak' end;
  v text := nullif(meta->>'accepted_terms_version', '');
begin
  insert into public.profiles (id, role, name, under_15, news_opt_in)
  values (new.id, r, left(coalesce(meta->>'name', ''), 60),
          r = 'zak' and coalesce((meta->>'under_15')::boolean, false),
          coalesce((meta->>'news_opt_in')::boolean, false));
  if v is not null then
    insert into public.consents (user_id, kind, version) values (new.id, 'gdpr', v), (new.id, 'terms', v);
  end if;
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

-- ---------- propojení: funkce volané z aplikace ----------
create function public.new_link_code() returns text
language plpgsql security definer set search_path = '' as $$
declare
  me uuid := auth.uid();
  letters constant text := 'ABCDEFGHJKLMNPQRSTUVWXYZ';
  b bytea; c text;
begin
  if me is null then raise exception 'Nepřihlášen'; end if;
  loop
    b := decode(replace(gen_random_uuid()::text, '-', ''), 'hex');      -- kryptograficky silná náhoda
    c := substr(letters, 1 + get_byte(b, 0) % 24, 1) || substr(letters, 1 + get_byte(b, 1) % 24, 1)
      || substr(letters, 1 + get_byte(b, 2) % 24, 1) || substr(letters, 1 + get_byte(b, 3) % 24, 1)
      || '-' || lpad(((get_byte(b, 4) * 256 + get_byte(b, 5)) % 10000)::text, 4, '0');
    begin
      insert into public.link_codes (user_id, code, expires_at) values (me, c, now() + interval '7 days')
      on conflict (user_id) do update set code = excluded.code, expires_at = excluded.expires_at;
      return c;
    exception when unique_violation then null;   -- kód už existuje, zkusíme jiný
    end;
  end loop;
end $$;

create function public.redeem_link_code(p_code text) returns uuid
language plpgsql security definer set search_path = '' as $$
declare
  me uuid := auth.uid();
  my_role text; owner_id uuid; owner_role text; link uuid; par uuid; kid uuid;
begin
  if me is null then raise exception 'Nepřihlášen'; end if;
  if (select count(*) from public.link_attempts where user_id = me and at > now() - interval '1 hour') >= 10 then
    raise exception 'Moc pokusů. Zkus to za hodinu.';
  end if;
  insert into public.link_attempts (user_id) values (me);
  select c.user_id into owner_id from public.link_codes c where c.code = upper(trim(p_code)) and c.expires_at > now();
  select role into my_role from public.profiles where id = me;
  -- Neplatný kód: vracíme null, NE výjimku. Výjimka by vrátila zpět i zápis pokusu a limit by nešel naplnit.
  if owner_id is null or owner_id = me then return null; end if;
  select role into owner_role from public.profiles where id = owner_id;
  if owner_role = my_role then return null; end if;   -- rodič s rodičem ani žák se žákem
  par := case when my_role = 'rodic' then me else owner_id end;
  kid := case when my_role = 'zak' then me else owner_id end;
  insert into public.guardian_links (parent_id, child_id, initiated_by, state, accepted_at)
  values (par, kid, case when owner_role = 'rodic' then 'parent' else 'child' end, 'active', now())
  on conflict (parent_id, child_id) where state <> 'revoked' and parent_id is not null and child_id is not null
  do update set state = 'active', accepted_at = now(), invited_email = null
  returning id into link;
  delete from public.link_codes where user_id = owner_id;       -- kód je jednorázový
  return link;
end $$;

create function public.invite_by_email(p_email text) returns uuid
language plpgsql security definer set search_path = '' as $$
declare
  me uuid := auth.uid(); my_role text; em text := lower(trim(p_email)); link uuid;
begin
  if me is null then raise exception 'Nepřihlášen'; end if;
  if em !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' then raise exception 'Neplatný e-mail'; end if;
  if (select count(*) from public.guardian_links where state = 'pending'
        and (parent_id = me or child_id = me) and created_at > now() - interval '1 day') >= 5 then
    raise exception 'Moc pozvánek. Zkus to zítra.';
  end if;
  select role into my_role from public.profiles where id = me;
  insert into public.guardian_links (parent_id, child_id, invited_email, initiated_by)
  values (case when my_role = 'rodic' then me end, case when my_role = 'zak' then me end, em,
          case when my_role = 'rodic' then 'parent' else 'child' end)
  returning id into link;
  return link;    -- odpověď nikdy neprozradí, zda e-mail už má účet
end $$;

-- Pozvánky čekající na mě (podle ověřeného e-mailu v přihlášení)
create function public.my_pending_invites() returns table (link_id uuid, initiated_by text, initiator_name text)
language sql stable security definer set search_path = '' as $$
  select l.id, l.initiated_by, p.name
  from public.guardian_links l
  join public.profiles p on p.id = coalesce(l.parent_id, l.child_id)
  join auth.users u on u.id = auth.uid() and u.email_confirmed_at is not null and lower(u.email) = l.invited_email
  where l.state = 'pending';
$$;

create function public.accept_link(p_link uuid) returns void
language plpgsql security definer set search_path = '' as $$
declare me uuid := auth.uid(); my_role text; l public.guardian_links;
begin
  if me is null then raise exception 'Nepřihlášen'; end if;
  select role into my_role from public.profiles where id = me;
  select * into l from public.guardian_links where id = p_link and state = 'pending';
  if l.id is null or not exists (select 1 from public.my_pending_invites() i where i.link_id = p_link) then
    raise exception 'Pozvánka neexistuje';
  end if;
  if (my_role = 'rodic' and l.parent_id is not null) or (my_role = 'zak' and l.child_id is not null) then
    raise exception 'Pozvánka neexistuje';
  end if;
  update public.guardian_links
     set parent_id = coalesce(parent_id, case when my_role = 'rodic' then me end),
         child_id  = coalesce(child_id,  case when my_role = 'zak' then me end),
         state = 'active', accepted_at = now(), invited_email = null
   where id = p_link;
end $$;

create function public.revoke_link(p_link uuid) returns void
language sql security definer set search_path = '' as $$
  update public.guardian_links set state = 'revoked'
   where id = p_link and state <> 'revoked' and (parent_id = auth.uid() or child_id = auth.uid());
$$;

-- Rodič potvrdí souhlas za dítě mladší 15 let
create function public.give_parent_consent(p_child uuid, p_version text) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not public.is_guardian(p_child) then raise exception 'Nejste propojeni s tímto dítětem'; end if;
  insert into public.consents (user_id, kind, version, given_by) values (p_child, 'parent_consent', p_version, auth.uid());
end $$;

-- ---------- RLS politiky ----------
create policy profiles_select on public.profiles for select to authenticated
  using (id = auth.uid() or public.is_guardian(id)
         or exists (select 1 from public.guardian_links l where l.child_id = auth.uid() and l.parent_id = profiles.id and l.state = 'active'));
create policy profiles_update on public.profiles for update to authenticated using (id = auth.uid()) with check (id = auth.uid());

create policy consents_select on public.consents for select to authenticated using (user_id = auth.uid() or public.is_guardian(user_id));
-- insert/update/delete jen přes funkce; souhlasy se nemažou

create policy links_select on public.guardian_links for select to authenticated using (parent_id = auth.uid() or child_id = auth.uid());
create policy codes_select on public.link_codes for select to authenticated using (user_id = auth.uid());

create policy subs_select on public.subscriptions for select to authenticated using (payer_id = auth.uid() or beneficiary_id = auth.uid());
-- link_attempts, payment_events: žádná politika = nikdo kromě service_role

-- ---------- oprávnění ----------
revoke all on all tables in schema public from anon, authenticated;
revoke all on all functions in schema public from public, anon, authenticated;
grant select on public.profiles, public.consents, public.guardian_links, public.link_codes, public.subscriptions to authenticated;
grant update (name, news_opt_in) on public.profiles to authenticated;
grant execute on function public.is_guardian(uuid), public.has_parent_consent(uuid), public.entitled(text),
  public.new_link_code(), public.redeem_link_code(text), public.invite_by_email(text), public.my_pending_invites(),
  public.accept_link(uuid), public.revoke_link(uuid), public.give_parent_consent(uuid, text) to authenticated;
