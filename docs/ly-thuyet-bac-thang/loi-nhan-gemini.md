# Lời nhắn cho Gemini: soạn lý thuyết bậc thang một bài

Bạn soạn **phần học lý thuyết** của một bài Toán trong app Học cùng Cherry (CLB Toán - Anh Ngọc Linh), cho học sinh THCS **mức trung bình**. Bài viết thành một file dữ liệu JavaScript, theo đúng cú pháp và cách dạy trong phần "Cú pháp" bên dưới. File mẫu đã được thầy duyệt là Toán 6 Bài 1 (`k6-b1.js`), cũng có trong gói này.

Gói này gồm, theo thứ tự:
1. Lời nhắn này.
2. Cú pháp và cách dạy bậc thang (`cu-phap.md`).
3. File mẫu `k6-b1.js`.
4. Yêu cầu cần đạt của bài (trích Chương trình 2018).
5. File `.tex` của bài cần soạn: tên các trạm (`\begin{tram}{…}`), lý thuyết cũ và **câu lấy sao** của từng trạm.

## Việc cần làm

Soạn file `hoc-cung-cherry/ly-thuyet/<mã bài>.js` cho **mọi trạm** trong file `.tex`.

1. **Trước khi viết mã, lập phiếu thiết kế** cho từng trạm và đặt ở đầu file dưới dạng chú thích `//`:
   - ý mới của trạm (1–2 ý);
   - chỗ học sinh trung bình hay nhầm (ít nhất 2 chỗ, cụ thể);
   - tình huống mở đầu bằng việc thật, đồ vật quen;
   - các câu lấy sao của trạm đó trong `.tex` thuộc dạng nào, để phần học **không lặp lại** đúng dạng và ngữ cảnh đó.
2. **Viết file** theo phiếu. Mỗi ý mới đi đủ ba bậc: ① Cherry làm mẫu → ② làm cùng → ③ tự làm.
3. **Tự soát** theo bảng kiểm bên dưới trước khi trả lời.

## Quy tắc thầy đã chốt (bắt buộc)

- **Bám SGK Kết nối tri thức**: đúng bài, đúng phạm vi, đúng thuật ngữ và kí hiệu. Câu chữ của mình; lời SGK chỉ để trong trường `sgk` của thẻ (học sinh xem trong Sổ tay).
- **Tên trạm** (`ten`) chép đúng tên trong `\begin{tram}{…}` của `.tex`. Số trạm 1, 2, 3… theo thứ tự trong `.tex`.
- **Bậc ③ "Tự làm" ở nhịp cuối chỉ có 1 câu** `chon` có `chac: true`, kèm `nhan` và `de` (câu dễ hơn). Sau câu đó là thẻ úp (`up`) rồi màn `xong`. Câu lấy sao của `.tex` lo phần luyện còn lại.
- **Không đụng file `.tex`** và câu lấy sao.
- Đầu mỗi trạm từ trạm 2 trở đi: **một câu ôn ngắn** về ý trạm trước (`can: 'on'`).
- `hocsinh: false` (thầy thử xong mới bật).
- Mỗi trạm 10–15 màn. **Lời Cherry tối đa khoảng 110 kí tự** (2 dòng trên điện thoại). Mỗi màn một việc.
- Không dùng dấu `\` (lệnh LaTeX). Gõ thẳng kí hiệu: `∈ ∉ ℕ ℕ* ℤ ≤ ≥ ≠ × · ÷ √ π ∣`. Chữ toán đặt trong `$…$`.
- Khối `const CAN = {…}` đặt đầu file: **giữ các khóa** của file mẫu nhưng **viết lại phần ví dụ cho đúng bài này** (file mẫu nói "giỏ quả", "tập hợp", đó là của Bài 1). Thêm khóa mới nếu cần, mỗi khóa ghi rõ căn cứ khoa học.
- Màn `xong` cuối trạm nói "Giờ cậu làm **4** câu lấy sao nhé" (app mỗi lượt lấy 4 câu, dù `.tex` có 8 câu).
- Số có chữ số viết bằng chữ, có gạch trên (như $ab$ có gạch trên trong SGK): gõ `$‾ab‾$` (dấu ‾ ở hai đầu).
- Dòng của màn `dong` (trường `trai`) ngắn, tối đa khoảng 26 kí tự, để không bị nút che trên điện thoại.
- Mỗi phương án sai của câu `chon` có `vi` nói rõ **vì sao sai** bằng lời của học sinh.
- Gọi học sinh là "cậu", Cherry xưng "tớ". Tên bạn trong bài: An, Bình, Chi, Dũng, Mai…

## Chưa có trong bộ máy (đừng dùng, ghi vào phần "Cần thêm" ở cuối)

Phân số dạng chồng, căn nhiều tầng, số mũ (lũy thừa), hình vẽ, tia số/trục số, bảng. Nếu bài cần những thứ này, viết bằng lời hoặc dạng một dòng tạm thời và **ghi rõ ở cuối câu trả lời** chỗ nào cần Claude thêm vào bộ máy.

## Bảng kiểm trước khi trả lời

- [ ] Có phiếu thiết kế ở đầu file cho từng trạm.
- [ ] Đủ mọi trạm của `.tex`, tên trạm trùng khớp.
- [ ] Mỗi ý mới đủ ① ② ③; ý khó thì bậc ② làm hai lượt.
- [ ] Nhịp cuối: đúng 1 câu tự làm (`chac`, `nhan`, `de`), rồi thẻ úp, rồi `xong`.
- [ ] Không câu nào trùng dạng và ngữ cảnh với câu lấy sao của trạm.
- [ ] Mỗi phương án sai có `vi`; mỗi câu `chon` có đúng một `dung: true` và có `giai`.
- [ ] Số dấu `$` chẵn, không có dấu `\`, biểu tượng quả chỉ dùng `:tao: :dau: :cherry: :chuoi: :cam: :nho: :le: :dua:`.
- [ ] Nét mặt Cherry chỉ dùng danh sách trong cú pháp.

## Cách trả lời

1. **Mỗi lượt trả lời đúng một phần**, mỗi phần một khối mã:
   - lượt 1: dòng `// FILE: hoc-cung-cherry/ly-thuyet/<mã bài>.js`, phiếu thiết kế, khối `CAN`, phần đầu `export default {` và **trọn Trạm 1**;
   - mỗi lượt sau: **trọn một trạm** (`2: { … },`), thầy nhắn "tiếp" thì làm trạm kế;
   - lượt có trạm cuối: đóng file bằng `  },
};`.

   Đầu mỗi khối ghi `// PHẦN k/n: Trạm …`. Không bao giờ dừng giữa một trạm. (Đợt thử Bài 2: trả lời một lượt dài bị đứt giữa Trạm 2, mất hơn nửa bài.)
2. Sau khối mã, mục **"Cần thêm"**: chỗ nào bộ máy chưa hiển thị được (xem phần trên), hoặc chỗ bạn chưa chắc về SGK.

Chỗ nào không rõ thì hỏi lại, đừng đoán.
