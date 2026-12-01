# Luật Thi đấu (bản chốt với thầy Linh)

Thầy chốt bộ luật ngày 30/11/2026 và giao phiên chính làm mã. Các mục không nhắc tới thì giữ như cũ: mùa 30 ngày, tụt 2 bậc, thanh tiến trình, bài kiểm tra thăng hạng, phong độ Thách Đấu, trừ 1/3 điểm câu sai, giờ cả trận, không hiện đáp án.

Thứ tự làm mã nên theo: 2 → 1 → 3 → 6 (mục 4 là việc soạn câu, mục 5 không có mã). Để sau (chưa bàn): độ khó câu tự điều chỉnh theo số liệu (kiểu Elo), phần thưởng cuối mùa. Luật cũ vẫn chạy trong mã (`lib/rank.js`, `lib/validate.js`, `client/app.js`: `ranked`, `startRank`, `rankPick`, `rankPools`, `startPromo`, `promoPicks`, `finish`, `rankLock`) trừ những điều ghi dưới đây.

## 1. Thuộc đáp án không được điểm (chốt 30/11/2026)

Mục tiêu thầy: em chăm đánh nhiều không chán, nhưng cày để thuộc đáp án thì không có lợi.

- **Câu mới với em** = câu em chưa gặp lần nào, hoặc câu có tham số (ra lại thì đổi số, phải làm lại thật).
- Câu cố định (không tham số) em đã gặp: **không bao giờ tính điểm nữa trong mùa đó**.
- **Trận tính điểm** chỉ ráp từ câu mới với em.
- **Bài kiểm tra thăng hạng** cũng chỉ dùng câu mới với em, ưu tiên câu có tham số. Đây là cửa chặn chính: thuộc đáp án không qua được bài thi lên bậc.
- **Hết câu mới** (không đủ cho một trận): em vẫn đánh được **trận luyện**. Câu cũ có thể ra lại, không cộng/trừ thanh tiến trình, không tính phong độ Thách Đấu, chỉ được XP (giảm dần). App báo "Hết câu mới, chờ thầy nạp thêm".
- **Không giới hạn số trận mỗi ngày** (giữ quyết định bỏ trần ngày 25/11/2026).

Lý do: thanh tiến trình đã có mức chuẩn theo bậc, nên đánh nhiều chỉ có lợi khi giải đúng thật. Bỏ được lợi thế thuộc đáp án thì không cần chặn số trận, em chăm không bị chặn ngang. Em yếu không mất gì, còn công bằng hơn vì em khá không vượt lên nhờ nhớ đáp án.

Việc mã cần làm:
- `rankPick`: bỏ bước "kho cạn thì lặp câu cố định gặp lâu nhất" cho trận tính điểm; nếu không đủ câu mới cho 10 câu thì đề nghị trận luyện.
- Đặt lại `P.rseen` khi sang mùa mới (`checkSeason`) để mùa mới câu cũ lại là câu mới.
- Thêm chế độ trận luyện (`G.mode='rank'` + cờ `luyen`): `finish` không gọi `applyMatch`, không ghi `tdh`; XP giảm dần theo số trận luyện trong ngày. Máy chủ (`sanitize`) không cần đổi vì trận luyện không đổi `lp`; nếu đếm `matches` thì tách riêng để không chiếm lượt trận.
- `promoPicks`: chỉ lấy câu mới với em; không đủ thì báo thiếu câu, không cho thi bằng câu cũ.
- Màn Thi đấu: hiện "Còn n câu mới" và sửa đoạn luật cho học sinh.

## 2. Câu trạm không vào Thi đấu (chốt 30/11/2026)

- Câu lấy sao của trạm (và câu "Thử ngay" trong chat) **chỉ dùng để học**, không vào Thi đấu, không vào bài kiểm tra thăng hạng.
- Thi đấu dùng: **Kho Thi đấu theo chương** (`phan='thi-dau'`), **Luyện tập chung**, **đề/bài kiểu cũ chưa có trạm** (như hiện nay), vẫn theo mốc chương.

