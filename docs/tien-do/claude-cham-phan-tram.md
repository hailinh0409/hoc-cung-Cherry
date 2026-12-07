# Tiến độ: Chấm phần trăm theo trạm

- Nhánh: `claude/cham-phan-tram` · PR: (điền sau khi mở)
- Người đang làm: Claude · Cập nhật lần cuối: 07/12/2026
- Trạng thái: đang làm (xong kế hoạch và bản thử, chờ thầy chốt luật trước khi viết mã app)

## Bắt đầu từ đâu
Đọc `docs/cham-phan-tram/ke-hoach.md` (luật và 9 bước) và mở `docs/cham-phan-tram/ban-thu.html` trong trình duyệt để bấm thử.
Mã app chưa sửa. Bước đầu tiên khi thầy chốt: `client/chat.js` hàm `saoThang` (dòng ~389) → `phanTram` + `saoTuPhanTram`, kèm test.

## Mục tiêu
Thầy (07/12/2026): học sinh bấm rất nhanh để qua trạm lý thuyết; hỏi có cần câu lấy sao nữa không hay chấm phần trăm đúng như Duolingo để tặng quả. Thầy chốt hướng dưới đây, yêu cầu "viết kế hoạch và làm thử trên artifact".

## Quyết định đã chốt với thầy
- Chấm phần trăm đúng ngay lần đầu trên mọi câu em tự làm trong trạm (bậc ③ lý thuyết + câu lấy sao).
- Bậc ① (xem mẫu), bậc ② (làm cùng) không tính.
- Câu sai quay lại cuối trạm; làm lại không tính điểm, phải đúng mới xong.
- Học sinh thấy phần trăm, bản đồ vẫn hiện sao; quả theo sao.

## Đã xong (đã commit)
- [x] Kế hoạch — `docs/cham-phan-tram/ke-hoach.md`
- [x] Bản thử một trạm (Toán 6 Bài 1, trạm 1) — `docs/cham-phan-tram/ban-thu.html`

## Đang làm dở
- Không có. Chờ thầy chốt 3 câu ở mục "Câu thầy cần chốt thêm" của kế hoạch.

## Việc tiếp theo
Thầy bấm thử bản thử trên điện thoại, chốt ngưỡng sao, có tính `\thu` của bài chat cũ không, và giai đoạn 1 hay 2. Sau đó làm các bước 1–9 của kế hoạch.

## Còn lại
- [ ] Bước 1–9 giai đoạn 1 (kế hoạch)
- [ ] Chạy kiểm tra (AGENTS.md mục 3) và ghi kết quả vào PR

## File liên quan
- `AGENTS.md`
- `docs/cham-phan-tram/ke-hoach.md`
- `docs/cham-phan-tram/ban-thu.html`
- `hoc-cung-cherry/client/chat.js` (saoThang, saoHTML, SAO_NHANH_MS)
- `hoc-cung-cherry/client/tram.js` (startTram, onSaoAnswer, saoDone, saoPick)
- `hoc-cung-cherry/client/bac-thang.js` (VU, sai, cardOpen bậc)
- `hoc-cung-cherry/client/app.js` (passLevel, cvSao, addCV)
- `hoc-cung-cherry/ly-thuyet/k6-b1.js` (nội dung trạm dùng trong bản thử)

## Cách kiểm tra
Bản thử: mở `docs/cham-phan-tram/ban-thu.html` bằng trình duyệt, cỡ 390×844. Thử ba lượt: làm đúng hết; sai 1–2 câu; bấm bừa.

## Lưu ý cho người tiếp quản
- Bản thử là trang riêng, không dùng mã app; số câu được tính trong bản thử là 6 (trạm thật sẽ 8–12).
- Không ghi gì lên cơ sở dữ liệu.
