# Tiến độ: Trạm kĩ năng (trạm luyện) Toán 9, bắt đầu từ Bài 1

- Nhánh: `claude/project-thread-tukwuq` · PR: (điền sau khi mở)
- Người đang làm: Claude · Cập nhật lần cuối: 10/12/2026
- Trạng thái: đang làm

## Bắt đầu từ đâu
Soạn bản trạm luyện (chỉ câu hỏi LaTeX) cho Toán 9, file `hoc-cung-cherry/ngan-hang/tram-luyen/lop9/k9-b<n>.tex`.
Mẫu: `ngan-hang/tram-luyen/lop7/k7-b13.tex`; cú pháp: `docs/ban-do-tram/tram-luyen.md`. Kiểm: `cd hoc-cung-cherry && node --test tests/tram-luyen.test.mjs`.

## Mục tiêu
Thầy (10/12/2026): "Chúng ta triển khai trạm kĩ năng cho lớp 9. Soạn từ bài 1. Ưu tiên các câu hỏi có tham số để học sinh học lại vẫn ra câu hỏi mới."

## Quyết định đã chốt với thầy
- Trạm chỉ gồm câu hỏi, 10–15 câu/trạm, dễ → khó, có câu hình vẽ, không lý thuyết, không nhắc SGK.
- Ưu tiên câu có tham số (`%@ ... ngaunhien`).
- Làm xong Bài 1 thì gửi thầy duyệt rồi mới làm tiếp.
- Cùng số trạm, cùng thứ tự với bản đang giao `ngan-hang/tram/lop9/k9-b<n>.tex` để giữ tiến độ học sinh.

## Đã xong (đã commit)
- [ ] Bài 1 `ngan-hang/tram-luyen/lop9/k9-b1.tex`

## Đang làm dở
- Bài 1.

## Việc tiếp theo
Thầy dán bản thử Bài 1 (Mục tiêu → Cài đặt & sửa câu hỏi → Dán bản thử), duyệt; sau đó soạn Bài 2.

## Còn lại
- [ ] Bài 2 trở đi (chờ thầy duyệt Bài 1)

## File liên quan
- `AGENTS.md`
- `docs/ban-do-tram/tram-luyen.md`
- `docs/ban-do-tram/khung-tram/k9.md`
- `hoc-cung-cherry/ngan-hang/tram/lop9/k9-b1.tex` (bản đang giao)
- `hoc-cung-cherry/ngan-hang/tram-luyen/lop9/k9-b1.tex`

## Cách kiểm tra
`cd hoc-cung-cherry && node --test tests/tram-luyen.test.mjs && node scripts/kiem-tram.mjs ngan-hang/tram-luyen/lop9`

## Lưu ý cho người tiếp quản
Không ghi gì lên D1 thật.
