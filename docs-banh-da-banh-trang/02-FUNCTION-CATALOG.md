# 02. Danh mục chức năng

Mỗi chức năng được mô tả theo **đầu vào → xử lý → đầu ra**, kèm kiểm soát. Các tính năng là baseline để refine thành user stories.

## MOD-01 Trang chủ
- **Cổng:** Website công khai
- **Route gốc:** `/`
- **Vai trò:** Guest, Customer, ContentEditor, Admin

### FUN-01-01 · Banner
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "banner" trong module Trang chủ.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-01-02 · Tìm kiếm
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "tìm kiếm" trong module Trang chủ.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-01-03 · Sản phẩm nổi bật
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "sản phẩm nổi bật" trong module Trang chủ.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-01-04 · Làng nghề
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "làng nghề" trong module Trang chủ.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-01-05 · Tin tức
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "tin tức" trong module Trang chủ.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-01-06 · Công thức
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "công thức" trong module Trang chủ.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-01-07 · Cta
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "CTA" trong module Trang chủ.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

## MOD-02 Giới thiệu ngành nghề
- **Cổng:** Website công khai
- **Route gốc:** `/nganh-nghe`
- **Vai trò:** Guest, Customer, ContentEditor, Admin

### FUN-02-01 · Lịch sử
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "lịch sử" trong module Giới thiệu ngành nghề.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-02-02 · Văn hóa
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "văn hóa" trong module Giới thiệu ngành nghề.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-02-03 · Quy trình truyền thống
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "quy trình truyền thống" trong module Giới thiệu ngành nghề.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-02-04 · Phương pháp hiện đại
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "phương pháp hiện đại" trong module Giới thiệu ngành nghề.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-02-05 · Bảo tồn
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "bảo tồn" trong module Giới thiệu ngành nghề.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-02-06 · Phát triển
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "phát triển" trong module Giới thiệu ngành nghề.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

## MOD-03 Làng nghề
- **Cổng:** Website công khai
- **Route gốc:** `/lang-nghe`
- **Vai trò:** Guest, Customer, ContentEditor, Admin

### FUN-03-01 · Danh sách
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "danh sách" trong module Làng nghề.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-03-02 · Bản đồ
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "bản đồ" trong module Làng nghề.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-03-03 · Hồ sơ làng nghề
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "hồ sơ làng nghề" trong module Làng nghề.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-03-04 · Hộ sản xuất
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "hộ sản xuất" trong module Làng nghề.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-03-05 · Nghệ nhân
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "nghệ nhân" trong module Làng nghề.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-03-06 · Lễ hội
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "lễ hội" trong module Làng nghề.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-03-07 · Du lịch
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "du lịch" trong module Làng nghề.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

## MOD-04 Danh mục sản phẩm
- **Cổng:** Website công khai
- **Route gốc:** `/san-pham`
- **Vai trò:** Guest, Customer, ContentEditor, Admin

### FUN-04-01 · Phân loại bánh đa và bánh tráng
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "phân loại bánh đa và bánh tráng" trong module Danh mục sản phẩm.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-04-02 · Lọc
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "lọc" trong module Danh mục sản phẩm.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-04-03 · Tìm kiếm
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "tìm kiếm" trong module Danh mục sản phẩm.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-04-04 · Chi tiết
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "chi tiết" trong module Danh mục sản phẩm.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-04-05 · Biến thể
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "biến thể" trong module Danh mục sản phẩm.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-04-06 · Đánh giá
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "đánh giá" trong module Danh mục sản phẩm.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-04-07 · So sánh
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "so sánh" trong module Danh mục sản phẩm.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

## MOD-05 Thương mại điện tử
- **Cổng:** Mua sắm
- **Route gốc:** `/mua-sam`
- **Vai trò:** Customer, Sales, Admin

### FUN-05-01 · Giỏ hàng
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "giỏ hàng" trong module Thương mại điện tử.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-05-02 · Checkout
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "checkout" trong module Thương mại điện tử.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-05-03 · Thanh toán
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "thanh toán" trong module Thương mại điện tử.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-05-04 · Khuyến mãi
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "khuyến mãi" trong module Thương mại điện tử.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-05-05 · Đơn hàng
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "đơn hàng" trong module Thương mại điện tử.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-05-06 · Đổi trả
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "đổi trả" trong module Thương mại điện tử.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-05-07 · Hoàn tiền
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "hoàn tiền" trong module Thương mại điện tử.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

## MOD-06 Tài khoản khách hàng
- **Cổng:** Tài khoản và hỗ trợ
- **Route gốc:** `/tai-khoan`
- **Vai trò:** Customer, Support, Admin

