# Poznámky k vývoji

## Rozhodnutí
- **GoPay** (platby, rozhodnuto 15. 12. 2026; původně Stripe), Resend (e-maily), spuštění jen s matematikou, bez fóra, souhlas rodiče zaškrtnutím při propojení.
- Provozovatel je OSVČ (živnost ohlášena, čeká se na IČO). Do té doby nejde založit účet GoPay ani doplnit `[IČO]`.

## Zámky na obsah (fáze 6)
- **Hotovo (matematika, lekce):** texty lekcí jsou jen na serveru (`lib/lessons-server.ts`, `import 'server-only'`, build selže při importu z klienta). Klient má jen názvy a počty kroků (`content/data/lesson-meta.json`, generuje `npx vite-node scripts/gen-lesson-meta.ts`).
- Stránky `/lekce/[id]`, `/mini/[id]`, `/karticky/[id]` jsou `force-dynamic` a před vykreslením volají `canViewLesson` (`lib/access.ts`): zdarma X.1, jinak funkce `entitled()` v databázi. Zámek řídí `PAYWALL` (1/0), bez ní platí `PAYWALL_DEFAULT` v `lib/access-rules.ts`. **Dočasně je výchozí zapnuto** kvůli náhledu na Vercelu; před spuštěním přepnout podle toho, jestli jsou hotové platby.
- Ověřeno: žádný úryvek lekce (104 z 104) není v klientském JS ani v HTML zamčené stránky.
- **Zbývá (fáze 2 zámků):** čeština (`CZ_LESSONS` je v klientském balíčku kvůli denní banky úloh), testy nanečisto a modulové testy (`TESTS` s odpověďmi), banky denního procvičování a generátory mini-testů. Řešení: poslat je ze serveru po kontrole balíčku (API nebo server komponenta), ne importovat do klienta.
- Dokud tohle není hotové, `PAYWALL=1` zamyká jen matematické lekce, kartičky a mini-test stránky, ne obsah, který je v balíčku stránky.

- **Účet majitele s balíčkem Komplet:** do plateb se přidělí ručně skriptem `supabase/grant-komplet.sql` (SQL Editor, doplnit e-mail). Nepřihlášený návštěvník vidí placené zamčené, přihlášený majitel vše.

## Extrakce obsahu (`npm run extract`)
- Výstup je při každém spuštění stejný. Generované sady (`tests-gen.json`, test `m1`) a ručně upravený `marketing.json` se **nepřepisují**; nové sady jen s `--regen-tests`, marketing s `--regen-marketing`.
- Testy hlídají počty (25 lekcí, 1 035 škol, 2 477 oborů) a že správná odpověď u každé úlohy dostane plné body (`tests/grade-all.test.ts`).

## Databáze (Supabase, projekt nasazen)
- Migrace 0001–0005 jsou nasazené: účty a propojení, e-maily rodičů, `progress`, `schools`, `school_programs`.
- Pokrok: jedna řádka na žáka (`progress.data`), synchronizace v `components/ProgressSync.tsx`; novější verze vyhrává celá, ne po položkách.

## Co je v kódu zatím jen dočasné
- Pokrok je v localStorage (`lib/client/progress.ts`), na server přijde ve fázi 4.
- `lib/legal.ts`: verze podmínek je pracovní, právní texty se píšou ve fázi 7.
- Pozvánka e-mailem se jen uloží; e-mail se neodesílá (fáze 7). Druhá strana ji uvidí po přihlášení stejným e-mailem.
- Přihlášení a stránka Účet jsou napsané, ale nevyzkoušené proti skutečnému Supabase (není projekt). SQL a RLS jsou vyzkoušené
  lokálně: `PGHOST=/tmp PGPORT=5544 PGUSER=postgres supabase/tests/run.sh`.

## Opravy proti prototypu
- Lekce 1.2: `nf()` zaokrouhloval na 3 místa a ukazoval špatné řešení (0,0036 → 0,004). Opraveno ve `formatNum`.
- `exprEq` používal `Function()`; nahrazeno bezpečným parserem.

## Fáze 5 (hotovo v prohlížeči)
- Testy: `/testy` (rozcestník), `/test/[key]` (vstup, n1–n3, mg, m2, m4), `/vysledky/[key]` (rozbor, slabá témata, sebehodnocení konstrukcí), `/denni`, `/pokrok`, `/cil`, `/rodic`, `/cestina` (jen osnova).
- Data testů: `content/data/tests.json` (z `scripts/extract-prototype.mjs`). Správné odpovědi jsou zatím v balíčku stránky (viz zámky ve fázi 6).
- Zatím chybí: hodnocení fotek konstrukcí přes Claude API (je jen sebehodnocení), generovaný „test nanečisto“ (nekonečný), čeština, přehled dítěte ze serveru (teď data z tohoto zařízení).

## Čeština: moduly 1–3 (zadání Cestina-modul-1/2/3.md)
- Lekce 1.1–3.6 (20 lekcí) jsou v `content/czech/modul1–3.ts`, modulové testy `cj1`, `cj2`, `cj3` v `content/czech/tests.ts` (adresy `/test/cj1` …). Mini-test má přesně 6 úloh na lekci, možnosti se míchají.
- Čísla lekcí češtiny kolidují s matematikou (1.1 …), proto mají úlohy v testech `les: 'c1.3'` a pokrok klíč `c1.3`.
- Modulový test 2 má podle zadání úlohy za **12 bodů** (zadání uvádí 11, ale 1+3+2+1+1+1+1+1+1 = 12). Pokud má být 11, ubrat jednu úlohu v `cj2`.
- Textové úlohy mají vlastní kontrolu (`cz: true`): mezery a koncová tečka nevadí, velká písmena se hlídají jen u úloh s `cap`.

