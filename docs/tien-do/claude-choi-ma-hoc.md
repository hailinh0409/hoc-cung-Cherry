# Tiến độ: Chơi mà học (âm thanh, chữ, hình cho lớp 6–9)

- Nhánh: `claude/choi-ma-hoc` · PR: (xem PR nháp của nhánh)
- Người đang làm: Claude · Cập nhật lần cuối: 08/12/2026
- Trạng thái: đã đổi phông chữ đọc sang Nunito; chờ thầy chốt 2 câu còn lại (Cherry líu lo, âm thu sẵn)

## Bắt đầu từ đâu
Đã đổi phông chữ đọc trong bài sang Nunito (mã app). Bộ âm mới chưa làm. Đọc `docs/choi-ma-hoc/phuong-an.md`, mở `docs/choi-ma-hoc/thu/index.html` (cần máy chủ tĩnh, ví dụ `python -m http.server -d docs/choi-ma-hoc/thu`) để nghe âm.

## Mục tiêu
Thầy (08/12/2026): "Phải để học sinh thấy rằng mình đang vừa học vừa chơi chứ không phải đang ngồi học. Phần chữ, phần công thức, phần hình ảnh đều khiến các em nghĩ rằng mình đang chơi và kiến thức sẽ ngấm dần, chứ không phải đang đọc một cuốn sách giáo khoa được số hóa." Nghiên cứu: 1. Âm thanh; 2. Phông chữ + ảnh minh họa; 3. Tối giản để triển khai cho lớp 6–9.

## Quyết định đã chốt với thầy
- 08/12/2026: thầy chốt **đổi chữ đọc trong bài sang Nunito** (thay LM Sans chốt 01/12/2026). Nét thường 600, chữ đậm 800 ở màn theo bước.

## Đã xong (đã commit)
- [x] Tài liệu phương án — `docs/choi-ma-hoc/phuong-an.md`
- [x] Trang nghe-nhìn thử (âm cũ/mới, âm đúng leo thang, Cherry líu lo, phông trước/sau, thẻ chuyển vế, bánh phân số) — `docs/choi-ma-hoc/thu/index.html`; bản trên mạng https://claude.ai/artifact/XbZoft6BFoNREDm4S6GacZ

- [x] Đổi phông chữ đọc sang Nunito 600: `client/head.html` (`--nd-phong`, bỏ @font-face LM Sans), `client/chat.css`, `client/app2.css`, `client/bac-thang.js` (400 → 600), `client/hinhmau.js` (nhãn hình), `client/tai-truoc.js` (chờ Nunito), `scripts/build-artifact.mjs`, `lib/vua-man.js` (kiTu 9,4 → 9,9: Nunito 600 20px đo 9,17 px + 8%); xóa `public/phong/lmsans-*.woff2`

## Đang làm dở
- Không có.

## Việc tiếp theo
Chờ thầy trả lời 3 câu cuối `phuong-an.md`. Sau đó Bước mã 1: thay bộ âm trong `hoc-cung-cherry/client/fx.js` bằng hàm `note`/`noise` và bảng `NEW` của trang thử (giữ tên `sfx.*` cũ để không phải sửa nơi gọi; thêm `sfx.dung(chuoi)`), thêm Cherry líu lo khi bóng thoại hiện.

## Còn lại
- [ ] Bước mã 1: bộ âm mới (0 KB thêm); phông đã xong
- [ ] Bước mã 2: thẻ công thức một dòng kéo được, bảng màu khái niệm trong cú pháp soạn
- [ ] Bước mã 3: bộ ~30 đồ vật SVG (`public/vat/`)
- [ ] Học thử một trạm mỗi khối

## File liên quan
- `docs/choi-ma-hoc/phuong-an.md`
- `docs/choi-ma-hoc/thu/index.html`
- `hoc-cung-cherry/client/fx.js` (âm hiện tại)
- `hoc-cung-cherry/client/head.html` (phông, biến `--nd-phong`)
- `hoc-cung-cherry/client/chat.css` (chỗ dùng `--nd-phong`)

## Cách kiểm tra
Đổi phông: `node scripts/build-app.mjs` + `npm test` (387 đạt); app.html 1 027 356 byte (dưới 1005 KB); dựng màn bài mẫu trong app ở 390×844: bong bóng, phương án, phản hồi, thẻ hiện Nunito 600, đủ dấu. Chưa đăng nhập được bằng tài khoản thử trên `next dev` FAKE_DB nên chưa xem bài thật; thầy xem trên bản xem trước Vercel của PR.
Mở trang thử trên điện thoại, bật loa, bấm từng nút Cũ/Mới. Đã chạy thử ở cỡ 375×812, sáng và tối: không tràn ngang, không lỗi, thẻ chuyển vế và bánh 3/8 chạy đúng.

## Lưu ý cho người tiếp quản
- `app.html` phải dưới 1005 KB: âm sinh bằng mã, không gói file âm vào `app.html`.
- iPhone: AudioContext chỉ mở sau lần chạm đầu; rung (`navigator.vibrate`) không có trên iPhone.