### FUN-06-01 · Đăng ký
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "đăng ký" trong module Tài khoản khách hàng.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-06-02 · Đăng nhập
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "đăng nhập" trong module Tài khoản khách hàng.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-06-03 · Otp
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "OTP" trong module Tài khoản khách hàng.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-06-04 · Hồ sơ
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "hồ sơ" trong module Tài khoản khách hàng.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-06-05 · Địa chỉ
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "địa chỉ" trong module Tài khoản khách hàng.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-06-06 · Lịch sử mua
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "lịch sử mua" trong module Tài khoản khách hàng.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-06-07 · Yêu thích
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "yêu thích" trong module Tài khoản khách hàng.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-06-08 · Điểm thưởng
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "điểm thưởng" trong module Tài khoản khách hàng.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

## MOD-07 Quy trình sản xuất
- **Cổng:** Cổng sản xuất
- **Route gốc:** `/san-xuat/quy-trinh`
- **Vai trò:** ProductionStaff, ProductionManager, QA, Admin

### FUN-07-01 · Công đoạn ngâm gạo
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "công đoạn ngâm gạo" trong module Quy trình sản xuất.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-07-02 · Xay
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "xay" trong module Quy trình sản xuất.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-07-03 · Pha
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "pha" trong module Quy trình sản xuất.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-07-04 · Tráng
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "tráng" trong module Quy trình sản xuất.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-07-05 · Hấp
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "hấp" trong module Quy trình sản xuất.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-07-06 · Phơi hoặc sấy
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "phơi hoặc sấy" trong module Quy trình sản xuất.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-07-07 · Cắt
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "cắt" trong module Quy trình sản xuất.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-07-08 · Đóng gói
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "đóng gói" trong module Quy trình sản xuất.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-07-09 · Qc
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "QC" trong module Quy trình sản xuất.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

## MOD-08 Kế hoạch sản xuất
- **Cổng:** Cổng sản xuất
- **Route gốc:** `/san-xuat/ke-hoach`
- **Vai trò:** ProductionStaff, ProductionManager, QA, Admin

### FUN-08-01 · Kế hoạch
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "kế hoạch" trong module Kế hoạch sản xuất.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-08-02 · Lệnh sản xuất
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "lệnh sản xuất" trong module Kế hoạch sản xuất.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-08-03 · Phân công
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "phân công" trong module Kế hoạch sản xuất.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-08-04 · Định mức
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "định mức" trong module Kế hoạch sản xuất.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-08-05 · Tiến độ
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "tiến độ" trong module Kế hoạch sản xuất.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-08-06 · Sản lượng
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "sản lượng" trong module Kế hoạch sản xuất.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-08-07 · Hao hụt
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "hao hụt" trong module Kế hoạch sản xuất.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

## MOD-09 Nguyên vật liệu
- **Cổng:** Cổng sản xuất
- **Route gốc:** `/san-xuat/nguyen-lieu`
- **Vai trò:** ProductionStaff, ProductionManager, QA, Admin

### FUN-09-01 · Danh mục
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "danh mục" trong module Nguyên vật liệu.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-09-02 · Lô nguyên liệu
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "lô nguyên liệu" trong module Nguyên vật liệu.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-09-03 · Tiếp nhận
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "tiếp nhận" trong module Nguyên vật liệu.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-09-04 · Kiểm tra
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "kiểm tra" trong module Nguyên vật liệu.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-09-05 · Cấp phát
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "cấp phát" trong module Nguyên vật liệu.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-09-06 · Tiêu hao
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "tiêu hao" trong module Nguyên vật liệu.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-09-07 · Cảnh báo
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "cảnh báo" trong module Nguyên vật liệu.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

## MOD-10 Máy móc thiết bị
- **Cổng:** Cổng sản xuất
- **Route gốc:** `/san-xuat/thiet-bi`
- **Vai trò:** ProductionStaff, ProductionManager, QA, Admin

### FUN-10-01 · Hồ sơ thiết bị
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "hồ sơ thiết bị" trong module Máy móc thiết bị.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-10-02 · Nhật ký vận hành
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "nhật ký vận hành" trong module Máy móc thiết bị.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-10-03 · Bảo trì
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "bảo trì" trong module Máy móc thiết bị.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-10-04 · Sự cố
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "sự cố" trong module Máy móc thiết bị.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-10-05 · Phụ tùng
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "phụ tùng" trong module Máy móc thiết bị.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-10-06 · Hiệu suất
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "hiệu suất" trong module Máy móc thiết bị.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

## MOD-11 Kho hàng
- **Cổng:** Vận hành
- **Route gốc:** `/van-hanh/kho`
- **Vai trò:** Warehouse, Logistics, Admin

### FUN-11-01 · Kho nguyên liệu
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "kho nguyên liệu" trong module Kho hàng.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-11-02 · Bán thành phẩm
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "bán thành phẩm" trong module Kho hàng.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-11-03 · Thành phẩm
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "thành phẩm" trong module Kho hàng.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-11-04 · Nhập xuất chuyển
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "nhập xuất chuyển" trong module Kho hàng.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-11-05 · Kiểm kê
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "kiểm kê" trong module Kho hàng.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-11-06 · Fefo
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "FEFO" trong module Kho hàng.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

## MOD-12 Nhà cung cấp
- **Cổng:** Cổng đối tác
- **Route gốc:** `/doi-tac/nha-cung-cap`
- **Vai trò:** Partner, Procurement, Sales, Admin

