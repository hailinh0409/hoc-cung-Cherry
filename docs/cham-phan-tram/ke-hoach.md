# Chấm phần trăm theo trạm (thầy chốt 07/12/2026)

Bản thử để bấm: [ban-thu.html](ban-thu.html), hoặc bản đăng sẵn: https://claude.ai/artifact/PtSqjUQANWN3PqM8jXnQWq

## Vì sao đổi

- Học sinh bấm rất nhanh để qua lý thuyết. Theo luật hiện nay, bấm nhanh là cách "thắng":
  lý thuyết không cho gì (sao, quả, qua trạm đều nằm ở 4 câu lấy sao cuối trạm), đoán bừa
  trong lý thuyết không mất gì (sai thì thử lại không giới hạn), và quy tắc chống bấm vội
  3 giây chỉ có ở câu lấy sao.
- Sao hiện đã là phần trăm, nhưng trên 4 câu: mỗi câu nặng 25%, một lần bấm nhầm mất một sao.
- Duolingo chấm phần trăm đúng của cả bài, câu sai quay lại cuối bài. Lấy cách đó, giữ những
  gì Cherry cần (ngưỡng qua trạm, "Em cần giúp", rương).

## Quyết định đã chốt

1. **Chấm phần trăm đúng ngay lần đầu** trên **mọi câu em tự làm** trong trạm: bậc ③ của lý
   thuyết và các câu lấy sao. Khoảng 8–12 câu mỗi trạm.
2. **Bậc ① (xem mẫu) và bậc ② (làm cùng) không tính.** Câu dễ hơn mà Cherry chèn sau khi em
   sai cũng không tính: đó là lúc đang học lại.
3. **Câu sai quay lại ở cuối trạm** (phần "Sửa lại"). Lần sửa không tính điểm, nhưng phải
   làm đúng mới xong trạm.
4. **Học sinh thấy phần trăm; bản đồ vẫn hiện sao.** Quả đi theo sao như cũ (`cvSao` chỉ trả
   phần sao mới tăng), nên không cày quả được.

## Luật chi tiết (đề xuất, thầy xem trên bản thử rồi chốt từng dòng)

| Việc | Luật |
|---|---|
| Câu được tính | Màn bậc ③ của lý thuyết bậc thang; câu lấy sao; với bài chat kiểu cũ: câu `\thu` (trừ `\thu[Nhắc nhanh]`) |
| Không tính | Bậc ①, bậc ②, câu dễ hơn chèn sau khi sai, màn chỉ đọc, phần Sửa lại |
| Chống bấm vội | Mọi câu được tính: bấm Kiểm tra dưới 3 giây thì chưa chấm, nhắc "Đọc kĩ đề đã nhé" (giữ `SAO_NHANH_MS`) |
| Khi sai lần đầu | Bong bóng cam: lời `\sai` của phương án đã chọn, **không lộ đáp án**; tiếng `sfx.sai` (nhẹ), không rung. Câu vào hàng Sửa lại |
| Sửa lại (cuối trạm) | Cùng câu, xáo phương án; câu có tham số thì sinh số mới. Đúng: xong câu. Sai lần nữa: Cherry giải từng dòng, đánh dấu "cần ôn" (lịch ôn), cho đi tiếp, **không kẹt** |
| Phần trăm | số câu đúng ngay lần đầu ÷ số câu được tính |
| Sao | ≥ 90%: ★★★ · ≥ 75%: ★★ · ≥ 50%: ★ (qua trạm) · dưới 50%: chưa qua |
| Chưa qua | Giữ luật 02/12: "Làm lượt mới" / "Học lại trạm", cộng `P.fails`, từ lượt 3 vào "Em cần giúp" |
| Quả | Theo sao (`cvSao`), không đổi |
| Màn kết | Vòng phần trăm lớn, sao, quả; danh sách câu: đúng ngay / sửa được / cần ôn |

Thang 90/75/50 với 10 câu: sai 1 câu vẫn ★★★, sai 2 câu ★★, sai 5 câu vẫn qua.
Đoán bừa (4 phương án, 25%/câu) đạt 50% trên 10 câu chỉ khoảng 8%, thấp hơn mức 15–25%
của thang 4 câu hiện nay.

## Ngân sách chữ mỗi màn (thầy lo 07/12/2026: học sinh ngại màn nhiều chữ)

Đếm bằng âm tiết, không tính phương án, nút, bàn phím số và công thức.

