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

  -- propojení po koupi: rodič (rod) zaplatil na kid.b@x.cz a uvedl další rodiče
  perform t.as_admin();
  insert into public.subscriptions (payer_id, beneficiary_email, plan, provider_payment_id, valid_until, guarantee_until, parent_emails)
  values (rod, 'kid.b@x.cz', 'komplet', 'pi_b9', current_date + 50, now() + interval '7 days', array['Babi@x.cz'::text, 'rodic.b@x.cz']) ;
  perform t.fails($q$insert into public.subscriptions (payer_id, beneficiary_email, plan, provider_payment_id, valid_until, guarantee_until, parent_emails) values ('00000000-0000-0000-0000-000000000b01','kid.b@x.cz','komplet','pi_x', current_date, now(), array['a@x.cz','b@x.cz','c@x.cz','d@x.cz'])$q$, 'víc než 3 rodiče', 'check');
  perform t.as_user(rod); perform t.fails(format('select public.claim_links_for_payment(%L)', 'pi_b9'), 'jen server', 'permission denied');
  perform t.fails('select public._claim_links(gen_random_uuid())', 'vnitřní funkce není volatelná', 'permission denied');
  perform t.as_admin();
  perform t.ok(public.claim_links_for_payment('pi_b9') = 2, 'dítě účet má: vznikne pozvánka od rodiče a od dítěte babičce (platícího rodiče mezi rodiči přeskočí)');
  perform t.ok(public.claim_links_for_payment('pi_b9') = 0, 'podruhé nic');
  perform t.as_user(kid); perform t.ok((select count(*) from public.my_pending_invites()) = 1, 'dítě vidí pozvánku od platícího rodiče');
  select link_id into l1 from public.my_pending_invites(); perform public.accept_link(l1);
  perform t.ok(exists (select 1 from public.guardian_links where child_id = kid and parent_id = rod and state = 'active'), 'po potvrzení je rodič propojen');
  perform t.as_admin(); perform t.ok(exists (select 1 from public.guardian_links where child_id = kid and invited_email = 'babi@x.cz' and state = 'pending' and initiated_by = 'child'), 'pozvánka pro babičku čeká na její účet');
  -- dítě bez účtu v době platby: propojení se vyzvedne při prvním přihlášení
  insert into auth.users (id, email, email_confirmed_at, raw_user_meta_data) values ('00000000-0000-0000-0000-000000000b05', 'pozdni@x.cz', now(), '{"role":"zak"}');
  insert into public.subscriptions (payer_id, beneficiary_email, plan, provider_payment_id, valid_until, guarantee_until, parent_emails)
  values (rod, 'pozdni@x.cz', 'matematika', 'pi_b10', current_date + 50, now() + interval '7 days', array['teta@x.cz']);
  perform t.as_user('00000000-0000-0000-0000-000000000b05');
  perform t.ok(public.claim_my_purchase_links() = 2, 'při přihlášení se vyzvednou obě pozvánky');
  perform t.ok(public.claim_my_purchase_links() = 0, 'jen jednou');
  perform t.as_user(rod); perform t.ok(public.claim_my_purchase_links() = 0, 'rodič nic nevyzvedává');
  perform t.as_user(cizi); perform t.ok(public.claim_my_purchase_links() = 0, 'cizí účet nevyzvedne cizí platbu');
  perform t.as_admin();
  -- žák platí sám sobě a uvede rodiče
  insert into public.subscriptions (payer_id, beneficiary_id, plan, provider_payment_id, valid_until, guarantee_until, parent_emails)
  values (zak, zak, 'komplet', 'pi_b11', current_date + 50, now() + interval '7 days', array['mama.zak@x.cz']);
  perform t.ok(public.claim_links_for_payment('pi_b11') = 1, 'žák pozve rodiče, sám sebe ne');
  -- invite_by_email je idempotentní
  perform t.as_user(rod); l1 := public.invite_by_email('Nekdo@x.cz'); l2 := public.invite_by_email(' nekdo@X.cz ');
  perform t.ok(l1 = l2, 'stejná pozvánka se nezdvojí');
  -- zpřísněná práva
  perform t.as_anon(); perform t.fails('select * from public.progress', 'anon nesmí na progress', 'permission denied');
  perform t.as_user(kid); perform t.fails('select * from public.parent_leads', 'přihlášený nesmí na parent_leads', 'permission denied');
  perform t.as_admin();
  raise notice 'PLATBA NA E-MAIL DÍTĚTE PROŠLA';
end $$;
