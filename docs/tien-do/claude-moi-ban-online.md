# Tiến độ: Mời bạn vào trận — chỉ bạn đang online, nút gọn

- Nhánh: `claude/moi-ban-online` · Người làm: Claude · 04/12/2026
- Trạng thái: xong, chờ thầy duyệt

## Mục tiêu
Thầy (xem ảnh trên điện thoại): "chỉ nên hiện những em đang online để mời và sửa lại nút mời, nó quá dài che hết thông tin".

## Quyết định
- Danh sách mời = bạn bè hai chiều cùng khối đang online (5 phút). Lý do: học sinh chỉ được biết ai online trong bạn bè hai chiều (quy tắc riêng tư 01/12, lib/online-db.js).
- Nút Mời: rộng vừa chữ (`client/dau.css` `.dmoirow .btn.sm`).

## Đã xong
- [x] `client/dau.js` dauMoiBan; `client/dau.css`; build lại `public/`
- [x] `npm test` 338/338

## Việc tiếp theo
Thầy xem lại trên điện thoại. Chưa thử trên trình duyệt ở máy (hết chỗ chạy máy chủ thử).

## File liên quan
- `hoc-cung-cherry/client/dau.js`, `hoc-cung-cherry/client/dau.css`, `hoc-cung-cherry/lib/online.js`, `hoc-cung-cherry/lib/online-db.js`
