# Bộ đặc tả website ngành Bánh đa / Bánh tráng

**Phiên bản:** 1.0 (baseline phân tích)  
**Phạm vi:** 46 module, kiến trúc nhiều cổng; chưa phải đặc tả triển khai đã được phê duyệt.  
**Giả định:** nền tảng tại Việt Nam, hỗ trợ B2C, B2B, làng nghề và ERP sản xuất; có thể tắt module theo giai đoạn.

## Danh mục tài liệu

- [01-SITEMAP.md](01-SITEMAP.md): sitemap phân cấp theo cổng, URL và route mẫu.
- [02-FUNCTION-CATALOG.md](02-FUNCTION-CATALOG.md): danh mục chức năng và đặc tả thao tác cho 46 module.
- [03-SCREEN-CATALOG.md](03-SCREEN-CATALOG.md): màn hình, route, quyền, loại giao diện.
- [04-ROLES-PERMISSIONS.md](04-ROLES-PERMISSIONS.md): vai trò và ma trận phân quyền.
- [05-WORKFLOWS.md](05-WORKFLOWS.md): luồng nghiệp vụ và trạng thái.
- [06-DATA-MODEL.md](06-DATA-MODEL.md): nhóm thực thể, khóa và ràng buộc.
- [07-API-CATALOG.md](07-API-CATALOG.md): quy ước và endpoint REST tham khảo.
- [08-ROADMAP.md](08-ROADMAP.md): giai đoạn, ưu tiên, tiêu chí nghiệm thu.
- [09-NONFUNCTIONAL.md](09-NONFUNCTIONAL.md): bảo mật, vận hành, kiểm thử.
- [modules/](modules/): 46 tài liệu module chi tiết.

## Quy ước

- Mã module `MOD-XX`; màn hình `SCR-XX-NN`; chức năng `FUN-XX-NN`.
- Các đường dẫn chỉ là **đề xuất**, không phải API đã tồn tại.
- Các chức năng danh sách, chi tiết, tạo, sửa, duyệt, báo cáo có thể dùng chung một route với drawer/modal; không mặc định là URL riêng.
- Đường dẫn nội bộ phải xác thực và kiểm tra quyền phía server; không coi URL là cơ chế bảo mật.
- Không tự động công bố chứng nhận, giá thị trường hay thông tin kiểm nghiệm khi chưa xác minh.
