# Quy tắc soạn bài trạm cho Gemini

Viết ngày 03/12/2026. Gemini soạn một bài thành **một tệp `.tex` hoàn chỉnh**; Claude chỉ nạp vào app (kiểm, sửa lỗi nhỏ, bật, đưa lên bản thử).
Bộ quy tắc này gom lại mọi điều thầy đã chốt khi duyệt bài mẫu k8-b1 và chương 1–5 Toán 6.

---

## 0. Cách dùng (thầy làm)

1. Mở Gemini (trang web), tạo cuộc trò chuyện mới cho **mỗi bài**.
2. Tải lên 4 tệp:
   - tệp này: `docs/ban-do-tram/quy-tac-gemini.md`;
   - cú pháp hình mẫu: `docs/ban-do-tram/cu-phap.md`;
   - khung trạm của khối: `docs/ban-do-tram/khung-tram/k6.md` (hoặc `k7.md`, `k8.md`, `k9.md`);
   - một bài mẫu đã duyệt:
     - bài thường: `hoc-cung-cherry/ngan-hang/tram/lop6/k6-b4.tex` (đại số) hoặc `k6-b20.tex` (hình học);
     - Luyện tập chung: `hoc-cung-cherry/ngan-hang/tram/lop6/k6-c1-lt1.tex`.
3. Dán câu lệnh mẫu ở mục 1, thay `<…>`.
4. Gemini trả một khối mã `.tex` và mục "Ghi chú cho thầy". **Cách đỡ tốn lượt nhất:** bấm nút chép của khối mã, dán vào Notepad, lưu thành `D:\hoc-cung-cherry-moi\gemini\<mã bài>.tex` (vd `k7-b1.tex`, chọn mã hoá UTF-8). Làm nhiều bài rồi nhắn Claude một câu: **"Nạp các bài trong thư mục gemini"**. (Dán thẳng vào chat cũng được, nhưng tốn thêm khoảng 15–20 nghìn token mỗi bài.)

## 1. Câu lệnh mẫu cho Gemini

```
Đọc kĩ tệp quy-tac-gemini.md và làm đúng theo nó. Tham khảo cu-phap.md cho cú pháp hình mẫu,
khung-tram cho tên và thứ tự trạm, tệp .tex mẫu cho cách viết.
Soạn <Bài N. Tên bài> (mã <kK-bN>) Toán <K> sách Kết nối tri thức.
Học sinh đã học: <các bài trước trong chương>. Chưa học: <bài sau>.
Trả về đúng một khối mã latex chứa cả tệp, sau đó là mục "Ghi chú cho thầy".
```
Luyện tập chung: mã `kK-cC-ltN` (C là số chương, N là thứ tự ô Luyện tập chung trong chương), ghi rõ phối hợp những bài nào.

---

## 2. Gemini phải trả về gì

- **Một khối mã** ` ```latex ` chứa **trọn tệp**, từ dòng chú thích đầu đến `\end{tram}` cuối. Không cắt, không "phần còn lại tương tự".
- Sau khối mã: mục **Ghi chú cho thầy** (tối đa 8 gạch đầu dòng): thẻ nào tự viết (không có nguyên văn SGK), chỗ nào lệch SGK, chỗ nào cần hình mới mà app chưa có, câu nào chưa chắc.
- Không giải thích cách làm, không chào hỏi.

## 3. Khung tệp

```latex
% =====================================================================
% Toán 6 · Bài 4 (KNTT): Phép cộng và phép trừ số tự nhiên.
% Câu chuyện xuyên suốt: <tình huống mở bài, trạm nào khép vòng>.
% Trò Góc đố: trạm 1 <trò>; trạm 2 <trò>; …; Két sắt cuối bài.
% Mã bài: k6-b4 · phan: dai-so
% =====================================================================
\chude{Phép cộng và phép trừ số tự nhiên}

\begin{lythuyet}
\tinhchat{Tên thẻ}{Nội dung — chép ĐÚNG từng chữ thẻ cùng tên trong trạm}
…
\end{lythuyet}

