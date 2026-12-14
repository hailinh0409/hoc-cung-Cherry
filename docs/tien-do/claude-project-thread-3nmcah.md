# Tiến độ: Bài nghe Tiếng Anh (làm thử với Anh 9 Unit 5)

- Nhánh: `claude/project-thread-3nmcah` · PR: #286
- Người đang làm: Claude · Cập nhật lần cuối: 14/12/2026
- Trạng thái: PR #286 đã gộp, Unit 5 đã nạp (14/12). Đợt 2 (PR mới): rút bài về 15 câu + bài Nghe hiểu

## Bắt đầu từ đâu
Mã phát âm đã xong (lệnh `\nghe{…}`, nút loa, tải trước, lưu đệm). Việc còn: chèn câu nghe vào `ngan-hang/tram-luyen/lop9/a9-u5.tex`, sinh file âm trên máy thầy (`scripts/sinh-nghe.mjs` + `scripts/sinh_nghe.py`), commit `public/nghe/*.mp3`, nạp Unit 5.

## Mục tiêu
Thầy (14/12): đưa bài nghe vào môn Tiếng Anh; "Thử với Unit 5 Anh 9 để tôi duyệt". Trang đề xuất: https://claude.ai/artifact/64RCDrF56ju6J4jhv3aPcZ

## Quyết định đã chốt với thầy
- Giọng: Kokoro v1.0 sinh sẵn MP3 (máy thầy: `D:\kokoro\kokoro-multi-lang-v1_0`, sherpa-onnx 2.x). Giọng chính af_heart (nữ Mỹ), hội thoại thêm am_michael (nam Mỹ).
- TRỘN câu nghe vào các trạm sẵn có (đặt trạm riêng thì em ngại vào), 2–3 câu nghe mỗi bài micro, xen giữa.
- Câu nghe gọn, tối giản: nghe chọn từ, nghe chọn nghĩa, nghe xếp câu (≤8 thẻ), hội thoại 2 lượt + 1 câu trắc nghiệm. Không Đ/S 4 ý.
- Tải trước file âm khi vào bài; lưu đệm trên máy.

## Đã xong (đã commit)
- [x] `lib/latex.js`: `\nghe{câu}` hoặc `\nghe{A | B}` → `q.nghe`; lời nghe chèn đầu lời giải.
- [x] `lib/nghe-ma.js`: tên file âm = băm(câu + bộ giọng); bản sao trong `client/anh.js` (`ngheMa`).
- [x] `client/anh.js` `ngheQ`, `client/anh.css` `.nghe`: nút loa to (tự đọc), nút rùa 0,75×, tải ngầm cả bài (blob, Safari phát được).
- [x] `client/app.js`: `startLevel` lọc câu `q.nghe` khi không phải giáo viên (đang thử); `renderQ` gọi `ngheQ`.
- [x] `public/sw.js`: lưu đệm `/nghe/`.
- [x] `scripts/sinh-nghe.mjs`, `scripts/sinh_nghe.py`; `tests/nghe.test.mjs` (kể cả: mọi `\nghe` đều có file mp3).

## Việc tiếp theo
- Chèn câu nghe vào a9-u5.tex, sinh âm, nạp, thầy duyệt trên điện thoại.
- Sau khi thầy duyệt: bỏ lọc giáo viên trong `startLevel` (mở cho học sinh), thêm nút "Không nghe được lúc này", làm các Unit khác.

## File liên quan
- `hoc-cung-cherry/lib/latex.js`, `lib/nghe-ma.js`, `client/anh.js`, `client/anh.css`, `client/app.js`, `public/sw.js`
- `hoc-cung-cherry/scripts/sinh-nghe.mjs`, `scripts/sinh_nghe.py`, `tests/nghe.test.mjs`
- `hoc-cung-cherry/ngan-hang/tram-luyen/lop9/a9-u5.tex`

## Cách kiểm tra
`npm test`; trên app bằng tài khoản giáo viên: Tiếng Anh › khối 9 › Unit 5, vào bài có câu nghe, bấm loa.

## Lưu ý cho người tiếp quản
- app.html chỉ còn ~70 byte dưới trần 1006 KB: mã bài nghe để ở `client/anh.js` (public/moi.js), đừng thêm vào app.js.
- Đổi bộ giọng: sửa `NGHE_GIONG` ở cả `lib/nghe-ma.js` và chuỗi trong `ngheMa` của `client/anh.js` → mọi file âm phải sinh lại.

## Đợt 2 (14/12, thầy chốt)
- Thầy: mỗi bài 18 câu là dài → rút về 15, cắt câu gần trùng (đã bỏ 67 câu đọc trùng ý với câu nghe hoặc với nhau; script /home/user/sc/cat.py không lưu).
- Thêm bài \mannho{Nghe hiểu} trong trạm Đọc và Viết (trước Tổng hợp): 2 đoạn (hội thoại 160 từ, lời kể 136 từ), mỗi đoạn 6 câu (trắc nghiệm, True/False, điền một từ), theo thứ tự trong đoạn như đề thi.
- Đoạn ≥40 từ: không chép cả đoạn vào lời giải (lib/latex.js), \loigiai trích câu chứa đáp án; app chỉ tự đọc ở câu đầu của đoạn, có thanh tiến trình (client/anh.js ngTr, .ngtt).

## Đợt 3 (14/12, thầy chọn "Cắt đoạn ngắn")
- Thầy thấy một đoạn nghe dài qua nhiều câu khó chịu → mỗi đoạn cắt 3 phần (~40–55 từ, 15–20 giây), mỗi phần 2 câu ngay sau; câu cuối nghe cả đoạn hỏi ý chính. Bài Nghe hiểu 14 câu. Không sửa app.
