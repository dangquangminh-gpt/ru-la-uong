# Hướng dẫn Kỹ thuật, Cấu hình & Go-live — Rủ là uống (`v6` LIVE)

> **Cập nhật lần cuối:** 2026-12-29 (nút tùy chọn `✓ Tôi đã chuyển` trên Trang 1, commit `bb0cf4f`)
> **Link chạy thực tế:** https://dangquangminh-gpt.github.io/ru-la-uong/
> **Repo:** `https://github.com/dangquangminh-gpt/ru-la-uong.git` (nhánh `main`, tài khoản `dangquangminh-gpt`, vai trò `DEV`)
> **Tài liệu nghiệp vụ:** [QUY-TAC-NGHIEP-VU-V6.md](./QUY-TAC-NGHIEP-VU-V6.md)

---

## 1. Cấu trúc file & công nghệ
- **Mô hình:** Single-file web app (HTML5 + CSS3 + Vanilla JS ES6+, không bundler, không build step) + ảnh tĩnh theo bộ trong `assets/` + 6 file nhạc MP3 trong `audio/` (~57 MB). Giao diện phát triển theo tinh thần skill **scroll-craft** (hệ token `--sc-*`, hành trình cuộn từng trang, điểm nhấn góc thưởng thức, bố cục Mobile riêng); web không nhúng file engine của skill.
- **File đang dùng:**
  - `index.html`: bản **LIVE** trên GitHub Pages (chế độ chủ đề `"auto"`, cấu hình Firebase live, root dữ liệu thật `ru-la-uong`, không seed test, dùng **`./assets/`** và **`./audio/`**).
  - `html/Ru_la_uong_v6.html`: bản nguồn **master `v6`** để sửa/preview (cấu hình Firebase rỗng, root dữ liệu test `ru-la-uong-v5-bc-test`, còn seed test, dùng **`../assets/`** và **`../audio/`**).
  - `html/Ru_la_uong_v6_{tet,midautumn,noel,newyear,hungkings,liberation,national}.html`: 7 bản preview ép sẵn từng chủ đề lễ hội (đồng bộ từ master, cùng cấu hình/root/seed test như master).
  - `html/Ru_la_uong_realtime_v5.html`: bản `v5` cũ (giữ làm mốc tham chiếu trước `v6`).
  - `assets/`: bộ ảnh mặc định (`cafe-counter-bg.jpg`, `coconut-drink.jpg`, `orange-juice-drink.jpg`, `coffee-tea-drink.jpg`).
  - `assets/themes/{tet,midautumn,noel,newyear,national}/`: 5 bộ ảnh lễ hội dùng cho 7 ngày lễ Việt Nam (mỗi bộ đủ 4 ảnh: `cafe-counter-bg.jpg`, `coconut-drink.jpg`, `orange-juice-drink.jpg`, `coffee-tea-drink.jpg`; riêng `midautumn/` có thêm `lion-head.png` nền trong suốt).
  - `audio/*.mp3`: 6 bài nhạc nền kebab-case (`calm-work-office-music-and-study-vibes-for-deep-focus-1.mp3`, `blox-fruit-music-2021.mp3`, `two-steps-from-hell-heart-of-courage-extended-version.mp3`, `two-steps-from-hell-victory.mp3`, `lovers-in-paris-jacob-gurevitsch.mp3`, `kien-tao-va-phat-trien.mp3`).
  - `html/Ru_la_uong_v5_BC.html`: bản test cục bộ cũ (nằm trong `.gitignore`).
- **Cache `localStorage`:**
  - Bản live `index.html`: dữ liệu chính & khóa cấu hình `rlu_daily_scrollcraft_v5` / `rlu_config_lock_v1`.
  - Bản master/preview: khóa test `rlu_v6_tet_test` / `rlu_v6_tet_lock` (không chép sang bản live).
  - Tùy chọn xem trước chủ đề lễ: `rlu_v6_theme_override` (riêng từng bản test: `rlu_v6_theme_<key>`)

---

## 2. Cấu hình Firebase Realtime Database
- Region: **Singapore (`asia-southeast1`)**.
- Rules nội bộ (`/ru-la-uong`):
  ```json
  {
    "rules": {
      "ru-la-uong": {
        ".read": true,
        ".write": true
      }
    }
  }
  ```
