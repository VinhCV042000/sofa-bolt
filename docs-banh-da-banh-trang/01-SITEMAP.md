# 01. Sitemap phân cấp đầy đủ

Sơ đồ phân cấp theo **cổng > module > màn hình/chức năng**. Các nút lá có thể là route, tab hoặc dialog.

```text
NỀN TẢNG BÁNH ĐA / BÁNH TRÁNG
├── Website công khai
│   ├── 01 Trang chủ [/]
│   │   ├── banner
│   │   ├── tìm kiếm
│   │   ├── sản phẩm nổi bật
│   │   ├── làng nghề
│   │   ├── tin tức
│   │   ├── công thức
│   │   ├── CTA
│   ├── 02 Giới thiệu ngành nghề [/nganh-nghe]
│   │   ├── lịch sử
│   │   ├── văn hóa
│   │   ├── quy trình truyền thống
│   │   ├── phương pháp hiện đại
│   │   ├── bảo tồn
│   │   ├── phát triển
│   ├── 03 Làng nghề [/lang-nghe]
│   │   ├── danh sách
│   │   ├── bản đồ
│   │   ├── hồ sơ làng nghề
│   │   ├── hộ sản xuất
│   │   ├── nghệ nhân
│   │   ├── lễ hội
│   │   ├── du lịch
│   ├── 04 Danh mục sản phẩm [/san-pham]
│   │   ├── phân loại bánh đa và bánh tráng
│   │   ├── lọc
│   │   ├── tìm kiếm
│   │   ├── chi tiết
│   │   ├── biến thể
│   │   ├── đánh giá
│   │   ├── so sánh
│   ├── 16 Tin tức [/tin-tuc]
│   │   ├── tin làng nghề
│   │   ├── thị trường
│   │   ├── doanh nghiệp
│   │   ├── chính sách
│   │   ├── xuất khẩu
│   │   ├── sự kiện
│   ├── 17 Kiến thức [/kien-thuc]
│   │   ├── phân loại
│   │   ├── lựa chọn
│   │   ├── bảo quản
│   │   ├── kỹ thuật sản xuất
│   │   ├── an toàn thực phẩm
│   │   ├── kinh doanh
│   ├── 18 Công thức ẩm thực [/cong-thuc]
│   │   ├── danh sách
│   │   ├── món ăn
│   │   ├── nguyên liệu
│   │   ├── bước làm
│   │   ├── video
│   │   ├── đánh giá
│   │   ├── lưu công thức
│   ├── 37 Pháp lý và chính sách [/chinh-sach]
│   │   ├── điều khoản
│   │   ├── riêng tư
│   │   ├── cookie
│   │   ├── mua hàng
│   │   ├── đổi trả
│   │   ├── vận chuyển
│   │   ├── quy chế sàn
│   ├── 38 Tiện ích [/tien-ich]
│   │   ├── liên hệ
│   │   ├── tìm kiếm
│   │   ├── sitemap
│   │   ├── thư viện
│   │   ├── phản hồi
│   │   ├── 403
│   │   ├── 404
│   │   ├── 500
│   │   ├── bảo trì
├── Mua sắm
│   ├── 05 Thương mại điện tử [/mua-sam]
│   │   ├── giỏ hàng
│   │   ├── checkout
│   │   ├── thanh toán
│   │   ├── khuyến mãi
│   │   ├── đơn hàng
│   │   ├── đổi trả
│   │   ├── hoàn tiền
├── Tài khoản và hỗ trợ
│   ├── 06 Tài khoản khách hàng [/tai-khoan]
│   │   ├── đăng ký
│   │   ├── đăng nhập
│   │   ├── OTP
│   │   ├── hồ sơ
│   │   ├── địa chỉ
│   │   ├── lịch sử mua
│   │   ├── yêu thích
│   │   ├── điểm thưởng
│   ├── 26 Chăm sóc khách hàng [/ho-tro]
│   │   ├── FAQ
│   │   ├── ticket
│   │   ├── chat
│   │   ├── khiếu nại
│   │   ├── khảo sát
│   │   ├── SLA
│   │   ├── lịch sử hỗ trợ
├── Cổng đối tác
│   ├── 12 Nhà cung cấp [/doi-tac/nha-cung-cap]
│   │   ├── đăng ký
│   │   ├── phê duyệt
│   │   ├── báo giá
│   │   ├── đơn mua
│   │   ├── hợp đồng
│   │   ├── giao nhận
│   │   ├── công nợ
│   │   ├── đánh giá
│   ├── 13 Đại lý và nhà phân phối [/doi-tac/dai-ly]
│   │   ├── đăng ký
│   │   ├── xét duyệt
│   │   ├── bảng giá
│   │   ├── chiết khấu
│   │   ├── đặt sỉ
│   │   ├── doanh số
│   │   ├── công nợ
│   │   ├── hoa hồng
│   ├── 24 Xuất khẩu [/doi-tac/xuat-khau]
│   │   ├── catalog quốc tế
│   │   ├── RFQ
│   │   ├── hợp đồng
│   │   ├── chứng từ
│   │   ├── nhãn
│   │   ├── lô xuất khẩu
│   │   ├── vận chuyển
│   ├── 39 Sàn B2B [/b2b]
│   │   ├── danh bạ doanh nghiệp
│   │   ├── gian hàng
│   │   ├── chào bán
│   │   ├── RFQ
│   │   ├── báo giá
│   │   ├── hợp đồng
│   │   ├── giao dịch
├── Cổng sản xuất
│   ├── 07 Quy trình sản xuất [/san-xuat/quy-trinh]
│   │   ├── công đoạn ngâm gạo
│   │   ├── xay
│   │   ├── pha
│   │   ├── tráng
│   │   ├── hấp
│   │   ├── phơi hoặc sấy
│   │   ├── cắt
│   │   ├── đóng gói
│   │   ├── QC
│   ├── 08 Kế hoạch sản xuất [/san-xuat/ke-hoach]
│   │   ├── kế hoạch
│   │   ├── lệnh sản xuất
│   │   ├── phân công
│   │   ├── định mức
│   │   ├── tiến độ
│   │   ├── sản lượng
│   │   ├── hao hụt
│   ├── 09 Nguyên vật liệu [/san-xuat/nguyen-lieu]
│   │   ├── danh mục
│   │   ├── lô nguyên liệu
│   │   ├── tiếp nhận
│   │   ├── kiểm tra
│   │   ├── cấp phát
│   │   ├── tiêu hao
│   │   ├── cảnh báo
│   ├── 10 Máy móc thiết bị [/san-xuat/thiet-bi]
│   │   ├── hồ sơ thiết bị
│   │   ├── nhật ký vận hành
│   │   ├── bảo trì
│   │   ├── sự cố
│   │   ├── phụ tùng
│   │   ├── hiệu suất
│   ├── 15 Chất lượng và truy xuất [/san-xuat/chat-luong]
│   │   ├── kiểm tra đầu vào
│   │   ├── QC công đoạn
│   │   ├── kiểm nghiệm
│   │   ├── không phù hợp
│   │   ├── CAPA
│   │   ├── thu hồi
│   │   ├── QR truy xuất
│   ├── 40 Hợp tác xã và hộ sản xuất [/san-xuat/hop-tac-xa]
│   │   ├── thành viên
│   │   ├── hộ sản xuất
│   │   ├── cấp phát
│   │   ├── thu mua
│   │   ├── sản lượng
│   │   ├── thanh toán
│   │   ├── chia lợi ích
│   ├── 41 R&D [/san-xuat/rd]
│   │   ├── ý tưởng
│   │   ├── mẫu thử
│   │   ├── phiên bản công thức
│   │   ├── thử nghiệm
│   │   ├── đánh giá
│   │   ├── phê duyệt
│   ├── 42 Môi trường bền vững [/san-xuat/moi-truong]
│   │   ├── nước
│   │   ├── điện
│   │   ├── nhiên liệu
│   │   ├── chất thải
│   │   ├── phế phẩm
│   │   ├── bao bì
│   │   ├── cải tiến
├── Vận hành
│   ├── 11 Kho hàng [/van-hanh/kho]
│   │   ├── kho nguyên liệu
│   │   ├── bán thành phẩm
│   │   ├── thành phẩm
│   │   ├── nhập xuất chuyển
│   │   ├── kiểm kê
│   │   ├── FEFO
│   ├── 14 Vận chuyển [/van-hanh/van-chuyen]
│   │   ├── vận đơn
│   │   ├── hãng vận chuyển
│   │   ├── phí
│   │   ├── tracking
│   │   ├── giao thất bại
│   │   ├── hoàn hàng
│   │   ├── đối soát COD
├── Cộng đồng và dịch vụ
│   ├── 19 Du lịch làng nghề [/du-lich]
│   │   ├── địa điểm
│   │   ├── tour
│   │   ├── lịch trải nghiệm
│   │   ├── đặt vé
│   │   ├── thanh toán
│   │   ├── hướng dẫn
│   │   ├── đánh giá
│   ├── 20 Nghệ nhân [/nghe-nhan]
│   │   ├── danh bạ
│   │   ├── hồ sơ
│   │   ├── câu chuyện
│   │   ├── thành tựu
│   │   ├── sản phẩm
│   │   ├── lịch gặp
│   │   ├── truyền nghề
│   ├── 21 Cộng đồng [/cong-dong]
│   │   ├── chủ đề
│   │   ├── bài đăng
│   │   ├── bình luận
│   │   ├── nhóm
│   │   ├── theo dõi
│   │   ├── báo cáo vi phạm
│   │   ├── kiểm duyệt
│   ├── 22 Đào tạo nghề [/dao-tao]
│   │   ├── khóa học
│   │   ├── đăng ký
│   │   ├── thanh toán
│   │   ├── bài giảng
│   │   ├── kiểm tra
│   │   ├── tiến độ
│   │   ├── chứng nhận hoàn thành
│   ├── 23 Tuyển dụng [/viec-lam]
│   │   ├── tin tuyển dụng
│   │   ├── hồ sơ ứng viên
│   │   ├── ứng tuyển
│   │   ├── lịch phỏng vấn
│   │   ├── kết quả
│   ├── 43 Sự kiện hội chợ [/su-kien]
│   │   ├── lịch
│   │   ├── sự kiện
│   │   ├── đăng ký
│   │   ├── vé
│   │   ├── gian hàng
│   │   ├── check-in
│   │   ├── đánh giá
├── Quản trị
│   ├── 25 Marketing [/admin/marketing]
│   │   ├── chiến dịch
│   │   ├── banner
│   │   ├── voucher
│   │   ├── email
│   │   ├── SMS
│   │   ├── SEO
│   │   ├── landing page
│   │   ├── chuyển đổi
│   ├── 27 Dashboard quản trị [/admin]
│   │   ├── KPI người dùng
│   │   ├── đơn hàng
│   │   ├── doanh thu
│   │   ├── sản lượng
│   │   ├── tồn kho
│   │   ├── cảnh báo
│   ├── 28 Quản trị người dùng [/admin/nguoi-dung]
│   │   ├── tài khoản
│   │   ├── trạng thái
│   │   ├── vai trò
│   │   ├── nhóm quyền
│   │   ├── phiên
│   │   ├── nhật ký truy cập
│   ├── 29 Quản trị sản phẩm [/admin/san-pham]
│   │   ├── danh mục
│   │   ├── SKU
│   │   ├── biến thể
│   │   ├── giá
│   │   ├── ảnh
│   │   ├── công bố
│   │   ├── tồn khả dụng
│   │   ├── đánh giá
│   ├── 30 Quản trị đơn hàng [/admin/don-hang]
│   │   ├── danh sách
│   │   ├── duyệt
│   │   ├── đóng gói
│   │   ├── giao
│   │   ├── hủy
│   │   ├── đổi trả
│   │   ├── hoàn tiền
│   │   ├── hóa đơn
│   ├── 31 CMS [/admin/cms]
│   │   ├── bài viết
│   │   ├── trang tĩnh
│   │   ├── menu
│   │   ├── banner
│   │   ├── media
│   │   ├── SEO
│   │   ├── phiên bản
│   │   ├── lịch xuất bản
│   ├── 32 Tài chính kế toán [/admin/tai-chinh]
│   │   ├── thu chi
│   │   ├── hóa đơn
│   │   ├── công nợ
│   │   ├── đối soát
│   │   ├── giá vốn
│   │   ├── lợi nhuận
│   │   ├── xuất dữ liệu
│   ├── 33 Nhân sự [/admin/nhan-su]
│   │   ├── hồ sơ
│   │   ├── phòng ban
│   │   ├── ca
│   │   ├── chấm công
│   │   ├── nghỉ phép
│   │   ├── lương
│   │   ├── đào tạo
│   │   ├── đánh giá
│   ├── 34 Báo cáo BI [/admin/bao-cao]
│   │   ├── doanh thu
│   │   ├── khách hàng
│   │   ├── sản xuất
│   │   ├── tồn kho
│   │   ├── chất lượng
│   │   ├── marketing
│   │   ├── xuất dữ liệu
│   ├── 35 Cấu hình [/admin/cau-hinh]
│   │   ├── thông tin website
│   │   ├── ngôn ngữ
│   │   ├── tiền tệ
│   │   ├── email
│   │   ├── thanh toán
│   │   ├── vận chuyển
│   │   ├── tích hợp
│   ├── 36 Bảo mật [/admin/bao-mat]
│   │   ├── RBAC
│   │   ├── MFA
│   │   ├── phiên
│   │   ├── audit log
│   │   ├── khóa API
│   │   ├── sao lưu
│   │   ├── sự cố
│   │   ├── yêu cầu dữ liệu
│   ├── 44 Thương hiệu sở hữu trí tuệ [/admin/thuong-hieu]
│   │   ├── nhãn hiệu
│   │   ├── nhận diện
│   │   ├── hồ sơ đăng ký
│   │   ├── quyền sử dụng
│   │   ├── chống giả
│   ├── 45 Dữ liệu thị trường [/admin/thi-truong]
│   │   ├── giá tham khảo
│   │   ├── khảo sát
│   │   ├── xu hướng
│   │   ├── kênh phân phối
│   │   ├── dự báo
│   ├── 46 Trợ lý AI [/admin/ai]
│   │   ├── tri thức
│   │   ├── chatbot
│   │   ├── gợi ý
│   │   ├── phân tích phản hồi
│   │   ├── dự báo
│   │   ├── kiểm duyệt đầu ra
```

