# Lịch sử thay đổi — Rủ là uống

> **Live:** https://dangquangminh-gpt.github.io/ru-la-uong/  
> **Bản quyền:** © 2026 `dangquangminh.gpt@gmail.vn` · All rights reserved.

---

## `v6` — Hệ thống 7 ngày lễ tự động & UI hiện đại (`2026-12-26` → `2026-12-29`)
- **Cổng trả tiền nhanh QR trên Trang 1 (`2026-12-29`, commit `7bb0df7` / `f483180` / `bb0cf4f`):** khi đơn đã **`ĐÃ THANH TOÁN` + đủ QR**, Trang 1 tự hiện thẻ QR quét liền giữa cửa vòm kèm **10 câu xã giao vui ngẫu nhiên**, hàng **chip chọn nhanh `Bạn là ai?`** hiện đúng số tiền từng người cần chuyển (hỗ trợ đặt hộ, kèo bao & chủ xị giữ QR), **nút tùy chọn `✓ Tôi đã chuyển`** đồng bộ realtime kèm bộ đếm `Đã báo chuyển: X / Y người`, cùng 3 nút `Xem chi tiết bill ↓` / `↓ Tải QR` / `Thưởng thức`.
- **Tải lên & tải về QR trực tiếp từ thiết bị (`2026-12-29`):** cả nút **`QR`** (Cấu hình → Thành viên dùng chung, kèm badge `✓ QR`/`Chưa QR`) và nút **`+ Cập nhật QR`** (Trang 3, tự ẩn khi đã có QR) đều mở **trình chọn ảnh từ máy**, tự nén nét `600px` nền trắng và lưu thẳng lên Firebase `/config/members`. Khi đã có QR, Trang 3 hiện thêm nút **`↓ Tải QR`** để tải về máy nhanh.
- **Bảo vệ cấu hình live & log tháng (`2026-12-29`):**
  - Cả **`Đặt lại mặc định`** và **`?reset=cactinhyeua`** dùng `pushTodayFlowResetToFirebase()` — chỉ reset `/today`, xóa `/orders: {}`, gỡ khóa và thêm 1 dòng log `RESET_DEFAULT` (đợi đọc xong `/config` thật trước khi reset).
  - Mọi thao tác đơn thông thường mặc định **chỉ ghi `/today` & `/orders`** — chỉ khi sửa trong Cấu hình mới ghi `/config`, và nhật ký mới/cập nhật chỉ ghi từng dòng (`logs/<id>`), triệt tiêu rủi ro tab cũ ghi đè tên quán, menu, giá hay log tháng.
