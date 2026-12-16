# MOD-40: Hợp tác xã và hộ sản xuất

**Cổng:** Cổng sản xuất  
**Route gốc:** `/san-xuat/hop-tac-xa`  
**Vai trò tham gia:** ProductionStaff, ProductionManager, QA, Admin

## Sitemap module

```text
/san-xuat/hop-tac-xa
├── thành viên
├── hộ sản xuất
├── cấp phát
├── thu mua
├── sản lượng
├── thanh toán
├── chia lợi ích
```

## Chức năng chi tiết
### FUN-40-01: Thành viên
- **Actor:** ProductionStaff, ProductionManager, QA, Admin.
- **Điều kiện trước:** người dùng có quyền phù hợp; đối tượng thuộc đúng tổ chức khi áp dụng.
- **Thao tác:** mở mục; tìm kiếm/lọc; xem thông tin; nhập/chỉnh sửa hoặc gửi yêu cầu nếu được cấp quyền.
- **Dữ liệu:** ID, tên/diễn giải, trạng thái, thời gian tạo/cập nhật, người thực hiện; trường chuyên ngành xác định ở bước thiết kế biểu mẫu.
- **Validation:** trường bắt buộc, định dạng, giá trị hợp lệ, trùng lặp, quan hệ dữ liệu và quyền thao tác.
- **Kết quả:** trả dữ liệu hoặc cập nhật trạng thái; có thông báo thành công/thất bại; audit thao tác ghi.
- **Ngoại lệ:** không có quyền (403), không tìm thấy (404), xung đột (409), dữ liệu sai (422).

### FUN-40-02: Hộ sản xuất
- **Actor:** ProductionStaff, ProductionManager, QA, Admin.
- **Điều kiện trước:** người dùng có quyền phù hợp; đối tượng thuộc đúng tổ chức khi áp dụng.
- **Thao tác:** mở mục; tìm kiếm/lọc; xem thông tin; nhập/chỉnh sửa hoặc gửi yêu cầu nếu được cấp quyền.
- **Dữ liệu:** ID, tên/diễn giải, trạng thái, thời gian tạo/cập nhật, người thực hiện; trường chuyên ngành xác định ở bước thiết kế biểu mẫu.
- **Validation:** trường bắt buộc, định dạng, giá trị hợp lệ, trùng lặp, quan hệ dữ liệu và quyền thao tác.
- **Kết quả:** trả dữ liệu hoặc cập nhật trạng thái; có thông báo thành công/thất bại; audit thao tác ghi.
- **Ngoại lệ:** không có quyền (403), không tìm thấy (404), xung đột (409), dữ liệu sai (422).

### FUN-40-03: Cấp phát
- **Actor:** ProductionStaff, ProductionManager, QA, Admin.
- **Điều kiện trước:** người dùng có quyền phù hợp; đối tượng thuộc đúng tổ chức khi áp dụng.
- **Thao tác:** mở mục; tìm kiếm/lọc; xem thông tin; nhập/chỉnh sửa hoặc gửi yêu cầu nếu được cấp quyền.
- **Dữ liệu:** ID, tên/diễn giải, trạng thái, thời gian tạo/cập nhật, người thực hiện; trường chuyên ngành xác định ở bước thiết kế biểu mẫu.
- **Validation:** trường bắt buộc, định dạng, giá trị hợp lệ, trùng lặp, quan hệ dữ liệu và quyền thao tác.
- **Kết quả:** trả dữ liệu hoặc cập nhật trạng thái; có thông báo thành công/thất bại; audit thao tác ghi.
- **Ngoại lệ:** không có quyền (403), không tìm thấy (404), xung đột (409), dữ liệu sai (422).

### FUN-40-04: Thu mua
- **Actor:** ProductionStaff, ProductionManager, QA, Admin.
- **Điều kiện trước:** người dùng có quyền phù hợp; đối tượng thuộc đúng tổ chức khi áp dụng.
- **Thao tác:** mở mục; tìm kiếm/lọc; xem thông tin; nhập/chỉnh sửa hoặc gửi yêu cầu nếu được cấp quyền.
- **Dữ liệu:** ID, tên/diễn giải, trạng thái, thời gian tạo/cập nhật, người thực hiện; trường chuyên ngành xác định ở bước thiết kế biểu mẫu.
- **Validation:** trường bắt buộc, định dạng, giá trị hợp lệ, trùng lặp, quan hệ dữ liệu và quyền thao tác.
- **Kết quả:** trả dữ liệu hoặc cập nhật trạng thái; có thông báo thành công/thất bại; audit thao tác ghi.
- **Ngoại lệ:** không có quyền (403), không tìm thấy (404), xung đột (409), dữ liệu sai (422).

