/*
# Create banh_trang_home_content table

1. Plain-English explanation
- Stores editable homepage content for the "Bánh Tráng Làng" site, one row per section item (banner headline, featured product, craft village, news card, recipe card, CTA text).
- The frontend reads published rows ordered by `sort_order` and falls back to built-in static content when the table is empty.

2. New Tables
- `banh_trang_home_content`
  - `id` (uuid, primary key)
  - `section` (text, not null): one of 'banner', 'search', 'products', 'villages', 'news', 'recipes', 'cta'
  - `title` (text, not null): display title/headline
  - `subtitle` (text): category, province, cooking time, etc.
  - `description` (text): longer supporting text
  - `image_url` (text): photo for the item
  - `link` (text): optional href
  - `price` (text): display price (products only)
  - `status` (text, not null, default 'published'): 'published' or 'draft'
  - `sort_order` (integer, not null, default 0): display order within a section
  - `created_at` (timestamptz, default now)

3. Security
- Enable RLS on `banh_trang_home_content`.
- This is a single-tenant, no-sign-in app: grant SELECT/INSERT/UPDATE/DELETE to `anon` + `authenticated` and use `USING (true)` policies, documented as intentionally public.
*/

CREATE TABLE IF NOT EXISTS banh_trang_home_content (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  section text NOT NULL,
  title text NOT NULL,
  subtitle text,
  description text,
  image_url text,
  link text,
  price text,
  status text NOT NULL DEFAULT 'published',
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE banh_trang_home_content ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON banh_trang_home_content TO anon, authenticated;

DROP POLICY IF EXISTS "Public read home content" ON banh_trang_home_content;
CREATE POLICY "Public read home content"
ON banh_trang_home_content FOR SELECT
TO anon, authenticated
USING (true);

DROP POLICY IF EXISTS "Public insert home content" ON banh_trang_home_content;
CREATE POLICY "Public insert home content"
ON banh_trang_home_content FOR INSERT
TO anon, authenticated
WITH CHECK (true);

DROP POLICY IF EXISTS "Public update home content" ON banh_trang_home_content;
CREATE POLICY "Public update home content"
ON banh_trang_home_content FOR UPDATE
TO anon, authenticated
USING (true)
WITH CHECK (true);

DROP POLICY IF EXISTS "Public delete home content" ON banh_trang_home_content;
CREATE POLICY "Public delete home content"
ON banh_trang_home_content FOR DELETE
TO anon, authenticated
USING (true);
