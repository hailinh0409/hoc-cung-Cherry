# Tiến độ: Kiểu gọn cho bài chứng minh hình học, làm thử Toán 7 Bài 14 Trạm 2 (c.g.c)

- Nhánh: `claude/cgc-gon` · PR: (điền sau)
- Người đang làm: Claude · Cập nhật lần cuối: 08/12/2026
- Trạng thái: đang làm

## Bắt đầu từ đâu
Kiểu gọn đã có (PR #148): `hoc-cung-cherry/client/bac-thang.js` (meo, cau, xep, cap), `hoc-cung-cherry/scripts/ly-thuyet.mjs` (`moRongGon`). Bài mới: `hoc-cung-cherry/ly-thuyet/k7-b14.js` trạm 2 "Dùng trường hợp c.g.c".

## Mục tiêu
Thầy (08/12/2026): "Dạng Toán suy luận đa bước như hình học lớp 7 đến lớp 9 dạy kiểu này thế nào cho tối giản và hiệu quả" → "Làm thử c.g.c".
- Tách chứng minh thành dòng: khẳng định + lý do. Mẫu mờ dần: xem mẫu → chọn lý do → điền dòng thiếu → tìm dòng sai → xếp cả bài (có dòng nhiễu).
- Người soạn chỉ viết một bài mẫu (hình, đề, các dòng chứng minh); máy tự sinh câu hỏi từ đó.
- Hình vẽ bằng hình mẫu `hinh-hoc` có sẵn, vẽ sẵn lúc build (không tải thêm).
- Kí hiệu góc `∠BAD` hiện như SGK (mũ trên BAD).

## Quyết định đã chốt với thầy
- Mỗi lượt khoảng 10 lần trả lời; 3 lượt: Xem mẫu · Làm cùng · Tự làm.

## Đã xong (đã commit)
- (chưa)

## Còn lại
- [ ] Bộ máy: màn mẫu chứng minh, câu có hình/đề/chứng minh, xếp dòng
- [ ] Sinh câu từ `cm`, vẽ hình lúc build, soát
- [ ] Soạn k7-b14 trạm 2
- [ ] Xem thử 390×844, kiểm tra, tài liệu

## File liên quan
- `hoc-cung-cherry/client/bac-thang.js`, `hoc-cung-cherry/scripts/ly-thuyet.mjs`, `hoc-cung-cherry/ly-thuyet/k7-b14.js`
- `hoc-cung-cherry/lib/hinhhoc.js`, `hoc-cung-cherry/client/hinhhoc.js` (vẽ hình, chỉ dùng)
- `hoc-cung-cherry/ngan-hang/tram/lop7/k7-b14.tex` (câu lấy sao, chỉ đọc)

## Cách kiểm tra
`node scripts/kiem-ly-thuyet.mjs`, `node scripts/build-app.mjs`, `npm test`.

## Lưu ý cho người tiếp quản
Không ghi gì lên D1. Không đụng câu lấy sao trong `.tex`.
