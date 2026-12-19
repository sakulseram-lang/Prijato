-- Přijato: rodič zaplatí balíček na e-mail dítěte, i když dítě ještě nemá účet. Dítě se přihlásí tímto e-mailem a má odemčeno.
-- Dál: pozvánka je idempotentní, po platbě se dítěti založí čekající pozvánka k propojení a pár drobných zpřísnění práv.

alter table public.subscriptions alter column beneficiary_id drop not null;
alter table public.subscriptions add column beneficiary_email text check (beneficiary_email is null or (beneficiary_email = lower(beneficiary_email) and char_length(beneficiary_email) <= 200));
alter table public.subscriptions add constraint subscriptions_has_beneficiary check (beneficiary_id is not null or beneficiary_email is not null);
create index subscriptions_beneficiary_email on public.subscriptions (beneficiary_email) where status = 'active' and beneficiary_email is not null;

-- Ověřený e-mail přihlášeného (jinak null)
create function public.my_email() returns text
language sql stable security definer set search_path = '' as $$
  select lower(u.email) from auth.users u where u.id = auth.uid() and u.email_confirmed_at is not null;
$$;
revoke all on function public.my_email() from public, anon;
grant execute on function public.my_email() to authenticated;

create or replace function public.entitled(sub text) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.subscriptions s
                 where s.status = 'active' and s.valid_until >= current_date
                   and (s.beneficiary_id = auth.uid() or (s.beneficiary_id is null and s.beneficiary_email = public.my_email()))
                   and (s.plan = 'komplet' or s.plan = case sub when 'ma' then 'matematika' when 'cz' then 'cestina' end));
$$;

-- Můj aktivní balíček (podle účtu i podle e-mailu), pro stránku účtu
create function public.my_subscription() returns table (plan text, valid_until date)
language sql stable security definer set search_path = '' as $$
  select s.plan, s.valid_until from public.subscriptions s
   where s.status = 'active' and s.valid_until >= current_date
     and (s.beneficiary_id = auth.uid() or (s.beneficiary_id is null and s.beneficiary_email = public.my_email()))
   order by s.paid_at desc limit 1;
$$;
revoke all on function public.my_subscription() from public, anon;
grant execute on function public.my_subscription() to authenticated;

drop policy subs_select on public.subscriptions;
create policy subs_select on public.subscriptions for select to authenticated
  using (payer_id = auth.uid() or beneficiary_id = auth.uid() or (beneficiary_id is null and beneficiary_email = public.my_email()));

-- Pozvánka e-mailem už nevytváří duplicity: stejná čekající pozvánka se jen vrátí
create or replace function public.invite_by_email(p_email text) returns uuid
language plpgsql security definer set search_path = '' as $$
declare
  me uuid := auth.uid(); my_role text; em text := lower(trim(p_email)); link uuid;
begin
  if me is null then raise exception 'Nepřihlášen'; end if;
  if em !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' then raise exception 'Neplatný e-mail'; end if;
  select role into my_role from public.profiles where id = me;
  select id into link from public.guardian_links
   where state = 'pending' and invited_email = em and (parent_id = me or child_id = me) limit 1;
  if link is not null then return link; end if;
  if (select count(*) from public.guardian_links where state = 'pending'
        and (parent_id = me or child_id = me) and created_at > now() - interval '1 day') >= 5 then
    raise exception 'Moc pozvánek. Zkus to zítra.';
  end if;
  insert into public.guardian_links (parent_id, child_id, invited_email, initiated_by)
  values (case when my_role = 'rodic' then me end, case when my_role = 'zak' then me end, em,
          case when my_role = 'rodic' then 'parent' else 'child' end)
  returning id into link;
  return link;
end $$;

-- Po zaplacení rodičem: dítěti založí čekající pozvánku k propojení (jen service_role, volá webhook).
-- Vrací true, když se vytvořila nová pozvánka; false, když už jsou propojení nebo pozvánka existuje.
create function public.pay_invite(p_payer uuid, p_email text) returns boolean
language plpgsql security definer set search_path = '' as $$
declare em text := lower(trim(p_email)); kid uuid;
begin
  if not exists (select 1 from public.profiles where id = p_payer and role = 'rodic') then return false; end if;
  select u.id into kid from auth.users u where lower(u.email) = em limit 1;
  if kid is not null and exists (select 1 from public.guardian_links where parent_id = p_payer and child_id = kid and state = 'active') then return false; end if;
  if exists (select 1 from public.guardian_links where parent_id = p_payer and invited_email = em and state = 'pending') then return false; end if;
  insert into public.guardian_links (parent_id, invited_email, initiated_by) values (p_payer, em, 'parent');
  return true;
end $$;
revoke all on function public.pay_invite(uuid, text) from public, anon, authenticated;
grant execute on function public.pay_invite(uuid, text) to service_role;

-- Zpřísnění: tyto tabulky čte a zapisuje jen server / funkce, ne přímo anon (RLS už je zamykala, teď to platí i na úrovni práv)
revoke all on public.progress, public.parent_leads from anon;
revoke all on public.parent_leads from authenticated;
alter function public.touch_progress() set search_path = '';