### FUN-12-01 · Đăng ký
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "đăng ký" trong module Nhà cung cấp.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-12-02 · Phê duyệt
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "phê duyệt" trong module Nhà cung cấp.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-12-03 · Báo giá
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "báo giá" trong module Nhà cung cấp.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-12-04 · Đơn mua
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "đơn mua" trong module Nhà cung cấp.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-12-05 · Hợp đồng
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "hợp đồng" trong module Nhà cung cấp.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-12-06 · Giao nhận
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "giao nhận" trong module Nhà cung cấp.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-12-07 · Công nợ
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "công nợ" trong module Nhà cung cấp.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-12-08 · Đánh giá
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "đánh giá" trong module Nhà cung cấp.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

## MOD-13 Đại lý và nhà phân phối
- **Cổng:** Cổng đối tác
- **Route gốc:** `/doi-tac/dai-ly`
- **Vai trò:** Partner, Procurement, Sales, Admin

### FUN-13-01 · Đăng ký
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "đăng ký" trong module Đại lý và nhà phân phối.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-13-02 · Xét duyệt
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "xét duyệt" trong module Đại lý và nhà phân phối.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-13-03 · Bảng giá
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "bảng giá" trong module Đại lý và nhà phân phối.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-13-04 · Chiết khấu
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "chiết khấu" trong module Đại lý và nhà phân phối.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-13-05 · Đặt sỉ
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "đặt sỉ" trong module Đại lý và nhà phân phối.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-13-06 · Doanh số
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "doanh số" trong module Đại lý và nhà phân phối.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-13-07 · Công nợ
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "công nợ" trong module Đại lý và nhà phân phối.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-13-08 · Hoa hồng
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "hoa hồng" trong module Đại lý và nhà phân phối.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

## MOD-14 Vận chuyển
- **Cổng:** Vận hành
- **Route gốc:** `/van-hanh/van-chuyen`
- **Vai trò:** Warehouse, Logistics, Admin

### FUN-14-01 · Vận đơn
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "vận đơn" trong module Vận chuyển.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-14-02 · Hãng vận chuyển
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "hãng vận chuyển" trong module Vận chuyển.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-14-03 · Phí
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "phí" trong module Vận chuyển.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-14-04 · Tracking
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "tracking" trong module Vận chuyển.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-14-05 · Giao thất bại
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "giao thất bại" trong module Vận chuyển.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-14-06 · Hoàn hàng
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "hoàn hàng" trong module Vận chuyển.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-14-07 · Đối soát cod
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "đối soát COD" trong module Vận chuyển.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

## MOD-15 Chất lượng và truy xuất
- **Cổng:** Cổng sản xuất
- **Route gốc:** `/san-xuat/chat-luong`
- **Vai trò:** ProductionStaff, ProductionManager, QA, Admin

### FUN-15-01 · Kiểm tra đầu vào
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "kiểm tra đầu vào" trong module Chất lượng và truy xuất.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-15-02 · Qc công đoạn
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "QC công đoạn" trong module Chất lượng và truy xuất.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-15-03 · Kiểm nghiệm
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "kiểm nghiệm" trong module Chất lượng và truy xuất.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-15-04 · Không phù hợp
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "không phù hợp" trong module Chất lượng và truy xuất.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-15-05 · Capa
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "CAPA" trong module Chất lượng và truy xuất.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-15-06 · Thu hồi
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "thu hồi" trong module Chất lượng và truy xuất.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-15-07 · Qr truy xuất
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "QR truy xuất" trong module Chất lượng và truy xuất.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

## MOD-16 Tin tức
- **Cổng:** Website công khai
- **Route gốc:** `/tin-tuc`
- **Vai trò:** Guest, Customer, ContentEditor, Admin

### FUN-16-01 · Tin làng nghề
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "tin làng nghề" trong module Tin tức.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-16-02 · Thị trường
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "thị trường" trong module Tin tức.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-16-03 · Doanh nghiệp
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "doanh nghiệp" trong module Tin tức.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-16-04 · Chính sách
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "chính sách" trong module Tin tức.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-16-05 · Xuất khẩu
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "xuất khẩu" trong module Tin tức.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-16-06 · Sự kiện
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "sự kiện" trong module Tin tức.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

## MOD-17 Kiến thức
- **Cổng:** Website công khai
- **Route gốc:** `/kien-thuc`
- **Vai trò:** Guest, Customer, ContentEditor, Admin

### FUN-17-01 · Phân loại
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "phân loại" trong module Kiến thức.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-17-02 · Lựa chọn
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "lựa chọn" trong module Kiến thức.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-17-03 · Bảo quản
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "bảo quản" trong module Kiến thức.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-17-04 · Kỹ thuật sản xuất
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "kỹ thuật sản xuất" trong module Kiến thức.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-17-05 · An toàn thực phẩm
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "an toàn thực phẩm" trong module Kiến thức.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-17-06 · Kinh doanh
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "kinh doanh" trong module Kiến thức.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

