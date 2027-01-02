# Avatar a1 cả người trên sân khấu

Mở [xem-thu.html](xem-thu.html) qua máy chủ tĩnh. Từ thư mục gốc kho, chạy `python -m http.server 8765` rồi mở [trang xem thử](http://localhost:8765/hoc-cung-cherry/assets/avatar/tach/ca-nguoi/xem-thu.html). Chọn **Đồng phục** hoặc **Áo dài**, rồi bấm một trong năm nút chào. Mỗi cảnh có ảnh đang chuyển động cạnh ảnh tĩnh hiện dùng trong app.

- [lop/khop.json](lop/khop.json) ghi điểm xoay và thứ tự ghép. [lop/dong-phuc/](lop/dong-phuc/) và [lop/ao-dai/](lop/ao-dai/) chứa PNG 1024×1800. Tay trái/phải tính theo phía của Cherry. Áo dài có thêm lớp tà trước.
- [web/dong-phuc/](web/dong-phuc/) và [web/ao-dai/](web/ao-dai/) chứa WebP thân 640×1125, chất lượng 85. Trang thử dùng các WebP này và dùng chung ảnh đầu trong [../lop/](../lop/).
- [ghep-dong-phuc.png](ghep-dong-phuc.png) và [ghep-ao-dai.png](ghep-ao-dai.png) là ảnh ghép ở tư thế đứng thẳng. [kiem-tra/](kiem-tra/) chứa ảnh Edge ở các điểm dừng của năm kiểu chào, hai đầu nhịp vẫy, tư thế hạ người và ảnh sân khấu.

Chạy `python -B tach-than.py` trong thư mục này với Pillow, NumPy và SciPy để xuất lại. Script bám theo nét gốc, đắp phần cổ, thân và chân bị che, rồi chồng mép tại vai và khuỷu. [ghep_trang_phuc.py](ghep_trang_phuc.py) dùng lại cách ghép và đổi da của script trang phục. Bản chép giữ nguyên khung và sửa thao tác xóa alpha ở phía trên đường cắt để mép tóc a1 không lẫn đầu a9.

## Kết quả kiểm tra

Sai khác được tính trên nền `#cfe3ff`, khi ít nhất một kênh RGB lệch hơn 8 mức trên thang 255. Ảnh đối chiếu của áo dài là ảnh ghép a1 ở khung gốc sau khi sửa alpha.

| Bộ đồ | Điểm ảnh lệch trong toàn khung | Trong vùng nhân vật | WebP thân |
| --- | ---: | ---: | ---: |
| Đồng phục | 0,1281% | 0,4547% | 50,8 KiB |
| Áo dài | 0,1222% | 0,4155% | 53,5 KiB |

Đã bấm đủ năm nút trên cả hai bộ trong Edge. Mỗi lượt về đứng yên, chớp mắt tự động và khi bật giảm chuyển động thì các lớp đứng yên. Đã kiểm tra bố cục ở 390 px. Nhịp khung hình của trình duyệt trong một lượt **Giơ tay reo** đo được 60,0 fps.

Đã xem 14 ảnh chụp tư thế dừng trên nền trơn và không thấy khe xuyên nền ở vai, khuỷu hoặc cổ. Khi phóng lớn vẫn thấy nét nối ở nách và đường viền tà áo dài đậm hơn ở đoạn tô bù. Có thể dừng ở một điểm để xem lại qua tham số URL, ví dụ `?bo=ao-dai&pose=vay&ms=489`.

## Mở rộng cho 12 bạn

Tách các mảnh của mỗi bộ một lần trên mẫu a9 và lưu mặt nạ da cho cổ, bàn tay và chân. Áp dụng tỉ lệ màu da của `xuat-trang-phuc.py` trên các mảnh đó, gồm cả vùng da tô bù. Dùng các lớp đầu của từng bạn, đặt lại điểm xoay theo cằm và kiểm tra vùng cổ chồng lên đầu. Với bạn tóc dài, tách riêng phần tóc sau vai rồi ghép theo lớp, kiểm tra lại ở tư thế giơ hai tay và nghiêng đầu.
