# Tiến độ: Đề Chuyên Toán dạng chat với Cherry, xé lẻ từng ý

- Nhánh: `claude/chuyen-toan-chat` · PR: (đang mở)
- Người đang làm: Claude · Cập nhật lần cuối: 05/12/2026
- Trạng thái: đang làm

## Bắt đầu từ đâu
Đề Chuyên Toán (`khoi = chuyen-toan`) đang mở trang đề giấy `tlDeGiay` (`client/app.js`). Đề ôn tự luận thường đã chat được qua `onTuLuanPlay` (`client/on-tu-luan.js`, gói thành `public/on-tu-luan.js`). Việc này: màn mục lục ý → mỗi ý một đoạn chat ngắn. Chạy: `cd hoc-cung-cherry && node scripts/build-app.mjs && npm test`.

## Mục tiêu
Thầy (05/12/2026): "Đề tự luận chuyên Toán trên app hiện tại có 1 đề, ta biến nó thành dạng Chat với Cherry được không nhỉ, và có cách nào xé lẻ từng câu ra để đoạn chat đỡ dài không?" → thầy chốt phương án dưới, "làm luôn".

Đề hiện có: **Đề thi chọn HSG Toán 9 tỉnh Ninh Bình 2025–2026 – Tự luận** (slug `lop9-de-hsg-ninh-binh-2025-2026-tl`, khối 9, phần ôn tập, khu `chuyen-toan`), 5 câu / 11 ý, mới có `\goiy` + `\loigiai`.

## Quyết định đã chốt với thầy (05/12/2026)
- Xé lẻ **theo ý** (mỗi `\cau{…}` trong `huongdan` là một ý), không theo câu (Câu 4 có 5 ý, 7 điểm).
- Mở đề → **màn mục lục** các câu, mỗi câu có các ý; bấm ý nào mở chat riêng ý đó; xong quay về mục lục, ý được ✓ + số ⭐. Em **tự chọn thứ tự**.
- **Tiến độ lưu theo từng ý**.
- Hình chỉ ghim ở ý cần hình.
- Ý có đáp số: nhập kết quả (như đề ôn thường). Ý có đáp số khó gõ (cặp số, √5): trắc nghiệm.
- Ý **chứng minh**: hai nút "Tớ chứng minh xong rồi" (hiện bài mẫu để tự đối chiếu) / "Tớ bí rồi" (Cherry dắt từng bước).
- Quả Cherry vàng khi làm trọn đề theo tỉ lệ ⭐ như đề ôn thường.

## Đã xong (đã commit)
- (chưa)

## Đang làm dở
- Mở nhánh, PR nháp.

## Việc tiếp theo
- Viết mã mục lục ý + chat theo ý; soạn kịch bản `huongdan` cho 11 ý.

## Còn lại
- [ ] Màn mục lục ý, chat theo từng ý, lưu tiến độ theo ý
- [ ] Ý chứng minh: tự làm trước, bí mới dắt
- [ ] Khu Chuyên Toán đi vào luồng chat
- [ ] Kịch bản `huongdan` 11 ý đề Ninh Bình
- [ ] Chạy kiểm tra (AGENTS.md mục 3) và ghi kết quả vào PR

## File liên quan
- `AGENTS.md`
- `hoc-cung-cherry/client/on-tu-luan.js`
- `hoc-cung-cherry/client/tuluan.js`
- `hoc-cung-cherry/client/app.js` (`tlDe`, `tlDeGiay`)
- `docs/tien-do/claude-on-tu-luan-chat.md`

## Cách kiểm tra
(sẽ ghi)

## Lưu ý cho người tiếp quản
- Chưa ghi gì lên app (D1).