### Opravy proti zadání (věcné chyby v původním textu)
- 1.1: „po b, l, m, p, s, v, z píšeme y“ platí jen pro vyjmenovaná slova.
- 1.3: střední rod v množném čísle má -a (okna ležela), ne -y.
- 1.4: s-/z- se řídí znělostí následující hlásky (h, ř jsou znělé); vz- je zvláštní předpona. Předložky s/z se řídí pádem (s + 7. pád, z + 2. pád), ne výslovností. zhlédnout = vidět, shlédnout = podívat se shora.
- 1.5: odstraněny nejasné příklady („cenny“, „oběti = obětí“, „Byl tam ____ dům“). 1.6: „na konec“ = směr.
- 2.2: „k hradu“ je 3. pád (v mini-testu nahrazeno „blízko hradu“ = 2. pád). Vzory podstatných jmen přepsány po rodech.
- 3.1: „V souvětí Sestra je lékařka“ → je to věta. 3.4: „Ukázal, kde je pošta“ je spíš předmětná věta, nahrazeno „Zůstali jsme, kde jsme byli“ (místní).
- Modulový test 1, úloha A: text v zadání neukazuje, kde jsou chyby (žák je hledá), úlohy jsou vázané na číslo věty.

### Ponecháno mimo web (nejisté, ověřit u učitele češtiny) — `[OVĚŘIT]`
- „kakao“ jako nesklonné jméno (běžně se skloňuje) → v lekci 2.3 je místo něj „kupé, taxi“.
- „ničí“ jako přídavné jméno = něčí (je to záporné zájmeno) → vynecháno.
- „Zůstal jsem zaměřený / zaměřen na práci“ (správnější je asi „zaměřen“) → vynecháno.
- „sklopit / zklopit oči“ (nevím, zda test Cermatu bere obě podoby) → vynecháno.

## Zámky, fáze 2: odpovědi jen na serveru
- Do prohlížeče jde jen **metadata** (`content/data/test-meta.json`, `lesson-meta.json`; generují `scripts/gen-test-meta.ts`, `scripts/gen-lesson-meta.ts`). Plné testy a lekce jsou v `lib/tests-server.ts`, `lib/lessons-server.ts`, `lib/cz-server.ts` (`server-only`).
- Test se odevzdává na `POST /api/test/vyhodnotit` (kontrola přístupu + hodnocení na serveru). Rozbor úloh je `GET /api/test/rozbor?key=…` (jen kdo test smí). Česká denní dávka je `POST /api/denni-cj`.
- Po úpravě obsahu: `npm run build && npm run check:leaks` (hlídá, že se placený obsah nedostal do `.next/static`). Výjimka záměrně: generátory mini-testů a denního cvičení (`lib/generators`, `lib/daily`) jsou algoritmy v prohlížeči.
- `server-only` nejde načíst ve vitestu, testy proto čtou data přímo (viz `tests/strip-answers.test.ts`).

## Přihlášení jen e-mailem (zdarma obsah)
- `components/EmailGate.tsx`: `EmailForm` posílá odkaz do schránky (`signInWithOtp`, bez hesla; funguje i pro existující účet). `RegisterForm` je jen obálka kolem něj.
- Zdarma lekce X.1, mini-test, kartičky, denní procvičování (prvních 8) i vstupní test chtějí přihlášení e-mailem. Server vrací `needsLogin` (`lib/access.ts`) a stránka ukáže `EmailGate`. Bez nastaveného Supabase se přihlášení nevyžaduje.
- V Supabase (Authentication → Email) musí být zapnutý Magic Link a v URL Configuration povolená adresa `…/auth/callback`. Pro ostrý provoz nastavit vlastní SMTP (výchozí má malý limit e-mailů za hodinu).

## Čeština 2026/27
Moduly 1–6 hotové (37 lekcí, testy cj1–cj6). Chytáky zkráceny na 3–4 jasné položky; nadstavbové termíny (přístavek, doplněk, neshodný přívlastek, doplňková věta) odstraněny podle specifikace Cermat JPZ ČJL 2026/27.

## Platby (Stripe)
- `/koupit?plan=matematika|cestina|komplet` → `POST /api/checkout` (Stripe Checkout, cena z `lib/prices.ts`; rodič platí za propojené dítě) → webhook `POST /api/stripe-webhook` (ověření podpisu, idempotence přes `payment_events`, zápis do `subscriptions`, e-mail `paymentEmail`, vrácení peněz `charge.refunded` → `status = refunded`).
- Potřebuje `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `SUPABASE_SERVICE_ROLE_KEY`, `NEXT_PUBLIC_SITE_URL` a `PAYWALL=1`. Ve Stripe přidat webhook na `<web>/api/stripe-webhook` (události `checkout.session.completed`, `charge.refunded`).
- Platnost do `SEASON_END` (výchozí 30. 6.), garance `SITE.vraceniDni` v `lib/site.ts` (30 dní). Před spuštěním vyzkoušet testovací platbou (karta 4242…).
