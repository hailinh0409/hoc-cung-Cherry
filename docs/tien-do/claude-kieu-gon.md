# Tiến độ: Lý thuyết kiểu gọn (tối giản như Duolingo), làm thử Toán 6 Bài 1 Trạm 2

- Nhánh: `claude/kieu-gon` · PR: (điền sau)
- Người đang làm: Claude · Cập nhật lần cuối: 08/12/2026
- Trạng thái: đang làm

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
- (chưa)

## Còn lại
- [ ] Bộ máy: meo, cau, xep, cap, dải đáy, câu sai quay lại
- [ ] Cú pháp gọn `gon: [...]` + soát + tài liệu
- [ ] Soạn Trạm 2 k6-b1 kiểu gọn
- [ ] Xem thử 390×844, kiểm tra

## File liên quan
- `hoc-cung-cherry/client/bac-thang.js`, `hoc-cung-cherry/scripts/ly-thuyet.mjs`, `hoc-cung-cherry/ly-thuyet/k6-b1.js`, `docs/ly-thuyet-bac-thang/cu-phap.md`
- `hoc-cung-cherry/ngan-hang/tram/lop6/k6-b1.tex` (câu lấy sao Trạm 2, chỉ đọc)

## Cách kiểm tra
`node scripts/kiem-ly-thuyet.mjs`, `node scripts/build-app.mjs`, `npm test`.

## Lưu ý cho người tiếp quản
Không ghi gì lên D1. Không đụng câu lấy sao trong `.tex`.
