# Tiến độ: Mọi đề tự luận mở mục lục ý, chat riêng từng ý

- Nhánh: `claude/muc-luc-y-moi-de-tu-luan` · PR: xem PR của nhánh này
- Người đang làm: Claude · Cập nhật lần cuối: 06/12/2026
- Trạng thái: xong, chờ thầy duyệt

## Bắt đầu từ đâu
Đã xong. Mã chính: `tlDe`, `tlY`, hộp mở đề trong `onTap` (`hoc-cung-cherry/client/app.js`). Chạy thử: `npm run db:local && npm run build:cf && npx wrangler dev` (cần `.dev.vars` có `SESSION_SECRET`), đăng nhập `thaylinh`, Luyện tập → Ôn tập → TL1 lớp 6.

## Mục tiêu
Thầy (06/12/2026): "Tất cả các bài tự luận sau này đều làm dạng chat với Cherry" rồi "Có, bật cho tất cả". Trước đây màn mục lục ý (`tlY`, PR #130) chỉ bật cho khu Chuyên Toán; đề ôn tự luận các khối khác vẫn chat cả câu một lượt.

## Quyết định đã chốt với thầy
- Mọi đề tự luận (mọi khối, đề thi lẫn đề ôn) mở vào mục lục ý rồi chat riêng từng ý.
- Mọi bài tự luận soạn mới đều xé lẻ từng ý theo khung đề HSG Ninh Bình (`\cau`, `\dapso`, `\buocgiai`, `\kiemtra`).

## Đã xong (đã commit)
- [x] `tlDe`: mọi đề tự luận gọi `tlY` (Chuyên Toán chưa có kịch bản vẫn mở trang đề giấy `tlDeGiay`). Câu chưa xé ý thì cả câu là một ý (`otlYs` đã có sẵn).
- [x] Đề học sinh đã làm trọn theo kiểu chat cả câu cũ: đánh dấu `P.otl[id].cu=1`; làm lại theo ý thì không cộng XP lần nữa. `mergeP` giữ cờ `cu` khi gộp tiến độ giữa hai máy.
- [x] Nút ‹ trên cùng: đang ở chat ý thì về mục lục ý, với mọi đề.
- [x] Hộp mở đề: mọi đề tự luận báo "Đề xé lẻ từng ý…" và số ý đã xong, nút "Làm tiếp" khi đã làm vài ý.
- [x] Test mới trong `tests/chuyen-toan-y.test.mjs`.

## Đang làm dở
- Không có.

## Việc tiếp theo
- Thầy gộp PR rồi mở một đề ôn tự luận thường trên điện thoại xem mục lục ý.
- Đề ôn tự luận cũ chưa có `huongdan`: mỗi câu là một ý, Cherry chỉ đưa đề và gợi ý `\goiy`. Muốn có chat dắt từng bước thì soạn thêm `huongdan` theo khung (skill nap-bai-cho-cherry).
- Tiến độ dở dang kiểu cũ (`P.otl[id].c`, đã làm vài câu nhưng chưa trọn đề) không chuyển sang ý; em làm lại từ mục lục.

## Còn lại
- [ ] Thầy duyệt và gộp.

## File liên quan
- `AGENTS.md`
- `hoc-cung-cherry/client/app.js` (`tlDe`, `tlY`, `onTap`, `mergeP`)
- `hoc-cung-cherry/client/on-tu-luan.js` (`otlYs`, `onTuLuanY`, `onTuLuanML`, không sửa)
- `hoc-cung-cherry/tests/chuyen-toan-y.test.mjs`
- `docs/tien-do/claude-chuyen-toan-chat.md` (PR #130, nơi làm mục lục ý lần đầu)

## Cách kiểm tra
- `npm test`: 374/374 qua. `node scripts/build-app.mjs`: app.html 1 021 923 byte.
- Chạy thử D1 cục bộ (wrangler dev), 390×844, tài khoản giáo viên mẫu: Luyện tập → Ôn tập → TL1 (lớp 6) → hộp "Đề xé lẻ từng ý" → Bắt đầu → mục lục "4 ý" (a, b, c, d) → ý b mở chat "Câu 1 · ý b" có ô nhập đáp số → nút ‹ về mục lục. Không có lỗi JS mới.

## Lưu ý cho người tiếp quản
- Không ghi gì lên D1 thật trong PR này (đề Phương trình nghiệm nguyên khu Chuyên Toán đã được nạp trước đó bằng skill, slug `lopchuyen-toan-de-phuong-trinh-nghiem-nguyen`, nháp).
- Luồng chat cả câu cũ (`renderOnTL` không có `y`) vẫn còn trong `client/tuluan.js` nhưng `tlDe` không gọi nữa.
