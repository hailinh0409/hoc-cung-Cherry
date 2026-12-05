# Luật Thi đấu (bản chốt với thầy Linh)

Thầy chốt bộ luật ngày 30/11/2026 và giao phiên chính làm mã. Các mục không nhắc tới thì giữ như cũ: mùa 30 ngày, tụt 2 bậc, thanh tiến trình, bài kiểm tra thăng hạng, phong độ Thách Đấu, trừ 1/3 điểm câu sai, giờ cả trận, không hiện đáp án.

Thứ tự làm mã nên theo: 2 → 3 → 1 → 6 (cập nhật 05/12/2026: mục 1 và 3 viết lại) (mục 4 là việc soạn câu, mục 5 không có mã). Để sau (chưa bàn): độ khó câu tự điều chỉnh theo số liệu (kiểu Elo), phần thưởng cuối mùa. Luật cũ vẫn chạy trong mã (`lib/rank.js`, `lib/validate.js`, `client/app.js`: `ranked`, `startRank`, `rankPick`, `rankPools`, `startPromo`, `promoPicks`, `finish`) trừ những điều ghi dưới đây.

## 1. Câu trong Thi đấu: sai thì gặp lại với số mới, đúng thì không lặp (chốt 05/12/2026, thay bản 30/11/2026)

Mục tiêu thầy: em chăm đánh nhiều không chán, câu sai được làm lại thật (đổi số) chứ không bị phạt, còn cày để thuộc đáp án thì không có lợi.

- **Câu sai có tham số**: ra lại ở các trận sau với **số mới**, tính điểm bình thường. Câu với đúng bộ số em đã sai không ra lại nữa. Ưu tiên ra ở trận ngay sau, tối đa 3 câu như vậy mỗi trận, đúng mức câu của bậc em. Sai tiếp thì lại quay về; đúng thì xong.
- **Câu sai cố định (không tham số)**: câu đó không ra lại; trận sau ưu tiên **một câu khác cùng bài, cùng mức** em chưa gặp. Không còn câu như vậy thì thôi.
- **Câu đúng có tham số**: quay lại sau **20 lượt trận** (đếm mọi trận em đánh, kể cả trận luyện), với số mới, tính điểm bình thường. Đếm theo lượt trận chứ không theo ngày (thầy chốt 05/12/2026): em đánh nhiều thì câu quay lại sớm, kho không cạn, vẫn không thuộc được đáp án vì số khác.
- **Câu đúng cố định**: không ra lại nữa trong mùa, trừ khi cạn kho.
- **Cạn kho**: được ra lại câu cố định đã làm đúng, hoặc câu có tham số chưa đủ 20 lượt trận (gặp lâu nhất trước), gọi là **câu lặp**. Câu lặp **chỉ được XP**: không tính vào điểm trận, thanh tiến trình, phong độ Thách Đấu, Quả Cherry vàng.
- **Trận vừa có câu mới vừa có câu lặp**: tính theo từng câu. Điểm trận (cả điểm đạt và điểm tối đa để so mức chuẩn của bậc) chỉ tính trên câu mới; câu lặp chỉ cho XP. **Dưới 5 câu mới** thì cả trận là **trận luyện**: chỉ được XP (giảm dần theo số trận luyện trong ngày), không đổi thanh, không tính phong độ, không tính nhiệm vụ tuần thưởng quả. App báo "Còn n câu mới" và khi hết: "Hết câu mới, chờ thầy nạp thêm".
- **Bài kiểm tra thăng hạng** chỉ dùng câu chưa gặp hoặc câu sai có tham số (số mới), ưu tiên câu có tham số; không đủ thì báo thiếu câu, không thi bằng câu lặp.
- Câu sai trong Thi đấu **không vào mục Câu sai** (giữ như cũ).
- Sang mùa mới: xóa dấu đã gặp, mọi câu lại là câu mới.
- **Không giới hạn số trận mỗi ngày** (giữ quyết định bỏ trần ngày 25/11/2026).

Lý do: câu sai đổi số là ôn đúng chỗ hổng mà không nhớ được đáp án; câu đúng không lặp nên đánh nhiều chỉ có lợi khi giải đúng câu mới; câu lặp vẫn cho XP để em chăm không bị chặn ngang.

Việc mã cần làm (máy chủ rút đề và chấm từ 04/12/2026, nên phần chính ở máy chủ):
- `rseen` (`lib/thi-dau.js` `ghiDaGap`): ghi thêm kết quả từng câu và các mã đề (bộ số) đã sai, ví dụ `"số trận|mã đề|0 hoặc 1|các mã đề đã sai"`; giữ đọc được dạng cũ (coi như đã đúng). Gộp ở máy (`client/app.js` chỗ nhận `d.rseen`) và `validate.js` giữ trường này theo máy chủ như hiện nay.
- `lib/rut-de.js` và `rankPick`/`rankRank` (bản xem thử): thứ tự ưu tiên câu chưa gặp → câu sai có tham số (tối đa 3, đúng mức) và câu cùng bài thay cho câu cố định đã sai → câu đúng có tham số đã qua 20 lượt trận (tính điểm) → câu lặp (chỉ khi cạn, đánh dấu `lap`). Đổi số tránh mọi mã đề đã sai (`rankInst`, `dung`).
- Chấm (`lib/thi-dau.js`, `lib/rank.js`): bỏ câu lặp khỏi điểm trận và mức chuẩn; dưới 5 câu mới thì trận luyện (không đổi `lp`, `tdh`, `shield`; đếm số trận luyện trong ngày riêng để giảm XP). Bộ đếm lượt trận cho khoảng nghỉ 20 trận tính cả trận luyện; số trận ghi trong `rseen` phải theo bộ đếm này.
- Đối kháng và phòng thi cả lớp (`lib/phong.js`, `lib/phong-lop.js`) dùng chung `rut-de.js`: vẫn ưu tiên câu cả hai em chưa gặp; câu lặp ở đối kháng không tính kết quả đối kháng.
- `promoPicks` / bài kiểm tra thăng hạng: như luật trên.
- Màn Thi đấu: "Còn n câu mới", nhãn "Ôn, chỉ tính XP" trên câu lặp, sửa đoạn luật cho học sinh trong `ranked`.
- Kiểm thử `tests/rank.test.mjs`: sai có tham số → trận sau ra lại khác mã đề; đúng → không ra khi còn câu mới; trận 3 câu mới + 7 câu lặp → trận luyện; trận 7 mới + 3 lặp → chỉ tính 7 câu; câu đúng có tham số không ra ở trận thứ 19 sau đó, được ra (số mới, tính điểm) từ trận thứ 20.

