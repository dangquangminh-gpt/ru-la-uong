# Hướng dẫn Kỹ thuật, Cấu hình & Go-live — Rủ là uống (`v5` LIVE)

> **Cập nhật lần cuối:** 2026-12-26 (khớp commit `e45672f` trên `origin/main`)  
> **Link chạy thực tế:** https://dangquangminh-gpt.github.io/ru-la-uong/  
> **Repo:** `https://github.com/dangquangminh-gpt/ru-la-uong.git` (nhánh `main`, tài khoản `dangquangminh-gpt`, vai trò `DEV`)  
> **Tài liệu nghiệp vụ:** [QUY-TAC-NGHIEP-VU-V5.md](./QUY-TAC-NGHIEP-VU-V5.md)

---

## 1. Cấu trúc file & công nghệ
- **Mô hình:** Single-file web app (HTML5 + CSS3 + Vanilla JS ES6+, không bundler, không build step) + 1 ảnh tĩnh `assets/cafe-counter-bg.jpg` (~702 KB) + 4 file nhạc MP3 trong `audio/` (~30.3 MB).
- **File đang dùng:**
  - `index.html`: bản **LIVE** trên GitHub Pages (Firebase thật, dùng **`./assets/`** và **`./audio/`**).
  - `html/Ru_la_uong_realtime_v5.html`: bản nguồn **LIVE** v5 (Firebase thật, dùng **`../assets/`** và **`../audio/`**).
  - `assets/cafe-counter-bg.jpg`: ảnh không gian quán cho hiệu ứng chuyển cảnh Trang 2 → Trang 3 & nền mờ góc thưởng thức.
  - `audio/*.mp3`: 4 bài nhạc nền (đặt tên kebab-case): `calm-work-office-music-and-study-vibes-for-deep-focus-1.mp3`, `blox-fruit-music-2021.mp3`, `two-steps-from-hell-heart-of-courage-extended-version.mp3`, `two-steps-from-hell-victory.mp3`.
  - `html/Ru_la_uong_v5_BC.html`: bản **test cục bộ tách biệt** (không nối Firebase, có sẵn dữ liệu mẫu, đã nằm trong `.gitignore`).
- **Cache `localStorage`:**
  - Bản live `v5`: `rlu_daily_scrollcraft_v5` / `rlu_config_lock_v1`
  - Bản test `v5_BC`: `rlu_v5_bc_test` / `rlu_v5_bc_lock` (+ cờ `_seeded`)

---

## 2. Tạo & cấu hình Firebase Realtime Database

### Bước 1 — Tạo project & database (~3 phút)
1. Vào <https://console.firebase.google.com/> → **Add project** (ví dụ `ru-la-uong`).
2. Vào **Build → Realtime Database → Create Database**:
   - Chọn region: **Singapore (`asia-southeast1`)**.
   - Chọn tạm **Start in test mode** (sau đó cập nhật Rules ở Bước 2).
3. Vào **Project settings (biểu tượng bánh răng) → Your apps → Web (`</>`)**:
   - Đặt tên app (vd `ru-la-uong-web`) → **Register app**.
   - Copy đoạn `firebaseConfig` (`apiKey`, `authDomain`, `databaseURL`, `projectId`, `storageBucket`, `messagingSenderId`, `appId`).

### Bước 2 — Dán Security Rules nội bộ (tab `Rules`)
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
> Phù hợp cho nhóm dùng nội bộ qua link riêng. Nếu muốn phân quyền chặt hơn sau này, nâng cấp lên Firebase Authentication.

### Bước 3 — Kết nối `FIREBASE_CONFIG` trong source `v5`
Trong `html/Ru_la_uong_realtime_v5.html` và `index.html`, tìm object:
```js
const FIREBASE_CONFIG = {
  apiKey: "...",
  authDomain: "...",
  databaseURL: "https://ru-la-uong-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "ru-la-uong",
  storageBucket: "...",
  messagingSenderId: "...",
  appId: "..."
};
```
- **Chưa điền config:** header hiển thị **`● Local`** (chạy bằng `localStorage`).
- **Đã điền config:** header hiển thị **`● Live`** (xanh ngọc) — đồng bộ realtime mọi thiết bị.
- **Lần đầu chạy trên DB trống:** app tự khởi tạo dữ liệu mặc định (`11` thành viên + QR, `Quán nước vỉa hè`, `Trà sữa & Cà phê`).

### Bước 4 — Schema dữ liệu trên Firebase (`/ru-la-uong`)
```text
/ru-la-uong/
  config/       -> shops (meta, info, phone, mapUrl, ship, menu), members (+ qr), defaultShopId, pendingPrices
  today/        -> orderDate, activeShopId, shopLocked, shopLockedBy, shopLockedAt, chotPending, chotAt, sponsor, shopMeta
  orders/       -> {shopId}/{fbEncodeKey(member)}   (ghi theo từng người để tránh ghi đè đồng thời)
  logs/         -> {logId}                          (log tháng + snapshot hóa đơn, QR, autoPaid)
  configLock/   -> { by, at, sid, ts }              (tự gỡ khi tắt tab nhờ onDisconnect().remove())
  presence/     -> {TAB_SID}                        (tự gỡ khi mất mạng nhờ onDisconnect().remove())
```

---

## 3. Triển khai Go-live

### Cách A: GitHub Pages (đang sử dụng)
1. Push `index.html`, `html/Ru_la_uong_realtime_v5.html` và `assets/cafe-counter-bg.jpg` lên nhánh `main` của repo `dangquangminh-gpt/ru-la-uong`.
2. Trên GitHub: **Settings → Pages → Build and deployment** → chọn `Deploy from a branch` → `main` / `/ (root)` → **Save**.
3. Chờ ~30–60 giây để trang cập nhật tại https://dangquangminh-gpt.github.io/ru-la-uong/.

