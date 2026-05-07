-- Supabase SQL Editor 執行此檔案，建立 GitHub Pages 可共用的雲端資料表。
create table if not exists public.app_state (
  state_key text primary key,
  data jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.app_state enable row level security;

-- MVP 測試版：允許使用 anon key 讀取同一份狀態。
drop policy if exists "app_state anon read" on public.app_state;
create policy "app_state anon read"
on public.app_state
for select
to anon
using (true);

-- MVP 測試版：允許使用 anon key 新增和更新同一份狀態。
-- 正式上線前應改成 Supabase Auth + 學校/班級權限。
drop policy if exists "app_state anon insert" on public.app_state;
create policy "app_state anon insert"
on public.app_state
for insert
to anon
with check (true);

drop policy if exists "app_state anon update" on public.app_state;
create policy "app_state anon update"
on public.app_state
for update
to anon
using (true)
with check (true);
