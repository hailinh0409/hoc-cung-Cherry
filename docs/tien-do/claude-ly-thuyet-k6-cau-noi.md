# Tiến độ: Lý thuyết bậc thang Toán 6 Bài 1, Bài 2: thêm cầu nối tới câu lấy sao, bảng hàng – lớp

- Nhánh: `claude/ly-thuyet-k6-cau-noi` · PR: (điền sau khi mở)
- Người đang làm: Claude · Cập nhật lần cuối: 07/12/2026
- Trạng thái: đang làm

## Bắt đầu từ đâu
Sửa hai file `hoc-cung-cherry/ly-thuyet/k6-b1.js`, `k6-b2.js` và thêm loại màn mới `bang` (bảng hàng – lớp) vào `hoc-cung-cherry/client/bac-thang.js`.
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
- [ ] (chưa)

## Đang làm dở
- Bắt đầu.

## Việc tiếp theo
Thầy học thử hai bài bằng tài khoản giáo viên trên điện thoại.

## Còn lại
- [ ] Loại màn `bang` trong `client/bac-thang.js`, soát trong `scripts/ly-thuyet.mjs`, ghi vào `docs/ly-thuyet-bac-thang/cu-phap.md`
- [ ] Sửa `k6-b1.js` (mục 1, 3, 4)
- [ ] Sửa `k6-b2.js` (mục 1, 2, 3, 4)
- [ ] Chạy kiểm tra (AGENTS.md mục 3), xem thử trên máy 390×844, ghi kết quả vào PR

## File liên quan
- `AGENTS.md`
- `docs/ly-thuyet-bac-thang/cu-phap.md`
- `hoc-cung-cherry/ly-thuyet/k6-b1.js`, `hoc-cung-cherry/ly-thuyet/k6-b2.js`
- `hoc-cung-cherry/ngan-hang/tram/lop6/k6-b1.tex`, `k6-b2.tex` (câu lấy sao, chỉ đọc)
- `hoc-cung-cherry/client/bac-thang.js`, `hoc-cung-cherry/scripts/ly-thuyet.mjs`

## Cách kiểm tra
`node scripts/kiem-ly-thuyet.mjs`, `node scripts/build-app.mjs`, `npm test`; xem thử bằng tài khoản giáo viên.

## Lưu ý cho người tiếp quản
Không ghi gì lên D1.
