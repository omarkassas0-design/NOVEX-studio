# NOVEX Studio

Bilingual premium digital agency website and CMS. Next.js 15 + TypeScript + Supabase + Cloudflare Workers.

## Setup
1. npm install
2. Copy .env.example to .env.local and set Supabase URL and anon key.
3. Run supabase/schema.sql in Supabase SQL Editor.
4. Create an Auth user, then insert its UUID into public.admin_users.
5. npm run dev; open /admin.

Cloudflare: set the same two public variables. Build: npm run cf:build. Deploy: npm run cf:deploy. Connect production to main.
