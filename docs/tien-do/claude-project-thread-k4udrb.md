# Tiến độ: Soạn lại Toán 7 Chương V–VI theo màn nhỏ (Bài 17–23)

- Nhánh: `claude/project-thread-k4udrb`
- Người đang làm: Claude · Cập nhật lần cuối: 30/12/2026
- Trạng thái: xong, chờ gộp PR #337

## Bắt đầu từ đâu
Mỗi bài một file `hoc-cung-cherry/ngan-hang/tram-luyen/lop7/k7-bNN.tex`. Bài nào chưa có file là chưa soạn.
Kiểm: `cd hoc-cung-cherry && node scripts/kiem-tram.mjs ngan-hang/tram-luyen/lop7/k7-b17.tex`.

## Mục tiêu
Thầy (30/12): "Mở các thread song song để soạn lại các màn cho lớp 6 và lớp 7". Nhánh này nhận Toán 7 Chương V, VI.

## Quyết định đã chốt với thầy
- Trạm chỉ gồm câu hỏi, chia màn nhỏ 7–8 câu, mỗi câu dưới 10 giây, số nhỏ đẹp (09–12/12).
- Toán 7 ghi đè bài cũ khi soát xong, giữ bản cũ để hoàn tác (13/12).
- Bài cuối chương (19, 23) không có rương bài.

## Việc tiếp theo
Thầy xem thử trên điện thoại, báo lỗi nếu có; gộp PR.

## Còn lại
- [x] Bài 17–23 đã soạn, máy kiểm đạt
- [x] Soát từng câu (giải lại), dịch thử 105 hình, xem thử 16 câu trên khung điện thoại, `npm test` đạt 486/486
- [x] Nạp lên app 30/12: Bài 20–23 là bài mới; Bài 17–19 ghi đè `soan-k7-b17`, `soan-k7-b18`, `soan-k7-b19` (bản cũ ở `ban_truoc` và `D:/cherry-ban-cu/2026-12-30-toan7-b17-19` trên máy thầy)
- [x] Giao cho học sinh (thầy chốt 30/12: bài mới giao luôn, khi hình đã hiện đủ; Bài 18, 19 có hình)

## Slug khi nạp (chỉ dùng khi app chưa có chủ đề mang mã bài đó)
- k7-b17 `lop7-b17-thu-thap-va-phan-loai-du-lieu`, k7-b18 `lop7-b18-bieu-do-hinh-quat-tron`, k7-b19 `lop7-b19-bieu-do-doan-thang` (phan `thong-ke`)
- k7-b20 `lop7-b20-ti-le-thuc`, k7-b21 `lop7-b21-tinh-chat-cua-day-ti-so-bang-nhau`, k7-b22 `lop7-b22-dai-luong-ti-le-thuan`, k7-b23 `lop7-b23-dai-luong-ti-le-nghich` (phan `dai-so`)
- sort = số bài × 10

## File liên quan
- `docs/ban-do-tram/man-nho/README.md`, `docs/ban-do-tram/khung-tram/k7.md`
- `hoc-cung-cherry/ngan-hang/tram-luyen/lop7/`

## Lưu ý cho người tiếp quản
- Toán 7 chỉ chia dữ liệu thành "là số" (định lượng) và "không là số" (định tính; sắp thứ tự được hoặc không). "Rời rạc, liên tục" là của Toán 8, không đưa vào Bài 17.
- Bài 20 dùng "tích chéo", không dùng "ngoại tỉ, trung tỉ". Hệ số tỉ lệ kí hiệu $a$.
