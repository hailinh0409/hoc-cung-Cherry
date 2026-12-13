# Trạm luyện: trạm kĩ năng chỉ gồm câu hỏi (LaTeX)

Thầy chốt 09/12/2026: trạm kĩ năng **chỉ gồm câu hỏi**, không lý thuyết, không màn game riêng; soạn bằng LaTeX cùng định dạng với Thi đấu và Ôn tập.
Mẫu đầy đủ: `ngan-hang/tram-luyen/lop7/k7-b13.tex`, `k7-b14.tex` (chương Tam giác bằng nhau) và `hoc-cung-cherry/tests/tram-luyen.tex` (đủ 6 dạng mới).

## 1. Khung một trạm

```latex
\chude{Bài 13. Hai tam giác bằng nhau. Trường hợp c.c.c}
\begin{tram}{Tên trạm (tên kĩ năng)}
\kinang{k7-b13:1}          % nhãn kĩ năng, mọi câu trong trạm tự mang nhãn này
\muctieu{...}               % không bắt buộc với trạm luyện
\begin{ex} \muc{1} ... \end{ex}
\begin{expl} \muc{1} ... \end{expl}
...
\end{tram}
```

- Trạm luyện = khối `tram` **chỉ chứa môi trường câu hỏi** (không có lượt chat, màn Khám phá, thẻ). Bộ đọc tự nhận ra.
- Trạm một lượt: 10–15 câu (thầy chốt 10/12/2026). Trạm 3 phần: 24–36 câu (thầy chốt 11/12/2026, xem mục dưới). Bộ đọc báo lỗi nếu dưới 3 hoặc trên 40 câu. Không dùng `extl`.
- Bài hình học: nhiều câu nên có hình vẽ (`tikzpicture` ngay sau đề, vẽ bằng `tkz-euclide`, đánh dấu cạnh/góc bằng nhau bằng `\tkzMarkSegments`, `\tkzMarkAngles`). Hình không dùng tham số. Hình tự dịch khoảng 15 phút sau khi lưu.
- `\muc{1|2|3}` ở mỗi câu: dễ, vừa, khó. Xếp tăng dần (bộ đọc cảnh báo nếu giảm). Thi đấu lấy câu trạm theo mức này.
- `\kn{a,b}`: nhãn kĩ năng thêm cho riêng câu đó (vd `chuyen-ve`), để dùng chung kho với Thi đấu.
- Cảnh báo (không chặn): 3 câu trắc nghiệm/đúng-sai liền nhau; trạm không có câu kéo thả nào (`exmatch`, `exsx`, `exsd`, `expl`, `exld`, `exloi`, `exdien`).
- Câu có tham số `%@ a = ngaunhien(2, 9)` và `{{a}}` như Thi đấu, để học sinh không thuộc lòng đáp án.

### Rương trộn cuối bài `\ruong` (thầy chốt 10/12/2026)

```latex
\begin{tram}{Rương bài}
\ruong
\begin{ex} \muc{1} \kn{k7-b13:3} ... \end{ex}      % mỗi câu mang \kn của trạm gốc
...
\end{tram}
```

- Đúng một khối, đứng **cuối bài**, sau các trạm kĩ năng (bộ đọc báo lỗi nếu sai chỗ). Không cần `\muctieu`, `\yccd`, `\kinang`.
- 6–8 câu **trộn các trạm của bài** (xen kẽ, không theo thứ tự trạm) và câu vận dụng: bài toán thực tế, câu tìm tham số khó.
- **Bài cuối của chủ đề không cần `\ruong`** (thầy chốt 10/12/2026): rương to Ôn chủ đề ở cuối chủ đề đã trộn cả bài này. Nếu bài cuối lỡ có `\ruong`, Trang chủ vẽ nó thành chính rương to cuối chủ đề, không vẽ thêm rương nhỏ.
- Trên app ô trạm này vẽ hình rương (bản đồ và Trang chủ lưới); rương thưởng cuối bài mở khi qua hết các trạm kể cả rương trộn.
- Cách chia trạm của bài: [khung-tram/README.md](khung-tram/README.md) mục "Luật chia trạm".

### Màn siêu ngắn: 3 phần trong một trạm (thầy chốt 11/12/2026)