| Phần | Tối đa |
|---|---|
| Cả màn | 25 chữ |
| Một bong bóng Cherry | 12 chữ (kiem-tram đang cho 15) |
| Đề câu hỏi | 15 chữ |
| Lời nhắc khi sai (`\sai`, `vi`) | 12 chữ |
| Phần chấm điểm thêm vào màn (nhãn, thông báo) | 3 chữ, còn lại dùng biểu tượng |

Phần chấm điểm không được làm màn nhiều chữ hơn:
- **Mỗi màn một nhãn.** "③ Tự làm ★", "★ Câu 1/4", "↻ Sửa lại". Ngôi sao ★ nghĩa là câu tính
  điểm; Cherry nói điều này **một lần** ở màn vào câu lấy sao, không lặp lại trên từng màn.
- **Sai lần đầu:** chỉ lời nhắc `\sai` cộng dấu nhỏ "↻ sửa sau", không viết câu giải thích luật.
- **Sửa lại sai lần nữa:** chỉ một dòng lời giải, không kèm lời nhắc cũ.
- **Màn kết:** vòng phần trăm, sao, quả, ba nhãn đếm (đúng ngay · sửa được · cần ôn).
  Danh sách từng câu để ở Theo dõi cho thầy, không đặt trên máy học sinh.

Bản thử, đếm cả màn kể cả phương án: trước khi rút gọn 22–49 chữ, màn kết 69 chữ; sau khi
rút gọn 7–39 chữ, màn kết 15 chữ (màn nhiều nhất còn lại là do bốn phương án). Đếm theo
ngân sách (không tính phương án): 5–13 chữ mỗi màn, màn sai 23–26 chữ. Bài bậc thang thật `k6-b1` (49 màn) có trung vị
16 chữ, màn dài nhất 41 chữ ("Tự làm: sửa bài của Mai").

**Thêm vào các bước:** `scripts/kiem-tram.mjs` cảnh báo màn vượt 25 chữ (cả bài chat lẫn file
`ly-thuyet/*.js`), hạ ngưỡng bong bóng Cherry từ 15 xuống 12.

## Không màn nào chỉ để đọc (thầy lo 07/12/2026: em lướt trang chốt định nghĩa, công thức)

Bài `k6-b1` có 49 màn: 8 màn thẻ kiến thức (`loai: 'the'`) chỉ để đọc, nút "Tiếp" hiện sau
0,25 giây (`bac-thang.js:258`); 9 màn Cherry làm mẫu (`mau`) chỉ để xem. Khoảng 1/3 số màn
bấm qua được mà không cần đọc.

Hai cách sửa, dùng cùng nhau:

1. **Thẻ điền** (thay thẻ chỉ đọc). Thẻ hiện với **một** chỗ trống ở đúng từ khóa (tên gọi
   mới, kí hiệu, vế công thức). Em chọn từ đúng trong 3 chip thì thẻ mới "vào Sổ tay" và nút
   Tiếp tục mới mở. Chọn sai thì Cherry nhắc một câu, chọn lại. **Không tính điểm.** Vì em vừa
   làm việc với ví dụ cụ thể ngay trước đó, nên em tự điền được: đây là lúc em tự nói ra
   định nghĩa, không phải đọc lại. Ví dụ:
   - "Mỗi thứ trong nhóm là một ___" [tập hợp · phần tử · con số]
   - "dâu ∈ A đọc là: dâu ___ A" [thuộc · không thuộc · bằng]
   - Công thức (lớp trên): "(a + b)² = a² + ___ + b²" [2ab · ab · 2a + 2b]
2. **Thẻ úp tính điểm.** Màn thẻ úp cuối trạm (`loai: 'up'`, đã có) thành câu **bậc ③ có ★**:
   nhớ lại thẻ mà không được xem. Lướt thẻ lúc đầu thì mất điểm ở đây, nên đọc thẻ có lợi
   ngay trong trạm.

Màn Cherry làm mẫu: thêm một bước "đoán bước tiếp" (chọn trong 2) ở giữa các bước mẫu,
không tính điểm. Làm sau, khi đã đo được hai cách trên.

**Cú pháp đề xuất** (file `ly-thuyet/*.js`): thẻ có thêm trường `dien: { cho: 'phần tử', chon: ['tập hợp', 'phần tử', 'con số'], nhac: '…' }`;
`cho` phải nằm nguyên văn trong `loi` của thẻ, bộ đọc thay nó bằng chỗ trống. Thẻ không có
`dien` thì `kiem-tram.mjs` cảnh báo "thẻ chỉ để đọc".

**Bản thử** đã có: thẻ "Tập hợp, phần tử" và thẻ "Thuộc ∈, không thuộc ∉" dạng điền; câu
"Nhớ lại thẻ" là thẻ úp tính điểm (nên trạm thử có 7 câu được tính).

