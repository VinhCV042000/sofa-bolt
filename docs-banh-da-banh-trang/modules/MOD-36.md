# MOD-36: Bảo mật

**Cổng:** Quản trị  
**Route gốc:** `/admin/bao-mat`  
**Vai trò tham gia:** Admin và vai trò nghiệp vụ được cấp quyền

## Sitemap module

```text
/admin/bao-mat
├── RBAC
├── MFA
├── phiên
├── audit log
├── khóa API
├── sao lưu
├── sự cố
├── yêu cầu dữ liệu
```

## Chức năng chi tiết
### FUN-36-01: Rbac
- **Actor:** Admin và vai trò nghiệp vụ được cấp quyền.
- **Điều kiện trước:** người dùng có quyền phù hợp; đối tượng thuộc đúng tổ chức khi áp dụng.
- **Thao tác:** mở mục; tìm kiếm/lọc; xem thông tin; nhập/chỉnh sửa hoặc gửi yêu cầu nếu được cấp quyền.
- **Dữ liệu:** ID, tên/diễn giải, trạng thái, thời gian tạo/cập nhật, người thực hiện; trường chuyên ngành xác định ở bước thiết kế biểu mẫu.
- **Validation:** trường bắt buộc, định dạng, giá trị hợp lệ, trùng lặp, quan hệ dữ liệu và quyền thao tác.
- **Kết quả:** trả dữ liệu hoặc cập nhật trạng thái; có thông báo thành công/thất bại; audit thao tác ghi.
- **Ngoại lệ:** không có quyền (403), không tìm thấy (404), xung đột (409), dữ liệu sai (422).

### FUN-36-02: Mfa
- **Actor:** Admin và vai trò nghiệp vụ được cấp quyền.
- **Điều kiện trước:** người dùng có quyền phù hợp; đối tượng thuộc đúng tổ chức khi áp dụng.
- **Thao tác:** mở mục; tìm kiếm/lọc; xem thông tin; nhập/chỉnh sửa hoặc gửi yêu cầu nếu được cấp quyền.
- **Dữ liệu:** ID, tên/diễn giải, trạng thái, thời gian tạo/cập nhật, người thực hiện; trường chuyên ngành xác định ở bước thiết kế biểu mẫu.
- **Validation:** trường bắt buộc, định dạng, giá trị hợp lệ, trùng lặp, quan hệ dữ liệu và quyền thao tác.
- **Kết quả:** trả dữ liệu hoặc cập nhật trạng thái; có thông báo thành công/thất bại; audit thao tác ghi.
- **Ngoại lệ:** không có quyền (403), không tìm thấy (404), xung đột (409), dữ liệu sai (422).

### FUN-36-03: Phiên
- **Actor:** Admin và vai trò nghiệp vụ được cấp quyền.
- **Điều kiện trước:** người dùng có quyền phù hợp; đối tượng thuộc đúng tổ chức khi áp dụng.
- **Thao tác:** mở mục; tìm kiếm/lọc; xem thông tin; nhập/chỉnh sửa hoặc gửi yêu cầu nếu được cấp quyền.
- **Dữ liệu:** ID, tên/diễn giải, trạng thái, thời gian tạo/cập nhật, người thực hiện; trường chuyên ngành xác định ở bước thiết kế biểu mẫu.
- **Validation:** trường bắt buộc, định dạng, giá trị hợp lệ, trùng lặp, quan hệ dữ liệu và quyền thao tác.
- **Kết quả:** trả dữ liệu hoặc cập nhật trạng thái; có thông báo thành công/thất bại; audit thao tác ghi.
- **Ngoại lệ:** không có quyền (403), không tìm thấy (404), xung đột (409), dữ liệu sai (422).