## 2. Câu trạm không vào Thi đấu (chốt 30/11/2026)

- Câu lấy sao của trạm (và câu "Thử ngay" trong chat) **chỉ dùng để học**, không vào Thi đấu, không vào bài kiểm tra thăng hạng.
- Thi đấu dùng: **Kho Thi đấu theo chương** (`phan='thi-dau'`), **Luyện tập chung**, **đề/bài kiểu cũ chưa có trạm** (như hiện nay), vẫn theo mốc chương.

Lý do: tách hẳn học và thi. Em đã xem đáp án, lời giải câu trạm nên ra lại trong Thi đấu là thi trí nhớ. Hiện app gộp mọi câu trạm vào mức 1 nên bậc cao cũng không dùng được.

Hệ quả cần lo: bài nào chuyển sang trạm thì câu kiểu cũ của bài đó rời Thi đấu, nên **Kho Thi đấu phải soạn đủ lớn, ưu tiên câu có tham số, đủ mức 1–4** (xem mục kho câu).

Việc mã cần làm:
- `rankPools`: bỏ qua bài có trạm (`hasTram(t)`), chỉ lấy `isKho(t)`, Luyện tập chung và bài không có trạm.
- Màn giáo viên (tab Thi đấu ở Ngân hàng câu hỏi): hiện số câu Thi đấu còn dùng được theo chương và theo mức, để thầy biết chương nào cần nạp thêm.
- Sửa `docs/ban-do-tram/cu-phap.md`: bỏ câu "để Thi đấu và Làm lại câu sai vẫn dùng được" (chỉ còn Làm lại câu sai).

## 3. Bỏ khóa Thi đấu, câu sai quay lại trong màn Hành trình (chốt 05/12/2026, thay bản 30/11/2026)

Thầy thấy khóa Thi đấu (hơn 10 câu sai thì khóa) gây ức chế và vô tình phạt em học nhiều (làm nhiều thì sai nhiều). Thay bằng ôn xen kẽ:

- **Bỏ hẳn khóa Thi đấu**: trận đơn, đối kháng, bài kiểm tra thăng hạng không còn xét số câu sai. (Luật 2 ngày cho câu sai trạm bản 30/11 không cần nữa.)
- **Câu sai ở Hành trình và Ôn tập** vẫn vào mục Câu sai, và **tự quay lại trong các màn/trạm sau**: mỗi màn chèn tối đa **2 câu ôn**, câu sai lâu nhất trước.
  - Câu có tham số: ra lại đúng câu đó với **số mới**.
  - Câu cố định: thay bằng câu khác cùng bài (như Làm lại câu sai). Không có câu thay thì để lần sau.
- **Câu ôn không gây ức chế**: xen giữa màn, có nhãn "Câu ôn"; sai **không mất tim**, **không tính sao**; đúng thì gạch khỏi Câu sai và được XP như thường; sai thì ở lại và quay về màn sau.
- Trang **Làm lại câu sai** vẫn giữ cho em muốn dọn nhanh, không bắt buộc.
- Màn Theo dõi khối của thầy hiện số câu sai còn tồn của từng em.

Lý do: em được ôn đúng chỗ hổng ngay trong lúc học, cách quãng (nhớ lâu hơn), không bị chặn khỏi phần vui nhất của app.

Việc mã cần làm:
- Bỏ `NB_LOCK`, `NB_UNLOCK` (`lib/rank.js`), `rankLock`, `nbOpen`, `P.rlock` và các thông báo khóa (`ranked`, `startRank`, `startPromo`, `finish`, `redo`).
- `pickTwin`: câu có tham số thì ưu tiên chính câu đó đổi số trước, rồi mới tìm câu khác cùng bài (áp dụng cả trang Làm lại câu sai).
- `startLevel`: lấy tối đa 2 câu từ `nbList()` (theo ngày sai cũ nhất) qua `pickTwin`, chèn xen vào `G.qs` với `_of` và cờ `on`; khi trả lời dùng `redoResult` như chế độ `so`; câu `on` không trừ tim, không tính vào sao và điểm màn.
- Theo dõi khối: thêm cột số câu sai còn tồn.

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

Lý do: mỗi em đã chỉ đấu với mức chuẩn của bậc mình (Đồng 40%, mỗi bậc +6%), không đấu trực tiếp với bạn; bảng xếp hạng dưới Thách Đấu không có số thứ tự. Luật 1 (câu đúng không lặp, câu sai đổi số) và luật 3 (bỏ khóa, câu sai quay lại trong màn) đã bớt thiệt cho em yếu.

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