## Màn học tối giản (thầy chốt 07/12/2026)

Trên màn học lý thuyết của học sinh chỉ có:
1. **Trên cùng:** nút thoát (hỏi lại "Thoát trạm? Lượt này chưa được tính.") và **một thanh tiến độ** có ba vạch sao.
2. **Giữa:** Cherry và bóng chat; câu hỏi; chỗ trả lời (phương án, thẻ điền, hình kéo thả, bàn phím số).
3. **Dưới cùng:** một nút (Kiểm tra / Tiếp tục).

Bỏ khỏi màn học: tên trạm, "Bài 1 · Trạm 1/4" (chuyển sang màn giới thiệu trạm), nhãn giai đoạn,
nhãn từng màn, khung khen và khung nhắc lỗi riêng, nút Sổ tay (có thẻ úp tính điểm thì không
cho mở Sổ tay giữa trạm; Sổ tay ở màn kết và ngoài bản đồ), nút quay lại màn trước.
**Mọi lời** (hướng dẫn, khen, nhắc lỗi, "Đọc kĩ đề đã nhé", lời giải khi sửa vẫn sai) đi qua
bóng chat của Cherry: bóng xanh khi đúng, cam nhạt khi sai.

**Thanh tiến độ, cách 1 (thầy chọn thử 07/12/2026):**
- Phần màu đi theo **vị trí trong trạm**: màn nào cũng nhích (cả thẻ, xem mẫu, làm cùng).
  Câu dễ hơn chèn thêm và phần sửa lại không cộng màn; trong lúc sửa lại thanh đã đầy.
- Ba vạch sao đặt ngay sau câu được tính **sớm nhất có thể** đạt sao đó (nếu đúng hết);
  vạch **sáng theo số câu đúng ngay** (trạm 7 câu: ★ 4 câu, ★★ 6 câu, ★★★ 7 câu).
- Đi qua vạch mà chưa đủ câu đúng: vạch là sao xám viền nét đứt; đủ câu thì sáng và Cherry
  nói "Được ★ đầu tiên rồi!" trong bóng chat.
- **Câu lấy sao rải sau từng ý** (thầy chốt 07/12/2026), nên các vạch giãn ra theo bài: trạm thử
  12 màn, 7 câu tính, vạch ★ ở 67%, ★★ ở 85%, ★★★ ở cuối.
- Hai vạch cách nhau **ít nhất 14% thanh** (và ít nhất 34px); vạch sau giữ chỗ, vạch trước lùi
  sang trái. (★★ và ★★★ chỉ cách nhau một câu tính điểm nên hay sát nhau; luật này tách chúng ra.)

## Thưởng ngay mỗi câu đúng: thanh sao (thầy chốt kiểu A, 07/12/2026)

Thưởng bằng tiến độ nhìn thấy được, **không phát quả từng câu** (phát quả từng câu khiến em
làm nhanh để gom quả, phải tính lại kho quả và trần quả mỗi ngày, và em sai sớm thấy "mất quả").

- Thanh sao ở đầu màn, chung cả trạm. Mỗi câu **đúng ngay lần đầu** làm thanh nhích lên.
  Câu sai: thanh **đứng yên, không bao giờ tụt**.
- Chạm mốc thì sao sáng ngay giữa trạm, kèm lời "★ Được sao đầu tiên!", "★★ rồi!".
  Vạch mốc đặt đúng số câu cần (trạm 7 câu: ★ ở câu thứ 4, ★★ ở câu 6, ★★★ ở câu 7).
- Đúng liền 3 câu: "Đúng liền 3 câu!" (giống combo Thi đấu), không cộng điểm.
- Câu sửa được ở phần Sửa lại: lời khen, không nhích thanh.
- Quả vẫn trao ở màn kết theo số sao.

**Thầy chọn kiểu A.** Hai kiểu đã thử trên bản thử (nút đổi kiểu ở sổ chấm):
- **A · Ba vạch sao:** thấy cả ba mốc từ đầu. Rõ đích, nhưng em sai sớm vẫn thấy vạch ★★★
  mà mình không còn chạm được.
- **B · Chỉ mốc kế tiếp:** chỉ một vạch và dòng "Còn N câu nữa là ★★". Chỉ hiện mốc **còn với
  tới được**; không còn mốc nào thì hiện "Đã có ★★" (hoặc "Cố lên!" khi chưa có sao).

## Câu thầy cần chốt thêm

