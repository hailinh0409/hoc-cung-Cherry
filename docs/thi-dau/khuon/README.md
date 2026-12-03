# Khuôn câu Thi đấu: Claude tạo khuôn → Gemini soạn lời → Claude kiểm và đăng

Thầy chốt 03/12/2026. Mục đích: soạn nhanh hàng ngàn câu mỗi khối mà đáp án vẫn đúng.

- **Khuôn** = một câu có tham số (`%@`). Mỗi lần ra đề, app đổi số, nên một khuôn cho ra rất nhiều câu.
- **Claude** viết toàn bộ phần toán của khuôn: tham số, điều kiện, công thức trong đề, phương án, đáp số, đáp số bẫy, cặp nối, khẳng định Đ/S.
- **Gemini** chỉ viết lời ở các chỗ `«…»`: lời đề, lời nhắc khi sai (`\sai`, `\saithuong`), lời giải.
- **Claude** chạy máy kiểm, tự giải lại, rồi nạp lên app (bản máy trước, Supabase khi thầy cho).

Thi đấu chỉ dùng 4 dạng câu: `ex` (trắc nghiệm), `exfb` (trả lời ngắn), `extf` (đúng/sai), `exmatch` (nối ý).

## Các bước

| Bước | Ai | Việc |
|---|---|---|
| 1 | Claude | Lập ý cho chương (không trùng câu đã có), viết tệp `k<khối>-c<chương>-dot<n>-khuon.tex` trong thư mục này |
| 2 | Claude | `node hoc-cung-cherry/scripts/kiem-khuon.mjs docs/thi-dau/khuon/<khuôn>.tex` → 0 lỗi, tự giải lại từng đáp án |
| 3 | Thầy | Dán **lệnh cho Gemini** (mục dưới) + tệp khuôn vào Gemini, lấy tệp trả về |
| 4 | Claude | Lưu thành `docs/thi-dau/k<khối>-c<chương>-dot<n>.tex`, chạy `kiem-khuon.mjs <khuôn> <bài>` → 0 lỗi; đọc mọi CẢNH BÁO, nhất là "số không có trong khuôn" |
| 5 | Claude | Đọc lời Gemini: đúng toán, đủ ý, không lộ đáp án ở `\sai`; sửa nhỏ, báo thầy chỗ đã sửa |
| 6 | Thầy | Xem bản máy (cổng 3000), nói "phát hành" thì Claude đẩy lên Supabase |

Máy kiểm bắt được các lỗi sau:
- Gemini sửa phần toán: tham số, đáp số, phương án, cặp nối, khẳng định, công thức trong đề.
- Còn sót chỗ `«…»`.
- Sinh 2000 bộ số mà gặp một trong các trường hợp: hai phương án trùng nhau, bẫy trùng đáp án, ra số lẻ dài, còn `{{ }}`, không tìm được bộ số.
- Khuôn trùng với câu đã có trong cùng chương.
- Dấu `:` đứng sát số.

## Lệnh cho Gemini (thầy dán nguyên văn, kèm tệp khuôn)

```
Em là giáo viên Toán THCS, viết lời cho các câu hỏi thi đấu của app "Học cùng Cherry".
Tệp đính kèm là KHUÔN câu hỏi LaTeX. Phần toán đã đúng và đã được máy kiểm.

VIỆC CỦA EM: thay MỖI chỗ «…» bằng lời văn tiếng Việt. Chữ trong «…» là lời dặn
(Hỏi / Bối cảnh / Nhắc / Giải), không chép nguyên lời dặn.

TUYỆT ĐỐI KHÔNG SỬA (máy sẽ báo lỗi và trả lại):
- dòng bắt đầu bằng %@ và %;
- công thức $...$ nằm NGOÀI «…» trong đề (giữ nguyên, đúng thứ tự);
- \choice, \choiceTF, \True, \shortans, vế đầu của \saithuong, \pair;
- \begin, \end, \man, \chude; số câu và thứ tự câu.

CÁCH VIẾT:
1. Đề: một hai câu, đọc trong 10 giây. Bối cảnh đời thật thì tự nhiên, ngắn, đúng thực tế.
2. Lời nhắc (\sai, \saithuong): chỉ ra chỗ sai thường gặp, 1 câu, KHÔNG nêu đáp án đúng.
3. Lời giải (\loigiai): 1–3 câu, đủ bước chính.
4. Số trong lời phải viết bằng tham số có sẵn, ví dụ {{a}}, {{a*b}}. KHÔNG tự đặt số cụ thể,
   KHÔNG tự tính ra số mới. Cần biểu thức mới thì chỉ dùng phép tính trên tham số có trong câu đó.
5. Mệnh đề toán phát biểu đủ điều kiện, đủ đối tượng. Không dùng dấu ":" đứng sát số
   hay công thức (ở Việt Nam ":" là dấu chia).
6. Chỉ dùng kiến thức từ chương này trở về trước. Không dùng từ tiếng Anh.

TRẢ VỀ: toàn bộ tệp đã điền, trong MỘT khối mã, không giải thích thêm.
```

## Quy ước khi Claude viết khuôn

- **Đầu mỗi câu:** dòng `% Ý: … Lỗi: …`, nói ý tưởng và lỗi sai mà các phương án nhiễu nhắm tới.
- **Lời đề:** công thức có số đặt ngoài `«…»`. Trong `«…»` được ghi `$x$`, `$x>1$` để gợi ý, Gemini chép lại được.
- **Phương án nhiễu:** mỗi phương án là một lỗi sai thật. Dùng `dieukien` để 4 phương án luôn khác nhau và hệ số không ra `1`, `-1`, `0` khi in cạnh biến.
- **Trả lời ngắn:** có ít nhất một `\saithuong` cho đáp số sai hay gặp.
- **Không trùng:** khuôn không trùng câu đã có của chương. Cùng ý tưởng thì tối đa 2 câu mỗi chương.
- **Số câu và tỉ lệ mức:** mỗi đợt 20 câu, mức 1–4 là 6/6/5/3. Đợt thử k8-c1-dot3 có 12 câu.

## Tệp hiện có

- `k8-c1-dot3-khuon.tex`: khối 8 chương 1 (Đa thức), đợt 3 thử, 12 khuôn. Không trùng 40 câu của đợt 1–2. Máy kiểm 0 lỗi.
