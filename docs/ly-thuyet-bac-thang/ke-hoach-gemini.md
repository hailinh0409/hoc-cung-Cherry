# Kế hoạch: Gemini soạn hàng loạt lý thuyết bậc thang

Lập ngày 06/12/2026, sau khi thầy duyệt Toán 6 Bài 1 (PR #134). Phân công theo AGENTS.md: **Gemini soạn bài, Claude soát và làm bộ máy, thầy duyệt**.

## 1. Khối lượng

| Khối | Bài | Trạm | Ghi chú |
|---|---|---|---|
| 6 | 22 bài (b2–b23) | 83 | Bài 1 đã xong, làm mẫu |
| 7 | 19 | 76 | làm sau khi lớp 6 chạy thật với học sinh |
| 8 | 20 | 71 | |
| 9 | 17 | 66 | |

Luyện tập chung (`k6-c1-lt1`…) không có phần học lý thuyết, không soạn.

Mỗi bài Gemini soạn 4–5 lượt trả lời, mỗi lượt một trạm (cả bài khoảng 1 000 dòng). Claude soát và chạy thử một bài trong khoảng 15–20 phút.

## 2. Chia đợt theo việc bộ máy cần có

Bộ máy bậc thang hiện chỉ hiện được chữ toán một dòng. Bài nào cần thêm kiểu hiển thị thì **Claude làm phần đó trước**, Gemini soạn sau.

| Đợt | Bài | Bộ máy cần thêm (Claude) |
|---|---|---|
| **0. Thử** | b2 (Cách ghi số tự nhiên) | không |
| **1** | b4, b5, b8, b9 | không |
| **2** | b3, b6, b7, b10, b11, b12 | số mũ ($2^3$, $a^n$); tia số cho b3 |
| **3** | b13–b17 (số nguyên) | trục số có số âm, chấm điểm, mũi tên cộng trừ |
| **4** | b18–b22 (hình phẳng, đối xứng) | màn có hình vẽ: hình có sẵn, chạm cạnh hoặc góc, gấp hình theo trục |
| **5** | b23 và các bài phân số sau | phân số dạng chồng |

**Đợt 0 là đợt thử: chỉ một bài.** Thầy xem bài Gemini soạn, Claude ghi lại các lỗi hay gặp vào lời nhắn và bộ soát, rồi mới làm hàng loạt.

## 3. Quy trình một bài

Gemini dùng trên web, không tự mở được kho mã, nên mọi file đi qua thầy. Quy trình được dựng để thầy **chỉ phải chuyển 2 file**.

1. **Claude tạo gói đính kèm.** Lệnh: `node scripts/goi-gemini.mjs k6-b2`, chạy trong thư mục `hoc-cung-cherry`. Lệnh tạo file `goi-gemini/k6-b2.md`, khoảng 75 KB, gồm mọi thứ Gemini cần:
   - lời nhắn ([loi-nhan-gemini.md](loi-nhan-gemini.md));
   - tên các trạm;
   - khung trạm và yêu cầu cần đạt;
   - cú pháp;
   - file mẫu Bài 1;
   - file `.tex` có câu lấy sao.

   Thầy cũng tự chạy lệnh được, hoặc nhắn Claude "tạo gói cho k6-b4, k6-b5".
2. **Thầy kéo file gói vào Gemini**, gửi một câu: `Soạn theo lời nhắn ở đầu file.` Nếu Gemini dừng giữa chừng và ghi "CÒN TIẾP", thầy nhắn `tiếp`.
3. **Thầy lưu câu trả lời của Gemini**: Gemini trả lời mỗi lượt một trạm. Thầy chép **mọi lượt, đúng thứ tự** vào một file `k6-b2.txt` (không cần bỏ chữ thừa), đặt vào thư mục `D:\hoc-cung-cherry-moi\gemini-ly-thuyet\`, rồi nhắn Claude: `Soát bài Gemini k6-b2`. Claude tự ghép.
4. **Claude soát và chạy thử**:
   - chạy `node scripts/kiem-ly-thuyet.mjs`: lỗi thì chặn, cảnh báo thì sửa (bảng kiểm mục 4);
   - đọc nội dung theo bảng kiểm, sửa trực tiếp những chỗ nhỏ;
   - chạy thử trên máy, khung 390×844, cho máy tự bấm hết từng trạm, cố ý chọn sai trước: không màn nào phải cuộn, không lỗi;
   - mở PR nhánh `gemini/ly-thuyet-<mã bài>`, ghi rõ phần nào Gemini soạn, phần nào Claude sửa.
5. **Thầy thử trên điện thoại** bằng tài khoản giáo viên. Bài vẫn để `hocsinh: false`. Thầy góp ý, Claude sửa, thầy gộp PR.
6. **Thầy bật cho học sinh:** đổi `hocsinh: true`. Có thể bật từng bài, sau khi cho vài em trung bình thử.

Có lỗi lớn về nội dung (sai SGK, thiếu bậc) thì Claude gửi lại cho Gemini **danh sách lỗi cụ thể** để soạn lại, không tự viết lại cả bài. Như vậy lời nhắn cho Gemini sẽ tốt dần lên.

## 4. Bảng kiểm khi soát (Claude)

**Bộ soát tự bắt** (`kiem-ly-thuyet.mjs`):
- Lỗi, chặn build:
  - cú pháp, dấu `$`, dấu `\`;
  - biểu tượng, nét mặt không có trong danh sách;
  - loại màn;
  - đúng một đáp án;
  - màn `xong` ở cuối.
- Cảnh báo:
  - nhịp cuối có quá 1 câu tự làm;
  - câu tự làm thiếu `nhan` hoặc `de`;
  - lời Cherry quá 110 kí tự;
  - tên trạm lệch `.tex`;
  - trạm ít hơn 8 hoặc nhiều hơn 16 màn;
  - thiếu thẻ úp.

**Claude đọc bằng mắt:**
- Đúng SGK Kết nối tri thức, đúng phạm vi bài; thuật ngữ, kí hiệu như sách.
- Tình huống mở đầu là việc thật, học sinh lớp 6 quen.
- Mỗi ý mới đủ ① làm mẫu → ② làm cùng → ③ tự làm. Ý khó thì bậc ② có hai lượt.
- Phần học không lặp lại dạng và ngữ cảnh của câu lấy sao trong `.tex`.
- Mỗi phương án sai có lời giải thích đúng chỗ em nhầm, không chung chung kiểu "Sai rồi".
- Câu dễ hơn (`de`) thực sự dễ hơn và cùng ý.
- Thẻ: lời thường dễ hiểu; lời SGK để ở `sgk` (học sinh chỉ thấy trong Sổ tay).
- Đầu trạm 2 trở đi có câu ôn ý trạm trước.

## 5. Quyết định thầy đã chốt (áp dụng cho mọi bài)

- 06/12/2026: lý thuyết là file dữ liệu riêng `ly-thuyet/<mã bài>.js`, không dùng LaTeX. Câu lấy sao giữ ở `.tex`.
- 06/12/2026: **giữ câu lấy sao**; bậc ③ "Tự làm" của phần học chỉ **1 câu**, rồi thẻ úp.
- 06/12/2026: dòng SGK của thẻ chỉ hiện trong Sổ tay với học sinh.
- 06/12/2026: Cherry trong phần học dùng ảnh nguyên người và bóng chat như màn câu lấy sao (bộ máy lo, người soạn không cần làm gì).

## 6. Kết quả đợt 0 (Bài 2, 06/12/2026)

- Gemini soạn phiếu thiết kế tốt (chỗ hay nhầm sát thực tế), Trạm 1 đúng khuôn.
- **Câu trả lời bị đứt giữa Trạm 2**: mất nửa sau Trạm 2, cả Trạm 3, gần hết Trạm 4. Claude soạn bù phần mất. Lời nhắn nay bắt **mỗi lượt một trạm**.
- Lỗi lặp ở mọi trạm: "làm **8** câu lấy sao" (app lấy 4). Khối căn cứ chép nguyên Bài 1 ("giỏ quả"). Đã sửa lời nhắn.
- Bộ máy thêm kí hiệu số có gạch trên `$‾ab‾$` (Trạm 3).

## 6. Việc cần thầy quyết

- **Duyệt kế hoạch này**, nhất là thứ tự đợt và bài thử (b2).
- **Gộp PR #134 trước.** Gemini và Claude bắt đầu các bài sau từ `main` có sẵn Bài 1 và bộ máy.
- Sau đợt 0: có giữ quy trình "thầy chuyển 2 file" không, hay chuyển sang Gemini dùng trên máy (Gemini CLI) để tự đọc và ghi file trong kho mã.
