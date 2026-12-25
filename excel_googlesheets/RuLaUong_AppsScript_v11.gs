/**
 * RỦ LÀ UỐNG – Google Apps Script (Google Sheets) – PHIÊN BẢN v11
 * Chức năng:
 *  - Nút "Chốt đặt nước" (điền "Tôi không muốn uống" cho ô trống, ghi giờ chốt)
 *  - Tự điền Số lượng = 1 khi chọn món hợp lệ
 *  - Tự thêm/ẩn dòng thành viên ở sheet "Đặt nước" khi sửa danh sách ở "Danh mục"
 *  - Sang tuần mới (Thứ 2, giờ VN): xóa sạch dữ liệu đặt nước tuần cũ (cả 5 ngày) ĐÚNG 1 LẦN, sau đó đặt nước bình thường,
 *    không có gì tự xóa thêm nữa trong tuần.
 *  - Đặt múi giờ file = Việt Nam (UTC+7)
 * Cài đặt: Tiện ích > Apps Script > dán toàn bộ file này > Lưu > tải lại Google Sheet.
 * Sau đó chọn menu "🧋 Rủ là uống > ⏰ Cài đặt tự động" (làm 1 lần, cấp quyền).
 * Giữ nguyên tên sheet "Đặt nước", "Danh mục", "_ds" và bố cục các ô.
 */
var SHEET_MAIN = 'Đặt nước';
var SHEET_DM = 'Danh mục';
var SHEET_DS = '_ds';
var TZ = 'Asia/Ho_Chi_Minh';
var M0 = 13, NM = 30;          // dòng đầu và số dòng thành viên (Đặt nước)
var ROW_P1 = 7, ROW_P2 = 8;    // Người lấy nước 1, 2
var ROW_CHOT = 11;             // Giờ chốt
var NN_COL0 = 34;              // cột ẩn nn1 (AH): số lần Nhớ nha từng ngày
var NOTE_COL = 27;             // cột Ghi chú (AA)

/**
 * HÀM TÙY CHỈNH: giờ Việt Nam (UTC+7) hiện tại dưới dạng số ngày của Google Sheets.
 * Dùng trong sheet ẩn _ds (ô B1): =IFERROR(VNNOW(NOW()),NOW())
 * Nhờ đó file luôn tính theo giờ Việt Nam, không phụ thuộc múi giờ cài đặt của file.
 * (Tham số NOW() chỉ để Google Sheets tính lại hàm này theo thời gian.)
 */
function VNNOW(lamMoi) {
  var s = Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'yyyy-MM-dd HH:mm:ss');
  var p = s.split(/[- :]/).map(Number);
  var ms = Date.UTC(p[0], p[1] - 1, p[2], p[3], p[4], p[5]);
  return ms / 86400000 + 25569;      // 25569 = số ngày từ 30/12/1899 đến 01/01/1970
}

function c0_(d) { return 2 + 4 * d; }   // cột "Món nước" của ngày d (0..4)

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('🧋 Rủ là uống')
    .addItem('🥤 Chốt đặt nước', 'chotDatNuoc')
    .addItem('🔄 Cập nhật dòng thành viên', 'capNhatDongThanhVien')
    .addItem('⏰ Cài đặt tự động', 'caiDatTuDong')
    .addItem('🩺 Kiểm tra hệ thống', 'chanDoan')
    .addToUi();
  try { kiemTraTuan(); } catch (e) {}              // sang tuần mới -> xóa sạch dữ liệu
  try { capNhatDongThanhVien(); } catch (e) {}     // ẩn/hiện dòng thành viên
}

/** Tự động khi người dùng sửa ô */
function onEdit(e) {
  try {
    var sh = e.range.getSheet();
    var name = sh.getName();
    if (name === SHEET_DM) {
      // sửa cột Thành viên (B) -> ẩn/hiện dòng tương ứng ở sheet Đặt nước
      if (e.range.getColumn() <= 2 && e.range.getLastColumn() >= 2) capNhatDongThanhVien();
    } else if (name === SHEET_MAIN) {
      tuDienSoLuong_(e, sh);          // chỉ tự điền số lượng, KHÔNG xóa dữ liệu
    }
  } catch (err) {}
}

