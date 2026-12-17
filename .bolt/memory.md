# Project memory

## Product intent & audience

- User is building an admin/management screen set based on design docs for a "bánh đa / bánh tráng" (Vietnamese rice paper/crisp cracker) product line.
- Workflow: user provides module design docs (`docs-banh-da-banh-trang/modules/MOD-xx.md`); assistant analyzes them and implements full screens (CRUD: thêm/sửa/xóa/cập nhật) per module.
- Current focus: MOD-01 — its source file was not present in the project; user asked to upload/paste content.

## Brand personality & voice

- Vietnamese-language product and UI; assistant replies in Vietnamese when the user writes Vietnamese.

## Visual design & UX direction

- Admin screens should include full CRUD functionality, consistent with an existing client-facing site.
- Pattern established from prior work: module-based CMS screens (sofa2 project) with Supabase as backend storage — reuse this approach.

## Decisions, constraints & rationale

- Data persistence via Supabase; admin screens must stay compatible with the client-facing pages.
- Existing docs in repo (`docs/sofa2-measurement-integrations.md`, `docs/sofa2-source-audit-roadmap.md`) are unrelated to the bánh tráng project.
- Design docs referenced by the user live outside the uploaded project; they must be pasted or uploaded before implementation can start.

## Open questions & assumptions

- Assumption: MOD-01 follows the same admin CRUD + Supabase pattern as the prior sofa2 CMS modules — confirm once MOD-01 content is available.
- Unknown: full contents of MOD-01 and whether other module docs (MOD-02+) exist or will follow.
- Unknown: any authentication/role requirements for the admin screens (await module doc).