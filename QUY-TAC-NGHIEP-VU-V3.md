# Quy tắc nghiệp vụ — Rủ là uống (`scroll-craft v3`)

> Áp dụng cho file: [html/Ru_la_uong_daily_scrollcraft_v3.html](html/Ru_la_uong_daily_scrollcraft_v3.html)  
> Trạng thái: **Chốt xong Giai đoạn 1 (Local-first, 1 file HTML duy nhất)**  
> Cập nhật lần cuối: `2026-12-25` · Múi giờ cố định: **Việt Nam (`UTC+7`)**  
> Thương hiệu: **Rủ là uống** — *“Rủ 1 lần, uống 1 đời”*

---

## 1. Tổng quan kỹ thuật
- Một file `.html` duy nhất (HTML + CSS + JS thuần, không thư viện, không server).
- Lưu trữ bằng `localStorage`:
  - Trạng thái ứng dụng: `rlu_daily_scrollcraft_v5`
  - Khóa cấu hình theo phiên: `rlu_config_lock_v1` (hết hạn tự động sau 30 phút không thao tác)
- Có **dự phòng bộ nhớ tạm (`mem`)** nếu `localStorage` bị chặn.
- Có **Xuất / Nhập JSON** để sao lưu và chuyển máy.
- Hỗ trợ `prefers-reduced-motion` và co giãn chữ tiêu đề tự động (`fitGreetingTitle()`) để vừa khít màn hình laptop / Full HD.

---

## 2. Luồng nghiệp vụ 3 bước (khóa cuộn theo từng bước)

### Trang 1 · Mặt tiền cửa quán (`Chọn quán`)
- Hiển thị logo nhóm **Rủ là uống · Rủ 1 lần, uống 1 đời**, biển **Cửa quán đang mở**, và **1 câu chào ngẫu nhiên theo buổi** (giờ VN):
  - Trước `12:00`: 5 câu buổi sáng
  - `12:00` – `16:59`: 5 câu buổi chiều
  - Từ `17:00`: 5 câu buổi tối
- Không có nút đổi câu chào thủ công.
- Khi **chưa chốt quán**: **khóa cuộn xuống dưới**, chỉ hiển thị **2 thẻ quán ngang** mỗi lượt (nếu >2 quán có nút mũi tên `‹` / `›` để chuyển ngang).
- **Ghim quán mặc định (`S.defaultShopId`):** quán mặc định (mặc định là `Quán nước vỉa hè`) luôn cố định ở **vị trí 1 (bên trái)** kèm nhãn **`★ Mặc định`**.
- Mỗi quán hỗ trợ 4 thông tin cơ bản: **Tên quán**, **Thông tin quán** (địa chỉ/giờ mở cửa), **Số điện thoại liên hệ**, **Link Google Maps**.
- Khi bấm **`Chốt "<Tên quán>" & mở cửa →`**:
  - Hỏi **`Ai đang thực hiện?`** để lưu bằng chứng **thành viên chốt quán (`S.shopLockedBy`, `S.shopLockedAt`)**.
  - **Không tự auto-scroll** — chỉ mở khóa cuộn để bạn tự kéo xuống trải nghiệm **2 cánh cửa kính 3D mở ra theo nhịp cuộn**.
  - Ẩn toàn bộ phần chọn quán (huy hiệu *“Chạm chọn quán bạn thích ↓”*, lưới thẻ quán, hàng nút *“Mời vào quán / Đổi quán khác”*).
  - Tiêu đề chuyển sang **`[Tên quán] [Lời chào ngẫu nhiên]`** (5 câu).
  - Hiện biểu tượng chuột cuộn **“Mời vào quán! Cuộn xuống để mở cửa ↓”** và badge bằng chứng **`📌 Đã chốt quán bởi <Tên> (HH:mm)`** (cũng hiển thị ở Trang 2 và dòng *Quán đã chọn* trên hóa đơn Trang 3).
