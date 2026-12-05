# Mùa thi đấu mới tính từ 05/12/2026 (nhánh `claude/mua-moi`)

## Mục tiêu
Thầy chốt 05/12/2026: mùa cũ (23/11–04/12) là chơi thử. Mùa 1 tính lại từ 05/12/2026, mọi người bắt đầu từ Đồng.

## Đã làm
- Dữ liệu thật (D1 `cherry`), 05/12/2026: 43 học sinh đã về Đồng, 0 điểm (data.tier/lp/shield/tdh và các cột tier, lp, pd, pd_ok, the). Bản sao lưu bậc cũ nằm trên máy thầy, không đưa lên GitHub.
- `lib/rank.js`: `SEASON0 = '2026-12-05'`; thêm `SEASON_THU` (tên mùa chơi thử).
- `lib/validate.js` và `client/app.js` (`checkSeason`): từ mùa chơi thử sang mùa mới thì về Đồng, bỏ mùa thử khỏi lịch sử, không thưởng Quả Cherry vàng cuối mùa; số trận của mùa mới tính từ lúc chuyển (`_ms`).
- Kiểm thử: sửa ngày trong `tests/rank.test.mjs`, `tests/validate.test.mjs`, thêm bài cho mùa chơi thử.

## Đã kiểm tra
`npm test` 340/340 đạt; `FAKE_DB=1 … npx next build` chạy được.

## Bắt đầu từ đâu
`lib/rank.js` (SEASON0, SEASON_THU), `lib/validate.js` (đoạn "sang mùa mới").

## Việc tiếp theo
- Thầy gộp PR (gộp vào main là tự đưa lên Cloudflare). Điểm học sinh đánh được từ 05/12 đến lúc gộp sẽ về Đồng lại khi máy chủ mới chạy.
