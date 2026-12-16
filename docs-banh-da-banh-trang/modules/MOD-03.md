# MOD-03: Làng nghề

**Cổng:** Website công khai  
**Route gốc:** `/lang-nghe`  
**Vai trò tham gia:** Guest, Customer, ContentEditor, Admin

## Sitemap module

```text
/lang-nghe
├── danh sách
├── bản đồ
├── hồ sơ làng nghề
├── hộ sản xuất
├── nghệ nhân
├── lễ hội
├── du lịch
```

## Chức năng chi tiết
### FUN-03-01: Danh sách
- **Actor:** Guest, Customer, ContentEditor, Admin.
- **Điều kiện trước:** người dùng có quyền phù hợp; đối tượng thuộc đúng tổ chức khi áp dụng.
- **Thao tác:** mở mục; tìm kiếm/lọc; xem thông tin; nhập/chỉnh sửa hoặc gửi yêu cầu nếu được cấp quyền.
- **Dữ liệu:** ID, tên/diễn giải, trạng thái, thời gian tạo/cập nhật, người thực hiện; trường chuyên ngành xác định ở bước thiết kế biểu mẫu.
- **Validation:** trường bắt buộc, định dạng, giá trị hợp lệ, trùng lặp, quan hệ dữ liệu và quyền thao tác.
- **Kết quả:** trả dữ liệu hoặc cập nhật trạng thái; có thông báo thành công/thất bại; audit thao tác ghi.
- **Ngoại lệ:** không có quyền (403), không tìm thấy (404), xung đột (409), dữ liệu sai (422).

### FUN-03-02: Bản đồ
- **Actor:** Guest, Customer, ContentEditor, Admin.
- **Điều kiện trước:** người dùng có quyền phù hợp; đối tượng thuộc đúng tổ chức khi áp dụng.
- **Thao tác:** mở mục; tìm kiếm/lọc; xem thông tin; nhập/chỉnh sửa hoặc gửi yêu cầu nếu được cấp quyền.
- **Dữ liệu:** ID, tên/diễn giải, trạng thái, thời gian tạo/cập nhật, người thực hiện; trường chuyên ngành xác định ở bước thiết kế biểu mẫu.
- **Validation:** trường bắt buộc, định dạng, giá trị hợp lệ, trùng lặp, quan hệ dữ liệu và quyền thao tác.
- **Kết quả:** trả dữ liệu hoặc cập nhật trạng thái; có thông báo thành công/thất bại; audit thao tác ghi.
- **Ngoại lệ:** không có quyền (403), không tìm thấy (404), xung đột (409), dữ liệu sai (422).

### FUN-03-03: Hồ sơ làng nghề
- **Actor:** Guest, Customer, ContentEditor, Admin.
- **Điều kiện trước:** người dùng có quyền phù hợp; đối tượng thuộc đúng tổ chức khi áp dụng.
- **Thao tác:** mở mục; tìm kiếm/lọc; xem thông tin; nhập/chỉnh sửa hoặc gửi yêu cầu nếu được cấp quyền.
- **Dữ liệu:** ID, tên/diễn giải, trạng thái, thời gian tạo/cập nhật, người thực hiện; trường chuyên ngành xác định ở bước thiết kế biểu mẫu.
- **Validation:** trường bắt buộc, định dạng, giá trị hợp lệ, trùng lặp, quan hệ dữ liệu và quyền thao tác.
- **Kết quả:** trả dữ liệu hoặc cập nhật trạng thái; có thông báo thành công/thất bại; audit thao tác ghi.
- **Ngoại lệ:** không có quyền (403), không tìm thấy (404), xung đột (409), dữ liệu sai (422).

### FUN-03-04: Hộ sản xuất
- **Actor:** Guest, Customer, ContentEditor, Admin.
- **Điều kiện trước:** người dùng có quyền phù hợp; đối tượng thuộc đúng tổ chức khi áp dụng.
- **Thao tác:** mở mục; tìm kiếm/lọc; xem thông tin; nhập/chỉnh sửa hoặc gửi yêu cầu nếu được cấp quyền.
- **Dữ liệu:** ID, tên/diễn giải, trạng thái, thời gian tạo/cập nhật, người thực hiện; trường chuyên ngành xác định ở bước thiết kế biểu mẫu.
- **Validation:** trường bắt buộc, định dạng, giá trị hợp lệ, trùng lặp, quan hệ dữ liệu và quyền thao tác.
- **Kết quả:** trả dữ liệu hoặc cập nhật trạng thái; có thông báo thành công/thất bại; audit thao tác ghi.
- **Ngoại lệ:** không có quyền (403), không tìm thấy (404), xung đột (409), dữ liệu sai (422).

### FUN-03-05: Nghệ nhân
- **Actor:** Guest, Customer, ContentEditor, Admin.
- **Điều kiện trước:** người dùng có quyền phù hợp; đối tượng thuộc đúng tổ chức khi áp dụng.
- **Thao tác:** mở mục; tìm kiếm/lọc; xem thông tin; nhập/chỉnh sửa hoặc gửi yêu cầu nếu được cấp quyền.
- **Dữ liệu:** ID, tên/diễn giải, trạng thái, thời gian tạo/cập nhật, người thực hiện; trường chuyên ngành xác định ở bước thiết kế biểu mẫu.
- **Validation:** trường bắt buộc, định dạng, giá trị hợp lệ, trùng lặp, quan hệ dữ liệu và quyền thao tác.
- **Kết quả:** trả dữ liệu hoặc cập nhật trạng thái; có thông báo thành công/thất bại; audit thao tác ghi.
- **Ngoại lệ:** không có quyền (403), không tìm thấy (404), xung đột (409), dữ liệu sai (422).

### FUN-03-06: Lễ hội
- **Actor:** Guest, Customer, ContentEditor, Admin.
- **Điều kiện trước:** người dùng có quyền phù hợp; đối tượng thuộc đúng tổ chức khi áp dụng.
- **Thao tác:** mở mục; tìm kiếm/lọc; xem thông tin; nhập/chỉnh sửa hoặc gửi yêu cầu nếu được cấp quyền.
- **Dữ liệu:** ID, tên/diễn giải, trạng thái, thời gian tạo/cập nhật, người thực hiện; trường chuyên ngành xác định ở bước thiết kế biểu mẫu.
- **Validation:** trường bắt buộc, định dạng, giá trị hợp lệ, trùng lặp, quan hệ dữ liệu và quyền thao tác.
- **Kết quả:** trả dữ liệu hoặc cập nhật trạng thái; có thông báo thành công/thất bại; audit thao tác ghi.
- **Ngoại lệ:** không có quyền (403), không tìm thấy (404), xung đột (409), dữ liệu sai (422).

### FUN-03-07: Du lịch
- **Actor:** Guest, Customer, ContentEditor, Admin.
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