## MOD-18 Công thức ẩm thực
- **Cổng:** Website công khai
- **Route gốc:** `/cong-thuc`
- **Vai trò:** Guest, Customer, ContentEditor, Admin

### FUN-18-01 · Danh sách
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "danh sách" trong module Công thức ẩm thực.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-18-02 · Món ăn
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "món ăn" trong module Công thức ẩm thực.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-18-03 · Nguyên liệu
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "nguyên liệu" trong module Công thức ẩm thực.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-18-04 · Bước làm
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "bước làm" trong module Công thức ẩm thực.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-18-05 · Video
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "video" trong module Công thức ẩm thực.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-18-06 · Đánh giá
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "đánh giá" trong module Công thức ẩm thực.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-18-07 · Lưu công thức
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "lưu công thức" trong module Công thức ẩm thực.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

## MOD-19 Du lịch làng nghề
- **Cổng:** Cộng đồng và dịch vụ
- **Route gốc:** `/du-lich`
- **Vai trò:** Member, Moderator, ContentEditor, Admin

### FUN-19-01 · Địa điểm
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "địa điểm" trong module Du lịch làng nghề.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-19-02 · Tour
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "tour" trong module Du lịch làng nghề.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-19-03 · Lịch trải nghiệm
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "lịch trải nghiệm" trong module Du lịch làng nghề.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-19-04 · Đặt vé
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "đặt vé" trong module Du lịch làng nghề.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-19-05 · Thanh toán
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "thanh toán" trong module Du lịch làng nghề.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-19-06 · Hướng dẫn
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "hướng dẫn" trong module Du lịch làng nghề.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-19-07 · Đánh giá
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "đánh giá" trong module Du lịch làng nghề.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

## MOD-20 Nghệ nhân
- **Cổng:** Cộng đồng và dịch vụ
- **Route gốc:** `/nghe-nhan`
- **Vai trò:** Member, Moderator, ContentEditor, Admin

### FUN-20-01 · Danh bạ
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "danh bạ" trong module Nghệ nhân.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-20-02 · Hồ sơ
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "hồ sơ" trong module Nghệ nhân.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-20-03 · Câu chuyện
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "câu chuyện" trong module Nghệ nhân.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-20-04 · Thành tựu
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "thành tựu" trong module Nghệ nhân.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-20-05 · Sản phẩm
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "sản phẩm" trong module Nghệ nhân.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-20-06 · Lịch gặp
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "lịch gặp" trong module Nghệ nhân.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-20-07 · Truyền nghề
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "truyền nghề" trong module Nghệ nhân.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

## MOD-21 Cộng đồng
- **Cổng:** Cộng đồng và dịch vụ
- **Route gốc:** `/cong-dong`
- **Vai trò:** Member, Moderator, ContentEditor, Admin

### FUN-21-01 · Chủ đề
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "chủ đề" trong module Cộng đồng.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-21-02 · Bài đăng
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "bài đăng" trong module Cộng đồng.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-21-03 · Bình luận
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "bình luận" trong module Cộng đồng.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-21-04 · Nhóm
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "nhóm" trong module Cộng đồng.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-21-05 · Theo dõi
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "theo dõi" trong module Cộng đồng.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-21-06 · Báo cáo vi phạm
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "báo cáo vi phạm" trong module Cộng đồng.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-21-07 · Kiểm duyệt
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "kiểm duyệt" trong module Cộng đồng.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

## MOD-22 Đào tạo nghề
- **Cổng:** Cộng đồng và dịch vụ
- **Route gốc:** `/dao-tao`
- **Vai trò:** Member, Moderator, ContentEditor, Admin

### FUN-22-01 · Khóa học
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "khóa học" trong module Đào tạo nghề.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-22-02 · Đăng ký
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "đăng ký" trong module Đào tạo nghề.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-22-03 · Thanh toán
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "thanh toán" trong module Đào tạo nghề.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-22-04 · Bài giảng
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "bài giảng" trong module Đào tạo nghề.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-22-05 · Kiểm tra
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "kiểm tra" trong module Đào tạo nghề.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-22-06 · Tiến độ
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "tiến độ" trong module Đào tạo nghề.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-22-07 · Chứng nhận hoàn thành
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "chứng nhận hoàn thành" trong module Đào tạo nghề.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

## MOD-23 Tuyển dụng
- **Cổng:** Cộng đồng và dịch vụ
- **Route gốc:** `/viec-lam`
- **Vai trò:** Member, Moderator, ContentEditor, Admin

### FUN-23-01 · Tin tuyển dụng
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "tin tuyển dụng" trong module Tuyển dụng.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-23-02 · Hồ sơ ứng viên
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "hồ sơ ứng viên" trong module Tuyển dụng.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-23-03 · Ứng tuyển
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "ứng tuyển" trong module Tuyển dụng.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-23-04 · Lịch phỏng vấn
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "lịch phỏng vấn" trong module Tuyển dụng.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-23-05 · Kết quả
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "kết quả" trong module Tuyển dụng.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

