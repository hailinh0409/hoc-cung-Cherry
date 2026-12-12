# Tiến độ: Tách avatar thành bộ phận để làm hoạt ảnh (thử với a1)

- Nhánh: `claude/avatar-tach-lop` · PR: (nháp)
- Người đang làm: Claude (chỉ đạo, duyệt) · Codex (viết mã, tách ảnh) · Cập nhật lần cuối: 07/12/2026
- Trạng thái: xong bản thử cả người a1, chờ thầy duyệt

## Bắt đầu từ đâu
Bản thử nằm trọn trong `hoc-cung-cherry/assets/avatar/tach/`, chưa đụng vào app. Mở `xem-thu.html` qua máy chủ tĩnh (`python -m http.server -d hoc-cung-cherry/assets/avatar/tach`) để xem. Chạy lại việc tách: `python tach-lop.py` (Pillow, NumPy, SciPy).

## Mục tiêu
Thầy: "Avatar trong trang cá nhân đang vẽ nguyên khối. Muốn tách nhỏ các phần cơ thể để làm hoạt ảnh. Gọi Codex làm thử với 1 avatar."

## Đã xong (đã commit)
- [x] Đề cho Codex: `tach/de-codex.txt`
- [x] 9 lớp PNG 1024 (`tach/lop/`): toc-sau, than, dau, long-may, mat-mo, mat-nham, mieng-cuoi, mieng-mo, toc-truoc; điểm xoay `lop/khop.json` (đầu xoay quanh 512,730)
- [x] 9 lớp WebP 300×300 (`tach/web/`, tổng ~48 KB; ảnh a1 nguyên khối 10,6 KB)
- [x] Trang thử `tach/xem-thu.html`: thở, chớp mắt ngẫu nhiên, nút Vui / Buồn-sai / Nói, 3 cỡ 200/88/44 px cạnh ảnh gốc
- [x] Ghép lại so với gốc (`ghep-thu.png`): 0,02% điểm ảnh lệch thấy được

## Việc tiếp theo
- Thầy xem và chốt: biên độ chuyển động, có cần thêm tay/vẫy tay không, các biểu cảm nào dùng ở đâu trong app.
- Nếu ổn: chạy cùng script/đề cho 11 bạn còn lại (a2–a12), rồi mới tích hợp vào `client/avatar-anh.js` (chỉ dùng hoạt ảnh ở cỡ lớn, ví dụ trang cá nhân; cỡ nhỏ vẫn dùng ảnh nguyên khối cho nhẹ).
- Đồ mặc (mũ, kính) đang đặt theo neo đầu/mắt: khi đầu chuyển động phải gắn mũ/kính vào cùng nhóm xoay với đầu.

## Còn lại
- [ ] Gộp 9 lớp thành 1 ảnh sprite để giảm số lần tải
- [ ] Làm 11 bạn còn lại
- [ ] Tích hợp vào app, chạy kiểm tra AGENTS.md mục 3

## File liên quan
- `hoc-cung-cherry/assets/avatar/tach/` (toàn bộ bản thử)
- `hoc-cung-cherry/client/avatar-anh.js` (chỗ sẽ tích hợp)

## Cách kiểm tra
Đã mở `xem-thu.html` trong trình duyệt, bấm cả 3 nút, xem chớp mắt; không lỗi console.

## Lưu ý cho người tiếp quản
- Ảnh gốc 1024 ở `assets/avatar/a1.webp`; ảnh trong app là `public/avatar/a1.webp` 300×300.
- Lớp `dau` có phần trán bị cắt theo tóc mái: chỉ xoay nhỏ (±2–8°) thì không lộ; xoay lớn cần vẽ bù trán.

## Cập nhật 07/12/2026: thầy chọn giữ CẢ NGƯỜI (trang phục cần cả người)
- [x] Codex tách thân cả người a1 cho 2 bộ: đồng phục và áo dài (`assets/avatar/tach/ca-nguoi/`): mình, chân, tay trái, bắp tay phải + cẳng tay phải, tà trước (áo dài). Đầu dùng lại lớp đầu a1.
- [x] Trang thử `ca-nguoi/xem-thu.html` trên sân khấu thật (bờ biển, đêm sao): thở, đung đưa tay, chớp mắt; 5 kiểu chào Vẫy tay, Gật đầu cười, Giơ tay reo, Nghiêng đầu nháy mắt, Nhún người. Dừng hình: `?bo=ao-dai&pose=vay&ms=489`.
- [x] Claude soi lúc tay giơ cao nhất/đầu nghiêng nhất cả 2 bộ: không hở vai, khuỷu, cổ. Ảnh: `docs/trang-ca-nhan/y-tuong-ca-tinh/a1-ca-nguoi-hoat-anh.jpg`.
- Thân mỗi bộ ~51–54 KB WebP (ảnh cả người tĩnh hiện tại ~ 30–40 KB).
- Phương án nửa người (`docs/trang-ca-nhan/phuong-an-san-khau.md`) BỎ.

### Việc tiếp theo
- Thầy duyệt bản thử cả người.
- Mở rộng: tách thân mỗi bộ trang phục MỘT lần trên mẫu a9, đổi màu da + ghép đầu cho 12 bạn như `xuat-trang-phuc.py` (cách làm ở `ca-nguoi/ket-qua.md`). Tóc dài (a5, a7…) cần tách phần tóc sau vai.
- Rồi sửa `skNguoi`/CSS trong `client/ca-nhan.js`, đổi 6 kiểu chào cũ (giữ số 0..5 của `P.sk.chao`), bỏ Xoay vòng.
