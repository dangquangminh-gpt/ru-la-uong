RỦ LÀ UỐNG – SOURCE CODE (gói v12)
==================================

1) excel_googlesheets/
   - Ru_la_uong_v11.xlsx          : file Excel/Google Sheets (sheet Đặt nước, Thanh toán, Danh mục, _ds ẩn)
   - RuLaUong_AppsScript_v11.gs   : script cho Google Sheets (nút Chốt đặt nước, tự xóa khi sang tuần mới,
                                    tự điền số lượng, tự thêm/ẩn dòng thành viên, hàm VNNOW giờ Việt Nam)
   - RuLaUong_Macro_v11.bas       : macro VBA cho Excel bản máy tính (chỉ dùng khi mở bằng Excel)

2) html/
   - Ru_la_uong_v12.html                 : bản web một file gốc (mở trực tiếp bằng trình duyệt)
   - Ru_la_uong_daily_scrollcraft.html   : bản trải nghiệm scroll-craft tối giản trong ngày (v1)
   - Ru_la_uong_daily_scrollcraft_v2.html: bản v2 (nhắc nhở kéo lên, kèo bao, log tháng, khóa cấu hình)
   - Ru_la_uong_daily_scrollcraft_v3.html: bản v3 chốt Giai đoạn 1 (local-first, mật khẩu tách quyền, 25 món vỉa hè, 11 TV + QR, carousel 2 quán & ghim mặc định, 4 thông tin quán, hẹn giá ngày mai, dấu mộc Đã thanh toán & popup hóa đơn trong Log tháng)
   - Ru_la_uong_realtime_v4.html         : bản v4 Giai đoạn 2 (Firebase Realtime Database + badge Live, bảng ngang)
   - Ru_la_uong_realtime_v4_backup.html  : bản sao lưu v4 trước khi go-live v5
   - Ru_la_uong_realtime_v5.html         : bản v5 B+C GO-LIVE (Desktop bảng ngang + Mobile sơ đồ thẻ Trà quán Nhật, ghế phụ đặt hộ, bộ lọc, Bottom Sheet drink chip & stepper − / +)
   Xem chi tiết luồng & rule tại: QUY-TAC-NGHIEP-VU-V3.md
   Hướng dẫn Firebase & Hosting: HUONG-DAN-FIREBASE-V4.md

CÀI ĐẶT GOOGLE SHEETS
  1. Tải Ru_la_uong_v11.xlsx lên Drive > Mở > Tệp > Lưu dưới dạng Google Trang tính.
  2. Tiện ích > Apps Script > xóa code mẫu > dán toàn bộ RuLaUong_AppsScript_v11.gs > Lưu > tải lại trang.
  3. Menu 🧋 Rủ là uống > ⏰ Cài đặt tự động (cấp quyền), rồi 🩺 Kiểm tra hệ thống để xác nhận.

CÀI ĐẶT EXCEL
  1. Lưu file dạng .xlsm. 2. Alt+F11 > File > Import File > chọn .bas. 3. Alt+F8 > chạy CaiDatNut để tạo nút.

LƯU Ý
  - Giữ nguyên tên sheet "Đặt nước", "Danh mục", "Thanh toán", "_ds" và bố cục ô, vì script gọi theo tên/vị trí.
  - Gói này không có script Python dùng để sinh file .xlsx ban đầu (không còn lưu được). File .xlsx đã chứa
    toàn bộ công thức, định dạng và kiểm tra dữ liệu, có thể chỉnh trực tiếp.
