# Tiến độ: Hình mẫu nhóm D (dang-thuc mở rộng, tập nghiệm trên trục số, phân tích theo cột dọc)

- Nhánh: `claude/hinh-mau-d` (tách từ `claude/ban-do-tram`) · PR: chưa mở (chưa đẩy)
- Người đang làm: Claude · Cập nhật lần cuối: 30/11/2026
- Trạng thái: xong, chờ thầy duyệt

## Bắt đầu từ đâu
Ba hình đã chạy, có test `tests/hinh-mau-d.test.mjs`. Mở `client/tapnghiem.js`, `client/cotdoc.js`, phần `drawEquation`/`mathBox` trong `client/hinhmau.js`, và đoạn "Hình mẫu nhóm D" + `dangThucDong` trong `lib/latex.js`. Chạy `npm test`.

## Mục tiêu
1. `dang-thuc`: dấu `<`, `>`, `≤`, `≥`, `≠`, `⇔` giữa các vế; phân thức chứa ẩn `\frac{…}{…}`, `(…)/(…)` và căn `\sqrt{…}`; `muiten=khong` để các dòng chỉ đặt cạnh nhau.
2. `tap-nghiem`: tập nghiệm trên trục số; học sinh chọn đầu mút, hướng tô, kiểu đầu mút rồi Kiểm tra.
3. `cot-doc`: phân tích ra thừa số nguyên tố theo cột dọc; mỗi dòng chọn số nguyên tố rồi Kiểm tra.

## Quyết định đã chốt với thầy
- Chạm chỉ để chọn, bấm Kiểm tra mới chấm (mọi hình).
- Ít chữ: nút trên hình chỉ là kí hiệu (← → ( [ ○ ●, các số), lời nhắc để ở `\nhac`.

## Đã xong (đã commit)
- [x] `dang-thuc` mở rộng — `lib/latex.js` (`dangThucDong`, khóa `t/g/h/p`), `client/hinhmau.js` (`mathBox`, `drawEquation`, `dangThuc`)
- [x] `tap-nghiem` — `lib/latex.js` (`batPhuongTrinh`, `tapNghiemFields`), `client/tapnghiem.js`
- [x] `cot-doc` — `lib/latex.js` (`thuaSoNguyenTo`, `cotDocFields`), `client/cotdoc.js`
- [x] Đăng kí `KEO_THA` (`client/chat.js`), chèn file vào `scripts/build-app.mjs`, `build-artifact.mjs`, `build-xem-thu.mjs`
- [x] Tài liệu: `docs/ban-do-tram/cu-phap.md`, `docs/bai-chat/cu-phap.md` mục 5.2

## Việc tiếp theo
- Thầy thử trên điện thoại (390 px): trạm có `tap-nghiem`, `cot-doc`.
- Nếu SGK KNTT 9 dùng kiểu gạch bỏ phần không thuộc tập nghiệm thì bài soạn đặt `ve=gach`.

## File liên quan
- `AGENTS.md`
- `hoc-cung-cherry/lib/latex.js`
- `hoc-cung-cherry/client/hinhmau.js`, `client/tapnghiem.js`, `client/cotdoc.js`, `client/chat.js`
- `hoc-cung-cherry/tests/hinh-mau-d.test.mjs`
- `docs/ban-do-tram/cu-phap.md`, `docs/bai-chat/cu-phap.md`

## Cách kiểm tra
`npm test` (96 pass), `node scripts/build-app.mjs`, `node scripts/kiem-tram.mjs ngan-hang/tram` (0 lỗi), bài thử có cả ba hình qua `kiem-tram.mjs` và `build-artifact.mjs` không lỗi; thử chat ở 390 px: chọn sai hướng → nhắc theo `\nhac{huong}`, chọn đúng → Chuẩn; cột dọc 84 → $84 = 2^2\cdot3\cdot7$.

## Lưu ý cho người tiếp quản
- Không đụng Supabase.
- Khóa `\nhac` của hai hình mới nằm trong `p.the` (không sửa `mauNhacKeys`).
- Dòng `dang-thuc` chỉ có `=` giữ nguyên dạng tham số cũ (`dongN = [trái, phải]`, không có `qhN`), nên các bài đang dùng không đổi.