- **Không câu nào quá 10 giây.** Mỗi câu một bước (rút, thế, cộng, chia, thay lại…); số nhỏ và đẹp, tính nhẩm được; lệnh một dòng; 2–3 phương án; sắp xếp tối đa 3 thẻ, nối tối đa 3 cặp.
- Câu giải trọn nhiều bước chỉ dùng khi nhẩm được (mức 3, rương); câu nặng tính toán không đưa vào trạm.
- **Mỗi trạm chia 3 phần ngắn, khoảng 2 phút một phần**, app tự chia theo `\muc`: Phần 1 Dễ = câu `\muc{1}`, Phần 2 Vừa = câu `\muc{2}`, Phần 3 Trộn nhanh = câu `\muc{3}` + câu có tham số của phần 1–2 lấy lại (đổi số) cho đủ 10 câu.
- Soạn mỗi trạm khoảng 10 câu `\muc{1}`, 10 câu `\muc{2}`, 3 câu `\muc{3}` (24–36 câu). App chỉ chia khi mức 1 và mức 2 đều có ít nhất 6 câu (`chiaPhan` trong `lib/latex.js`); trạm cũ 10–15 câu chạy một lượt như trước.
- **Thuật ngữ chuẩn, không nói tắt** (thầy chốt 11/12): đề, tên màn, tên nhóm, nhãn ô dùng đúng thuật ngữ chương trình GDPT 2018, đọc một mình vẫn rõ nghĩa. Ví dụ đúng: "Biết căn bậc hai số học của $9$ là $3$. Tìm căn bậc hai còn lại của $9$." Không viết "căn" trống, "có nghĩa" (dùng *xác định*), "căn gọn", "tách/gộp/bỏ căn", "trục mẫu", hay viết tắt pt, bpt, hpt, đk. Danh sách đầy đủ: `man-nho/README.md`.
- **Chứng minh tứ giác nội tiếp** (thầy chốt 13/12, theo GDPT 2018): chỉ chứng minh bằng cách chỉ ra bốn đỉnh cách đều một điểm $O$ (vd hai tam giác vuông chung cạnh huyền → trung điểm cạnh huyền cách đều bốn đỉnh; hình chữ nhật, hình vuông → giao điểm hai đường chéo). KHÔNG dùng để chứng minh nội tiếp: tổng hai góc đối bằng $180^\circ$, góc ngoài bằng góc trong đối, hai đỉnh kề cùng nhìn một cạnh dưới các góc bằng nhau (kể cả "hai góc vuông cùng nhìn một cạnh"). Tính chất thuận (tứ giác ĐÃ nội tiếp thì tổng hai góc đối bằng $180^\circ$) vẫn dùng để tính góc. Áp dụng cho trạm, rương, Kho Thi đấu, đề ôn tập.
- Rương không chia phần. Mẫu: `ngan-hang/tram-luyen/lop9/k9-b2.tex`.

## 2. Dạng câu

Dạng cũ vẫn dùng nguyên: `ex`, `extf`, `exfb`, `exmatch`, `exsx`, `exsd` (xem `cu-phap.md`). Sáu dạng mới:

### Phân loại `expl` (kéo thẻ vào nhóm)
```latex
\begin{expl}
Xếp mỗi bộ ba độ dài vào đúng nhóm.
\nhom{Là ba cạnh của tam giác}{$3, 4, 5$}{$2, 3, 4$}
\nhom{Không là ba cạnh}{$1, 2, 3$ \sai{$1+2=3$, không lớn hơn $3$}}{$1, 1, 5$}
\end{expl}
```
2–4 nhóm, tổng 3–12 thẻ. `\sai{...}` trong thẻ là lời giải thích khi xếp nhầm.

### Luôn đúng / Có khi đúng / Không bao giờ đúng `exld`
```latex
\begin{exld}
Với tam giác $ABC$ bất kì:
\luon{Tổng ba góc bằng $180^\circ$}
\cokhi{Tam giác có một góc tù \sai{Tam giác $3,4,5$ không có góc tù}}
\khong{Tam giác có hai góc tù}
\end{exld}
```
3–12 phát biểu, viết theo thứ tự nào cũng được (app tự trộn).

### Tìm dòng sai `exloi`
```latex
\begin{exloi}
Bạn An giải như sau. Chạm vào dòng sai.
\dong{$2x+3=7$}
\dongsai{$2x=7+3$}{Chuyển vế phải đổi dấu.}
\dong{$x=5$}
\lydo{\True Chuyển vế quên đổi dấu}{Chia sai}{Viết sai đề}   % không bắt buộc
\end{exloi}
```
Đúng một `\dongsai`. Có `\lydo` thì học sinh chọn thêm lí do sai.

### Điền thẻ vào chỗ trống `exdien`
```latex
\begin{exdien}
Xét hai tam giác có \dien{$AB=DE$}, $BC=EF$, $CA=FD$ nên chúng bằng nhau (\dien{c.c.c}).
\thenhieu{c.g.c}{g.c.g}
\end{exdien}
```
1–8 chỗ trống. `\dien{...}` không đặt trong `$...$`. `\thenhieu` là thẻ gây nhiễu.

