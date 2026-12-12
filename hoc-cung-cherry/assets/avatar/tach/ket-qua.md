# Avatar a1 đã tách lớp

- [xem-thu.html](xem-thu.html) mở trực tiếp trong trình duyệt. Ba cỡ 200, 88 và 44 px có ảnh gốc để đối chiếu. Các nút **Vui**, **Buồn/sai** và **Nói** tác động lên cả ba cỡ.
- [lop/](lop/) có 9 PNG RGBA 1024×1024. [khop.json](lop/khop.json) ghi điểm xoay và hộp chứa lấy từ vùng có alpha khác 0. Tọa độ tính từ góc trên trái của khung gốc. Đầu và tóc sau xoay quanh (512, 730), thân xoay quanh (512, 1024).
- [web/](web/) có 9 WebP 300×300, xuất ở chất lượng 85.
- [ghep-thu.png](ghep-thu.png) là ảnh ghép mặc định. Chạy `python tach-lop.py` với Pillow, NumPy và SciPy để xuất lại các lớp, ghép và đo sai khác.

Script dùng mặt nạ theo các nét của ảnh gốc. Các vùng da dưới mắt, lông mày và miệng được tô bù từ màu da lân cận. Cổ được kéo lên dưới cằm, phần tóc sau bị che được tô bù. Mắt nhắm và miệng hé cười dùng nét nâu `#3a1a10` vẽ bằng đường cong.

Ảnh ghép khác ít nhất một kênh RGBA ở **11,0512%** điểm ảnh toàn khung. Trên nền `#cfe3ff`, **0,0242%** điểm ảnh toàn khung lệch quá 3 mức màu trên thang 255. Sai khác thấy rõ hơn tập trung ở vài mép tóc, cổ và mí trái. Phần da, tóc và cổ tô bù dùng cho các biên độ nhỏ trong trang xem thử.

Đã mở trang bằng đường dẫn tệp cục bộ trong Edge, kiểm tra tải ảnh, ba nút, chớp mắt tự động và bố cục ở chiều rộng 390 px. Ở màn hẹp, hai ảnh cỡ 200 px xếp dọc để giữ đúng kích thước.
