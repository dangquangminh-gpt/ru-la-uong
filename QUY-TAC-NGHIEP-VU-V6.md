# Quy tắc Nghiệp vụ — Rủ là uống (`v6` LIVE)

> **Cập nhật lần cuối:** 2026-12-29 (khớp commit `bb0cf4f` trên `origin/main`)
> **Link chạy thực tế:** https://dangquangminh-gpt.github.io/ru-la-uong/
> **Tài liệu kỹ thuật & go-live:** [HUONG-DAN-CAU-HINH-GOLIVE-V6.md](./HUONG-DAN-CAU-HINH-GOLIVE-V6.md)

---

## 1. Phân quyền, mật khẩu & múi giờ
- **Múi giờ chuẩn:** cố định giờ Việt Nam **`UTC+7`** (`vnNow()`, `vnYmd()`).
- **2 mật khẩu tách quyền:**
  - `cactinhyeua`: **Quản trị (`Admin`)** — mở khóa cấu hình, reset/mở lại khi cần, và dùng cho link cứu hộ URL (`?reset=`, `?unlock=`).
  - `cactinhyeuoi`: **Thành viên** — xác nhận thao tác thông thường theo quyền thành viên.
- **Khóa cấu hình đồng thời (`configLock`):** tại 1 thời điểm chỉ 1 người mở khóa cấu hình; tự gỡ khi tắt tab hoặc mất mạng.
- **Bản quyền & nhận diện thương hiệu:** logo tròn **`Craft Tea`** (SVG seal) + favicon đồng bộ, footer `© 2026 Rủ là uống · dangquangminh.gpt@gmail.vn`.

---

## 2. Header, cấu hình thành viên & chế độ xem `Web / Mobile`
- Tiêu đề trang: **`Rủ là uống - Rủ một lần, uống một đời`**.
- Badge trạng thái kết nối: **`● Live`** (xanh ngọc khi nối Firebase) hoặc **`● Local`** (chế độ cục bộ).
- Nút chuyển chế độ xem **`Web` / `Mobile`**: tự nhận diện `<= 768px` → `Mobile`; trên PC có thể bật khung giả lập dọc `430px`.
- **Quản lý thành viên & QR trong Cấu hình / Trang 3:**
  - Có nút **`Sửa`** để cập nhật tên đầy đủ, nút **`QR`** (kèm nhãn **`✓ QR` / `Chưa QR`**) để **chọn ảnh QR trực tiếp từ thiết bị** (tự nén nét `600px`, nền trắng) lưu thẳng lên Firebase `/config/members/<index>/qr`.
  - Trên **Trang 3 (`#receiptQrBlock`):** khi người nhận tiền **chưa có QR** hiện nút **`+ Cập nhật QR`** (lưu xong tự ẩn); khi **đã có QR** hiện nút nhỏ **`↓ Tải QR`** tải thẳng file `QR-<Tên>.jpg` về máy.
  - **`cleanMemberName()`:** lưu tên đầy đủ đã xóa khoảng trắng thừa trong Cấu hình.
  - **`shortMemberName()`:** ngoài giao diện chính chỉ hiển thị **tên cuối** (vd `Đặng Quang Minh` → `Minh`); nếu **trùng tên cuối**, tự thêm chữ cái đầu tên đệm viết tắt (`Q. Minh` / `V. Minh`, hoặc `T.V. Minh` / `N.V. Minh` nếu trùng tiếp).
- **Thông tin quán & menu:**
  - Dùng `<textarea rows="2">` và `white-space: pre-line` để xuống dòng tự nhiên; mặc định `Quán nước vỉa hè` (`Gần 63A Võ Văn Kiệt, Phường An Lạc, Tp.HCM` / `Giờ mở cửa: 6h-18h`, SĐT `0937 707 034`).
  - Hỗ trợ **đổi thứ tự món** bằng **kéo thả `⋮⋮`** (PC) và **nút `↑ / ↓`** (Web/Mobile), tự lưu & hiện toast `↕️ Đã cập nhật thứ tự món`.
