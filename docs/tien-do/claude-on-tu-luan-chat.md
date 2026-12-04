# Tiến độ: Đề ôn tự luận dạng chat cùng Cherry (bản thử TL1 Câu 1)

- Nhánh: `claude/on-tu-luan-chat` · PR: #114
- Người đang làm: Claude · Cập nhật lần cuối: 04/12/2026
- Trạng thái: bản thử xong, chờ thầy xem

## Bắt đầu từ đâu
Đề ôn tự luận (`extl`, phần Ôn tập) giờ mở thành chat với Cherry thay cho trang đề giấy. Mã chính: luồng chat `onTuLuanPlay` trong `hoc-cung-cherry/client/on-tu-luan.js` (gói thành file tải sau `public/on-tu-luan.js`, app gọi `loadOTL` khi mở đề), khung chat `renderOnTL` trong `client/tuluan.js`, `tlDe` trong `client/app.js`, `\dapso` trong `parseGiaiMau` (`lib/latex.js`). Nội dung mẫu: `docs/on-tu-luan/tl1-cau1.tex` (đã nạp vào dữ liệu giả `tests/seed.json`, lớp 6, slug `lop6-de-on-hk1-tl1`).

## Mục tiêu
Thầy: học sinh gần như không hứng thú làm phần tự luận kiểu đề thi giấy; chuyển đề ôn tự luận thành dạng chat với Cherry, dùng khung chat tự luận đã có.

## Quyết định đã chốt với thầy (04/12/2026)
- Luồng "thử trước, bí mới dắt": mỗi ý học sinh làm vở rồi nhập kết quả. Đúng lần 1 +10⭐, lần 2 +6⭐, rồi so với trình bày mẫu. Sai 2 lần hoặc bấm "Tớ bí rồi" thì Cherry dắt từng `\buocgiai` (⭐ ít: kiểm tra đúng +2/+1, bước không câu hỏi +1, gợi ý −1) để tự giải luôn lợi hơn.
- Bỏ hẳn trang đề giấy với đề ôn thường. Chuyên Toán (đề HSG, chưa có kịch bản) vẫn dùng trang giấy (`tlDeGiay`).
- Thưởng Quả Cherry vàng lần đầu làm trọn đề, theo tỉ lệ ⭐ của chính em (không xếp hạng giữa các em): ≥ 90% → 3, ≥ 70% → 2, làm trọn → 1 (`cvTL` trong `lib/cherry-vang.js`). XP = số ⭐.
- Làm thử TL1 Câu 1 (tính toán) trước, chạy local, chưa đẩy dữ liệu lên app (D1).

## Đã xong (đã commit)
- [x] `\dapso{đáp số}[{sai}{vì sao}…]` sau `\cau`; `huongdan` nay dùng được `\cau`, `\huong`, `\goiy`, `\kiemtra`, `\doan`, `\nhanxet` (chỉ cấm `\de`) — `lib/latex.js`
- [x] Luồng chat đề ôn `renderOnTL`, tách hàm `step` dùng chung với bài mẫu, ô nhập đáp số có nút "Tớ bí rồi" — `client/tuluan.js`
- [x] `tlDe` mở chat, lưu tiến độ `P.otl[id] = {c, xp, max}` để làm tiếp; thầy có nút "Sửa đề" ở hộp mở đề — `client/app.js`
- [x] Nội dung TL1 Câu 1 + dữ liệu giả — `docs/on-tu-luan/tl1-cau1.tex`, `tests/seed.json`
- [x] Bài kiểm tra `tests/tu-luan.test.mjs`, `tests/giai-mau.test.mjs`
- [x] Thầy chọn không nâng ngân sách: luồng chat tách ra `public/on-tu-luan.js` (5,7 KB, tải khi mở đề); app chính 1001,7 KB gốc / 292,2 KB nén, ngân sách giữ 1005 KB — `client/on-tu-luan.js`, `scripts/build-app.mjs`

## Việc tiếp theo
- Thầy xem bản thử, chốt luồng và điểm ⭐.
- Soạn kịch bản cho các câu còn lại của TL1 (lời văn, hình học): khuôn → Gemini soạn → Claude kiểm.

## File liên quan
- `AGENTS.md`
- `hoc-cung-cherry/client/tuluan.js`
- `hoc-cung-cherry/client/on-tu-luan.js`
- `hoc-cung-cherry/scripts/build-app.mjs`
- `hoc-cung-cherry/client/app.js` (hàm `tlDe`, `onTap`)
- `hoc-cung-cherry/lib/latex.js` (`parseGiaiMau`)
- `hoc-cung-cherry/lib/cherry-vang.js` (`cvTL`)
- `docs/on-tu-luan/tl1-cau1.tex`

## Cách kiểm tra
`npm ci && node scripts/build-app.mjs && npm test` (339 bài đạt). Đã chạy luồng chat trên Chrome cỡ 390×844 bằng trang thử: sai 1 lần ý a, xin dắt ý b, đúng ngay ý c, d → ⭐ 30/40 = 75% → 2 Quả Cherry vàng; không lỗi console. Chưa chạy trong app đầy đủ (máy chủ thử) vì trình duyệt của Claude đã đủ 5 máy chủ: thầy chạy `FAKE_DB=1 … npx next dev -p 3070`, đăng nhập học sinh lớp 6, vào Ôn tập → Phần 2 · Tự luận.

## Lưu ý cho người tiếp quản
- Chưa đẩy dữ liệu gì lên app (D1 Cloudflare).
- Đề cũ chỉ có `\goiy` (không có `huongdan`) vẫn mở được: Cherry đưa đề, học sinh xin gợi ý, bấm "Tớ làm xong".
