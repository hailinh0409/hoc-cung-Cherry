# Phương án sửa sân khấu trang cá nhân (07/12/2026, chờ thầy chốt)

![hiện tại và phương án](y-tuong-ca-tinh/phuong-an-nua-nguoi.jpg)

Mô phỏng chạy được: `docs/trang-ca-nhan/phuong-an-san-khau.html` (mở qua máy chủ tĩnh ở gốc kho).

## Vì sao đang kỳ cục
1. **Mặt quá nhỏ.** Ảnh cả người cao ~3 đầu, đặt trong khung rộng 45% sân khấu, nên mặt chỉ còn khoảng 1/8 chiều ngang. Biểu cảm (thứ trẻ nhìn vào) gần như mất.
2. **Chuyển động nguyên khối.** Cả tấm ảnh bị co dãn (`skTho`, Rung rinh, Nhún nhảy), nên mặt bị bóp dẹt. Kiểu chào Xoay vòng (`rotateY`) làm lộ nhân vật là tấm bìa phẳng. Lắc lư xoay cả người quanh bàn chân.
3. **Đứng thẳng đơ.** Tay buông, chân thẳng; người đứng trơ giữa sân khấu, đạo cụ to ngang người.

## Phương án đề xuất: nửa người to, tách lớp
- Nhân vật **nửa người** (đầu + vai), rộng ~66% sân khấu, đáy thân khuất sau mép sân khấu. Mặt to gần gấp đôi.
- Dùng **rig tách lớp** (PR #142): chỉ đầu, mắt, miệng, tóc cử động; thân giữ nguyên hình, không bóp méo.
- Đứng yên: thở nhẹ, đầu lắc lư ±2°, chớp mắt ngẫu nhiên.
- **Kiểu chào** đổi sang biểu cảm, giữ nguyên số lưu `P.sk.chao` 0..5 (máy chủ không đổi):
  | Số | Cũ | Mới |
  |---|---|---|
  | 0 | Nhún nhảy | Gật đầu cười (gật nảy 2 lần, miệng mở) |
  | 1 | Lắc lư | Nghiêng đầu (nghiêng sang bên, nháy một mắt) |
  | 2 | Bay bổng | Ngạc nhiên (mắt to, miệng tròn, đầu ngửa nhẹ) |
  | 3 | Xoay vòng | Lắc đầu tinh nghịch (lắc trái phải, cười) |
  | 4 | Rung rinh | Cười híp mắt (mắt nhắm ^^, miệng mở) |
  | 5 | Bật cao | Nhún vai vui (vai nảy lên, đầu nảy theo) |
- **Đồ đội** (mũ, kính, kẹp): gắn vào nhóm đầu, xoay cùng đầu. Đồ trên thân (mèo vai, huy hiệu): gắn vào thân.
- **Trang phục** (11 bộ × 12 bạn, PR #129): không phải vẽ lại. Lấy phần trên của ảnh trang phục đã có (thân cắt ngang ngực) làm lớp thân; đầu vẫn là rig.
- Ở mọi chỗ cỡ nhỏ (bảng xếp hạng, bạn bè, thanh dưới): giữ avatar tròn nguyên khối như hiện nay.

## Các bước làm (sau khi thầy chốt)
1. Codex tách lớp 11 bạn còn lại theo đúng script/đề của a1 (`assets/avatar/tach/`), thêm 2 lớp biểu cảm còn thiếu (mắt tròn ngạc nhiên, miệng tròn).
2. Cắt lớp thân từ ảnh trang phục cho 12 bạn × 11 bộ (script, không cần vẽ).
3. Sửa `skNguoi` và CSS trong `client/ca-nhan.js`: dựng nhân vật từ lớp, bỏ các keyframe co dãn cả người, thêm 6 biểu cảm.
4. Thử trên khung điện thoại 390×844 (trang của em, trang bạn, Chỉnh sân khấu, Cửa hàng mục Trang phục/Cảnh/Đạo cụ).

## Thầy cần chốt
- Nửa người (đề xuất) hay giữ cả người nhưng làm rig cả tay chân (tốn gấp nhiều lần: 12 bạn × 11 bộ trang phục đều phải tách tay chân)?
- Bảng đổi kiểu chào ở trên có được không?
