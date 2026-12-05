# Tiến độ: claude/san-khau-ca-nguoi (sân khấu che avatar)

Thầy góp ý 05/12/2026: lúc đứng yên, mép sân khấu vẫn che phần lớn avatar. Thầy hỏi: sao không vẽ thêm thân dưới?

## Đã làm
- [x] Codex vẽ thêm thân dưới cho 12 nhân vật (a1..a12). 1024 dòng trên trùng ảnh gốc từng điểm ảnh.
  - Ảnh gốc: `hoc-cung-cherry/assets/avatar/than/aN.webp` (1024x1536, nền trắng).
  - Xuất: `assets/avatar/xuat-than.py` ra `public/avatar/than/aN.webp` (640x840, bỏ vùng trống trên, nền trong suốt).
- [x] `client/ca-nhan.js` `skNguoi` dùng ảnh cả người.
  - Mũ, kính, phụ kiện đặt trong ô vuông `.sk-vg` lùi lên 18,75%, nên tọa độ AVA_NEO vẫn đúng.
- [x] Mép sân khấu mỏng lại: `mep.webp` chỉ còn dải đèn chân và viền rèm. Nhân vật đứng trên sàn, chân sau dải đèn.
- [x] Các kiểu chào giữ như cũ (Bay bổng, Bật cao vẫn nhảy được vì giờ có chân).
- [x] Build, 360/360 test qua. Đã xem ở 390x844: lúc đứng yên và lúc đang nhảy.

## Lần 2 (thầy góp ý: chưa đẹp, chưa cân đối)
- [x] Thân vẽ thêm lần 1 rộng như khung nửa người (vai bằng đầu), chân ngắn. Lần 2: chỉ giữ đầu và cổ (770 dòng trên), Codex vẽ lại từ cổ xuống.
  - Cao khoảng 3 đầu, vai hẹp, chân dài bằng thân. Khung 1024x1800, xuất 640x1025.
- [x] Trên sân khấu, đồ đeo trên thân (mèo trên vai, huy hiệu) kéo vào giữa 30% cho khớp thân hẹp.
- Ghi chú: a4 (xanh nhạt) và a10 (cam hồng) giờ mặc áo phông, ảnh gốc là áo nỉ dài tay. Chờ thầy quyết có vẽ lại không.

## Còn lại
- Avatar tròn ở các chỗ khác (bảng xếp hạng, đầu trang) vẫn dùng ảnh nửa người `/avatar/lon/`, không đổi.
