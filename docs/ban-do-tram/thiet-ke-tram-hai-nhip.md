# Thiết kế lại trạm trên bản đồ: một đường đi, hai nhịp độ

Claude soạn ngày 08/12/2026, **chờ thầy duyệt**. Chưa sửa mã app.

Yêu cầu của thầy (08/12/2026): nghiên cứu lại màn bản đồ để vừa giúp em học khá **ôn lại bài**, vừa giúp em yếu, trung bình **hiểu bài và tự làm được**. Bài ngắn gọn, tối giản. Màn nào cũng giao cho em một việc cụ thể, không để em bấm bừa cho qua. Thiết kế dựa trên căn cứ khoa học sư phạm. Lưu ý: học lý thuyết trên app rất chán, các em lười đọc và hay bấm cho qua.

Thiết kế này **không thay** kiểu gọn (PR #148) mà xây tiếp trên nó: thêm hai trường vào file lý thuyết và một dấu ôn trên bản đồ. Phần chấm sao theo phần trăm để riêng ở PR #141.

---

## 1. Chỗ chưa ổn hiện nay

1. **Em giỏi và em yếu đi cùng một con đường.** Trạm nào cũng bắt đầu bằng phần học lý thuyết, rồi mới đến 4 câu lấy sao. Em đã biết bài vẫn phải đi hết các lượt học. Em thấy chán, bấm nhanh cho qua, và tập luôn thói quen bấm nhanh.
2. **Em khá không có chỗ ôn trên bản đồ.** Trạm đã có sao thì nằm yên mãi. Không có gì nhắc em quay lại khi sắp quên.
3. **Vẫn còn màn chỉ đọc**: màn mẫu bấm "Bước tiếp", thẻ Mẹo đầu lượt. Các em lướt qua những màn này.
4. **Câu hai phương án đoán trúng một nửa.** Em bấm bừa vẫn qua được khá nhiều câu trong lượt học.
5. **Đã chống bấm bừa ở câu lấy sao** (chờ 3 giây, chỉ tính đúng lần đầu, có câu điền số), **nhưng chưa chống trong lượt học.**

## 2. Ý chính trong một câu

> Mỗi trạm mở đầu bằng **2 câu Thử sức**. Em làm đúng cả hai thì đi thẳng lấy sao (nhịp nhanh, để ôn). Em sai thì học các lượt ngắn, cuối cùng làm lại đúng câu đã sai lúc đầu (nhịp chậm, để hiểu). Trạm đã qua sẽ **mờ dần** trên bản đồ khi đến hạn ôn.

Không bắt em tự chọn "giỏi" hay "yếu". App tự chia nhịp dựa vào kết quả của em (em tự đánh giá mình thường sai, nhất là em yếu).

## 3. Luồng một trạm

```
Chạm trạm
  │
  ▼
THỬ SỨC: 2 câu, điền hoặc xếp, không đoán được        ~30 giây
  │
  ├─ đúng cả 2 lần đầu ──► "Em nắm rồi!" + thẻ Mẹo vào Sổ tay
  │                           [Lấy sao]   (nút phụ: Vẫn muốn học)
  │                              │
  └─ sai ít nhất 1 câu ──► "Chưa sao, mình học nhé!"
                              │
                              ▼
                       HỌC: 2–3 lượt kiểu gọn          mỗi lượt ~2–3 phút
                         Làm mẫu có chỗ trống → làm cùng → tự làm
                         Cuối lượt: Mẹo có ô trống, em điền
                              │
                              ▼
                       KHÉP VÒNG: làm lại 2 câu Thử sức (đổi số)
                         "Lúc đầu chưa được, giờ em làm được rồi!"
                              │
                              ▼
LẤY SAO: 4 câu như hiện nay (chấm theo PR #141)
```

- **Em khá**: khoảng 30 giây Thử sức rồi 4 câu lấy sao, tổng khoảng 3 phút mỗi trạm. Đây là nhịp ôn bài.
- **Em yếu, trung bình**: Thử sức, 2–3 lượt học, khép vòng, lấy sao; khoảng 8–10 phút, chia thành lượt ngắn có màn mừng, nghỉ giữa chừng được.
- **Lưới đỡ cho em yếu** (giữ cái đã có, không thêm loại màn mới):
  - Một câu sai thì quay lại cuối lượt **với số khác** (kiểu gọn đã có quay lại, nay thêm đổi số khi câu có tham số).
  - Sai 2 lần cùng một ý thì hiện lại ví dụ của lượt, em điền bước cuối.
  - Thử sức sai ở kĩ năng nền (lớp dưới) thì hiện chip **Cần nhớ** trỏ về trạm cũ (đã có từ 01/12/2026).
  - Trượt lấy sao 3 lượt thì vào "Em cần giúp" của thầy (đã có).

## 4. Bảy luật cho mỗi màn (người soạn phải theo)

1. **Mỗi màn một động từ**: Chạm, Kéo, Điền, Xếp, Nối hoặc Chọn. **Không có màn chỉ đọc.** Màn mẫu cũng phải có việc: Cherry làm các bước đầu, em điền bước cuối (bài giải mẫu có chỗ trống).
2. **Ít chữ**: câu hỏi tối đa khoảng 20 chữ; Mẹo tối đa khoảng 15 chữ; lời giải khi sai tối đa khoảng 12 chữ. Màn vừa một màn điện thoại, không cuộn.
3. **Mẹo không để đọc suông.** Đầu lượt Mẹo hiện một dòng như hiện nay. **Cuối lượt Mẹo hiện lại có một ô trống**, em điền hoặc chọn chữ còn thiếu (thay cho thẻ úp). Em không đọc kĩ lúc đầu thì cuối lượt sẽ phải nhớ lại.
4. **Khó đoán mò**: mỗi lượt tối đa 1 câu hai phương án. Ưu tiên điền số, xếp thẻ, nối cặp. Phương án sai phải là lỗi thật của học sinh (có `\sai`), không phải phương án cho có.
5. **Sai thì phải sửa**: không có nút Bỏ qua. Câu sai quay lại cuối lượt, đổi số nếu được.
6. **Hình và đồ vật trước, kí hiệu sau.** Mỗi ý mới mở bằng một ví dụ cụ thể em làm được bằng kiến thức cũ.
7. **Phản hồi ngay và nói vì sao**: sai thì hiện đáp án kèm một lý do ngắn chỉ đúng chỗ nhầm; đúng thì một chữ khen, đi tiếp ngay.

## 5. Chống bấm bừa trong lượt học

Đã có ở câu lấy sao: chờ 3 giây mới chấm, chỉ tính câu đúng ngay lần đầu, mỗi lượt có ít nhất một câu điền số. Thêm cho lượt học:

- **Nhận ra bấm bừa**: 3 câu liền nhau vừa sai vừa trả lời dưới 4 giây. Khi đó Cherry dừng lại: "Mình làm chậm lại nhé, đọc kĩ câu này đã", câu kế là câu điền có ví dụ đi kèm. Ghi một lần "bấm nhanh" cho thầy xem ở Theo dõi (như câu lấy sao).
- **XP lượt học tính theo câu đúng ngay lần đầu**, không theo số màn đi qua. Bấm bừa thì đi hết lượt vẫn ít XP.
- **Thử sức chỉ có câu điền hoặc xếp**, nên em không thể đoán trúng để bỏ qua phần học. Đoán trúng cũng không sao, vì sau đó vẫn phải lấy sao.

## 6. Trên bản đồ: ôn giãn cách cho em khá

- Trạm đã có sao đến hạn ôn (sau 1, 3, 7, 21 ngày; dùng `lib/srs.js` đã có) thì **sao trên trạm mờ đi** và có dấu nhỏ ↻.
- Chạm trạm mờ: **Ôn nhanh 5 câu trộn** từ mọi trạm đang đến hạn (không chỉ trạm đó), không có phần học. Đúng từ 4 câu thì các trạm ấy sáng lại và hạn ôn kế lùi xa hơn. Sai câu nào thì trạm đó giữ hạn gần.
- Ôn nhanh tính là một nhiệm vụ hằng ngày (thanh Nhiệm vụ đã có), không thêm nút mới trên bản đồ.
- Bản đồ vẫn chỉ có **một trạm sáng nhất là trạm đang học**, Cherry đứng cạnh. Trạm mờ chỉ hiện dấu nhỏ, không kéo em khỏi đường chính.

Em yếu ít bị ảnh hưởng: hạn ôn chỉ tính cho trạm đã có sao, và Ôn nhanh luôn là việc thêm, không khóa đường đi.

## 7. Căn cứ khoa học

| Cách làm trong thiết kế | Căn cứ | Ý chính của nghiên cứu |
|---|---|---|
| Thử sức đầu trạm; em biết rồi thì bỏ qua phần học | Hiệu ứng đảo ngược do trình độ (Kalyuga, Ayres, Chandler & Sweller, 2003) | Hướng dẫn chi tiết giúp người mới học, nhưng làm người đã biết học kém đi và chán. Cần đo trình độ để chia hướng dẫn. |
| Em yếu làm Thử sức dù sai, rồi làm lại cuối trạm | Hiệu ứng làm bài trước khi học (Richland, Kornell & Kao, 2009) | Cố trả lời trước khi học, kể cả trả lời sai, giúp nhớ bài học sau đó tốt hơn so với chỉ đọc. |
| Học chia lượt ngắn, mỗi màn một việc, hình trước kí hiệu | Thuyết tải nhận thức (Sweller, 1988); nguyên tắc chia đoạn, gọn, làm nổi (Mayer, *Multimedia Learning*) | Trí nhớ làm việc rất hẹp. Ít chữ, chia nhỏ, bỏ phần thừa thì người học yếu theo kịp. |
| Làm mẫu → làm cùng → tự làm; bài mẫu có chỗ trống | Hiệu ứng bài giải mẫu (Sweller & Cooper, 1985); rút dần bước mẫu (Renkl & Atkinson, 2003); giàn giáo (Wood, Bruner & Ross, 1976) | Người mới học hiểu nhanh hơn khi xem lời giải mẫu, rồi được rút dần từng bước để tự làm. |
| Cụ thể trước, kí hiệu sau | Rút dần tính cụ thể (Fyfe, McNeil, Son & Goldstone, 2014) | Bắt đầu từ đồ vật, hình rồi chuyển dần sang kí hiệu thì hiểu sâu và áp dụng được sang bài mới. |
| Mẹo có ô trống cuối lượt | Hiệu ứng tự tạo ra (Slamecka & Graf, 1978); hiệu ứng kiểm tra (Roediger & Karpicke, 2006) | Tự điền, tự nhớ lại thì nhớ lâu hơn nhiều so với đọc lại. |
| Phản hồi ngay, nói chỗ nhầm | Phản hồi (Hattie & Timperley, 2007) | Phản hồi hiệu quả nhất khi chỉ rõ sai ở đâu và làm thế nào cho đúng, không chỉ "đúng/sai". |
| Lấy sao đủ mới qua trạm; sai thì làm lượt mới | Học tập làm chủ (Bloom, 1968; tổng hợp của Kulik, Kulik & Bangert-Drowns, 1990) | Chỉ sang ý mới khi đã nắm ý trước; em yếu tiến bộ rõ nhất theo cách này. |
| Nhận ra bấm bừa và dừng lại | "Lách hệ thống" trong phần mềm dạy học (Baker, Corbett, Koedinger & Wagner, 2004) | Học sinh đoán liên tục hoặc bấm qua gợi ý học được rất ít; phát hiện được bằng thời gian và chuỗi sai, và cần chặn ngay. |
| Trạm mờ dần, ôn sau 1–3–7–21 ngày | Ôn giãn cách (Cepeda và cộng sự, 2006) | Ôn rải theo khoảng cách tăng dần nhớ lâu hơn nhiều so với ôn dồn một lần. |
| Ôn nhanh trộn câu nhiều trạm | Luyện xen kẽ trong Toán (Rohrer & Taylor, 2007; Rohrer, Dedrick & Stershic, 2015) | Trộn nhiều dạng buộc em nhận ra dạng bài và chọn cách làm; kết quả kiểm tra sau đó cao hơn hẳn làm từng dạng riêng. |

## 8. Bỏ đi cho gọn

Giữ đúng tinh thần kiểu gọn, thiết kế này **không thêm loại màn mới**. Những thứ bỏ hoặc gộp:
- Thẻ úp cuối trạm → thay bằng Mẹo có ô trống cuối mỗi lượt.
- Màn mẫu chỉ bấm "Bước tiếp" → thay bằng bài mẫu có chỗ trống.
- Câu "dễ hơn" soạn riêng → thay bằng chính câu đó với số khác, hoặc ví dụ của lượt hiện lại.
- Nhịp Tự làm riêng một câu `chon` → thay bằng khép vòng (làm lại 2 câu Thử sức).

## 9. Người soạn chỉ thêm hai trường

Lấy Toán 6 Bài 1 Trạm 2 (đang làm thử kiểu gọn) làm ví dụ:

```js
2: {
  ten: 'Viết tập hợp bằng cách liệt kê',
  thu: [                                   // MỚI: 2 câu Thử sức, chỉ điền hoặc xếp; cuối trạm hỏi lại (đổi số nếu có)
    ['Chạm các chữ số của $2026$', { ten: 'H', xep: ['2', '0', '6'], kho: ['2', '0', '2', '6'] }, 'Chữ số $2$ lặp lại, chỉ viết một lần.'],
    ['Tập hợp các chữ cái của từ NANA có mấy phần tử?', { dien: '2' }, 'Chỉ có N và A.'],
  ],
  gon: [
    { luot: 'Liệt kê',
      meo: 'Liệt kê là kể **đủ** phần tử, mỗi phần tử viết **một lần**.',
      meoTrong: 'mỗi phần tử viết ___ lần',  // MỚI: cuối lượt em điền "một"
      vd: 'Các chữ số của $2026$: $H = {2; 0; 6}$',
      cau: [ /* như kiểu gọn hiện nay */ ] },
  ],
},
```

- `thu`: đúng 2 câu, cùng cú pháp câu của kiểu gọn, nhưng chỉ được là xếp thẻ hoặc điền (`dien`). Bộ soát báo lỗi nếu là câu chọn.
- `meoTrong`: Mẹo viết lại với một chỗ `___`; chữ bị che phải có trong `meo`. Không ghi thì máy tự che từ in đậm đầu tiên.
- Kiểu điền `{ dien: '2' }` hiện chưa có trong kiểu gọn; cần thêm (đã có ở câu `exfb`, chỉ cần nối vào).

## 9b. Bản thử: mỗi khối một kiểu bài (thầy giao 08/12/2026)

Thầy yêu cầu làm thử trên artifact trước khi đưa vào app, giao diện tối giản, mỗi màn từ trên xuống: **1. thanh tiến trình · 2. Cherry và bóng thoại · 3. phần thao tác · 4. nút điều hướng.** Bản thử: [thu-hai-nhip/index.html](thu-hai-nhip/index.html) (ảnh Cherry lấy từ `hoc-cung-cherry/public/cherry/`).

| Lớp | Kiểu bài (nguyên mẫu) | Trạm | Việc em làm |
|---|---|---|---|
| 6 | Khái niệm (D) | Bài 1: Viết tập hợp bằng cách liệt kê | Xếp thẻ vào ngoặc nhọn, điền số phần tử |
| 7 | Hình học (C) | Bài 8: Hai góc đối đỉnh | Chạm góc trên hình, tính góc |
| 8 | Quy tắc biến đổi (B) | Bài 6: Bình phương của một tổng | Điền hệ số, xếp các bước khai triển |
| 9 | Bài toán thực tế (A) | Bài 3: Lập hệ phương trình từ đề bài | Chạm câu trong đề, ghép thẻ thành phương trình |

Cách trình bày trong bản thử:
- **Thanh tiến trình** chia ba đoạn: Thử sức · Học · Làm lại. Em qua Thử sức thì hai đoạn sau gạch chéo (bỏ qua).
- **Bóng thoại của Cherry là chỗ duy nhất có lời**: câu hỏi, lời khen, đáp án kèm lý do khi sai. Không có dải kết quả riêng; Cherry đổi nét mặt theo đúng, sai.
- **Phần thao tác** chỉ có thứ để chạm: hình, thẻ, ô trống với bàn phím số riêng (không bật bàn phím điện thoại che màn), phương án. Mẹo là một dải vàng một dòng, chỉ hiện ở câu cần.
- **Một nút duy nhất** ở đáy: Kiểm tra → Tiếp tục (xanh khi đúng, đỏ khi sai). Màn quyết định sau Thử sức có thêm một nút chữ "Vẫn muốn học".

## 9c. Lượt dạy lần đầu (thầy chốt hướng 08/12/2026)

Thầy: trước đây mỗi trạm chỉ có bài tập, chỉ hợp với em **ôn lại**; điểm mấu chốt là em **học lần đầu**. Bài tập chỉ bắt em nhớ lại điều đã biết, nên em học lần đầu chỉ biết đoán. Người mới học cần được chỉ cho thấy (Sweller & Cooper, 1985; Mayer, 2004; Alfieri và cộng sự, 2011), nhưng không bằng cách bắt đọc chữ. Vì vậy trạm có hai phần: **lượt dạy** cho em học lần đầu, **lượt ôn** (bài tập) cho em ôn lại; Thử sức quyết định em vào lượt nào.

Khuôn lượt dạy: **Nhớ lại → Khám phá → Gọi tên → Xem mẫu → Tự làm**, mỗi màn một việc:
- Cherry **đọc thành tiếng**, em không phải đọc (nguyên tắc kênh: Mousavi, Low & Sweller, 1995). Chạm bóng thoại để nghe lại.
- **Khám phá** trên hình trước khi gọi tên; **đặt hai trường hợp cạnh nhau** (Schwartz & Bransford, 1998).
- **Gọi tên** rồi chạm ngay vào phần trên hình ứng với tên.
- **Xem mẫu và đoán bước tiếp**: Cherry giải ví dụ từng bước, trước mỗi bước em đoán; sai thì Cherry giải thích ngay, không tính sao (Chi, 1994; Renkl, 1997).
- **Rút dần**: em làm dòng cuối, rồi cả bài, rồi chọn lý do (Renkl & Atkinson, 2003).

Bản thử Toán 7, Hai góc đối đỉnh, 13 màn: [thu-hai-nhip/day-lan-dau.html](thu-hai-nhip/day-lan-dau.html), artifact https://claude.ai/artifact/5quX3LK2YJvwoMSxz5n5a7 . Giọng đọc trong bản thử là giọng tiếng Việt có sẵn trên máy (máy nào không có thì Cherry im); bản thật dùng giọng thu sẵn (`docs/tien-do/tts-nghien-cuu.md`).

## 9d. Trạm thành câu đố (thầy đồng ý làm thử 08/12/2026)

Thầy hỏi: làm sao màn học trên bản đồ giống game giải đố. Điểm mấu chốt: **Toán chính là luật chơi**, không phải bọc câu trắc nghiệm trong vỏ game. Khi Toán nằm trong luật chơi, trẻ học được nhiều hơn và tự chơi lâu hơn hẳn (Habgood & Ainsworth, 2011). Game có giàn giáo đỡ người chơi hiệu quả hơn game chỉ thêm điểm thưởng (Clark, Tanner-Smith & Killingsworth, 2016).

Năm luật cho một câu đố:
1. Đích rõ, luật ít ("mở két"), không cần đọc đề dài.
2. Màn dạy luật: màn đầu ai cũng qua, mỗi màn sau thêm đúng một điều mới.
3. Thử thoải mái, sai không mất gì; nhưng thử vội 3 lần liền thì khóa nút 3 giây.
4. Gợi ý từng nấc thay cho đáp án; sao tính theo số gợi ý (3 sao, mỗi gợi ý bớt 1, sai từ 3 lần bớt 1, ít nhất 1 sao).
5. Màn cuối bỏ hình, thành bài chữ như SGK; gợi ý đầu là "Cherry vẽ hình giúp", không mất sao.

Bản thử **Két góc** (Toán 7, hai góc đối đỉnh), 7 két: [thu-hai-nhip/ket-goc.html](thu-hai-nhip/ket-goc.html), artifact https://claude.ai/artifact/JXGrmLkcfURFt18g9qYwzQ .

| Két | Việc của em | Em dùng điều gì |
|---|---|---|
| 1. Làm quen | Kéo xoay yy' cho ∠xOy = ∠yOx' | Kề bù cộng lại 180° (thấy số trực tiếp) |
| 2. Tìm luật | Xoay nhiều lần, chạm hai góc luôn bằng nhau | Tự tìm ra: đối đỉnh thì bằng nhau |
| 3. Số bị che | Chỉ thấy ∠xOy, xoay cho ∠x'Oy' = 115° | Đối đỉnh |
| 4. Che kĩ hơn | Chỉ thấy ∠xOy, xoay cho ∠y'Ox = 40° | Kề bù |
| 5. Két ba ổ | Hình khóa, biết một góc, điền ba góc | Cả hai luật |
| 6. Ba đường thẳng | Biết hai góc, điền ba góc | Hai luật + ba góc ghép thành góc bẹt |
| 7. Trên giấy | Bài chữ không hình: ∠AOC + ∠BOD = 140° | Như bài SGK |

Gắn vào bản đồ: mỗi bài một vùng câu đố, mỗi trạm một màn. Két 1–2 thay cho phần Khám phá của lượt dạy; két 3–7 thay cho lượt ôn và câu lấy sao (đổi số mỗi lần chơi). Mỗi kiểu câu đố phải viết mã riêng, nhưng dùng lại được cho nhiều bài; người soạn chỉ viết số liệu cho từng két.

## 10. Đo xem có hiệu quả không

Thử trên 1–2 lớp trong 2 tuần, chỉ bật cho lớp 6 Chương 1. So với trước khi đổi:
- Tỉ lệ em qua Thử sức, và điểm lấy sao của nhóm qua Thử sức với nhóm học đủ lượt (nhóm qua Thử sức mà lấy sao thấp thì Thử sức đang quá dễ).
- Số lần "bấm nhanh" trong lượt học và câu lấy sao.
- Tỉ lệ em bỏ ngang giữa lượt; thời gian trung bình mỗi trạm theo hai nhóm.
- Số trạm được ôn lại sau 7 ngày, và tỉ lệ đúng khi ôn.

## 11. Thầy cần chốt

1. **Qua Thử sức thì bỏ qua phần học**, nhưng vẫn phải lấy sao? (Claude đề xuất: có. Nút phụ "Vẫn muốn học" cho em muốn xem.)
2. **Trạm mờ dần khi đến hạn ôn**: có làm em yếu thấy bị "mất sao" và nản không? (Claude đề xuất: chỉ mờ, không trừ sao; Ôn nhanh không bắt buộc.)
3. Làm thử trước trên **Toán 6 Bài 1, cả 4 trạm**, rồi cho một lớp học thử?

## 12. Các bước làm sau khi thầy duyệt

1. Thêm `thu`, `meoTrong`, kiểu điền vào bộ đọc kiểu gọn (`client/bac-thang.js`) và bộ soát (`scripts/kiem-ly-thuyet.mjs`).
2. Luồng trạm: Thử sức → (bỏ qua hoặc học) → khép vòng → lấy sao (`client/tram.js` `batLy`, `startTram`).
3. Nhận ra bấm bừa trong lượt học; XP theo câu đúng lần đầu.
4. Bản đồ: hạn ôn theo trạm, trạm mờ, Ôn nhanh trộn câu (`client/tram.js` `tramRows`, `lib/srs.js`, nhiệm vụ hằng ngày).
5. Soạn lại Toán 6 Bài 1 bốn trạm theo luật mục 4; chạy học thử trên điện thoại cỡ 390×844 cho cả ba kiểu em: làm đúng hết, sai vài câu, bấm bừa.
6. Viết hướng dẫn soạn ngắn cho Gemini (thêm vào `docs/ly-thuyet-bac-thang/cu-phap.md`).
