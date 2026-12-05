# Tiến độ: Trạm mẫu theo khuôn 4 nhịp (Số hữu tỉ, Trạm 1)

- Nhánh: `claude/tram-mau` · PR: (điền sau khi mở)
- Người đang làm: Claude · Cập nhật lần cuối: 06/12/2026
- Trạng thái: đang làm

## Bắt đầu từ đâu
Trang trạm mẫu đứng riêng, chưa đụng mã app: `docs/tram-mau/k7-b1-tram1.html` (mở thẳng bằng trình duyệt, khung điện thoại 390×844). Nội dung gốc của trạm hiện có: `hoc-cung-cherry/ngan-hang/tram/lop7/k7-b1.tex` (trạm đầu tiên).

## Mục tiêu
Thầy chưa ưng phần học lý thuyết trên bản đồ (trạm học cùng Cherry) ở cả 4 mặt: mạch dạy rời rạc, chữ và công thức khó đọc, giao diện và cảm giác, nội dung soạn. Thầy đồng ý (06/12/2026): làm trọn **một trạm mẫu** (Toán 7 Bài 1 Trạm 1 "Nhận ra số hữu tỉ") thành trang riêng để thầy học thử trên điện thoại, trước khi sửa app và 296 trạm.

## Quyết định đã chốt với thầy
- Làm trạm mẫu trước, chưa sửa mã app, chưa soạn lại trạm nào khác (06/12/2026).
- Khuôn 4 nhịp cho mỗi trạm (đề xuất, chờ thầy duyệt qua trạm mẫu): **Tình huống** (hỏi một câu) → **Em thử** (đoán, làm có dẫn dắt) → **Hiểu** (Cherry giải thích vì sao, rồi thẻ kiến thức ngắn) → **Tự làm** (rồi quay lại trả lời câu mở bài). Cherry không hỏi điều chưa dạy; câu đã hỏi phải có lời đáp.

## Đã xong (đã commit)
- [x] Mở nhánh, file tiến độ

## Đang làm dở
- Dựng trang trạm mẫu.

## Việc tiếp theo
Thầy học thử trạm mẫu trên điện thoại, góp ý. Ưng thì: (1) sửa khung chat trạm trong app theo khuôn (`client/chat.js`, `client/chat.css`, `client/tram.js`); (2) viết lại luật soạn trạm cho Gemini (`docs/ban-do-tram/quy-tac-gemini.md`, `huong-dan-soan-chuong.md`); (3) soạn lại dần từng chương.

## Còn lại
- [ ] Trang trạm mẫu
- [ ] Học thử ở 390×844, sửa lỗi
- [ ] Bản xem thử cho thầy mở trên điện thoại

## File liên quan
- `AGENTS.md`
- `docs/tram-mau/k7-b1-tram1.html`
- `hoc-cung-cherry/ngan-hang/tram/lop7/k7-b1.tex`
- `docs/ban-do-tram/quy-tac-gemini.md`

## Cách kiểm tra
Mở `docs/tram-mau/k7-b1-tram1.html` trong trình duyệt, chế độ điện thoại 390×844, đi hết trạm.

## Lưu ý cho người tiếp quản
Không ghi gì lên Supabase.