- **Thẻ quán đang chọn (Web `.selected` & Mobile `.is-active`):** nền trắng sứ phớt xanh cực nhẹ (`#ffffff → #f3faf8`), viền mảnh & hào quang mờ `6%`.
- **Đã bỏ nút `Đặt lại hôm nay`** trong Cấu hình; cả **`Đặt lại mặc định`** và **`?reset=cactinhyeua`** dùng chung **`resetTodayFlowOnly(st)`** + **`pushTodayFlowResetToFirebase(logEntry)`** — chỉ reset `/today`, xóa `/orders: {}`, gỡ `configLock` và thêm 1 dòng log `RESET_DEFAULT`.
- **Bảo vệ đồng thời 2 lớp cho `/config` và `/logs` trên Firebase:** thao tác đơn thông thường mặc định **chỉ ghi `/today` & `/orders`** (tuyệt đối không ghi đè `/config` hay toàn bộ `/logs` từ tab cũ). Chỉ sửa trong Cấu hình mới ghi `/config` (`configChanged: true`); nhật ký mới/cập nhật chỉ ghi từng dòng (`logs/<id>`).

---

## 3. Trang 1 — Chọn quán & mở cửa (`#storefront`)
- **Carousel 1 thẻ quán thống nhất trên cả Web & Mobile:**
  - Chiều rộng đồng bộ `max-width: min(76vw, 300px)`, chiều cao cố định **`184px`**.
  - Mở mặc định ở quán **`S.defaultShopId`**, người dùng tự do vuốt ngang hoặc dùng thanh chuyển quán.
  - **Thanh chuyển quán kính mờ hiện đại (`.mobile-shop-pager`):** khung pill `backdrop-filter: blur(12px)`, mũi tên SVG tối giản và **chấm dot giãn mượt** (`20×6px` cho quán đang chọn; tự động chuyển sang dạng số `1 / N` nếu có `> 6` quán).
  - Thông tin quán tối đa **3 dòng** để giờ mở cửa vẫn hiện đủ trên iPhone SE / 13 mini, dòng cuối có SĐT và link **`Google Maps ↗`**.
  - Không hiển thị badge **`Đang chọn`** và `#inviteBeaconWrap`; hiệu ứng ánh sáng chạy (`shimmerInvite`) nằm trên nút **`#lockShopBtn`**.
- **Sau khi chốt quán:** ẩn bảng `CỬA QUÁN ĐANG MỞ`, hiện thông tin quán + lời chào lớn + gợi ý cuộn xuống (nằm gọn trong cửa vòm trên Mobile).
- **Cổng trả tiền nhanh trên Trang 1 (`#gateQuickPayCard`):** khi đơn đã **`ĐÃ THANH TOÁN` + đủ mã QR**, Trang 1 tự hiện thẻ kính mờ ngay giữa cửa vòm gồm:
  - Nhãn `✓ Đã có nước · Đang thu tiền` + **1/10 câu xã giao vui nhộn ngẫu nhiên**.
  - Hàng **chip `Bạn là ai?`** (chỉ hiện người có đặt nước hôm nay, tự nhớ tên trên máy `rlu_quickpay_me`): chạm vào hiện ngay **số tiền cần chuyển** (dùng chung `buildReceiptSnapshot()` cho đơn thường, đặt hộ, kèo bao & chủ xị giữ QR).
  - Nút tùy chọn **`✓ Tôi đã chuyển`** (không bắt buộc): bấm 1 chạm báo đã chuyển khoản realtime theo từng người (`today/shopMeta/<shopId>/paidReports/<member>`), chip đổi màu xanh **`✓ <Tên>`**, hiện đếm **`Đã báo chuyển: X / Y người`**, bấm lại để hủy; tự xóa khi qua ngày mới / reset quy trình.
  - Ảnh **QR quét liền**, tên người nhận, tổng đơn và 3 nút: **`🧾 Xem chi tiết bill ↓`** · **`↓ Tải QR`** · **`☕ Thưởng thức`**.

