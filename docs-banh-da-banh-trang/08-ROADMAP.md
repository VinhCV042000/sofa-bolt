# 08. Lộ trình và ưu tiên

| Pha | Phạm vi | Kết quả nghiệm thu |
|---|---|---|
| P0 Foundation | Identity, RBAC, tenant, CMS, catalog, SEO, làng nghề | Truy cập đúng quyền, nội dung xuất bản, sản phẩm tìm được |
| P1 Commerce | Cart, checkout, order, payment, shipping, CSKH | Đặt đơn end-to-end; callback không tạo giao dịch trùng |
| P2 Supply chain | Supplier, warehouse, production, QC, traceability | Truy được lô nguyên liệu tới đơn giao hàng |
| P3 Ecosystem | B2B, đại lý, hợp tác xã, du lịch, cộng đồng, LMS | Giao dịch và đặt lịch hoạt động theo tenant |
| P4 Advanced | Finance, HR, BI, export, R&D, AI | Báo cáo đối soát và phân quyền được kiểm thử |

## Definition of Done
- Có user story, acceptance criteria, API contract, migration, unit/integration/E2E tests.
- Có kiểm thử authorization cross-tenant, audit, lỗi mạng và retry.
- Có logging, monitoring, backup, tài liệu vận hành và phương án rollback.

## Ưu tiên riêng cho ngành bánh
- Batch/lot, hạn sử dụng, FEFO, công thức theo phiên bản, độ ẩm và kết quả QC.
- Bán sỉ theo bậc giá, MOQ, công nợ, hạn mức tín dụng, hợp đồng đại lý.
- Câu chuyện làng nghề, nghệ nhân, bản đồ, sản phẩm địa phương và tour trải nghiệm.