\begin{tram}{Tên trạm đúng như khung-tram}
\muctieu{Em làm được gì, một câu ngắn, không thuật ngữ chưa học.}
\cannho{k6-b2:3}{Nhãn ngắn}          % tuỳ chọn, tối đa 3, xem mục 8
\cherry{…}
… phần chat …
… 8 câu lấy sao …
\end{tram}
```

- Dòng `% Mã bài: … · phan: …` **bắt buộc**. `phan` là `dai-so`, `hinh-hoc` hoặc `thong-ke` theo chương.
- Luyện tập chung: **không có** `\begin{lythuyet}`, **không có** thẻ `\dinhnghia`/`\quytac`/`\tinhchat`/`\luuy`. 3 trạm, mỗi trạm một dạng bài phối hợp nhiều kiến thức.
- Số trạm, tên trạm, thứ tự trạm theo đúng `khung-tram`. Không thêm, không bớt, không đổi chỗ (tiến độ học sinh lưu theo số thứ tự trạm).

## 4. Phần chat của một trạm

### 4.1 Lệnh dùng được
| Lệnh | Dùng để |
|---|---|
| `\cherry{…}` | Lời Cherry (bạn gái). Gọi học sinh là "cậu", tên là `\ten`. **Mỗi màn một câu `\cherry` riêng.** |
| `\dinhnghia{Tiêu đề}{…}`, `\quytac{…}{…}`, `\tinhchat{…}{…}` | Thẻ kiến thức chính |
| `\luuy{…}` | Bẫy, trường hợp biên. Mỗi `\luuy` một ý |
| `\vidu{Đề}{Lời giải}` | Ví dụ mẫu, các bước thẳng hàng |
| `\begin{thu}{Câu hỏi?} \dung{phương án}{vì sao} \sai{phương án}{vì sao} \end{thu}` | Câu Thử ngay (không tính sao), 3–4 phương án |
| `\hinhrieng{\hinhmau{tên}{tham số}}` + `\lamhinh{lệnh}{khen}{gợi ý chung}` + `\nhac{thẻ}{lời}` | Hình tương tác / trò chơi (mục 5) |
| `\anh{tinh-huong/<mã bài>.webp}{mô tả}` | Ảnh minh họa đời sống (Claude vẽ bằng Codex rồi lưu đúng tên). **Bắt buộc ở màn mở bài trạm 1** (trừ Luyện tập chung). Thêm tối đa 2 ảnh nữa trong bài cho đồ vật được nhắc tới, tên `<mã bài>-2.webp`, `<mã bài>-3.webp`. Mô tả: cảnh, đồ vật, số lượng đếm được; **không chữ, không số, không công thức trong ảnh** |
| `\tomtat{…}` | Ý phụ chỉ hiện ở trang Tóm tắt |

Không dùng `\phan`, `\man`, `modau`, `ketbai`.

**Chọn loại hình (thầy chốt 05/12/2026, chi tiết: `cu-phap.md` mục "Chọn loại hình").** Phần chat (lý thuyết) **chỉ dùng hình mẫu `\hinhmau` và ảnh `\anh`, không dùng TikZ hay `hinhbuoc`**: hình TikZ là ảnh tĩnh, không tô sáng, không hiện dần, không chạm được. Hình mẫu chưa vẽ được thì ghi vào Ghi chú cho thầy, không thay bằng TikZ. TikZ chỉ dùng cho câu lấy sao mà hình chỉ để nhìn. Câu có thao tác trên hình luôn dùng hình mẫu.

### 4.2 Trình tự (chuẩn sư phạm, thầy chốt)
```
tình huống (trạm 1)  →  \cherry câu hỏi mở (KHÔNG thuật ngữ mới)
KHÁM PHÁ (thu / lamhinh / trò)  →  \cherry gọi tên ý vừa thấy
THẺ CHÍNH (đủ ý như SGK)  →  \luuy (nếu có)  →  ĐỌC HIỂU (thu mức nhận biết)
\vidu (khi nhiều bước)  →  TỰ LÀM (thêm đúng MỘT yếu tố mới)
[KHÉP VÒNG ở trạm cuối: giải lại tình huống mở bài]  →  8 câu lấy sao
```
1. **Khám phá trước thẻ.** Không bao giờ để thẻ quy tắc hiện ngay sau câu hỏi mở. Học sinh phải tính thử, chạm, kéo trước. Chỉ định nghĩa, kí hiệu, quy ước (thứ không tự suy ra được) mới được đưa thẻ sớm, kèm ví dụ và phản ví dụ.
2. **Không dùng ý chưa học**, kể cả trong lệnh `\lamhinh`, phương án, lời nhắc, `\muctieu`. Đối chiếu thứ tự bài trong SGK.
3. **Mở bài chỉ dùng từ đời thường.**
4. **Thẻ đủ ý như SGK**: đủ điều kiện, đủ đối tượng (ví dụ chia lũy thừa phải có $a\ne0$, $m\ge n$). Rút gọn chữ được, cắt điều kiện thì không. Thẻ không có trong SGK (bài toán thực tế…) thì tự lập, phát biểu đủ ý, và ghi vào Ghi chú cho thầy.
5. **Mỗi lần thử chỉ thêm một khó mới.** Lần thử đầu tiên sau định nghĩa dùng trường hợp thường, không dùng trường hợp đặc biệt vừa nêu ở lưu ý.
6. **Không quá 2 câu chọn phương án liền nhau** (thu). Xen bằng kéo thả, chạm hình, trò chơi.
7. **Ngắn không có nghĩa là cắt bước suy luận.** Cắt chữ thừa, giữ mạch dẫn.
11. **Hình nói thay chữ (thầy chốt 03/12/2026).** Mỗi trạm **ít nhất 2 hình minh họa** trong phần chat: hình mẫu (tia số, trục số, lưới, tập hợp, hình học, lũy thừa, cột dọc, biểu đồ…) hoặc ảnh `\anh`. Lật thẻ, Ai nói sai, Két sắt **không** tính là hình (chỉ là thẻ chữ). Bước khám phá ưu tiên một hình để học sinh chạm, kéo; thẻ quy tắc nên đi ngay sau một hình minh họa ý của nó.
8. **Mỗi màn đọc hết trên điện thoại, không cuộn**: thẻ dài thì tách, ví dụ tách khỏi thẻ. Trạm khoảng 8–11 lượt.
9. **Lời `\sai` có hai vế**: chỉ chỗ nhầm, rồi nhắc ý trong thẻ.
10. **Khép vòng**: tình huống mở bài trạm 1 được Cherry nhắc lại và giải ở trạm cuối. Màn khép vòng đặt lại đúng lệnh `nh` của mở bài ngay trước lời "Nhớ …" (cùng tệp ảnh, máy không tải lại).

## 5. Trò Góc đố (game hóa — BẮT BUỘC)

- **Trạm nào cũng có ít nhất một trò**, thay cho một câu thử cùng kĩ năng (không chèn thêm màn). Trò đặt ở bước khám phá hoặc xen giữa phần luyện, **không gắn vào câu lấy sao**.
- **Cuối bài có Két sắt**: đặt cuối trạm cuối (sau khép vòng), **mỗi trạm ít nhất một câu**, câu sau dùng đáp số câu trước, không dùng lại phép tính đã gặp trong trạm.
- Viết: `\hinhrieng{\hinhmau{tên}{tham số}}` rồi `\lamhinh{lệnh}{khen}{gợi ý}` rồi các `\nhac`.

| Trò | Tham số | Giới hạn |
|---|---|---|
| `lat-the` Lật thẻ tìm cặp | `cap=thẻ A|thẻ B; cap=…` | 2–4 cặp; mỗi thẻ ≤ 12 kí tự hiện ra; nên có một cặp bẫy |
| `noi-y` Nối ý | `cap=thẻ trái|thẻ phải; cap=…` | 2–5 cặp; thẻ ≤ 14 kí tự; `
hac{thẻ trái}{…}`. **Dùng cho dạng tính rồi ghép** (điều kiện ↔ số nghiệm, phép tính ↔ kết quả): học sinh nhìn thấy cả hai cột. Lật thẻ chỉ dùng khi cần nhớ, nhận ra nhanh |
| `noi-sai` Ai nói sai? | `de=đề; ban=An: câu; ban=!Bình: câu sai` | 2–4 bạn; `!` = bạn nói sai; mỗi câu ≤ 24 kí tự |
| `ket-sat` Két sắt | `cau=câu hỏi|đáp số|nhiễu, nhiễu; cau=…` | 2–4 câu; mỗi câu ≤ 34 kí tự; hai số nhiễu là lỗi thật |
| `phan-loai` Phân loại | `o=Nhãn: thẻ, thẻ; o=Nhãn ô bẫy:` | 2–7 ô; 1–8 thẻ; nhãn ≤ 16, thẻ ≤ 12 kí tự; số thập phân thì ngăn thẻ bằng `|` |
| `the-gop` Thẻ gộp | `the=3x^2y, 2xy^2, 5x^2y` | đơn thức đồng dạng (lớp 7–8) |
| `tinh-buoc` Tính từng bước | `bt=12+3*(8-2)^2` | 1–8 phép; nhân `*`, chia `:`; `\nhac{ngoac|mu|nhan|trai}` |
| `luy-thua`, `tap-hop`, `tia-so`, `truc-so`, `luoi`, `doi-xung`, `hinh-hoc`, `dien-tich`, `cot-doc`, `hang-lop`, `chon-chu`, `dang-thuc`, `bieu-do`, `toa-do`, `tap-nghiem` | **xem cu-phap.md**, chép đúng tham số | Không bịa tham số không có trong cu-phap.md |

Cách viết chữ trong thẻ trò:
- Thẻ có chữ lẫn công thức: công thức để trong `$…$`, chữ để ngoài (`Có $2$ trục`). Thẻ toàn công thức thì không cần `$`.
- Trong tham số, dấu `;` tách tham số, `|` tách phần trong một tham số. **Không** viết `;` hay `|` bên trong nội dung thẻ (tập hợp liệt kê thì để ở lời Cherry, không để trong thẻ).
- Ket-sat: **không** đặt dấu `.` hay `:` ngay sau công thức.
- `\nhac{thẻ}{lời}`: viết thẻ đúng như trong tham số. Tránh thẻ có dấu `:` sát số (vd `x:6`) vì không gắn `\nhac` được.

Ví dụ:
```latex
\cherry{Lật hai thẻ có tổng bằng $100$ nhé!}
\hinhrieng{\hinhmau{lat-the}{cap=37|63; cap=45|55; cap=28|72}}
\lamhinh{Lật hai thẻ có tổng bằng $100$!}{Chuẩn! Ba cặp tròn trăm.}{Hàng đơn vị cộng lại phải được $10$.}
\nhac{37}{$7$ cần thêm $3$ cho tròn chục!}

