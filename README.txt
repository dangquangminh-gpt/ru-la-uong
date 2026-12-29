RỦ LÀ UỐNG – SOURCE CODE (v6 LIVE)
===================================

Link chạy thực tế (GitHub Pages):
  https://dangquangminh-gpt.github.io/ru-la-uong/

CẤU TRÚC THƯ MỤC
  - index.html                        : bản LIVE trên GitHub Pages (v6 auto holiday, cấu hình Firebase live, root dữ liệu thật, không seed test, dùng ./assets/ & ./audio/)
  - html/Ru_la_uong_v6.html           : bản nguồn MASTER v6 để sửa/preview (cấu hình Firebase rỗng, root dữ liệu test, còn seed test, dùng ../assets/ & ../audio/)
  - html/Ru_la_uong_v6_<theme>.html   : 7 bản preview từng ngày lễ (tet, midautumn, noel, newyear, hungkings, liberation, national; cùng cấu hình test như master)
  - html/Ru_la_uong_realtime_v5.html  : bản v5 trước đó (mốc tham chiếu)
  - assets/                           : bộ ảnh quán & 3 thức uống mặc định
  - assets/themes/<theme>/            : 5 bộ ảnh lễ hội dùng cho 7/7 ngày lễ Việt Nam (tet, midautumn + lion-head.png, noel, newyear, national)
  - audio/*.mp3                       : 6 bài nhạc MP3 cho ô chọn 🎵 Hộp nhạc ở góc thưởng thức
  - html/Ru_la_uong_v5_BC.html        : bản test cục bộ tách biệt (gitignore)

TÀI LIỆU ĐỒNG BỘ (v6 · cập nhật 2026-12-29, bảo vệ /config & /logs khỏi tab cũ, sau commit e0621ae)
  - Nghiệp vụ & luồng sử dụng         : QUY-TAC-NGHIEP-VU-V6.md
  - Kỹ thuật, cấu hình & go-live      : HUONG-DAN-CAU-HINH-GOLIVE-V6.md
  - Lịch sử thay đổi (v4 → v5 → v6)   : CHANGELOG.md

QUY TRÌNH CẬP NHẬT
  1. Chỉnh & kiểm thử trước trên html/Ru_la_uong_v6.html (master).
  2. Đồng bộ đủ 9 file HTML v6: master + 7 bản preview html/Ru_la_uong_v6_<theme>.html + index.html
     (index.html đổi đường dẫn ../assets/ → ./assets/ và ../audio/ → ./audio/).
  3. CẢNH BÁO: không chép master đè index.html. Master/preview dùng cấu hình Firebase rỗng,
     root dữ liệu test, khóa localStorage test và seed test; index.html phải giữ nguyên cấu hình
     Firebase live, root dữ liệu thật, khóa localStorage live và trạng thái không seed test.
     Trước khi push phải kiểm tra diff của các phần riêng này, CSS/JS + tồn tại ảnh.
  4. Khi nâng version hoặc đổi nghiệp vụ: cập nhật đồng bộ cả 4 file tài liệu
     (QUY-TAC-NGHIEP-VU-V6, HUONG-DAN-CAU-HINH-GOLIVE-V6, README.txt, CHANGELOG.md).

BẢN QUYỀN
  Copyright (c) 2026 dangquangminh.gpt@gmail.vn. All rights reserved.
  Xem chi tiết tại file: LICENSE
