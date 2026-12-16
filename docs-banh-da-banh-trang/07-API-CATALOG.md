# 07. API catalog tham khảo

**Base path:** `/api/v1`; JSON UTF-8; OAuth2/OIDC hoặc phiên an toàn; phân quyền theo resource/action.

## Mẫu endpoint theo module

| Module | Danh sách | Chi tiết | Tạo | Sửa | Hành động |
|---|---|---|---|---|---|
| MOD-01 Trang chủ | `GET /mod-01` | `GET /mod-01/{id}` | `POST /mod-01` | `PATCH /mod-01/{id}` | `POST /mod-01/{id}/actions/{action}` |
| MOD-02 Giới thiệu ngành nghề | `GET /mod-02` | `GET /mod-02/{id}` | `POST /mod-02` | `PATCH /mod-02/{id}` | `POST /mod-02/{id}/actions/{action}` |
| MOD-03 Làng nghề | `GET /mod-03` | `GET /mod-03/{id}` | `POST /mod-03` | `PATCH /mod-03/{id}` | `POST /mod-03/{id}/actions/{action}` |
| MOD-04 Danh mục sản phẩm | `GET /mod-04` | `GET /mod-04/{id}` | `POST /mod-04` | `PATCH /mod-04/{id}` | `POST /mod-04/{id}/actions/{action}` |
| MOD-05 Thương mại điện tử | `GET /mod-05` | `GET /mod-05/{id}` | `POST /mod-05` | `PATCH /mod-05/{id}` | `POST /mod-05/{id}/actions/{action}` |
| MOD-06 Tài khoản khách hàng | `GET /mod-06` | `GET /mod-06/{id}` | `POST /mod-06` | `PATCH /mod-06/{id}` | `POST /mod-06/{id}/actions/{action}` |
| MOD-07 Quy trình sản xuất | `GET /mod-07` | `GET /mod-07/{id}` | `POST /mod-07` | `PATCH /mod-07/{id}` | `POST /mod-07/{id}/actions/{action}` |
| MOD-08 Kế hoạch sản xuất | `GET /mod-08` | `GET /mod-08/{id}` | `POST /mod-08` | `PATCH /mod-08/{id}` | `POST /mod-08/{id}/actions/{action}` |
| MOD-09 Nguyên vật liệu | `GET /mod-09` | `GET /mod-09/{id}` | `POST /mod-09` | `PATCH /mod-09/{id}` | `POST /mod-09/{id}/actions/{action}` |
| MOD-10 Máy móc thiết bị | `GET /mod-10` | `GET /mod-10/{id}` | `POST /mod-10` | `PATCH /mod-10/{id}` | `POST /mod-10/{id}/actions/{action}` |
| MOD-11 Kho hàng | `GET /mod-11` | `GET /mod-11/{id}` | `POST /mod-11` | `PATCH /mod-11/{id}` | `POST /mod-11/{id}/actions/{action}` |
| MOD-12 Nhà cung cấp | `GET /mod-12` | `GET /mod-12/{id}` | `POST /mod-12` | `PATCH /mod-12/{id}` | `POST /mod-12/{id}/actions/{action}` |
| MOD-13 Đại lý và nhà phân phối | `GET /mod-13` | `GET /mod-13/{id}` | `POST /mod-13` | `PATCH /mod-13/{id}` | `POST /mod-13/{id}/actions/{action}` |
| MOD-14 Vận chuyển | `GET /mod-14` | `GET /mod-14/{id}` | `POST /mod-14` | `PATCH /mod-14/{id}` | `POST /mod-14/{id}/actions/{action}` |
| MOD-15 Chất lượng và truy xuất | `GET /mod-15` | `GET /mod-15/{id}` | `POST /mod-15` | `PATCH /mod-15/{id}` | `POST /mod-15/{id}/actions/{action}` |
| MOD-16 Tin tức | `GET /mod-16` | `GET /mod-16/{id}` | `POST /mod-16` | `PATCH /mod-16/{id}` | `POST /mod-16/{id}/actions/{action}` |
| MOD-17 Kiến thức | `GET /mod-17` | `GET /mod-17/{id}` | `POST /mod-17` | `PATCH /mod-17/{id}` | `POST /mod-17/{id}/actions/{action}` |
| MOD-18 Công thức ẩm thực | `GET /mod-18` | `GET /mod-18/{id}` | `POST /mod-18` | `PATCH /mod-18/{id}` | `POST /mod-18/{id}/actions/{action}` |
| MOD-19 Du lịch làng nghề | `GET /mod-19` | `GET /mod-19/{id}` | `POST /mod-19` | `PATCH /mod-19/{id}` | `POST /mod-19/{id}/actions/{action}` |
| MOD-20 Nghệ nhân | `GET /mod-20` | `GET /mod-20/{id}` | `POST /mod-20` | `PATCH /mod-20/{id}` | `POST /mod-20/{id}/actions/{action}` |
| MOD-21 Cộng đồng | `GET /mod-21` | `GET /mod-21/{id}` | `POST /mod-21` | `PATCH /mod-21/{id}` | `POST /mod-21/{id}/actions/{action}` |
| MOD-22 Đào tạo nghề | `GET /mod-22` | `GET /mod-22/{id}` | `POST /mod-22` | `PATCH /mod-22/{id}` | `POST /mod-22/{id}/actions/{action}` |
| MOD-23 Tuyển dụng | `GET /mod-23` | `GET /mod-23/{id}` | `POST /mod-23` | `PATCH /mod-23/{id}` | `POST /mod-23/{id}/actions/{action}` |
| MOD-24 Xuất khẩu | `GET /mod-24` | `GET /mod-24/{id}` | `POST /mod-24` | `PATCH /mod-24/{id}` | `POST /mod-24/{id}/actions/{action}` |
| MOD-25 Marketing | `GET /mod-25` | `GET /mod-25/{id}` | `POST /mod-25` | `PATCH /mod-25/{id}` | `POST /mod-25/{id}/actions/{action}` |
| MOD-26 Chăm sóc khách hàng | `GET /mod-26` | `GET /mod-26/{id}` | `POST /mod-26` | `PATCH /mod-26/{id}` | `POST /mod-26/{id}/actions/{action}` |
| MOD-27 Dashboard quản trị | `GET /mod-27` | `GET /mod-27/{id}` | `POST /mod-27` | `PATCH /mod-27/{id}` | `POST /mod-27/{id}/actions/{action}` |
| MOD-28 Quản trị người dùng | `GET /mod-28` | `GET /mod-28/{id}` | `POST /mod-28` | `PATCH /mod-28/{id}` | `POST /mod-28/{id}/actions/{action}` |
| MOD-29 Quản trị sản phẩm | `GET /mod-29` | `GET /mod-29/{id}` | `POST /mod-29` | `PATCH /mod-29/{id}` | `POST /mod-29/{id}/actions/{action}` |
| MOD-30 Quản trị đơn hàng | `GET /mod-30` | `GET /mod-30/{id}` | `POST /mod-30` | `PATCH /mod-30/{id}` | `POST /mod-30/{id}/actions/{action}` |
| MOD-31 CMS | `GET /mod-31` | `GET /mod-31/{id}` | `POST /mod-31` | `PATCH /mod-31/{id}` | `POST /mod-31/{id}/actions/{action}` |
| MOD-32 Tài chính kế toán | `GET /mod-32` | `GET /mod-32/{id}` | `POST /mod-32` | `PATCH /mod-32/{id}` | `POST /mod-32/{id}/actions/{action}` |
| MOD-33 Nhân sự | `GET /mod-33` | `GET /mod-33/{id}` | `POST /mod-33` | `PATCH /mod-33/{id}` | `POST /mod-33/{id}/actions/{action}` |
| MOD-34 Báo cáo BI | `GET /mod-34` | `GET /mod-34/{id}` | `POST /mod-34` | `PATCH /mod-34/{id}` | `POST /mod-34/{id}/actions/{action}` |
| MOD-35 Cấu hình | `GET /mod-35` | `GET /mod-35/{id}` | `POST /mod-35` | `PATCH /mod-35/{id}` | `POST /mod-35/{id}/actions/{action}` |
| MOD-36 Bảo mật | `GET /mod-36` | `GET /mod-36/{id}` | `POST /mod-36` | `PATCH /mod-36/{id}` | `POST /mod-36/{id}/actions/{action}` |
| MOD-37 Pháp lý và chính sách | `GET /mod-37` | `GET /mod-37/{id}` | `POST /mod-37` | `PATCH /mod-37/{id}` | `POST /mod-37/{id}/actions/{action}` |
| MOD-38 Tiện ích | `GET /mod-38` | `GET /mod-38/{id}` | `POST /mod-38` | `PATCH /mod-38/{id}` | `POST /mod-38/{id}/actions/{action}` |
| MOD-39 Sàn B2B | `GET /mod-39` | `GET /mod-39/{id}` | `POST /mod-39` | `PATCH /mod-39/{id}` | `POST /mod-39/{id}/actions/{action}` |
| MOD-40 Hợp tác xã và hộ sản xuất | `GET /mod-40` | `GET /mod-40/{id}` | `POST /mod-40` | `PATCH /mod-40/{id}` | `POST /mod-40/{id}/actions/{action}` |
| MOD-41 R&D | `GET /mod-41` | `GET /mod-41/{id}` | `POST /mod-41` | `PATCH /mod-41/{id}` | `POST /mod-41/{id}/actions/{action}` |
| MOD-42 Môi trường bền vững | `GET /mod-42` | `GET /mod-42/{id}` | `POST /mod-42` | `PATCH /mod-42/{id}` | `POST /mod-42/{id}/actions/{action}` |
| MOD-43 Sự kiện hội chợ | `GET /mod-43` | `GET /mod-43/{id}` | `POST /mod-43` | `PATCH /mod-43/{id}` | `POST /mod-43/{id}/actions/{action}` |
| MOD-44 Thương hiệu sở hữu trí tuệ | `GET /mod-44` | `GET /mod-44/{id}` | `POST /mod-44` | `PATCH /mod-44/{id}` | `POST /mod-44/{id}/actions/{action}` |
| MOD-45 Dữ liệu thị trường | `GET /mod-45` | `GET /mod-45/{id}` | `POST /mod-45` | `PATCH /mod-45/{id}` | `POST /mod-45/{id}/actions/{action}` |
| MOD-46 Trợ lý AI | `GET /mod-46` | `GET /mod-46/{id}` | `POST /mod-46` | `PATCH /mod-46/{id}` | `POST /mod-46/{id}/actions/{action}` |

