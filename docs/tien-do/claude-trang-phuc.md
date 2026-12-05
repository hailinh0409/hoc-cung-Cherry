# Tiến độ: claude/trang-phuc (trang phục trong cửa hàng)

Thầy yêu cầu 05/12/2026: thêm trang phục, quần áo, váy vào cửa hàng và thử lên các avatar.
Nhánh này nối tiếp claude/san-khau-ca-nguoi (PR #124: nhân vật cả người trên sân khấu).

## Cách làm
- Mỗi món là một bộ trọn (áo + quần/váy + giày), vì ảnh sinh ra lệch tay chân giữa các lần vẽ, áo và quần vẽ riêng sẽ không khớp.
- Codex vẽ mỗi bộ một lần, trên đầu nhân vật a9 và theo dáng thân a9 (`scratchpad/tp`, câu lệnh trong `assets/avatar/tp/cau-lenh.txt`).
- Script ghép (`assets/avatar/xuat-trang-phuc.py`) tạo ảnh cả người cho từng nhân vật:
  - lấy đầu nhân vật cắt dưới cằm, đặt lên bộ đồ;
  - đổi màu da cổ, tay, chân theo da nhân vật;
  - giữ tóc dài (tóc dưới cằm lấy từ ảnh thân của nhân vật).
- Ra `public/avatar/tp/<bộ>-aN.webp`, cùng khung với `public/avatar/than/aN.webp`.
- Slot mới `tp` (Trang phục) trong `client/items.js`. Cửa hàng: thử đồ trên sân khấu.

## Việc
- [ ] Codex vẽ 11 bộ
- [ ] Script ghép + kiểm tra 12 nhân vật
- [ ] Slot tp, cửa hàng thử đồ, sân khấu dùng ảnh trang phục
- [ ] Test, xem thử 390x844, PR
