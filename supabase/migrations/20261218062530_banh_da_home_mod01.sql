/*
# MOD-01 Trang chủ Bánh đa / Bánh tráng

1. Bảng mới
- `banh_da_home_blocks`: nội dung các khối trang chủ (banner, tìm kiếm, sản phẩm nổi bật,
  làng nghề, tin tức, công thức, CTA).
  - `id` (uuid, khóa chính)
  - `section` (text: banner | search | product | village | story | recipe | cta)
  - `title`, `subtitle`, `description`, `image`, `tag`, `price` (nội dung hiển thị)
  - `link_label`, `link_href` (nhãn và đích của nút hành động)
  - `status` (text: published | draft | hidden)
  - `sort_order` (số nguyên, số nhỏ hiển thị trước)
  - `created_at`, `updated_at` (thời gian tạo / cập nhật)
- `banh_da_contact_messages` (đã tạo ở migration trước — tạo lại an toàn bằng IF NOT EXISTS):
  - `id` (uuid, khóa chính)
  - `name`, `email`, `message`, `interest` (nội dung khách nhập)
  - `created_at` (thời điểm gửi)
2. Dữ liệu mẫu
- Chèn nội dung mẫu tiếng Việt cho 7 khối theo MOD-01 (trạng thái published), chỉ khi bảng trống.
- Cột `image` lưu tên ảnh gợi ý (được app đổi thành ảnh thật kèm sẵn).
3. Bảo mật
- Bật RLS trên cả hai bảng.
- Ứng dụng không có đăng nhập: mọi policy áp cho `anon, authenticated`.
  - `banh_da_home_blocks`: cho phép đọc và ghi nội dung trang chủ.
  - `banh_da_contact_messages`: chỉ cho phép khách GỬI lời nhắn (INSERT), không cho đọc.
- GRANT tối thiểu tương ứng cho `anon, authenticated`.
*/

CREATE TABLE IF NOT EXISTS banh_da_home_blocks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  section text NOT NULL,
  title text NOT NULL DEFAULT '',
  subtitle text NOT NULL DEFAULT '',
  description text NOT NULL DEFAULT '',
  image text NOT NULL DEFAULT '',
  tag text NOT NULL DEFAULT '',
  price text NOT NULL DEFAULT '',
  link_label text NOT NULL DEFAULT '',
  link_href text NOT NULL DEFAULT '',
  status text NOT NULL DEFAULT 'published',
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS banh_da_home_blocks_section_idx ON banh_da_home_blocks (section, sort_order);

CREATE TABLE IF NOT EXISTS banh_da_contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  message text NOT NULL,
  interest text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE banh_da_home_blocks ENABLE ROW LEVEL SECURITY;
ALTER TABLE banh_da_contact_messages ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON banh_da_home_blocks TO anon, authenticated;
GRANT INSERT ON banh_da_contact_messages TO anon, authenticated;

DROP POLICY IF EXISTS "banh_da_home_blocks_select" ON banh_da_home_blocks;
CREATE POLICY "banh_da_home_blocks_select" ON banh_da_home_blocks
FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "banh_da_home_blocks_insert" ON banh_da_home_blocks;
CREATE POLICY "banh_da_home_blocks_insert" ON banh_da_home_blocks
FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "banh_da_home_blocks_update" ON banh_da_home_blocks;
CREATE POLICY "banh_da_home_blocks_update" ON banh_da_home_blocks
FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "banh_da_home_blocks_delete" ON banh_da_home_blocks;
CREATE POLICY "banh_da_home_blocks_delete" ON banh_da_home_blocks
FOR DELETE TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "banh_da_contact_messages_insert" ON banh_da_contact_messages;
CREATE POLICY "banh_da_contact_messages_insert" ON banh_da_contact_messages
FOR INSERT TO anon, authenticated WITH CHECK (true);