---

## 4. Trang 2 — Phòng đặt nước (`#order-section`)
- **Desktop (`> 768px`):** bảng ngang đầy đủ (`min-width: 780px`), có ô ghi chú món chính & món đặt hộ.
- **Mobile (`<= 768px` hoặc chế độ `Mobile`):** giao diện **B+C (Trà quán 2 cột)**, chạm thẻ mở **Bottom Sheet** với drink chips, stepper `− / +`, ghi chú & `+ Thêm ly hộ`.
- **Đồng thuận chốt đơn theo số thành viên đặt (`getChotConfirmNeed`, đổi 2026-12-28):** số thành viên đặt là số thành viên có món chính hoặc món đặt hộ, không phải tổng số ly.
  - **`≤ 3` thành viên đặt:** bấm **Chốt đơn** là chốt và qua quầy thanh toán luôn, không hộp thoại, không chọn thành viên.
  - **`> 3` thành viên đặt:** bấm **Chốt đơn** tạo trạng thái chờ xác nhận đồng bộ Firebase (`chotPending`, đơn tạm đóng băng, thẻ tiến trình `0/1`); chỉ cần **1 thành viên bất kỳ** bấm nút **✓ Xác nhận đi đơn** là chốt và qua quầy thanh toán luôn, không hộp thoại xác nhận lại, không chọn thành viên. Có nút **Hủy yêu cầu chốt** để mở lại đơn.
  - Không ghi tên người đề xuất/người xác nhận chốt: `chotBy` để trống, log ghi **Ẩn danh**, hóa đơn/Share chỉ hiện giờ chốt.
