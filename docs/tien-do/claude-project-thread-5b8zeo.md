# Tiến độ: Trò giải đố Đong nước trong Thử thách

- Nhánh: `claude/project-thread-5b8zeo`
- Người đang làm: Claude · Cập nhật lần cuối: 31/12/2026
- Trạng thái: xong, lên app dạng chỉ thầy thấy; chờ thầy chơi và duyệt mở cho học sinh

## Bắt đầu từ đâu
Mở cho học sinh = sửa `ttDnMo()` trong `hoc-cung-cherry/client/thu-thach.js` thành `return true`, chạy `node scripts/build-app.mjs`. Giao diện ở `client/dong-nuoc.js`, bộ giải ở `lib/dong-nuoc.js`.

## Mục tiêu
Thầy (31/12): "nghiên cứu đưa game giải đố hóc búa vào app Cherry, trò chơi đầu tiên là đong nước có giới hạn số lần tối đa".

## Quyết định đã chốt với thầy
- 31/12: "Lên app, thầy xem trước": đủ 30 màn, chỉ tài khoản thầy thấy, thầy duyệt rồi mới mở cho học sinh.
- Claude tự chọn, thầy chưa có ý kiến riêng: học sinh mở nhóm nào cũng được, trong nhóm lần lượt.

- 31/12 (đợt 2): "Bỏ giới hạn số lần đong và gợi ý của trò chơi đong nước, chỉ cho lùi và làm lại. Chấm điểm theo sao. Số lần đong ít nhất là 3 sao, số lần đong ít nhất + 1 là 2 sao, nếu lớn hơn từ 2 lần so với số lần đong ít nhất là 1 sao." Thay cách giới hạn số lần, vương miện, gợi ý của đợt 1 (PR #349). Lùi thì trừ lại số lần.

## Đã xong
- [x] Đợt 2: chấm sao, bỏ giới hạn và gợi ý; số sao lưu ở `P.tt.dns` (30 kí tự 0–3), tiến độ cũ `P.tt.dn` tính 3 sao
- [x] Bộ giải, kho 30 màn (đa số 12 bộ số mỗi màn): `lib/dong-nuoc.js`, `scripts/dong-nuoc-kho.mjs`, `client/dong-nuoc-man.js`
- [x] Màn chọn, màn chơi: `client/dong-nuoc.js`, `client/dong-nuoc.css`, gói thành `public/dong-nuoc.js` (tải khi mở)
- [x] Hàng Đong nước trong Thử thách: `client/thu-thach.js`; tiến độ `P.tt.dn` (30 kí tự 0/1/2), lọc ở `lib/validate.js`

## Việc tiếp theo
Khi thầy cho mở: chốt thưởng quả, XP và bảng xếp hạng (chưa có). Sau đó nghĩ trò giải đố thứ hai.

## File liên quan
Các file trên, `scripts/build-app.mjs`, `tests/dong-nuoc.test.mjs`.

## Cách kiểm tra
`npm test`: 516 đạt. Đã chơi thử cục bộ đủ 30 màn (390×844, 390×700 nền sáng; 360×640 nền tối): thắng, chấm sao, lùi, tải lại vẫn còn tiến độ; tài khoản học sinh không thấy trò. Tự thử: tài khoản thầy → Thử thách → Đong nước.

## Lưu ý cho người tiếp quản
Không ghi gì lên D1 thật. Chạy lại `scripts/dong-nuoc-kho.mjs` cho ra đúng kho hiện tại (có hạt giống cố định).