- Khi ở Trang 2 và **cuộn ngược lên** qua buồng cửa 3D: hiển thị ngẫu nhiên **1 trong 5 câu tạm biệt**.

### Trang 2 · Không gian quán nước (`Đặt nước`)
- Ẩn nhãn `BÊN TRONG QUÁN · ĐẶT NƯỚC` khi đang mở đặt món (chỉ hiện badge *“Đã chốt đơn nước”* khi đã chốt).
- Tiêu đề hiển thị ngẫu nhiên **1 trong 30 câu hay về ẩm thực nước uống & lợi ích**.
- Dòng phụ hiển thị ngẫu nhiên **1 trong 5 lời hướng dẫn thân mật**.
- Đánh số thứ tự thành viên: `1. Minh`, `2. Hùng`, `3. Daiyan`…
- Mỗi quán có **menu, đơn giá và phí ship/ly riêng**; danh sách thành viên và **link QR dùng chung** cho mọi quán.
- **Đặt nước hộ (`+ Đặt hộ`):**
  - Thêm dòng con **`↳ Đặt hộ [cho ai?]`** ngay dưới thành viên đặt.
  - Tiền nước, ship và thành tiền được **tự động cộng dồn** vào dòng chính của thành viên đặt (kèm ghi chú `(gồm X ly hộ)`).
- Khi **chưa chốt đơn**: **Quầy thanh toán vẫn ẩn & khóa**.
- Bấm **`Chốt đơn & tới quầy thanh toán →`**:
  - Hỏi **`Ai đang thực hiện?`** để ghi nhận vào log tháng và hóa đơn.
  - Lưu giờ chốt (`sh.chotAt`) và **tên người chốt (`sh.chotBy`)**.
  - Bắn confetti nhẹ và chạy hiệu ứng chuyển màn sang Trang 3.

### Trang 3 · Quầy thanh toán & QR
- Căn giữa 1 thẻ **`Hóa đơn hôm nay`** duy nhất (ẩn khung QR riêng bên cạnh).
- Hóa đơn hiển thị:
  - Quán đã chọn (kèm tên & giờ người chốt quán)
  - **Giờ chốt đơn kèm tên thành viên chốt** (`09:20 · Huy`)
  - **Nhận đủ nước** (`09:24 · Hùng`, hiện sau khi xác nhận)
  - Số người đặt, Tổng số ly, Tiền nước, Tổng phí ship, Tổng cần thu
- **Luồng xác nhận 2 bước:**
  1. Bấm **`✓ Xác nhận đã nhận đủ nước`** → chọn người xác nhận → đóng dấu mộc đỏ **`ĐÃ THANH TOÁN`** (chỉ hiện chữ, không lặp giờ/tên trong mộc). Khi **chưa hiện khung QR**, mộc đặt ở hàng tiêu đề **`.receipt-head`**; khi **đã hiện khung QR**, mộc đặt gọn ở **góc dưới phải bên trong khung QR** để không che chữ hay số tiền.
  2. Hiện nút **`💳 Chọn thành viên nhận tiền`** → chọn người nhận → hiển thị **mã QR & tên người nhận** ngay bên trong `Hóa đơn hôm nay` (ẩn ô nhập link QR; tự chuyển link Google Drive + fallback thumbnail).
- **Tách tiền trên hóa đơn khi có kèo bao:** hiển thị thêm **Tổng tiền thành viên bao (`<Tên>`)**, **Thu riêng (đặt nước hộ)** (kèm chi tiết từng người nợ đặt hộ), và **Thành tiền cuối cùng**.
- Có nút **`Mở lại đơn`** (ở Trang 2) nếu cần sửa món.

---

## 3. Các quy tắc đặc biệt

### 3.1 Nhắc nhở nhẹ khi kéo lên menu chọn quán
- Khi **đã chốt đơn** mà người dùng cuộn ngược từ phía dưới lên **Trang 1** (hoặc bấm link **`Chọn quán`** trên header), bật hộp nhắc nhở nhẹ nhàng với 3 lựa chọn:
  1. **Tới quầy thanh toán**
  2. **Hủy đơn đặt** (ghi log `CANCEL_ORDER`, xóa đơn hôm nay, mở lại menu chọn quán)
  3. **Ở lại xem cửa quán**
