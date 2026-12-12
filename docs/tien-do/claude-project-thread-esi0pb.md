# Tiến độ: Bỏ khoá Thi đấu và Thử thách khi còn bài thầy giao

- Nhánh: `claude/project-thread-esi0pb` · PR: xem PR của nhánh
- Người đang làm: Claude · Cập nhật lần cuối: 12/12/2026
- Trạng thái: xong, gộp khi CI "kiem-tra" qua

## Bắt đầu từ đâu
Đã bỏ khoá ở cả máy chủ (lib/thi-dau.js, lib/phong.js) và máy học sinh (client/app.js màn Thi đấu, client/thu-thach.js). Chạy `cd hoc-cung-cherry && node scripts/build-app.mjs && npm test`.

## Mục tiêu
Thầy (12/12): "bỏ luôn khoá thi đấu". Khoá thêm ở PR #156 (còn bài giao chưa làm thì khoá Thi đấu đơn, thăng hạng, Đấu 1–1, Thử thách) đang chặn 31/57 em.

## Quyết định đã chốt với thầy
- Bỏ hẳn khoá Thi đấu khi còn bài giao. Thử thách cũng bỏ khoá theo bài giao (cùng lý do).

## Đã xong (đã commit)
- [x] Máy chủ: bỏ kiểm `baiConThieu`/`chanThiDau` ở lib/thi-dau.js (taoTran) và lib/phong.js (tao, vao).
- [x] Máy học sinh: bỏ hộp "Còn N bài thầy giao" + nút Làm bài, nút Đấu đối kháng luôn hiện, startRank/startPromo/dauMo không chặn; Thử thách không còn xám/khoá; bỏ câu luật "Còn bài thầy giao chưa làm thì chưa được thi".
- [x] lib/khoa-thi-dau.js không còn file nào nhập (giữ lại, ghi chú đầu file; xoá được).
- [x] tests/khoa-thi-dau.test.mjs viết lại: kiểm tra KHÔNG còn khoá.

## Việc tiếp theo
Không có. hwLeft() (client/app.js) vẫn dùng để nhắc hạn nộp bài giao.

## File liên quan
- `hoc-cung-cherry/lib/thi-dau.js`, `hoc-cung-cherry/lib/phong.js`, `hoc-cung-cherry/lib/bai-giao.js`
- `hoc-cung-cherry/client/app.js`, `hoc-cung-cherry/client/thu-thach.js`, `hoc-cung-cherry/client/thu-thach.css`
- `hoc-cung-cherry/tests/khoa-thi-dau.test.mjs`

## Cách kiểm tra
`npm test`: 434 pass, 0 fail (12/12).
