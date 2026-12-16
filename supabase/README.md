# Supabase setup for NOVEX

The application uses the existing Supabase project, Supabase Auth and Row Level Security. The browser only receives `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` (or the project's publishable key). Never expose a service-role key.

## Before applying the migration

1. Open the existing Supabase project and inspect the current columns, constraints, indexes, policies and the definition of `public.is_novex_admin()`.
2. Export a schema backup first.
3. Compare the migration with the live schema. This project has previously used `admin_users`, `projects`, `services`, `inquiries`, and `site_settings`, with `faqs` and `seo_metadata` also included in the CMS model. Existing tables and rows are preserved by `CREATE TABLE IF NOT EXISTS`; missing expected columns are added with `ADD COLUMN IF NOT EXISTS`.
4. The migration deliberately stops if `public.is_novex_admin()` is missing. Do not replace that function blindly; review its SECURITY DEFINER search path and membership check.
5. Review existing RLS policies. PostgreSQL permissive policies combine with OR, so old broad policies with different names can weaken the policy set added here. Remove/replace only after reviewing their purpose.
6. Apply `migrations/202612170001_novex_cms.sql` in a staging project first, then production after backup and review.

## Administrator access

The migration does not create, delete or promote any administrator. It preserves the current `admin_users` rows. The admin screen signs in with Supabase Auth and separately verifies that the signed-in UID exists in `public.admin_users`; database operations remain protected by RLS and `public.is_novex_admin()`.

## Environment

Copy `.env.example` to `.env.local` and set the existing project's URL and public anon/publishable key. Do not put secrets in `NEXT_PUBLIC_` variables.

## Data model expected by this frontend

- `projects`: `id`, `slug`, `title`, `category`, `description`, `cover_image`, `live_url`, `content`, `published`, `featured`, `sort_order`.
- `services`: `id`, `name`, `name_ar`, `description`, `description_ar`, `active`, `sort_order`.
- `inquiries`: `id`, `name`, `email`, `company`, `message`, `status`, `admin_notes`, `created_at`.
- `site_settings`: `key`, `value`.
- `faqs`: `id`, `question`, `answer`, `question_ar`, `answer_ar`, `active`, `sort_order`.
- `seo_metadata`: `id`, `page_path`, `title`, `description`, `og_image`, `robots_index`.

The migration is an additive baseline, not a substitute for checking the actual production schema. It does not contain project credentials or sample/demo content.
