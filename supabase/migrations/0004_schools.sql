-- Přijato: databáze škol (Cermat PZ2026, kolo 1). Veřejná data jen ke čtení, plní se skriptem scripts/gen-schools-sql.mjs.
create table public.schools (
  id    int primary key,
  name  text not null,
  obec  text not null,
  kraj  text not null,
  ulice text not null default ''
);
create table public.school_programs (
  id        int primary key,
  school_id int not null references public.schools(id) on delete cascade,
  obor      text not null,
  typ       text not null check (typ in ('GY4','LYC','SOS','SOU')),
  min_body  int, avg_body int, ma_body int,   -- nejnižší / průměr přijatých, matematika
  kapacita  int, prihlasky int, prijati int
);
create index school_programs_school_idx on public.school_programs (school_id);
alter table public.schools enable row level security;
alter table public.school_programs enable row level security;
create policy schools_read on public.schools for select to anon, authenticated using (true);
create policy programs_read on public.school_programs for select to anon, authenticated using (true);
