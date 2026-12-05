# Tiến độ: Đề Chuyên Toán dạng chat với Cherry, xé lẻ từng ý

- Nhánh: `claude/chuyen-toan-chat` · PR: https://github.com/hailinh0409/hoc-cung-Cherry/pull/130
- Người đang làm: Claude · Cập nhật lần cuối: 06/12/2026 (bật cho mọi đề tự luận)
- Trạng thái: xong mã, chờ thầy duyệt PR; kịch bản chưa đẩy lên app thật

## Bắt đầu từ đâu
Đề Chuyên Toán (`khoi = chuyen-toan`) trước đây mở trang đề giấy `tlDeGiay` (`client/app.js`). Giờ: đề có kịch bản `huongdan` → `tlY` (mục lục ý) → `onTuLuanY` (chat một ý, `client/on-tu-luan.js`, gói thành `public/on-tu-luan.js`). Chạy: `cd hoc-cung-cherry && node scripts/build-app.mjs && npm test`.

## Mục tiêu
Thầy (05/12/2026): "Đề tự luận chuyên Toán trên app hiện tại có 1 đề, ta biến nó thành dạng Chat với Cherry được không nhỉ, và có cách nào xé lẻ từng câu ra để đoạn chat đỡ dài không?" → thầy chốt phương án dưới, "làm luôn".

Đề hiện có: **Đề thi chọn HSG Toán 9 tỉnh Ninh Bình 2025–2026** (slug trên app `lopchuyen-toan-de-hsg-ninh-binh-2025-2026`, khu `chuyen-toan`), 5 câu / **16 ý**.

## Quyết định đã chốt với thầy (05/12/2026)
- Xé lẻ **theo ý** (mỗi `\cau{…}` trong `huongdan` là một ý).
- Mở đề → **màn mục lục**; bấm ý nào mở chat riêng ý đó; xong quay về mục lục, ý được ✓ + số ⭐. Em tự chọn thứ tự.
- Tiến độ lưu theo từng ý (`P.otl[đề].y[ý] = {xp,max}`).
- Hình chỉ ghim ở ý có bước được tô trên hình (`\hien`/`\sang`/`\phu`).
- Ý có đáp số (`\dapso`): nhập kết quả, 2 lần thử (+10 / +6), sai thì Cherry dắt.
- Ý chứng minh: "Tớ làm xong ✍️" → **câu chốt** (`\kiemtra` ở bước cuối có câu hỏi), chỉ tính khi đúng **ngay lần đầu** (+10), rồi hiện bài mẫu; "Tớ bí rồi" → Cherry dắt từng bước (tối đa 6 ⭐).
- Quả Cherry vàng khi làm xong cả 16 ý, theo tỉ lệ ⭐ như đề ôn thường.

## Đã xong (đã commit)
- Mã: `otlYs`, `otlFigSteps`, `otlGroups`, `onTuLuanY`, `onTuLuanML` (on-tu-luan.js); `tlY`, gộp tiến độ ý trong `mergeP`, nút ‹ trên cùng về mục lục, popup mở đề báo số ý đã xong (app.js).
- Kịch bản 16 ý: `docs/chuyen-toan/hsg-ninh-binh-2025-2026.tex` (đề kéo từ app + `\begin{huongdan}` mỗi câu). `nap.mjs kiemtra`: 1 hợp lệ, 0 lỗi; 19 khung TikZ dịch được.
- Test `tests/chuyen-toan-y.test.mjs` (4 test). Dữ liệu thử `tests/seed.json`: đề chuyên + học sinh "Học sinh chuyên".
- Công thức dài ở ý 1a và 5.1 tách dòng cho vừa màn 390px.
- Kịch bản 16 ý đã đẩy lên app thật (thầy đồng ý 06/12/2026, `nap.mjs day`): đề vẫn `published`, 17 hình chờ GitHub Actions dịch.
- Thầy chốt 06/12/2026: **mọi đề tự luận** có kịch bản (`egin{huongdan}`) đều mở mục lục ý (`tlCoY` trong app.js), không riêng Chuyên Toán. Đề chưa có kịch bản giữ luồng chat cũ (đề thường) / trang đề giấy (Chuyên Toán). Đề đã làm trọn ở luồng cũ: làm lại theo ý không cộng XP lần nữa. Khung soạn ghi vào skill nap-bai-cho-cherry.

## Cách kiểm tra
- `npm test`: 374/374 qua. `npm run build:cf`: xong. app.html ≈ 998,5 KB (< 1006 KB).
- Chạy thử D1 cục bộ, 390×844:
  - Học sinh: mục lục 16 ý; ý 4.1b chứng minh (câu chốt sai → giải thích, rồi bài mẫu, "Làm tiếp ý 1c"); 1c "Tớ bí rồi" ghim hình, tô vùng; 1.1b nhập 8 → giải thích sai, 64 → +6; ✓ trên mục lục giữ sau tải lại; "Xem đề câu 4" hiện đúng.
  - Giáo viên: popup có Sửa/Cài đặt; mục lục ghi "thầy cô bấm ý nào để xem thử"; mở được chat ý.
  - Đề ôn tự luận lớp 6 (có kịch bản): học sinh thấy mục lục 4 ý, ý a nhập −100 → +10, ✓ ⭐10 trên mục lục; giáo viên thấy dòng "thầy cô bấm ý nào để xem thử". Đề lớp 8 chưa có kịch bản vẫn "Bắt đầu" luồng cũ.
  - Không lỗi JS.

## Việc tiếp theo (cần thầy)
- Gộp PR → GitHub tự triển khai mã.
- Trước khi gộp, đề trên app thật vẫn mở trang đề giấy (chưa có `huongdan`), không vỡ gì.

## Lưu ý cho người tiếp quản
- Đã ghi lên D1 thật đúng một lần: kịch bản đề Ninh Bình (06/12/2026, thầy đồng ý).
- Tiêu đề đề trên app có "2025--2026" (hai gạch, giữ nguyên như đề gốc).
- Chạy thử `luuHinh` sinh file `ngan-hang/hinh/*.svgz` và sửa `danh-muc.json`: không commit mấy file đó.