Lý do: tách hẳn học và thi. Em đã xem đáp án, lời giải câu trạm nên ra lại trong Thi đấu là thi trí nhớ. Hiện app gộp mọi câu trạm vào mức 1 nên bậc cao cũng không dùng được.

Hệ quả cần lo: bài nào chuyển sang trạm thì câu kiểu cũ của bài đó rời Thi đấu, nên **Kho Thi đấu phải soạn đủ lớn, ưu tiên câu có tham số, đủ mức 1–4** (xem mục kho câu).

Việc mã cần làm:
- `rankPools`: bỏ qua bài có trạm (`hasTram(t)`), chỉ lấy `isKho(t)`, Luyện tập chung và bài không có trạm.
- Màn giáo viên (tab Thi đấu ở Ngân hàng câu hỏi): hiện số câu Thi đấu còn dùng được theo chương và theo mức, để thầy biết chương nào cần nạp thêm.
- Sửa `docs/ban-do-tram/cu-phap.md`: bỏ câu "để Thi đấu và Làm lại câu sai vẫn dùng được" (chỉ còn Làm lại câu sai).

## 3. Khóa Thi đấu và câu sai ở trạm (chốt 30/11/2026, giải quyết việc treo "đợt 5, câu 5")

- Câu lấy sao trả lời sai vẫn vào **Làm lại câu sai** như hiện nay.
- Nhưng câu sai của **trạm** chỉ tính vào khóa Thi đấu khi **để quá 2 ngày chưa làm lại đúng**: sai ngày D thì em có trọn ngày D, D+1, D+2 để sửa; từ ngày D+3 câu đó mới tính.
- Ngưỡng giữ nguyên: hơn 10 câu (đã tính) thì khóa; còn từ 5 câu trở xuống thì mở.
- Câu sai Ôn tập và bài kiểu cũ: tính ngay như hiện nay.

Lý do: em yếu học vài trạm trong một ngày là đã có hơn 10 câu sai. Khóa ngay thì Thi đấu thành phần thưởng chỉ dành cho em khá. Cho 2 ngày vẫn buộc em sửa, và sửa cách 1–2 ngày thì nhớ lâu hơn (ôn giãn cách).

Việc mã cần làm:
- `nbOpen` / `rankLock` (`client/app.js`): câu trong `nbList()` có `P.rev[k].tid` thuộc bài có trạm (`hasTram`) chỉ đếm khi `vnDay() > addDays(ngày sai, 2)`. Ngày sai lấy từ `due − 1` (`nextReview`/`redoResult` đặt `due = hôm sai + 1`), hoặc thêm trường `wd` (ngày sai) vào `P.rev` cho rõ.
- Màn Thi đấu và màn Làm lại câu sai: ghi "n câu sai ở trạm sẽ tính vào khóa sau ngày …" để em biết hạn.
- Sửa dòng luật cho học sinh trong `ranked`.

## 4. Kho câu Thi đấu (chốt 30/11/2026)

Số liệu đếm trên Supabase 30/11/2026 (bảng `ltt_topics`, bài `published`, chưa lọc mốc; trong ngoặc là số câu có tham số):

| Khối | Bài kiểu cũ mức 1 | mức 2 | mức 3 | mức 4 | Kho Thi đấu |
|---|---|---|---|---|---|
| 6 | 177 (54) | 157 (63) | 125 (43) | 75 (0) | 113 câu (24 tham số) |
| 7 | 114 (57) | 122 (54) | 93 (31) | 89 (2) | chưa có |
| 8 | 99 (51) | 107 (52) | 80 (36) | 85 (0) | chưa có |
| 9 | 60 (41) | 64 (30) | 48 (15) | 48 (0) | 275 câu (27 tham số) |

Luật:
- **Bài chuyển sang trạm thì câu kiểu cũ của bài (câu không dùng làm câu lấy sao) chuyển vào Kho Thi đấu của chương đó**, giữ mức cũ, thành một đợt Kho Thi đấu mới. Không mất câu nào.

Lý do: câu kiểu cũ là phần lớn kho Thi đấu hiện nay; câu em chưa xem đáp án trong trạm hợp để thi.