**Lưu ý:** Đây là template endpoint, cần thay `mod-XX` bằng tên resource cụ thể trước khi code; không phải mọi module đều hỗ trợ CRUD.

## Ví dụ đơn hàng
```http
POST /api/v1/orders
Idempotency-Key: 9c72b7-example
Content-Type: application/json

{"items":[{"variantId":"var_123","quantity":2}],"shippingAddressId":"addr_123","paymentMethod":"COD"}
```

## Lỗi chuẩn
| HTTP | Code | Ý nghĩa |
|---|---|---|
| 400 | BAD_REQUEST | Cú pháp sai |
| 401 | UNAUTHENTICATED | Chưa xác thực |
| 403 | FORBIDDEN | Không đủ quyền |
| 404 | NOT_FOUND | Không có đối tượng trong phạm vi |
| 409 | CONFLICT | Trạng thái hoặc phiên bản xung đột |
| 422 | VALIDATION_ERROR | Dữ liệu không hợp lệ |
| 429 | RATE_LIMITED | Vượt giới hạn |
| 500 | INTERNAL_ERROR | Lỗi máy chủ |

## Mẫu response
```json
{"data":{"id":"ord_123","status":"Confirmed"},"meta":{"requestId":"req_123"}}
```

## Quy tắc API
- Phân trang cursor/page có giới hạn; lọc và sort theo whitelist.
- Optimistic concurrency qua `version`/`If-Match`.
- Webhook thanh toán kiểm chữ ký, chống replay, lưu event ID.
- Không trả dữ liệu cross-tenant; export phải kiểm quyền và giới hạn khối lượng.