### Nhiều ô đáp số `exfbs`
```latex
\begin{exfbs}
%@ a = ngaunhien(2, 9)
Biết $x = {{a}}$ và $y = 2x$. Điền $x$, $y$.
\oso{$x=$}{{{a}}}
\oso{$y=$}{{{2*a}}}
\end{exfbs}
```
2–6 ô. Nhiều đáp án chấp nhận: `\oso{$x=$}{0,5;1/2}`.

### Ước lượng bằng thanh trượt `exuoc`
```latex
\begin{exuoc}
Ước lượng số đo góc nhọn trong hình.
\thanh{0}{180}{5}{60}{10}     % {nhỏ nhất}{lớn nhất}{bước}{đáp án}{sai số cho phép}
\donvi{°}
\end{exuoc}
```

Chưa làm: **chọn trên hình** (chạm vào điểm/cạnh trên hình vẽ), sẽ làm sau.

## 3. Đưa lên app: dán là thay luôn bài đang học (thầy chốt 10/12/2026)

1. Trên bản đồ, tài khoản giáo viên bấm biển "Mục tiêu" của bài → **Cài đặt & sửa câu hỏi** → **Dán bản mới (thay bài đang học)**, dán cả file `.tex`. App kiểm tra cú pháp; không lỗi thì thay ngay nội dung bài học sinh đang học (giữ id, slug nên giữ tiến độ theo số trạm và bài đã giao). Bản cũ lưu ở `ban_truoc`, hoàn tác bằng nút Hoàn tác trong Sửa câu hỏi. (Bài chưa có chủ đề nào thì dùng nút **+ Dán bài** trên chặng xám.)
2. Bản thử cũ (nháp cùng mã bài, nhãn "Bản thử · chỉ thầy thấy") nếu còn thì vẫn có nút **Cho học sinh dùng bản này** như trước.

Máy chạy thử cục bộ: `scripts/d1-seed.mjs` tự nạp `ngan-hang/tram-luyen/**/k<khối>-b<n>.tex` thành bản thử (slug `luyen-<mã>`).

## 4. Khi học sinh chơi trạm luyện (thầy chốt 10/12/2026)

- Không đếm số câu, không tính điểm. Đếm **chuỗi đúng liên tiếp** (không hiện thường trực, chỉ báo một lần trên phiếu khi đạt chuỗi 3, 5, 10); sao theo **tỉ lệ câu đúng lần đầu** (thầy chốt 11/12/2026, thay luật chuỗi dài nhất): đúng hết 3 sao, trên 80% 2 sao, 50–80% 1 sao, dưới 50% vẫn qua nhưng 0 sao. Màn ngắn nên chặt để em làm lại; sao giữ mức cao nhất đã đạt.
- **Tim** chỉ áp dụng cho học sinh ngoài CLB (tài khoản `ngoaiClb`). Học sinh CLB và giáo viên sai bao nhiêu cũng được.
- **Cherry bạn đồng hành**: không giảng bài. Cherry nói một câu ngắn trên phiếu đúng/sai (khi sai thì kèm lời `\sai`), cổ vũ ở chuỗi 3, 5, 10 và trao thưởng ở màn cuối trạm.
- **Màn câu hỏi gọn** (thầy chốt 10/12/2026): nền sáng, câu hỏi nằm thẳng trên nền (không có ô bao), chỉ phương án có ô; không có nhãn loại câu ("Trắc nghiệm"…); nút lưu câu chỉ có trên phiếu sau khi chọn đáp án. Làm xong câu là chấm luôn (trừ điền đáp số, nhiều ô số, thanh trượt).
- **Phông** (thầy chốt lại 10/12/2026): giao diện cả app dùng Nunito cho thân thiện; LM Sans chỉ cho nội dung câu hỏi (đề, phương án, thẻ kéo, lời giải).

## Màn nhỏ (micro learning, thầy chốt 11/12/2026)

Trong trạm luyện, đặt `\mannho{Tên màn}` trước nhóm câu của mỗi màn (7–8 câu, khoảng 1 phút, một bước kĩ năng; thầy chốt 11/12/2026; màn 🏆 3–8 câu).
Màn chỉ gồm câu `\muc{3}` là màn 🏆 (giải trọn). App tự chèn màn ⚡ Trộn nhanh (6 câu lấy lại, ưu tiên câu có tham số)
trước màn 🏆 đầu tiên. Câu đầu tiên phải nằm sau một `\mannho`. Rương (`\ruong`) không chia màn.

Vào bài là thấy hết trạm (dải tên) và màn nhỏ bên dưới trên một trang (client/duong-man.js). Học sinh không thấy số câu.
Xong màn: phiếu tổng kết rồi quay ra trang bài. Xong màn cuối: phiếu tổng kết trạm, dải trạm kế thành thẻ vàng.
Đang thử: chỉ tài khoản giáo viên. Mẫu: ngan-hang/tram-luyen/lop9/k9-b2.tex.
