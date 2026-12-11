# Tiến độ: Đề xuất màn nhỏ và dạng câu cho từng trạm

- Nhánh: `claude/project-thread-uspf8m`
- Người đang làm: Claude
- Trạng thái: đợt 1 (4 chương mẫu) xong, chờ thầy duyệt.

## Mục tiêu
Trước khi Claude soạn hàng loạt trạm luyện, đề xuất cho mỗi trạm trong khung (`docs/ban-do-tram/khung-tram/kN.md`) các màn nhỏ (`\mannho`, mỗi màn một dạng toán) và dạng câu dùng trong màn, để thầy duyệt. Chưa soạn câu.

## Đã xong
- `docs/ban-do-tram/man-nho/README.md`: luật soạn gom từ các luật đã chốt, khuôn màn 7 câu, kí hiệu dạng câu.
- `man-nho/k6.md`…`k9.md`: Chương I mỗi khối (19 bài, 63 trạm, 210 màn kĩ năng). Toán 9 Bài 2 chép lại màn của mẫu k9-b2.tex.
- `tao-trang.py` + `trang.tpl.html`: sinh trang xem trên điện thoại (đã đăng làm artifact cho thầy).

## Quyết định đã chốt
- Dùng khung trạm PR #184 làm gốc, không lập khung mới (coordinator nhắn 11/12).

## Việc tiếp theo
1. Sửa theo góp ý của thầy.
2. Mở rộng cho các chương còn lại theo thứ tự khối thầy chọn (cùng định dạng dòng `- Tên màn | dạng | cờ | câu mẫu`).
3. Soạn câu `.tex` theo đề xuất đã duyệt (quy trình: memory quy-trinh-soan-tu-dong).

## Bắt đầu từ đâu
Đọc `docs/ban-do-tram/man-nho/README.md`, rồi file khối cần làm.
