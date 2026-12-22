# Luật Thi đấu (bản chốt với thầy Linh)

Thầy chốt bộ luật ngày 30/11/2026 và giao phiên chính làm mã. Các mục không nhắc tới thì giữ như cũ: mùa 30 ngày, tụt 2 bậc, thanh tiến trình, bài kiểm tra thăng hạng, phong độ Thách Đấu, trừ 1/3 điểm câu sai, giờ cả trận, không hiện đáp án.

**Thách Đấu tính theo số câu đúng (chốt 15/12/2026):** điểm phong độ = tỉ lệ câu đúng (câu tính điểm) trung bình 10 trận gần nhất × 1000; không còn theo điểm trận (mức câu, trừ câu sai, thưởng thời gian). Trận thoát giữa chừng (bấm Thoát, tắt app, nộp quá trễ) không tính: không vào phong độ, không đổi bậc (thầy chọn 15/12/2026; thầy chấp nhận em có thể thoát để né trận khó vì trong trận không biết đúng sai). Bỏ thanh độ vững bậc: đủ 5 trận mà phong độ dưới 700 thì xuống Đại Cao Thủ. Các bậc dưới giữ như cũ. Mã: `tdhTran`, `pdOf`, `sauTran` trong `lib/rank.js`.

Thứ tự làm mã nên theo: 2 → 3 → 1 → 6 (cập nhật 05/12/2026: mục 1 và 3 viết lại) (mục 4 là việc soạn câu, mục 5 không có mã). Để sau (chưa bàn): độ khó câu tự điều chỉnh theo số liệu (kiểu Elo), phần thưởng cuối mùa. Luật cũ vẫn chạy trong mã (`lib/rank.js`, `lib/validate.js`, `client/app.js`: `ranked`, `startRank`, `rankPick`, `rankPools`, `startPromo`, `promoPicks`, `finish`) trừ những điều ghi dưới đây.

## 1. Câu trong Thi đấu: sai thì làm lại với số mới, đúng thì nghỉ (chốt 05/12/2026, thay bản 30/11/2026)

