# Hướng dẫn triển khai Realtime (`v4`) — Firebase + GitHub Pages / Firebase Hosting

> File chạy chính: [html/Ru_la_uong_realtime_v4.html](html/Ru_la_uong_realtime_v4.html)  
> Bản backup Giai đoạn 1 (local): [html/Ru_la_uong_daily_scrollcraft_v3.html](html/Ru_la_uong_daily_scrollcraft_v3.html)

---

## Bước 1 — Tạo Firebase Realtime Database (miễn phí, ~3 phút)
1. Vào <https://console.firebase.google.com/> → **Add project** (ví dụ `ru-la-uong`).
2. Vào **Build → Realtime Database → Create Database**:
   - Chọn region: **Singapore (`asia-southeast1`)** (nhanh nhất ở VN).
   - Chọn tạm **Start in test mode** để test nhanh (sau đó chỉnh Rules ở Bước 2).
3. Vào **Project settings (biểu tượng bánh răng) → Your apps → Web (`</>`)**:
   - Đặt tên app (vd `ru-la-uong-web`) → **Register app**.
   - Copy đoạn `firebaseConfig = { apiKey, authDomain, databaseURL, projectId, storageBucket, messagingSenderId, appId }`.

---

## Bước 2 — Dán Security Rules nội bộ (tab `Rules` trong Realtime Database)
Dán đoạn rule tối giản dưới đây rồi bấm **Publish**:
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
> **Lưu ý:** Rule này phù hợp khi nhóm dùng nội bộ qua link riêng (không chia sẻ công khai). Nếu sau này muốn bảo mật chặt hơn, chuyển sang Firebase Authentication.

---

## Bước 3 — Dán `firebaseConfig` vào file `v4`
Mở [html/Ru_la_uong_realtime_v4.html](html/Ru_la_uong_realtime_v4.html), tìm dòng:
```js
const FIREBASE_CONFIG = {
  apiKey: "",
  authDomain: "",
  databaseURL: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: ""
};
```
Dán đúng giá trị từ Bước 1 vào rồi lưu lại.
- **Chưa dán config:** header hiện **`● Local`** (tự chạy bằng `localStorage`).
- **Đã dán config:** header hiện **`● Live`** (xanh ngọc) — mọi thay đổi tự đồng bộ realtime giữa tất cả máy!
- **Lần chạy đầu trên DB trống:** web tự đẩy sẵn dữ liệu mặc định (`11` thành viên + QR, `Quán nước vỉa hè` 25 món + thông tin quán, `Trà sữa & Cà phê`).

---

## Bước 4 — Đưa lên host (chọn 1 trong 2 cách)

### Cách A: GitHub Pages (nhanh, miễn phí)
1. Tạo 1 repo GitHub mới (vd `ru-la-uong`).
2. Copy file `Ru_la_uong_realtime_v4.html` vào repo và **đổi tên thành `index.html`**.
3. Push lên nhánh `main`.
4. Vào **Settings → Pages → Build and deployment**: chọn `Deploy from a branch` → `main` / `/ (root)` → **Save**.
5. Chờ ~1 phút lấy link `https://<username>.github.io/ru-la-uong/` gửi cho cả nhóm.

### Cách B: Firebase Hosting (chung 1 chỗ với DB)
1. Cài Firebase CLI (1 lần): `npm install -g firebase-tools`
2. Đăng nhập & khởi tạo:
   ```powershell
   firebase login
   firebase init hosting
   ```
   Chọn project `ru-la-uong`, thư mục public là `public`, single-page app: `No`.
3. Copy `Ru_la_uong_realtime_v4.html` vào `public/index.html`.
4. Chạy `firebase deploy --only hosting` → nhận link `https://ru-la-uong.web.app`.

---

## Cấu trúc dữ liệu trên Firebase
```text
/ru-la-uong/
  config/       -> shops (meta + menu + ship + info), members, defaultShopId, pendingPrices
  today/        -> orderDate, activeShopId, shopLocked, shopLockedBy, shopLockedAt, sponsor, shopMeta
  orders/       -> {shopId}/{memberKey}   (mỗi người chỉ ghi ô của mình, không ghi đè nhau!)
  logs/         -> {logId}                (log tháng + snapshot hóa đơn & QR)
  configLock/   -> { by, at, sid, ts }    (tự gỡ khi tắt tab / mất mạng nhờ onDisconnect())
```