\cherry{Mở két cuối bài nào! Câu trước giúp câu sau.}
\hinhrieng{\hinhmau{ket-sat}{cau=Tính $a=3\cdot 4^2-8$|40|136, 16; cau=Tính $b=[a-(2+3)]:5$|7|39, 8}}
\lamhinh{Tìm $a$, $b$ để mở két!}{Két mở rồi! Cậu đã nắm cả bài.}{Làm lần lượt, dùng đáp số câu trước.}
\nhac{1}{Lũy thừa trước, rồi nhân, rồi trừ.}
\nhac{2}{Ngoặc tròn trước, rồi ngoặc vuông.}
```

## 6. Câu lấy sao (8 câu mỗi trạm)

- **Đúng 8 câu** sau phần chat của mỗi trạm, dạng `ex` (chọn 1 trong 3–4), `extf` (đúng/sai từng ý), `exfb` (điền số).
- **Ít nhất 2 câu `exfb` có tham số `%@`** để đáp số đổi mỗi lần làm; nên để nhiều câu có tham số. 1–2 câu đánh dấu `\vuasuc` (dễ).
- **Mọi câu có `\goiy{…}`**: một dòng hướng đi, **không chứa đáp án**. Có `\loigiai{…}`.
- `ex`: mọi phương án sai có `\sai{lí do}`. `exfb`: nên có `\saithuong{số sai hay gặp}{lời nhắc}`.
- **Không hỏi ý chưa luyện trong phần chat của trạm.** Trường hợp nào có trong câu lấy sao (kết quả bằng $0$, số âm, phân số…) thì chat phải cho làm trước.
- **Không hai câu cùng khuôn đề** trong một trạm. Có ít nhất một câu tình huống.
- **Mỗi phương án sai là một lỗi thật** học sinh hay mắc. Không phương án vô lí.
- **Đề không được hiểu hai cách.** Ví dụ bị loại: "Hộp có 2 bút chì, 1 thước, 3 tẩy. Tập hợp các loại đồ dùng có bao nhiêu phần tử?" (học sinh không biết đếm loại hay đếm cái).
- `%@ dieukien:` phải chặn mọi bộ số làm phương án sai trùng đáp án đúng, làm đáp số âm/thập phân/quá lớn ngoài ý muốn.

Cú pháp:
```latex
\begin{exfb}
\vuasuc
%@ a = ngaunhien(11, 89)
%@ c = 100 - a
%@ b = ngaunhien(101, 899)
%@ dieukien: a % 10 != 0
Tính hợp lí ${{a}}+{{b}}+{{c}}$.
\shortans{{{a+b+c}}}
\saithuong{{{b+90}}}{Kiểm tra lại ${{a}}+{{c}}$, nhớ $1$ sang hàng chục nhé.}
\goiy{Tìm hai số cộng lại tròn trăm, cộng chúng trước.}
\loigiai{$({{a}}+{{c}})+{{b}}=100+{{b}}={{a+b+c}}$.}
\end{exfb}

