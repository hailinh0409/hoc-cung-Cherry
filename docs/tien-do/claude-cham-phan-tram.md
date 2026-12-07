# Tiến độ: Chấm phần trăm theo trạm

- Nhánh: `claude/cham-phan-tram` · PR: #141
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
- Thầy lo học sinh ngại màn nhiều chữ: giữ ngân sách chữ mỗi màn (kế hoạch, mục "Ngân sách chữ mỗi màn"); phần chấm điểm chỉ thêm một nhãn, còn lại dùng biểu tượng.
- Thầy lo em lướt màn chốt định nghĩa/công thức vì chỉ để đọc: đề xuất thẻ điền (một chỗ trống, 3 chip, không tính điểm) + thẻ úp cuối trạm tính điểm (kế hoạch, mục "Không màn nào chỉ để đọc"). Chờ thầy chốt.

- Ngưỡng sao: ≥ 90% ★★★, ≥ 75% ★★, ≥ 50% ★ (qua trạm), dưới 50% chưa qua (thầy chốt 07/12/2026).
- Thưởng ngay mỗi câu đúng bằng thanh sao kiểu A (thấy cả ba vạch ★, ★★, ★★★); câu sai thanh không tụt; không phát quả từng câu (thầy chốt 07/12/2026).
- Màn học tối giản: trên cùng nút thoát + một thanh tiến độ có vạch sao; giữa Cherry + bóng chat, câu hỏi; dưới cùng một nút. Mọi lời đi qua bóng chat (thầy chốt 07/12/2026). Thanh thử cách 1: đi theo vị trí, vạch sao sáng theo số câu đúng ngay.
- Câu lấy sao rải sau từng ý (thầy chốt 07/12/2026); vạch sao trên thanh cách nhau ít nhất 14%.
- Đang bàn: các trạm trên bản đồ mỗi trạm một kiểu; thẻ điền/thẻ úp.

## Đã xong (đã commit)
- [x] Kế hoạch — `docs/cham-phan-tram/ke-hoach.md`
- [x] Bản thử một trạm (Toán 6 Bài 1, trạm 1) — `docs/cham-phan-tram/ban-thu.html`
- [x] Rút gọn chữ trong bản thử (cả màn: 22–69 → 7–39 chữ), thêm bộ đếm chữ màn đang xem ở sổ chấm
- [x] Bản thử dựng lại từ đúng nội dung k6-b1 trên main (ea717a4), đủ 4 trạm: màn lấy nguyên từ `ly-thuyet/k6-b1.js`, 32 câu lấy sao chép từ `ngan-hang/tram/lop6/k6-b1.tex` (số đổi mỗi lượt), mỗi lượt 4 câu rải theo ý (nhãn ý do Claude gán tạm, bảng `THU`/`SAO` trong file). Thẻ đọc thành thẻ điền (bảng `DIEN`). Màn tính điểm: chọn đáp án tự làm/ôn, "Ai nói sai?" bậc ③, thẻ úp, câu lấy sao; màn mở bài không tính. Màn nhiều chỗ (nối, thẻ úp) sai thì sửa tại chỗ, không vào phần sửa lại. Trạm 2, 4 đưa màn tự làm cuối lên đúng ý của nó; bỏ màn "Xong phần học".
- [x] Bản thử: rải câu lấy sao sau từng ý (3 ý), thêm màn làm cùng "đếm phần tử", vạch sao 67% / 85% / 100%
- [x] Bản thử làm lại theo màn học tối giản, thanh cách 1 (vị trí + vạch sao theo câu đúng ngay)
- [x] Bản thử: thanh sao thưởng ngay mỗi câu đúng, hai kiểu A (ba vạch) và B (chỉ mốc kế tiếp), đổi kiểu ở sổ chấm
- [x] Bản thử: thẻ điền (2 thẻ) và thẻ úp tính điểm (trạm thử thành 7 câu được tính)

## Đang làm dở
- Không có. Chờ thầy chốt 3 câu ở mục "Câu thầy cần chốt thêm" của kế hoạch.

## Việc tiếp theo
Thầy bấm thử bản thử trên điện thoại, chốt ngưỡng sao, có tính `\thu` của bài chat cũ không, và giai đoạn 1 hay 2. Sau đó làm các bước 1–9 của kế hoạch.

## Còn lại
- [ ] Bước 1–9 giai đoạn 1 (kế hoạch)
- [ ] `scripts/kiem-tram.mjs`: cảnh báo màn vượt 25 chữ, bong bóng Cherry vượt 12 chữ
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
- Bản thử là trang riêng, không chạy mã app. Dữ liệu màn được chép vào file lúc dựng (JSON từ `ly-thuyet/k6-b1.js`); sửa nội dung trên app thì phải dựng lại bản thử. Mỗi trạm có 7–8 câu được tính.
- Không ghi gì lên cơ sở dữ liệu.
