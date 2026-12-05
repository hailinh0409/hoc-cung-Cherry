# Tiến độ: Thi đấu — câu sai làm lại với số mới, câu đúng nghỉ, bỏ khóa Thi đấu

- Nhánh: `claude/luat-cau-sai` · PR: (điền sau khi mở)
- Người đang làm: Claude · Cập nhật lần cuối: 05/12/2026
- Trạng thái: đang làm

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

## Đang làm dở
- Gỡ #120 và khóa Thi đấu.

## Việc tiếp theo
PR sau: phần Hành trình (luật 3): chèn tối đa 2 câu sai vào màn/trạm, sai không mất tim, không tính sao; Theo dõi khối hiện số câu sai tồn.

## Còn lại
- [ ] Gỡ #120, bỏ khóa Thi đấu (client)
- [ ] Máy chủ: `rseen` ghi đúng/sai + mã đề sai, bộ đếm `tl`, xóa `rseen` khi sang mùa
- [ ] `rut-de.js`: thứ tự ưu tiên mới, cờ `lai`
- [ ] Client: đổi số tránh mã đề sai, nhãn, "Còn n câu mới", sửa luật cho học sinh
- [ ] Kiểm thử `tests/rank.test.mjs`, `tests/cham-may-chu.test.mjs`
- [ ] Chạy kiểm tra (AGENTS.md mục 3) và ghi kết quả vào PR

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
