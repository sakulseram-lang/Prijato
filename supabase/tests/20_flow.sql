-- Celý příběh rodič–dítě: pokrok, víc rodičů, víc dětí, platba za dítě, zrušení. Spouští run.sh po 10_rls.sql.
-- (Funkce t.* vytvořil 10_rls.sql.)
do $$
declare
  mama uuid := '00000000-0000-0000-0000-0000000001a1'; tata uuid := '00000000-0000-0000-0000-0000000001a2'; cizi uuid := '00000000-0000-0000-0000-0000000001a3';
  syn  uuid := '00000000-0000-0000-0000-0000000001c1'; dcera uuid := '00000000-0000-0000-0000-0000000001c2'; cizidite uuid := '00000000-0000-0000-0000-0000000001c3';
  code text; link uuid; l2 uuid;
begin
  insert into auth.users (id, email, email_confirmed_at, raw_user_meta_data) values
    (mama, 'mama@x.cz', now(), '{"role":"rodic","name":"Máma"}'), (tata, 'tata@x.cz', now(), '{"role":"rodic","name":"Táta"}'), (cizi, 'cizi2@x.cz', now(), '{"role":"rodic"}'),
    (syn, 'syn@x.cz', now(), '{"role":"zak","name":"Syn"}'), (dcera, 'dcera@x.cz', now(), '{"role":"zak","name":"Dcera"}'), (cizidite, 'cd@x.cz', now(), '{"role":"zak","name":"Cizí dítě"}');

  -- děti si ukládají pokrok
  perform t.as_user(syn);     insert into public.progress (user_id, data) values (syn, '{"x":1}');
  perform t.as_user(dcera);   insert into public.progress (user_id, data) values (dcera, '{"x":2}');
  perform t.as_user(cizidite); insert into public.progress (user_id, data) values (cizidite, '{"x":3}');
  perform t.fails(format('insert into public.progress (user_id, data) values (%L, %L)', dcera, '{}'), 'zápis pokroku za jiného', 'row-level security');

  -- máma se propojí se synem kódem (kód vytvoří rodič, zadá dítě) a s dcerou pozvánkou e-mailem
  perform t.as_user(mama); code := public.new_link_code();
  perform t.as_user(syn);  perform t.ok(public.redeem_link_code(code) is not null, 'dítě zadá kód rodiče');
  perform t.as_user(mama); link := public.invite_by_email('dcera@x.cz');
  perform t.as_user(dcera); perform t.ok((select count(*) from public.my_pending_invites()) = 1, 'dcera vidí pozvánku'); perform public.accept_link(link);
  -- táta se propojí se synem (druhý rodič)
  perform t.as_user(syn); code := public.new_link_code();
  perform t.as_user(tata); perform t.ok(public.redeem_link_code(code) is not null, 'druhý rodič se připojí k témuž dítěti');

  -- co kdo vidí
  perform t.as_user(mama);
  perform t.ok((select count(*) from public.progress) = 2, 'máma vidí pokrok obou dětí, ne cizího');
  perform t.ok(not exists (select 1 from public.progress where user_id = cizidite), 'máma nevidí cizí pokrok');
  update public.progress set data = '{"hack":1}' where user_id = syn;
  perform t.as_admin(); perform t.ok((select data from public.progress where user_id = syn) = '{"x":1}', 'rodič nezměnil pokrok dítěte');
  perform t.as_user(tata);
  perform t.ok((select count(*) from public.progress) = 1 and exists (select 1 from public.progress where user_id = syn), 'táta vidí jen syna');
  perform t.as_user(syn);
  perform t.ok((select count(*) from public.progress) = 1, 'dítě vidí jen svůj pokrok');
  perform t.ok((select count(*) from public.guardian_links where state = 'active') = 2, 'syn vidí obě propojení s rodiči');
  perform t.as_user(cizi);
  perform t.ok((select count(*) from public.progress) = 0 and (select count(*) from public.guardian_links) = 0, 'nepropojený rodič nevidí nic');

  -- platba za dítě: stejná kontrola jako v /api/checkout (rodič musí mít aktivní propojení)
  perform t.as_user(mama); perform t.ok(exists (select 1 from public.guardian_links where parent_id = mama and child_id = dcera and state = 'active'), 'máma smí platit za dceru');
  perform t.as_user(cizi);  perform t.ok(not exists (select 1 from public.guardian_links where parent_id = cizi and child_id = dcera and state = 'active'), 'cizí rodič za dceru platit nesmí');
  perform t.as_admin();
  insert into public.subscriptions (payer_id, beneficiary_id, plan, provider_payment_id, valid_until, guarantee_until) values (mama, dcera, 'komplet', 'pi_f1', current_date + 100, now() + interval '7 days');
  perform t.as_user(dcera); perform t.ok(public.entitled('ma') and public.entitled('cz'), 'balíček zaplacený mámou se odemkne dceři');
  perform t.as_user(mama);  perform t.ok(not public.entitled('ma'), 'platící rodič sám přístup nezíská (patří dítěti)');
  perform t.ok((select count(*) from public.subscriptions) = 1, 'máma vidí, co zaplatila');
  perform t.as_user(tata);  perform t.ok((select count(*) from public.subscriptions) = 0, 'táta cizí platbu nevidí');
  perform t.as_user(syn);   perform t.ok(not public.entitled('ma'), 'sourozenec balíček nezdědí');
  -- vrácení peněz
  perform t.as_admin(); update public.subscriptions set status = 'refunded' where provider_payment_id = 'pi_f1';
  perform t.as_user(dcera); perform t.ok(not public.entitled('ma'), 'po vrácení peněz se přístup zavře');

  -- zrušení: máma odpojí dceru, táta syna neztratí
  perform t.as_user(mama); select id into l2 from public.guardian_links where parent_id = mama and child_id = dcera; perform public.revoke_link(l2);
  perform t.ok((select count(*) from public.progress) = 1, 'po odpojení máma dceru nevidí, syna ano');
  perform t.as_user(dcera); perform t.ok((select count(*) from public.guardian_links where state = 'active') = 0, 'dcera už nemá rodiče');
  perform t.as_user(mama);  perform t.ok(public.redeem_link_code((select public.new_link_code())) is null, 'vlastní kód nejde zadat sám sobě');
  -- znovupropojení po zrušení (nový kód od dcery)
  perform t.as_user(dcera); code := public.new_link_code();
  perform t.as_user(mama);  perform t.ok(public.redeem_link_code(code) is not null, 'po zrušení se lze propojit znovu');
  perform t.ok((select count(*) from public.progress) = 2, 'pokrok dcery je zase vidět');
  raise notice 'TOK RODIČ–DÍTĚ PROŠEL';
end $$;