- **Nhiệm vụ lấy nước (thêm 2026-12-28):** pill sau chốt đơn hiện hình thanh niên bưng khay chạy. Đơn từ **3 thành viên đặt** mới tự hiện popup xung phong **1 lần trên mỗi máy**; anh em bấm tên của mình, ai nhanh nhất nhận nhiệm vụ (đồng bộ Firebase, người chậm thấy thông báo chậm một nhịp). Đóng popup thì không tự hiện lại trong đơn đó, vẫn bấm nút **🙋 Xung phong lấy nước** trên pill được. Người xung phong tự thành người nhận tiền; người được chọn mã QR sau cùng luôn là người bưng nước và giữ phí ship theo hiểu ngầm của nhóm. Bill giữ nguyên dòng tổng phí ship, không ghi rõ tiền công khi chỉ một người đi lấy nước. **Tiếp sức lấy nước (tùy chọn, thêm 2026-12-28):** tại Bill, người có QR hợp lệ đang được chọn là người lấy nước chính; dưới dòng Tổng phí ship có nút **🙋 Tiếp sức lấy nước** để chọn một thành viên có món chính đi cùng làm Đồng đội tiếp sức. Khi đã chọn, Bill hiện thêm hai dòng chia đôi phí ship theo định dạng tiền đầy đủ của Bill, không dùng dạng k (vd tổng 13.000 đ thì Phí ship cho Huy (6.500 đ), Phí ship cho Minh (6.500 đ)), tổng cần thu không đổi và QR vẫn chỉ hiện của người lấy nước chính. Nội dung Chia sẻ đơn nước cũng hiện hai dòng chia phí ship lùi vào 1 tab dưới dòng Ship, trước dòng Tổng cộng. Có nút **Nhường lượt tiếp sức** bấm một chạm để bỏ người tiếp sức; đổi người giữ QR trùng người tiếp sức thì tự gỡ tiếp sức. Nút **Nhường lượt** bấm một chạm mở lại nhiệm vụ ngay, không popup xác nhận; đã nhận đủ nước thì pill hiện lời cảm ơn người bưng nước. Câu nhắc tên người bưng nước chọn ngẫu nhiên cố định theo từng đơn trong 10 câu mẫu.
- **Màn hình chào lại (thêm 2026-12-28):** lớp hiển thị toàn màn hình **thêm vào**, nền hình quầy thanh toán blur 12px (giảm từ 18px ngày 2026-12-29), chỉ đọc trạng thái đơn hiện có để báo khi người dùng quay lại tab sau khi đi vắng từ 45 giây; cuộn/vuốt/bấm để bỏ qua, tự ẩn sau 15 giây, không hiện nút hay dòng hướng dẫn. Chỉ hiện ở 3 trạng thái sau chốt đơn (gom đơn/chờ xác nhận không hiện): chưa ai đi lấy (icon con trai giơ tay, 1 trong 10 câu kêu gọi cố định kèm phí ship thật thuộc về người xung phong; màn hình tắt bằng bất kỳ cách nào cũng mở tiếp popup chọn tên xung phong), đang đi lấy nước (icon chạy bên trái, 3 nét vệt gió và bụi phía phải, 1 trong 10 câu cố định khuôn "Đã … phút"), lấy nước thành công (chỉ hiện 1 lần trên mỗi máy cho mỗi vòng đơn). Hệ thống chỉ điền số phút/tên/phí ship, khách không tự remake câu. Màn hình này **không thay đổi bất kỳ logic nào đã làm trước đó** (chốt đơn, xung phong, tiếp sức, thanh toán, QR, đồng bộ Firebase giữ nguyên). Popup Share mở ra xem từ đầu nội dung, không bôi đen toàn bộ. Popup xác nhận đã nhận đủ nước chỉ hiện thành viên đã tham gia đặt nước.
- **Hộp thoại xác nhận đi đơn (`askConfirm` dùng chung `#actorModal`):** chỉ hiện nội dung đơn và 2 nút **Hủy / Xác nhận**, ẩn lưới chip chọn thành viên. Lưới **chip chọn nhanh 1 chạm `#actorChips`** vẫn dùng cho các thao tác cần ghi danh khác (nhận nước, chọn người nhận tiền…).
- **Tổng số ly & tạm tính (`#orderMiniSummary`):** hiển thị tách rõ **`(A chính + B hộ)`** khi có ly đặt hộ.
- **Popup thông báo nhanh 3s (`#orderToast` trên Mobile):** phân biệt rõ `✅` đặt mới / `🔄` cập nhật lại / `🗑️` hủy đơn / im lặng nếu không đổi.
- **Kèo bao (`sponsor`):** đánh dấu thành viên bao trong ngày, tự tách/hiển thị trên hóa đơn & nội dung `Share`.

---

