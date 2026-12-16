-- NOVEX CMS baseline. Additive and repeatable: does not drop tables, rows, users, or policies outside this migration.
-- Run only after reviewing the existing Supabase schema. Existing tables are preserved by CREATE TABLE IF NOT EXISTS.

create extension if not exists pgcrypto;

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  category text,
  description text,
  cover_image text,
  live_url text,
  content text,
  published boolean not null default false,
  featured boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  name_ar text,
  description text,
  description_ar text,
  active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  company text,
  message text not null,
  status text not null default 'new' check (status in ('new','in_progress','closed')),
  admin_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.site_settings (
  key text primary key,
  value text,
  updated_at timestamptz not null default now()
);

create table if not exists public.faqs (
  id uuid primary key default gen_random_uuid(),
  question text not null,
  answer text not null,
  question_ar text,
  answer_ar text,
  active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.seo_metadata (
  id uuid primary key default gen_random_uuid(),
  page_path text not null unique,
  title text,
  description text,
  og_image text,
  robots_index boolean not null default true,
  updated_at timestamptz not null default now()
);

-- Add columns required by this application when an older table exists without them.
alter table public.projects add column if not exists slug text;
alter table public.projects add column if not exists title text;
alter table public.projects add column if not exists category text;
alter table public.projects add column if not exists description text;
alter table public.projects add column if not exists cover_image text;
alter table public.projects add column if not exists live_url text;
alter table public.projects add column if not exists content text;
alter table public.projects add column if not exists published boolean not null default false;
alter table public.projects add column if not exists featured boolean not null default false;
alter table public.projects add column if not exists sort_order integer not null default 0;
alter table public.services add column if not exists name text;
alter table public.services add column if not exists name_ar text;
alter table public.services add column if not exists description text;
alter table public.services add column if not exists description_ar text;
alter table public.services add column if not exists active boolean not null default true;
alter table public.services add column if not exists sort_order integer not null default 0;
alter table public.inquiries add column if not exists name text;
alter table public.inquiries add column if not exists email text;
alter table public.inquiries add column if not exists company text;
alter table public.inquiries add column if not exists message text;
alter table public.inquiries add column if not exists status text not null default 'new';
alter table public.inquiries add column if not exists admin_notes text;
alter table public.site_settings add column if not exists value text;
alter table public.faqs add column if not exists question text;
alter table public.faqs add column if not exists answer text;
alter table public.faqs add column if not exists question_ar text;
alter table public.faqs add column if not exists answer_ar text;
alter table public.faqs add column if not exists active boolean not null default true;
alter table public.faqs add column if not exists sort_order integer not null default 0;
alter table public.seo_metadata add column if not exists page_path text;
alter table public.seo_metadata add column if not exists title text;
alter table public.seo_metadata add column if not exists description text;
alter table public.seo_metadata add column if not exists og_image text;
alter table public.seo_metadata add column if not exists robots_index boolean not null default true;

create index if not exists projects_public_order_idx on public.projects (published, sort_order);
create index if not exists services_public_order_idx on public.services (active, sort_order);
create index if not exists inquiries_created_at_idx on public.inquiries (created_at desc);
create index if not exists faqs_public_order_idx on public.faqs (active, sort_order);

-- The existing project already uses this SECURITY DEFINER membership helper.
-- If it is absent, stop here and create/review it before enabling admin policies.
do $$ begin
  if to_regprocedure('public.is_novex_admin()') is null then
    raise exception 'Required function public.is_novex_admin() is missing. Create and review the existing NOVEX admin helper before applying admin policies.';
  end if;
end $$;

alter table public.admin_users enable row level security;
alter table public.projects enable row level security;
alter table public.services enable row level security;
alter table public.inquiries enable row level security;
alter table public.site_settings enable row level security;
alter table public.faqs enable row level security;
alter table public.seo_metadata enable row level security;

-- Users can only verify their own membership row; admins can manage the allow-list.
drop policy if exists "NOVEX admin_users self read" on public.admin_users;
create policy "NOVEX admin_users self read" on public.admin_users for select to authenticated using (user_id = auth.uid());
drop policy if exists "NOVEX admins manage admin_users" on public.admin_users;
create policy "NOVEX admins manage admin_users" on public.admin_users for all to authenticated using (public.is_novex_admin()) with check (public.is_novex_admin());

-- Published content is readable publicly. All writes are admin-only.
drop policy if exists "NOVEX public read published projects" on public.projects;
create policy "NOVEX public read published projects" on public.projects for select to anon, authenticated using (published = true or public.is_novex_admin());
drop policy if exists "NOVEX admins manage projects" on public.projects;
create policy "NOVEX admins manage projects" on public.projects for all to authenticated using (public.is_novex_admin()) with check (public.is_novex_admin());

drop policy if exists "NOVEX public read active services" on public.services;
create policy "NOVEX public read active services" on public.services for select to anon, authenticated using (active = true or public.is_novex_admin());
drop policy if exists "NOVEX admins manage services" on public.services;
create policy "NOVEX admins manage services" on public.services for all to authenticated using (public.is_novex_admin()) with check (public.is_novex_admin());

drop policy if exists "NOVEX public submit inquiries" on public.inquiries;
create policy "NOVEX public submit inquiries" on public.inquiries for insert to anon, authenticated with check (status = 'new' and admin_notes is null);
drop policy if exists "NOVEX admins manage inquiries" on public.inquiries;
create policy "NOVEX admins manage inquiries" on public.inquiries for all to authenticated using (public.is_novex_admin()) with check (public.is_novex_admin());

-- Site settings are intentionally admin-only: do not expose private configuration to anonymous visitors.
drop policy if exists "NOVEX admins manage site_settings" on public.site_settings;
create policy "NOVEX admins manage site_settings" on public.site_settings for all to authenticated using (public.is_novex_admin()) with check (public.is_novex_admin());

drop policy if exists "NOVEX public read active faqs" on public.faqs;
create policy "NOVEX public read active faqs" on public.faqs for select to anon, authenticated using (active = true or public.is_novex_admin());
drop policy if exists "NOVEX admins manage faqs" on public.faqs;
create policy "NOVEX admins manage faqs" on public.faqs for all to authenticated using (public.is_novex_admin()) with check (public.is_novex_admin());

drop policy if exists "NOVEX public read seo metadata" on public.seo_metadata;
create policy "NOVEX public read seo metadata" on public.seo_metadata for select to anon, authenticated using (robots_index = true or public.is_novex_admin());
drop policy if exists "NOVEX admins manage seo metadata" on public.seo_metadata;
create policy "NOVEX admins manage seo_metadata" on public.seo_metadata for all to authenticated using (public.is_novex_admin()) with check (public.is_novex_admin());

grant select on public.projects, public.services, public.faqs, public.seo_metadata to anon, authenticated;
grant insert on public.inquiries to anon, authenticated;
grant select, insert, update, delete on public.admin_users, public.projects, public.services, public.inquiries, public.site_settings, public.faqs, public.seo_metadata to authenticated;
