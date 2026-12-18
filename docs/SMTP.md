# E-maily od „Přijato“ (vlastní SMTP pro Supabase)

Cíl: e-maily s přihlašovacím odkazem chodí od **Přijato <info@tvoje-domena.cz>**, ne od Supabase, a nekončí ve spamu.
Níže je `tvoje-domena.cz` tvoje doména (třeba ta, na které běží web).

## 1. Poskytovatel e-mailů (Resend)
Resend má zdarma 3 000 e-mailů měsíčně (100 denně). To na začátek stačí.
1. Založ účet na resend.com.
2. **Domains → Add Domain** → zadej `tvoje-domena.cz`. Region EU (Irsko).
3. Resend ukáže DNS záznamy. Vlož je u správce domény (Wedos, Forpsi, Cloudflare…):
   - **SPF** (TXT) a **DKIM** (TXT nebo CNAME): přesně tak, jak je Resend ukáže. Ověřuje, že e-mail opravdu posíláš ty.
   - **DMARC** (TXT) na `_dmarc`: `v=DMARC1; p=none; rua=mailto:info@tvoje-domena.cz`. Později změň `p=none` na `p=quarantine`.
4. V Resendu klikni **Verify**. Obvykle to trvá minuty, někdy až hodiny.
5. **API Keys → Create API Key** (oprávnění „Sending access“). Klíč se zobrazí jen jednou, **nedávej ho do chatu ani do gitu**.

## 2. Nastavení v Supabase
Project Settings → **Authentication → SMTP Settings** → zapnout **Enable Custom SMTP**:

| Pole | Hodnota |
|---|---|
| Sender email | `info@tvoje-domena.cz` (musí být na ověřené doméně) |
| Sender name | `Přijato` |
| Host | `smtp.resend.com` |
| Port | `465` |
| Username | `resend` |
| Password | API klíč z Resendu |

Pak **Save**.

## 3. Limity a odkazy
- Authentication → **Rate Limits**: po zapnutí vlastního SMTP je výchozí limit jen 30 e-mailů za hodinu. Zvyš „Rate limit for sending emails“ na 100 (nastaveno 18. 12. 2026, `scripts/apply-email-config.mjs` posílá 100), jinak při větším náporu lidé odkaz nedostanou.
- Authentication → **URL Configuration**: **Site URL** nastav na ostrou adresu webu a do **Redirect URLs** přidej `https://tvoje-domena.cz/auth/callback`.
- Authentication → **Emails**: vlož šablony ze `supabase/templates/` (viz `scripts/build-email-templates.mjs`) a předměty ze `subjects.json`.

## 4. Příchozí pošta na info@prijato.eu
Resend jen posílá. Aby šlo na info@prijato.eu i psát (patička webu, odpovědi na e-maily), musí mít doména MX záznam.
Bez něj dostane odesílatel chybu o nedoručení. Nejjednodušší je přesměrování zdarma přes ImprovMX:
1. Založ účet na improvmx.com, přidej doménu `prijato.eu` a alias `info` → tvůj Gmail.
2. Ve Forpsi: Správa domény → **Editace DNS záznamů** → přidej dva MX záznamy pro `prijato.eu` (název prázdný / `@`):
   - `mx1.improvmx.com`, priorita `10`
   - `mx2.improvmx.com`, priorita `20`
3. Záznamy `send.prijato.eu`, `resend._domainkey` a `_dmarc` (Resend) **neměň**, odesílání na nich závisí.
4. V ImprovMX počkej na „Email forwarding active“ a pošli zkušební e-mail na info@prijato.eu z jiné adresy.
5. Chceš z Gmailu odpovídat jako info@prijato.eu: Gmail → Nastavení → Účty → **Odesílat poštu jako**, SMTP `smtp.resend.com`, port 465, uživatel `resend`, heslo = API klíč z Resendu.

## 5. Test
1. Na webu zadej svůj Gmail u „Zadej e-mail a otevři první lekci zdarma“.
2. Zkontroluj: odesílatel „Přijato“, e-mail není ve spamu, tlačítko vede zpět do aplikace.
3. V Gmailu: ⋮ → **Zobrazit originál** → musí být `SPF: PASS`, `DKIM: PASS`, `DMARC: PASS`.
4. Zkus i Seznam a Outlook, děti často mají @seznam.cz.

## Když to nejde
- E-mail nepřišel: Resend → **Logs** ukáže, jestli ho Supabase poslal a co se stalo.
- Ve spamu: chybí SPF/DKIM/DMARC nebo doména není ověřená.
- Chyba „Error sending confirmation email“: špatné heslo (API klíč), odesílatel mimo ověřenou doménu nebo port.
