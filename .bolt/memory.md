# Project memory

## Product intent & audience

- Website Bánh đa/Bánh tráng (Vietnamese rice paper/cake craft village products), Vietnamese-language audience.
- Implementing MOD-01 (Trang chủ) per spec, route `/banh-da`, with 7 functions FUN-01-01…07: banner slider, search (with suggestions, popular keywords, diacritic-insensitive), featured product grid, craft village section (3-step bánh making), news, recipe modal, contact message form.

## Brand personality & voice

- Rustic, traditional craft-village feel; Vietnamese UI copy; friendly tone for community messaging ("Gửi lời nhắn").

## Visual design & UX direction

- Real photography sourced from Pexels (replaces local mockup images).
- Banner with 3 rotating slides; search with live suggestions; modal window for recipe content; product grid with price labels.
- Demo/pricing/news content marked as illustrative placeholder on page.

## Decisions, constraints & rationale

- Supabase is the project's backend; connection via environment variables (already configured in project).
- Contact form writes to a new Supabase table — insert-only, not publicly readable (write-only from public page).
- Form shows submitting state plus success/error feedback.
- Routing: pages registered in a route table with lazy imports; `/banh-da` added for MOD-01.
- Dependencies: `lucide-react` was missing from the main project; added for icons.
- Build must pass; verified after changes.

## Open questions & assumptions

- Product prices and news articles are still placeholder/sample content — real data sourcing pending.
- Remaining modules beyond MOD-01 not yet implemented.
- Admin/moderation flow for stored contact messages not yet defined.
