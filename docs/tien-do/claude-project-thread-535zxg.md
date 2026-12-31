# Tiến độ: Nhắc bài tập đúng 19 giờ (lịch trên Cloudflare)

- Nhánh: `claude/project-thread-535zxg`
- Người đang làm: Claude · Cập nhật lần cuối: 31/12/2026
- Trạng thái: xong

## Bắt đầu từ đâu
Lịch nằm ở `hoc-cung-cherry/wrangler.jsonc` (`triggers.crons`, giờ UTC), hàm chạy là `scheduled` trong `worker-cherry.js`, nội dung nhắc ở `nhacBai` (`lib/push-core.mjs`).

## Mục tiêu
Lời nhắc đặt 19 giờ trên GitHub Actions nhưng GitHub chạy trễ nhiều giờ: từ 19/12 đến 31/12 các em nhận khoảng 23 giờ 30 đến 5 giờ sáng. Chuyển lịch sang Cloudflare Cron Triggers.

## Quyết định đã chốt với thầy
- 31/12/2026: thầy chọn "Chuyển sang Cloudflare, đúng 19 giờ" (sửa, chạy thử rồi gộp).

## Đã xong (đã commit)
- [x] Lịch `0 12 * * *` (12:00 UTC = 19:00 Việt Nam) và hàm `scheduled`.
- [x] `nhac-bai.yml` bỏ lịch, chỉ còn chạy tay để nhắc bù.
- [x] Giãn cách hai lời nhắc từ 20 giờ còn 12 giờ. Giữ 20 giờ thì em bị nhắc lúc 2 giờ sáng sẽ bị bỏ qua tối cùng ngày.

## Đang làm dở
- không có

## Việc tiếp theo
Tối đầu tiên sau khi gộp, xem lần chạy trong Cloudflare: Workers → hoc-cung-cherry → Settings → Trigger Events.

## File liên quan
- `hoc-cung-cherry/worker-cherry.js`, `hoc-cung-cherry/wrangler.jsonc`, `hoc-cung-cherry/lib/push-core.mjs`
- `.github/workflows/nhac-bai.yml`, `hoc-cung-cherry/tests/thong-bao.test.mjs`

## Cách kiểm tra
`npm test`, `npm run build:cf`. Đã chạy hàm `scheduled` của bản dựng thật trong Miniflare với D1 mẫu và máy chủ đẩy giả: gửi 1 thông báo, xoá máy trả 410, gọi lần hai sau 1 giờ không gửi trùng.

## Lưu ý cho người tiếp quản
- Cloudflare tính giờ UTC; đổi lịch có thể mất tới 15 phút mới có hiệu lực.
- Chưa ghi gì lên D1 thật trong lúc làm.
