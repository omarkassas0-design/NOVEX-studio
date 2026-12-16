# NOVEX Studio — Agent Engineering Contract

## Role and priorities
Work as a senior product engineer and design-minded frontend developer. Priorities, in order: preserve the existing Supabase data/auth contract; security and data integrity; usable and accessible interaction; distinctive visual craft; maintainable implementation.

## Project overview
- Next.js 15 App Router, React 19, TypeScript, Tailwind CSS v4, custom CSS, Supabase JS v2.
- Cloudflare deployment through OpenNext and Wrangler.
- Brand palette is fixed: white `#FFFFFF`, royal blue `#1746C8`, pale blue `#DCEBFF`, navy `#142B52`. Do not introduce unrelated accent palettes.
- Existing database entities: `admin_users`, `projects`, `services`, `inquiries`, `site_settings`, `faqs`, `seo_metadata`.
- Existing admin membership helper: `public.is_novex_admin()` (SECURITY DEFINER). Do not replace it without inspecting the live definition.

## Boundaries
- Always use the public Supabase anon/publishable key in browser code and rely on RLS.
- Never expose a service-role key to the browser or commit credentials.
- Never seed fake projects, testimonials, client logos, metrics, or performance claims.
- Never drop or truncate production tables or modify live data as part of a frontend redesign.
- Ask before destructive schema changes, deployment, or pushing to GitHub.
- Keep Arabic/English manual language switching; do not infer language from device settings.

## Architecture
- `src/lib/supabase.ts`: singleton browser client and shared data types.
- `src/app/page.tsx`: public homepage and contact form.
- `src/app/work/[slug]/page.tsx`: published project detail route.
- `src/app/admin/page.tsx`: authenticated CMS; admin allow-list check plus RLS enforcement.
- `supabase/migrations/`: additive SQL migrations; review against the live schema before applying.

## Commands and verification gates
- `npm run dev`: local development.
- `npm run typecheck`: TypeScript check.
- `npm run build`: Next.js production build.
- `npm run cf:build`: OpenNext Cloudflare build.
- A change is not complete until typecheck and production build pass, and relevant UI flows are reviewed at mobile and desktop widths. Do not claim checks passed unless commands were run and their output inspected.

## Design process
Use the user's recorded skill library as a working method:
1. Hallmark: inspect the existing stack and content, preserve the locked palette and information intent, vary page structure, use honest copy, and review responsive/accessibility details.
2. Unslop: critique generic patterns, gradients, decorative noise, repeated cards, and ungrounded claims; refine hierarchy, spacing, typography, and interaction.
3. Hairline: use only if a bespoke interactive diagram or visual explainer genuinely benefits the product.
4. Astryx: evaluate compatibility before adoption; do not add a second component system when custom CSS and the existing stack are a better fit.
5. 21st.dev: discover/reuse components only when a specific component need exists and the current MCP is available; current project is not coupled to the service.
6. Agentic Best Practices: plan before multi-file changes, preserve existing behavior, handle errors, secure boundaries, and verify changes.
7. Engineering Skills: perform evidence-based repository review when scope/risk warrants it; findings must identify evidence and verification gaps.

## Project-specific decisions
- Custom CSS is retained instead of introducing Astryx/StyleX because the current app is already Tailwind v4 + custom CSS; no shared component-system need justified a migration.
- Hairline is not used because this site does not require an interactive diagram or bespoke vector explainer.
- 21st.dev is not a runtime dependency; the existing page can be implemented without external component MCP coupling.
- Supabase migrations are additive and do not create an administrator account. The existing authorised admin user must remain in `admin_users`.
