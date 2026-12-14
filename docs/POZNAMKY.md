# Poznámky k vývoji

## Rozhodnutí
- Stripe (platby), Resend (e-maily), spuštění jen s matematikou, bez fóra, souhlas rodiče zaškrtnutím při propojení.

## Pozor: zámky na obsah (fáze 6)
Lekce se teď vykreslují staticky z `content/data/lessons.json`, takže jsou veřejné i v HTML. Než se zamknou
placené lekce, musí se zamčený obsah posílat jen serverem po kontrole `entitled()` (dynamická stránka nebo API),
a ne být v bundlu ani ve statickém HTML. Jinak půjde zámek obejít zobrazením zdroje.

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
