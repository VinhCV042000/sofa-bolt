# Project memory

## Product intent & audience

- Website sản phẩm bánh tráng / bánh đa (Vietnamese rice paper crackers), phát triển theo tài liệu module trong `docs-banh-da-banh-trang/modules/MOD-xx.md`.
- Workflow: user cung cấp module doc → assistant đọc source hiện có và implement màn hình (CRUD hoặc page) theo module.
- MOD-01 **đã hoàn thành đầy đủ**: trang chủ `/banh-da` với 7 phần (Banner → Tìm kiếm → Sản phẩm nổi bật → Làng nghề → Tin tức → Công thức → CTA), đủ FUN-01-01 → FUN-01-07.
- Audience: người dùng cuối tiếng Việt.

## Brand personality & voice

- UI và trả lời bằng tiếng Việt.
- Cảm giác thương hiệu ấm, chất thủ công làng nghề; tên tạm "Bánh Tráng Làng" chờ user xác nhận.

## Visual design & UX direction

- Stack: Vite + React + TS + MUI.
- Màu: tông ấm — kem (bánh tráng), terracotta/đất nung, xanh lá; tránh tía.
- Pattern từ sofa21: page (`src/pages/<site>.tsx`) → view (`src/sections/<site>/view/`) → file data tĩnh → optional store; nav trong `config-nav-<site>-pages.tsx`, routes trong `src/routes/sections/main.tsx`.
- Trang chủ đọc nội dung từ Supabase bằng **kết nối dùng chung của dự án** (không tự tạo kết nối riêng); nếu dữ liệu trống/lỗi thì fallback sang dữ liệu tĩnh để không trắng trang.

## Decisions, constraints & rationale

- Bảng nội dung trang chủ `banh_da_home_blocks` (13 bản ghi mẫu đủ 7 khối, tiếng Việt) và `banh_da_contact_messages` đã áp migration thành công lên DB; contact messages có RLS đúng: khách chỉ gửi được, không đọc được qua kênh công khai.
- Form CTA ghi dữ liệu xuống DB.
- Route mới `/banh-da`; các trang cũ giữ nguyên, không sửa.
- Docs `docs/sofa2-measurement-integrations.md` và `docs/sofa2-source-audit-roadmap.md` không liên quan dự án này.
- Bảo mật: mọi credential dùng secure storage, không lưu trong code/memory.

## Open questions & assumptions

- Chờ user xác nhận tên thương hiệu; tạm dùng "Bánh Tráng Làng".
- Chưa rõ: các module tiếp theo (MOD-02+) có tồn tại không; yêu cầu xác thực/vai trò cho màn hình quản trị (đợi module doc).
- Việc còn lại thuộc module sau (không phải MOD-01): màn hình quản trị sửa nội dung 7 khối và xem lời nhắn đã nhận.