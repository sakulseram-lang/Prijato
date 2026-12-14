-- Přijato: e-maily rodičů z úvodní stránky („pošleme vám statistiku a vše o přijímačkách").
-- Tabulka je zamčená (RLS bez politik). Zapisuje se jen funkcí níž, kterou smí volat i nepřihlášený návštěvník.
create table public.parent_leads (
  id         uuid primary key default gen_random_uuid(),
  email      text not null check (char_length(email) <= 200 and email ~* '^[^\s@]+@[^\s@]+\.[^\s@]{2,}$'),
  kraj       text not null default 'ČR' check (char_length(kraj) <= 40),
  created_at timestamptz not null default now()
);
create unique index parent_leads_email_uq on public.parent_leads (lower(email));
alter table public.parent_leads enable row level security;

create or replace function public.add_parent_lead(p_email text, p_kraj text)
returns void language sql security definer set search_path = public as $$
  insert into public.parent_leads (email, kraj) values (trim(p_email), coalesce(nullif(trim(p_kraj), ''), 'ČR'))
  on conflict (lower(email)) do update set kraj = excluded.kraj;
$$;
revoke all on function public.add_parent_lead(text, text) from public;
grant execute on function public.add_parent_lead(text, text) to anon, authenticated;
