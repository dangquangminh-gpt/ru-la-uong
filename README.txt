RỦ LÀ UỐNG – SOURCE CODE (v5 LIVE)
===================================

Link chạy thực tế (GitHub Pages):
  https://dangquangminh-gpt.github.io/ru-la-uong/

CẤU TRÚC THƯ MỤC
  - index.html                        : bản LIVE trên GitHub Pages (Firebase thật, dùng ./assets/ & ./audio/)
  - assets/cafe-counter-bg.jpg        : ảnh nền không gian quán cà phê (chuyển cảnh Trang 2 → 3 & góc thưởng thức)
  - audio/*.mp3                       : 4 bài nhạc MP3 cho ô chọn 🎵 Hộp nhạc ở góc thưởng thức
  - html/Ru_la_uong_realtime_v5.html  : bản nguồn LIVE v5 (Firebase thật, dùng ../assets/ & ../audio/)
  - html/Ru_la_uong_v5_BC.html        : bản test cục bộ tách biệt (không Firebase, có dữ liệu mẫu — gitignore)

TÀI LIỆU ĐỒNG BỘ (v5 · commit e45672f)
  - Nghiệp vụ & luồng sử dụng         : QUY-TAC-NGHIEP-VU-V5.md
  - Kỹ thuật, cấu hình & go-live      : HUONG-DAN-CAU-HINH-GOLIVE-V5.md

QUY TRÌNH CẬP NHẬT
  1. Chỉnh & kiểm thử trước trên html/Ru_la_uong_v5_BC.html.
  2. Khi chốt push: đồng bộ sang html/Ru_la_uong_realtime_v5.html và index.html
     (giữ đúng đường dẫn ảnh ../assets/... vs ./assets/...), kiểm tra CSS/JS rồi push lên origin/main.
  3. Khi nâng version: cập nhật đồng bộ cả 3 file tài liệu (QUY-TAC-NGHIEP-VU-V5, HUONG-DAN-CAU-HINH-GOLIVE-V5, README.txt).

BẢN QUYỀN
  Copyright (c) 2026 dangquangminh-gpt@gmail.vn. All rights reserved.
  Xem chi tiết tại file: LICENSE
