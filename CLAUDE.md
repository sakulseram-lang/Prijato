# Přijato – pokyny pro Claude Code

Webová e-learningová aplikace na přípravu na přijímačky (Cermat) z matematiky a češtiny. Česky, krátké jednoduché texty. Zadání je v `docs/ZADANI.md` (přečti celé, je krátké). Prototyp je `docs/prototyp.html`.

## Šetři tokeny
- **Prototyp NIKDY nečti celý** (4 580 řádků, ~950 KB, asi 250 tisíc tokenů). Používej `grep -n` a čti jen rozsahy řádků (Read s offset/limit).
- Obsah (lekce, testy, školy) **nepřepisuj ručně**: vytáhni ho skriptem (node/python) rovnou do JSON/TS souborů. Skript napiš jednou a spusť.
- Velká data `SDB` (ř. 3798) a `KRJ` (ř. 977) jsou jednořádkové JSON: nikdy je nevypisuj, jen je skriptem ulož do souboru.
- Nejdřív plán a datový model, nic nestav, dokud ho uživatel neschválí.

## Mapa prototypu (čísla řádků)
- 343 `MODS` (matika, 4 moduly), 349 `CMODS` (čeština, 6 modulů)
- 1206 `parseNum`, 1214 `chkA` (kontrola odpovědí), `exprEq`
- 1358 `L2` – všechny matematické lekce 1.1–4.8 (kroky + generátor `mini()`)
- 2429 `KARTY` – kartičky na opakování
- 2622 `vL2` – vykreslení lekce; 2740 `TESTS`, 2768 `vTest`, 2808 `vRes`
- 3058 `dailyPlan`, 3087 `vDenni`; 3225 `CT` (pevné testy); 3685 `PREREQ`
- 3761 `vCil`, 3798 `SDB`; 4114 `vPokrok`; 4292 `vRodic`; 4363 `vTesty`
- 949 `vCenik`, 1022 `vDomu`; 4512 `render()` (hash router)
- Pomocné kreslení obrázků (`fr`, `mx`, `fig`, `memo`, `trap2`, `EX`, `zlBar` …) leží těsně před `L2`.

## Opravy proti ZADANI.md
Všechny 4 moduly matematiky jsou hotové: 1 Výpočty, 2 Geometrie, 3 Základ ke slovním úlohám, 4 Slovní úlohy (25 lekcí). Čeština má hotových všech 6 modulů (37 lekcí v `content/czech/`, testy cj1–cj6); drž se specifikace Cermat 2026/27 (žádné nadstavbové termíny jako přístavek, doplněk, neshodný přívlastek). Testy z modulů: `#test-modulu` (1), `#test-mg` (2), `#test-m2` (3), `#test-m4` (4). Kartičky nemají lekce 3.x u směsí (4.3) a 4.1, 4.2, 4.6–4.8.

## Úvodní stránka
`/` je `components/Landing.tsx` + `components/landing.css` (pro rodiče, vyká). Je to jediná prodejní stránka: krátký test (`QuickTest embed`), kousek lekce 1.1, cena, srovnání cen, garance i zájem o koupi (`EmailForm wait`) jsou přímo na ní; zvláštní stránku pro děti nedělej. Garance (30 dní) je jen v `SITE.vraceniDni`. Obrázky v `public/img/app/` jsou skutečné obrazovky aplikace na telefonu (390 px, 2×). Body škol po krajích: `node scripts/gen-home-schools.mjs` → `content/generated/domu-skoly.json` (skript i čistí názvy škol).
Kontakt, IČO, jméno zakladatele, lhůta vrácení peněz a cena doučování jsou v `lib/site.ts` (prázdná hodnota = věta se nezobrazí). Prodej se zapíná v `lib/site.ts` (`prodej: true` + vyplněné `ico`); do té doby `/koupit` sbírá zájemce (`profiles.news_opt_in`) a `/api/checkout` platby odmítá. Krátký test bez e-mailu je `/rychly-test` (úlohy v `content/quick-test.ts`), bez e-mailu je otevřená i lekce 1.1 z obou předmětů (`isOpenLesson`). Texty na úvodní stránce posílej přes `nb()` (pevné mezery za k, s, v, z, o, u, a, i).
Interpunkce (. , ? ! : ;) se kreslí z Manrope (`public/fonts/interpunkce.woff2`), protože Plus Jakarta Sans má před ní velkou mezeru.
