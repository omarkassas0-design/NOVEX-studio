create extension if not exists pgcrypto;
create table if not exists public.admin_users(user_id uuid primary key references auth.users(id) on delete cascade,created_at timestamptz default now());
create table if not exists public.projects(id uuid primary key default gen_random_uuid(),title text not null,slug text unique,description text,category text,cover_url text,content jsonb default '{}'::jsonb,published boolean default true,created_at timestamptz default now());
create table if not exists public.services(id uuid primary key default gen_random_uuid(),title text not null,description text,icon text,sort_order int default 0,published boolean default true,created_at timestamptz default now());
create table if not exists public.inquiries(id uuid primary key default gen_random_uuid(),name text,email text,message text,status text default 'new',created_at timestamptz default now());
create table if not exists public.site_settings(key text primary key,value text,updated_at timestamptz default now());
create or replace function public.is_novex_admin() returns boolean language sql security definer set search_path=public as $$ select exists(select 1 from public.admin_users where user_id=auth.uid()) $$;
alter table public.admin_users enable row level security;alter table public.projects enable row level security;alter table public.services enable row level security;alter table public.inquiries enable row level security;alter table public.site_settings enable row level security;
create policy "admins manage admin list" on public.admin_users for all to authenticated using (public.is_novex_admin()) with check (public.is_novex_admin());
create policy "public read published projects" on public.projects for select using (published=true or public.is_novex_admin());
create policy "admins manage projects" on public.projects for all to authenticated using (public.is_novex_admin()) with check (public.is_novex_admin());
create policy "public read published services" on public.services for select using (published=true or public.is_novex_admin());
create policy "admins manage services" on public.services for all to authenticated using (public.is_novex_admin()) with check (public.is_novex_admin());
create policy "public submit inquiries" on public.inquiries for insert to anon,authenticated with check (true);
create policy "admins manage inquiries" on public.inquiries for all to authenticated using (public.is_novex_admin()) with check (public.is_novex_admin());
create policy "public read settings" on public.site_settings for select using (true);
create policy "admins manage settings" on public.site_settings for all to authenticated using (public.is_novex_admin()) with check (public.is_novex_admin());
-- After creating your first Auth user, add its UUID here:
-- insert into public.admin_users(user_id) values ('YOUR-AUTH-USER-UUID');