### FUN-40-05: Sản lượng
- **Actor:** ProductionStaff, ProductionManager, QA, Admin.
- **Điều kiện trước:** người dùng có quyền phù hợp; đối tượng thuộc đúng tổ chức khi áp dụng.
- **Thao tác:** mở mục; tìm kiếm/lọc; xem thông tin; nhập/chỉnh sửa hoặc gửi yêu cầu nếu được cấp quyền.
- **Dữ liệu:** ID, tên/diễn giải, trạng thái, thời gian tạo/cập nhật, người thực hiện; trường chuyên ngành xác định ở bước thiết kế biểu mẫu.
- **Validation:** trường bắt buộc, định dạng, giá trị hợp lệ, trùng lặp, quan hệ dữ liệu và quyền thao tác.
- **Kết quả:** trả dữ liệu hoặc cập nhật trạng thái; có thông báo thành công/thất bại; audit thao tác ghi.
- **Ngoại lệ:** không có quyền (403), không tìm thấy (404), xung đột (409), dữ liệu sai (422).

### FUN-40-06: Thanh toán
- **Actor:** ProductionStaff, ProductionManager, QA, Admin.
- **Điều kiện trước:** người dùng có quyền phù hợp; đối tượng thuộc đúng tổ chức khi áp dụng.
- **Thao tác:** mở mục; tìm kiếm/lọc; xem thông tin; nhập/chỉnh sửa hoặc gửi yêu cầu nếu được cấp quyền.
- **Dữ liệu:** ID, tên/diễn giải, trạng thái, thời gian tạo/cập nhật, người thực hiện; trường chuyên ngành xác định ở bước thiết kế biểu mẫu.
- **Validation:** trường bắt buộc, định dạng, giá trị hợp lệ, trùng lặp, quan hệ dữ liệu và quyền thao tác.
- **Kết quả:** trả dữ liệu hoặc cập nhật trạng thái; có thông báo thành công/thất bại; audit thao tác ghi.
- **Ngoại lệ:** không có quyền (403), không tìm thấy (404), xung đột (409), dữ liệu sai (422).

### FUN-40-07: Chia lợi ích
- **Actor:** ProductionStaff, ProductionManager, QA, Admin.
- **Điều kiện trước:** người dùng có quyền phù hợp; đối tượng thuộc đúng tổ chức khi áp dụng.
- **Thao tác:** mở mục; tìm kiếm/lọc; xem thông tin; nhập/chỉnh sửa hoặc gửi yêu cầu nếu được cấp quyền.
- **Dữ liệu:** ID, tên/diễn giải, trạng thái, thời gian tạo/cập nhật, người thực hiện; trường chuyên ngành xác định ở bước thiết kế biểu mẫu.
- **Validation:** trường bắt buộc, định dạng, giá trị hợp lệ, trùng lặp, quan hệ dữ liệu và quyền thao tác.
- **Kết quả:** trả dữ liệu hoặc cập nhật trạng thái; có thông báo thành công/thất bại; audit thao tác ghi.
- **Ngoại lệ:** không có quyền (403), không tìm thấy (404), xung đột (409), dữ liệu sai (422).

## Quy tắc tích hợp
- Mọi API ghi sử dụng xác thực, phân quyền, kiểm tra tenant và nhật ký khi cần.
- Đối tượng có trạng thái duyệt phải tách người tạo và người duyệt khi nghiệp vụ yêu cầu.
- Chức năng thanh toán, chứng nhận, vận chuyển chỉ kích hoạt khi đã có đối tác/tài liệu hợp lệ.

## Tiêu chí nghiệm thu mẫu
1. Người được cấp quyền có thể truy cập đúng phạm vi.
2. Người không có quyền bị từ chối ở backend.
3. Validation hiển thị lỗi cụ thể.
4. Thao tác thành công cập nhật dữ liệu và audit đúng.
5. Bộ lọc, phân trang và xuất dữ liệu hoạt động theo quyền.
