# Skill application record

This document records which parts of the user's `MY_AI_SKILLS_LIBRARY.md` were applied to this rebuild, and what was not run or installed.

| Reference | Applied to this project | Limits / not claimed |
|---|---|---|
| Hallmark | Existing stack and brand constraints inspected; new section rhythm and asymmetrical layout; no invented metrics/testimonials; responsive and reduced-motion considerations; preserve routes/forms/CMS wiring. | Hallmark CLI/browser sloplint and fresh-context review were not run in this environment. |
| Unslop | Removed the previous template-like orange visual direction; replaced it with a restrained editorial composition, real typography hierarchy, purposeful geometry, and no generic gradient/glass-card pattern. | The official Unslop plugin/script was not installed or invoked. |
| Hairline | Considered and intentionally not used. | This site does not need a bespoke interactive diagram or visual explainer. |
| Astryx | Compatibility reviewed: Astryx currently requires React 19+ and StyleX; current project is React 19 + Tailwind v4/custom CSS. Kept the existing styling architecture instead of introducing a second design system without a component-system need. | Astryx packages and CLI were not installed. |
| 21st.dev Magic MCP | Checked current status: Magic MCP has been superseded by the unified 21st MCP; kept the website free of MCP runtime coupling. | No 21st account/MCP connection was available, so no remote component generation/search was performed. |
| Agentic Best Practices | Added `AGENTS.md` with project constraints, boundaries, architecture, commands, verification gates, and explicit project-specific overrides; preserved data/auth boundaries; documented migration safety. | The repository's bootstrap scripts and automated validation were not run. |
| Engineering Skills | Performed a scoped evidence-based review of the provided source: found the incorrect README palette description, sample project fallbacks, missing migration documentation, and admin table mapping/access-check gaps; addressed these in the rebuild. | The official `auditing-repositories` skill itself was not installed/run, and this is not represented as a full formal audit. |

## Review findings addressed

1. Previous README described orange/cream styling even though the required identity is white/blue — corrected.
2. Static fallback projects could present portfolio entries not confirmed by the database — removed; empty state is shown instead.
3. Admin queried a non-existent `settings` relation rather than `site_settings` — corrected and expanded CMS navigation.
4. Admin relied on an Auth session without checking the `admin_users` allow-list — added explicit UID membership verification, with RLS still required.
5. Project detail route used hand-built REST URL strings — changed to URLSearchParams and guarded response handling.
6. No Supabase migration/setup handoff was included — added an additive migration and an explicit live-schema/RLS review guide.

## Remaining verification

- `npm install`, `npm run typecheck`, `npm run build`, and `npm run cf:build` must be run with package registry access and the target environment.
- The migration must be compared against the actual Supabase production schema and existing policies before applying.
- Browser checks at desktop/mobile breakpoints and a real Supabase sign-in/contact-form test remain pending.
