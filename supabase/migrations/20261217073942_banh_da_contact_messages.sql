/*
# Create banh_da_contact_messages table (single-tenant, no auth)

1. New Tables
- `banh_da_contact_messages`
  - `id` (uuid, primary key)
  - `name` (text, not null) — tên người gửi
  - `email` (text, not null) — email hồi âm
  - `message` (text, not null) — lời nhắn
  - `interest` (text, nullable) — sản phẩm/chuyện đang quan tâm
  - `created_at` (timestamptz, default now())
2. Security
- Enable RLS on `banh_da_contact_messages`.
- Grant INSERT to `anon` + `authenticated` only: any visitor can send a message,
  but messages are private — no public SELECT, UPDATE, or DELETE.
- Insert-only policy keeps submitted messages unreadable through the Data API.
*/

CREATE TABLE IF NOT EXISTS banh_da_contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  message text NOT NULL,
  interest text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE banh_da_contact_messages ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON banh_da_contact_messages TO anon, authenticated;

DROP POLICY IF EXISTS "anon_insert_banh_da_contact_messages" ON banh_da_contact_messages;
CREATE POLICY "anon_insert_banh_da_contact_messages"
ON banh_da_contact_messages FOR INSERT
TO anon, authenticated
WITH CHECK (true);