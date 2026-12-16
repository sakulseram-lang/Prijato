-- Přijato: pokrok žáka na serveru (úkol 8). Jedna řádka na žáka; obsah odpovídá objektu Progress v lib/client/progress.ts,
-- takže se rozhraní klienta nemění. Žák zapisuje jen svůj pokrok, propojený rodič ho smí číst (úkol 11), ne měnit.
create table public.progress (
  user_id    uuid primary key references public.profiles(id) on delete cascade,
  data       jsonb not null default '{}'::jsonb check (jsonb_typeof(data) = 'object' and pg_column_size(data) < 2000000),
  updated_at timestamptz not null default now()
);
alter table public.progress enable row level security;

create policy progress_select on public.progress for select to authenticated
  using (user_id = auth.uid() or public.is_guardian(user_id));
create policy progress_insert on public.progress for insert to authenticated
  with check (user_id = auth.uid());
create policy progress_update on public.progress for update to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

create function public.touch_progress() returns trigger language plpgsql as $$
begin new.updated_at := now(); return new; end $$;
create trigger progress_touch before update on public.progress
  for each row execute function public.touch_progress();
