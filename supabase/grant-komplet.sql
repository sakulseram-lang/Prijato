-- Ruční přidělení balíčku Komplet účtu majitele (dokud nejsou hotové platby).
-- Jak na to:
--   1) Zaregistruj se na webu (/registrace) a potvrď e-mail.
--   2) Supabase → SQL Editor → vlož tento skript, na řádku s „TVUJ@EMAIL“ napiš svůj e-mail, spusť.
--   3) Na webu se odhlas a znovu přihlas. Hotovo: vidíš vše odemčené.
-- Skript jde pustit opakovaně (nevytvoří duplicitu). Zrušení: viz poslední řádek.

insert into public.subscriptions (payer_id, beneficiary_id, plan, provider, provider_payment_id, status, valid_until, guarantee_until)
select u.id, u.id, 'komplet', 'manual', 'owner-' || u.id, 'active', date '2099-12-31', now()
from auth.users u
where lower(u.email) = lower('TVUJ@EMAIL')
on conflict (provider_payment_id) do update set status = 'active', valid_until = excluded.valid_until;

-- Kontrola (musí vrátit jeden řádek s plánem komplet):
-- select plan, status, valid_until from public.subscriptions where provider = 'manual';

-- Zrušení přístupu:
-- update public.subscriptions set status = 'refunded' where provider = 'manual';
