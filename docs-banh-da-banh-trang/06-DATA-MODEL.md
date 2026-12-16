# 06. Data model sơ bộ

## Danh sách thực thể theo bounded context
| Context | Entity chính | Quan hệ tiêu biểu |
|---|---|---|
| Identity | Tenant, Branch, User, Role, Permission, UserRole, Session, AuditLog | Tenant 1-N Branch/User |
| Catalog | Category, Product, ProductVariant, SKU, ProductMedia, PriceList, ProductReview | Product 1-N Variant |
| Commerce | Cart, CartItem, Order, OrderItem, Payment, Refund, Coupon, Shipment | Order 1-N OrderItem |
| Partners | Organization, Supplier, Dealer, RFQ, Quotation, Contract, PurchaseOrder | RFQ 1-N Quotation |
| Manufacturing | Recipe, RecipeVersion, BOMItem, WorkOrder, ProductionStep, MaterialIssue, Batch | WorkOrder N-1 RecipeVersion |
| Warehouse | Warehouse, Bin, StockLot, StockMovement, InventoryCount, Reservation | StockMovement N-1 StockLot |
| Quality | Inspection, InspectionResult, Nonconformity, CAPA, Recall, Certificate | Inspection N-1 Batch |
| Culture | CraftVillage, Artisan, ProducerHousehold, Story, Tour, Booking | Village 1-N Artisan |
| Content | Article, ArticleCategory, Media, Comment, ForumTopic, Course, Lesson | Course 1-N Lesson |
| Corporate | Employee, Shift, Timesheet, Payroll, Invoice, LedgerEntry, Campaign | Employee N-1 Branch |

## Các trường chuẩn
`id (UUID/ULID)`, `tenant_id`, `branch_id` (nếu áp dụng), `code`, `status`, `created_at`, `updated_at`, `created_by`, `version`.

## Ràng buộc quan trọng
- Unique `(tenant_id, sku)`; `(tenant_id, batch_code)`; `(tenant_id, order_number)`.
- Tiền dùng `DECIMAL(18,2)` + currency; số lượng dùng decimal theo đơn vị, không dùng float.
- Truy xuất: `material_lot -> material_issue -> work_order -> finished_batch -> shipment_item -> customer_order`.
- `stock_movement` là sổ cái bất biến; chỉnh tồn bằng giao dịch bù, không xóa lịch sử.
- Dữ liệu cá nhân có retention và quyền truy cập riêng; không lưu thông tin thẻ thanh toán thô.

## Mermaid ER tối giản
```mermaid
erDiagram
PRODUCT ||--o{ PRODUCT_VARIANT : has
PRODUCT_VARIANT ||--o{ ORDER_ITEM : ordered
ORDER ||--|{ ORDER_ITEM : contains
WORK_ORDER ||--o{ BATCH : produces
BATCH ||--o{ STOCK_MOVEMENT : moves
BATCH ||--o{ INSPECTION : checked
BATCH ||--o{ SHIPMENT_ITEM : shipped
SHIPMENT ||--o{ SHIPMENT_ITEM : includes
```
