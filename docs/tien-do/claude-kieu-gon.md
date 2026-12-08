# Tiến độ: Lý thuyết kiểu gọn (tối giản như Duolingo), làm thử Toán 6 Bài 1 Trạm 2

- Nhánh: `claude/kieu-gon` · PR: #148
- Người đang làm: Claude · Cập nhật lần cuối: 08/12/2026
- Trạng thái: xong, chờ thầy duyệt

## Bắt đầu từ đâu
Bộ máy `hoc-cung-cherry/client/bac-thang.js` (thêm loại màn `meo`, `cau`, `xep`, `cap`), mở rộng cú pháp gọn trong `hoc-cung-cherry/scripts/ly-thuyet.mjs` (`moRongGon`), nội dung `hoc-cung-cherry/ly-thuyet/k6-b1.js` trạm 2.

## Mục tiêu
Thầy (07–08/12/2026): "Chúng ta cần thật tối giản, như vậy nhân rộng mới khả thi"; "Duolingo có những màn rất tối giản, tôi muốn học phong cách đó"; "Làm thử Trạm 2".
- Một màn một câu: đề một dòng, 2–4 nút to, chọn rồi bấm Kiểm tra.
- Phản hồi ở dải đáy: xanh "Chuẩn!", đỏ ghi đáp án đúng và một câu lý do.
- Câu sai quay lại cuối lượt.
- Đầu lượt một thẻ Mẹo (một câu + một ví dụ). Không dải giữ mạch, không nhịp, không thẻ úp, không câu dễ hơn.
- Ba dạng câu: chọn, xếp thẻ thành tập hợp, nối cặp.
- Soạn: mỗi câu một dòng; đáp án đúng ghi đầu, máy tự đảo.

## Quyết định đã chốt với thầy
- Trạm 1 giữ kiểu đầy đủ để so sánh; Trạm 2 làm kiểu gọn.
- Mỗi lượt khoảng 10 lần trả lời (như PR #147).

## Đã xong (đã commit)
- [x] Bộ máy `client/bac-thang.js`: loại màn `meo`, `cau`, `xep`, `cap`; dải kết quả ở đáy; câu sai quay lại cuối lượt (tối đa hai lần); màn không có lời Cherry thì không vẽ bóng chat.
- [x] `scripts/ly-thuyet.mjs`: `moRongGon` mở rộng `gon` thành màn khi nạp file; soát câu (2–4 đáp án, đáp án xếp phải có trong kho, nối 2–5 cặp); đếm lần trả lời; bỏ cảnh báo thẻ úp và "lượt quá 5 màn" cho kiểu gọn. Test trong `tests/ly-thuyet.test.mjs`.
- [x] Cú pháp: `docs/ly-thuyet-bac-thang/cu-phap.md` mục "Kiểu gọn".
- [x] `ly-thuyet/k6-b1.js` trạm 2 viết lại kiểu gọn: 3 lượt (Liệt kê 11 · Thứ tự 9 · Kể từ lời 10 lần trả lời), 19 câu, khoảng 50 dòng (bản cũ khoảng 100 dòng, 14 màn).

## Việc tiếp theo
Thầy học thử Trạm 2 bằng tài khoản giáo viên, so với Trạm 1 (kiểu đầy đủ). Duyệt thì dùng kiểu gọn cho các trạm, bài sau.

## Còn lại
- [ ] Thầy học thử, duyệt.

## File liên quan
- `hoc-cung-cherry/client/bac-thang.js`, `hoc-cung-cherry/scripts/ly-thuyet.mjs`, `hoc-cung-cherry/ly-thuyet/k6-b1.js`, `docs/ly-thuyet-bac-thang/cu-phap.md`
- `hoc-cung-cherry/ngan-hang/tram/lop6/k6-b1.tex` (câu lấy sao Trạm 2, chỉ đọc)

## Cách kiểm tra
- `node scripts/kiem-ly-thuyet.mjs`: không lỗi, không cảnh báo. `node scripts/build-app.mjs`: đạt.
- `npm test`: 385 đạt; `tests/phong.test.mjs` "mục lục kho" lúc đạt lúc hỏng trên máy Windows (không liên quan, không sửa file đó).
- Trang thử 390×844: chạy hết 3 lượt (cả câu sai quay lại cuối lượt), màn mừng giữa lượt, màn xong; không màn nào phải cuộn.

## Lưu ý cho người tiếp quản
Không ghi gì lên D1. Không đụng câu lấy sao trong `.tex`.