/** Chọn món hợp lệ -> SL = 1 ; "Tôi không muốn uống" hoặc xóa món -> SL để trống */
function tuDienSoLuong_(e, sh) {
  var noText = String(SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_DM).getRange('F5').getValue());
  var r1 = e.range.getRow(), r2 = e.range.getLastRow();
  var cA = e.range.getColumn(), cB = e.range.getLastColumn();
  for (var d = 0; d < 5; d++) {
    var c = c0_(d);
    if (c < cA || c > cB) continue;                       // cột Món nước của ngày d không nằm trong vùng sửa
    for (var r = Math.max(r1, M0); r <= Math.min(r2, M0 + NM - 1); r++) {
      var v = String(sh.getRange(r, c).getValue());
      var sl = sh.getRange(r, c + 1);
      if (v === '' || v === noText) sl.clearContent();
      else if (String(sl.getValue()) === '') sl.setValue(1);
    }
  }
}

/** Ẩn/hiện dòng thành viên ở sheet Đặt nước theo ô tên ở Danh mục (ô có dữ liệu = có thành viên) */
function capNhatDongThanhVien() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var ws = ss.getSheetByName(SHEET_MAIN);
  var names = ss.getSheetByName(SHEET_DM).getRange(5, 2, NM, 1).getValues();
  for (var i = 0; i < NM; i++) {
    var has = String(names[i][0]).trim() !== '';
    if (has) ws.showRows(M0 + i); else ws.hideRows(M0 + i);
  }
}

/** Đặt múi giờ file = Việt Nam để NOW() trong công thức là giờ UTC+7 */
function datMuiGio_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  if (ss.getSpreadsheetTimeZone() !== TZ) ss.setSpreadsheetTimeZone(TZ);
}

/** Thông tin ngày giờ theo giờ Việt Nam */
function vnInfo_() {
  var now = new Date();
  var u = Number(Utilities.formatDate(now, TZ, 'u'));                 // 1 = Thứ 2 ... 7 = Chủ nhật
  var p = Utilities.formatDate(now, TZ, 'yyyy-MM-dd').split('-');
  var t = Date.UTC(Number(p[0]), Number(p[1]) - 1, Number(p[2])) - (u - 1) * 86400000;
  return {
    u: u,
    monday: Utilities.formatDate(new Date(t), 'UTC', 'yyyy-MM-dd'),
    hhmm: Utilities.formatDate(now, TZ, 'HH:mm dd/MM')
  };
}

/** NÚT "CHỐT ĐẶT NƯỚC" */
function chotDatNuoc() {
  var ui = SpreadsheetApp.getUi();
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var ws = ss.getSheetByName(SHEET_MAIN);
  var dm = ss.getSheetByName(SHEET_DM);
  var v = vnInfo_();

  if (v.u > 5) {
    ui.alert('Hôm nay không phải ngày đặt nước (Thứ 2 – Thứ 6).');
    return;
  }
  var d = v.u - 1;
  var c0 = c0_(d);
  if (String(ws.getRange(ROW_CHOT, c0).getValue()) !== '') {
    ui.alert('Hôm nay đã chốt đặt nước rồi.');
    return;
  }
  if (String(ws.getRange(ROW_P1, c0).getValue()) === '') {
    ui.alert('Chưa chọn "Người lấy nước 1" (bắt buộc). Hãy chọn trước khi chốt.');
    return;
  }

  var thr = Number(dm.getRange('J6').getValue());
  var noText = String(dm.getRange('F5').getValue());          // lựa chọn "không uống" = dòng 1 của Danh mục
  var names = ws.getRange(M0, 1, NM, 1).getValues();
  var mon = ws.getRange(M0, c0, NM, 1).getValues();
  var prior = d > 0 ? ws.getRange(M0, NN_COL0, NM, d).getValues() : null;   // nhớ nha các ngày trước

  for (var i = 0; i < NM; i++) {
    if (String(names[i][0]) === '' || String(mon[i][0]) !== '') continue;
    var sum = 0;
    if (prior) for (var k = 0; k < d; k++) sum += Number(prior[i][k]) || 0;
    if (sum >= thr) continue;                                 // đã GAME OVER thì không điền
    mon[i][0] = noText;                                       // ô trống -> "Tôi không muốn uống" (+1 Nhớ nha)
  }
  ws.getRange(M0, c0, NM, 1).setValues(mon);
  ws.getRange(ROW_CHOT, c0).setValue(v.hhmm);                 // lưu ngày giờ chốt
  SpreadsheetApp.flush();
  ui.alert('Chúc mọi người ngon miệng!');
}

/** Xóa sạch dữ liệu đặt nước của CẢ 5 ngày (kể cả ngày đã qua / chưa đến), không đụng Danh mục */
function xoaDuLieu_() {
  var ws = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_MAIN);
  for (var d = 0; d < 5; d++) {
    var c = c0_(d);
    ws.getRange(M0, c, NM, 2).clearContent();                  // Món nước + Số lượng
    ws.getRange(ROW_P1, c, 2, 4).clearContent();               // Người lấy nước 1, 2
    ws.getRange(ROW_P1, c).setFormula("='" + SHEET_DS + "'!$B$5");   // khôi phục người lấy nước 1 mặc định
    ws.getRange(ROW_CHOT, c, 1, 4).clearContent();             // Giờ chốt
  }
  ws.getRange(M0, NOTE_COL, NM, 1).clearContent();             // Ghi chú
}

