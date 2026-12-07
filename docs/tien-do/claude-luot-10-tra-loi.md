# Tiến độ: Mỗi lượt khoảng 10 lần em trả lời (Toán 6 Bài 1 Trạm 1)

- Nhánh: `claude/luot-10-tra-loi` · PR: #147
- Người đang làm: Claude · Cập nhật lần cuối: 07/12/2026
- Trạng thái: xong, chờ thầy duyệt

## Bắt đầu từ đâu
`hoc-cung-cherry/ly-thuyet/k6-b1.js` trạm 1 (đã chia 4 lượt ở PR #144), bộ soát `hoc-cung-cherry/scripts/ly-thuyet.mjs`.

## Mục tiêu
Thầy (07/12/2026): "mỗi lượt nên có khoảng 10 mục tương tác, cũng không nên ngắn quá". Thầy chốt: một mục là **một lần em trả lời** (chọn, ghép, điền một chỗ trống); bấm "Bước tiếp" ở màn mẫu không tính.

Đếm trạm 1 trước khi sửa: lượt 1 = 6, lượt 2 = 4, lượt 3 = 10, lượt 4 = 11.

## Quyết định đã chốt với thầy
- Một mục = một lần em trả lời.

## Đã xong (đã commit)
- [x] `scripts/ly-thuyet.mjs`: hàm `soTraLoi` đếm lần trả lời mỗi màn; `cacLuot` trả thêm `tl`; cảnh báo khi một lượt dưới 8 hoặc quá 14 lần.
- [x] Lượt 1 "Tập hợp": thêm màn "Làm cùng: tập hợp hay phần tử?" (4 dòng: các ngày trong tuần, thứ Hai, cả lớp 6A, bạn An).
- [x] Lượt 2 "Cách viết": thêm màn "Viết cùng: mặt xúc xắc" (ghép đủ 6 phần tử, chạm 0 hoặc 7 có lời nhắc).
- [x] Cú pháp `docs/ly-thuyet-bac-thang/cu-phap.md` mục "Lượt ngắn" ghi quy ước 10 lần trả lời.
- Sau khi sửa: lượt 1 = 10, lượt 2 = 10, lượt 3 = 10, lượt 4 = 11 lần trả lời; trạm 1 có 17 màn.

## Còn lại
- [ ] Thầy cho em học thử, duyệt.

## File liên quan
- `hoc-cung-cherry/ly-thuyet/k6-b1.js`, `hoc-cung-cherry/scripts/ly-thuyet.mjs`, `docs/ly-thuyet-bac-thang/cu-phap.md`

## Cách kiểm tra
`node scripts/kiem-ly-thuyet.mjs` (không lỗi, không cảnh báo), `node scripts/build-app.mjs`, `npm test` (385/385 đạt). Hai màn mới xem ở khung 390×844, kể cả khi chọn sai: không phải cuộn.

## Lưu ý cho người tiếp quản
Không ghi gì lên D1. Không đụng câu lấy sao trong `.tex`.