## 5. Chuyển cảnh Trang 2 → Trang 3 (`#counterTunnel`) & Trang 3 (`#summary-section`)
- Chuyển cảnh mượt bằng ảnh quán cà phê thật (`assets/cafe-counter-bg.jpg` hoặc ảnh theo chủ đề ngày lễ đang kích hoạt).
- **Dấu mộc `ĐÃ THANH TOÁN`** luôn nằm cùng một vị trí bên phải tiêu đề **Hóa đơn hôm nay** (`.receipt-head`), kể cả khi đã xác nhận người nhận tiền/QR và trong hóa đơn xem lại từ nhật ký; không còn mộc ở góc khung QR.
- **Popup xem hóa đơn trong Log tháng (`#logReceiptModal`):** thu gọn vừa 1 màn hình (`max-width: min(92vw, 31rem)`, `max-height: 90svh`, QR `124×124px`).
- **Popup `📤 Share` (`#shareModal`):** đặt `z-index: 290` để luôn nổi phía trên `#logReceiptModal`, ẩn `Người nhận tiền` cho tới khi `collectorConfirmed === true`. Có 2 nút copy riêng: **`📋 Copy gọi quán`** chỉ copy đoạn `📋 Gom món gọi quán` để gửi thẳng cho chủ quán (tự ẩn nếu nội dung không có đoạn gom món) và **`📋 Copy toàn bộ`** copy toàn bộ nội dung chia sẻ. Đoạn gom món ghi từng món theo dạng `• Tên món (giá k) × số lượng → thành tiền k`, tiêu đề kèm số điện thoại quán trong ngoặc (không ghi chữ `SĐT:`), món đầu tiên nằm ngay dòng dưới tiêu đề (không dòng trống). Trong nội dung Copy toàn bộ, trước đoạn gom món có đường phân cách `=======================` ngăn với phần tổng tiền phía trên; Copy gọi quán chỉ lấy từ tiêu đề gom món trở xuống, không kèm đường phân cách. **Món có ghi chú xếp lên trước**, mỗi món cách nhau một dòng trống, ghi chú thụt vào dòng `o ghi chú:` ngay dưới món đó (ghi chú áp cho toàn bộ số ly của món thì ghi thẳng nội dung, chỉ áp cho một phần mới ghi tiền tố `N ly:`; ghi chú giống nhau được cộng dồn số ly); **món không ghi chú dồn liền phía dưới** không dòng trống; thứ tự trong mỗi nhóm giữ nguyên thứ tự xuất hiện trong đơn. Cuối đoạn là dòng tổng `🥤 Tổng: N ly → tổng tiền nước dạng k`, kèm dòng nhắn quán kiểm tra lại giá và tính theo giá mới nếu giá đã thay đổi (phòng trường hợp quán giảm giá mà menu trong web chưa cập nhật).
- **Thanh nút phía trên hóa đơn (Mobile):** căn lưới 2 cột thẳng hàng — dòng 3 là `📤 Share | ☕ Thưởng thức`.

---

## 6. Bonus — Góc thưởng thức đồ uống (`#enjoyOverlay`)
- **Điều kiện tự kích hoạt:** hóa đơn đã có mộc **`ĐÃ THANH TOÁN`** **và** đã xác nhận người nhận tiền **có mã QR đầy đủ** (`collectorConfirmed && qr`) → nổ pháo giấy chúc mừng và tự mở sau **`1.6s`** (có thể mở lại bằng nút **`☕ Thưởng thức`**).
- **3 ảnh đồ uống chân thực** (không zoom vào/ra gây mỏi mắt, dùng `object-fit: contain` + **6 nốt nhạc bay** đổi theo chủ đề lễ):
  - **🥥 Nước dừa xiêm xanh** (`coconut-drink.jpg`)
  - **🍊 Nước cam tươi** (`orange-juice-drink.jpg`)
  - **☕ Cà phê & trà đá** (`coffee-tea-drink.jpg`)
- **1 ô chọn `🎵 Hộp nhạc` (6 bài MP3 trong `audio/`, lặp tự động):**
  1. `Tập trung và tĩnh lặng` *(mặc định tự phát)*
  2. `Sẵn sàng và chinh phục`
  3. `Vượt qua mọi thử thách`
  4. `Chiến thắng`
  5. `Tưởng nhớ`
  6. `Kiến tạo và phát triển`
  - **Nút nghe nhạc mini kính mờ góc dưới phải (`#miniMusicDock`):** mặc định **TẮT**, mở được mọi lúc không cần hoàn tất thanh toán. Khi phát nhạc, nút giãn thành **pill xanh ngọc có 3 thanh sóng nhạc động + `Đang phát`**; bảng chọn **6 bài 1 chạm** kèm `⏮ / ▶⏸ / ⏭` (bỏ `<select>` OS trên iPhone) và hỗ trợ **`MediaSession API`** ngoài màn hình khóa iOS/Android.
  - **Tự động ẩn** nút mini khi `#enjoyOverlay` đang mở.

---