/**
 * CẬP NHẬT 1 LẦN cho file Google Sheet đang dùng: phí ship tính theo SỐ LY (ví dụ 1.000đ/ly, đặt 3 ly = 3.000đ).
 * Cách chạy: trong Apps Script chọn hàm capNhatPhiShipTheoLy ở thanh trên rồi bấm "Chạy".
 * Hàm sẽ viết lại công thức cột "Phí ship" (sheet Đặt nước) và cột ship/tiền nước (sheet Thanh toán),
 * đồng thời đổi nhãn ô cấu hình. Giá trị phí ship ở Danh mục!J5 được giữ nguyên (bạn tự nhập số tiền mỗi ly).
 */
function capNhatPhiShipTheoLy() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var ws = ss.getSheetByName(SHEET_MAIN);
  var tt = ss.getSheetByName('Thanh toán');
  var dm = ss.getSheetByName(SHEET_DM);
  var LY0 = 29;                                      // cột ẩn ly1 (AC)
  for (var d = 0; d < 5; d++) {
    var shipCol = c0_(d) + 2;
    var lyL = colLetter_(LY0 + d);
    for (var m = 0; m < NM; m++) {
      var r = M0 + m;
      var prior = d === 0 ? '0' : 'SUM($' + colLetter_(NN_COL0) + r + ':$' + colLetter_(NN_COL0 + d - 1) + r + ')';
      var f = '=IF($A' + r + '="","",IF(' + prior + ">='" + SHEET_DM + "'!$J$6,\"\",IF(" + lyL + r + '>0,' + lyL + r + "*'" + SHEET_DM + "'!$J$5,0)))";
      ws.getRange(r, shipCol).setFormula(f);
    }
    var L = colLetter_(shipCol);
    var tship = "SUM('" + SHEET_MAIN + "'!" + L + '$' + M0 + ':' + L + '$' + (M0 + NM - 1) + ')';
    var tr = 5 + d;
    tt.getRange(tr, 7).setFormula('=J' + tr + '-' + tship);
    tt.getRange(tr, 8).setFormula('=IF(D' + tr + '="","",' + tship + '/((D' + tr + '<>"")+(E' + tr + '<>"")))');
    tt.getRange(tr, 9).setFormula('=IF(E' + tr + '="","",' + tship + '/((D' + tr + '<>"")+(E' + tr + '<>"")))');
  }
  dm.getRange('I5').setValue('Phí ship / mỗi ly (đ)');
  tt.getRange('A2').setValue('QR tự hiện theo Người lấy nước 1 của từng ngày. Phí ship tổng (số ly × phí/ly) chia đều cho số người đi lấy nước.');
  SpreadsheetApp.flush();
  SpreadsheetApp.getUi().alert('Đã cập nhật: phí ship tính theo số ly. Hãy kiểm tra ô Danh mục!J5 là số tiền ship MỖI LY (ví dụ 1000).');
}

function colLetter_(n) {
  var s = '';
  while (n > 0) { var m = (n - 1) % 26; s = String.fromCharCode(65 + m) + s; n = Math.floor((n - m) / 26); }
  return s;
}

/** Nếu sang tuần mới thì xóa dữ liệu. Chạy mỗi giờ (trigger) và khi mở file. */
function kiemTraTuan() {
  var lock = LockService.getScriptLock();
  var got = false;
  try { got = lock.tryLock(10000); } catch (e) {}
  try {
    var cur = vnInfo_().monday;              // Thứ 2 của tuần hiện tại (giờ Việt Nam), dạng yyyy-MM-dd
    var stamp = layTuanDuLieu_();            // tuần của dữ liệu đang lưu
    if (stamp === cur) return false;         // cùng tuần -> KHÔNG làm gì cả
    luuTuanDuLieu_(cur);                     // ghi nhận tuần mới TRƯỚC khi xóa -> chắc chắn chỉ xóa 1 lần
    if (stamp !== '' && stamp < cur) {       // chỉ xóa khi dữ liệu thật sự thuộc tuần CŨ HƠN
      xoaDuLieu_();
      return true;
    }
    return false;                            // lần đầu dùng / mốc ở tương lai: chỉ ghi nhận, không xóa
  } finally {
    if (got) { try { lock.releaseLock(); } catch (e) {} }
  }
}

