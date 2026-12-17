# Project memory

## Product intent & audience

- User works with design documentation ("docs-banh-da-banh-trang", module spec `MOD-01.md`) and wants full screens built from it; docs were not found in the current project.
- Existing project contains a "sofa2" source with modules already using Supabase — user expects similar data-layer patterns.

## Brand personality & voice

- Vietnamese-speaking user; respond in Vietnamese.

## Visual design & UX direction

- UI copy and screen labels should be in Vietnamese.
- Follow existing sofa2 screen conventions as reference patterns (not yet analyzed in detail).

## Decisions, constraints & rationale

- Default to development behavior when info is missing (framework `DEFAULT_TO_DEV`).
- Use Supabase for data persistence, consistent with existing sofa2 modules.
- When referenced docs are missing, ask user to paste/upload content rather than inventing requirements.

## Open questions & assumptions

- `docs-banh-da-banh-trang` and `MOD-01.md` not present in workspace — assume they belong to a separate project or pending upload; need content to proceed.
- Assumption: MOD-01 screens should integrate with the same Supabase backend as sofa2 (unconfirmed).