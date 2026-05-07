-- Supabase SQL Editor 執行此檔案，建立 GitHub Pages 可共用的雲端資料表。
-- MVP 測試版：前端使用 publishable key / anon key 直接讀寫一份 JSON 狀態。
-- 正式上線前應改成 Supabase Auth + school_id / class_id / user_id 細粒度權限。

create table if not exists public.app_state (
  state_key text primary key,
  data jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.app_state enable row level security;

-- 確保 anon / authenticated 角色有表級權限；RLS policy 再決定實際可讀寫範圍。
grant usage on schema public to anon, authenticated;
grant select, insert, update on table public.app_state to anon, authenticated;

-- 允許前端讀取同一份狀態。
drop policy if exists "app_state anon read" on public.app_state;
create policy "app_state anon read"
on public.app_state
for select
to anon, authenticated
using (true);

-- 允許前端新增同一份狀態。
drop policy if exists "app_state anon insert" on public.app_state;
create policy "app_state anon insert"
on public.app_state
for insert
to anon, authenticated
with check (true);

-- 允許前端更新同一份狀態。
drop policy if exists "app_state anon update" on public.app_state;
create policy "app_state anon update"
on public.app_state
for update
to anon, authenticated
using (true)
with check (true);

-- 可選：先建立一條空狀態，網站第一次讀取時會顯示 empty 或 cloud。
-- insert into public.app_state (state_key, data)
-- values ('default', '{}'::jsonb)
-- on conflict (state_key) do nothing;
