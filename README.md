# NOVEX Studio — White & Blue Rebuild

A new editorial visual system for NOVEX Studio, built on the existing Next.js / React / Supabase / Cloudflare stack. This ZIP is independent and has not been uploaded to GitHub.

## What is included

- Rebuilt responsive homepage with a distinct editorial composition, asymmetrical hero, graphic brand mark, selected-work area, capabilities list, studio section and contact form.
- Manual English / Arabic switch with RTL layout.
- Published project cards and detail pages read from the existing Supabase `projects` table. No fake project portfolio is shown when the database has no published records.
- Services read from Supabase with a small copy fallback if the table is empty/unavailable.
- Contact form inserts into `public.inquiries`.
- Reworked `/admin` CMS for projects, services, enquiries, site settings, FAQs and SEO metadata.
- Admin sign-in checks Supabase Auth and verifies the UID against `public.admin_users`; RLS remains the security boundary.
- Additive Supabase migration, schema notes, design system and `AGENTS.md` engineering contract.
- Existing OpenNext / Wrangler Cloudflare configuration retained.

## Brand rules

White `#FFFFFF`, royal blue `#1746C8`, pale blue `#DCEBFF`, navy `#142B52`. The palette is intentionally locked; only the layout and design language have changed.

## Supabase

See [`supabase/README.md`](supabase/README.md) before applying the migration. It is intentionally additive and does not delete or seed production data. It expects the existing `public.is_novex_admin()` helper and preserves the existing administrator allow-list. Review live columns and RLS policies before applying; PostgreSQL permissive policies combine with OR.

Environment variables:

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_OR_PUBLISHABLE_KEY
```

Never place the service-role key in frontend code or any `NEXT_PUBLIC_` variable.

## Run locally

```bash
npm install
cp .env.example .env.local
# Add the existing Supabase URL and public anon/publishable key to .env.local
npm run dev
```

Open `http://localhost:3000` and `http://localhost:3000/admin`.

## Verification

```bash
npm run typecheck
npm run build
npm run cf:build
```

These checks must be run in an environment with dependencies installed and valid configuration. No live Supabase migration, production deployment, or GitHub push is performed by preparing this ZIP.
