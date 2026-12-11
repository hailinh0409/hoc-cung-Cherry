# Tiến độ: Đề xuất màn nhỏ và dạng câu cho từng trạm

- Nhánh: `claude/project-thread-uspf8m`
- Người đang làm: Claude
- Trạng thái: Chương I Toán 6–8 + đủ 10 chương Toán 9 xong, chờ thầy duyệt.

## Mục tiêu
Trước khi Claude soạn hàng loạt trạm luyện, đề xuất cho mỗi trạm trong khung (`docs/ban-do-tram/khung-tram/kN.md`) các màn nhỏ (`\mannho`, mỗi màn một dạng toán) và dạng câu dùng trong màn, để thầy duyệt. Chưa soạn câu.

## Đã xong
- `docs/ban-do-tram/man-nho/README.md`: luật soạn gom từ các luật đã chốt, khuôn màn 7 câu, kí hiệu dạng câu.
- `man-nho/k6.md`…`k9.md`: Chương I mỗi khối (19 bài, 63 trạm, 210 màn kĩ năng). Toán 9 Bài 2 chép lại màn của mẫu k9-b2.tex.
- `tao-trang.py` + `trang.tpl.html`: sinh trang xem trên điện thoại (đã đăng làm artifact cho thầy).

## Quyết định đã chốt
- Thầy chọn 11/12: mở rộng Toán 9 trước (đã làm đủ Chương II–X), rồi mới tới khối khác.
- Dùng khung trạm PR #184 làm gốc, không lập khung mới (coordinator nhắn 11/12).

- Thầy góp ý 11/12: sát đề HK1 và vào 10, nhưng đề 80% tự luận nên chỉ lấy bước kĩ năng thành câu ngắn; app luyện kĩ năng, phản xạ, hiểu bài; trình bày tự luận đã có mục Luyện tập. Đã thêm 19 màn 📝 + trạm k9-b9 T4.

## Việc tiếp theo
1. Sửa theo góp ý của thầy.
2. Mở rộng các chương còn lại của Toán 6–8 (thầy chưa chọn thứ tự giữa 6, 7, 8) (cùng định dạng dòng `- Tên màn | dạng | cờ | câu mẫu`).
3. Soạn câu `.tex` theo đề xuất đã duyệt (quy trình: memory quy-trinh-soan-tu-dong).

## Bắt đầu từ đâu
Đọc `docs/ban-do-tram/man-nho/README.md`, rồi file khối cần làm.