- Schema dữ liệu:
  ```text
  /ru-la-uong/
    config/       -> shops (meta, info, phone, mapUrl, ship, menu), members (+ qr), defaultShopId, pendingPrices
    today/        -> orderDate, activeShopId, shopLocked, shopLockedBy, shopLockedAt, chotPending, chotAt, sponsor, shopMeta
    orders/       -> {shopId}/{fbEncodeKey(member)}
    logs/         -> {logId}
    configLock/   -> { by, at, sid, ts }   (onDisconnect().remove())
    presence/     -> {TAB_SID}             (onDisconnect().remove())
  ```
- Chưa điền `FIREBASE_CONFIG` → header hiện **`● Local`**; đã điền → **`● Live`**.
- **Cảnh báo đồng bộ:** master/preview cố ý để `FIREBASE_CONFIG` rỗng, `FB_ROOT` test và còn gọi seed test để preview không đụng dữ liệu thật. Chỉ `index.html` giữ cấu hình live, `FB_ROOT` thật và không seed. Không chép master đè `index.html`; khi đồng bộ 9 file HTML phải giữ nguyên các phần riêng này của từng bản và kiểm tra diff trước khi push.
- **Rule chốt đơn (2026-12-28):** `getChotConfirmNeed()` trả `0` khi ≤3 thành viên đặt (chốt ngay, `chotBy` rỗng) và `1` khi >3 thành viên đặt. Trường hợp >3 ghi `today.shopMeta.<shopId>.chotPending = { by: "", at, confirms: [] }` để đồng bộ trạng thái chờ `0/1` qua Firebase; `hasChotPending()` nhận diện pending theo `at` hoặc `by` (tương thích dữ liệu cũ có tên người đề xuất). Ai bấm **Xác nhận đi đơn** (`askConfirm`, không chọn thành viên) cũng gọi `finalizeOrderLock(sh, "")`. Cấu trúc dữ liệu Firebase không đổi.

---

## 3. Chủ đề lễ hội & cách mở rộng / bảo trì
- **Bảng âm lịch (`HOLIDAY_LUNAR_TABLE`):** định nghĩa sẵn cho các năm `2026–2035` (`tet`, `hungkings`, `midautumn`).
- **Hàm phát hiện (`detectHolidayThemeKey(todayYmd)`):** kích hoạt từ `start - 14 ngày` đến `start + daysAfter`.
- **Áp dụng chủ đề (`applyHolidayTheme(overrideVal)`):**
  - Thêm class `body.theme-<key>`.
  - Đổi ảnh nền quán qua CSS (`body.theme-<key> .cafe-photo-layer`, `.counter-tunnel-sticky::before`, `.enjoy-bg-blur`).
  - Đổi 3 ảnh đồ uống qua `HOLIDAY_THEMES.<key>.drinks`.
  - Đổi câu đối cửa, charm mái che, hoa/tuyết rơi và **6 nốt nhạc bay** ở `#enjoyOverlay`.
- **Pháo hoa Happy New Year:** canvas `.ny-fireworks-canvas` tự bật khi `body.theme-newyear` đang active và tự dừng khi đổi sang chủ đề khác.
- **Lưu ý hiển thị đa nền tảng:**
  - Cờ Việt Nam dùng **SVG inline** (tránh lỗi emoji cờ trên Windows).
  - `#actorChips` thay `<select>` native để tránh hover xanh dương của Windows.
  - `#shareModal` đặt `z-index: 290` để luôn nổi phía trên `#logReceiptModal`.

---