var DK_NGAY_ = /^\d{4}-\d{2}-\d{2}$/;
var PROP_TUAN_ = 'TUAN_DU_LIEU';

/** Tuần của dữ liệu: ưu tiên ô _ds!B4, nếu ô này bị đổi định dạng thì lấy bản lưu trong thuộc tính tài liệu */
function layTuanDuLieu_() {
  try {
    var v = String(SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_DS).getRange('B4').getDisplayValue()).trim();
    if (DK_NGAY_.test(v)) return v;
  } catch (e) {}
  try {
    var p = String(PropertiesService.getDocumentProperties().getProperty(PROP_TUAN_) || '');
    if (DK_NGAY_.test(p)) return p;
  } catch (e) {}
  return '';
}

function luuTuanDuLieu_(cur) {
  try { PropertiesService.getDocumentProperties().setProperty(PROP_TUAN_, cur); } catch (e) {}
  try {
    var c = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_DS).getRange('B4');
    c.setNumberFormat('@');
    c.setValue(cur);
  } catch (e) {}
}

/** Chạy khi cần kiểm tra: hiển thị tình trạng hệ thống (không xóa, không sửa gì) */
function chanDoan() {
  var ui = SpreadsheetApp.getUi();
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var v = vnInfo_();
  var stamp = layTuanDuLieu_();
  var soTrigger = ScriptApp.getProjectTriggers().filter(function (t) { return t.getHandlerFunction() === 'kiemTraTuan'; }).length;
  var thu = v.u <= 5 ? 'Thứ ' + (v.u + 1) : (v.u === 6 ? 'Thứ Bảy' : 'Chủ Nhật');
  var kq;
  if (stamp === v.monday) kq = 'Dữ liệu đúng của TUẦN NÀY → sẽ KHÔNG tự xóa nữa, đặt nước bình thường.';
  else if (stamp && stamp < v.monday) kq = 'Dữ liệu là của TUẦN CŨ → lần kiểm tra tới sẽ xóa sạch 1 lần.';
  else kq = 'Chưa ghi nhận tuần (hoặc mốc ở tương lai) → lần kiểm tra tới chỉ ghi nhận, KHÔNG xóa.';
  ui.alert('🩺 KIỂM TRA HỆ THỐNG',
    'Giờ Việt Nam: ' + Utilities.formatDate(new Date(), TZ, 'HH:mm dd/MM/yyyy') + ' (' + thu + ')\n' +
    'Thứ 2 của tuần này: ' + v.monday + '\n' +
    'Tuần của dữ liệu đang lưu: ' + (stamp || '(trống)') + '\n' +
    kq + '\n' +
    'Bộ hẹn giờ tự động: ' + soTrigger + (soTrigger === 1 ? ' (đúng)' : ' (cần đúng 1 → bấm ⏰ Cài đặt tự động)') + '\n' +
    'Múi giờ file: ' + ss.getSpreadsheetTimeZone() + ' (không ảnh hưởng, file tự tính theo giờ VN)',
    ui.ButtonSet.OK);
}

/** (Chạy tay trong trình soạn script khi cần) Đặt mốc = tuần hiện tại, KHÔNG xóa dữ liệu */
function datLaiMocTuanHienTai() {
  luuTuanDuLieu_(vnInfo_().monday);
  SpreadsheetApp.getUi().alert('Đã đặt mốc = tuần hiện tại. Dữ liệu hiện có được giữ nguyên.');
}

/** Cài đặt tự động (làm 1 lần): múi giờ Việt Nam + kiểm tra sang tuần mới mỗi giờ */
function caiDatTuDong() {
  var ts = ScriptApp.getProjectTriggers();
  for (var i = 0; i < ts.length; i++) {
    if (ts[i].getHandlerFunction() === 'kiemTraTuan') ScriptApp.deleteTrigger(ts[i]);
  }
  ScriptApp.newTrigger('kiemTraTuan').timeBased().everyHours(1).create();
  var ghiChu = '';
  try { datMuiGio_(); } catch (e) { ghiChu = '\n(Chưa đặt được múi giờ file, không sao vì file đã tự tính theo giờ Việt Nam.)'; }
  var daXoa = false;
  try { daXoa = kiemTraTuan(); } catch (e) { ghiChu += '\nLỗi kiểm tra tuần: ' + e; }
  try { capNhatDongThanhVien(); } catch (e) {}
  SpreadsheetApp.getUi().alert('Đã cài đặt tự động: mỗi giờ hệ thống kiểm tra, sang tuần mới sẽ xóa sạch dữ liệu đặt nước.' +
    (daXoa ? '\nĐã xóa dữ liệu tuần cũ.' : '') + ghiChu);
}
