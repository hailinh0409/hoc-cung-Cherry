# Tiến độ: Trạm mẫu theo khuôn 4 nhịp (Số hữu tỉ, Trạm 1)

- Nhánh: `claude/tram-mau` · PR: #131
- Người đang làm: Claude · Cập nhật lần cuối: 06/12/2026
- Trạng thái: trạm mẫu xong, chờ thầy học thử và góp ý
- Bản xem thử (riêng tư, thầy mở bằng tài khoản Claude): https://claude.ai/artifact/WEKoAMYdsaV9NJakYAF3PW

## Bắt đầu từ đâu
Trang trạm mẫu đứng riêng, chưa đụng mã app: `docs/tram-mau/index.html` (+ ảnh trong `docs/tram-mau/anh/`) (mở thẳng bằng trình duyệt, khung điện thoại 390×844). Nội dung gốc của trạm hiện có: `hoc-cung-cherry/ngan-hang/tram/lop7/k7-b1.tex` (trạm đầu tiên).

## Mục tiêu
Thầy chưa ưng phần học lý thuyết trên bản đồ (trạm học cùng Cherry) ở cả 4 mặt: mạch dạy rời rạc, chữ và công thức khó đọc, giao diện và cảm giác, nội dung soạn. Thầy đồng ý (06/12/2026): làm trọn **một trạm mẫu** (Toán 7 Bài 1 Trạm 1 "Nhận ra số hữu tỉ") thành trang riêng để thầy học thử trên điện thoại, trước khi sửa app và 296 trạm.

## Quyết định đã chốt với thầy
- Làm trạm mẫu trước, chưa sửa mã app, chưa soạn lại trạm nào khác (06/12/2026).
- Khuôn 4 nhịp cho mỗi trạm (đề xuất, chờ thầy duyệt qua trạm mẫu): **Tình huống** (hỏi một câu) → **Em thử** (đoán, làm có dẫn dắt) → **Hiểu** (Cherry giải thích vì sao, rồi thẻ kiến thức ngắn) → **Tự làm** (rồi quay lại trả lời câu mở bài). Cherry không hỏi điều chưa dạy; câu đã hỏi phải có lời đáp.

## Đã xong (đã commit)
- [x] Mở nhánh, file tiến độ
- [x] Trang trạm mẫu Toán 7 Bài 1 Trạm 1 — `docs/tram-mau/index.html`
- [x] Học thử ở 390×844 đến hết trạm (đúng, sai lần 1, sai lần 2 lộ đáp án; nối ý; hai vòng), không lỗi trên bảng điều khiển; sửa: thẻ phép đổi trôi khỏi màn hình, phân số trong dòng nhỏ, thiếu bước ra mẫu 4
- [x] Đăng bản xem thử (artifact)

## Trạm mẫu làm gì khác trạm cũ
- **Mạch dạy:** câu mở bài là câu trạm này trả lời được ("−1,5 có viết được thành phân số không?"); câu "nơi nào lạnh hơn" chỉ nêu làm đích, cuối trạm đưa hai số về cùng mẫu 4 và hẹn Trạm 4. Em đoán (không chấm) → em làm có dẫn dắt từng bước (tử số, rút gọn) → nối ý mở rộng → mới đến tên gọi và thẻ kiến thức → xếp hai vòng ℤ ⊂ ℚ → 3 câu tự làm → quay lại bản tin → thẻ "Nhớ sau Trạm 1".
- **Chữ, công thức:** công thức phông có chân STIX Two, chữ Nunito 18 px; phân số dựng bằng HTML, trong ô chọn 26 px, trong dòng chữ phóng 1,12 lần; phép đổi số nằm ngay trong thẻ câu hỏi và đổi màu khi làm đúng.
- **Giao diện:** một dòng chat liền, cuộn lại xem được; thanh 4 nhịp trên cùng; dấu chia nhịp trong chat; ba loại khối cố định: lời Cherry (trắng), "Lượt của cậu" (viền vàng), thẻ kiến thức (nền xanh lá); một nút duy nhất ở đáy (Tiếp / Kiểm tra vàng / Tiếp tục đỏ); Cherry nói liền nhau chỉ hiện ảnh một lần.
- **Giữ luật đã chốt:** chọn rồi bấm Kiểm tra; hai lần làm trước khi lộ đáp án; báo lỗi theo đáp án sai.

## Đang làm dở
- Không có. Chờ thầy góp ý.

## Việc tiếp theo
Thầy học thử trạm mẫu trên điện thoại, góp ý. Ưng thì: (1) sửa khung chat trạm trong app theo khuôn (`client/chat.js`, `client/chat.css`, `client/tram.js`); (2) viết lại luật soạn trạm cho Gemini (`docs/ban-do-tram/quy-tac-gemini.md`, `huong-dan-soan-chuong.md`); (3) soạn lại dần từng chương.

## Còn lại
- [ ] Thầy học thử, góp ý; sửa trạm mẫu theo góp ý

## File liên quan
- `AGENTS.md`
- `docs/tram-mau/index.html`
- `hoc-cung-cherry/ngan-hang/tram/lop7/k7-b1.tex`
- `docs/ban-do-tram/quy-tac-gemini.md`

## Cách kiểm tra
Chạy `python -m http.server 3480 -d docs/tram-mau`, mở http://localhost:3480, chế độ điện thoại 390×844, đi hết trạm.

## Lưu ý cho người tiếp quản
Không ghi gì lên Supabase. Trạm mẫu viết thẳng bằng JS (mảng `S` trong `index.html`), chưa đi qua bộ đọc `egin{tram}`; khi đưa vào app cần thêm cú pháp cho: câu đoán không chấm, thẻ câu hỏi có dòng phép tính đổi theo bước (`eq`/`eqOk`), dấu chia nhịp.