## 4. Triển khai Go-live & quy trình kiểm tra trước khi push
1. Chỉnh trên **`html/Ru_la_uong_v6.html`** (master).
2. Đồng bộ sang 7 bản preview `html/Ru_la_uong_v6_<theme>.html` (đổi `HOLIDAY_THEME_KEY` và default `"auto"` → `"<theme>"`).
3. Đồng bộ sang `index.html`, **chuyển toàn bộ đường dẫn `../assets/` → `./assets/` và `../audio/` → `./audio/`**, đồng thời giữ nguyên cấu hình Firebase live, `FB_ROOT` thật, khóa `localStorage` live và trạng thái không seed test của `index.html`. Tuyệt đối không chép nguyên master đè lên bản live.
4. Kiểm tra diff đủ 9 file HTML v6 (phần chung phải giống nhau; phần riêng chỉ gồm đường dẫn assets/audio, chủ đề mặc định, cấu hình/root/khóa/seed), CSS braces, JS syntax (`new vm.Script(...)`) và **100% đường dẫn `./assets/` tồn tại trên đĩa**.
5. **Kiểm tra rule chốt đơn:** đơn đúng 3 thành viên đặt phải chốt ngay không hộp thoại; đơn 4 thành viên đặt phải hiện thẻ chờ `0/1`, bấm nút **✓ Xác nhận đi đơn** là qua quầy thanh toán luôn, không hộp thoại xác nhận lại, không chọn thành viên; hủy yêu cầu chốt phải mở lại được đơn.
6. **An toàn Git:** trước khi push luôn hiển thị rõ **Role / Account / Repo** (`DEV` / `dangquangminh-gpt` / `dangquangminh-gpt/ru-la-uong`), không commit file backup tạm (`cafe-counter-bg.OLD.jpg`, `dds.jpg`, `html/Ru_la_uong_v5_BC.html`). Chỉ commit/push khi Minh đồng ý rõ ràng.

---

## 5. Xử lý sự cố nhanh
- Kẹt khóa cấu hình / lỗi ngày: `?unlock=cactinhyeua` hoặc `?reset=cactinhyeua`.
- Ép xem trước ngày lễ trực tiếp trên live: `?theme=tet`, `?theme=midautumn`, `?theme=noel`, `?theme=newyear`, `?theme=hungkings`, `?theme=liberation`, `?theme=national`, `?theme=default`.
- Nếu vừa thay ảnh trùng tên trên GitHub Pages mà chưa thấy đổi: đợi 1–2 phút build rồi bấm **`Ctrl+F5`** để xóa cache trình duyệt.

---

## 6. Mốc commit chính (`origin/main`)

