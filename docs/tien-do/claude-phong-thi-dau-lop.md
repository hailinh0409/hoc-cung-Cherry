# Tiến độ: Phòng thi đấu cả lớp do thầy mở

- Nhánh: `claude/phong-thi-dau-lop` · PR: #117
- Người đang làm: Claude · Cập nhật lần cuối: 05/12/2026
- Trạng thái: xong bước 1 (máy chủ), 2 (màn thầy), 3 (màn học sinh); còn bước 4 và lưu đáp án tạm

## Bắt đầu từ đâu
Thiết kế + quyết định của thầy: `docs/thi-dau/phong-lop.md` (mục 7 là bản chốt). Máy chủ đã xong: `hoc-cung-cherry/lib/phong-lop.js`, API `app/api/phong-lop/route.js`, test `tests/phong-lop.test.mjs` (`node --test tests/phong-lop.test.mjs`). Màn thầy ở cuối `client/gv.js` (`lopGv`, `lgv…`); màn học sinh ở cuối `client/dau.js` (`lop…`) + thẻ `lopThe` trong `client/app.js`. Việc tiếp theo: bước 4 và lưu đáp án tạm.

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

- [x] Bước 3, màn học sinh — cuối `client/dau.js` (`lopVao`, `lopPhong`, `lopHoi`, `lopVeCho`, `lopDem`, `lopChuanBi`, `lopVaoTran`, `lopHan`, `lopSauNop`, `lopVeChoNop`, `lopVeTongKet`), CSS cuối `client/dau.css`; `client/app.js`: thẻ `lopThe` ở màn Thi đấu, `finish()` gọi `lopSauNop` khi `G.lop`, `rankKeep` khoá đáp án tới khi phòng xong; `client/xem-lai.js` hỏi `/api/phong-lop` để mở đáp án. Máy chủ: thẻ chỉ báo phòng đang mở (`sanhLop.cua`). Đã chạy thử trên máy (390×844): học sinh mẫu thấy thẻ, gõ sai mật khẩu bị báo, gõ đúng vào phòng chờ, thầy (gọi API) bắt đầu 5 câu, đếm ngược, làm bài (không có dải bạn đã nộp), thầy Kết thúc ngay → máy em tự nộp trong 10 giây → màn chờ → 20 giây sau màn tổng kết (Hạng 1/4, bảng cả lớp) → Xem lại có đáp án, lời giải.

## Đang làm dở
- Không có.

## Việc tiếp theo
Thầy gộp PR rồi thử với vài em thật (một máy thầy, vài máy học sinh). Sau đó: lưu đáp án tạm trên máy để mở lại app giữa trận không mất câu đã chọn; bước 4.

## Còn lại
- [ ] Lưu đáp án tạm trên máy (localStorage) để mở lại app giữa trận không mất câu đã chọn (hiện vào lại được đúng trận, đồng hồ đúng, nhưng câu đã chọn mất)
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
- `hoc-cung-cherry/client/dau.js` (Đấu 1–1 + màn học sinh phòng lớp ở cuối file)
- `hoc-cung-cherry/client/dau.css`
- `hoc-cung-cherry/client/app.js` (`lopThe`, `finish`, `rankKeep`)
- `hoc-cung-cherry/client/xem-lai.js`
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