## MOD-24 Xuất khẩu
- **Cổng:** Cổng đối tác
- **Route gốc:** `/doi-tac/xuat-khau`
- **Vai trò:** Partner, Procurement, Sales, Admin

### FUN-24-01 · Catalog quốc tế
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "catalog quốc tế" trong module Xuất khẩu.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-24-02 · Rfq
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "RFQ" trong module Xuất khẩu.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-24-03 · Hợp đồng
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "hợp đồng" trong module Xuất khẩu.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-24-04 · Chứng từ
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "chứng từ" trong module Xuất khẩu.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-24-05 · Nhãn
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "nhãn" trong module Xuất khẩu.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-24-06 · Lô xuất khẩu
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "lô xuất khẩu" trong module Xuất khẩu.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-24-07 · Vận chuyển
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "vận chuyển" trong module Xuất khẩu.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

## MOD-25 Marketing
- **Cổng:** Quản trị
- **Route gốc:** `/admin/marketing`
- **Vai trò:** Admin và vai trò nghiệp vụ được cấp quyền

### FUN-25-01 · Chiến dịch
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "chiến dịch" trong module Marketing.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-25-02 · Banner
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "banner" trong module Marketing.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-25-03 · Voucher
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "voucher" trong module Marketing.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-25-04 · Email
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "email" trong module Marketing.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-25-05 · Sms
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "SMS" trong module Marketing.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-25-06 · Seo
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "SEO" trong module Marketing.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-25-07 · Landing page
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "landing page" trong module Marketing.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-25-08 · Chuyển đổi
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "chuyển đổi" trong module Marketing.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

## MOD-26 Chăm sóc khách hàng
- **Cổng:** Tài khoản và hỗ trợ
- **Route gốc:** `/ho-tro`
- **Vai trò:** Customer, Support, Admin

### FUN-26-01 · Faq
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "FAQ" trong module Chăm sóc khách hàng.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-26-02 · Ticket
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "ticket" trong module Chăm sóc khách hàng.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-26-03 · Chat
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "chat" trong module Chăm sóc khách hàng.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-26-04 · Khiếu nại
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "khiếu nại" trong module Chăm sóc khách hàng.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-26-05 · Khảo sát
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "khảo sát" trong module Chăm sóc khách hàng.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-26-06 · Sla
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "SLA" trong module Chăm sóc khách hàng.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-26-07 · Lịch sử hỗ trợ
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "lịch sử hỗ trợ" trong module Chăm sóc khách hàng.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

## MOD-27 Dashboard quản trị
- **Cổng:** Quản trị
- **Route gốc:** `/admin`
- **Vai trò:** Admin và vai trò nghiệp vụ được cấp quyền

### FUN-27-01 · Kpi người dùng
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "KPI người dùng" trong module Dashboard quản trị.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-27-02 · Đơn hàng
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "đơn hàng" trong module Dashboard quản trị.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-27-03 · Doanh thu
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "doanh thu" trong module Dashboard quản trị.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-27-04 · Sản lượng
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "sản lượng" trong module Dashboard quản trị.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-27-05 · Tồn kho
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "tồn kho" trong module Dashboard quản trị.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-27-06 · Cảnh báo
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "cảnh báo" trong module Dashboard quản trị.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

## MOD-28 Quản trị người dùng
- **Cổng:** Quản trị
- **Route gốc:** `/admin/nguoi-dung`
- **Vai trò:** Admin và vai trò nghiệp vụ được cấp quyền

### FUN-28-01 · Tài khoản
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "tài khoản" trong module Quản trị người dùng.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-28-02 · Trạng thái
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "trạng thái" trong module Quản trị người dùng.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-28-03 · Vai trò
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "vai trò" trong module Quản trị người dùng.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-28-04 · Nhóm quyền
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "nhóm quyền" trong module Quản trị người dùng.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-28-05 · Phiên
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "phiên" trong module Quản trị người dùng.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-28-06 · Nhật ký truy cập
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "nhật ký truy cập" trong module Quản trị người dùng.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

## MOD-29 Quản trị sản phẩm
- **Cổng:** Quản trị
- **Route gốc:** `/admin/san-pham`
- **Vai trò:** Admin và vai trò nghiệp vụ được cấp quyền

### FUN-29-01 · Danh mục
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "danh mục" trong module Quản trị sản phẩm.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-29-02 · Sku
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "SKU" trong module Quản trị sản phẩm.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-29-03 · Biến thể
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "biến thể" trong module Quản trị sản phẩm.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-29-04 · Giá
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "giá" trong module Quản trị sản phẩm.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-29-05 · Ảnh
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "ảnh" trong module Quản trị sản phẩm.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-29-06 · Công bố
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "công bố" trong module Quản trị sản phẩm.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-29-07 · Tồn khả dụng
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "tồn khả dụng" trong module Quản trị sản phẩm.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-29-08 · Đánh giá
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "đánh giá" trong module Quản trị sản phẩm.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

