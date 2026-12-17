# Nasazení: platby a e-maily (prijato.eu)

## Platby (GoPay)
Kód je hotový, běží na testovací bráně. Ostrá brána vyžaduje IČO a smlouvu s GoPay.
Env na Vercelu: `GOPAY_GOID`, `GOPAY_CLIENT_ID`, `GOPAY_CLIENT_SECRET`, `GOPAY_ENV` (`production`, jinak sandbox),
`SUPABASE_SERVICE_ROLE_KEY` (jen na serveru!), `NEXT_PUBLIC_SITE_URL=https://prijato.eu`.
Tok: `/koupit?plan=ma|cz|komplet` → `POST /api/platba/vytvorit` (cena se bere na serveru) → brána GoPay →
`/api/platba/navrat` a `/api/platba/notifikace` (stav se vždy ověří u GoPay, částka musí sedět) → řádek v `subscriptions`.
Vrácení peněz (7 dní) se dělá v administraci GoPay; stav REFUNDED pak předplatné zruší.

## E-maily
Odesílání z aplikace: Resend, odesílatel `Přijato <info@prijato.eu>`. V Resendu přidat doménu prijato.eu a do DNS vložit
SPF a DKIM záznamy, které Resend ukáže. Pak nastavit `RESEND_API_KEY`.
Příjem: Cloudflare Email Routing (zdarma) přeposílá `kontakt@prijato.eu` (a `info@`) do majitelova Gmailu.
Vyžaduje, aby DNS prijato.eu spravoval Cloudflare (nebo přidat MX záznamy podle jejich návodu). Odpovídat z Gmailu jako
kontakt@prijato.eu jde přes Gmail → Nastavení → „Odesílat jako“ (SMTP Resendu).