Việc soạn (không phải mã):
- Skill soạn trạm (`nap-bai-leo-thap`, `docs/soan-bai.md`, hướng dẫn Gemini): khi chuyển một bài sang trạm, tách câu cũ còn lại thành một đợt `phan='thi-dau'`, `chuong='k<khối>-c<chương>'`. Câu trùng với câu lấy sao thì bỏ khỏi đợt Kho.
- Ưu tiên soạn thêm **câu mức 3–4 có tham số** (mức 4 hiện gần như không có): với luật 1, em bậc cao sẽ hết câu mức 4 mới sau vài chục trận.
- Soạn Kho Thi đấu cho khối 7, 8.

Việc mã cần làm:
- Không bắt buộc; có thể thêm vào `scripts/ngan-hang.mjs` một lệnh tách câu `\man` cũ của bài thành đợt Kho Thi đấu.

## 5. Em yếu: giữ nguyên luật bậc (chốt 30/11/2026)

Thầy cân nhắc và không thêm gì (không bỏ tụt bậc ở Đồng/Bạc, không bỏ trừ điểm câu sai ở Đồng, không thêm bảng "Tiến bộ tuần").

Lý do: mỗi em đã chỉ đấu với mức chuẩn của bậc mình (Đồng 40%, mỗi bậc +6%), không đấu trực tiếp với bạn; bảng xếp hạng dưới Thách Đấu không có số thứ tự. Luật 1 (thuộc đáp án không được điểm) và luật 3 (2 ngày để sửa câu sai trạm) đã bớt thiệt cho em yếu.

Ghi lại để xem lại sau một mùa: nếu nhiều em kẹt ở Đồng cả mùa thì cân nhắc lại các phương án trên hoặc chỉnh `rankTarget`.

## 6. Chống sửa dữ liệu bài kiểm tra thăng hạng (chốt 30/11/2026)

Bài kiểm tra vẫn chấm trên điện thoại. Máy chủ kiểm tra hợp lý khi đồng bộ (gói `sync` đã có sẵn), **không thêm lần truy cập Supabase nào**:

Máy chủ chỉ cho `tier` tăng khi gói gửi lên có một bản ghi mới trong `P.prh` (thời điểm sau bản ghi cũ cuối cùng, không ở tương lai) thỏa:
- `ok: true`, `to` đúng bằng bậc mới, `from` đúng bậc cũ;
- `n` = `PROMO_N` (12), `pc` ≥ `promoPass(to)` × 100, từ Bạch Kim `ok3` ≥ 2 (hoặc bằng `n3` nếu đề ít câu mức 3);
- thời gian làm `sec` ≥ 12 câu × 15 giây (3 phút) và ≤ thời gian cả bài;
- thanh tiến trình đã đầy trước đó (`barFull` với dữ liệu cũ của máy chủ);
- số lần thi trong ngày (máy chủ tự đếm, không tin `P.pr`) ≤ `PROMO_PER_DAY`.

Không thỏa thì giữ bậc cũ (như hiện nay máy chủ đã giữ khi vượt mốc).

Lý do: chặn được việc sửa bừa dữ liệu để lên bậc mà không tốn truy cập máy chủ (máy chủ đã từng bị cảnh báo). Chưa chặn được người sửa rất kỹ; thầy vẫn xem mục "Bài kiểm tra thăng hạng (14 ngày)" ở Theo dõi khối.

Việc mã cần làm:
- `promoFinish` (`client/app.js`): ghi thêm `sec` (thời gian làm) vào bản ghi `P.prh`.
- `sanitize` (`lib/validate.js`): kiểm tra như trên trước khi chấp nhận `tier` mới; đếm lượt thi trong ngày ở trường riêng của máy chủ (ví dụ `_prd = {d, n}`); kiểm thử trong `tests/rank.test.mjs` (gửi `tier` cao hơn không kèm bản ghi → giữ bậc; bản ghi `pc` thấp → giữ bậc; 3 lần thi một ngày → lần 3 không được).