## MOD-30 Quản trị đơn hàng
- **Cổng:** Quản trị
- **Route gốc:** `/admin/don-hang`
- **Vai trò:** Admin và vai trò nghiệp vụ được cấp quyền

### FUN-30-01 · Danh sách
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "danh sách" trong module Quản trị đơn hàng.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-30-02 · Duyệt
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "duyệt" trong module Quản trị đơn hàng.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-30-03 · Đóng gói
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "đóng gói" trong module Quản trị đơn hàng.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-30-04 · Giao
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "giao" trong module Quản trị đơn hàng.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-30-05 · Hủy
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "hủy" trong module Quản trị đơn hàng.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-30-06 · Đổi trả
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "đổi trả" trong module Quản trị đơn hàng.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-30-07 · Hoàn tiền
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "hoàn tiền" trong module Quản trị đơn hàng.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-30-08 · Hóa đơn
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "hóa đơn" trong module Quản trị đơn hàng.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

## MOD-31 CMS
- **Cổng:** Quản trị
- **Route gốc:** `/admin/cms`
- **Vai trò:** Admin và vai trò nghiệp vụ được cấp quyền

### FUN-31-01 · Bài viết
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "bài viết" trong module CMS.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-31-02 · Trang tĩnh
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "trang tĩnh" trong module CMS.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-31-03 · Menu
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "menu" trong module CMS.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-31-04 · Banner
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "banner" trong module CMS.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-31-05 · Media
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "media" trong module CMS.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-31-06 · Seo
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "SEO" trong module CMS.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-31-07 · Phiên bản
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "phiên bản" trong module CMS.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-31-08 · Lịch xuất bản
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "lịch xuất bản" trong module CMS.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

## MOD-32 Tài chính kế toán
- **Cổng:** Quản trị
- **Route gốc:** `/admin/tai-chinh`
- **Vai trò:** Admin và vai trò nghiệp vụ được cấp quyền

### FUN-32-01 · Thu chi
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "thu chi" trong module Tài chính kế toán.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-32-02 · Hóa đơn
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "hóa đơn" trong module Tài chính kế toán.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-32-03 · Công nợ
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "công nợ" trong module Tài chính kế toán.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-32-04 · Đối soát
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "đối soát" trong module Tài chính kế toán.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-32-05 · Giá vốn
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "giá vốn" trong module Tài chính kế toán.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-32-06 · Lợi nhuận
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "lợi nhuận" trong module Tài chính kế toán.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-32-07 · Xuất dữ liệu
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "xuất dữ liệu" trong module Tài chính kế toán.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

## MOD-33 Nhân sự
- **Cổng:** Quản trị
- **Route gốc:** `/admin/nhan-su`
- **Vai trò:** Admin và vai trò nghiệp vụ được cấp quyền

### FUN-33-01 · Hồ sơ
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "hồ sơ" trong module Nhân sự.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-33-02 · Phòng ban
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "phòng ban" trong module Nhân sự.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-33-03 · Ca
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "ca" trong module Nhân sự.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-33-04 · Chấm công
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "chấm công" trong module Nhân sự.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-33-05 · Nghỉ phép
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "nghỉ phép" trong module Nhân sự.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-33-06 · Lương
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "lương" trong module Nhân sự.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-33-07 · Đào tạo
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "đào tạo" trong module Nhân sự.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-33-08 · Đánh giá
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "đánh giá" trong module Nhân sự.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

## MOD-34 Báo cáo BI
- **Cổng:** Quản trị
- **Route gốc:** `/admin/bao-cao`
- **Vai trò:** Admin và vai trò nghiệp vụ được cấp quyền

### FUN-34-01 · Doanh thu
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "doanh thu" trong module Báo cáo BI.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-34-02 · Khách hàng
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "khách hàng" trong module Báo cáo BI.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-34-03 · Sản xuất
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "sản xuất" trong module Báo cáo BI.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-34-04 · Tồn kho
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "tồn kho" trong module Báo cáo BI.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-34-05 · Chất lượng
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "chất lượng" trong module Báo cáo BI.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-34-06 · Marketing
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "marketing" trong module Báo cáo BI.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-34-07 · Xuất dữ liệu
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "xuất dữ liệu" trong module Báo cáo BI.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

## MOD-35 Cấu hình
- **Cổng:** Quản trị
- **Route gốc:** `/admin/cau-hinh`
- **Vai trò:** Admin và vai trò nghiệp vụ được cấp quyền

### FUN-35-01 · Thông tin website
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "thông tin website" trong module Cấu hình.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-35-02 · Ngôn ngữ
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "ngôn ngữ" trong module Cấu hình.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-35-03 · Tiền tệ
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "tiền tệ" trong module Cấu hình.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-35-04 · Email
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "email" trong module Cấu hình.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-35-05 · Thanh toán
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "thanh toán" trong module Cấu hình.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-35-06 · Vận chuyển
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "vận chuyển" trong module Cấu hình.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-35-07 · Tích hợp
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "tích hợp" trong module Cấu hình.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

