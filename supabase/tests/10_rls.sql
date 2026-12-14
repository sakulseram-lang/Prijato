-- Testy bezpečnosti: kdo co smí vidět a udělat. Spouští tests/run.sh nad lokálním Postgresem.
create schema t; grant usage on schema t to public;
create function t.as_user(uid uuid) returns void language plpgsql as $$
begin perform set_config('request.jwt.claim.sub', coalesce(uid::text, ''), true); execute 'set local role authenticated'; end $$;
create function t.as_anon() returns void language plpgsql as $$
begin perform set_config('request.jwt.claim.sub', '', true); execute 'set local role anon'; end $$;
create function t.as_admin() returns void language plpgsql as $$ begin execute 'reset role'; end $$;
create function t.ok(cond boolean, msg text) returns void language plpgsql as $$ begin if not coalesce(cond, false) then raise exception 'SELHALO: %', msg; end if; end $$;
-- ověří, že příkaz skončí chybou (a případně že zpráva obsahuje text)
create function t.fails(stmt text, msg text, needle text default '') returns void language plpgsql as $$
begin
  begin execute stmt; exception when others then
    if position(needle in sqlerrm) = 0 then raise exception 'SELHALO: % (chyba byla: %)', msg, sqlerrm; end if;
    return;
  end;
  raise exception 'SELHALO: % (příkaz prošel)', msg;
end $$;

do $$
declare
  p  uuid := '00000000-0000-0000-0000-00000000000a';   -- rodič
  p2 uuid := '00000000-0000-0000-0000-00000000000b';   -- cizí rodič
  k  uuid := '00000000-0000-0000-0000-0000000000c1';   -- dítě mladší 15 let
  k2 uuid := '00000000-0000-0000-0000-0000000000c2';   -- dítě, připojí se e-mailem
  code text; link uuid; n int;
