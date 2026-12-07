# Tiến độ: Lý thuyết bậc thang Toán 6 Bài 1, Bài 2: thêm cầu nối tới câu lấy sao, bảng hàng – lớp

- Nhánh: `claude/ly-thuyet-k6-cau-noi` · PR: #143
- Người đang làm: Claude · Cập nhật lần cuối: 07/12/2026
- Trạng thái: xong, chờ thầy duyệt

## Bắt đầu từ đâu
Đã sửa xong hai file `hoc-cung-cherry/ly-thuyet/k6-b1.js`, `k6-b2.js` và thêm loại màn `bang` (bảng hàng – lớp) vào `hoc-cung-cherry/client/bac-thang.js`.
Soát: `cd hoc-cung-cherry && node scripts/kiem-ly-thuyet.mjs`, rồi `node scripts/build-app.mjs`, `npm test`.

## Mục tiêu
Thầy nhờ đánh giá: em lớp 6 học lần đầu có hiểu và vận dụng được k6-b1, k6-b2 không. Kết quả: hiểu được, nhưng nhiều câu lấy sao đòi dạng chưa dạy. Thầy duyệt sửa cả 4 mục (07/12/2026):
1. Thêm màn cầu nối (bậc ② làm cùng) cho các dạng câu lấy sao chưa được dạy.
2. Đưa bảng hàng – lớp trở lại Bài 2 (em tự xếp chữ số, chạm tìm hàng).
3. B1·T3 thêm bậc ② cho ý "từ liệt kê sang tính chất"; B2·T1 làm mẫu trước, tìm thứ lạc sau.
4. Giải thích dấu "…" trong ℕ (B1·T4); lời SGK cho thẻ số La Mã (B2·T4).

## Quyết định đã chốt với thầy
- Không sửa câu lấy sao trong `.tex`; thêm cầu nối ở phần học.

## Đã xong (đã commit)
- [x] Loại màn `bang`: `client/bac-thang.js` (K.bang + CSS), soát trong `scripts/ly-thuyet.mjs`, cú pháp trong `docs/ly-thuyet-bac-thang/cu-phap.md`.
- [x] k6-b1:
  - T1: thêm "Xem mẫu: tập hợp kể bằng lời" (số chẵn nhỏ hơn 10), "Làm cùng: số lẻ nhỏ hơn 8", "Làm cùng: hai điều kiện cùng lúc" (tập Q mới). Gộp màn "Thẻ: ∈, ∉" vào màn mẫu ∈ (soTay) để trạm còn 16 màn.
  - T2: thêm "Xem mẫu: liệt kê từ lời", "Làm cùng: lớn hơn 5, nhỏ hơn 9", "Làm cùng: số có hai chữ số".
  - T3: thêm bậc ② "Làm cùng: từ liệt kê sang tính chất", "Xem mẫu: tính chất là số lẻ", "Làm cùng: số chẵn và 3 < x < 11".
  - T4: thẻ ℕ và màn mẫu ℕ giải thích dấu "…"; màn viết gọn nhắc đếm cả số 0.
- [x] k6-b2:
  - T1: màn mở đầu là bảng hàng – lớp (em xếp 2036500, tìm hàng chục nghìn, hàng triệu); màn "tìm thứ lạc" chuyển ra sau màn mẫu tách lớp; thêm "Mẫu rồi làm cùng: số lớp và số chữ số".
  - T2: thêm bảng tìm hàng trong 60 418; "Xem mẫu" và "Làm cùng: đổi nhiều đơn vị, gấp mấy lần".
  - T3: thêm "Mẫu rồi làm cùng: kí hiệu có chữ số 0, thay số" (a0b, ab0, ab + ba).
  - T4: lời SGK thẻ số La Mã lấy theo khối lythuyet của k6-b2.tex; bỏ lời "SGK" tự soạn của thẻ cách viết. Thẻ kí hiệu ab có gạch trên viết lại lời SGK bằng kí hiệu gạch trên.

## Đang làm dở
- Không.

## Việc tiếp theo
Thầy học thử hai bài bằng tài khoản giáo viên trên điện thoại (bản mới chỉ thầy thấy, `hocsinh: false`). Duyệt xong thì đổi `hocsinh: true`.

## Còn lại
- [ ] Thầy học thử, duyệt.

## File liên quan
- `AGENTS.md`
- `docs/ly-thuyet-bac-thang/cu-phap.md`
- `hoc-cung-cherry/ly-thuyet/k6-b1.js`, `hoc-cung-cherry/ly-thuyet/k6-b2.js`
- `hoc-cung-cherry/ngan-hang/tram/lop6/k6-b1.tex`, `k6-b2.tex` (câu lấy sao, chỉ đọc)
- `hoc-cung-cherry/client/bac-thang.js`, `hoc-cung-cherry/scripts/ly-thuyet.mjs`

## Cách kiểm tra
- `node scripts/kiem-ly-thuyet.mjs`: không lỗi, không cảnh báo.
- `node scripts/build-app.mjs`: đạt.
- `npm test`: 383/385 đạt. Hai test hỏng ở `tests/phong.test.mjs` (mục lục kho, nộp bài trận một mình) cũng hỏng trên `main` chưa sửa khi chạy trên máy Windows; không liên quan lý thuyết.
- Xem thử bảng hàng – lớp và các màn mới ở khung 390×844 bằng trang thử riêng (nạp `public/bac-thang.js` và `public/ly/*.json`).

## Lưu ý cho người tiếp quản
Không ghi gì lên D1. Loại `bang` đặt tên hàng theo cột: ở lớp nghìn, cột "chục" là hàng chục nghìn; `tim[].o` đếm từ 0 ở hàng đơn vị.
