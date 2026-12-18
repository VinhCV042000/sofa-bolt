# Project memory

## Product intent & audience

- User is building a Vietnamese rice paper/crisp cracker ("bánh tráng / bánh đa") product-line website, driven by module design docs (`docs-banh-da-banh-trang/modules/MOD-xx.md`).
- Workflow: user provides a module doc → assistant analyzes existing source and implements the screen (CRUD or page) per module.
- Current focus: MOD-01 — homepage with 7 sections: Banner → Search → Featured products → Craft villages (làng nghề) → News → Recipes → CTA.
- Audience: Vietnamese-language end users.

## Brand personality & voice

- Vietnamese-language UI and replies.
- Warm, craft-heritage ("làng nghề") brand feel; assistant suggested temp brand name "Bánh Tráng Làng" pending user confirmation.

## Visual design & UX direction

- Stack: Vite + React + TS + MUI.
- Color direction: warm tones — cream (bánh tráng), terracotta/clay, green; explicitly avoid purple.
- Homepage pattern (from sofa21, closest model): page (`src/pages/<site>.tsx`) → view (`src/sections/<site>/view/`) → static data file → optional store; nav in `config-nav-<site>-pages.tsx`, routes in `src/routes/sections/main.tsx`.
- MOD-01 homepage sections ordered per doc; content initially static, then read from Supabase with fallback to static data (sofa2-cms-client pattern: client reads published data, falls back if none).

## Decisions, constraints & rationale

- Data persistence via Supabase (`src/lib/supabase.ts` exists; prior CMS migrations in `supabase/migrations/`); homepage content to be stored in a homepage-content table (banner, featured products, villages, news, recipes, CTA).
- New route at `/` for the bánh tráng homepage; existing pages remain untouched.
- Repo docs `docs/sofa2-measurement-integrations.md` and `docs/sofa2-source-audit-roadmap.md` are unrelated to this project.
- Existing sofa21 homepage content is fully static in code, not yet Supabase-connected.

## Open questions & assumptions

- Awaiting user confirmation of brand name; temporary placeholder "Bánh Tráng Làng" in use.
- Unknown: whether further module docs (MOD-02+) exist or the authentication/role requirements for any admin screens (await module docs; any auth must use secure storage — never store credentials in code or memory).
