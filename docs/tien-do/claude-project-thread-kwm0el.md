# Tiến độ: Xoá tiến trình học Toán 9 của học sinh khối 9

- Nhánh: `claude/project-thread-kwm0el` · PR: (mở cùng commit này)
- Người đang làm: Claude · Cập nhật lần cuối: 13/12/2026
- Trạng thái: mã xong; chờ thầy chọn phạm vi rồi mới chạy xoá thật trên D1

## Bắt đầu từ đâu
Mã ở `hoc-cung-cherry/lib/xoa-tien-do.js` (lọc bài, bỏ dòng tiến độ) và `scripts/xoa-tien-do.mjs` (đếm / sao lưu + xoá / hoàn tác).
Chạy trên D1 thật bằng GitHub Actions "Xoá tiến trình học" (`.github/workflows/xoa-tien-do.yml`, chạy tay, che_do dem → xoa).
Thử trên máy: `node scripts/xoa-tien-do.mjs --may --khoi 9 --dot k9-20261213` (thêm `--that` để xoá).

## Mục tiêu
Thầy (13/12): "Xoá hết tiến trình học lý thuyết của lớp 9 để học sinh học lại từ đầu" (Toán 9 vừa thay bằng bản màn nhỏ mới).

## Quyết định đã chốt với thầy
- Chờ thầy chọn phạm vi (thẻ trong luồng): đề xuất chỉ xoá tiến độ bài học trên bản đồ; GIỮ XP, quả, đồ, chuỗi ngày, Thi đấu, Thử thách, Luyện tập tự luận, thành tích.

## Đã xong (đã commit)
- [x] `lib/xoa-tien-do.js`: TRUONG_BAI (best, tq, thd, tch, fails, nh, vuot, cc, lvt, mo, deh, otl), xoaTienDo, boLocBai (bài khối 9, bỏ Tiếng Anh, Chuyên Toán; Ôn tập/Thi đấu chỉ khi --on-tap)
- [x] Chốt máy chủ `lib/validate.js` sanitize: hồ sơ có `xtd` (dấu đợt xoá) mà gói tin không mang đúng xtd thì không nhận các trường TRUONG_BAI máy gửi
- [x] Chốt máy học sinh `client/app.js` mergeP: thấy xtd mới thì bỏ tiến độ bài học trong máy, lấy bản máy chủ; myDoc gửi xtd
- [x] Script + workflow, sao lưu vào bảng D1 `ltt_sao_luu` (dot, account_id, data, saved_at, at) và artifact 90 ngày; `--hoan-tac` trả lại
- [x] Test `tests/xoa-tien-do.test.mjs`, npm test 461/461

## Việc tiếp theo
1. Gộp PR (để app mới có chốt chặn và workflow có trên main).
2. Chạy workflow che_do=dem, báo số liệu cho thầy.
3. Thầy đồng ý → che_do=xoa. Ghi đợt và số học sinh vào đây.

## File liên quan
- `hoc-cung-cherry/lib/xoa-tien-do.js`
- `hoc-cung-cherry/scripts/xoa-tien-do.mjs`
- `hoc-cung-cherry/lib/validate.js`
- `hoc-cung-cherry/client/app.js` (mergeP, myDoc)
- `.github/workflows/xoa-tien-do.yml`

## Lưu ý cho người tiếp quản
- Chỉ xoá trên máy chủ thì không đủ: máy học sinh gửi cả hồ sơ (kể cả tiến độ cũ trong localStorage) mỗi lần lưu, nên phải có dấu xtd.
- Dữ liệu đã ghi lên D1 thật: chưa có.