begin
  -- registrace (jako to dělá Supabase)
  insert into auth.users (id, email, email_confirmed_at, raw_user_meta_data) values
    (p,  'rodic@x.cz', now(), '{"role":"rodic","name":"Marie","accepted_terms_version":"2026-12"}'),
    (p2, 'cizi@x.cz',  now(), '{"role":"rodic","name":"Cizí","role_hack":"x"}'),
    (k,  'dite@x.cz',  now(), '{"role":"zak","name":"Ondra","under_15":true,"accepted_terms_version":"2026-12"}'),
    (k2, 'dite2@x.cz', now(), '{"role":"zak","name":"Eva"}');
  perform t.ok((select count(*) from public.profiles) = 4, 'profily se založí');
  perform t.ok((select role from public.profiles where id = k) = 'zak' and (select under_15 from public.profiles where id = k), 'role a věk z registrace');
  perform t.ok((select count(*) from public.consents where user_id = p) = 2, 'souhlasy gdpr + terms se uloží při registraci');
  perform t.ok((select count(*) from public.consents where user_id = p2) = 0, 'bez verze žádný souhlas');
  insert into auth.users (id, email, raw_user_meta_data) values ('00000000-0000-0000-0000-0000000000f1', 'x@x.cz', '{"role":"admin"}');
  perform t.ok((select role from public.profiles where id = '00000000-0000-0000-0000-0000000000f1') = 'zak', 'neznámá role se změní na žáka');

  -- anon nevidí nic
  perform t.as_anon();
  perform t.fails('select * from public.profiles', 'anon nesmí číst profily', 'permission denied');
  perform t.as_admin();

  -- klient nesmí měnit roli ani věk, jméno ano
  perform t.as_user(k);
  perform t.fails(format('update public.profiles set role = %L where id = %L', 'rodic', k), 'změna role', 'permission denied');
  perform t.fails(format('update public.profiles set under_15 = false where id = %L', k), 'změna věku', 'permission denied');
  update public.profiles set name = 'Ondřej' where id = k;
  perform t.ok((select name from public.profiles where id = k) = 'Ondřej', 'jméno lze měnit');
  update public.profiles set name = 'Hacker' where id = p;     -- cizí řádek: RLS ho nevidí
  perform t.as_admin();
  perform t.ok((select name from public.profiles where id = p) = 'Marie', 'cizí profil nejde změnit');

  -- přímé zápisy jsou zakázané
  perform t.as_user(k);
  perform t.fails(format('insert into public.guardian_links (parent_id, child_id, initiated_by, state) values (%L, %L, %L, %L)', p, k, 'child', 'active'), 'přímý insert propojení', 'permission denied');
  perform t.fails(format('insert into public.consents (user_id, kind, version) values (%L, %L, %L)', k, 'parent_consent', 'x'), 'přímý insert souhlasu', 'permission denied');
  perform t.fails(format('insert into public.subscriptions (payer_id, beneficiary_id, plan, provider_payment_id, valid_until, guarantee_until) values (%L, %L, %L, %L, %L, now())', k, k, 'komplet', 'free', '2099-01-01'), 'vlastní předplatné', 'permission denied');

  -- propojení kódem: dítě vytvoří kód, rodič ho zadá
  code := public.new_link_code();
  perform t.ok(code ~ '^[A-Z]{4}-[0-9]{4}$', 'tvar kódu ABCD-1234');
  perform t.as_user(p2);
  perform t.ok(public.redeem_link_code('ZZZZ-0000') is null, 'špatný kód vrátí null');
  perform t.as_user(p);
  link := public.redeem_link_code(lower(code));
  perform t.ok(link is not null, 'rodič se propojí kódem (nezáleží na velikosti písmen)');
  perform t.ok(public.redeem_link_code(code) is null, 'kód je jednorázový');
  perform t.ok((select name from public.profiles where id = k) = 'Ondřej', 'rodič vidí profil dítěte');
  perform t.ok(public.is_guardian(k), 'is_guardian');
  perform t.as_user(p2);
  perform t.ok((select count(*) from public.profiles where id = k) = 0, 'cizí rodič dítě nevidí');
  perform t.ok(not public.is_guardian(k), 'cizí rodič není guardian');
  perform t.as_user(k);
  perform t.ok((select count(*) from public.profiles where id = p) = 1, 'dítě vidí svého rodiče');
  perform t.ok((select count(*) from public.profiles where id = p2) = 0, 'dítě nevidí cizího rodiče');

  -- rodič s rodičem se nepropojí
  perform t.as_user(p); code := public.new_link_code();
  perform t.as_user(p2);
  perform t.ok(public.redeem_link_code(code) is null, 'rodič s rodičem se nepropojí');
  perform t.as_user(p); perform t.ok((select count(*) from public.link_codes) = 1, 'vidím jen svůj kód');
  perform t.as_user(k); perform t.ok((select count(*) from public.link_codes) = 0, 'cizí kód nevidím');

  -- souhlas rodiče (dítě < 15)
  perform t.as_admin(); perform t.ok(not public.has_parent_consent(k), 'dítě bez souhlasu rodiče');
  perform t.ok(public.has_parent_consent(k2), 'dítě 15+ souhlas nepotřebuje');
  perform t.as_user(p2);
  perform t.fails(format('select public.give_parent_consent(%L, %L)', k, '2026-12'), 'cizí rodič nemůže dát souhlas', 'Nejste propojeni');
  perform t.as_user(p); perform public.give_parent_consent(k, '2026-12');
  perform t.as_admin(); perform t.ok(public.has_parent_consent(k), 'souhlas rodiče platí');
  perform t.as_user(p); perform t.ok((select count(*) from public.consents where user_id = k) = 3, 'rodič vidí souhlasy dítěte');
  perform t.as_user(p2); perform t.ok((select count(*) from public.consents where user_id = k) = 0, 'cizí rodič souhlasy nevidí');

  -- zrušení propojení zruší souhlas
  perform t.as_user(k);
  select id into link from public.guardian_links where child_id = k and state = 'active';
  perform t.as_user(p2); perform public.revoke_link(link);
  perform t.as_admin(); perform t.ok((select state from public.guardian_links where id = link) = 'active', 'cizí rodič nezruší cizí propojení');
  perform t.as_user(k); perform public.revoke_link(link);
  perform t.as_admin(); perform t.ok((select state from public.guardian_links where id = link) = 'revoked', 'dítě propojení zruší');
  perform t.ok(not public.has_parent_consent(k), 'po zrušení propojení souhlas neplatí');
  perform t.as_user(p); perform t.ok((select count(*) from public.profiles where id = k) = 0, 'bývalý rodič dítě nevidí');

  -- propojení e-mailem: cizí rodič pozve dite2@x.cz
  perform t.as_user(p2); link := public.invite_by_email('  DITE2@x.cz ');
  perform t.as_user(k);  perform t.ok((select count(*) from public.my_pending_invites()) = 0, 'cizí e-mail pozvánku nevidí');
  perform t.fails(format('select public.accept_link(%L)', link), 'cizí e-mail nepřijme', 'neexistuje');
  perform t.as_user(k2); perform t.ok((select count(*) from public.my_pending_invites()) = 1, 'adresát pozvánku vidí');
  perform public.accept_link(link);
  perform t.ok((select count(*) from public.guardian_links where child_id = k2 and parent_id = p2 and state = 'active') = 1, 'pozvánka přijata');
  perform t.as_admin(); perform t.ok((select invited_email from public.guardian_links where id = link) is null, 'e-mail se po přijetí smaže');
  -- nepotvrzený e-mail nesmí přijmout
  update auth.users set email_confirmed_at = null where id = p;
  perform t.as_user(k2); link := public.invite_by_email('rodic@x.cz');
  perform t.as_user(p); perform t.ok((select count(*) from public.my_pending_invites()) = 0, 'nepotvrzený e-mail pozvánku nevidí');
  perform t.as_admin(); update auth.users set email_confirmed_at = now() where id = p;

  -- omezení pokusů o kód
  perform t.as_user(p2);
  for i in 1..12 loop begin perform public.redeem_link_code('AAAA-' || lpad(i::text, 4, '0')); exception when others then null; end; end loop;
  perform t.fails(format('select public.redeem_link_code(%L)', 'AAAA-9999'), 'limit pokusů', 'Moc pokusů');

  -- předplatné
  perform t.as_admin();
  insert into public.subscriptions (payer_id, beneficiary_id, plan, provider_payment_id, valid_until, guarantee_until)
  values (p, k, 'matematika', 'pi_1', current_date + 100, now() + interval '14 days'),
         (p, k2, 'komplet', 'pi_2', current_date - 1, now() - interval '30 days');
  perform t.as_user(k);  perform t.ok(public.entitled('ma'), 'matematika má matematiku'); perform t.ok(not public.entitled('cz'), 'matematika nemá češtinu');
  perform t.ok((select count(*) from public.subscriptions) = 1, 'dítě vidí své předplatné');
  perform t.as_user(k2); perform t.ok(not public.entitled('ma'), 'prošlé předplatné nedává přístup');
  perform t.as_user(p);  perform t.ok((select count(*) from public.subscriptions) = 2, 'plátce vidí, co zaplatil');
  perform t.as_user(p2); perform t.ok((select count(*) from public.subscriptions) = 0, 'cizí nevidí');
  perform t.fails('select * from public.payment_events', 'payment_events jen service_role', 'permission denied');
  perform t.as_admin();
  insert into public.subscriptions (payer_id, beneficiary_id, plan, provider_payment_id, valid_until, guarantee_until) values (p, k2, 'komplet', 'pi_3', current_date + 10, now());
  perform t.as_user(k2); perform t.ok(public.entitled('ma') and public.entitled('cz'), 'komplet dává obojí');
  perform t.as_admin();
  perform t.fails(format('insert into public.subscriptions (payer_id, beneficiary_id, plan, provider_payment_id, valid_until, guarantee_until) values (%L,%L,%L,%L,%L,now())', p, k2, 'komplet', 'pi_3', '2099-01-01'), 'duplicitní platba', 'duplicate');
  raise notice 'VŠECHNY TESTY BEZPEČNOSTI PROŠLY';
end $$;
