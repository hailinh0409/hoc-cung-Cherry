# Tiến độ: Phòng thi đấu cả lớp do thầy mở

- Nhánh: `claude/phong-thi-dau-lop` · PR: #117
- Người đang làm: Claude · Cập nhật lần cuối: 05/12/2026
- Trạng thái: xong bước 1 (máy chủ) và bước 2 (màn thầy); bước 3–4 còn lại

## Bắt đầu từ đâu
Thiết kế + quyết định của thầy: `docs/thi-dau/phong-lop.md` (mục 7 là bản chốt). Máy chủ đã xong: `hoc-cung-cherry/lib/phong-lop.js`, API `app/api/phong-lop/route.js`, test `tests/phong-lop.test.mjs` (`node --test tests/phong-lop.test.mjs`). Màn thầy đã xong ở cuối `client/gv.js` (hàm `lopGv`, `lgv…`). Việc tiếp theo là màn học sinh (bước 3).

## Mục tiêu
Thầy (05/12/2026): "Thầy giáo sẽ mở phòng thi đấu cho cả lớp, cả lớp vào cùng một phòng thi chung. Tương tự như thi đấu 1-1, khác ở chỗ sẽ tăng số học sinh trong mỗi phòng (tối đa 40). Cách tính điểm tương tự, các em sẽ nộp bài khi hết thời gian hoặc làm xong."

## Quyết định đã chốt với thầy (05/12/2026)
- A. Thầy mở phòng khối nào thì chỉ khối đó vào được; thầy mời em lạ ra; tuỳ chọn mật khẩu phòng.
- B. Tính điểm xếp hạng (điểm bậc) và Quả Cherry vàng bình thường.
- C. Thầy có mục tuỳ chọn mức đề (bậc 0..7); để trống thì tự động theo Elo trung vị của lớp.
- D. Thầy chọn số câu lúc bấm Bắt đầu (5–30, mặc định 10).
- E. Vào muộn trong 2 phút đầu, hạn nộp chung.
- F. Học sinh thấy cả bảng xếp hạng dạng danh sách, cuộn được.
- Tối đa 40 em một phòng; nộp khi xong hoặc hết giờ.
- Màn làm bài của học sinh tối giản; học sinh không biết bạn nào đã nộp (máy chủ không gửi số đếm cho học sinh). Nộp xong chỉ hiện màn chờ; cả lớp nộp xong thì máy mỗi em tự hiện màn tổng kết (điểm, hạng, bảng xếp hạng).

## Đã xong (đã commit)
- [x] Tài liệu thiết kế — `docs/thi-dau/phong-lop.md`
- [x] Bảng dữ liệu — `hoc-cung-cherry/migrations/0010_phong_lop.sql`, khai báo bảng trong `lib/db/d1.js`
- [x] Máy chủ phòng lớp — `lib/phong-lop.js` (mo, vao, ra, moiRa, huy, batDauLop, ketThuc, sanhLop, trangThai, xepHang…)
- [x] Nối vào trận Thi đấu — `lib/thi-dau.js` (`body.lop`, cột `ltt_tran.phong_lop`, hạn chung cho em vào muộn)
- [x] Rút đề ưu tiên câu ít em đã gặp — `lib/rut-de.js` (`rutDe(…, dem=true)`)
- [x] API — `app/api/phong-lop/route.js`
- [x] Test — `tests/phong-lop.test.mjs` (7 test); `npm test` 351/351 đạt; `next build` đạt
- [x] Bước 2, màn thầy — cuối `client/gv.js` (`lopGv`, `lgvMo`, `lgvPhong`, `lgvVe`, `lgvCho`); nút "Phòng thi đấu cả lớp" trong `ranked()` của `client/app.js` (chỉ hiện với giáo viên). Dùng màn `#track` (đổi tiêu đề, cờ `data-lgv`). Đã chạy thử trên máy (wrangler dev, D1 trên máy, 390×844): mở phòng có mật khẩu, 6 em mẫu, mời ra, chọn 15 câu, bắt đầu, theo dõi đã vào/đã nộp, Kết thúc ngay → 20 giây sau ra bảng xếp hạng (đồng hạng đúng), nút quay lại về màn Thi đấu.

## Đang làm dở
- Không có.

## Việc tiếp theo
Bước 3: màn học sinh (`client/dau-lop.js`, tải khi cần như `client/dau.js`) theo mục "Còn lại". Thầy nên bấm thử màn thầy trên điện thoại sau khi gộp.

## Còn lại
- [ ] Bước 3: màn học sinh (`client/dau-lop.js`): thẻ phòng trên màn Thi đấu (`GET /api/phong-lop`), gõ mật khẩu, phòng chờ, đếm ngược 10 giây, vào trận (`/api/tran/start` với `lop: id`), hạn chung dời sớm (thầy Kết thúc ngay) thì tự nộp, chờ cả lớp, bảng xếp hạng cuộn; **ẩn đáp án/lời giải tới khi phòng `xong`**; lưu đáp án tạm để vào lại giữa trận
- [ ] Bước 4: thông báo điện thoại khi thầy mở phòng, chế độ chiếu, tỉ lệ đúng từng câu, thống kê trên trang cá nhân
- [ ] Chạy kiểm tra (AGENTS.md mục 3) mỗi bước, thử trên điện thoại 390×844

## File liên quan
- `AGENTS.md`
- `docs/thi-dau/phong-lop.md`
- `hoc-cung-cherry/lib/phong-lop.js`
- `hoc-cung-cherry/app/api/phong-lop/route.js`
- `hoc-cung-cherry/migrations/0010_phong_lop.sql`
- `hoc-cung-cherry/lib/thi-dau.js`
- `hoc-cung-cherry/lib/rut-de.js`
- `hoc-cung-cherry/lib/phong.js` (khuôn Đấu 1–1)
- `hoc-cung-cherry/client/dau.js` (khuôn giao diện Đấu 1–1)
- `hoc-cung-cherry/client/gv.js`
- `hoc-cung-cherry/tests/phong-lop.test.mjs`

## Cách kiểm tra
```bash
cd hoc-cung-cherry
npm ci
node --test tests/phong-lop.test.mjs
npm test
FAKE_DB=1 SESSION_SECRET=<chuỗi ≥32 kí tự> npx next build
```

## Lưu ý cho người tiếp quản
- Migration `0010_phong_lop.sql` tự chạy lên D1 thật khi thầy gộp vào `main` (`.github/workflows/kiem-tra.yml`). Chỉ thêm bảng/cột, không đụng dữ liệu cũ.
- `ltt_phong_lop_hs` có khoá chính hai cột (phong, account_id): chỉ dùng insert/update/delete, không dùng upsert của lớp `lib/db/d1.js`.
- Trạng thái cho học sinh không chứa tên thật hay mật khẩu (test kiểm tra); chỉ thầy thấy.
- `ketThuc` dời `han` về lúc bấm và chờ `KET_NGAY` (20 giây) cho máy các em tự nộp rồi mới chốt; giao diện học sinh phải theo `han` từ trạng thái phòng, không chỉ đồng hồ trận.
- Chưa ghi gì lên cơ sở dữ liệu thật.
