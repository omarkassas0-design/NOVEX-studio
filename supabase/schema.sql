-- NOVEX Studio database setup. Safe to run once on a fresh Supabase project.
create extension if not exists pgcrypto;

create table if not exists public.projects (
 id uuid primary key default gen_random_uuid(),
 title text not null,
 title_ar text not null default '',
 slug text not null unique,
 category text not null default 'Website',
 category_ar text not null default '',
 summary text not null default '',
 summary_ar text not null default '',
 description text not null default '',
 description_ar text not null default '',
 cover_url text,
 gallery text[] not null default '{}',
 featured boolean not null default false,
 published boolean not null default false,
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now()
);

create table if not exists public.services (
 id uuid primary key default gen_random_uuid(),
 title text not null,
 title_ar text not null default '',
 slug text not null unique,
 description text not null default '',
 description_ar text not null default '',
 icon text not null default 'globe',
 published boolean not null default true,
 sort_order int not null default 0,
 created_at timestamptz not null default now()
);

create table if not exists public.inquiries (
 id uuid primary key default gen_random_uuid(),
 name text not null,
 email text not null,
 company text,
 service text,
 budget text,
 message text not null,
 status text not null default 'new' check(status in ('new','contacted','in_progress','closed')),
 created_at timestamptz not null default now()
);

create table if not exists public.site_settings (
 key text primary key,
 value text not null default '',
 updated_at timestamptz not null default now()
);

alter table public.projects enable row level security;
alter table public.services enable row level security;
alter table public.inquiries enable row level security;
alter table public.site_settings enable row level security;

-- Remove existing policies on these tables before recreating this schema's policies.
drop policy if exists "Public read published projects" on public.projects;
drop policy if exists "Admins manage projects" on public.projects;
drop policy if exists "Public read published services" on public.services;
drop policy if exists "Admins manage services" on public.services;
drop policy if exists "Anyone can submit inquiry" on public.inquiries;
drop policy if exists "Admins read and update inquiries" on public.inquiries;
drop policy if exists "Public read site settings" on public.site_settings;
drop policy if exists "Admins manage site settings" on public.site_settings;

create policy "Public read published projects" on public.projects
 for select to anon, authenticated using (published = true);
create policy "Admins manage projects" on public.projects
 for all to authenticated
 using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
 with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy "Public read published services" on public.services
 for select to anon, authenticated using (published = true);
create policy "Admins manage services" on public.services
 for all to authenticated
 using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
 with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy "Anyone can submit inquiry" on public.inquiries
 for insert to anon, authenticated with check (
  length(trim(name)) > 0 and length(trim(email)) > 3 and length(trim(message)) > 0
 );
create policy "Admins read and update inquiries" on public.inquiries
 for all to authenticated
 using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
 with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy "Public read site settings" on public.site_settings
 for select to anon, authenticated using (true);
create policy "Admins manage site settings" on public.site_settings
 for all to authenticated
 using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
 with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

-- Portfolio image bucket. Public can view images; only admins can upload/update/delete.
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values ('portfolio','portfolio',true,10485760,array['image/jpeg','image/png','image/webp','image/avif'])
on conflict (id) do update set public=true,file_size_limit=10485760,
 allowed_mime_types=array['image/jpeg','image/png','image/webp','image/avif'];

drop policy if exists "Public read portfolio files" on storage.objects;
drop policy if exists "Admins upload portfolio files" on storage.objects;
drop policy if exists "Admins update portfolio files" on storage.objects;
drop policy if exists "Admins delete portfolio files" on storage.objects;
create policy "Public read portfolio files" on storage.objects
 for select to anon, authenticated using (bucket_id='portfolio');
create policy "Admins upload portfolio files" on storage.objects
 for insert to authenticated with check (bucket_id='portfolio' and (auth.jwt() -> 'app_metadata' ->> 'role')='admin');
create policy "Admins update portfolio files" on storage.objects
 for update to authenticated using (bucket_id='portfolio' and (auth.jwt() -> 'app_metadata' ->> 'role')='admin')
 with check (bucket_id='portfolio' and (auth.jwt() -> 'app_metadata' ->> 'role')='admin');
create policy "Admins delete portfolio files" on storage.objects
 for delete to authenticated using (bucket_id='portfolio' and (auth.jwt() -> 'app_metadata' ->> 'role')='admin');

-- Optional starter services. Change or remove these from /admin after setup.
insert into public.services(title,title_ar,slug,description,description_ar,sort_order,published) values
 ('Web Design & Development','تصميم وتطوير المواقع','web-design-development','Modern, high-performing websites built around your business goals.','مواقع عصرية وعالية الأداء مصممة لتحقيق أهداف عملك.',1,true),
 ('E-commerce','المتاجر الإلكترونية','e-commerce','Online stores designed to turn visitors into customers.','متاجر إلكترونية مصممة لتحويل الزوار إلى عملاء.',2,true),
 ('Digital Solutions','الحلول الرقمية','digital-solutions','Custom web applications, dashboards and booking systems.','تطبيقات ويب ولوحات تحكم وأنظمة حجز مخصصة.',3,true)
on conflict (slug) do nothing;
