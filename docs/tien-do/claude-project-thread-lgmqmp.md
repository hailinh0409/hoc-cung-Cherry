# Tiến độ: Rút ngắn trạm thành màn siêu ngắn

- Nhánh: `claude/project-thread-lgmqmp` · PR: (xem PR nháp của nhánh)
- Người đang làm: Claude · Cập nhật lần cuối: 11/12/2026
- Trạng thái: xong phần app + soạn lại k9-b2, chờ thầy chơi thử

## Bắt đầu từ đâu
App đã chia trạm luyện thành 3 phần: `chiaPhan` cuối `hoc-cung-cherry/lib/latex.js`; `phanCua`, `phanTiep`, `phanXong` và phần sửa `finish()` trong `hoc-cung-cherry/client/app.js`; tiến độ phần lưu ở `P.phan[key]` = {d, s}. Bài mẫu soạn theo luật mới: `ngan-hang/tram-luyen/lop9/k9-b2.tex`.
Mẫu một trạm đã soạn ở `docs/ban-do-tram/man-ngan/mau-k9-b2-tram1.tex` (làm lại trạm 1 của k9-b2). Trang so sánh trước/sau: https://claude.ai/artifact/22J4P233y9SAX6rxRCYFwb. Kiểm: `cd hoc-cung-cherry && node scripts/kiem-tram.mjs ../docs/ban-do-tram/man-ngan/mau-k9-b2-tram1.tex`.

## Mục tiêu
Thầy (11/12): "Duolingo mỗi màn siêu ngắn, chắc chỉ vài giây; trong app Cherry có những câu hỏi phải tính lâu mới ra, dễ khiến học sinh bỏ app." "Trong duolingo 15 màn có khi làm 1-2 phút đã xong." "Số phải nhỏ và đẹp (không nặng tính toán), câu lệnh ngắn gọn."

## Quyết định đã chốt với thầy
- Mỗi trạm chia 3 PHẦN trong cùng một trạm (thầy chọn 11/12): Dễ, Vừa, Trộn nhanh, mỗi phần ~2 phút; danh sách bài vẫn 3–4 trạm. Phần 3 máy tự ghép lại câu tham số phần 1–2.
- Số nhỏ và đẹp, không nặng tính toán; câu lệnh ngắn gọn (11/12).
- Không câu (màn) nào phải làm quá 10 giây (11/12).

## Đề xuất (chờ thầy chọn)
1. Một câu một bước, tối đa 10 giây (đã chốt); cả trạm khoảng 2 phút.
2. Hệ số 1–5, nghiệm nguyên nhỏ.
3. Đề một dòng; 2–3 phương án; sắp xếp tối đa 3 thẻ; nối tối đa 3 cặp.
4. Câu giải trọn nhiều bước ra khỏi trạm: rương cuối bài và Kho Thi đấu.

## Đã xong (đã commit)
- [x] App chia 3 phần: phiếu "Xong phần n/3" (Phần tiếp / Nghỉ, lát học tiếp), vào lại trạm thì vào phần đang dở; phần 3 xong mới tính qua trạm, sao trạm = trung bình sao 3 phần. Trạm chỉ chia khi có ≥ 6 câu mức 1 và ≥ 6 câu mức 2, nên các trạm cũ không đổi.
- [x] Soạn lại k9-b2: 3 trạm × 23 câu (10/10/3) + rương 7 câu, mọi câu một bước, số nhỏ. kiem-tram 0 lỗi.
- [x] Luật soạn ghi vào docs/ban-do-tram/tram-luyen.md mục "Màn siêu ngắn".
- [x] Mẫu trạm 1 k9-b2, 13 câu (ước lượng ~1,5 phút so với ~6 phút bản cũ).

## Việc tiếp theo
Thầy dán k9-b2 mới (Dán bản mới) và chơi thử trên điện thoại. Duyệt xong thì soạn lại k9-b1, k9-b3, k7-b13, k7-b14 theo luật mới. Có thể thêm: chấm phần trên Trang chủ (luồng Trang chủ đang sửa trang-chu.js nên chưa đụng), máy kiểm cảnh báo đề dài/số lớn.

## File liên quan
- `docs/ban-do-tram/man-ngan/mau-k9-b2-tram1.tex`
- `hoc-cung-cherry/ngan-hang/tram-luyen/lop9/k9-b2.tex`
- `docs/ban-do-tram/tram-luyen.md`
- `hoc-cung-cherry/lib/latex.js` (chiaPhan)
- `hoc-cung-cherry/client/app.js` (startLevel, finish, phanXong)
