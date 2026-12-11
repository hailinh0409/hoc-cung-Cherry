# Tiến độ soạn Màn nhỏ Toán 9 Bài 1

- Nhánh GitHub **codex/k9-b1-man-nho**
- Người đang làm **Codex** · Cập nhật **11/12/2026**
- Trạng thái **Xong, chờ thầy duyệt**

## Bắt đầu từ đâu

Mở `hoc-cung-cherry/ngan-hang/tram-luyen/lop9/k9-b1.tex` để xem bốn trạm, màn Tìm hệ số và Rương bài. Chạy lệnh kiểm tra từ thư mục `hoc-cung-cherry`.

## Mục tiêu

Soạn Toán 9 Bài 1 theo Màn nhỏ và theo giọng của bài mẫu Toán 9 Bài 2. Giữ bốn tên trạm và bốn mã `\kinang`.

## Quyết định đã chốt với thầy

- Dùng đúng 15 tên màn kĩ năng trong khung, mỗi màn 7 câu và ít nhất 4 câu có tham số.
- Màn Tìm hệ số có 3 câu mức 3. Rương cuối bài có 7 câu trộn đủ bốn kĩ năng.
- Dùng TikZ và tkz-euclide cho hình tọa độ tĩnh. Hai câu Đúng/Sai có 2 ý theo luật Màn nhỏ.

## Đã xong

- Soạn đủ 115 câu, có lời giải cho từng câu, 78 câu có tham số và 14 hình tĩnh.
- Soát đủ các bộ tham số hợp lệ, kiểm tra giá trị các ô số, phương án bị trùng, và thế tọa độ vào các bài chọn nghiệm.
- Dữ liệu D1 chưa được thay đổi.

## Việc tiếp theo

Thầy duyệt nội dung trong PR và xem thử các hình tọa độ trên app khi hình đã được dịch.

## Cách kiểm tra

- `node scripts/kiem-tram.mjs ngan-hang/tram-luyen/lop9/k9-b1.tex` báo 0 lỗi. Hai cảnh báo nhắc Đúng/Sai có 4 ý theo bộ kiểm tra cũ.
- `node --test tests/tram-luyen.test.mjs` đạt 9/9.
- `npm ci` bị chặn tải gói từ npm. Lượt `npm test` cục bộ đạt 349/361 trong môi trường thiếu thư viện. Chờ GitHub Actions kiểm tra toàn bộ và dựng bản Cloudflare.
- Máy cục bộ thiếu gói TeX `tkz-euclide`. Đã kiểm tra mã hình và tọa độ. Bước dịch hình dùng quy trình của dự án.

## File liên quan

- `hoc-cung-cherry/ngan-hang/tram-luyen/lop9/k9-b1.tex`
- `hoc-cung-cherry/ngan-hang/tram-luyen/lop9/k9-b2.tex`
- `docs/ban-do-tram/tram-luyen.md`
- `docs/ban-do-tram/man-nho/README.md` và `docs/ban-do-tram/man-nho/k9.md` trong PR #220.
