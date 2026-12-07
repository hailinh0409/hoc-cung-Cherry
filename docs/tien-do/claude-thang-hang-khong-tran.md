# Tiến độ: Bỏ trần 2 lần thi thăng hạng/ngày, chặn em cày

- Nhánh: `claude/thang-hang-khong-tran` · Người đang làm: Claude · Cập nhật: 07/12/2026
- Trạng thái: xong mã + kiểm thử, chờ thầy duyệt

## Quyết định đã chốt với thầy (07/12/2026)
- Bỏ giới hạn 2 lần thi thăng hạng mỗi ngày.
- Trượt 2 lần liên tiếp lên cùng bậc, hoặc trượt nặng (thiếu mức đạt ≥ 20 điểm %) → nghỉ thi thăng hạng đến hôm sau. Đạt thì xoá chuỗi.
- Luật đầy đủ: `docs/thi-dau/luat.md` mục 7.

## Đã xong
- [x] `lib/rank.js`: bỏ `PROMO_PER_DAY`, thêm `PROMO_NGHI`, `PROMO_NANG`, `promoNghi(prh, to, day)`
- [x] `lib/thi-dau.js`: máy chủ chặn bằng `promoNghi` thay cho đếm lượt/ngày
- [x] `client/app.js`: màn Thi đấu (hộp nghỉ thi), luật chơi, lời sau khi trượt; `startPromo` chặn theo `promoNghi`
- [x] Kiểm thử: `tests/rank.test.mjs`, `tests/cham-may-chu.test.mjs`; `npm test` 381/381

## Việc tiếp theo
- Chưa chạy thử giao diện trên máy (D1 cục bộ); chỉ kiểm tra bản ghép `public/app.html` dịch được.
