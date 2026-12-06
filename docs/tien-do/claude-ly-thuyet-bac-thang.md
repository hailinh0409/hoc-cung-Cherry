# Tiến độ: Lý thuyết bậc thang trong app (file lý thuyết riêng, không qua LaTeX)

- Nhánh: `claude/ly-thuyet-bac-thang` · PR: (điền khi mở)
- Người đang làm: Claude · Cập nhật lần cuối: 06/12/2026
- Trạng thái: đang làm

## Bắt đầu từ đâu
Bộ máy bậc thang là `hoc-cung-cherry/client/bac-thang.js`, build thành `public/bac-thang.js` (chỉ tải khi vào trạm có lý thuyết kiểu mới).
Nội dung từng bài ở `hoc-cung-cherry/ly-thuyet/<mã bài>.js`, build thành `public/ly/<mã bài>.json`. Chỗ nối vào trạm: `startTram` trong `client/tram.js`.
Chạy thử: `node scripts/build-app.mjs`, rồi `node scripts/kiem-ly-thuyet.mjs` và `npm test`.

## Mục tiêu
Đưa cách học lý thuyết "bậc thang có lưới đỡ" (bản mẫu `docs/tram-mau/tap-hop.html`, PR #131) vào app thật,
bắt đầu từ Toán 6 Bài 1 Trạm 1. Thầy: "Mã latex nằm chủ yếu trong phần bài tập, phần lý thuyết chúng ta có thể không cần" → "Đồng ý, làm theo hướng đó đi".

## Quyết định đã chốt với thầy
- 06/12/2026: phần lý thuyết kiểu mới viết thành **file dữ liệu riêng** cho mỗi bài (`ly-thuyet/<mã bài>.js`), không viết bằng LaTeX.
  **Câu lấy sao và bài tập vẫn ở `.tex`** như cũ.
- Mục tiêu: học sinh trung bình cũng hiểu; làm chuẩn từ lớp 6 trước (xem PR #131, `docs/tien-do/claude-tram-mau.md`).
- Bài chưa có file lý thuyết mới vẫn chạy kiểu cũ từ `.tex`.

## Đã xong (đã commit)
- [ ] (chưa)

## Đang làm dở
- Viết bộ máy `client/bac-thang.js`, file dữ liệu `ly-thuyet/k6-b1.js`, nối vào `startTram`.

## Việc tiếp theo
- Thầy thử trên điện thoại thật (tài khoản giáo viên thấy trước, học sinh chỉ thấy khi bật `hocsinh: true`).

## Còn lại
- [ ] Bộ máy bậc thang tải sau (`client/bac-thang.js` → `public/bac-thang.js`)
- [ ] File dữ liệu k6-b1 Trạm 1 + build ra `public/ly/`
- [ ] Nối vào `startTram`: lý thuyết kiểu mới → câu lấy sao như cũ
- [ ] Công cụ kiểm tra file lý thuyết (`scripts/kiem-ly-thuyet.mjs`) + bài kiểm thử
- [ ] Hướng dẫn soạn cho Gemini (`docs/ly-thuyet-bac-thang/cu-phap.md`)
- [ ] Chạy kiểm tra (AGENTS.md mục 3) và ghi kết quả vào PR

## File liên quan
- `AGENTS.md`
- `docs/tram-mau/tap-hop.html` (bản mẫu, ở nhánh `claude/tram-mau`)
- `hoc-cung-cherry/client/tram.js`
- `hoc-cung-cherry/scripts/build-app.mjs`

## Cách kiểm tra
(điền khi xong)

## Lưu ý cho người tiếp quản
- Không ghi gì lên Supabase. "Chỗ vướng" chỉ lưu trên máy em; muốn thầy xem của cả lớp phải chờ thầy đồng ý (dữ liệu học sinh).
