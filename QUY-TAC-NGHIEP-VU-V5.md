# Quy tắc Nghiệp vụ — Rủ là uống (`v5` LIVE)

> **Cập nhật lần cuối:** 2026-12-26 (khớp commit `e45672f` trên `origin/main`)  
> **Link chạy thực tế:** https://dangquangminh-gpt.github.io/ru-la-uong/  
> **Tài liệu kỹ thuật & go-live:** [HUONG-DAN-CAU-HINH-GOLIVE-V5.md](./HUONG-DAN-CAU-HINH-GOLIVE-V5.md)

---

## 1. Phân quyền, mật khẩu & múi giờ
- **Múi giờ chuẩn:** cố định giờ Việt Nam **`UTC+7`** (`vnNow()`, `vnYmd()`).
- **2 mật khẩu tách quyền:**
  - `cactinhyeua`: **Quản trị (`Admin`)** — mở khóa cấu hình, reset/mở lại khi cần, và dùng cho link cứu hộ URL (`?reset=`, `?unlock=`).
  - `cactinhyeuoi`: **Thành viên** — xác nhận thao tác thông thường theo quyền thành viên.
- **Khóa cấu hình đồng thời (`configLock`):** tại 1 thời điểm chỉ 1 người mở khóa cấu hình; tự gỡ khi tắt tab hoặc mất mạng.

---

## 2. Header & chế độ xem `Web / Mobile`
- Tiêu đề trang: **`Rủ là uống - Rủ một lần, uống một đời`**.
- Badge trạng thái kết nối: **`● Live`** (xanh ngọc khi nối Firebase) hoặc **`● Local`** (chế độ cục bộ). *(Số người đang online không hiển thị trên giao diện.)*
- Nút chuyển chế độ xem **`Web` / `Mobile`**:
  - Tự nhận diện theo kích thước màn hình (`<= 768px` → `Mobile`, ngược lại `Web`).
  - Trên PC có thể bấm **`Mobile`** để xem khung giả lập dọc `430px`.
  - Màn hình dọc quá hẹp khi đang ở chế độ `Web` sẽ hiện gợi ý xoay ngang hoặc chuyển sang `Mobile`.

---

## 3. Trang 1 — Chọn quán & mở cửa (`#storefront`)
- **Carousel 1 thẻ quán thống nhất trên cả Web & Mobile:**
  - Chiều rộng đồng bộ: `max-width: min(76vw, 300px)` (tự co `285px` trên iPhone 13 mini `375px` để không tràn mép cửa vòm).
  - Chiều cao cố định: **`184px`** — chuyển quán không nhảy bố cục.
  - Mở mặc định ở quán **`S.defaultShopId`** nhưng **không ghim cố định**; mọi người tự do chuyển quán bằng nút `[‹]  1 / N  [›]` hoặc vuốt ngang trên cảm ứng.
  - Địa chỉ / giờ mở cửa giới hạn tối đa **2 dòng + `...`** (hover trên PC xem đủ qua `title`).
  - Dòng cuối thẻ hiển thị SĐT (`📞 ...`) và link **`Google Maps ↗`** (mở tab mới trực tiếp, không kích nhầm chọn thẻ).
  - Không hiển thị badge **`Đang chọn`** (vì mỗi lúc chỉ hiện 1 thẻ).
  - Thông báo khi đặt quán mặc định: *"Quán \"<tên quán>\" sẽ được ưu tiên hiển thị đầu tiên trên Trang 1. Mọi người vẫn có thể lướt ‹ › để chọn quán khác."*
- Không hiển thị `#inviteBeaconWrap` (`Chạm chọn quán bạn thích ↓`); hiệu ứng ánh sáng chạy (`shimmerInvite` + `ctaHalo`) nằm trên nút chốt quán **`#lockShopBtn`**.
- **Sau khi chốt quán:**
  - Ẩn bảng `CỬA QUÁN ĐANG MỞ` và badge `📌 Đã chốt quán bởi...` trên Trang 1 (bằng chứng vẫn lưu ở Trang 2 & hóa đơn Trang 3).
  - Hiện thông tin quán (`📍 địa chỉ / giờ mở cửa`, `📞 SĐT`, **`Google Maps ↗`**) + lời chào lớn + gợi ý cuộn xuống.
  - Trên Mobile, thông tin quán luôn được căn nằm gọn bên trong khung cửa vòm.