## MOD-36 Bảo mật
- **Cổng:** Quản trị
- **Route gốc:** `/admin/bao-mat`
- **Vai trò:** Admin và vai trò nghiệp vụ được cấp quyền

### FUN-36-01 · Rbac
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "RBAC" trong module Bảo mật.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-36-02 · Mfa
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "MFA" trong module Bảo mật.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-36-03 · Phiên
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "phiên" trong module Bảo mật.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-36-04 · Audit log
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "audit log" trong module Bảo mật.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-36-05 · Khóa api
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "khóa API" trong module Bảo mật.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-36-06 · Sao lưu
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "sao lưu" trong module Bảo mật.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-36-07 · Sự cố
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "sự cố" trong module Bảo mật.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-36-08 · Yêu cầu dữ liệu
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "yêu cầu dữ liệu" trong module Bảo mật.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

## MOD-37 Pháp lý và chính sách
- **Cổng:** Website công khai
- **Route gốc:** `/chinh-sach`
- **Vai trò:** Guest, Customer, ContentEditor, Admin

### FUN-37-01 · Điều khoản
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "điều khoản" trong module Pháp lý và chính sách.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-37-02 · Riêng tư
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "riêng tư" trong module Pháp lý và chính sách.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-37-03 · Cookie
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "cookie" trong module Pháp lý và chính sách.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-37-04 · Mua hàng
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "mua hàng" trong module Pháp lý và chính sách.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-37-05 · Đổi trả
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "đổi trả" trong module Pháp lý và chính sách.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-37-06 · Vận chuyển
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "vận chuyển" trong module Pháp lý và chính sách.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-37-07 · Quy chế sàn
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "quy chế sàn" trong module Pháp lý và chính sách.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

## MOD-38 Tiện ích
- **Cổng:** Website công khai
- **Route gốc:** `/tien-ich`
- **Vai trò:** Guest, Customer, ContentEditor, Admin

### FUN-38-01 · Liên hệ
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "liên hệ" trong module Tiện ích.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-38-02 · Tìm kiếm
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "tìm kiếm" trong module Tiện ích.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-38-03 · Sitemap
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "sitemap" trong module Tiện ích.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-38-04 · Thư viện
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "thư viện" trong module Tiện ích.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-38-05 · Phản hồi
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "phản hồi" trong module Tiện ích.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-38-06 · 403
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "403" trong module Tiện ích.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-38-07 · 404
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "404" trong module Tiện ích.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-38-08 · 500
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "500" trong module Tiện ích.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-38-09 · Bảo trì
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "bảo trì" trong module Tiện ích.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

## MOD-39 Sàn B2B
- **Cổng:** Cổng đối tác
- **Route gốc:** `/b2b`
- **Vai trò:** Partner, Procurement, Sales, Admin

### FUN-39-01 · Danh bạ doanh nghiệp
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "danh bạ doanh nghiệp" trong module Sàn B2B.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-39-02 · Gian hàng
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "gian hàng" trong module Sàn B2B.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-39-03 · Chào bán
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "chào bán" trong module Sàn B2B.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-39-04 · Rfq
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "RFQ" trong module Sàn B2B.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-39-05 · Báo giá
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "báo giá" trong module Sàn B2B.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-39-06 · Hợp đồng
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "hợp đồng" trong module Sàn B2B.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-39-07 · Giao dịch
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "giao dịch" trong module Sàn B2B.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

## MOD-40 Hợp tác xã và hộ sản xuất
- **Cổng:** Cổng sản xuất
- **Route gốc:** `/san-xuat/hop-tac-xa`
- **Vai trò:** ProductionStaff, ProductionManager, QA, Admin

### FUN-40-01 · Thành viên
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "thành viên" trong module Hợp tác xã và hộ sản xuất.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-40-02 · Hộ sản xuất
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "hộ sản xuất" trong module Hợp tác xã và hộ sản xuất.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-40-03 · Cấp phát
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "cấp phát" trong module Hợp tác xã và hộ sản xuất.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-40-04 · Thu mua
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "thu mua" trong module Hợp tác xã và hộ sản xuất.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-40-05 · Sản lượng
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "sản lượng" trong module Hợp tác xã và hộ sản xuất.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-40-06 · Thanh toán
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "thanh toán" trong module Hợp tác xã và hộ sản xuất.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-40-07 · Chia lợi ích
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "chia lợi ích" trong module Hợp tác xã và hộ sản xuất.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

## MOD-41 R&D
- **Cổng:** Cổng sản xuất
- **Route gốc:** `/san-xuat/rd`
- **Vai trò:** ProductionStaff, ProductionManager, QA, Admin

### FUN-41-01 · Ý tưởng
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "ý tưởng" trong module R&D.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-41-02 · Mẫu thử
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "mẫu thử" trong module R&D.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-41-03 · Phiên bản công thức
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "phiên bản công thức" trong module R&D.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-41-04 · Thử nghiệm
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "thử nghiệm" trong module R&D.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-41-05 · Đánh giá
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "đánh giá" trong module R&D.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-41-06 · Phê duyệt
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "phê duyệt" trong module R&D.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

