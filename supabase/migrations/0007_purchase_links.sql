-- Přijato: při koupi se zadá e-mail dítěte a e-maily rodičů, kteří uvidí jeho pokrok. Účty se propojí samy:
-- po zaplacení (pokud dítě už účet má), nebo hned při prvním přihlášení dítěte. Propojení vždy potvrzuje druhá strana jedním kliknutím.

alter table public.subscriptions
  add column parent_emails text[] not null default '{}' check (cardinality(parent_emails) <= 3),
  add column links_done boolean not null default false;
update public.subscriptions set links_done = true;   -- staré platby nic zakládat nemají

drop function public.pay_invite(uuid, text);

-- Vnitřní: založí čekající pozvánky z nezpracovaných plateb dítěte. Nic nepřijímá, jen nabízí.
create function public._claim_links(p_child uuid) returns int
language plpgsql security definer set search_path = '' as $$
declare s record; kid_email text; pe text; payer_email text; n int := 0;
begin
  select lower(u.email) into kid_email from auth.users u where u.id = p_child and u.email_confirmed_at is not null;
  if kid_email is null or not exists (select 1 from public.profiles where id = p_child and role = 'zak') then return 0; end if;
  for s in select * from public.subscriptions
            where status = 'active' and not links_done
              and (beneficiary_id = p_child or (beneficiary_id is null and beneficiary_email = kid_email)) for update loop
    select lower(u.email) into payer_email from auth.users u where u.id = s.payer_id;
    -- platící rodič nabídne dítěti propojení
    if s.payer_id <> p_child and exists (select 1 from public.profiles where id = s.payer_id and role = 'rodic')
       and not exists (select 1 from public.guardian_links where parent_id = s.payer_id and state <> 'revoked' and (child_id = p_child or invited_email = kid_email)) then
      insert into public.guardian_links (parent_id, invited_email, initiated_by) values (s.payer_id, kid_email, 'parent'); n := n + 1;
    end if;
    -- dítě nabídne propojení dalším rodičům z koupě
    foreach pe in array s.parent_emails loop
      pe := lower(trim(pe));
      if pe is distinct from payer_email and pe <> kid_email
         and not exists (select 1 from public.guardian_links where child_id = p_child and state = 'pending' and invited_email = pe)
         and not exists (select 1 from public.guardian_links l join auth.users u on u.id = l.parent_id
                          where l.child_id = p_child and l.state = 'active' and lower(u.email) = pe) then
        insert into public.guardian_links (child_id, invited_email, initiated_by) values (p_child, pe, 'child'); n := n + 1;
      end if;
    end loop;
    update public.subscriptions set links_done = true where id = s.id;
  end loop;
  return n;
end $$;
revoke all on function public._claim_links(uuid) from public, anon, authenticated, service_role;

-- Dítě po přihlášení: vyzvedne propojení z plateb na jeho e-mail
create function public.claim_my_purchase_links() returns int
language sql security definer set search_path = '' as $$ select public._claim_links(auth.uid()); $$;
revoke all on function public.claim_my_purchase_links() from public, anon;
grant execute on function public.claim_my_purchase_links() to authenticated;

-- Webhook po platbě: když dítě už účet má, propojení se založí hned (jen service_role)
create function public.claim_links_for_payment(p_payment text) returns int
language plpgsql security definer set search_path = '' as $$
declare s public.subscriptions; kid uuid;
begin
  select * into s from public.subscriptions where provider_payment_id = p_payment;
  if s.id is null then return 0; end if;
  kid := coalesce(s.beneficiary_id, (select u.id from auth.users u where lower(u.email) = s.beneficiary_email limit 1));
  if kid is null then return 0; end if;
  return public._claim_links(kid);
end $$;
revoke all on function public.claim_links_for_payment(text) from public, anon, authenticated;
grant execute on function public.claim_links_for_payment(text) to service_role;
