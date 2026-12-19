-- Platba rodiče na e-mail dítěte bez účtu, claim po přihlášení, pozvánky bez duplicit. Navazuje na 10_rls.sql (funkce t.*).
do $$
declare
  rod uuid := '00000000-0000-0000-0000-000000000b01'; zak uuid := '00000000-0000-0000-0000-000000000b02'; kid uuid := '00000000-0000-0000-0000-000000000b03'; cizi uuid := '00000000-0000-0000-0000-000000000b04';
  l1 uuid; l2 uuid;
begin
  insert into auth.users (id, email, email_confirmed_at, raw_user_meta_data) values
    (rod, 'rodic.b@x.cz', now(), '{"role":"rodic"}'), (zak, 'zak.b@x.cz', now(), '{"role":"zak"}'), (cizi, 'cizi.b@x.cz', now(), '{"role":"zak"}');
  -- rodič zaplatil na e-mail Kid.B@x.cz (ještě bez účtu)
  insert into public.subscriptions (payer_id, beneficiary_email, plan, provider_payment_id, valid_until, guarantee_until)
  values (rod, 'kid.b@x.cz', 'komplet', 'pi_b1', current_date + 50, now() + interval '7 days');
  perform t.fails($q$insert into public.subscriptions (payer_id, plan, provider_payment_id, valid_until, guarantee_until) values ('00000000-0000-0000-0000-000000000b01','komplet','pi_b2', current_date, now())$q$, 'platba bez příjemce', 'subscriptions_has_beneficiary');
  perform t.fails($q$insert into public.subscriptions (payer_id, beneficiary_email, plan, provider_payment_id, valid_until, guarantee_until) values ('00000000-0000-0000-0000-000000000b01','Velke@X.cz','komplet','pi_b3', current_date, now())$q$, 'e-mail musí být malými písmeny', 'check');
  -- dítě se zaregistruje později
  insert into auth.users (id, email, email_confirmed_at, raw_user_meta_data) values (kid, 'Kid.B@x.cz', now(), '{"role":"zak"}');
  perform t.as_user(kid);
  perform t.ok(public.entitled('ma') and public.entitled('cz'), 'dítě má po přihlášení e-mailem odemčeno');
  perform t.ok((select plan from public.my_subscription()) = 'komplet', 'my_subscription najde balíček podle e-mailu');
  perform t.ok((select count(*) from public.subscriptions) = 1, 'dítě vidí platbu na svůj e-mail');
  perform t.as_user(cizi);
  perform t.ok(not public.entitled('ma'), 'cizí účet balíček nemá');
  perform t.ok((select count(*) from public.subscriptions) = 0 and not exists (select 1 from public.my_subscription()), 'cizí platbu nevidí');
  perform t.as_user(rod); perform t.ok((select count(*) from public.subscriptions) = 1, 'plátce vidí platbu'); perform t.ok(not public.entitled('ma'), 'plátce balíček nezíská');
  -- nepotvrzený e-mail balíček neodemkne
  perform t.as_admin(); update auth.users set email_confirmed_at = null where id = kid;
  perform t.as_user(kid); perform t.ok(not public.entitled('ma') and public.my_email() is null, 'nepotvrzený e-mail balíček neodemkne');
  perform t.as_admin(); update auth.users set email_confirmed_at = now() where id = kid;
  -- vrácení peněz
  update public.subscriptions set status = 'refunded' where provider_payment_id = 'pi_b1';
  perform t.as_user(kid); perform t.ok(not public.entitled('ma'), 'po vrácení peněz se zavře');

  -- pozvánka po platbě (jen service_role)
  perform t.as_user(rod); perform t.fails(format('select public.pay_invite(%L, %L)', rod, 'kid.b@x.cz'), 'pay_invite smí jen server', 'permission denied');
  perform t.as_admin();
  perform t.ok(public.pay_invite(rod, 'KID.b@x.cz'), 'vznikne čekající pozvánka');
  perform t.ok(not public.pay_invite(rod, 'kid.b@x.cz'), 'podruhé už ne');
  perform t.ok(not public.pay_invite(zak, 'kid.b@x.cz'), 'žák takhle zvát nemůže');
  perform t.as_user(kid); perform t.ok((select count(*) from public.my_pending_invites()) = 1, 'dítě pozvánku vidí');
  select link_id into l1 from public.my_pending_invites(); perform public.accept_link(l1);
  perform t.as_admin(); perform t.ok(not public.pay_invite(rod, 'kid.b@x.cz'), 'po propojení už se nezve');
  -- invite_by_email je idempotentní
  perform t.as_user(rod); l1 := public.invite_by_email('Nekdo@x.cz'); l2 := public.invite_by_email(' nekdo@X.cz ');
  perform t.ok(l1 = l2, 'stejná pozvánka se nezdvojí');
  -- zpřísněná práva
  perform t.as_anon(); perform t.fails('select * from public.progress', 'anon nesmí na progress', 'permission denied');
  perform t.as_user(kid); perform t.fails('select * from public.parent_leads', 'přihlášený nesmí na parent_leads', 'permission denied');
  perform t.as_admin();
  raise notice 'PLATBA NA E-MAIL DÍTĚTE PROŠLA';
end $$;
