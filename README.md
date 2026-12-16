# NOVEX Studio

Premium bilingual agency website and Supabase-powered admin workspace.

## Stack
Next.js 15 · TypeScript · Supabase Auth/Database · Cloudflare Workers via OpenNext.

## Setup
1. Copy .env.example to .env.local and set Supabase project URL + anon key.
2. Run supabase/schema.sql in the Supabase SQL editor.
3. Create the first user in Supabase Auth, then insert that user's UUID into public.admin_users.
4. npm install && npm run dev.

## Admin
Open /admin. Only users listed in public.admin_users can access management data (enforced by RLS).

## Cloudflare
Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY as build-time variables/secrets, then run npm run cf:build and npm run cf:deploy.

The portfolio currently contains editorial project showcases. Replace/add real project media and copy through the admin and Supabase tables.