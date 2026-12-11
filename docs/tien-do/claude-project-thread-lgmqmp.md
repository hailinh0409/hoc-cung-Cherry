# Tiến độ: Rút ngắn trạm thành màn siêu ngắn

- Nhánh: `claude/project-thread-lgmqmp` · PR: (xem PR nháp của nhánh)
- Người đang làm: Claude · Cập nhật lần cuối: 11/12/2026
- Trạng thái: đang làm (chờ thầy duyệt mẫu)

## Bắt đầu từ đâu
Mẫu một trạm đã soạn ở `docs/ban-do-tram/man-ngan/mau-k9-b2-tram1.tex` (làm lại trạm 1 của k9-b2). Trang so sánh trước/sau: https://claude.ai/artifact/22J4P233y9SAX6rxRCYFwb. Kiểm: `cd hoc-cung-cherry && node scripts/kiem-tram.mjs ../docs/ban-do-tram/man-ngan/mau-k9-b2-tram1.tex`.

## Mục tiêu
Thầy (11/12): "Duolingo mỗi màn siêu ngắn, chắc chỉ vài giây; trong app Cherry có những câu hỏi phải tính lâu mới ra, dễ khiến học sinh bỏ app." "Trong duolingo 15 màn có khi làm 1-2 phút đã xong." "Số phải nhỏ và đẹp (không nặng tính toán), câu lệnh ngắn gọn."

## Quyết định đã chốt với thầy
- Số nhỏ và đẹp, không nặng tính toán; câu lệnh ngắn gọn (11/12).
- Không câu (màn) nào phải làm quá 10 giây (11/12).

## Đề xuất (chờ thầy chọn)
1. Một câu một bước, tối đa 10 giây (đã chốt); cả trạm khoảng 2 phút.
2. Hệ số 1–5, nghiệm nguyên nhỏ.
3. Đề một dòng; 2–3 phương án; sắp xếp tối đa 3 thẻ; nối tối đa 3 cặp.
4. Câu giải trọn nhiều bước ra khỏi trạm: rương cuối bài và Kho Thi đấu.

## Đã xong (đã commit)
- [x] Mẫu trạm 1 k9-b2, 13 câu (ước lượng ~1,5 phút so với ~6 phút bản cũ).

## Việc tiếp theo
Thầy duyệt mẫu → ghi luật vào `docs/ban-do-tram/tram-luyen.md`, thêm cảnh báo trong `scripts/kiem-tram.mjs` (đề dài, số lớn), soạn lại k9-b1..b3, k7-b13, k7-b14 theo luật mới, dời câu dài sang rương/Kho Thi đấu.

## File liên quan
- `docs/ban-do-tram/man-ngan/mau-k9-b2-tram1.tex`
- `hoc-cung-cherry/ngan-hang/tram-luyen/lop9/k9-b2.tex`
- `docs/ban-do-tram/tram-luyen.md`