- **Màn hình chào lại & Share tinh chỉnh (`2026-12-28` → `2026-12-29`, commit `4a1b8f7` → `9f185f8`):** quay lại tab sau khi đi vắng từ 45 giây hiện màn hình toàn màn hình nền quầy blur (12px từ 2026-12-29), chỉ ở 3 trạng thái sau chốt đơn — chưa ai đi lấy (icon con trai giơ tay, 10 câu kêu gọi kèm phí ship thật; tắt bằng bất kỳ cách nào cũng mở tiếp popup chọn tên xung phong), đang đi lấy nước (icon 🏃, 3 nét vệt gió/bụi, 10 câu khuôn "Đã … phút"), lấy nước thành công (chỉ hiện 1 lần/máy/vòng đơn); gom đơn/chờ xác nhận không hiện. Là lớp hiển thị thêm vào, không đổi logic cũ. Popup Share mở xem từ đầu câu, không bôi đen; Copy toàn bộ có đường phân cách `=======================` trước đoạn gom món; popup xác nhận nhận nước chỉ hiện thành viên đã đặt. Pill chốt đơn cân lại khoảng cách, nút cuộn xuống quầy riêng phong cách trang 1, font button thống nhất toàn web; phí ship tiếp sức dạng "Phí ship cho {tên} (6.500 đ)" trên Bill/Share, mộc Đã thanh toán cố định cạnh tiêu đề hóa đơn.
- **Nhiệm vụ lấy nước (`2026-12-28`):** pill sau chốt đơn có hình thanh niên bưng khay chạy; đơn từ 3 thành viên đặt hiện popup xung phong 1 lần, ai bấm nhanh nhất đi lấy nước và thành người nhận tiền/mã QR sau cùng, giữ phí ship theo hiểu ngầm của nhóm (Bill giữ nguyên dòng tổng phí ship). Có nút Nhường lượt bấm nhanh không hỏi lại và 10 câu ngẫu nhiên nhắc tên người bưng nước. Khi nước đã về, hình chuyển sang ăn mừng hoàn thành: nhảy nhún nâng khay, huy hiệu dấu tích xanh, pháo giấy. Thêm tùy chọn **🙋 Tiếp sức lấy nước** trên Bill: chọn Đồng đội tiếp sức đi cùng người giữ QR, Bill hiện hai dòng chia đôi phí ship theo định dạng tiền đầy đủ, không dùng dạng k, QR vẫn chỉ của người lấy nước chính, có Nhường lượt tiếp sức.
- **Rule chốt đơn mới (`2026-12-28`):** đơn có **≤3 thành viên đặt** bấm Chốt đơn là qua quầy thanh toán luôn; đơn có **>3 thành viên đặt** tạo trạng thái chờ xác nhận đồng bộ Firebase (`0/1`), chỉ cần **1 thành viên bất kỳ** bấm nút **✓ Xác nhận đi đơn** là qua thanh toán luôn, không hộp thoại xác nhận lại, không chọn tên. Không ghi tên người chốt, log ghi Ẩn danh.
- **Share & gọi quán gọn hơn (`2026-12-28`):** popup `Share` tách 2 nút **`Copy gọi quán`** (chỉ lấy đoạn gom món gửi chủ quán) và **`Copy toàn bộ`** (toàn bộ nội dung chia sẻ); đoạn gom món dùng giá rút gọn dạng `k`, món có ghi chú xếp lên trước (mỗi món cách nhau một dòng trống, ghi chú thụt vào dòng riêng), món không ghi chú dồn liền phía dưới, tiêu đề chỉ ghi số điện thoại trong ngoặc, và dòng tổng `số ly → tổng tiền nước` cũng theo dạng `k`. Cùng ngày, `index.html` được khôi phục cấu hình Firebase live, root dữ liệu thật và bỏ seed test.
- **Thẻ quán trên máy nhỏ:** thông tin quán được hiện tối đa **3 dòng** để giờ mở cửa không bị cắt trên iPhone SE / 13 mini.
- **Chủ đề lễ hội tự động:** tự nhận diện **7 ngày lễ Việt Nam** trước 14 ngày theo giờ `UTC+7` (có bảng âm lịch `2026–2035`), hỗ trợ xem trước trong Cấu hình hoặc qua URL `?theme=...`.
- **Tiêu đề & năm động:** tiêu đề tab trình duyệt (`<title>`) tự đổi theo ngày lễ; riêng **Happy New Year** tự tính năm động (`2027`, `2028`...) trên tab, banner mái che và câu đối phải.
- **Trình phát nhạc mini & màn hình khóa:** mở rộng hộp nhạc lên **6 bài MP3**, thêm **nút nhạc mini kính mờ góc dưới phải** (mặc định tắt, sóng nhạc động + danh sách 6 bài 1 chạm) và hỗ trợ **`MediaSession API`** hiện tên bài, ảnh bìa & nút `⏮ / ⏭` trên màn hình khóa iOS/Android.
- **Quản lý menu & reset an toàn:** hỗ trợ **đổi thứ tự món** (`⋮⋮` / `↑ ↓`), mặc định mới cho `Quán nước vỉa hè` (`0937 707 034`), đồng bộ dấu `*` qua Firebase, làm nhẹ nền thẻ quán đang chọn, và đổi **`Đặt lại mặc định` / `?reset=`** chỉ reset quy trình hôm nay (**không** xóa cấu hình quán, phí ship hay thứ tự menu).
- **Cập nhật giá/món tức thì & dấu `*`:** trước bước thanh toán, giá món / phí ship / món mới áp dụng ngay (kèm popup 3s & đồng bộ Local 2 tab); các mục thay đổi trong ngày có **nút tròn vàng `*`** bấm xem chi tiết và tự xóa khi qua ngày mới. Nếu đã tới bước thanh toán vẫn giữ nguyên giá cũ.
- **Trọn bộ 5 gói ảnh AI cho 7 ngày lễ:** Tết Nguyên Đán, Tết Trung Thu (kèm đầu lân PNG), Giáng Sinh (Noel), Happy New Year (tông vàng champagne + pháo hoa nền), và bộ ảnh chung cho 3 lễ quốc gia (Giỗ Tổ Hùng Vương, 30/4–1/5, Quốc khánh 2/9).
- **Cập nhật ảnh nền mới:** ảnh quán mặc định và ảnh nền Happy New Year tối ưu dung lượng, tải nhanh hơn.
- **Cải tiến giao diện & thao tác:**
  - Thiết kế lại thanh chuyển quán dạng **pill kính mờ có chấm dot giãn mượt**.
  - Thay ô chọn tên trong modal chốt đơn bằng **lưới chip chọn nhanh 1 chạm**.
  - Chốt đơn linh hoạt theo số người đặt (rule ban đầu `1–2` chốt ngay, `3–4` cần `2`, `≥5` cần `3`; đã thay bằng rule 2026-12-28 ở đầu mục v6).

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