---

## 4. Trang 2 — Phòng đặt nước (`#order-section`)
- **Desktop (`> 768px`):** bảng ngang đầy đủ (`min-width: 780px`), không đánh số thứ tự trước tên thành viên, giữ `nowrap` cho tiêu đề cột, tên + nút đặt hộ, số ly/tiền; có ô nhập **ghi chú món chính** và **ghi chú món đặt hộ**.
- **Mobile (`<= 768px` hoặc chế độ `Mobile`):** giao diện **B+C (Trà quán 2 cột)**:
  - Lưới thẻ 2 cột bằng chiều cao (`min-height: 118px`), con dấu trạng thái (`待` chưa gọi / `済` đã gọi / `祝` bao), icon ly trà, thanh `☕ Quầy pha chế`, bộ lọc (`Tất cả / Đã gọi / Chưa gọi`), ghế phụ đặt hộ (`🪑 ...`) gọn dưới thẻ.
  - Chạm thẻ mở **Bottom Sheet** có **drink chips** chọn nhanh, **stepper `− / +`** đồng nhất cho cả món chính & món đặt hộ, ô ghi chú cho từng món và nút **`+ Thêm ly hộ`**.
- **Đồng thuận chốt đơn 3/3 (`chotPending`):**
  - Bấm **`Chốt đơn`** sẽ mở modal bôi đậm 3 thông tin chính (**tên quán**, **số ly · tổng tiền**, **cần thêm 3 thành viên khác**) và kích hoạt thanh tiến trình chờ xác nhận **`0/3 → 3/3`**.
  - Cần **3 thành viên khác nhau** (không trùng người đề xuất) bấm **`✓ Xác nhận đi đơn`** thì đơn mới chốt thật (`chotAt` được ghi, nổ confetti).
  - 2 nút **`Hủy yêu cầu chốt`** và **`✓ Xác nhận đi đơn`** có chiều rộng bằng nhau (Web `min-width: 180px`; Mobile xếp dọc `100%`).
  - Khi đủ 3/3 **không tự cuộn trang**; hiện gợi ý cuộn 2 dòng: **`Đã chốt đủ 3/3!`** / **`Cuộn xuống để tới quầy thanh toán ↓`**.
- **Tổng số ly & tạm tính (`#orderMiniSummary`):** cộng cả món chính và món đặt hộ (chỉ tính dòng đặt hộ đã chọn tên món); khi có ly đặt hộ sẽ hiện rõ tách số lượng **`(A chính + B hộ)`**.
- **Popup thông báo nhanh 3s (`#orderToast` trên Mobile Bottom Sheet):** so sánh trạng thái lúc mở và lúc bấm **`✓ Xong`**:
  - Đặt mới: **`✅ <Tên> đã đặt ...`**
  - Cập nhật lại: **`🔄 <Tên> đã cập nhật đơn: ...`**
  - Xóa hết món: **`🗑️ <Tên> đã hủy đơn nước`**
  - Không thay đổi gì: **không hiện popup**.
- **Kèo bao (`sponsor`):** đánh dấu thành viên bao trong ngày, tự tách/hiển thị dòng tương ứng trên hóa đơn và nội dung `Share`.

---

## 5. Chuyển cảnh Trang 2 → Trang 3 (`#counterTunnel`)
- Dùng ảnh không gian quán cà phê sáng ấm (`assets/cafe-counter-bg.jpg`) đồng bộ với độ cuộn trang:
  - Zoom tiến dần về phía quầy gỗ mặt đá marble.
  - Biển kính mờ sáng **`☕ Quầy thanh toán & QR`** · *"Nước ngon đã chốt, ghé quầy tính tiền nha cả nhà!"* mờ dần khi bước tới gần.
  - Lớp sương sáng mở ra **Hóa đơn hôm nay & QR** với nền quán mờ dịu phía sau.

