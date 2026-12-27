# Lịch sử thay đổi — Rủ là uống

> **Live:** https://dangquangminh-gpt.github.io/ru-la-uong/  
> **Bản quyền:** © 2026 `dangquangminh.gpt@gmail.vn` · All rights reserved.

---

## `v6` — Hệ thống 7 ngày lễ tự động & UI hiện đại (`2026-12-26` → `2026-12-27`)
- **Chủ đề lễ hội tự động:** tự nhận diện **7 ngày lễ Việt Nam** trước 14 ngày theo giờ `UTC+7` (có bảng âm lịch `2026–2035`), hỗ trợ xem trước trong Cấu hình hoặc qua URL `?theme=...`.
- **Tiêu đề & năm động:** tiêu đề tab trình duyệt (`<title>`) tự đổi theo ngày lễ; riêng **Happy New Year** tự tính năm động (`2027`, `2028`...) trên tab, banner mái che và câu đối phải.
- **Cập nhật giá/món tức thì & dấu `*`:** trước bước thanh toán, giá món / phí ship / món mới áp dụng ngay (kèm popup 3s & đồng bộ Local 2 tab); các mục thay đổi trong ngày có **nút tròn vàng `*`** bấm xem chi tiết và tự xóa khi qua ngày mới. Nếu đã tới bước thanh toán vẫn giữ nguyên giá cũ.
- **Trọn bộ 5 gói ảnh AI cho 7 ngày lễ:** Tết Nguyên Đán, Tết Trung Thu (kèm đầu lân PNG), Giáng Sinh (Noel), Happy New Year (tông vàng champagne + pháo hoa nền), và bộ ảnh chung cho 3 lễ quốc gia (Giỗ Tổ Hùng Vương, 30/4–1/5, Quốc khánh 2/9).
- **Cập nhật ảnh nền mới:** ảnh quán mặc định và ảnh nền Happy New Year tối ưu dung lượng, tải nhanh hơn.
- **Cải tiến giao diện & thao tác:**
  - Thiết kế lại thanh chuyển quán dạng **pill kính mờ có chấm dot giãn mượt**.
  - Thay ô chọn tên trong modal chốt đơn bằng **lưới chip chọn nhanh 1 chạm**.
  - Chốt đơn linh hoạt theo số người đặt (`1–2` chốt ngay, `3–4` cần `2`, `≥5` cần `3`).

---

## `v5` — Mobile B+C, Góc thưởng thức & Thương hiệu (`2026-12-25` → `2026-12-26`)
- **Giao diện Mobile mới (B+C):** sơ đồ ghế 2 cột + Bottom Sheet chọn món nhanh, vuốt ngang đổi quán, tối ưu cho iPhone 13 mini.
- **Trang 1 & chuyển cảnh:** đồng bộ thẻ quán `300×184px` (Web & Mobile), tích hợp link `Google Maps ↗`, thêm hiệu ứng chuyển cảnh bằng ảnh quán cà phê thật.
- **Đặt nước & chốt đơn thông minh:** tách rõ `(A chính + B hộ)`, popup thông báo 3s phân biệt đặt mới / cập nhật / hủy đơn, bôi đậm thông tin chính trong modal chốt đơn.
- **Góc thưởng thức (`Bonus`):** tự mở sau khi hóa đơn đã có mộc `ĐÃ THANH TOÁN` và QR đầy đủ — gồm **3 ảnh đồ uống thật**, **6 nốt nhạc bay** và **Hộp nhạc 4 bài MP3**.
- **Nhận diện & hoàn thiện:** logo tròn **Craft Tea** (SVG seal), favicon, `LICENSE`, chức năng sửa tên thành viên (tự rút gọn `Q. Minh` / `V. Minh` khi trùng), thu gọn popup xem hóa đơn trong Log tháng, sửa lớp hiển thị popup `Share`, bỏ nút `Đặt lại hôm nay`, thêm link cứu hộ URL (`?reset=`, `?unlock=`).

---

## `v4` — Nền tảng Realtime & Quy trình đặt nước (`2026-12-25`)
- **Khởi tạo bản realtime Firebase** đồng bộ nhiều thiết bị và triển khai lên **GitHub Pages**.
- **Tính năng `Share`:** popup xem trước + nút Copy nội dung (gồm ghi chú món chính/đặt hộ, gom món gọi quán kèm SĐT, ẩn người nhận tiền đến khi xác nhận).
- **Đồng thuận chốt đơn:** yêu cầu xác nhận từ thành viên khác trước khi khóa đơn, kèm thanh tiến trình.
- **Vận hành tự động:** tự chốt hóa đơn chưa thanh toán khi qua ngày (`autoPaid`), áp dụng giá hẹn sẵn đầu ngày mới và sửa lỗi hiển thị emoji/bố cục đa thiết bị.
