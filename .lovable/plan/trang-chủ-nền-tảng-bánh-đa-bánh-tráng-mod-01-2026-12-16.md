# Trang chủ nền tảng Bánh đa / Bánh tráng (MOD-01)

## Mục tiêu
Tạo một trang chủ công khai đầy đủ theo tài liệu MOD-01, đặt trong khung xem trước mockup hiện có để dễ đánh giá trước khi nối vào sản phẩm chính.

## Nội dung và trải nghiệm
- Điều hướng thương hiệu, tìm kiếm sản phẩm và nút giỏ hàng/tài khoản.
- Banner chính giới thiệu sản phẩm làng nghề, có điều khiển chuyển banner và lời kêu gọi hành động.
- Tìm kiếm có thể nhập và lọc sản phẩm nổi bật ngay trên trang.
- Bộ sản phẩm nổi bật với ảnh, xuất xứ, loại bánh, quy cách, giá tham khảo và thao tác xem/chọn.
- Khối giới thiệu làng nghề, bài viết tin tức, công thức nấu ăn và lời kêu gọi kết nối/mua sỉ.
- Chân trang có các lối đi tới danh mục, làng nghề, tin tức, công thức và hỗ trợ.
- Bố cục thích ứng màn hình nhỏ; các điều khiển có trạng thái mở/đóng, tìm kiếm và chuyển banner.

## Hướng thiết kế
Một tạp chí ẩm thực – làng nghề đương đại: ảnh thật làm trọng tâm, nền giấy sáng, xanh lá đậm, đỏ gạch và vàng lúa làm màu nhấn; chữ có phân cấp rõ và khoảng trắng rộng. Nội dung mẫu bằng tiếng Việt, không khẳng định chứng nhận hoặc thông tin kiểm nghiệm chưa được xác minh.

## Kỹ thuật và phạm vi
- Tạo component mockup mới trong `artifacts/sofa21-mockup-sandbox/src/components/mockups/`; cơ chế hiện có sẽ tự đăng ký đường dẫn xem trước.
- Bổ sung token màu semantic trong CSS toàn cục của sandbox, dùng hình ảnh được lưu cục bộ trong sandbox.
- Dữ liệu là nội dung mẫu phía giao diện; không thêm backend, thanh toán hoặc dữ liệu thật.
- Kiểm tra kiểu/biên dịch sandbox và mở trang xem trước ở desktop lẫn mobile.