| Commit | Nội dung |
|---|---|
| `e45672f` | Bonus `#enjoyOverlay` (3 ly nước động + `🎵 Hộp nhạc` 4 MP3) & căn lưới nút hóa đơn Mobile |
| `42eedd0` | Đồng bộ 3 tài liệu `v5` |
| `5eeb0ad` / `c43a418` | Logo tròn `Craft Tea` (SVG seal), favicon, `LICENSE` & copyright |
| `6cae306` | Bộ 3 ảnh đồ uống thật, 6 nốt nhạc bay, sửa tên thành viên (`cleanMemberName`/`shortMemberName`), email bản quyền `dangquangminh.gpt@gmail.vn` |
| `bffb2be` | Phân biệt thành viên trùng tên cuối bằng viết tắt gọn (`Q. Minh`, `V. Minh`) |
| `7526e8c` | Thu gọn popup xem hóa đơn `#logReceiptModal` vừa 1 màn hình |
| `3249b66` | Sửa `z-index: 290` cho `#shareModal` & bỏ nút `Đặt lại hôm nay` trong Cấu hình |
| `3bc9227` | Đưa engine lễ hội **`v6`** lên live với bộ ảnh `tet`, `midautumn`, `newyear` (tông vàng champagne) |
| `ab743be` / `ec09670` | Cập nhật ảnh nền `newyear/cafe-counter-bg.jpg` (`229 KB`) & ảnh mặc định `assets/cafe-counter-bg.jpg` (`390 KB`) |
| `bc2988c` | Thanh chuyển quán kính mờ `.mobile-shop-pager` (chấm dot giãn mượt) & bộ ảnh **Noel 4/4** |
| `36b42a2` | Hoàn tất bộ ảnh **3 lễ quốc gia chung (`national` 4/4)** & đồng bộ toàn bộ 7 bản preview `v6` |
| `4e56011` | Đồng bộ bộ tài liệu `v6` & thêm trang `CHANGELOG.md` tóm tắt |
| `b2f05f6` | Tiêu đề tab `<title>` động + năm động `Happy New Year`, áp dụng giá/món mới tức thì trước thanh toán, nút tròn vàng `*` (món & phí ship) tự xóa qua ngày, đồng bộ Local `storage` event |
| `8f24dda` | Thêm 2 bài MP3 mới (`Tưởng nhớ`, `Kiến tạo và phát triển`) — nâng hộp nhạc lên **6 bài** |
| `7c01f10` / `6189d50` | Trình phát nhạc mini kính mờ `#miniMusicDock` (mặc định tắt, sóng nhạc động, danh sách 6 bài 1 chạm) |
| `8d247ee` / `6fa277d` | Hỗ trợ **`MediaSession API`** ngoài màn hình khóa iOS/Android (gia cố sự kiện & ảnh bìa cho iOS Safari) |
| `936ee73` | Sắp xếp thứ tự menu (`⋮⋮` / `↑ ↓`), `resetTodayFlowOnly()` (reset quy trình giữ nguyên cấu hình), mặc định mới của quán vỉa hè, đồng bộ Firebase `priceUpdates`/`shipUpdate`, thẻ quán đang chọn trắng sứ phớt xanh |
| `55bcfb4` | Thông tin thẻ quán hiện tối đa 3 dòng để giờ mở cửa không bị cắt trên iPhone SE / 13 mini |
| `b0d8a8a` / `640e7bc` | Đoạn gom món gọi quán trong Share dùng giá rút gọn dạng `k`, ghi chú thụt dòng riêng, dòng tổng số ly/tiền nước dạng `k` |
| `4c52bb5` | Khôi phục cấu hình Firebase live, root dữ liệu thật cho `index.html` và bỏ seed test khỏi bản live |
| `b90cd6f` | Tách 2 nút `Copy gọi quán` / `Copy toàn bộ` trong popup Share (`extractShopTallyText()`) |
| `19b3edf` | Đồng bộ màn hình chào lại (blur `12px`), nhiệm vụ tiếp sức lấy nước, chia đôi phí ship trên Bill/Share & rule chốt đơn `≤3 / >3` |
| `494dfd8` | Khóa bảo vệ tuyệt đối `/config` & `/logs` trên Firebase khi chạy **`Đặt lại mặc định`** hoặc **`?reset=cactinhyeua`** (`pushTodayFlowResetToFirebase()`) |
| `e0621ae` | Tách `pushTodayStateToFirebase()`: thao tác thường không ghi `/config` (chỉ ghi khi `save({ configChanged: true })`), chống tab cũ ghi đè quán mới |
| `54554d3` | Bảo vệ `/logs` theo từng dòng (`pushLogEntry()`): thao tác thường chỉ ghi `/today` & `/orders`, đồng bộ đủ 4 tài liệu `v6` |
| `c955b4b` / `1b687a8` | Nút `QR` + nhãn `✓ QR`/`Chưa QR` trong Cấu hình, `+ Cập nhật QR` trên Trang 3, **chọn ảnh trực tiếp từ thiết bị** (`#qrFilePicker`), tự nén canvas lưu thẳng lên Firebase `/config/members` |
| `9a6b5f1` | Thêm nút **`↓ Tải QR`** trên Trang 3 khi thành viên đã có mã QR & đồng bộ đủ 4 tài liệu `v6` |
| `7bb0df7` | **Cổng trả tiền nhanh QR trên Trang 1 (`#gateQuickPayCard`)** kèm 10 câu xã giao vui ngẫu nhiên khi `paidAt` + đủ QR |
| `f483180` | Thêm hàng **chip chọn nhanh `Bạn là ai?`** trên thẻ QR Trang 1 (`computeQuickPayByMember()` dùng chung `buildReceiptSnapshot()`, tự nhớ `rlu_quickpay_me`) |
| `37b3553` | Đồng bộ đủ 4 tài liệu `v6` với 2 commit Quick Pay |
| `bb0cf4f` | Thêm nút tùy chọn **`✓ Tôi đã chuyển`** trên thẻ QR Trang 1 (`pushPaidReport()` ghi riêng từng người vào `today/shopMeta/<shopId>/paidReports/`) |