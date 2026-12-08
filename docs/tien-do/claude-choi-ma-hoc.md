# Tiến độ: Chơi mà học (âm thanh, chữ, hình cho lớp 6–9)

- Nhánh: `claude/choi-ma-hoc` · PR: (xem PR nháp của nhánh)
- Người đang làm: Claude · Cập nhật lần cuối: 08/12/2026
- Trạng thái: đã đổi phông chữ đọc sang Nunito; chờ thầy chốt 2 câu còn lại (Cherry líu lo, âm thu sẵn)

## Bắt đầu từ đâu
Chữ đọc ở màn bản đồ đã là Nunito; Ôn tập, Tự luận, Thi đấu giữ LM Sans. Bộ âm mới chưa làm. Đọc `docs/choi-ma-hoc/phuong-an.md`, mở `docs/choi-ma-hoc/thu/index.html` (cần máy chủ tĩnh, ví dụ `python -m http.server -d docs/choi-ma-hoc/thu`) để nghe âm.

## Mục tiêu
Thầy (08/12/2026): "Phải để học sinh thấy rằng mình đang vừa học vừa chơi chứ không phải đang ngồi học. Phần chữ, phần công thức, phần hình ảnh đều khiến các em nghĩ rằng mình đang chơi và kiến thức sẽ ngấm dần, chứ không phải đang đọc một cuốn sách giáo khoa được số hóa." Nghiên cứu: 1. Âm thanh; 2. Phông chữ + ảnh minh họa; 3. Tối giản để triển khai cho lớp 6–9.

## Quyết định đã chốt với thầy
- 08/12/2026: thầy chốt **đổi chữ đọc sang Nunito** (thay LM Sans chốt 01/12/2026). Nét thường 600, chữ đậm 800.
- 08/12/2026: thầy **giữ tiếng Cherry líu lo**. Câu âm thu sẵn (CC0) thầy chưa trả lời: tạm chỉ dùng âm sinh bằng mã.
- 08/12/2026: thầy chốt **mọi thay đổi hiệu ứng, âm thanh, phông chỉ áp dụng cho màn bản đồ**. Câu hỏi Ôn tập, Tự luận, Thi đấu giữ nguyên phông cũ (LM Sans) vì soạn bằng LaTeX. Áp dụng cả cho bộ âm mới sau này.

## Đã xong (đã commit)
- [x] Tài liệu phương án — `docs/choi-ma-hoc/phuong-an.md`
- [x] Trang nghe-nhìn thử (âm cũ/mới, âm đúng leo thang, Cherry líu lo, phông trước/sau, thẻ chuyển vế, bánh phân số) — `docs/choi-ma-hoc/thu/index.html`; bản trên mạng https://claude.ai/artifact/XbZoft6BFoNREDm4S6GacZ

- [x] Phông theo màn: mặc định LM Sans 400 (`--nd-phong`, `--nd-net`, `--nd-dam` trong `client/head.html`); Nunito 600/800 chỉ ở `#theory` (trừ bài tự luận Bài mẫu: `bmShow` gắn `.nd-latex`) và `#play.bd-choi` (`newG` gắn khi mode `'man'` = câu lấy sao trong trạm). Ôn tập (`de`), Thi đấu (`rank`), Ôn cuối chủ đề (`cc`), Làm lại câu sai (`so`), Câu đã lưu (`one`) giữ LM Sans.
- [x] (bản đầu, đã thu hẹp như trên) Đổi phông chữ đọc sang Nunito 600: `client/head.html` (`--nd-phong`, bỏ @font-face LM Sans), `client/chat.css`, `client/app2.css`, `client/bac-thang.js` (400 → 600), `client/hinhmau.js` (nhãn hình), `client/tai-truoc.js` (chờ Nunito), `scripts/build-artifact.mjs`, `lib/vua-man.js` (kiTu 9,4 → 9,9: Nunito 600 20px đo 9,17 px + 8%); (file LM Sans đã khôi phục, vẫn cần cho Ôn tập/Thi đấu)

- [x] Bộ âm màn bản đồ: `client/am-ban-do.js` → `public/am-ban-do.js` (3,7 KB, tải khi bản đồ hiện: `loadAM` trong `client/fx.js`, gọi ở `journey`). `fx.js` bọc mọi `sfx.*`: ở `#theory` (không `.nd-latex`) hoặc `#play.bd-choi` thì gọi `AMBD.p`, nơi khác âm cũ. Có: đúng cao dần theo chuỗi, sai mềm, rung Android, nhạc xong lượt/trạm, Cherry líu lo (MutationObserver theo `.mb-sayin`, `.bt-bub`, `.chat-bubble`).

## Đang làm dở
- Không có.

## Việc tiếp theo
Thầy nghe thử trên bản xem trước Vercel (vào một trạm, bật loa). Sau đó Bước mã 2: thẻ công thức một dòng kéo được (chỉ màn bản đồ), âm nhấc/khớp thẻ đã có sẵn trong trang thử.

## Còn lại
- [x] Bước mã 1: bộ âm mới + phông (màn bản đồ)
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
Bộ âm: trong app nạp `/am-ban-do.js`: `AMBD.on()` sai ở màn đăng nhập và bài Bài mẫu tự luận, đúng ở `#theory`; bóng thoại 9 chữ kêu 9 âm tiết; tên âm lạ thì kêu âm cũ.
Phông theo màn: đo trong app (390×844): lý thuyết trạm Nunito 600, câu lấy sao (bd-choi) Nunito, Ôn tập/Thi đấu/Bài mẫu tự luận LM Sans 400.
Đổi phông: `node scripts/build-app.mjs` + `npm test` (387 đạt); app.html 1 029 501 byte (1005,4 KB; ngân sách test 1006 KB): còn ~0,6 KB, tính năng mới phải tách file riêng (dưới 1005 KB); dựng màn bài mẫu trong app ở 390×844: bong bóng, phương án, phản hồi, thẻ hiện Nunito 600, đủ dấu. Chưa đăng nhập được bằng tài khoản thử trên `next dev` FAKE_DB nên chưa xem bài thật; thầy xem trên bản xem trước Vercel của PR.
Mở trang thử trên điện thoại, bật loa, bấm từng nút Cũ/Mới. Đã chạy thử ở cỡ 375×812, sáng và tối: không tràn ngang, không lỗi, thẻ chuyển vế và bánh 3/8 chạy đúng.

## Lưu ý cho người tiếp quản
- `app.html` phải dưới 1005 KB: âm sinh bằng mã, không gói file âm vào `app.html`.
- iPhone: AudioContext chỉ mở sau lần chạm đầu; rung (`navigator.vibrate`) không có trên iPhone.