## 7. Chủ đề lễ hội Việt Nam tự động (`v6` Holiday Theme Engine)
- **Cơ chế kích hoạt:** tự động nhận diện theo ngày hiện tại (`UTC+7`, tra bảng âm lịch `2026–2035`), bật **trước 14 ngày** và tự trở về giao diện mặc định sau khi kết thúc lễ.
- **Có thể xem trước / ép chủ đề:** dùng dropdown **`#themePreviewSelect`** trong Cấu hình hoặc thêm tham số URL **`?theme=<key>`** (`tet`, `midautumn`, `noel`, `newyear`, `hungkings`, `liberation`, `national`, `default`, `auto`).
- **Danh sách 7/7 ngày lễ đã đủ trọn bộ ảnh AI (`assets/themes/`):**
  1. **`tet` — Tết Nguyên Đán** (`01–05/01 Âm`, 4/4 ảnh): mai vàng, đào hồng, bao lì xì, câu đối Tết, cánh hoa rơi.
  2. **`midautumn` — Tết Trung Thu** (`15/08 Âm`, 4/4 ảnh + đầu lân PNG trong suốt): đèn ông sao SVG, đèn Hội An, cá chép, đầu lân, bánh trung thu.
  3. **`noel` — Giáng Sinh** (`24–25/12`, 4/4 ảnh): mái che xanh đỏ, dây thông, quả thông & quả mọng đỏ, tuyết rơi, charm `🎄 🎅 ⛄ 🔔 🎁 ❄️`.
  4. **`newyear` — Tết Dương lịch / Happy New Year** (`01/01`, 4/4 ảnh): **tông vàng champagne sang trọng**, ruy băng & hoa giấy sao vàng, **pháo hoa nền canvas** trên Trang 1, banner & câu đối phải **tự tính năm động** (`Happy New Year 2027`, `NEW YEAR 2027`).
  5. **`hungkings` — Giỗ Tổ Hùng Vương** (`10/03 Âm`), **`liberation` — 30/4 – 1/5**, **`national` — Quốc khánh 2/9**: giữ mái che xanh ngọc kem gốc, treo **7 lá cờ đỏ sao vàng SVG**, dùng chung bộ **4/4 ảnh `assets/themes/national/`** (dây cờ đỏ sao vàng, nụ sen hồng, cờ cắm mini trên đồ uống).

---

## 8. Tự động qua ngày (`ensureDailyReset`) & cứu hộ URL
- **Tiêu đề tab `<title>` động theo ngày lễ:**
  - Ngày thường: **`Rủ là uống - Rủ 1 lần, uống 1 đời`**
  - Ngày lễ: **`Rủ là uống - <Tên lễ>`** (riêng Tết Dương lịch tự tính **năm động theo giờ `UTC+7`**, vd **`Rủ là uống - Happy New Year 2027`**).
- **Cập nhật đơn giá món / phí ship / thêm món mới trong ngày:**
  - **Chưa tới bước thanh toán (`!chotAt`):** áp dụng **ngay lập tức** (kể cả khi đã chốt quán), tự đồng bộ tức thì (Firebase + `storage` event khi dùng Local 2 tab), hiện **popup 3s (`#orderToast`)** ghi rõ người cập nhật.
  - **Món hoặc phí ship có thay đổi trong ngày** hiện **nút tròn vàng `*`** (bấm vào mở dòng chú thích nhỏ: giá cũ → mới, người sửa, giờ sửa; tự biến mất khi qua ngày mới).
  - **Đã tới bước thanh toán (`chotAt` đã có):** giữ nguyên giá cũ cho hóa đơn hôm nay, đưa giá mới vào `S.pendingPrices` áp dụng đầu ngày mai.
- **Tự động qua ngày (`ensureDailyReset`):**
  - Hóa đơn chưa xác nhận thanh toán khi qua ngày tự đánh dấu `paidAt: "Tự động"`, `paidBy: "Hệ thống (qua ngày)"`, `autoPaid: true`.
  - Xóa sạch `s.priceUpdates` và `s.shipUpdate` của ngày cũ.
  - Giá hẹn sẵn (`S.pendingPrices`) tự áp dụng đầu ngày hôm sau và hiện badge **`✨ Giá mới đã cập nhật hôm nay`**.
  - Link cứu hộ URL: `?reset=cactinhyeua` (reset ngày, giữ log tháng) và `?unlock=cactinhyeua` (gỡ `configLock`).