- Dùng cờ `hasVisitedBelow` để popup không bị trượt qua khi cuộn quán tính và không lặp vô hạn khi đứng ở Trang 1.

### 3.2 Kèo xung phong mời cả nhà (“Hôm nay tôi bao!”)
- Ở Trang 2 có nút **`🎉 Hôm nay tôi bao!`** → chọn tên thành viên xung phong.
- **Quy về thành tiền:** khi có người xung phong trong ngày, cột **Tiền nước** và **Ship** vẫn hiển thị giá trị thật của từng ly, nhưng cột **Thành tiền** sẽ:
  - **Các thành viên khác:** được miễn phần **ly của thành viên** (`0 đ`, ghi chú `(được <Tên> bao)`). **Riêng ở bản `v3`**, các dòng **`↳ Đặt hộ`** vẫn **giữ nguyên và tính tiền** cho chính thành viên đặt hộ (`(chỉ tính X ly hộ)`).
  - **Thành viên xung phong:** gắn nhãn **`Bao cả nhà`**, trả toàn bộ **ly của các thành viên** (cộng phần ly đặt hộ của chính mình nếu có), không gánh tiền ly đặt hộ của thành viên khác.
- Khi **Chốt đơn**:
  - Ghi nhận cờ kèo bao hoàn tất (`completed: true`, `completedDate: YYYY-MM-DD`, `expiresAt: +3 ngày`).
  - Tự gán người bao làm người nhận/chi trả.
  - Tạo **lời chúc ngẫu nhiên riêng từ tất cả các thành viên còn lại**.
- **Vị trí hiển thị lời chúc:**
  - **Không hiện** ở màn hình Quầy thanh toán.
  - Hiện thành **nút/icon vàng trên Trang 1** (`🎉 Lời chúc cho <Tên> · Ghim còn ... (bấm xem)`) → bấm để mở popup danh sách lời chúc.
- **Điều kiện duy trì:**
  - Nếu từ thời điểm chốt đơn trong ngày trở đi **không ai hủy đơn hoặc reset**, lời chúc được ghim tối đa **3 ngày**.
  - Nếu trong ngày chốt đơn có người hủy đơn / mở lại đơn / đặt lại hôm nay / đặt lại mặc định → cờ `S.sponsor` của ngày đó bị hủy.
  - Nếu **ngày hôm sau** có người mới xung phong và chốt đơn → tự ghi đè và tính lại rule cho người mới.

### 3.3 Cấu hình khóa mật khẩu & chống mở song song
- Khu vực **Cấu hình** bị **ẩn hoàn toàn** khi chưa mở khóa (không thể cuộn xuống).
- Mở khóa bằng mật khẩu kèm chọn **thành viên đang mở cấu hình** (ở bản `v3`):
  - **Quản trị (`Quản trị`):** dùng mật khẩu **`cactinhyeua`** (dùng chung cho URL `?reset=cactinhyeua` và `?unlock=cactinhyeua`).
  - **Các thành viên khác:** dùng chung mật khẩu **`cactinhyeuoi`**.
- **Khóa đơn người dùng (single-editor lock):**
  - Header và khu vực Cấu hình hiển thị rõ **`🔓 <Tên> đang mở cấu hình`**.
  - Các tab/phiên khác nhìn thấy **`🔒 <Tên> đang mở cấu hình`**; nếu bấm vào sẽ bị chặn và hiện thông báo yêu cầu đợi.
  - Tự đồng bộ qua sự kiện `storage`, tự nhả khóa khi bấm **Khóa lại**, đóng tab (`beforeunload`), hoặc sau 30 phút.
