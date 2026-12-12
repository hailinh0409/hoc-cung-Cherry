# Tiến độ: Đấu 1–1 với bản ghi trận của bạn

- Nhánh: `claude/project-thread-rnyrqn` · PR: #238
- Người đang làm: Claude · Cập nhật lần cuối: 12/12/2026
- Trạng thái: xong, gộp khi CI qua

## Bắt đầu từ đâu
Máy chủ xong (lib/phong.js cuối file: `ghepBanGhi`, `chonBanGhi`, `kqBanGhi`, `lucGhi`; migration 0011), giao diện ở client/dau.js (`dauGhiDem`, `dauGhiNhan`). Thử: `node --test tests/ban-ghi.test.mjs`.

## Mục tiêu
Số liệu 11/12: 90% phòng Đấu 1–1 bị huỷ vì không ai vào. Thầy chọn (12/12): chờ một lúc không ai vào thì cho đấu với bản ghi trận thật của một bạn cùng khối, gần sức; hiện như đối thủ thật nhưng ghi rõ là bản ghi. Giữ chống học thuộc đáp án.

## Quyết định đã chốt với thầy
- Đấu với bản ghi khi phòng chờ không ai vào (thầy chốt 12/12/2026). Thầy cho Claude tự gộp khi CI "kiem-tra" qua.

## Cách làm (Claude tự chọn, thầy xem lại được)
- Chờ 20 giây (GHI_CHO) không ai vào thì máy chủ phòng tự gọi `act: 'ghi'`; nếu vừa mời bạn thì chờ thêm 60 giây sau lời mời cuối (GHI_MOI).
- Bản ghi = một trận Thi đấu thường đã chấm (ltt_tran, kind rank, done 1) của bạn cùng khối trong 60 ngày gần đây; không lấy trận bỏ dở, trận toàn câu đã gặp, trận của giáo viên; mọi câu còn trong kho; Elo ước theo bậc lệch không quá 300.
- Chống học thuộc: chọn bản ghi có ít câu em đã gặp nhất (rseen + câu đã luyện), bỏ bản ghi có quá nửa câu em đã gặp; em làm đúng bộ câu đó nhưng số được đổi như trận thường, câu đã gặp không tính điểm (lib/thi-dau.js không đổi). Máy em chỉ nhận điểm, số câu đúng, thời gian của bản ghi, không nhận đúng/sai từng câu.
- Bạn trong bản ghi "làm" từng câu theo thời gian thật của bản ghi (chia đều), nộp đúng lúc bản ghi nộp. Em nộp xong là công bố ngay.
- Thắng/thua cộng vào Đối kháng của em; bạn có bản ghi không bị cộng.
- Điểm bản ghi tính trên cả bộ câu như điểm Đấu 1–1 (`kqBanGhi`: trận đơn trước đây chỉ ghi điểm trên câu mới nên tính lại).

## Đã xong (đã commit)
- [x] migration `0011_phong_ban_ghi.sql` (cột `ltt_phong.ghi`)
- [x] lib/phong.js, app/api/phong/route.js (`act: 'ghi'`)
- [x] client/dau.js, dau.css: đếm ngược "Sau N giây em sẽ đấu với 📼 bản ghi…", nhãn 📼 Bản ghi, "Đang làm câu x/n"
- [x] tests/ban-ghi.test.mjs

## Việc tiếp theo
- Đã chạy thử trên máy (wrangler dev, 390×844): phòng chờ đếm 20 giây, ghép bản ghi, trong trận "Đang làm câu x/n", kết quả có nhãn 📼 Bản ghi. Ảnh ở project files dau-ban-ghi/.
- Đã gộp main (PR #236 bỏ khoá Thi đấu): ghepBanGhi không còn gọi chanThiDau.
- Nên xem số liệu sau 1 tuần: tỉ lệ phòng huỷ, số trận bản ghi.

## File liên quan
- `hoc-cung-cherry/lib/phong.js`
- `hoc-cung-cherry/client/dau.js`, `client/dau.css`
- `hoc-cung-cherry/migrations/0011_phong_ban_ghi.sql`
- `hoc-cung-cherry/tests/ban-ghi.test.mjs`

## Cách kiểm tra
`npm test` (440 bài qua), `node scripts/build-app.mjs`.