## MOD-42 Môi trường bền vững
- **Cổng:** Cổng sản xuất
- **Route gốc:** `/san-xuat/moi-truong`
- **Vai trò:** ProductionStaff, ProductionManager, QA, Admin

### FUN-42-01 · Nước
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "nước" trong module Môi trường bền vững.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-42-02 · Điện
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "điện" trong module Môi trường bền vững.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-42-03 · Nhiên liệu
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "nhiên liệu" trong module Môi trường bền vững.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-42-04 · Chất thải
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "chất thải" trong module Môi trường bền vững.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-42-05 · Phế phẩm
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "phế phẩm" trong module Môi trường bền vững.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-42-06 · Bao bì
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "bao bì" trong module Môi trường bền vững.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-42-07 · Cải tiến
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "cải tiến" trong module Môi trường bền vững.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

## MOD-43 Sự kiện hội chợ
- **Cổng:** Cộng đồng và dịch vụ
- **Route gốc:** `/su-kien`
- **Vai trò:** Member, Moderator, ContentEditor, Admin

### FUN-43-01 · Lịch
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "lịch" trong module Sự kiện hội chợ.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-43-02 · Sự kiện
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "sự kiện" trong module Sự kiện hội chợ.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-43-03 · Đăng ký
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "đăng ký" trong module Sự kiện hội chợ.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-43-04 · Vé
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "vé" trong module Sự kiện hội chợ.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-43-05 · Gian hàng
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "gian hàng" trong module Sự kiện hội chợ.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-43-06 · Check-in
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "check-in" trong module Sự kiện hội chợ.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-43-07 · Đánh giá
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "đánh giá" trong module Sự kiện hội chợ.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

## MOD-44 Thương hiệu sở hữu trí tuệ
- **Cổng:** Quản trị
- **Route gốc:** `/admin/thuong-hieu`
- **Vai trò:** Admin và vai trò nghiệp vụ được cấp quyền

### FUN-44-01 · Nhãn hiệu
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "nhãn hiệu" trong module Thương hiệu sở hữu trí tuệ.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-44-02 · Nhận diện
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "nhận diện" trong module Thương hiệu sở hữu trí tuệ.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-44-03 · Hồ sơ đăng ký
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "hồ sơ đăng ký" trong module Thương hiệu sở hữu trí tuệ.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-44-04 · Quyền sử dụng
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "quyền sử dụng" trong module Thương hiệu sở hữu trí tuệ.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-44-05 · Chống giả
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "chống giả" trong module Thương hiệu sở hữu trí tuệ.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

## MOD-45 Dữ liệu thị trường
- **Cổng:** Quản trị
- **Route gốc:** `/admin/thi-truong`
- **Vai trò:** Admin và vai trò nghiệp vụ được cấp quyền

### FUN-45-01 · Giá tham khảo
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "giá tham khảo" trong module Dữ liệu thị trường.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-45-02 · Khảo sát
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "khảo sát" trong module Dữ liệu thị trường.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-45-03 · Xu hướng
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "xu hướng" trong module Dữ liệu thị trường.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-45-04 · Kênh phân phối
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "kênh phân phối" trong module Dữ liệu thị trường.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-45-05 · Dự báo
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "dự báo" trong module Dữ liệu thị trường.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

## MOD-46 Trợ lý AI
- **Cổng:** Quản trị
- **Route gốc:** `/admin/ai`
- **Vai trò:** Admin và vai trò nghiệp vụ được cấp quyền

### FUN-46-01 · Tri thức
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "tri thức" trong module Trợ lý AI.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-46-02 · Chatbot
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "chatbot" trong module Trợ lý AI.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-46-03 · Gợi ý
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "gợi ý" trong module Trợ lý AI.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-46-04 · Phân tích phản hồi
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "phân tích phản hồi" trong module Trợ lý AI.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-46-05 · Dự báo
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "dự báo" trong module Trợ lý AI.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.

### FUN-46-06 · Kiểm duyệt đầu ra
- **Mục tiêu:** quản lý hoặc cung cấp nghiệp vụ "kiểm duyệt đầu ra" trong module Trợ lý AI.
- **Đầu vào:** từ khóa/bộ lọc hoặc biểu mẫu nghiệp vụ; mã đối tượng, thông tin người thao tác và phạm vi tổ chức khi áp dụng.
- **Xử lý:** kiểm tra dữ liệu bắt buộc, quyền truy cập, ràng buộc trạng thái; thực hiện tìm kiếm/xem hoặc ghi nhận thao tác; ghi audit khi thay đổi dữ liệu.
- **Đầu ra:** danh sách/chi tiết hoặc kết quả thao tác, trạng thái mới, thông báo lỗi rõ ràng.
- **Quy tắc:** không cho phép thao tác ngoài phạm vi tenant; dữ liệu nhạy cảm chỉ hiển thị cho vai trò được cấp; tác vụ ghi phải chống gửi trùng khi cần.