\begin{extf}
Mỗi khẳng định sau đúng hay sai?
\choiceTF{\True Ý đúng}{Ý sai}{\True Ý đúng}{Ý sai}
\goiy{…}
\loigiai{…}
\end{extf}

\begin{ex}
Đề?
\choice{\True Đúng}{Sai \sai{chỉ chỗ nhầm, nhắc ý thẻ}}{Sai \sai{…}}
\goiy{…}
\loigiai{…}
\end{ex}
```
Tham số: `ngaunhien(lo, hi)`, `chon(v1, v2, …)`, biểu thức `a*b+1`, hàm `abs min max ucln bcnn sqrt tron ps`. Trong đề: `{{a}}`, `{{2*a+b}}`, `{{+b}}` (luôn có dấu), `{{~b}}` (âm thì có ngoặc), `{{ps(p, q)}}` (phân số tối giản). **Hình TikZ phải khớp số liệu:** số nào làm hình đổi dạng (góc, tỉ số bán kính, tỉ số cạnh) thì viết luôn `{{...}}` vào toạ độ trong hình, ví dụ `({{n/2}}:1.8)`, `circle ({{tron(2*r/R, 2)}})`, `({acos({{a/b}})}:1.6)`; trong hình số in dạng dấu chấm. Mỗi bộ số có một bản hình dịch sẵn, nên tham số dùng trong hình chỉ lấy từ `ngaunhien`/`chon` và tối đa 60 bản hình mỗi câu (làm tròn bằng `tron` để gộp bản gần nhau). Số chỉ phóng to cả hình (nhân cùng `k`) thì để hình cố định nhưng vẽ đúng tỉ lệ. Soát hình: `node scripts/xem-hinh-tham-so.mjs <file.tex>`.

## 7. Trình bày

- **Không đặt dấu `:` ngay sau số hay công thức** (học sinh đọc thành phép chia). Thay bằng "là", "thì", "bằng", dấu phẩy hoặc xuống dòng.
- Công thức luôn trong `$…$`. Nhân viết `\cdot`. Số lớn cách nhóm `1\,000`.
- Phương án ngắn: công thức trước, mô tả trong ngoặc sau, vd "$2(x+y)$ (chu vi)".
- Lời Cherry ngắn nhất có thể, hình nói thay chữ. Hướng dẫn chỉ nói một chỗ.
- Nhắc đồ vật (hộp, thùng, vườn…) thì phải có hình: hình mẫu nếu có, không thì `\anh` kèm mô tả để Claude vẽ.

## 8. Cần nhớ (`\cannho`)

- `\cannho{kK-bN:i}{nhãn ≤ 40 kí tự}`: kĩ năng nền học ở **trạm i của bài kK-bN**. Đặt sau `\muctieu`, tối đa 3 mỗi trạm.
- Chỉ trỏ tới trạm **có thật**, số trạm tính theo thứ tự trong `khung-tram`. Không chắc thì không viết (không bịa).
- Phương án sai do hổng kĩ năng nền: `\sai[kK-bN:i]{phương án}{lời}` trong `thu`; mã phải có `\cannho` cùng trạm.

## 9. Lỗi Claude đã phải sửa ở các bài trước (đừng lặp)

1. Két sắt chỉ nối 2–3 trạm cuối. Phải chạm đủ mọi trạm.
2. Thẻ phát biểu khác SGK (vd "chia lũy thừa với $m>n$" thay vì $m\ge n$ kèm quy ước $a^0=1$).
3. Bảng `lythuyet` không chép đúng câu thẻ trong trạm.
4. Trạm thiếu trò Góc đố.
5. Dùng kí hiệu chưa học trong trò (dấu chia hết, `∥`, `⊥`, số đo góc trước chương Góc).
6. Câu đề hiểu hai cách (xem mục 6).
7. Dấu `:` sát số trong lời giải, lời nhắc.
8. Câu Két sắt dài quá 34 kí tự, phải bỏ đơn vị. Nên soạn câu ngắn ngay từ đầu.
9. **Lời `\cherry` dài.** Mỗi câu `\cherry` tối đa **15 chữ** (mở bài tối đa 18), không quá 120 kí tự. Câu hỏi để trong `thu`, không nhắc lại trong `\cherry`.
10. **3 câu `thu` liền nhau** (thẻ, ví dụ đứng giữa không tính là ngắt). Sau 2 câu `thu` phải có một trò/hình (`\lamhinh`) trước câu `thu` thứ ba.
11. `\nhac{…}` của lat-the/phan-loai phải viết **đúng y nguyên** nội dung thẻ; thẻ có `$` thì không đặt `\nhac` cho thẻ đó.
12. Thẻ kiến thức dài quá một màn điện thoại (hai tính chất trong một thẻ). Mỗi thẻ một ý, tách thành hai thẻ.
14. Câu thử ngay sau thẻ hỏi lại đúng công thức trên thẻ (học sinh chỉ chép lại). Câu tìm ra công thức từ ví dụ số phải đứng TRƯỚC thẻ; sau thẻ hỏi một ý mới (trường hợp có số 0, dấu âm…).
13. Trạm toàn chữ và công thức, chỉ có trò thẻ chữ (gặp ở 24/111 trạm lớp 6). Mỗi trạm phải có ≥ 2 hình minh họa (mục 4.2 luật 11).

## 10. Gemini tự kiểm trước khi trả

1. Học sinh yếu học một mình buổi tối có câu nào phải bấm bừa vì chưa được dạy không? Phải là **không**.
2. Mỗi trạm: khám phá trước thẻ chính? Có câu đọc hiểu sau thẻ? Mỗi màn có `\cherry`? Không quá 2 câu chọn liền nhau?
3. Mỗi trạm có trò Góc đố? Két sắt cuối bài chạm đủ mọi trạm?
4. Mỗi trạm đúng 8 câu lấy sao, ≥ 2 `exfb` có tham số, mọi câu có `\goiy`?
5. Tự giải lại **mọi** câu lấy sao và câu Két sắt; thử 3 bộ tham số cho mỗi câu có `%@`.
6. Đếm kí tự thẻ trò (12 / 24 / 34 / 16).
7. Không còn dấu `:` sát số/công thức? Thẻ trong `lythuyet` khớp từng chữ?
8. Số trạm, tên trạm đúng khung? Dòng `% Mã bài:` có chưa?
9. Mỗi trạm ≥ 2 hình minh họa (không tính trò thẻ chữ)? Trạm 1 có `\anh` mở bài kèm mô tả?

---

## 11. Việc của Claude khi thầy nói "Nạp bài này"

1. Lưu khối mã vào `hoc-cung-cherry/ngan-hang/tram/lopK/<mã>.tex` (ghi đè bài cũ cùng mã; xem bản cũ bằng git nếu cần).
2. `node scripts/kiem-tram.mjs <tệp>` → 0 lỗi, 0 cảnh báo. Sinh thử mỗi câu lấy sao 300 lần (trùng phương án, bẫy trùng đáp án, chuỗi `{{` sót). Sửa lỗi nhỏ (dấu `:`, độ dài thẻ, điều kiện tham số); lỗi sư phạm lớn thì báo thầy, không tự viết lại.
3. Soát nhanh: trò mỗi trạm, Két sắt đủ trạm, `\cannho` trỏ đúng, thẻ trò hiện đúng.
4. Thêm mã vào `MAN_BUOC` (`client/tram.js`) và danh sách trong `tests/man-buoc.test.mjs`; `node scripts/build-app.mjs`; `node --test tests/`.
5. Nạp bản chạy thử trên máy (cổng 3005), commit trên máy. **Không đẩy GitHub, không ghi Supabase** khi thầy chưa nói phát hành.
6. Báo thầy: kết quả kiểm, chỗ đã sửa, Ghi chú cho thầy của Gemini.
