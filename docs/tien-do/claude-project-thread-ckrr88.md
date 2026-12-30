# Tiến độ: Soạn lại Toán 7 Chương I–II (Bài 1–7) theo màn nhỏ

- Nhánh: `claude/project-thread-ckrr88`
- Người đang làm: Claude · Cập nhật lần cuối: 30/12/2026
- Trạng thái: đã lên app, chờ hình và chờ gộp PR

## Bắt đầu từ đâu
Bài đã xong là file `hoc-cung-cherry/ngan-hang/tram-luyen/lop7/k7-bN.tex`. Kiểm tra: `cd hoc-cung-cherry && node scripts/kiem-tram.mjs ngan-hang/tram-luyen/lop7/k7-b1.tex`.

## Mục tiêu
Thầy (30/12/2026): "Mở các thread song song để soạn lại các màn cho lớp 6 và lớp 7". Luồng này lo k7-b1 đến k7-b7.

## Quyết định đã chốt với thầy
- 13/12: Toán 7 ghi đè bài cũ khi soát xong, giữ bản cũ để hoàn tác.
- Luật màn nhỏ: `docs/ban-do-tram/man-nho/README.md`.

## Đã xong (đã commit)
- [x] Bài 1–7: file `k7-b1.tex` đến `k7-b7.tex`
- [x] Soát tự động mọi bộ tham số (đáp số, bẫy, thẻ nhiễu, hệ thức trong lời giải), dịch thử 36 bản hình trục số
- [x] Dựng thử 3672 công thức và mọi câu trong app cục bộ (màn 360 px): không tràn, không thiếu hình; 36 hình dịch được bằng công cụ của app
- [x] 30/12 thầy chốt: bài mới soát xong thì giao luôn cho học sinh, khi hình đã hiện đủ

- [x] 30/12: ghi đè 7 bài đang giao trên D1 (bản cũ ở `ban_truoc`), 0 lỗi, 631 câu. Slug: `lop7-b1-tap-hop-cac-so-huu-ti`, `lop7-b2-cong-tru-nhan-chia-so-huu-ti`, `lop7-b3-luy-thua-so-huu-ti`, `lop7-b4-thu-tu-phep-tinh-chuyen-ve`, `lop7-b5-lam-quen-voi-so-thap-phan-vo-han-tuan-hoan`, `lop7-b6-so-vo-ti-can-bac-hai-so-hoc`, `lop7-b7-tap-hop-cac-so-thuc`

## Còn lại
- [ ] Hình của Bài 6 (4) và Bài 7 (3) chờ workflow `tu-dich-hinh`; Bài 1 đã đủ 29 hình lúc 11:17. Đừng bấm chạy thêm khi còn lượt đang chờ (lượt chờ sẽ bị huỷ).

## Lưu ý cho người tiếp quản
Cảnh báo "câu Đúng/Sai nên có đúng 4 ý" là cố ý: luật màn nhỏ cho tối đa 2 ý.
Bài 4 và Bài 7 là bài cuối chương nên không có rương.
Màn nhỏ Chương II theo bản nháp ở project files `man-nho/k7-nhap-chuong2-10.md`; chưa chép vào `man-nho/k7.md` để tránh xung đột với các luồng soạn chương khác.