---

## 6. Trang 3 — Quầy thanh toán, QR & Share (`#summary-section`)
- **Dấu mộc `ĐÃ THANH TOÁN`:** nằm ở góc dưới phải khung QR (khi có QR) hoặc bên phải tiêu đề `.receipt-head` (khi không có QR), không đè lên số tiền hay `Tổng phí ship`.
- **Nút `📤 Share`:** mở popup xem trước **`#shareModal`** + nút **`📋 Copy nội dung`** (không gọi Windows Share sheet). Nội dung gồm:
  - Mẫu chuẩn / mẫu có thành viên bao, dùng emoji **`🥤`**.
  - Kèm ghi chú món chính & món đặt hộ.
  - Gộp mục **`📋 Gom món gọi quán (SĐT: ...):`**.
  - **Ẩn `Người nhận tiền`** cho đến khi `collectorConfirmed === true`.
- **Popup hóa đơn trong Log tháng:** bấm `🧾` xem lại hóa đơn đúng bố cục `Hóa đơn hôm nay` (hỗ trợ parse cả log cũ), đồng bộ `paidAt`, `paidBy`, `collector`, `collectorQr`, `collectorConfirmed`.
- **Thanh nút phía trên hóa đơn (Mobile):** căn lưới 2 cột thẳng hàng với mép thẻ hóa đơn — dòng 1 (`✓ Đã nhận đủ nước`), dòng 2 (`Đổi người nhận tiền`), dòng 3 (`📤 Share` | `☕ Thưởng thức`).

---

## 6.1. Bonus — Góc thưởng thức đồ uống (`#enjoyOverlay`)
- **Điều kiện tự kích hoạt:** hóa đơn đã có mộc **`ĐÃ THANH TOÁN`** (`paidAt`) **và** đã chọn người nhận tiền **có mã QR đầy đủ** (`collectorConfirmed && qr`): nổ pháo giấy chúc mừng và tự mở màn hình sau **`1.6s`** (có thể bấm nút **`☕ Thưởng thức`** trên thanh hóa đơn để mở lại bất cứ lúc nào).
- **3 ly nước động:** **🥥 Nước dừa**, **🍊 Nước cam**, **🌿 Sâm dứa sữa** (tự ưu tiên theo món có trong đơn hôm đó, đổi trực tiếp bằng pill).
- **1 ô chọn `🎵 Hộp nhạc` (4 bài MP3 thật trong `audio/`, lặp tự động):**
  - `Tập trung và tĩnh lặng` *(mặc định tự phát)*
  - `Sẵn sàng và chinh phục`
  - `Vượt qua mọi thử thách`
  - `Chiến thắng`
- Có nút **`🔊 Tắt nhạc / 🔇 Bật nhạc`** và tự tạm dừng khi bấm **`← Xem lại hóa đơn`**.

---

## 7. Tự động qua ngày (`ensureDailyReset`) & cứu hộ URL
- **Hóa đơn chưa xác nhận thanh toán khi qua ngày:** tự động đánh dấu `paidAt: "Tự động"`, `paidBy: "Hệ thống (qua ngày)"`, `autoPaid: true`; nếu chưa xác nhận người nhận (`!collectorConfirmed`) thì để trống người nhận tiền.
- **Giá hẹn sẵn (`S.pendingPrices`):** khi sửa giá/ship lúc đã chốt quán, giá mới sẽ tự áp dụng vào đầu ngày hôm sau và hiện badge **`✨ Giá mới đã cập nhật hôm nay`** trong đúng 1 ngày (Trang 1 & Trang 2).
- **Link cứu hộ URL (thực thi trực tiếp trên Firebase, giữ nguyên log tháng):**
  - `?reset=cactinhyeua`: reset toàn bộ trạng thái trong ngày & đưa về mặc định.
  - `?unlock=cactinhyeua`: gỡ `configLock` bị kẹt trên mọi thiết bị.
