# Tiến độ: Thi đấu — câu sai làm lại với số mới, câu đúng nghỉ, bỏ khóa Thi đấu

- Nhánh: `claude/luat-cau-sai` · PR: #125
- Người đang làm: Claude · Cập nhật lần cuối: 05/12/2026
- Trạng thái: xong phần Thi đấu, chờ thầy duyệt

## Bắt đầu từ đâu
Luật đã ghi ở `docs/thi-dau/luat.md` mục 1 và 3 (bản chốt 05/12/2026). Đợt này chỉ làm phần **Thi đấu**; phần Hành trình (chèn câu sai vào màn) để PR sau. Mã chính: `hoc-cung-cherry/lib/rut-de.js` (rút đề), `lib/thi-dau.js` (chấm, ghi `rseen`), `lib/validate.js`, `client/app.js` (`ranked`, `rankInst`, `finish`, `nbList`, `rankLock`). Chạy `cd hoc-cung-cherry && npm test`.

## Mục tiêu
Thầy thấy khóa Thi đấu (hơn 10 câu sai thì khóa) gây ức chế. Thầy chốt: câu sai trong Thi đấu không vào mục Câu sai mà đổi tham số và xuất hiện ở các lượt sau, câu sai với bộ số đó không ra nữa; câu đúng không lặp lại trừ khi cạn kho; cạn kho làm lại câu đã làm thì chỉ tăng XP, không cộng điểm thi đấu, không cộng quả. Câu có tham số đã đúng quay lại sau 20 lượt trận (tính theo lượt, không theo ngày).

## Quyết định đã chốt với thầy
- Bỏ hẳn khóa Thi đấu (`NB_LOCK`, `NB_UNLOCK`, `rankLock`).
- Gỡ phần của PR #120: câu sai Thi đấu không vào Làm lại câu sai; câu Thi đấu đã vào sổ (`P.rev[k].td`) thì bỏ khỏi danh sách.
- Thứ tự rút đề: câu đang sai (tối đa 3/trận; có tham số thì số mới, cố định thì câu chưa gặp cùng bài cùng mức) → câu chưa gặp → câu có tham số đã đúng nghỉ đủ 20 lượt → (thiếu) câu có tham số chưa nghỉ đủ, vẫn tính điểm → câu cố định đã đúng, chỉ XP.
- Câu có tham số phải ra sớm vì kho mỏng vẫn tính điểm (thầy duyệt "bản tối ưu").
- Giữ cách tính theo tỉ lệ câu mới của #116, không thêm ngưỡng "dưới 5 câu mới".
- Lượt trận đếm cả trận không tính (bộ đếm riêng `tl`). Sang mùa mới xóa `rseen`.
- Câu bỏ trống / hết giờ / thoát giữa trận tính là sai.
- Đối kháng, phòng lớp: rút đề như cũ, vẫn ghi đúng/sai.

## Đã xong (đã commit)
- [x] Luật mới — `docs/thi-dau/luat.md`
- [x] Gỡ #120 (git revert, giữ file tiến độ của #120 và ngân sách 1006 KB), câu `P.rev[k].td` cũ bị bỏ qua trong `nbList`; bỏ khóa Thi đấu — `client/app.js`, `lib/rank.js`
- [x] Hàm dùng chung `docGap`, `viGap`, `hangDon`, `tlOf`, `deTranh`, hằng `LUOT_NGHI` 20, `LAI_MOI_TRAN` 3, `SAI_GIU` 3 — `lib/rank.js`
- [x] Rút đề trận đơn / thăng hạng `rutDon` (Đấu 1–1, phòng lớp vẫn `rutDe`) — `lib/rut-de.js`
- [x] Máy chủ ghi đúng/sai + mã đề sai (`ghiDaGap`), bộ đếm `tl` (đếm cả trận không tính), trả `rs` (dòng rseen vừa đổi) và `tl`; câu `lai` (1 đổi số, 2 câu tương tự thay câu cố định, `of`) — `lib/thi-dau.js`
- [x] `tl` do máy chủ giữ, xoá `rseen` khi sang mùa — `lib/validate.js`
- [x] Máy: nhận rseen từ máy chủ (không tự ghi, không gửi rseen lên nữa), đổi số tránh mã đề sai, nhãn "Làm lại" / "Câu tương tự câu đã sai" / "Ôn, chỉ tính XP", "Còn n câu mới", sửa luật cho học sinh — `client/app.js`
- [x] Kiểm thử `tests/cau-sai-thi-dau.test.mjs` (mới), `tests/cham-may-chu.test.mjs`, `tests/phong.test.mjs`
- [x] Chạy thử trên máy (next dev + D1 cục bộ, 390×844, học sinh Lê Minh Châu khối 9): bỏ trận → trận sau có đúng 3 câu "Làm lại", không lỗi bảng điều khiển

## Đang làm dở
- Không có.

## Việc tiếp theo
PR sau: phần Hành trình (luật 3): chèn tối đa 2 câu sai vào màn/trạm, sai không mất tim, không tính sao; Theo dõi khối hiện số câu sai tồn.

## Còn lại
- [ ] Thầy duyệt và gộp PR (CI chạy `npm test` và `build:cf`)

## File liên quan
- `AGENTS.md`
- `docs/thi-dau/luat.md`
- `hoc-cung-cherry/lib/rut-de.js`
- `hoc-cung-cherry/lib/thi-dau.js`
- `hoc-cung-cherry/lib/validate.js`
- `hoc-cung-cherry/lib/rank.js`
- `hoc-cung-cherry/lib/srs.js`
- `hoc-cung-cherry/client/app.js`

## Cách kiểm tra
`cd hoc-cung-cherry && npm ci && node scripts/build-app.mjs && npm test`

## Lưu ý cho người tiếp quản
Máy chủ rút đề và chấm (từ 04/12/2026); `rseen` chỉ máy chủ ghi. Không ghi gì lên D1 thật trong việc này.
- `npm test` trên máy Windows: kiểm thử "mục lục kho: máy chủ mới khởi động đọc ltt_kho" (và đôi khi "nộp bài trận một mình… chỉ tải toàn văn bài khi bài vừa đổi") trong `tests/phong.test.mjs` hỏng cả trên `main` (phụ thuộc thời gian `updated_at`), không liên quan việc này.
- Trận ghi trước bản này có `cuH` là chuỗi; máy chủ chấm đọc được cả chuỗi lẫn mảng.
- Đổi số tối đa 8 lần (`SO_LAN_DOI`): câu ít bộ số mà vẫn ra đề phải tránh thì máy chủ tính là câu đã gặp (không tính điểm).
