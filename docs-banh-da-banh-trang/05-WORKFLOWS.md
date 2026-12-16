# 05. Workflow nghiệp vụ

## WF-01 Bán hàng B2C
`Cart -> Checkout -> PendingPayment -> Paid/CODConfirmed -> Confirmed -> Picking -> Packed -> Shipped -> Delivered -> Completed`.
- Nhánh lỗi: `PaymentFailed`, `Cancelled`, `DeliveryFailed`, `ReturnRequested -> ReturnApproved -> Returned -> Refunded`.
- Chỉ trừ tồn khả dụng theo chính sách giữ hàng; callback thanh toán phải idempotent; không hoàn tiền hai lần.

## WF-02 Mua nguyên liệu
`PurchaseRequest -> Approved -> RFQ -> PurchaseOrder -> Receiving -> IncomingQC -> Accepted/Rejected -> Stocked -> InvoiceMatched -> Paid`.
- Kiểm tra số lượng nhận không vượt dung sai cấu hình; lô bị từ chối không được cấp phát.

## WF-03 Sản xuất bánh tráng
`Planned -> Released -> MaterialIssued -> InProgress -> ProcessQC -> FinishedQC -> Accepted/Rejected -> Packed -> Putaway`.
- Công đoạn mẫu: chọn gạo -> ngâm -> xay -> pha bột -> tráng -> hấp -> phơi/sấy -> cắt -> đóng gói.
- Mỗi lệnh gắn BOM phiên bản, lô đầu vào, sản lượng tốt, hao hụt, lô thành phẩm.

## WF-04 Truy xuất và thu hồi
`IncidentDetected -> LotIdentified -> DistributionTrace -> Hold -> RecallApproved -> CustomerNotification -> Return/Disposal -> Closure`.
- Không công bố thông tin kiểm nghiệm chưa được QA phê duyệt.

## WF-05 Đối tác B2B
`Registration -> KYCReview -> Approved -> RFQ -> Quotation -> Negotiation -> Contract -> WholesaleOrder -> Fulfillment -> Reconciliation`.

## WF-06 Nội dung CMS
`Draft -> Review -> Approved -> Scheduled/Published -> Archived`; lưu phiên bản và người duyệt.

## WF-07 Tour làng nghề
`AvailableSlot -> Reserved -> Paid -> Confirmed -> CheckedIn -> Completed`; có `Cancelled/Refunded` theo chính sách.

## WF-08 Ticket CSKH
`New -> Assigned -> InProgress -> WaitingCustomer -> Resolved -> Closed`; `Reopened` khi phát sinh lại.

## Mermaid mẫu
```mermaid
flowchart LR
A[Đơn được xác nhận] --> B[Giữ tồn]
B --> C[Soạn hàng]
C --> D[Đóng gói]
D --> E[Bàn giao vận chuyển]
E --> F[Giao thành công]
E --> G[Giao thất bại]
G --> H[Giao lại hoặc hoàn hàng]
```