- **Quản lý quán & menu dạng master–detail:**
  - Cột trái hiển thị form thêm quán và danh sách quán gọn (quán mặc định ghim trên cùng kèm nhãn **`★ Mặc định`**). Bấm vào quán để mở form chỉnh sửa (`✎ Đang cập nhật: <Tên quán>`, đặt/bỏ mặc định, xóa quán, `← Danh sách quán`).
  - Cột phải (**Menu & giá**) mặc định để trống cho tới khi chọn một quán bên trái, sau đó hiển thị tiêu đề kèm tổng số món (`Menu & giá: <Tên quán> (<N> món)`).
- **Dữ liệu mặc định tích hợp sẵn:** 11 thành viên (có sẵn link QR Drive cho Hùng, Đức, Huy, Tiến), 25 món của `Quán nước vỉa hè` và thông tin quán mặc định (`Gần 63A Võ Văn Kiệt, TpHCM - Giờ mở cửa: 8h-17h`, `090966xxxx`, link Google Maps).
- **Quyền reset bất cứ lúc nào:** sau khi mở khóa cấu hình, admin có quyền dùng **`Đặt lại hôm nay`** hoặc **`Đặt lại mặc định`** bất cứ lúc nào (kể cả khi đang có lời chúc người bao).

### 3.4 Log hoạt động tháng (trong Cấu hình)
- Ghi nhận 3 loại sự kiện: **`Chốt đơn`** (`LOCK_ORDER`), **`Hủy đơn`** (`CANCEL_ORDER`), **`Reset mặc định`** (`RESET_DEFAULT`).
- Không hiển thị badge chu kỳ ở góc phải.
- Gom nhóm thành **2 cột riêng**:
  - Cột trái: thẻ **`Chốt đặt nước cuối cùng (hôm nay)`** + danh sách lịch sử chốt đơn.
  - Cột phải: thẻ **`Reset / hủy đơn cuối cùng (hôm nay)`** + danh sách lịch sử reset/hủy đơn.
- Thẻ trên cùng chỉ hiện **`Tên (HH:mm)`** (không lặp lại chữ `Hôm nay`).
- **Chống trùng lặp:** bản ghi mới nhất đang hiện ở thẻ trên cùng sẽ **không lặp lại** trong danh sách bên dưới.
- Danh sách hiển thị gọn **5 dòng** có thanh cuộn (`max-height: 208px`), **không phân trang**.
- Định dạng thời gian tương đối:
  - Hôm nay → `HH:mm Hôm nay`
  - Hôm qua → `HH:mm Hôm qua`
  - Ngày khác → `HH:mm dd/MM/yyyy`
- **Tự động xóa vào ngày 2 hàng tháng** theo giờ Việt Nam (`UTC+7`).
- **Xem lại hóa đơn (`🧾`):**
  - Cả thẻ **Chốt đặt nước cuối cùng (hôm nay)** lẫn từng dòng **Chốt đơn** trong danh sách đều có icon **`🧾`**.
  - Bấm vào mở **chung 1 mẫu popup `Hóa đơn hôm nay`** giống hệt Trang 3 (`Quán đã chọn`, `Giờ chốt đơn`, `Nhận đủ nước` nếu có, `Số người đặt`, `Tổng số ly`, `Tiền nước`, `Tổng phí ship`, tách tiền **Tôi bao** nếu có, `Tổng cần thu / Thành tiền cuối cùng`).
  - Khi chốt đơn, hệ thống lưu kèm `snapshot` (gồm cả `collector` và `collectorQr`). Khi xác nhận **đã nhận đủ nước** hoặc **chọn thành viên nhận tiền**, `snapshot` tương ứng được đồng bộ thêm `paidAt`/`paidBy`/`collector`/`collectorQr`/`collectorConfirmed`.
  - Nếu bản ghi có người nhận tiền (`collector`), popup hiển thị thêm khung **Người nhận tiền + mã QR** và mộc **`ĐÃ THANH TOÁN`** (không che nội dung). Các log cũ chưa có `snapshot` vẫn mở chung mẫu trên (tự tách tên quán, số ly, tổng tiền từ chuỗi tóm tắt).

