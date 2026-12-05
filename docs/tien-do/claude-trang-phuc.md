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
- [x] Codex vẽ 11 bộ (ảnh gốc `assets/avatar/tp/<bộ>.webp`)
- [x] Script ghép và kiểm tra 12 nhân vật (132 ảnh, khoảng 6,9 MB, tải riêng từng ảnh khi cần)
  - Đường cắt dưới cằm đặt tay theo từng nhân vật (`CAT`).
  - Da đổi theo tỉ lệ kênh màu, chỉ vùng cùng sắc da nối liền tay chân, để không bắt vải vàng hay kaki.
- [x] Slot tp, cửa hàng thử đồ trên sân khấu. Thiếu ảnh thì hiện thân thường (onerror).
- [x] Test: đủ ảnh 11 bộ x 12 nhân vật; máy chủ chỉ giữ trang phục đã trả quả.
- [ ] Thầy xem trên điện thoại
