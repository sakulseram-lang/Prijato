# Přijato – úkoly

Pořadí je důležité. Dělej jeden úkol naráz. Před každým úkolem napiš plán a počkej na schválení. Po dokončení úkol označ jako `[x]` a commitni.

## Základ
- [x] 1. Založ projekt Next.js (TypeScript) podle sekce 6 v ZADANI.md a struktury v CLAUDE.md.
  Hotovo když: `npm run build` projde a stránka se zobrazí lokálně.

- [ ] 2. Převeď obsah prototypu do datových souborů skriptem (ne ručně): `L2` a `MODS` (matika), `CMODS` (osnova češtiny), `KARTY`, `CT` a `TESTS`, `SDB` a `KRJ`.
  Hotovo když: skript jde spustit znovu a dá stejný výsledek. Matika má 25 lekcí, škol je 1 035, oborů 2 477.

- [ ] 3. Přenes kontrolu odpovědí (`parseNum`, `chkA`, `exprEq`) do TypeScriptu a napiš testy.
  Hotovo když: testy projdou pro typy `num`, `yn`, `mc`, `expr`, `xy`, `txt`, `frac`.

## Obrazovky
- [ ] 4. Úvodní stránka (Domů), Přehled matiky a stránka lekce podle prototypu.
  Hotovo když: stránky se otevřou na mobilu i na počítači a odkazy fungují.

- [ ] 5. Mini-test 6 úloh s generátorem a vysvětlením chyby krok za krokem.
  Hotovo když: po špatné odpovědi se zobrazí vysvětlení a nová sada úloh.

## Účty a data
- [x] 6. Přihlášení a role žák / rodič (Supabase Auth).
  Hotovo když: lze se zaregistrovat, přihlásit a odhlásit a role se uloží.

- [ ] 7. Data na serveru a oprávnění rodič–dítě. Propojení kódem `ABCD-1234` nebo e-mailem.
  Hotovo když: rodič vidí jen své propojené dítě a dítě nevidí data ostatních.

- [ ] 8. Pokrok na serveru (místo `localStorage`), Leitnerovy krabičky a denní plán.
  Hotovo když: pokrok zůstane po přihlášení na jiném zařízení.

## Testy a předplatné
- [ ] 9. Testy nanečisto (`CT.vstup`, `CT.n1–n3`), rozbor výsledku a denní procvičování.
  Hotovo když: test se dá dokončit a výsledek ukáže body, čas a doporučení.

- [ ] 10. Balíčky a zámky: zdarma / Matematika / Čeština / Komplet. Platby přes Stripe nebo GoPay.
  Hotovo když: bez předplatného je vidět jen zdarma obsah a po zaplacení se odemknou další lekce.

- [ ] 11. Přehled dítěte pro rodiče (bez přístupu k nastavení účtu žáka).
  Hotovo když: rodič vidí pokrok dítěte a nic víc.

## Ostatní
- [ ] 12. E-maily (potvrzení registrace, propojení, platba) přes Brevo nebo Resend.
  Hotovo když: po registraci přijde testovací e-mail.

- [ ] 13. Čeština: lekce a testy podle osnovy `CMODS`.
  Hotovo když: každý modul češtiny má aspoň jednu lekci a mini-test.

- [ ] 14. Hodnocení fotek konstrukcí přes Claude API.
  Hotovo když: rozhodnuto, zda se do spuštění dělá. Pokud ano, funguje s testovacím klíčem.

- [ ] 15. Nasazení na Vercel a kontrola všech slibů na webu oproti ZADANI.md sekce 4.
  Hotovo když: každá funkce, kterou web slibuje, funguje na ostré verzi.

## Mimo Claude Code (dělá provozovatel)
- Doplnit placeholdery `[CENA]`, `[14] dní`, `[E-MAIL]`, `[IČO]`.
- Zásady ochrany údajů a podmínky (souhlas rodiče pod 15 let) nechat zkontrolovat právníkem.
- Rozhodnout o fóru: zůstane, nebo se odebere.
