# NOVEX Studio — Visual Redesign

A complete visual redesign of the NOVEX Studio website. This package is independent and has **not** been uploaded to GitHub.

## What changed
- New editorial art direction: warm paper background, charcoal typography and vivid orange accents.
- New asymmetric hero, graphic artwork, project gallery, service list, studio section and contact layout.
- Responsive desktop/mobile layout.
- Arabic / English switch with RTL layout.
- Project and service content still loads from the existing Supabase tables.
- Contact form still inserts into `public.inquiries`.
- Admin sign-in and CMS continue using the existing Supabase Auth and tables: `admin_users`, `projects`, `services`, `inquiries`, and `site_settings`.
- Project detail pages continue to read published projects from Supabase.

## Backend compatibility
This is a frontend redesign, not a database migration. It keeps the existing Supabase project, tables, auth and environment variable names. **Do not run a new schema migration just for this design.** Keep your current Supabase data and administrator record.

Required environment variables:

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
```

## Run locally
1. Extract the ZIP.
2. Open the extracted folder in your terminal.
3. Run `npm install`.
4. Copy `.env.example` to `.env.local` and add your existing Supabase URL and anon key.
5. Run `npm run dev`.
6. Open `http://localhost:3000` and `http://localhost:3000/admin`.

## Cloudflare
The existing OpenNext / Wrangler setup is retained:

```bash
npm run cf:build
npm run cf:deploy
```

Configure the two `NEXT_PUBLIC_...` variables in your Cloudflare build environment before building.

## Important notes
- No GitHub files were changed by creating this ZIP.
- No database tables or records were changed.
- No production deployment was performed.
- The build has not been run in this environment; install dependencies and run `npm run typecheck` / `npm run build` before deploying.
