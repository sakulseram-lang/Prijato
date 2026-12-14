# Přijato – zadání pro převod prototypu na skutečnou aplikaci

*Stav k 14. 12. 2026. Prototyp: `Prijato prototyp.html` (jeden soubor, vše v prohlížeči).*

## 1. Co je Přijato
Webová e-learningová aplikace, která připravuje deváťáky na jednotné přijímací zkoušky (JPZ, Cermat) z matematiky a češtiny. Kupují hlavně rodiče, používají hlavně děti.
- **Název:** Přijato. **Slogan:** „Cermat tě nezaskočí.“
- **Barvy:** fialová `#6D4AFF`, zelená fajfka `#16A34A`, čeština červená `#DC2626`.
- **Jazyk:** všechno česky. Texty krátké, jednoduché, pro někoho, kdo to čte poprvé.

## 2. Jak s prototypem zacházet
Prototyp je **zadání a zdroj obsahu**, ne kód k přímému použití. Obsah nepiš znovu, vytáhni ho jako data. Jedna stránka s hash routerem (`render()`, mapa `V`), stav v `localStorage` (objekt `S`, klíč `prijato-v2`).

## 3. Co aplikace umí
**Stránky:** `#domu` (prodejní úvodní stránka), `#prehled` (lekce matika), `#cestina`, `#lekce-X-Y`, `#mini-X-Y`, `#testy` (vstupní test zdarma, denní procvičování, testy nanečisto), `#test-vstup`, `#test-n1..n3`, `#test-m2`, `#test-m4`, `#test-mg`, `#test-modulu`, `#vysledky-*`, `#denni`, `#pokrok`, `#statistiky-testu`, `#cil`, `#ucet`, `#rodic`, `#cenik`.

**Obsah:**
- **Matematika:** 4 moduly, 25 lekcí, vše hotové v `L2` (kroky + `mini()` generátor 6 úloh), plus kartičky `KARTY`.
- **Čeština:** hotová jen osnova `CMODS` (6 modulů, 37 lekcí), lekce ani testy ne.
- **Testy nanečisto:** pevné sady `CT.vstup`, `CT.n1–n3` podle stavby Cermatu 2026 (16 úloh, 50 bodů, 70 min), vlastní čísla. Registr `TESTS`.
- **Typy odpovědí:** `num`, `yn`, `mc`, `expr` (ověřuje se dosazením, `exprEq`), `xy`, `self` (konstrukce), `txt`, zlomky (`frac`).
- **Databáze škol** `SDB`: 1 035 škol, 2 477 oborů z dat Cermatu „PZ2026 kolo 1“, body podle krajů `KRJ`.

**Logika:** dovednosti = lekce; Leitnerovy krabičky (`S.skill`, intervaly 1–2–4–7–14 dní); `dailyPlan()` ověřuje základy podle `PREREQ`. Rozbor testu: body, čas na úlohu, doporučení, plán. Cíl: až 3 školy + cílové body. Funnel vstupního testu: účet → cíl (nepovinný) → úvod → test.

**Účty a role:** žák i rodič. Bez předplatného vidí oba totéž (lekce X.1 zdarma, vstupní test). S předplatným žák vidí svůj balíček, rodič jen Domů a Přehled dítěte. Propojení kódem (`ABCD-1234`) nebo e-mailem. Balíčky: zdarma / Matematika / Čeština / Komplet. Vývojářský panel „Náhled režimů“ do ostré verze nepatří.

## 4. Co je jen ukázka a musí se udělat doopravdy
Autentizace; data na serveru s oprávněními rodič–dítě; kódy a pozvánky; platby a garance; e-maily; hodnocení fotek konstrukcí přes Claude API (platí provozovatel); fórum (nebo odebrat); zásady ochrany údajů a podmínky (souhlas rodiče pod 15 let). **Všechno, co web slibuje, musí před spuštěním fungovat.**

## 5. Pravidla obsahu
- Krátce, přehledně pod sebou, každý krok výpočtu na vlastním řádku.
- Každá lekce má úvod. Krok: výklad („Představ si“ nebo stručně) → „Zapamatuj si“ → chyták (jen kde děti chybují) → vyřešený příklad se skrytým řešením.
- Mini-test 6 úloh s novými čísly, u chyby vysvětlení krok za krokem.
- Úlohy Cermatu nekopírovat, jen typ a styl. Nevymýšlet recenze ani statistiky. Placeholdery `[CENA]`, `[14] dní`, `[E-MAIL]`, `[IČO]` zůstávají; patička „není oficiální aplikace Cermatu“ také.

## 6. Postup
Výchozí návrh: Next.js (TypeScript), Supabase, Stripe nebo GoPay, Brevo nebo Resend, Vercel. Ověř ceny a české platby.
1. Vytáhni obsah jako data (`L2`, `MODS`, `CMODS`, `KARTY`, `CT`, `TESTS`, `SDB`, `KRJ`), převeď generátory a kontrolu odpovědí do TypeScriptu a pokryj testy.
2. Obrazovky podle prototypu: Domů, Lekce, lekce, mini-test.
3. Účty a role. 4. Pokrok na serveru. 5. Testy, rozbory, denní procvičování, Můj pokrok, Přehled dítěte. 6. Předplatné a zámky. 7. E-maily, AI fotky, právní texty, nasazení.

## 7. První prompt
> Přečti `CLAUDE.md` a `ZADANI.md`. Prototyp nečti celý, používej grep a rozsahy řádků. Navrhni strukturu projektu a datový model (účty, propojení rodič–dítě, předplatné, pokrok). Nejdřív mi ukaž plán, nic nestav.