1. ~~Ngưỡng sao 90/75/50 có hợp không?~~ **Thầy chốt 07/12: hợp.**
2. (Thầy 07/12: các trạm trên bản đồ hiện mỗi trạm một kiểu, chưa thống nhất; chờ bàn.) Bài chat kiểu cũ (chưa có bậc thang) có tính câu `\thu` vào phần trăm không? Tính thì lý
   thuyết cũ hết bị lướt ngay, nhưng câu `\thu` ở đó nhiều câu là "làm cùng", nên dễ hơn.
3. ~~Câu lấy sao giữ ở cuối hay rải sau từng ý?~~ **Thầy chốt 07/12: rải sau từng ý.** (Thưởng ngay mỗi câu đúng: đã chốt thanh sao.)
4. Thẻ điền và thẻ úp tính điểm: làm trong giai đoạn 1 luôn không? (Cần Gemini thêm trường
   `dien` cho 8 thẻ của `k6-b1` và các thẻ của `k6-b2`.)

## Các bước làm (mỗi bước một commit, chạy `npm test`)

### Giai đoạn 1: chấm chung, câu lấy sao rải sau từng ý

1. **`client/chat.js`: hàm chấm chung.** Tách `saoThang` thành `phanTram(nOk, n)` và
   `saoTuPhanTram(pc)` (thang 90/75/50). Viết test trong `tests/` cho các mốc
   (6, 8, 10, 12 câu).
1b. **Rải câu lấy sao theo ý.** Ngân hàng trạm (`ngan-hang/tram/...`): mỗi câu lấy sao có nhãn
   ý `\y{n}`. Lý thuyết bậc thang: mỗi màn có `y` (số ý, thường trùng `nhip`); bài chat cũ: mỗi
   `\phan` là một ý. `saoPick` chọn ít nhất 1 câu cho mỗi ý (đủ 4 câu thì chia đều), câu ý n hiện
   ngay sau màn cuối của ý n; thẻ úp ở cuối trạm. Câu chưa có nhãn ý: dồn cuối như cũ, để trạm
   chưa gắn nhãn vẫn chạy. Gemini gắn nhãn ý cho câu lấy sao (mỗi trạm 1–3 ý).
2. **Sổ chấm của trạm.** Một đối tượng `SO = {cau: [{key, nguon: 'ly'|'sao', dau: true|false, sua: null|true|false}]}`
   đi theo lượt trạm, `client/tram.js` tạo trong `startTram` và truyền vào lý thuyết và chat.
3. **`client/bac-thang.js`: ghi câu bậc ③.** Ở chỗ chấm (đang tăng `VU[cur].sai`), màn có
   bậc 3 và không phải câu `de` chèn thêm thì ghi `dau` vào sổ. Gắn chống bấm vội 3 giây.
   Đổi `am('no')` + rung thành `am('sai')`, bỏ rung.
4. **`client/chat.js`: câu lấy sao bỏ lượt thử lại ngay.** Sai lần đầu: nhắc không lộ đáp
   án, ghi vào sổ, cho đi tiếp. `tram.js:161` đổi `sfx.no()` + rung thành `sfx.sai()`.
5. **Phần Sửa lại.** Sau câu được tính cuối cùng của trạm, nếu sổ có câu sai thì Cherry nói "Sửa lại N câu
   nhé!" và hỏi lại từng câu (dùng `variant` có sẵn để sinh số mới). Ghi `sua` vào sổ.
6. **`saoDone` đọc sổ.** Phần trăm từ sổ, sao từ `saoTuPhanTram`, phần còn lại giữ nguyên
   (`passLevel`, `P.fails`, rương).
7. **Màn kết trạm.** Thêm vòng phần trăm và danh sách câu (ba trạng thái). Lưu phần trăm
   theo trạm (`P.pc[key]`) để Theo dõi hiện được.
8. **Theo dõi (giáo viên, `client/gv.js`).** Cột phần trăm trạm; dòng "Lướt lý thuyết":
   phần lý thuyết dưới N giây và câu bậc ③ sai nhiều.
9. **Chạy thử** bằng dữ liệu giả ở cỡ 390×844, cả học sinh và giáo viên (AGENTS.md mục 3).

### Giai đoạn 2 (sau khi thầy xem số liệu giai đoạn 1)

- Mở lý thuyết bậc thang cho học sinh (`hocsinh: true`) ở `k6-b1`, `k6-b2`.

## Không đổi

- Câu trong ngân hàng (`ngan-hang/tram/...`), file lý thuyết (`ly-thuyet/*.js`): không phải soạn lại.
- Thi đấu, Ôn tập, đề tự luận: giữ cách chấm riêng.
- Bài chưa có trạm (luồng `startLevel` cũ có tim): để nguyên, tự hết khi bài chuyển sang trạm.
