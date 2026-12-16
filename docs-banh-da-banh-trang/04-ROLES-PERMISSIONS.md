# 04. Vai trò và phân quyền

## Vai trò
Guest, Customer, Member, Partner, Supplier, Agent, Artisan, ContentEditor, Moderator, Support, Sales, Procurement, Warehouse, Logistics, ProductionStaff, ProductionManager, QA, Finance, HR, TenantAdmin, PlatformAdmin.

## Ma trận mức cao
| Phạm vi | Xem | Tạo/Sửa | Duyệt | Xuất dữ liệu |
|---|---|---|---|---|
| Công khai | Guest | ContentEditor | ContentEditor | Dữ liệu công khai |
| Giỏ và đơn cá nhân | Customer | Customer (đơn của mình) | Sales (xử lý) | Customer (của mình) |
| Gian hàng đối tác | Partner | Partner (gian của mình) | TenantAdmin | Partner (của mình) |
| Lệnh sản xuất | ProductionStaff | ProductionManager | ProductionManager | ProductionManager |
| QC / thu hồi | QA | QA | QA Manager | QA Manager |
| Kho | Warehouse | Warehouse | Warehouse Manager | Warehouse Manager |
| Tài chính | Finance | Finance | Finance Manager | Finance Manager |
| Người dùng và quyền | TenantAdmin | TenantAdmin | TenantAdmin | TenantAdmin |
| Cấu hình toàn nền tảng | PlatformAdmin | PlatformAdmin | PlatformAdmin | PlatformAdmin |

## Quy tắc
- Deny-by-default, kiểm tra quyền ở API, không chỉ ẩn nút.
- `tenant_id`, `branch_id`, `owner_id` là điều kiện phạm vi bắt buộc khi áp dụng.
- Phân tách nhiệm vụ: người yêu cầu hoàn tiền không tự duyệt hoàn tiền vượt ngưỡng cấu hình.
- Quyền tối thiểu theo `resource:action` như `order:read`, `order:refund:approve`.
- Ghi audit: actor, hành động, đối tượng, before/after (loại bỏ bí mật), thời gian, IP.
