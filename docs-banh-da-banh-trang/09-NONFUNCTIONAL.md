# 09. Phi chức năng và chất lượng

## Bảo mật
- OWASP ASVS làm checklist tham khảo; RBAC + kiểm tra object-level authorization.
- MFA cho quản trị; mã hóa TLS; secret trong vault; chống CSRF/XSS/SQL injection.
- Sao lưu mã hóa, kiểm tra khôi phục định kỳ; audit bất biến cho tài chính, kho, QC.

## Hiệu năng mục tiêu ban đầu (cần đo tải)
- P95 API đọc thông thường < 500 ms tại tải mục tiêu được thống nhất.
- P95 trang sản phẩm tải nội dung chính < 2.5 s trong điều kiện đo đã xác định.
- Mọi danh sách phân trang; ảnh WebP/AVIF, CDN, cache theo khả năng làm mới.

## Tin cậy và quan sát
- Định nghĩa SLO/SLI, alert lỗi thanh toán, tồn âm, webhook thất bại.
- Correlation ID xuyên API, queue và đối tác; retry có backoff và dead-letter queue.
- Không xóa cứng chứng từ đã phát sinh giao dịch.

## Kiểm thử bắt buộc
- Unit: tính tiền, chiết khấu, hạn dùng, FEFO, định mức.
- Integration: thanh toán, vận chuyển, tồn kho, batch genealogy.
- E2E: mua hàng, hoàn tiền, nhập nguyên liệu, sản xuất, thu hồi.
- Security: IDOR/cross-tenant, privilege escalation, webhook replay.

## Pháp lý và tuân thủ
- Rà soát quy định thương mại điện tử, bảo vệ dữ liệu cá nhân, an toàn thực phẩm, nhãn hàng hóa, hóa đơn và xuất khẩu tại thời điểm triển khai.
- Không tự gán chứng nhận HACCP/ISO 22000 cho cơ sở hoặc sản phẩm nếu không có bằng chứng hợp lệ.
