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

- [x] Thẻ chuyển vế (hình mẫu `chuyen-ve`, thầy đồng ý làm trong PR này 08/12/2026): `client/chuyenve.js` (→ `public/hm/chuyenve.js`, tải khi bài cần), đọc tham số `chuyenVeFields` + `cvHangTu` trong `lib/latex.js`, dòng trong `client/hinh-mau-bang.js`, `tests/chuyen-ve.test.mjs`, dòng trong bảng trò của `docs/ban-do-tram/quy-tac-gemini.md`. Cú pháp: `\hinhrieng{\hinhmau{chuyen-ve}{pt=2x-7=x+5}}` + `\lamhinh{…}{…}{…}` + `
hac{dung-cho}{…}`. Thẻ ẩn xanh, thẻ số cam; kéo/chạm qua dấu = thì đổi dấu; chuyển thẻ đã đúng vế thì rung + nhắc; xong hiện dòng thu gọn và nghiệm.
- [x] Build giữ chữ Việt nguyên dạng (esbuild `charset: 'utf8'` trong `scripts/build-app.mjs`, `tests/may-cu.test.mjs` hạ cấp lại cũng utf8): app.html 1006,6 → 902 KB. Lý do: thẻ chuyển vế làm app vượt ngân sách 1006 KB; cách này giảm hơn 100 KB, không đổi gì cho học sinh (trang đã khai utf-8).
- [x] Sửa trang xem thử (`scripts/build-xem-thu.mjs`): thiếu `client/noiy.js` nên khung chạy thử trắng trơn (lỗi có từ trước); thêm cả `client/chuyenve.js`.

## Đang làm dở
- Không có.

## Việc tiếp theo
PR không có bản xem trước (app chạy trên Cloudflare, thầy gộp vào main thì GitHub Actions tự đưa lên). Muốn xem trước khi gộp: chạy trên máy `npm run db:local`, `npm run preview` (localhost:8787), vào một trạm nghe âm mới. Thẻ chuyển vế chưa có trong bài nào: cần Gemini/Claude thêm vào bài Toán 7 Bài 4 (chuyển vế) hoặc Toán 8 phương trình bậc nhất, theo dòng `chuyen-ve` trong `docs/ban-do-tram/quy-tac-gemini.md`. Sau đó: âm nhấc/khớp riêng cho thẻ (hiện dùng âm chạm chung), bảng màu khái niệm trong cú pháp soạn, bộ đồ vật SVG.

## Còn lại
- [x] Bước mã 1: bộ âm mới + phông (màn bản đồ)
- [x] Bước mã 2a: thẻ chuyển vế kéo được
- [ ] Bước mã 2b: đưa thẻ chuyển vế vào bài thật; bảng màu khái niệm trong cú pháp soạn
- [ ] Bước mã 3: bộ ~30 đồ vật SVG (`public/vat/`)
- [ ] Học thử một trạm mỗi khối

## File liên quan
- `docs/choi-ma-hoc/phuong-an.md`
- `docs/choi-ma-hoc/thu/index.html`
- `hoc-cung-cherry/client/fx.js` (âm hiện tại)
- `hoc-cung-cherry/client/head.html` (phông, biến `--nd-phong`)
- `hoc-cung-cherry/client/chat.css` (chỗ dùng `--nd-phong`)

## Cách kiểm tra
Thẻ chuyển vế: `node scripts/build-xem-thu.mjs`, mở `xem-thu/index.html` qua máy chủ tĩnh, dán khối `egin{baichat}…\hinhrieng{\hinhmau{chuyen-ve}{pt=2x-7=x+5}}\lamhinh{…}{…}{…}…\end{baichat}`, Chạy thử. Đã thử ở 390 px: chạm +2x thì nhắc, kéo −7 sang phải thành +7, kéo +x sang trái thành −x, Kiểm tra hiện Nghiệm: x = 12. `npm test` 392 đạt; app.html 901,9 KB.
Bộ âm: trong app nạp `/am-ban-do.js`: `AMBD.on()` sai ở màn đăng nhập và bài Bài mẫu tự luận, đúng ở `#theory`; bóng thoại 9 chữ kêu 9 âm tiết; tên âm lạ thì kêu âm cũ.
Phông theo màn: đo trong app (390×844): lý thuyết trạm Nunito 600, câu lấy sao (bd-choi) Nunito, Ôn tập/Thi đấu/Bài mẫu tự luận LM Sans 400.
Đổi phông: `node scripts/build-app.mjs` + `npm test` (387 đạt); app.html 1 029 501 byte (1005,4 KB; ngân sách test 1006 KB): còn ~0,6 KB, tính năng mới phải tách file riêng (dưới 1005 KB); dựng màn bài mẫu trong app ở 390×844: bong bóng, phương án, phản hồi, thẻ hiện Nunito 600, đủ dấu. Chưa đăng nhập được bằng tài khoản thử trên `next dev` FAKE_DB nên chưa xem bài thật.
Mở trang thử trên điện thoại, bật loa, bấm từng nút Cũ/Mới. Đã chạy thử ở cỡ 375×812, sáng và tối: không tràn ngang, không lỗi, thẻ chuyển vế và bánh 3/8 chạy đúng.

## Lưu ý cho người tiếp quản
- `app.html` phải dưới 1005 KB: âm sinh bằng mã, không gói file âm vào `app.html`.
- iPhone: AudioContext chỉ mở sau lần chạm đầu; rung (`navigator.vibrate`) không có trên iPhone.

08/12/2026, xem trên bản Cloudflare chạy ở máy (`npm run db:local`, `npm run build:cf`, `wrangler dev`): đăng nhập Học sinh thử, Toán khối 6, trạm 1: lời Cherry hiện Nunito 600, âm bản đồ đã tải và đang bật (AMBD.on() = true). `npm run build:cf` chạy được.

08/12/2026, bản chạy thử cho thầy trên artifact: https://claude.ai/artifact/MMBPJjR7M94cWVtej5wF8Y (dựng bằng `node scripts/build-app.mjs && node scripts/build-artifact.mjs <thư mục bài thử>`; khối 7 Bài 1 thay bằng bài thử "Chơi thử: thẻ chuyển vế", chỉ có trong artifact, không vào ngân hàng bài). Sửa scripts/build-artifact.mjs cho chạy lại được (thiếu hình mẫu tách, avatar, lib/cherry-vang.js).