### Cách B: Firebase Hosting (tùy chọn)
1. Cài CLI (1 lần): `npm install -g firebase-tools`
2. Đăng nhập & khởi tạo:
   ```powershell
   firebase login
   firebase init hosting
   ```
   Chọn project `ru-la-uong`, thư mục public là `public`, single-page app: `No`.
3. Copy `index.html` và thư mục `assets/` vào `public/`.
4. Chạy `firebase deploy --only hosting`.

---

## 4. Quy trình cập nhật & kiểm tra trước khi push
1. **Luôn sửa & test trên `html/Ru_la_uong_v5_BC.html` trước** (không ảnh hưởng luồng đặt nước thật).
2. Khi chốt **`push`**: đồng bộ đúng phần thay đổi sang `html/Ru_la_uong_realtime_v5.html` và copy sang `index.html`, **lưu ý đổi lại đường dẫn tài nguyên**:
   - `html/Ru_la_uong_realtime_v5.html` → `../assets/cafe-counter-bg.jpg` và `../audio/`
   - `index.html` → `./assets/cafe-counter-bg.jpg` và `./audio/`
3. Chạy lệnh kiểm tra CSS braces & JS syntax (PowerShell 5.1):
   ```powershell
   node -e "const fs=require('fs');for(const f of ['index.html','html/Ru_la_uong_realtime_v5.html']){const h=fs.readFileSync(f,'utf8');const sm=h.match(/<style>([\s\S]*?)<\/style>/);const o=(sm[1].match(/\{/g)||[]).length,c=(sm[1].match(/\}/g)||[]).length;const jm=h.match(/<script>([\s\S]*?)<\/script>/g);let ok=true;jm.forEach((b,i)=>{try{new Function(b.replace(/<\/?script>/g,''));}catch(e){console.error(f,'JS',i,e.message);ok=false;}});console.log(f,'CSS:',o,'/',c,'| JS:',ok?'OK':'ERR');if(!ok||o!==c)process.exit(1);}"
   ```
4. **An toàn Git:** trước khi push luôn kiểm tra **Role / Account / Repo** (`DEV` / `dangquangminh-gpt` / `dangquangminh-gpt/ru-la-uong`) và không commit `html/Ru_la_uong_v5_BC.html`.

---

## 5. Lưu ý kỹ thuật & xử lý sự cố nhanh
- **Kẹt khóa cấu hình hoặc lỗi dữ liệu ngày:** mở URL kèm `?unlock=cactinhyeua` (gỡ `configLock`) hoặc `?reset=cactinhyeua` (reset trạng thái ngày trực tiếp trên Firebase, giữ nguyên log tháng).
- **Nháy dữ liệu hôm qua khi vừa mở trang:** `ensureDailyReset()` chạy ngay bên trong `rootRef.once("value")` của Firebase.
- **Đặt HTML modal trước `<script>`:** `#seatSheet`, `#rotateHint` phải đặt trước `<script>` để tránh lỗi null khi gắn sự kiện.
- **Tránh `style="display:none"` inline đè CSS class:** đặc biệt với pager `#mobileShopPager`.
- **Thẻ quán có link Google Maps:** dùng `<div role="button" tabindex="0">` thay cho `<button>` bọc `<a>` để hợp lệ HTML5 và click mở link trên mọi trình duyệt.
- **Tránh lỗi Emoji & Share trên Windows:** dùng `🥤` thay `🧋`, mở `#shareModal` + Copy thay cho `navigator.share`.

---

## 6. Mốc commit chính (`origin/main`)

| Commit | Nội dung |
|---|---|
| `a610a5e` | Sao lưu `v4` & go-live `v5` (giao diện B+C Mobile) |
| `473f00d` | Cứu hộ URL `?reset=` / `?unlock=` trên Firebase & icon SVG Web/Mobile sáng |
| `be118fd` | Tối ưu iPhone 13 mini, vuốt ngang đổi quán & pager |
| `fc76c25` | Thống nhất carousel 1 thẻ quán (không ghim cố định) trên cả Web & Mobile |
| `d7ed2d2` | Ẩn `#inviteBeaconWrap` & chuyển hiệu ứng shimmer sang `#lockShopBtn` |
| `b3449cb` | Đồng bộ card quán `300×184px`, địa chỉ 2 dòng `...`, link Google Maps, bỏ badge `Đang chọn`, sửa câu thông báo đặt quán mặc định |
| `c921bc7` | Thu hẹp `.greeting-title` trên Mobile nằm gọn trong cửa vòm |
| `74598cc` | Chuyển cảnh ảnh quán cà phê thật (`assets/cafe-counter-bg.jpg`), đồng bộ chiều rộng 2 nút xác nhận 3/3, gợi ý cuộn 2 dòng, căn thông tin quán sau chốt `26svh` |
| `6257e10` | Đọc an toàn `o.proxies` + hiển thị tách `(A chính + B hộ)`, dọn file cũ, tách 2 tài liệu `v5` |
| `36d3f08` | Thêm popup thông báo nhanh `#orderToast` tự ẩn sau `3s` khi bấm `✓ Xong` |
| `acaa7a8` | Bôi đậm `Xác nhận chốt đơn` (Gợi ý 1) + popup thông minh phân biệt đặt mới / cập nhật / hủy đơn |
| `e45672f` | Màn hình Bonus `#enjoyOverlay` (3 ly nước động + `🎵 Hộp nhạc` 4 MP3) & căn lưới 2 cột nút trên hóa đơn Mobile |