## Mermaid: phân cấp các cổng

```mermaid
flowchart TD
ROOT["Nền tảng bánh đa / bánh tráng"]
ROOT --> Z_public["Website công khai"]
Z_public --> M_01["01 Trang chủ"]
Z_public --> M_02["02 Giới thiệu ngành nghề"]
Z_public --> M_03["03 Làng nghề"]
Z_public --> M_04["04 Danh mục sản phẩm"]
Z_public --> M_16["16 Tin tức"]
Z_public --> M_17["17 Kiến thức"]
Z_public --> M_18["18 Công thức ẩm thực"]
Z_public --> M_37["37 Pháp lý và chính sách"]
Z_public --> M_38["38 Tiện ích"]
ROOT --> Z_commerce["Mua sắm"]
Z_commerce --> M_05["05 Thương mại điện tử"]
ROOT --> Z_account["Tài khoản và hỗ trợ"]
Z_account --> M_06["06 Tài khoản khách hàng"]
Z_account --> M_26["26 Chăm sóc khách hàng"]
ROOT --> Z_partner["Cổng đối tác"]
Z_partner --> M_12["12 Nhà cung cấp"]
Z_partner --> M_13["13 Đại lý và nhà phân phối"]
Z_partner --> M_24["24 Xuất khẩu"]
Z_partner --> M_39["39 Sàn B2B"]
ROOT --> Z_production["Cổng sản xuất"]
Z_production --> M_07["07 Quy trình sản xuất"]
Z_production --> M_08["08 Kế hoạch sản xuất"]
Z_production --> M_09["09 Nguyên vật liệu"]
Z_production --> M_10["10 Máy móc thiết bị"]
Z_production --> M_15["15 Chất lượng và truy xuất"]
Z_production --> M_40["40 Hợp tác xã và hộ sản xuất"]
Z_production --> M_41["41 R&D"]
Z_production --> M_42["42 Môi trường bền vững"]
ROOT --> Z_operations["Vận hành"]
Z_operations --> M_11["11 Kho hàng"]
Z_operations --> M_14["14 Vận chuyển"]
ROOT --> Z_community["Cộng đồng và dịch vụ"]
Z_community --> M_19["19 Du lịch làng nghề"]
Z_community --> M_20["20 Nghệ nhân"]
Z_community --> M_21["21 Cộng đồng"]
Z_community --> M_22["22 Đào tạo nghề"]
Z_community --> M_23["23 Tuyển dụng"]
Z_community --> M_43["43 Sự kiện hội chợ"]
ROOT --> Z_admin["Quản trị"]
Z_admin --> M_25["25 Marketing"]
Z_admin --> M_27["27 Dashboard quản trị"]
Z_admin --> M_28["28 Quản trị người dùng"]
Z_admin --> M_29["29 Quản trị sản phẩm"]
Z_admin --> M_30["30 Quản trị đơn hàng"]
Z_admin --> M_31["31 CMS"]
Z_admin --> M_32["32 Tài chính kế toán"]
Z_admin --> M_33["33 Nhân sự"]
Z_admin --> M_34["34 Báo cáo BI"]
Z_admin --> M_35["35 Cấu hình"]
Z_admin --> M_36["36 Bảo mật"]
Z_admin --> M_44["44 Thương hiệu sở hữu trí tuệ"]
Z_admin --> M_45["45 Dữ liệu thị trường"]
Z_admin --> M_46["46 Trợ lý AI"]
```

## Nguyên tắc route
- URL công khai hỗ trợ SEO và slug ổn định.
- Cổng nội bộ có layout riêng, phân quyền theo tenant và chi nhánh.
- Route chi tiết dùng `/:id` hoặc `/:slug`; route tạo mới dùng `/new`; sửa dùng `/:id/edit`.
- Không dùng chung đường dẫn công khai với route admin có dữ liệu nhạy cảm.