-- Dữ liệu mẫu: chỉ chèn khi bảng trống
INSERT INTO banh_da_home_blocks (section, title, subtitle, description, image, tag, price, link_label, link_href, status, sort_order)
SELECT section, title, subtitle, description, image, tag, price, link_label, link_href, status, sort_order
FROM (VALUES
  ('banner', 'TỪ HẠT GẠO QUÊ NHÀ|Mỏng một tấm,|đậm một miền quê.', 'Vị quê được kể bằng những điều giản dị', 'Bánh đa, bánh tráng và những câu chuyện nhỏ từ căn bếp Việt — mộc mạc, gần gũi, luôn có cách để ngon hơn.', 'hero-rice-paper', 'Tấm bánh tráng gạo được phơi dưới nắng nhẹ', '', 'Khám phá bánh quê', 'featured', 'published', 1),
  ('banner', 'BÀN TAY GIỮ NGHỀ|Một mẻ bánh,|bao điều thân thuộc.', 'Chuyện nghề bắt đầu từ hạt gạo', 'Từ hạt gạo, làn nước đến nắng trên sân phơi — mỗi công đoạn góp một phần vào hương vị quen mà thương.', 'craft-village', 'Không gian làm nghề bánh truyền thống', '', 'Ghé thăm làng nghề', 'villages', 'published', 2),
  ('banner', 'GỢI Ý MÓN NGON|Thêm chút lửa,|thêm chút vui.', 'Món ngon dễ làm cho buổi xế chiều', 'Một chiếc bánh giòn rụm, vài nguyên liệu thân quen — món ăn vặt tuổi thơ có thể bắt đầu ngay trong căn bếp nhà mình.', 'recipe-banh-trang-nuong', 'Món bánh tráng nướng vàng giòn vừa hoàn thành', '', 'Xem công thức', 'recipes', 'published', 3),
  ('search', 'bánh tráng nướng', 'bánh đa gạo', 'cách bảo quản', '', '', '', '', '', 'published', 1),
  ('product', 'Bánh đa gạo nướng', 'Thơm giòn · dùng ăn vặt hoặc ăn kèm', 'bánh đa gạo nướng giòn thơm', 'featured-products', 'Bánh quê', 'Từ 35.000₫', '', '', 'published', 1),
  ('product', 'Bánh tráng mỏng', 'Mềm dai · cuốn rau, thịt và món chấm', 'bánh tráng mỏng cuốn mềm dai', 'hero-rice-paper', 'Bánh cuốn', 'Từ 29.000₫', '', '', 'published', 2),
  ('product', 'Bánh đa mè rang', 'Bùi thơm · chút mè cho vị thêm vui', 'bánh đa mè rang bùi thơm', 'craft-village', 'Mè rang', 'Từ 39.000₫', '', '', 'published', 3),
  ('village', 'Giữ một nghề,|giữ một miền thương.', 'CHUYỆN TỪ PHÊN BÁNH', 'Một tấm bánh mỏng mang theo nhiều điều: mùa gạo, nhịp tay người thợ và khoảng nắng vừa đủ trên sân nhà.', 'craft-village', 'Không gian làm bánh và những công đoạn thủ công', '', 'Đọc thêm chuyện nghề', 'stories', 'published', 1),
  ('story', 'Nắng, gió và chiếc bánh nằm yên trên phên tre', 'CHUYỆN NGHỀ', 'Một lát cắt nhỏ về nhịp làm bánh và những bàn tay tỉ mỉ.', 'craft-village', '', '', '', '', 'published', 1),
  ('story', 'Bánh đa quê mình: ăn thế nào cũng thấy thân quen', 'GÓC BẾP', 'Từ món ăn vặt đến bữa cơm nhà, chiếc bánh có nhiều cách để góp vui.', 'featured-products', '', '', '', '', 'published', 2),
  ('story', 'Giữ bánh giòn lâu bằng vài thói quen đơn giản', 'MẸO NHỎ', 'Cách cất bánh gọn gàng để hương vị còn nguyên sau khi mở gói.', 'hero-rice-paper', '', '', '', '', 'published', 3),
  ('recipe', 'Bánh tráng nướng giòn rụm', '15 phút', 'Một chiếc bánh, chút trứng, hành và topping bạn thích — làm nhanh, ăn nóng, vui cả nhà.', 'recipe-banh-trang-nuong', 'Dễ làm', '', 'Xem công thức', '', 'published', 1),
  ('cta', 'Vị quê đi xa,|nhờ người thương kể.', 'CÙNG NHAU KỂ CHUYỆN', 'Bạn muốn hỏi về sản phẩm, chia sẻ câu chuyện làng nghề hay gợi ý một món ngon? Để lại lời nhắn nhé.', '', '', '', 'Gửi lời nhắn', '', 'published', 1)
) AS seed(section, title, subtitle, description, image, tag, price, link_label, link_href, status, sort_order)
WHERE NOT EXISTS (SELECT 1 FROM banh_da_home_blocks);