### FUN-36-04: Audit log
- **Actor:** Admin và vai trò nghiệp vụ được cấp quyền.
- **Điều kiện trước:** người dùng có quyền phù hợp; đối tượng thuộc đúng tổ chức khi áp dụng.
- **Thao tác:** mở mục; tìm kiếm/lọc; xem thông tin; nhập/chỉnh sửa hoặc gửi yêu cầu nếu được cấp quyền.
- **Dữ liệu:** ID, tên/diễn giải, trạng thái, thời gian tạo/cập nhật, người thực hiện; trường chuyên ngành xác định ở bước thiết kế biểu mẫu.
- **Validation:** trường bắt buộc, định dạng, giá trị hợp lệ, trùng lặp, quan hệ dữ liệu và quyền thao tác.
- **Kết quả:** trả dữ liệu hoặc cập nhật trạng thái; có thông báo thành công/thất bại; audit thao tác ghi.
- **Ngoại lệ:** không có quyền (403), không tìm thấy (404), xung đột (409), dữ liệu sai (422).

### FUN-36-05: Khóa api
- **Actor:** Admin và vai trò nghiệp vụ được cấp quyền.
- **Điều kiện trước:** người dùng có quyền phù hợp; đối tượng thuộc đúng tổ chức khi áp dụng.
- **Thao tác:** mở mục; tìm kiếm/lọc; xem thông tin; nhập/chỉnh sửa hoặc gửi yêu cầu nếu được cấp quyền.
- **Dữ liệu:** ID, tên/diễn giải, trạng thái, thời gian tạo/cập nhật, người thực hiện; trường chuyên ngành xác định ở bước thiết kế biểu mẫu.
- **Validation:** trường bắt buộc, định dạng, giá trị hợp lệ, trùng lặp, quan hệ dữ liệu và quyền thao tác.
- **Kết quả:** trả dữ liệu hoặc cập nhật trạng thái; có thông báo thành công/thất bại; audit thao tác ghi.
- **Ngoại lệ:** không có quyền (403), không tìm thấy (404), xung đột (409), dữ liệu sai (422).

### FUN-36-06: Sao lưu
- **Actor:** Admin và vai trò nghiệp vụ được cấp quyền.
- **Điều kiện trước:** người dùng có quyền phù hợp; đối tượng thuộc đúng tổ chức khi áp dụng.
- **Thao tác:** mở mục; tìm kiếm/lọc; xem thông tin; nhập/chỉnh sửa hoặc gửi yêu cầu nếu được cấp quyền.
- **Dữ liệu:** ID, tên/diễn giải, trạng thái, thời gian tạo/cập nhật, người thực hiện; trường chuyên ngành xác định ở bước thiết kế biểu mẫu.
- **Validation:** trường bắt buộc, định dạng, giá trị hợp lệ, trùng lặp, quan hệ dữ liệu và quyền thao tác.
- **Kết quả:** trả dữ liệu hoặc cập nhật trạng thái; có thông báo thành công/thất bại; audit thao tác ghi.
- **Ngoại lệ:** không có quyền (403), không tìm thấy (404), xung đột (409), dữ liệu sai (422).

### FUN-36-07: Sự cố
- **Actor:** Admin và vai trò nghiệp vụ được cấp quyền.
- **Điều kiện trước:** người dùng có quyền phù hợp; đối tượng thuộc đúng tổ chức khi áp dụng.
- **Thao tác:** mở mục; tìm kiếm/lọc; xem thông tin; nhập/chỉnh sửa hoặc gửi yêu cầu nếu được cấp quyền.
- **Dữ liệu:** ID, tên/diễn giải, trạng thái, thời gian tạo/cập nhật, người thực hiện; trường chuyên ngành xác định ở bước thiết kế biểu mẫu.
- **Validation:** trường bắt buộc, định dạng, giá trị hợp lệ, trùng lặp, quan hệ dữ liệu và quyền thao tác.
- **Kết quả:** trả dữ liệu hoặc cập nhật trạng thái; có thông báo thành công/thất bại; audit thao tác ghi.
- **Ngoại lệ:** không có quyền (403), không tìm thấy (404), xung đột (409), dữ liệu sai (422).

### FUN-36-08: Yêu cầu dữ liệu
- **Actor:** Admin và vai trò nghiệp vụ được cấp quyền.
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
