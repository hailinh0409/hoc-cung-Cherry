# Tiến độ: Nút "Dịch hình ngay" trên app

- Nhánh: `claude/project-thread-audzzn` · PR: (xem PR nháp của nhánh này)
- Người đang làm: Claude · Cập nhật lần cuối: 12/12/2026
- Trạng thái: xong phần mã, chờ thầy tạo khoá GitHub và duyệt

## Bắt đầu từ đâu
Mã đã xong và chạy thử ở máy. Máy chủ: `hoc-cung-cherry/app/api/admin/dich-hinh/route.js`; giao diện: các hàm `dh…` đầu mục "Ngân hàng câu hỏi" trong `hoc-cung-cherry/client/gv.js`. Chạy thử: `npm run db:local`, `npm run build:cf`, `npx wrangler dev`, đăng nhập `thaylinh`.

## Mục tiêu
Thầy: "OK làm luôn một nút dịch hình ngay trên app đi". Hình TikZ đang do workflow GitHub "Tự dịch hình TikZ" (`.github/workflows/tu-dich-hinh.yml`) dịch theo lịch 15 phút; cần nút để giáo viên chạy ngay, có trạng thái khi xong.

## Quyết định đã chốt với thầy
- Khoá GitHub chỉ nằm ở máy chủ (secret Cloudflare), không bao giờ gửi về trình duyệt.

## Đã xong (đã commit)
- [x] `GET/POST /api/admin/dich-hinh` (chỉ giáo viên): GET trả lần chạy gần nhất của workflow + số hình chưa dịch/lỗi; POST gọi `workflow_dispatch` (ref `main`), đang có lần chạy dở thì không chạy thêm.
- [x] Hộp "Hình TikZ" trong Ngân hàng câu hỏi (mọi tab) và trang Sửa câu hỏi (chỉ khi bài có tikzpicture): số hình chưa dịch, nút "Dịch hình ngay", "Dịch lại hình lỗi", trạng thái đang dịch (hỏi lại 10 giây một lần), xong thì báo và tải lại bài để hình hiện ngay.
- [x] Câu nhắc "hình tự hiện sau 15 phút" ở Dán bài mới chỉ thêm tới nút này.

## Việc tiếp theo
Thầy tạo khoá và đặt secret (xem mục Cách bật), rồi bấm thử trên app sau khi gộp.

## Cách bật (thầy làm một lần)
1. GitHub → Settings → Developer settings → Fine-grained tokens → Generate new token: chỉ repo `hoc-cung-Cherry`, quyền Repository permissions → **Actions: Read and write**. Hạn dùng tuỳ thầy (hết hạn thì nút báo khoá sai, tạo khoá mới).
2. Trong `hoc-cung-cherry`: `npx wrangler secret put GITHUB_DICH_HINH_TOKEN` rồi dán khoá.
3. Không cần triển khai lại riêng cho secret; secret có hiệu lực ngay với bản đang chạy.

## File liên quan
- `AGENTS.md`
- `.github/workflows/tu-dich-hinh.yml`
- `hoc-cung-cherry/app/api/admin/dich-hinh/route.js`
- `hoc-cung-cherry/client/gv.js`
- `hoc-cung-cherry/wrangler.jsonc`

## Cách kiểm tra
- `npm test`: 435/435 qua. `npm run build:cf` qua.
- Chạy ở máy (wrangler dev, 390×844, tài khoản thaylinh): chưa có khoá thì hộp báo "Máy chủ chưa có khoá GitHub…", POST trả 503 với lời nhắn đó. Giả lập GitHub (thay fetch trong trình duyệt): bấm nút → "Đã gửi lệnh, đang chờ GitHub" → "Đang dịch" → xong, số hình chưa dịch về 0.
- Chưa thử với GitHub thật vì chưa có khoá trên máy chủ.

## Lưu ý cho người tiếp quản
- Không ghi gì lên D1 thật.
- Workflow có `concurrency: tu-dich-hinh`, nên nếu lịch 15 phút đang chạy, lần bấm sẽ được báo "đang có lần chạy dở" thay vì xếp hàng thêm.