Mục tiêu thầy: em chăm đánh nhiều không chán, câu sai được làm lại thật (đổi số) chứ không bị phạt, cày để thuộc đáp án thì không có lợi. Thầy duyệt "bản tối ưu": sửa ít nhất trên luật chống cạn kho đang chạy (#116).

Mỗi câu với mỗi em có 3 trạng thái: **chưa gặp**, **đang sai**, **đã đúng** (máy chủ ghi sau mỗi trận, trong `rseen`). Câu bỏ trống, hết giờ, thoát giữa trận tính là sai.

Rút đề trận đơn, trong từng mức câu của bậc, theo thứ tự:
1. **Câu đang sai** (tối đa 3 câu mỗi trận, nhãn "Làm lại", tính điểm):
   - có tham số: ra số mới, không trùng bộ số đã sai;
   - cố định (hoặc có tham số mà đã sai hết các bộ số): thay bằng câu chưa gặp cùng bài, cùng mức; không có thì bỏ.
2. **Câu chưa gặp.**
3. **Câu có tham số đã đúng và đã nghỉ đủ 20 lượt trận**: đổi số, tính điểm.
4. Thiếu câu: câu có tham số đã đúng nhưng chưa nghỉ đủ (gặp lâu nhất trước), đổi số, **vẫn tính điểm** (số khác nên không nhớ được đáp án; kho mỏng không phải lỗi của em). Còn thiếu nữa mới tới **câu cố định đã đúng: chỉ được XP** (nhãn "Ôn, chỉ tính XP").

- **Hết câu khó mới (chốt 22/12/2026):** ở mức 2 trở lên, hết câu dùng ngay thì lấy lại câu có tham số **cùng mức** đã gặp (đổi số, tính điểm, lâu chưa gặp ra trước) rồi mới mượn mức khác. Máy chủ không còn chặn trận vì "Đề quá dễ so với bậc của em": đề do chính máy chủ rút, em luôn vào được trận.
- **Lượt trận** đếm mọi trận em đánh (kể cả trận không tính điểm), bộ đếm riêng của máy chủ, để không em nào kẹt.
- Giữ như đang chạy (#116): trận có câu cố định lặp thì chỉ tính điểm trên câu còn lại và cộng/trừ theo tỉ lệ câu được tính; trận toàn câu lặp thì không tính, không vào số trận; Quả Cherry vàng chỉ tính trên câu được tính điểm. Bài kiểm tra thăng hạng cần ít nhất 8/12 câu được tính.
- Câu sai trong Thi đấu **không vào mục Câu sai** (gỡ phần đưa vào của #120).
- Sang mùa mới: xóa dấu đã gặp, mọi câu lại là câu mới, **trừ câu đã thấy đáp án (chốt 11/12/2026)**: mã các câu đã gặp ở mùa trước chuyển sang `rcu` (chỉ máy chủ ghi, giữ 3000 mã gần nhất). Câu cố định và câu có tham số yếu trong `rcu` xếp như câu đã luyện (chỉ XP); câu có tham số thật vẫn là câu mới.
- **Câu có tham số yếu (chốt 11/12/2026)**: đổi số mà vẫn học thuộc được, nên tính như câu cố định ở mọi chỗ trên (đã gặp, đã luyện, đang sai thì thay câu khác cùng bài). Máy chủ tự dựng thử 24 lần (`lib/tham-so-yeu.js`): câu yếu là câu có đáp án không đổi theo số (Đúng/Sai luôn cùng một mẫu, trắc nghiệm luôn cùng một chữ, điền luôn cùng một số, ghép luôn cùng các cặp) hoặc chỉ ra không quá 6 đề khác nhau. Mục lục `ltt_kho` ghi 0 cố định, 2 tham số yếu, 3 tham số thật (mục lục cũ ghi 1 thì máy chủ đọc lại bài). Khi soạn Kho Thi đấu nên tránh câu yếu: cho đáp án đổi theo số, tham số đủ nhiều giá trị. Cách làm: `\Neu{biểu thức}` trong phương án/ý Đúng-Sai (docs/soan-bai.md); soát bằng `node scripts/tham-so-yeu.mjs <file.tex>` (12/12/2026: các file Kho nháp `docs/thi-dau/k*.tex` còn 1 câu yếu là câu chữ thuần, không đổi theo số được).
- **Câu đã làm ở phần luyện tập (chốt 08/12/2026):** câu cố định em đã làm ở Hành trình, Ôn tập, Bài tập cuối chương (có trong lịch ôn `P.rev`) tính là đã gặp: xếp như câu cố định đã đúng (chỉ XP, không tính điểm), không làm câu thay. Câu có tham số đã luyện vẫn là câu mới (đổi số). Trong nhóm câu chưa gặp, rút theo thứ tự: Kho Thi đấu có tham số → Kho Thi đấu cố định → bài học có tham số → bài học cố định (cả Đấu 1–1, phòng lớp).
- Đối kháng và phòng thi cả lớp: rút đề như cũ (ưu tiên câu cả nhóm chưa gặp), vẫn ghi đúng/sai của từng em.
- **Không giới hạn số trận mỗi ngày** (giữ quyết định bỏ trần ngày 25/11/2026).

Việc mã cần làm:
- `rseen` (`lib/thi-dau.js` `ghiDaGap`): mỗi câu `"lượt|mã đề|1 đúng hoặc 0 sai|các mã đề đã sai (tối đa 3, cách nhau bằng dấu phẩy)"`; dạng cũ `"lượt|mã đề"` coi như đã đúng. Bộ đếm lượt `tl` do máy chủ giữ (`validate.js`), sang mùa mới xóa `rseen`.
- `lib/rut-de.js`: thứ tự ưu tiên như trên cho trận đơn và bài kiểm tra thăng hạng; trả thêm cho mỗi câu cờ `lai` (câu làm lại).
- Đổi số tránh mọi mã đề đã sai (`client/app.js` `rankInst`, máy chủ chấm `daGap`).
- Màn Thi đấu: "Còn n câu mới", nhãn "Làm lại" / "Ôn, chỉ tính XP"; sửa đoạn luật cho học sinh.
- Kiểm thử: câu sai → trận sau ra lại số khác; câu đúng → không ra trong 20 lượt khi còn câu mới; kho cạn → câu có tham số vẫn tính, câu cố định chỉ XP; sang mùa → xóa dấu.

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
- Skill soạn trạm (`nap-bai-cho-cherry`, `docs/soan-bai.md`, hướng dẫn Gemini): khi chuyển một bài sang trạm, tách câu cũ còn lại thành một đợt `phan='thi-dau'`, `chuong='k<khối>-c<chương>'`. Câu trùng với câu lấy sao thì bỏ khỏi đợt Kho.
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
- em không đang phải nghỉ thi (`promoNghi`, mục 7).

Không thỏa thì giữ bậc cũ (như hiện nay máy chủ đã giữ khi vượt mốc).

Lý do: chặn được việc sửa bừa dữ liệu để lên bậc mà không tốn truy cập máy chủ (máy chủ đã từng bị cảnh báo). Chưa chặn được người sửa rất kỹ; thầy vẫn xem mục "Bài kiểm tra thăng hạng (14 ngày)" ở Theo dõi khối.

Việc mã cần làm:
- `promoFinish` (`client/app.js`): ghi thêm `sec` (thời gian làm) vào bản ghi `P.prh`.
- `sanitize` (`lib/validate.js`): kiểm tra như trên trước khi chấp nhận `tier` mới; đếm lượt thi trong ngày ở trường riêng của máy chủ (ví dụ `_prd = {d, n}`); kiểm thử trong `tests/rank.test.mjs` (gửi `tier` cao hơn không kèm bản ghi → giữ bậc; bản ghi `pc` thấp → giữ bậc; 3 lần thi một ngày → lần 3 không được).

## 7. Bỏ trần 2 lần thi thăng hạng mỗi ngày, chặn em cày (chốt 07/12/2026)

- Thi bài kiểm tra thăng hạng **không giới hạn số lần mỗi ngày**.
- Chặn em cày (trượt mãi mà vẫn thi tiếp, dùng hết câu mới của kho): **trượt 2 lần liên tiếp** khi thi lên cùng một bậc, hoặc **trượt nặng** (điểm bài thiếu mức đạt từ 20 điểm % trở lên, vd lên Bạc cần 60% mà được ≤ 40%), thì **nghỉ thi thăng hạng đến hôm sau**.
- Chuỗi trượt tính qua các ngày: đã trượt 2 lần liên tiếp thì từ đó mỗi ngày chỉ thi được 1 lần, đến khi đạt. Thi đạt (lên bậc) là xoá chuỗi; thi lên bậc mới đếm lại từ đầu.
- Giữ như cũ: trượt thì thanh lùi 20 điểm, làm lại câu sai của bài, đánh cho đầy thanh mới thi lại; bài cần ≥ 8/12 câu mới.
- Mã: `promoNghi` trong `hoc-cung-cherry/lib/rank.js` (đọc lịch sử thi `P.prh`), máy chủ chặn ở `lib/thi-dau.js` (`taoTran`), màn Thi đấu hiện hộp "Hôm nay em nghỉ thi, mai thi tiếp nhé".
