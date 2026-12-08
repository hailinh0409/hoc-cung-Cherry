# Tiến độ: Thiết kế lại trạm trên bản đồ (một đường đi, hai nhịp độ)

- Nhánh: `claude/ban-do-moi` · PR: xem PR nháp cùng tên nhánh
- Người đang làm: Claude · Cập nhật lần cuối: 08/12/2026
- Trạng thái: xong bản thiết kế, chờ thầy duyệt (chưa sửa mã app)

## Bắt đầu từ đâu
Đọc `docs/ban-do-tram/thiet-ke-tram-hai-nhip.md`. Mới có bản thiết kế; thầy chốt 3 câu ở mục 11 rồi mới làm các bước ở mục 12.

## Mục tiêu
Thầy (08/12/2026): "Nghiên cứu lại màn bản đồ của app Cherry sao cho vừa có thể giúp các em học khá ôn lại bài, vừa có thể giúp các em học lực yếu và trung bình hiểu bài và tự làm được bài. Nguyên tắc thiết kế bài phải ngắn gọn và tối giản, mỗi màn học phải cho học sinh một việc cụ thể để làm, không để học sinh bấm bừa cho qua. Thiết kế phải dựa trên các căn cứ khoa học sư phạm. Nhớ rằng dạy lý thuyết trên app là một điều cực kỳ chán, các em thường có xu hướng lười đọc và lướt cho qua."

## Quyết định đã chốt với thầy
- (chưa có; chờ 3 câu ở mục 11 của bản thiết kế)

## Đã xong (đã commit)
- [x] Bản thiết kế — `docs/ban-do-tram/thiet-ke-tram-hai-nhip.md`

## Đang làm dở
- Không có.

## Việc tiếp theo
Thầy chốt mục 11. Sau đó làm bước 1–2 ở mục 12 trên Toán 6 Bài 1 (dựa trên kiểu gọn PR #148), rồi học thử ba kiểu em.

## Còn lại
- [ ] Các bước 1–6 ở mục 12 của bản thiết kế
- [ ] Chạy kiểm tra (AGENTS.md mục 3) khi có sửa mã

## File liên quan
- `AGENTS.md`
- `docs/ban-do-tram/thiet-ke-tram-hai-nhip.md`
- `docs/ly-thuyet-bac-thang/cu-phap.md` (kiểu gọn)
- `hoc-cung-cherry/ly-thuyet/k6-b1.js`
- `hoc-cung-cherry/client/bac-thang.js`, `hoc-cung-cherry/client/tram.js`, `hoc-cung-cherry/lib/srs.js`
- `docs/cham-phan-tram/ke-hoach.md` (PR #141, chấm sao theo phần trăm)

## Cách kiểm tra
Chưa có mã. Khi làm: chạy thử cỡ 390×844, ba lượt: làm đúng hết (phải bỏ qua phần học), sai vài câu (phải học rồi khép vòng), bấm bừa thật nhanh (phải bị dừng lại).

## Lưu ý cho người tiếp quản
- Không thêm loại màn mới; chỉ thêm trường `thu`, `meoTrong` và kiểu điền `{ dien }` vào kiểu gọn.
- Phần chấm sao không làm ở đây (PR #141).