### 3.5 Tự reset qua ngày mới & hẹn áp dụng đơn giá
- So sánh `S.orderDate` với ngày hiện tại giờ VN (`YYYY-MM-DD`) khi mở trang và mỗi 30 giây.
- **Khóa đổi giá khi đã chốt quán (bản `v3`):** nếu session đang ghi nhận đã chốt quán, khi bấm **`💾 Lưu cấu hình`** có thay đổi giá món hoặc phí ship, hệ thống **không sửa giá hôm nay** mà lưu vào `S.pendingPrices` và báo rõ: *“`<Tên người chốt quán>` đã chốt quán. Đơn giá mới sẽ áp dụng vào đầu ngày mai!”*. (Link QR vẫn được lưu ngay.)
- Sang ngày mới: tự xóa đơn (`orders`, `chotAt`, `chotBy`, `paidAt`, `paidBy`), mở lại bước **Chọn quán** (`shopLocked = false`), và **tự động áp dụng `S.pendingPrices`**.
- **Giữ nguyên:** quán, menu, thành viên, link QR, log tháng, và lời chúc người bao còn hạn 3 ngày.

---

## 4. Phân biệt 3 nút xóa / reset & Cơ chế khôi phục URL

| Nút / Lệnh | Vị trí | Đơn hôm nay | Quán / Menu / Giá / QR | Lời chúc cùng ngày | Log tháng |
|---|---|---|---|---|---|
| **Xóa đơn quán này** | Trang 2 | Xóa | Giữ nguyên | Xóa nếu chưa chốt | Giữ nguyên |
| **Đặt lại hôm nay** | Cấu hình | Xóa + về Trang 1 | **Giữ nguyên** | Xóa nếu cùng ngày | Giữ nguyên |
| **Đặt lại mặc định** | Cấu hình | Xóa + về Trang 1 | **Reset về gốc** | Xóa | **Giữ nguyên + ghi log** |
| **`?reset=cactinhyeua`** | Thanh địa chỉ URL | Xóa + về Trang 1 | **Reset về gốc** + gỡ khóa cấu hình | Xóa | **Giữ nguyên + ghi log `Admin (URL)`** |
| **`?unlock=cactinhyeua`** | Thanh địa chỉ URL | Giữ nguyên | Giữ nguyên (**chỉ gỡ khóa cấu hình bị kẹt**) | Giữ nguyên | Giữ nguyên |

*(Hỗ trợ cả dạng `?reset=...` và `#reset=...` để chạy ổn định khi mở file trực tiếp `file://`. Sau khi thực thi, tham số tự động bị xóa khỏi thanh địa chỉ bằng `history.replaceState` để F5 không bị reset lặp lại.)*

---

## 5. Lưu ý & Lộ trình Giai đoạn 2 (Host + Realtime)
- **Giai đoạn 1 (đã chốt):** Bản `v3` chạy ổn định trên 1 file `.html` duy nhất bằng `localStorage`, đầy đủ luồng nghiệp vụ, giao diện, QR, log tháng và hóa đơn snapshot. Mỗi máy/trình duyệt vẫn giữ 1 bộ dữ liệu riêng.
- **Giai đoạn 2 (triển khai host + realtime cho cả nhóm):** Gắn lớp đồng bộ đám mây (đề xuất ưu tiên: **Firebase Realtime Database + Firebase Hosting** hoặc **Supabase Realtime + Vercel/GitHub Pages**) để mọi thành viên mở cùng 1 link đặt nước đồng thời, khóa cấu hình đa máy và tự đồng bộ hóa đơn/log theo thời gian thực.
- **Bảo mật mật khẩu:** Khi đưa link HTML công khai lên host, mật khẩu kiểm tra ở phía trình duyệt chỉ phù hợp chống bấm nhầm nội bộ; muốn bảo mật thật cần chuyển sang Auth/Security Rules phía server.
