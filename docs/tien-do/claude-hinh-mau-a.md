# Tiến độ: hình mẫu số vẽ trong app (tinh-buoc, luy-thua, số mũ cho dang-thuc)

- Nhánh: `claude/hinh-mau-a` (tách từ `claude/ban-do-tram`) · PR: chưa mở (chưa đẩy)
- Người đang làm: Claude · Cập nhật lần cuối: 30/11/2026
- Trạng thái: xong, chờ thầy duyệt

## Bắt đầu từ đâu
Ba hình đã chạy trong chat trạm. Mở `hoc-cung-cherry/lib/bieu-thuc.js` (tính biểu thức), `client/tinhbuoc.js`, `client/luythua.js`; cú pháp ở `docs/ban-do-tram/cu-phap.md`. Chạy `npm test` và `node scripts/kiem-tram.mjs <file.tex>`.

## Mục tiêu
1. `dang-thuc` vẽ được số mũ (`3x^2y`, `-x^3`, `x^{10}`), biến nghiêng, số mũ nhỏ nâng lên.
2. `tinh-buoc`: chạm phép làm trước → Kiểm tra → biểu thức thu gọn từng bước (Toán 6 Bài 7, Toán 7 Bài 4).
3. `luy-thua`: bung $a^n$ thành tích; nhân/chia hai lũy thừa cùng cơ số, chọn số mũ (Toán 6 Bài 6, Toán 7 Bài 3).

## Quyết định đã chốt với thầy
- Chạm chỉ để chọn, bấm Kiểm tra mới chấm (30/11/2026). Riêng `luy-thua thao=bung` là xem (một chạm là bung, không chấm).

## Đã xong (đã commit)
- [x] Số mũ trong `dang-thuc` — `client/hinhmau.js` (`termPieces`, `termSpans`, `termSpeak`)
- [x] Bộ tính biểu thức + thứ tự thực hiện — `lib/bieu-thuc.js`
- [x] Hình `tinh-buoc` — `client/tinhbuoc.js`; hình `luy-thua` — `client/luythua.js`
- [x] Đọc tham số, báo lỗi, `\nhac` theo hình — `lib/latex.js` (`tinhBuocFields`, `luyThuaFields`, `mauNhacKeys`)
- [x] Luồng chọn → Kiểm tra cho hình mẫu có `check` — `client/chat.js` (`KEO_THA`, `mauCheck`, `pendingCheck`)
- [x] Ghép vào app/artifact/xem thử — `scripts/build-app.mjs`, `build-artifact.mjs`, `build-xem-thu.mjs`
- [x] Test — `tests/hinh-so.test.mjs`; tài liệu — `docs/ban-do-tram/cu-phap.md`, `docs/bai-chat/cu-phap.md`

## Việc tiếp theo
- `tap-hop`, `tia-so` vẫn chấm ngay khi thả/chạm (chưa theo luồng chọn → Kiểm tra); có thể chuyển sang dùng `check` như hai hình mới.
- Thầy thử trên điện thoại thật (Safari cũ): số mũ dùng `dy`, không dùng `baseline-shift`.

## File liên quan
- `hoc-cung-cherry/lib/bieu-thuc.js`, `hoc-cung-cherry/lib/latex.js`
- `hoc-cung-cherry/client/tinhbuoc.js`, `hoc-cung-cherry/client/luythua.js`, `hoc-cung-cherry/client/hinhmau.js`, `hoc-cung-cherry/client/chat.js`, `hoc-cung-cherry/client/chat.css`
- `hoc-cung-cherry/tests/hinh-so.test.mjs`
- `docs/ban-do-tram/cu-phap.md`

## Cách kiểm tra
`npm test`; `node scripts/build-app.mjs`; một file .tex thử dùng cả ba hình qua `node scripts/kiem-tram.mjs` và `node scripts/build-artifact.mjs`; xem `xem-thu/artifact.html` ở 390 px.

## Lưu ý cho người tiếp quản
- Mã phép (`data-tok`) của `tinh-buoc` đánh theo thứ tự đọc trái sang phải của biểu thức hiện tại; trạng thái chỉ lưu danh sách mã đã làm, hình dựng lại bằng cách làm lại từ đề.
- Tên hàm trong `lib/bieu-thuc.js` bắt đầu bằng `bt`, trong `client/luythua.js` bằng `lt`, `client/tinhbuoc.js` bằng `tb` để không trùng khi ghép một trang.
