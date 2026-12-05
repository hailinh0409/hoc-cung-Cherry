# Cú pháp bài có trạm kỹ năng (bản đồ kiểu mới)

Thầy duyệt bản thử ngày 29/11/2026 (artifact "Cherry – bản đồ trạm kỹ năng"). Bài mẫu đầy đủ: [k7-b13-tram.tex](k7-b13-tram.tex).

## Ý tưởng

Mỗi bài SGK là một chặng nhỏ, chia thành **4–6 trạm**. Mỗi trạm dạy **một kỹ năng nhỏ**, lấy từ yêu cầu cần đạt của CT GDPT 2018. Học sinh chạm trạm trên bản đồ là vào thẳng chat với Cherry. Học xong phần chat, 2 câu chấm sao hiện tiếp ngay trong đoạn chat (thầy chốt 30/11/2026). **Mỗi trạm soạn 4–6 câu chấm sao (tối đa 8)**: mỗi lượt app lấy 2 câu, làm lại thì ưu tiên câu chưa gặp; trạm chỉ có 2 câu thì học sinh không được "Làm lại lấy 3 sao" (câu đã lộ đáp án). Câu có tham số (đổi số) càng tốt. **Đánh dấu 1–2 câu vừa sức bằng `\vuasuc`** (đặt trong câu, cùng dạng với "Thử ngay", chỉ đổi số hoặc đối tượng): app luôn lấy một câu như vậy làm câu 1, câu 2 là câu thường khó hơn. Không nên để câu Đúng/Sai làm câu vừa sức. Sao tính lần trả lời đầu; sai thì Cherry chỉ nhắc bằng `\sai`/`\saithuong` (nên viết lời nhắc **không chứa đáp án**), học sinh làm lại một lần, xong mới hiện đáp án và `\loigiai`. Sai cả 2 câu thì chưa qua trạm, học lại cả trạm. Qua trạm này thì trạm sau mới mở; qua trạm cuối thì mở rương bài và mở bài kế.

## Khung một bài

> **Trình tự phần chat theo [chuan-su-pham.md](chuan-su-pham.md)** (thầy chốt 01/12/2026): khám phá → thẻ → đọc hiểu → ví dụ → tự làm. Khung dưới đây chỉ minh họa cú pháp, **không phải thứ tự dạy** (thẻ không đặt ngay sau câu hỏi của Cherry).

```latex
\chude{Tên bài}

\begin{tram}{Tên kỹ năng (ngắn, bắt đầu bằng động từ)}
\muctieu{Em làm được gì sau trạm: một câu ngắn.}
\yccd{Yêu cầu cần đạt CT GDPT 2018 mà trạm phục vụ.}   % tuỳ chọn, chỉ thầy cô thấy
% --- phần chat: như khối baichat, nhưng KHÔNG cần \phan, \begin{modau}, \begin{ketbai}
\cherry{Lời Cherry, gọi tên em bằng \ten.}
\dinhnghia{Tiêu đề}{Nội dung}      % hoặc \quytac, \tinhchat, \luuy, \vidu, \hinhrieng{…}, …
\begin{thu}{Câu thử ngay?}
\dung{Phương án đúng}{Vì sao đúng}
\sai{Phương án sai}{Vì sao sai}
\end{thu}
% --- câu chấm sao: 1–4 câu, chỉ dạng ex, exfb, extf, viết như câu thường
\begin{ex}
Đề?
\choice{\True Đúng}{Sai \sai{vì sao sai}}{Sai \sai{vì sao sai}}
\loigiai{…}
\end{ex}
\end{tram}

\begin{tram}{Kỹ năng thứ hai}
…
\end{tram}
```

## Ảnh đời sống cho tình huống (`\anh`, thầy chốt 01/12/2026)

```latex
\anh{tinh-huong/k8-b15.webp}{Bờ sông, cọc A bờ bên này, cây B bờ bên kia}
\cherry{Chào \ten! $B$ ở bờ bên kia. Không qua sông, tính $AB$ thế nào?}
\tinhchat{…}{…}       % lệnh màn kế tiếp; có thể đặt \hinhrieng ngay trước nó như thường
```

- Như `\cherry`: gắn vào lệnh màn kế tiếp, hiện ngay dưới lời Cherry, trên hình toán. Mỗi màn một `\anh`.
- File `public/<thư mục>/<tên>.webp`, khung 3:2 (600 × 400), **≤ 25 KB** (test `tests/anh-tinh-huong.test.mjs`).
  Ảnh không nhúng vào app, tải khi tới lượt. Bản artifact thì tự nhúng.
- Ảnh không có chữ, số hay nhãn; tên điểm A, B, C để hình toán `\hinhmau` lo. Chỉ dùng khi ảnh giúp hiểu tình huống, không dùng để trang trí.

## Chọn loại hình: hình mẫu hay TikZ (thầy chốt 05/12/2026)

Hai loại hình mạnh ở hai chỗ khác nhau:

| | Hình mẫu `\hinhmau{…}` | Hình TikZ (`tikzpicture`) |
|---|---|---|
| Vẽ ở đâu | App vẽ ngay trên máy học sinh, vẽ lại được theo từng lượt | Máy chủ dịch sẵn thành ảnh, **luôn đứng yên** |
| Dùng cho | **Phần học lý thuyết** (phần chat của trạm): khám phá, thẻ, ví dụ, dựng hình qua từng bước, chạm/kéo trên hình | **Đề bài và câu hỏi**: câu lấy sao chỉ cần nhìn hình, đề ôn tập, câu Thi đấu, lời giải |
| Vì sao | Tô sáng đúng chỗ đang nói, hiện dần, cho học sinh thao tác | Giống hình SGK và đề in; vẽ được mọi hình (hình không gian, đồ thị phức tạp…) |

- **Phần chat của trạm chỉ dùng hình mẫu** (và ảnh `\anh`). Không dùng `tikzpicture` hay `hinhbuoc` ở đây: ảnh tĩnh không tô sáng, không hiện dần, không chạm được. Hình mẫu chưa vẽ được hình cần dùng thì ghi vào *Ghi chú cho thầy* để thêm loại hình mới, đừng chữa cháy bằng TikZ.
- **Câu có thao tác trên hình** (`\lamhinh`, chạm góc, kéo thẻ) bắt buộc dùng hình mẫu, kể cả khi là câu hỏi.
- **Câu chỉ cần nhìn hình** (câu lấy sao, đề ôn tập, Thi đấu): dùng TikZ được; hình đơn giản mà hình mẫu vẽ được thì dùng hình mẫu cũng được.
- **Dựng hình qua từng bước trong lý thuyết** (kẻ thêm đường phụ, ghép hình, dựng bằng compa): hiện chưa có lệnh hiện dần cho hình mẫu, nên tạm đặt nhiều `\hinhrieng` liền nhau, mỗi màn thêm vài nét, **giữ nguyên tọa độ các điểm cũ** để hình không nhảy (ví dụ `ngan-hang/tram/lop6/k6-b18.tex`, màn dựng tam giác đều bằng compa). Khi app có hiện dần cho `hinh-hoc`, cú pháp sẽ ghi ở mục hình học phẳng.

## Hình mẫu tập hợp (vẽ trong app, không cần TikZ)

Thầy duyệt 30/11/2026. Hình hiện ngay, nhẹ, học sinh kéo hoặc chạm thẻ. Bài mẫu: [k6-b1-tram.tex](k6-b1-tram.tex).

```latex
\hinhrieng{\hinhmau{tap-hop}{ten=A; thao=xep; the=tao,chuoi,dau,nho,cherry,cam; dung=tao,dau,cherry}}
\lamhinh{Thả quả đỏ vào giỏ A!}{Chuẩn! Giỏ A có 3 quả.}{Quả đỏ thôi nhé!}
\nhac{chuoi}{Chuối vàng mà!}
```

- `\lamhinh{lệnh ngắn}{lời khen}{gợi ý chung}` là một lượt: lệnh đứng trên hình, học sinh làm xong mới đi tiếp. Đặt ngay sau `\hinhrieng{\hinhmau{tap-hop}{…}}`.
- `\nhac{thẻ}{lời}` (tuỳ chọn, nhiều lần): lời nhắc riêng khi học sinh đặt sai thẻ đó; không có thì dùng gợi ý chung.
- Tham số: `ten=` tên tập hợp; `the=` 1–8 thẻ (biểu tượng `tao, dau, cherry, chuoi, cam, nho, le, dua` hoặc chữ, số ngắn); `thao=`:
  - `xep`: thả các thẻ thuộc tập vào vòng; `dung=` các thẻ thuộc tập.
  - `liet-ke`: chạm chữ để ghi tập, chữ trùng bị báo "… có rồi!"; dòng `H = { … }` tự ghi. Ví dụ `the=M,A,M`.
  - `chon-so`: chọn số thỏa điều kiện; `dung=` các số đúng; dòng `B = { … }` tự ghi.
  - `hai-vung`: hai vòng lồng nhau `vong=ℕ,ℕ*`; `trong=` các thẻ thuộc vòng trong, thẻ còn lại thuộc vòng ngoài.
  - `giao` (thêm 01/12/2026): hai vòng cắt nhau, xem mục dưới.
- Biểu tượng trong lời Cherry và thẻ kiến thức: `\bt{tao}` (cùng tên như trên).
- Thẻ có số mũ (01/12/2026): viết `2^2`, `3^{10}`; app vẽ số mũ nhỏ nâng lên (không cần chữ ² Unicode). Thẻ tối đa 6 kí tự hiện ra (`2^{10}` là 3).
- Tên tập hợp dài được (tối đa 10 kí tự): `ten=BC(4,6)`, `vong=Ư(12),Ư(18)`; ô tên tự nới. Danh sách chỉ tách ở dấu phẩy ngoài ngoặc, nên `BC(4,6)` là một tên.

### Hai vòng giao nhau (`thao=giao`) — ƯC, BC lớp 6

```latex
\hinhrieng{\hinhmau{tap-hop}{thao=giao; vong=Ư(12),Ư(18); ten=ƯC(12,18); the=1,2,3,4,6,9,12,18; a=1,2,3,4,6,12; b=1,2,3,6,9,18}}
\lamhinh{Thả mỗi số vào đúng vùng!}{Chuẩn! Phần chung là ƯC.}{Số nào là ước của cả hai?}
\nhac{6}{$6$ là ước của cả $12$ và $18$!}
```

- `vong=` tên hai tập (trái đỏ, phải xanh). `a=` các thẻ thuộc tập thứ nhất, `b=` các thẻ thuộc tập thứ hai: thẻ thuộc cả hai nằm ở phần chung, thẻ không thuộc tập nào để lại hàng chờ (đặt vào vòng là sai).
- Ba vùng: chỉ tập thứ nhất (tối đa 4 thẻ), phần chung (tối đa 6), chỉ tập thứ hai (tối đa 4). Hơn 6 thẻ thì hàng chờ thành hai dòng.
- `ten=` (tuỳ chọn) tên phần chung: dưới hình có dòng `ƯC(12,18) = { … }` tự ghi các số trong phần chung.
- Kéo thẻ vào vùng (chạm không đủ vì có ba vùng); bấm **Kiểm tra** mới chấm: thẻ sai về hàng chờ, thẻ đúng giữ.

## Hình mẫu phân loại thẻ (`phan-loai`, vẽ trong app)

Thêm 01/12/2026: 2–7 ô có nhãn, học sinh kéo các thẻ biểu thức vào đúng ô (hoặc chạm thẻ rồi chạm ô), bấm **Kiểm tra** mới chấm. Dùng cho nhận dạng hằng đẳng thức (lớp 8), phân loại số (hữu tỉ/vô tỉ), dạng phương trình.

```latex
\hinhrieng{\hinhmau{phan-loai}{o=$(A+B)^2$: x^2+6x+9, 4+4y+y^2; o=$A^2-B^2$: x^2-9; o=$(A-B)^2$: 1-2a+a^2}}
\lamhinh{Kéo mỗi thẻ vào đúng dạng!}{Chuẩn!}{Nhìn dấu và số hạng.}
\nhac{x^2-9}{Hiệu hai bình phương!}

\hinhrieng{\hinhmau{phan-loai}{o=Hữu tỉ: 0,5|-3/4|0; o=Vô tỉ: √2|\pi}}
\lamhinh{Phân loại số!}{Đúng!}{Viết được dạng phân số không?}
```

- Mỗi ô một tham số `o=nhãn: thẻ, thẻ, …` (2–7 ô, tất cả 1–8 thẻ). Ô không có thẻ đúng nào (ô "bẫy") viết `o=$A^3-B^3$:`.
- Nhãn: phần trong `$…$` là công thức, ngoài `$` là chữ (`o=Vô tỉ: …`). Nhãn tối đa 16 kí tự.
- Thẻ luôn là công thức (không cần `$`), tối đa 12 kí tự hiện ra: `x^2+6x+9`, `(x-1)^3`, `√2` hoặc `\sqrt{2}`, `\pi`, `-3/4`. Thẻ có dấu phẩy thập phân thì ngăn các thẻ bằng `|`. Hai thẻ không được giống nhau.
- Hàng chờ xen kẽ thẻ của các ô (không đứng theo ô). Sai từ 2 lần, cầm thẻ lên thì ô đúng có viền cam.
- `\nhac{thẻ}{lời}`: viết thẻ đúng như trong `o=` (vd `\nhac{x^2-9}{…}`).

## Hình mẫu diện tích chia ô (`dien-tich`, vẽ trong app)

Thêm 01/12/2026, cho hằng đẳng thức và nhân đa thức (Toán 8). Cạnh `a`, `b` (hoặc `doc`, `ngang`) là số hay đơn thức đơn giản: `3`, `x`, `2x`, `xy`. App tự tính nhãn các ô ($x^2$, $3x$, $9$…) và đẳng thức hiện khi xong.

```latex
\hinhrieng{\hinhmau{dien-tich}{kieu=binh-phuong; a=x; b=3; thao=chon; dung=ab}}
\lamhinh{Chạm các ô tạo nên $2ab$!}{Chuẩn! $2\cdot 3x=6x$.}{Ô chữ nhật nhé!}
\nhac{9}{Đó là $b^2$!}

\hinhrieng{\hinhmau{dien-tich}{kieu=hieu-binh-phuong; a=x; b=2}}
\lamhinh{Xem từng bước!}{Thấy chưa: $x^2-4=(x+2)(x-2)$.}{Bấm Tiếp.}

\hinhrieng{\hinhmau{dien-tich}{kieu=chu-nhat; doc=x,2; ngang=x,3; thao=chon; dung=x^2,3x}}
\lamhinh{Chạm các ô hàng trên!}{Đúng: $x^2+3x=x(x+3)$.}{Hàng có cạnh $x$.}
```

- `kieu=binh-phuong`: hình vuông cạnh $a+b$ chia 4 ô $a^2$, $ab$, $ab$, $b^2$; khi xong hiện $(a+b)^2=a^2+2ab+b^2$ với số đã thay.
- `kieu=hieu-binh-phuong`: chỉ xem (nút **Tiếp ›**, **‹**): hình vuông $a^2$ → cắt ô $b^2$ → tách phần còn lại thành hai hình chữ nhật → ghép thành hình chữ nhật $(a+b)(a-b)$. Tới bước cuối là xong lượt. Cần $a>b$ khi cả hai là số.
- `kieu=chu-nhat`: `doc=` 1–2 đoạn cạnh đứng, `ngang=` 1–3 đoạn cạnh ngang (ít nhất 2 ô): `doc=x; ngang=y,2` cho $x(y+2)=xy+2x$; `doc=x,2; ngang=x,3` cho $(x+2)(x+3)$ và nhóm hạng tử.
- `thao=chon` (mặc định, trừ `hieu-binh-phuong`): chạm các ô `dung=` (chỉ để chọn), bấm **Kiểm tra**. `dung=` viết theo nhãn ô (`dung=3x` chọn mọi ô $3x$, `dung=x^2,3x`); hình vuông viết được `a^2`, `ab`, `b^2` (`dung=ab` là hai ô $ab$). Sai từ 2 lần, ô đúng có viền cam.
- `thao=xem`: xem từng bước (khung → các ô → đẳng thức), không chấm.
- `\nhac{nhãn ô}{lời}` khi chạm nhầm ô đó (vd `\nhac{9}{…}`).
- Hình ở trang Tóm tắt là trạng thái làm xong: các ô đúng tô đỏ (hoặc bước cuối) kèm đẳng thức.

## Hình mẫu tia số (vẽ trong app)

Thêm 30/11/2026. Bài mẫu: [k6-b3-tram.tex](k6-b3-tram.tex). Dùng cùng `\lamhinh`, `\nhac` như hình tập hợp.

```latex
\hinhrieng{\hinhmau{tia-so}{tu=0; den=8; thao=dat; the=3,6}}
\lamhinh{Kéo 3 và 6 lên tia!}{Chuẩn!}{Đếm vạch từ 0 nhé!}

\hinhrieng{\hinhmau{tia-so}{tu=0; den=8; thao=chon; dung=3,4,5}}
\lamhinh{Chạm số $x$ mà $3\le x\le 5$!}{Chuẩn! Lấy cả 3 và 5.}{$\le$: lấy cả số đó nhé!}
\nhac{6}{$6>5$ rồi!}
```

- `tu=`, `den=`: số nguyên ở hai đầu, cách nhau không quá 12. `tu` âm thì thành trục số (dùng cho số nguyên lớp 6).
- `thao=dat`: học sinh kéo các thẻ `the=` (1–6 số) đến đúng vạch; nhãn của các số đó để trống.
- `thao=chon`: học sinh chạm các số `dung=` trên tia; mọi số từ `tu` đến `den` đều chạm được.
- `\nhac{số}{lời}`: lời nhắc khi đặt sai thẻ đó (`dat`) hoặc chạm nhầm số đó (`chon`).

## Hình mẫu tính từng bước (vẽ trong app)

Thêm 30/11/2026, cho Toán 6 Bài 7 và Toán 7 Bài 4. Học sinh **chạm phép tính được làm trước** (chỉ để chọn, đổi được), bấm **Kiểm tra**: đúng thì hiện dòng mới `= …` với phép đó đã thay bằng kết quả; sai thì Cherry nhắc. Hết phép tính là xong lượt. App tự tính các bước theo đúng thứ tự: ngoặc tròn → vuông → nhọn (trong cùng trước), lũy thừa, nhân chia trái sang phải, cộng trừ trái sang phải. Hai phép độc lập (hai ngoặc riêng, hai cụm nhân chia cách nhau bởi + −) làm cái nào trước cũng được.

```latex
\hinhrieng{\hinhmau{tinh-buoc}{bt=12+3*(8-2)^2}}
\lamhinh{Chạm phép làm trước!}{Chuẩn! Bằng 120.}{Ngoặc → lũy thừa → nhân chia → cộng trừ.}
\nhac{ngoac}{Trong ngoặc trước!}
\nhac{mu}{Lũy thừa trước nhé!}
```

- `bt=` biểu thức số, 1–8 phép tính. Nhân viết `*` (hoặc `\cdot`), chia viết `:`; ngoặc `( ) [ ] { }`; số mũ `^2`, `^{10}`; thập phân `1,5`; phân số `3/4` hoặc `\frac{3}{4}`; số âm chỉ đứng đầu hoặc ngay sau dấu mở ngoặc, vd `(-2)^3`.
- Có phân số trong đề thì kết quả không nguyên hiện dạng phân số; không có thì hiện số thập phân (chia ra số thập phân vô hạn là lỗi).
- `\nhac{lí do}{lời}` theo lí do sai: `ngoac` (còn ngoặc chưa tính), `mu` (còn lũy thừa), `nhan` (nhân chia trước cộng trừ), `trai` (từ trái sang phải). Không có `\nhac` thì dùng gợi ý chung của `\lamhinh`.

## Hình mẫu lũy thừa (vẽ trong app)

Thêm 30/11/2026, cho Toán 6 Bài 6 và Toán 7 Bài 3. Cơ số `co=`: số (`2`, `-3`, `0,5`), chữ (`a`, `x`) hoặc phân số (`1/2`, `\frac{1}{2}`).

```latex
\hinhrieng{\hinhmau{luy-thua}{co=2; mu=5}}
\lamhinh{Chạm để bung!}{5 thừa số 2.}{Chạm vào lũy thừa.}

\hinhrieng{\hinhmau{luy-thua}{co=3; mu=3,2; thao=nhan}}
\lamhinh{Gộp lại!}{Giữ cơ số, cộng số mũ!}{Đếm hết thừa số.}
\nhac{6}{Đếm thừa số, đừng nhân!}
```

- `thao=bung` (mặc định, một số mũ ≤ 10): chạm $a^n$ là bung thành $a\cdot a\cdots a$ kèm "n thừa số"; không có chấm.
- `thao=gop` (một số mũ 2–10): hiện tích $a\cdot a\cdots a = a^{\square}$, học sinh chọn số mũ rồi bấm Kiểm tra.
- `thao=nhan`, `thao=chia` (`mu=m,n`): hiện $a^m\cdot a^n$ (hoặc $a^m : a^n$, cần $m\ge n$, cơ số khác 0). Chạm từng lũy thừa để bung ra (chia thì các cặp thừa số giống nhau bị gạch), chọn số mũ kết quả rồi bấm Kiểm tra.
- Ô số mũ để chọn: app tự tạo 3 ô (vd nhân $3,2$: `1, 5, 6`); muốn tự đặt thì `chon=4,5,6` (2–4 số, phải có số đúng).
- `\nhac{số mũ}{lời}`: lời nhắc khi chọn nhầm ô đó (không dùng với `bung`).

## Hình mẫu trục số chia phần, bảng hàng – lớp, mặt phẳng tọa độ (vẽ trong app)

Thêm 30/11/2026. Dùng cùng `\hinhrieng{…}` + `\lamhinh{lệnh}{khen}{gợi ý}` + `\nhac{…}{…}` như trên.
Khác tia số ở một điểm: **chạm/kéo chỉ để chọn, học sinh bấm "Kiểm tra" mới chấm**. Chấm sai thì thẻ/ô sai trả lại, phần đúng giữ nguyên; sai từ 2 lần, chỗ đúng được viền cam gợi ý.

### Trục số chia phần (`truc-so`) — Toán 7 số hữu tỉ, Toán 6 số thập phân

```latex
\hinhrieng{\hinhmau{truc-so}{tu=-2; den=2; chia=2; thao=dat; the=-3/2,1/2}}
\lamhinh{Kéo thẻ lên trục!}{Chuẩn!}{Mỗi đơn vị chia 2 phần.}
\nhac{-3/2}{Bên trái $-1$ nhé!}

\hinhrieng{\hinhmau{truc-so}{tu=0; den=1; chia=10; thao=chon; dung=0.7; nhan=0.5}}
\lamhinh{Chạm điểm $0{,}7$!}{Đúng rồi!}{Mỗi vạch nhỏ là $0{,}1$.}
```

- `tu=`, `den=`: số nguyên hai đầu (cách nhau ≤ 12). `chia=` 1, 2, 3, 4, 5 hoặc 10 phần cho mỗi đơn vị (mặc định 1); tổng số vạch chia ≤ 20.
- Số viết `-3/2` (hiện tử/mẫu chồng), `2`, hoặc thập phân `0.5` (hiện `0,5`). Muốn gõ dấu phẩy thì ngăn các số bằng `|`: `the=0,5|1,3`.
- `thao=dat`: kéo 1–5 thẻ `the=` đến đúng vạch. `thao=chon`: chạm (các) vạch `dung=`.
- `nhan=` số ghi thêm dưới vạch (các số nguyên luôn có nhãn). Nhãn sát nhau quá thì báo lỗi.
- `\nhac{số}{lời}`: `dat` dùng số như viết trên thẻ; `chon` dùng tên vạch dạng tối giản (`-1/2`, hoặc `0,5` khi bài dùng số thập phân).

### Bảng hàng – lớp (`hang-lop`) — Toán 6 Bài 2

```latex
\hinhrieng{\hinhmau{hang-lop}{so=12045300; thao=xep}}
\lamhinh{Xếp chữ số vào bảng!}{Chuẩn!}{Chữ số cuối ở hàng đơn vị.}
\nhac{0}{Chữ số 0 vẫn giữ một hàng!}

\hinhrieng{\hinhmau{hang-lop}{so=7305; thao=chon; hoi=tram}}
\lamhinh{Chạm chữ số hàng trăm!}{Đúng: 3!}{Đếm từ phải: đơn vị, chục, trăm.}
```

- `so=` số tự nhiên 1–10 chữ số (tới hàng tỉ). Bảng có đủ các lớp của số (`cot=` để thêm cột trống bên trái, tối đa 10).
- `thao=xep`: kéo từng chữ số vào ô hàng; `\nhac{chữ số}{lời}`.
- `thao=chon`: chữ số đã nằm trong bảng, chạm một ô. Hỏi bằng `hoi=` tên hàng (`don-vi, chuc, tram, nghin, chuc-nghin, tram-nghin, trieu, chuc-trieu, tram-trieu, ti`) hoặc `chu=` một chữ số (có đúng một lần trong số). `\nhac{tên hàng}{lời}` khi chạm nhầm ô hàng đó.
- `hang=an`: giấu tên hàng (chỉ còn tên lớp), để học sinh tự nhớ thứ tự hàng.

### Mặt phẳng tọa độ (`toa-do`) — Toán 8 hàm số, Toán 9 phương trình/hệ bậc nhất hai ẩn

```latex
\hinhrieng{\hinhmau{toa-do}{dung=2,-3}}
\lamhinh{Chạm điểm $(2;-3)$!}{Chuẩn!}{Hoành độ trước, tung độ sau.}
\nhac{-3,2}{Đổi chỗ $x$, $y$ rồi!}

\hinhrieng{\hinhmau{toa-do}{duong=x+y=3; duong=2x-y=0; dung=giao}}
\lamhinh{Chạm giao điểm hai đường!}{$(1;2)$ là nghiệm của hệ!}{Điểm nằm trên cả hai đường.}
```

- `x=`, `y=` khoảng của lưới (mặc định `-4,4`), phải chứa 0, rộng ≤ 10 ô.
- `duong=` phương trình `ax+by=c` (viết được `y=2x-1`, `y=x/2+1`), tối đa 2 lần; đường 1 xanh, đường 2 cam, có tên $d_1$, $d_2$.
- `dung=` điểm cần chạm: `2,-1` (nhiều điểm: `2,-1|0,3`), hoặc `giao` (giao hai đường), `ox`, `oy`, `truc` (giao của đường thứ nhất với trục). Điểm phải là điểm lưới, nằm trong lưới.
- Chạm vào đâu cũng chọn điểm lưới gần nhất; bàn phím: mũi tên rồi Enter. Chấm đúng thì điểm hiện tọa độ.
- `\nhac{x,y}{lời}` khi chạm nhầm điểm đó.

## Hình mẫu hình học phẳng (`hinh-hoc`, vẽ trong app, không TikZ)

Thêm 30/11/2026, cho Toán 7 Chương III–IV (góc kề bù, đối đỉnh, tia phân giác, so le trong, đồng vị, tam giác bằng nhau), Toán 8 Chương III–IV (tứ giác, hình thang, hình bình hành, Thalès), Toán 9 (hệ thức lượng, đường tròn). Hình mô tả bằng **tọa độ**; app tự co hình vừa khung điện thoại và tự đặt tên điểm ra phía ít nét nhất. Cùng luật chọn rồi mới chấm như mặt phẳng tọa độ: chạm chỉ để chọn (chạm lại để bỏ), bấm **Kiểm tra** mới chấm; cái sai trả lại, cái đúng giữ (tô đỏ); sai từ 2 lần thì cái đúng có viền cam.

```latex
% Góc đối đỉnh: chạm một góc
\hinhrieng{\hinhmau{hinh-hoc}{diem=O(0,0),x(-3,-1),x'(3,1),y(-2,2),y'(2,-2); duong=xx',yy'; goc=xOy:1,x'Oy':0,xOy':0,yOx':0; thao=chon; dung=goc:x'Oy'}}
\lamhinh{Chạm góc đối đỉnh với $\widehat{xOy}$!}{Chuẩn!}{Cạnh này là tia đối của cạnh kia.}
\nhac{goc:xOy'}{Kề bù rồi!}

% Hai đường song song, cát tuyến c: P, Q, R, S là điểm phụ (an=) để vẽ đường a, b
\hinhrieng{\hinhmau{hinh-hoc}{diem=P(-3,2.5),Q(3,2.5),R(-3,0),S(3,0),A(-0.6,2.5),B(0.6,0); an=P,Q,R,S; duong=PQ:a,RS:b,AB:c; songsong=PQ:1,RS:1; goc=PAB:1:50,BAQ:0,ABS:0,ABR:0; thao=chon; dung=goc:ABS}}
\lamhinh{Chạm góc so le trong với góc $50^\circ$!}{Chuẩn!}{Nằm giữa $a$, $b$, khác phía $c$.}
\nhac{goc:ABR}{Cùng phía rồi!}

% Hình bình hành có đường chéo: chạm hai đoạn
\hinhrieng{\hinhmau{hinh-hoc}{diem=A(0,0),B(4,0),C(5,2.5),D(1,2.5),O(2.5,1.25); doan=AB,BC,CD,DA,AC,BD; songsong=AB:1,DC:1,AD:2,BC:2; canh=OA:1,OC:1,OB:2,OD:2; thao=chon; dung=AC,BD; chon=doan}}
\lamhinh{Chạm hai đường chéo!}{Chuẩn!}{Nối hai đỉnh đối nhau.}
\nhac{AB}{Đó là cạnh!}

% Chỉ để xem (hình tĩnh, không chấm, không có \lamhinh): tam giác cân có đường cao
\hinhrieng{\hinhmau{hinh-hoc}{diem=A(2,3.2),B(0,0),C(4,0),H(2,0); doan=AB,AC,BC,AH; canh=AB:1,AC:1,BH:2,HC:2; goc=AHB:v,ABC:1,ACB:1}}
```

- `diem=` các điểm có tọa độ: `A(0,0),B(4,0),C(1.5,3)` (số thập phân dùng **dấu chấm**). Tên điểm: một chữ, có thể thêm một chữ số hoặc phẩy (`A1`, `A'`). Tên **chữ thường** (`x, y, t, x'`) là tên tia/đường thẳng: không vẽ chấm, chỉ ghi chữ. `an=P,Q`: điểm phụ, không chấm, không tên (dùng để vẽ đường thẳng $a$, $b$). Tối đa 20 điểm.
- `doan=AB,BC` đoạn thẳng. `tia=Ox,Oy` tia gốc O đi qua x, kéo tới mép hình. `duong=AB` đường thẳng qua A, B, kéo tới mép; `duong=PQ:a` có tên đường thẳng $a$.
- `goc=ABC:1` góc đỉnh **B** (chữ giữa), cạnh BA, BC (luôn là góc nhỏ hơn 180°). Sau `:` là số cung **0–3** (góc bằng nhau cùng số cung; `0` = không vẽ cung, chỉ để chạm chọn, khi đang chọn hiện cung mờ) hoặc `v` (ô vuông; góc đúng 90° theo tọa độ tự vẽ ô vuông). Thêm `:60` để ghi số đo $60^\circ$ (hoặc `:alpha`, `:beta`…). Góc lớn chứa góc nhỏ cùng đỉnh (vd $\widehat{xOy}$ chứa $\widehat{xOt}$) thì cung vẽ xa hơn.
- `canh=AB:1,DE:1,BC:2` gạch cạnh bằng nhau (1–3 gạch). `songsong=AB:1,DC:1` mũi tên song song (1–3, chiều A→B). AB phải nằm trên một nét đã vẽ (đoạn, tia, đường); kí hiệu ở giữa AB, vướng giao điểm thì tự dời dọc AB.
- `to=ABC` tô nhạt đa giác (tối đa 3 vùng, màu khác nhau). `tron=O,3` đường tròn tâm O bán kính 3, hoặc `tron=O,A` đi qua A (viết `tron=` mỗi lần một đường, tối đa 3).
- `thao=xem` (mặc định): chỉ hiện. `thao=chon`: `dung=` các đối tượng đúng, viết `goc:ABC`, `doan:AB` (hoặc `canh:AB`), `diem:A`, `tia:Ox`, `duong:AB`; viết tắt `ABC`, `AB`, `A` cũng được, viết ngược (`goc:CBA`, `BA`) vẫn nhận. Số đối tượng chọn cùng lúc tối đa bằng số đối tượng đúng.
- `chon=` loại chạm được (`diem, doan, tia, duong, goc`); mặc định là các loại có trong `dung=`. Vd `dung=AC,BD; chon=doan` thì mọi đoạn đều chạm được, điểm và góc thì không.
- `\nhac{goc:ABC}{lời}` khi chạm nhầm đối tượng đó (viết như `dung=`).
- Vùng chạm: điểm là vòng tròn quanh điểm, đoạn/đường là dải dọc nét (bỏ hai đầu), góc là hình quạt quanh đỉnh (góc nhỏ nằm trên góc lớn). Hình càng thoáng càng dễ chạm: hai đường song song nên cách nhau ít nhất 2.5 khi hình rộng 6; góc dưới 20° khó chạm.
- Trang Tóm tắt vẽ hình ở trạng thái làm xong (đối tượng đúng tô đỏ).
- **Thêm 01/12/2026:** nét đứt, cung tròn rời, điểm tính sẵn:
  - Nét đứt: thêm `:dut` sau đoạn, tia, đường (`doan=AB,CA:dut`, `tia=Ox:dut`, `duong=AH:a:dut`), hoặc liệt kê `net=dut:AB,CD`.
  - `cung=O,A,B`: cung tròn tâm O, bán kính OA, từ A tới tia OB (cung nhỏ); thêm `,lon` cho cung lớn, `,dut` cho nét đứt (`cung=O,A,B,lon,dut`). Viết `cung=` mỗi lần một cung, tối đa 4.
  - Điểm tính sẵn trong `diem=` (khai báo sau các điểm nó dùng): `M(trung:BC)` trung điểm BC, `I(giao:AB,CD)` giao điểm hai đường thẳng AB, CD, `H(chan:A,BC)` chân đường vuông góc kẻ từ A tới BC.

```latex
% Tam giác có trung tuyến, đường cao (nét đứt) và cung tròn tâm B
\hinhrieng{\hinhmau{hinh-hoc}{diem=A(1,3),B(0,0),C(4,0),M(trung:BC),H(chan:A,BC); doan=AB,BC,CA,AM,AH:dut; goc=AHC:v; canh=BM:1,MC:1; cung=B,M,A}}
```

## Hình mẫu tập nghiệm trên trục số, phân tích ra thừa số theo cột dọc (vẽ trong app)

Thêm 30/11/2026. Dùng `\hinhrieng{…}` + `\lamhinh{lệnh}{khen}{gợi ý}` + `\nhac{…}{…}` như trên. **Chạm chỉ để chọn, bấm "Kiểm tra" mới chấm.** Ở màn đọc và trang Tóm tắt, hình tự vẽ ở trạng thái đã làm xong.

### Tập nghiệm trên trục số (`tap-nghiem`) — Toán 9 bất phương trình bậc nhất một ẩn

```latex
\hinhrieng{\hinhmau{tap-nghiem}{tu=-3; den=5; dung=x<2}}
\lamhinh{Biểu diễn tập nghiệm $x<2$!}{Chuẩn!}{Đầu mút $2$, lấy các số nhỏ hơn.}
\nhac{ngoac}{Dấu $<$ không lấy số $2$: ngoặc tròn.}
\nhac{huong}{Nhỏ hơn $2$ là phía bên trái.}

\hinhrieng{\hinhmau{tap-nghiem}{dung=-1<x<=3/2; chia=2}}
\lamhinh{Biểu diễn $-1<x\le\frac32$!}{Đúng rồi!}{Hai đầu mút, lấy đoạn ở giữa.}
```

- `dung=` bất đẳng thức cần biểu diễn: `x<2`, `x>=-1` (hoặc `x\ge -1`, `x≥-1`), `x\le 3/2`, `2>x`, hai đầu `-1<x<=3`. Đầu mút viết `-3/2`, `2`, `0.5`.
- `tu=`, `den=` hai đầu trục (số nguyên, cách nhau ≤ 12); bỏ trống thì app lấy rộng ra 3 đơn vị mỗi bên đầu mút. `chia=` như `truc-so` (đầu mút $\frac32$ cần `chia=2`); tổng số vạch ≤ 20.
- Học sinh chọn: **đầu mút** (chạm vạch), **hướng tô** (← →; hai đầu mút thì không hỏi), **kiểu đầu mút** rồi bấm Kiểm tra. Hình vẽ ngay theo lựa chọn; phần đúng khóa lại (đỏ), phần sai bỏ chọn; sai từ 2 lần thì viền cam gợi ý.
- Quy ước: `<`, `>` dùng ngoặc tròn (không lấy đầu mút), `\le`, `\ge` dùng ngoặc vuông (lấy đầu mút); ngoặc quay về phía tập nghiệm. `dau=cham` đổi thành chấm rỗng / chấm đặc.
- `ve=to` (mặc định) tô phần là tập nghiệm; `ve=gach` gạch bỏ phần không thuộc tập nghiệm.
- `hoi=` chỉ hỏi vài phần (mặc định `mut,huong,ngoac`); phần không hỏi app vẽ sẵn. Ví dụ `hoi=ngoac` chỉ hỏi ngoặc tròn hay vuông.
- `\nhac{mut|huong|ngoac}{lời}`: lời nhắc khi chọn sai đầu mút, hướng tô, kiểu đầu mút.

### Phân tích ra thừa số nguyên tố theo cột dọc (`cot-doc`) — Toán 6 Bài 10

```latex
\hinhrieng{\hinhmau{cot-doc}{so=84}}
\lamhinh{Chia dần cho số nguyên tố!}{$84=2^2\cdot3\cdot7$!}{Thử chia cho $2$, $3$, $5$, $7$.}
\nhac{khong-chia}{Số đó không chia hết số đang xét.}

\hinhrieng{\hinhmau{cot-doc}{so=60; chon=2,3,4,5; chia=nho}}
\lamhinh{Chia cho số nguyên tố nhỏ nhất!}{Chuẩn!}{Bắt đầu từ $2$.}
\nhac{hop-so}{$4$ không phải số nguyên tố.}
```

- `so=` số tự nhiên 4–100000, có tối đa 8 thừa số nguyên tố (8 dòng).
- Mỗi dòng học sinh chạm một số ở hàng nút rồi bấm Kiểm tra: chia hết thì app ghi số đó vào cột phải và ghi thương xuống dòng dưới; tới 1 thì hiện kết quả ($84 = 2^2\cdot3\cdot7$).
- `chon=` các số trên hàng nút (2–6 số, phải có mọi thừa số nguyên tố; được thêm hợp số như 4, 6 để luyện). Mặc định $2, 3, 5, 7$ và các thừa số nguyên tố lớn hơn của `so`.
- `chia=tuy` (mặc định): số nguyên tố nào chia hết cũng nhận. `chia=nho`: phải chia cho số nguyên tố nhỏ nhất trước.
- `\nhac{khong-chia|hop-so|nho}{lời}`: không chia hết; chọn hợp số (chỉ khi `chon=` có hợp số); chưa phải số nhỏ nhất (chỉ khi `chia=nho`).

### Đẳng thức, bất đẳng thức (`dang-thuc`)

Hình `dang-thuc` (cú pháp đầy đủ: [docs/bai-chat/cu-phap.md](../bai-chat/cu-phap.md) mục 5.2) nay có dấu `<`, `>`, `\le`, `\ge`, `\ne`, `\Leftrightarrow` giữa các vế, phân thức `\frac{x + 1}{x - 2}` hoặc `(x + 1)/(x - 2)`, căn `\sqrt{x + 1}`, và `muiten=khong` để các dòng chỉ đặt cạnh nhau:

```latex
\hinhrieng{\hinhmau{dang-thuc}{dong1=2x - 4 < 0; dong2=2x < 4; dong3=x < 2; mui1=chuyển -4, đổi dấu; mui2=chia hai vế cho 2}}
\hinhrieng{\hinhmau{dang-thuc}{dong1=-2x < 4; dong2=x > -2; muiten=khong}}
```

## Hình mẫu biểu đồ thống kê (`bieu-do`, vẽ trong app, không TikZ)

Thêm 01/12/2026, cho Toán 6 Chương IX (biểu đồ tranh, cột, cột kép) và Toán 7 Chương V (hình quạt tròn, đoạn thẳng), theo SGK Kết nối tri thức. Trục có vạch chia tự tính (bước 1, 2, 5, 10, 20, 50…); nhãn dài tự xuống dòng hoặc xoay chéo; dãy thứ hai của cột kép kẻ sọc, các phần quạt có hoa văn riêng (không chỉ dựa vào màu). Cùng luật chọn rồi mới chấm: chạm chỉ để chọn, bấm **Kiểm tra** mới chấm; cái sai trả lại, cái đúng giữ (tô đỏ); sai từ 2 lần thì cái đúng có viền cam (`thao=chon`).

```latex
% Biểu đồ cột: chạm cột thỏa câu hỏi
\hinhrieng{\hinhmau{bieu-do}{loai=cot; ten=Số học sinh thích môn; truc=Môn; trucso=Số HS; nhan=Toán,Văn,Anh,KHTN; so=12,8,10,6; thao=chon; dung=Toán}}
\lamhinh{Môn nào được thích nhất?}{Chuẩn! Cột cao nhất.}{Tìm cột cao nhất.}
\nhac{Anh}{Thấp hơn cột Toán!}

% Hoàn thiện biểu đồ cột: chạm vào cột trống ở đúng chiều cao
\hinhrieng{\hinhmau{bieu-do}{loai=cot; truc=Môn; trucso=Số HS; nhan=Toán,Văn,Anh,KHTN; so=12,8,10,6; thao=ve; an=Văn,KHTN}}
\lamhinh{Vẽ nốt cột Văn (8) và KHTN (6)!}{Đúng rồi!}{Dóng theo vạch chia.}
\nhac{Văn}{Văn có 8 bạn.}

% Cột kép: chạm cả nhóm (dung=Văn) hoặc từng cột (dung=Văn/Nữ)
\hinhrieng{\hinhmau{bieu-do}{loai=cot-kep; ten=Môn học yêu thích; nhan=Toán,Văn,Anh,KHTN; so=12,8,10,6|9,11,7,8; chuthich=Nam,Nữ; truc=Môn; trucso=Số HS; thao=chon; dung=Văn,KHTN}}
\lamhinh{Môn nào nữ thích hơn nam?}{Chuẩn!}{So cột sọc với cột trơn.}

% Biểu đồ tranh: mỗi biểu tượng 10 quyển, có nửa biểu tượng
\hinhrieng{\hinhmau{bieu-do}{loai=tranh; ten=Sách mỗi tổ quyên góp; nhan=Tổ 1,Tổ 2,Tổ 3,Tổ 4; so=50,35,40,25; k=10; donvi=quyển; bieutuong=sach; thao=chon; dung=Tổ 2}}
\lamhinh{Tổ nào góp 35 quyển?}{Chuẩn!}{Nửa biểu tượng là 5 quyển.}
\hinhrieng{\hinhmau{bieu-do}{loai=tranh; nhan=Thứ Hai,Thứ Ba,Thứ Tư; so=6,3,5; k=2; donvi=bạn; bieutuong=nguoi; thao=ve; an=Thứ Ba}}
\lamhinh{Thứ Ba có 3 bạn. Vẽ nhé!}{Đúng!}{Mỗi hình là 2 bạn.}

% Đoạn thẳng: trục đứng bắt đầu từ 100 (có dấu gãy)
\hinhrieng{\hinhmau{bieu-do}{loai=doan-thang; ten=Nhiệt độ trong ngày; nhan=6 giờ,9 giờ,12 giờ,15 giờ,18 giờ,21 giờ; so=24,27,32,31,28,25; trucso=°C; truc=Giờ; thao=chon; dung=12 giờ}}
\lamhinh{Lúc nào nóng nhất?}{Chuẩn!}{Tìm điểm cao nhất.}
\hinhrieng{\hinhmau{bieu-do}{loai=doan-thang; nhan=2019,2020,2021,2022,2023; so=120,135,150,140,165; tu=100; trucso=Tấn; thao=ve; an=2021,2023}}
\lamhinh{Năm 2021: 150 tấn; 2023: 165 tấn.}{Đúng!}{Dóng theo vạch.}

% Hình quạt tròn (% viết \%); chỉ xem thì không có \lamhinh
\hinhrieng{\hinhmau{bieu-do}{loai=quat; ten=Phương tiện đến trường; nhan=Đi bộ,Xe đạp,Xe buýt; so=25,45,30; donvi=\%; thao=chon; dung=Xe đạp}}
\lamhinh{Phương tiện nào nhiều nhất?}{Chuẩn! $45\%$.}{Phần to nhất.}
\hinhrieng{\hinhmau{bieu-do}{loai=quat; nhan=Chó,Mèo,Cá; so=12,6,2; donvi=bạn}}
```

- `loai=` **tranh** (bảng: nhãn | biểu tượng), **cot**, **cot-kep**, **doan-thang**, **quat**. `ten=` tên biểu đồ (trên cùng, tự xuống dòng). `nhan=` các nhãn, ngăn bằng dấu phẩy (tối đa 24 kí tự, không chứa `/ | :`). `so=` các giá trị ≥ 0, cùng số lượng với `nhan=` (thập phân dùng **dấu chấm**: `8.5`, hiện ra `8,5`); `cot-kep` viết hai dãy ngăn bằng `|`: `so=12,8,10|9,11,7`.
- Trục (cot, cot-kep, doan-thang): `truc=` tên trục ngang (cuối trục), `trucso=` tên trục đứng (đầu trục). Bước chia tự tính, hoặc `buoc=5`. `doan-thang` có `tu=100` để trục đứng bắt đầu từ 100 (vẽ dấu gãy, `tu=` là bội của bước chia và không lớn hơn giá trị nhỏ nhất). `ghiso=khong`: không ghi số trên đỉnh cột/điểm.
- `cot-kep`: `chuthich=Nam,Nữ` (đúng hai dãy; dãy 1 xanh trơn, dãy 2 tím kẻ sọc, chú thích ở trên).
- `tranh`: `k=10` mỗi biểu tượng ứng với 10 (mặc định 1), giá trị phải là bội của `k/2` (nửa biểu tượng), tối đa 9 biểu tượng một hàng. `bieutuong=` tron (mặc định), nguoi, sach, sao, tao, xe. `donvi=quyển` ghi ở chú thích "= 10 quyển".
- `quat`: bắt đầu từ trên cùng, theo chiều kim đồng hồ; % ghi trên từng phần nếu đủ chỗ, phần nhỏ ghi ra ngoài có đường dẫn; chú thích (ô màu cùng hoa văn + tên) ở dưới. `donvi=\%` (trong LaTeX `%` là chú thích, phải viết `\%`): `so=` là phần trăm, tổng phải đúng 100. Không có `donvi=\%` (vd `donvi=bạn`) thì `so=` là số lượng, app tự tính %. Mọi phần phải > 0, 2–8 phần.
- `thao=xem` (mặc định): chỉ hiện. `thao=chon`: `dung=` các nhãn đúng (chọn cùng lúc tối đa bằng số nhãn đúng); chạm cột (cả ô dọc của cột, kể cả nhãn), điểm (ô dọc), hàng (tranh), phần quạt hoặc dòng chú thích của nó. `cot-kep`: `dung=Văn` chạm cả nhóm, `dung=Văn/Nữ` chạm từng cột (khi đó tối đa 4 nhóm).
- `thao=ve` (không có ở `quat`): `an=` 1–4 cột (điểm, hàng) để trống, đáp án là `so=`; `cot-kep` viết `an=Anh/Nữ` (một cột) hoặc `an=Anh` (cả hai cột). Học sinh chạm vào cột trống ở độ cao muốn đặt (giá trị làm tròn theo nấc: bước chia, hoặc nửa/phần tư/phần năm/phần mười bước chia sao cho khớp đáp án), đổi được; tranh: chạm biểu tượng thứ mấy (nửa trái = nửa biểu tượng), chạm ô nhãn là 0. Bàn phím: ←/→ chọn cột, ↑/↓ đổi giá trị (tranh: ↑/↓ chọn hàng, ←/→ đổi số biểu tượng). Đặt đủ các cột trống thì nút thành **Kiểm tra**; cột sai về trống, cột đúng tô đỏ.
- Giới hạn nhãn: xem tối đa 10 (cot), 12 (doan-thang), 8 (tranh, quat), 6 (cot-kep); chon/ve tối đa 7 (cot, doan-thang), 6 (cot-kep), 8 (tranh, quat) để mỗi vùng chạm rộng ≥ 40.
- `\nhac{nhãn}{lời}` khi chọn nhầm (hoặc đặt sai cột) đó; `cot-kep` từng cột viết `\nhac{Văn/Nam}{…}`.
- Trang Tóm tắt vẽ hình ở trạng thái làm xong (cái đúng tô đỏ, cột trống đã điền).

Căn bậc ba (thêm 01/12/2026): `\sqrt[3]{x}` vẽ chỉ số $3$ nhỏ phía trên bên trái dấu căn, vd `dong1=\sqrt[3]{27} = 3`.

## Hình mẫu lưới ô vuông (`luoi`, vẽ trong app) — Toán 6 Bài 18–22

Thêm 01/12/2026, cho chu vi, diện tích hình chữ nhật, hình vuông, hình bình hành, hình thoi, hình thang trên lưới (Bài 18–20) và hình có trục, tâm đối xứng (Bài 21–22). Cùng luật: **chạm chỉ để chọn** (chạm lại để bỏ), bấm **Kiểm tra** mới chấm; cái sai trả lại, cái đúng giữ (tô đỏ); sai từ 2 lần thì cái đúng có viền cam. Trang Tóm tắt vẽ hình ở trạng thái làm xong.

```latex
% Đếm diện tích: tô các ô trong hình chữ nhật
\hinhrieng{\hinhmau{luoi}{rong=6; cao=5; hinh=1,1 5,1 5,4 1,4; thao=to; dung=trong}}
\lamhinh{Tô các ô trong hình!}{Chuẩn! $4\cdot 3=12$ ô.}{Tô hết các ô bên trong.}

% Tạo hình theo yêu cầu: tô một hình chữ nhật 6 ô
\hinhrieng{\hinhmau{luoi}{rong=6; cao=4; thao=to; dung=6; dang=chu-nhat}}
\lamhinh{Tô một hình chữ nhật $6$ ô!}{Đúng rồi!}{Các ô xếp thành hàng đều nhau.}
\nhac{thieu}{Chưa đủ $6$ ô!}
\nhac{dang}{Chưa thành hình chữ nhật.}

% Chạm cạnh: hai cạnh song song của hình bình hành trên lưới
\hinhrieng{\hinhmau{luoi}{rong=7; cao=4; hinh=1,1 5,1 6,3 2,3; nhan=A,B,C,D; thao=chon; dung=AB,DC}}
\lamhinh{Chạm hai cạnh song song!}{Chuẩn!}{Hai cạnh nằm ngang.}
\nhac{BC}{$BC$ song song với cạnh nào?}

% Chỉ để xem: hình thoi trên lưới
\hinhrieng{\hinhmau{luoi}{rong=6; cao=6; hinh=3,1 5,3 3,5 1,3; nhan=A,B,C,D}}
```

- Tọa độ: `x` sang phải, `y` lên trên, gốc ở góc dưới trái lưới. **Điểm lưới** viết `x,y`; **ô** `x,y` là ô có góc dưới trái ở $(x;y)$.
- `rong=`, `cao=` số ô theo chiều ngang, dọc (1–12). Bỏ trống thì app lấy lề phải/trên bằng lề trái/dưới (hình bắt đầu ở `1,1` thì chừa 1 ô mỗi bên). Học sinh chạm ô hay điểm lưới (`thao=to`, `thao=anh`) thì lưới tối đa **8 × 8** để ô đủ to.
- `hinh=0,0 4,0 4,3 0,3` đa giác theo đỉnh lưới (số nguyên), các đỉnh **cách nhau dấu cách**; viết `hinh=` nhiều lần cho nhiều hình (tối đa 3). `nhan=A,B,C,D` tên các đỉnh, theo thứ tự đỉnh trong `hinh=` (hình thứ nhất rồi hình thứ hai).
- `to=0,0 1,0 2-3,1` các ô tô sẵn (màu xanh); `2-3,1` là khoảng (ô 2,1 và 3,1), `0-3,0-2` là cả khối 4 × 3.
- `thao=xem` (mặc định): chỉ hiện. `truc=` vẽ thêm trục (xem dưới).
- `thao=to`: học sinh chạm ô để tô, dưới lưới hiện số ô đã tô. `dung=12`: đúng khi tô đủ 12 ô (thêm `dang=chu-nhat` hoặc `dang=vuong`: các ô phải thành hình chữ nhật/vuông); sai thì giữ nguyên để học sinh sửa, `\nhac{thua|thieu|dang}{…}` cho thừa ô, thiếu ô, sai dạng. `dung=trong`: đúng là các ô trong hình thứ nhất (hình có cạnh theo đường lưới). `dung=0-3,0-2 5,0`: các ô cụ thể.
- `thao=chon`: chạm đỉnh/cạnh của hình (cần `nhan=`). `dung=AB,DC` (cạnh, viết ngược vẫn nhận) hoặc `dung=A` (đỉnh). `chon=dinh,canh` để cả đỉnh lẫn cạnh đều chạm được (mặc định là loại có trong `dung=`). `\nhac{BC}{…}`.

### Đối xứng trên lưới (`thao=truc`, `anh`, `tam`) — Toán 6 Bài 21–22

```latex
% Chạm các trục đối xứng (có cả đường chéo); app tự tính đường nào là trục
\hinhrieng{\hinhmau{luoi}{rong=6; cao=6; hinh=1,1 5,1 5,5 1,5; thao=truc; truc=x=3|y=2|1,1 5,5|1,5 5,1}}
\lamhinh{Chạm mọi trục đối xứng!}{Hình vuông có $4$ trục!}{Gập hình theo đường đó, hai nửa có trùng nhau không?}
\nhac{b}{Gập theo $b$, hai phần không trùng nhau.}

% Hoàn thiện hình đối xứng qua trục: tô ô
\hinhrieng{\hinhmau{luoi}{rong=6; cao=4; to=0-1,0 2,0-2; truc=x=3; thao=anh}}
\lamhinh{Tô thêm để được hình đối xứng qua trục!}{Chuẩn!}{Mỗi ô có một ô "soi gương" bên kia trục.}

% Hoàn thiện hình đối xứng qua trục: chạm đỉnh ảnh
\hinhrieng{\hinhmau{luoi}{rong=6; cao=4; hinh=0,0 3,0 3,3; nhan=A,B,C; truc=x=3; thao=anh}}
\lamhinh{Chạm điểm đối xứng với $A$ qua trục!}{Đúng rồi!}{Cách trục bao nhiêu ô?}

% Chạm tâm đối xứng của hình bình hành
\hinhrieng{\hinhmau{luoi}{rong=6; cao=4; hinh=1,1 4,1 5,3 2,3; thao=tam}}
\lamhinh{Chạm tâm đối xứng!}{Chuẩn! Đó là giao điểm hai đường chéo.}{Xoay nửa vòng quanh điểm đó.}
```

- `truc=` các đường, **ngăn bằng dấu `|`**: `x=3` (đứng), `y=2.5` (ngang) hoặc hai điểm `1,1 5,5` (chéo). Đường kéo dài hết lưới.
- `thao=truc`: 2–5 đường ứng viên, tên tự đặt `a, b, c, d, e` theo thứ tự. App **tự tính** đường nào là trục đối xứng của hình (đa giác và ô tô sẵn); viết `dung=a,c` thì app đối chiếu và báo lỗi nếu ghi sai. Chọn cùng lúc tối đa bằng số trục đúng.
- `thao=anh`: một trục `truc=` (đứng, ngang, hoặc chéo 45°). Có `to=` thì học sinh tô các ô ảnh (`chon=o`); chỉ có `hinh=` thì học sinh chạm điểm lưới là ảnh của các đỉnh (`chon=dinh`; đỉnh nằm trên trục không phải chạm). App tự tính đáp án; xong thì hiện hình ảnh (đỏ) và tên $A'$, $B'$… nếu có `nhan=`.
- `thao=tam`: chạm điểm là tâm đối xứng. Các điểm để chọn: `ung=3,2 1,1 4,1` (cách nhau dấu cách, được `.5`), bỏ trống thì app lấy tâm và các đỉnh của hình. Hình không có tâm đối xứng thì app báo lỗi.
- `\nhac{khóa}{lời}`: khóa là tên đường (`b`), tên đỉnh/cạnh, ô hoặc điểm `x,y`, hoặc `thieu` (chọn đúng nhưng chưa đủ).

## Hình mẫu nhận biết hình có trục, tâm đối xứng (`doi-xung`, vẽ trong app)

Thêm 01/12/2026, cho Toán 6 Bài 21–22. Một hàng thẻ hình quen; học sinh chạm các hình có trục (hoặc tâm) đối xứng rồi bấm **Kiểm tra**. Làm xong (và ở trang Tóm tắt) hình đúng có viền đỏ kèm các trục (nét đứt đỏ) hoặc tâm.

```latex
\hinhrieng{\hinhmau{doi-xung}{hinh=A,N,H,S,la,tim; hoi=truc}}
\lamhinh{Chạm các hình có trục đối xứng!}{Chuẩn!}{Gập đôi hình, hai nửa có trùng nhau không?}
\nhac{N}{Gập chữ N thế nào cũng không trùng.}

\hinhrieng{\hinhmau{doi-xung}{hinh=H,N,T,Z,sao,binh-hanh,chong-chong,tam-giac-deu; hoi=tam}}
\lamhinh{Chạm các hình có tâm đối xứng!}{Đúng rồi!}{Quay nửa vòng, hình có trùng chính nó không?}
```

- `hinh=` 2–8 hình: chữ in hoa `A C D E F H I K L M N O P R S T U V W X Y Z`; `la` (chiếc lá), `tim`, `bong-tuyet`, `sao` (5 cánh), `hinh-vuong`, `chu-nhat`, `hinh-thoi`, `binh-hanh`, `thang-can`, `tam-giac-deu`, `tam-giac-can`, `luc-giac` (lục giác đều), `tron`, `chong-chong`, `mui-ten`.
- `hoi=truc` (mặc định) hoặc `hoi=tam`. App **biết sẵn** hình nào có trục/tâm; viết `dung=A,H` thì app đối chiếu và báo lỗi nếu ghi sai. Nên có cả hình có và hình không có.
- `\nhac{N}{…}` khi chạm nhầm hình đó.

## Hình mẫu chọn cụm chữ (`chon-chu`, vẽ trong app) — giả thiết, kết luận

Thêm 01/12/2026, cho Toán 7 Bài 11 (định lí: chỉ ra giả thiết, kết luận). Câu chia thành cụm; học sinh chạm cụm để chọn rồi bấm **Kiểm tra**.

```latex
% Một nhóm: chạm phần giả thiết
\hinhrieng{\hinhmau{chon-chu}{cau=Nếu|hai đường thẳng phân biệt cùng song song với một đường thẳng thứ ba|thì|chúng song song với nhau; nhan=GT; dung=2}}
\lamhinh{Chạm phần giả thiết!}{Chuẩn! Giả thiết nằm sau "Nếu".}{Phần đứng sau chữ "Nếu".}
\nhac{4}{Đó là điều suy ra: kết luận.}

% Hai nhóm: chọn bút GT hoặc KL ở trên, rồi chạm cụm
\hinhrieng{\hinhmau{chon-chu}{cau=Nếu|$a\parallel b$ và $c\perp a$|thì|$c\perp b$; nhom=GT:2; nhom=KL:4}}
\lamhinh{Tô giả thiết và kết luận!}{Đúng rồi!}{GT sau "Nếu", KL sau "thì".}

\hinhrieng{\hinhmau{chon-chu}{cau=Hai góc|đối đỉnh|thì|bằng nhau; nhom=GT:2; nhom=KL:4}}
\lamhinh{Tô giả thiết và kết luận!}{Chuẩn!}{Định lí viết lại: Nếu hai góc đối đỉnh thì…}
```

- `cau=` các cụm **ngăn bằng dấu `|`** (2–10 cụm; trong câu không dùng dấu `;`). Cụm có `$…$` vẽ công thức ($a\parallel b$, $c\perp a$, $\widehat{xOy}$ vẽ thành ∠xOy).
- Một nhóm: `nhan=GT; dung=2` (số thứ tự cụm, từ 1; nhiều cụm `dung=2,3`). Không cần tên nhóm thì bỏ `nhan=`.
- Nhiều nhóm (tối đa 3): `nhom=GT:2; nhom=KL:4`. Trên câu có hàng nút **GT**, **KL** (bút); học sinh chọn bút rồi chạm cụm, chạm lại để bỏ. Cụm không thuộc nhóm nào (như "Nếu", "thì") phải để trống.
- Câu dài tự xuống dòng; cụm dài thì vỡ thành vài mảnh cùng màu.
- `\nhac{4}{…}` khi tô nhầm cụm thứ 4.

## Cần nhớ, Ôn nhanh, gợi ý câu lấy sao (thầy chốt 01/12/2026)

```latex
\begin{tram}{Thu gọn đơn thức}
\muctieu{Nhân các số, gộp lũy thừa cùng biến.}
\cannho{k6-b6:3}{Nhân hai lũy thừa cùng cơ số}
\cannho{k6-b16:2}{Nhân hai số nguyên âm}
…
\begin{thu}{$2x\cdot 3xy$ viết gọn thành?}
\dung{$6x^2y$}{…}
\sai[k6-b6:3]{$6xy$}{$x$ xuất hiện hai lần. $x\cdot x$ bằng mấy?}
\end{thu}
…
\begin{ex}
Thu gọn …
\choice{…}
\goiy{Nhân các số với nhau, nhân các lũy thừa cùng biến (cộng số mũ).}
\loigiai{…}
\end{ex}
```

- `\cannho{mã trạm}{nhãn}`: kĩ năng nền học ở trạm cũ. Mã là `bài:số trạm` trong kho `ngan-hang/tram` (`k6-b6:3` là trạm 3 của bài k6-b6). Nhãn ngắn (≤ 40 kí tự). Tối đa 3 mỗi trạm, đặt sau `\muctieu`.
  - Màn giới thiệu trạm hiện chip **Cần nhớ: nhãn**. Chạm thì mở **Ôn nhanh** phủ trên màn đang học: thẻ của trạm cũ (vẽ như trang Tóm tắt lý thuyết), rồi 1–2 câu Thử ngay cuối của trạm cũ, chạm là chấm.
  - Đúng ngay ít nhất một câu: "Quay lại học tiếp", về đúng chỗ đang học. Sai hết: Cherry "Kĩ năng này cậu cần học lại, tớ để vào danh sách Ôn tập nhé!", kĩ năng vào mục **Kĩ năng cần học lại** ở Làm lại câu sai (lưu trong máy, `P.hl`), có nút **Học lại cả trạm** (chat theo bước của trạm cũ, xong thì về chỗ đang học).
  - Bài cũ có thể ở khối dưới (học sinh không nhận bài ấy): máy chủ gửi kèm đúng khối trạm được trỏ tới (`lib/cannho.js`). Chỉ bài đã duyệt.
  - `kiem-tram.mjs` báo lỗi khi mã không có trong kho, cảnh báo khi trạm cũ không có câu Thử ngay. Kho không có trạm khớp thì không viết `\cannho` (không bịa).
- `\sai[mã trạm]{phương án}{lời}` trong `thu`: lỗi do hổng kĩ năng nền. Khi chọn phương án ấy, dưới lời giải thích có nút **Ôn lại: nhãn ›** mở Ôn nhanh. Mã phải có `\cannho` cùng trạm.
- `\goiy{…}` trong câu lấy sao (`ex`, `exfb`, `extf`): một dòng hướng đi, **không chứa đáp án**. Màn theo bước có nút **Gợi ý** trong bong bóng Cherry, miễn phí (không mất Quả Cherry vàng), không ảnh hưởng sao; chỉ hiện khi em bấm. Câu chưa có `\goiy` thì app lấy câu đầu của `\loigiai` nếu câu ấy không chứa đáp án; không thì không có nút.

## Quy tắc

- **Bài có trạm thì không dùng `\man`.** Mọi câu hỏi đặt trong các trạm. App tự gộp câu của các trạm vào mức 1, để Thi đấu và Làm lại câu sai vẫn dùng được.
- Thứ tự trạm là thứ tự học. **Không đổi thứ tự các trạm sau khi học sinh đã học**: tiến độ lưu theo số thứ tự trạm (trạm 1, 2, …).
- Phần chat dùng mọi lệnh của bài chat ([docs/bai-chat/cu-phap.md](../bai-chat/cu-phap.md)), trừ `\phan`, `modau`, `ketbai`. Mỗi lượt chat vừa một màn hình, dạy một ý nhỏ.
- **Tóm tắt lý thuyết của bài lấy từ các trạm** (thầy chốt 30/11/2026): mỗi trạm một mục gồm tên trạm, `\muctieu`, các thẻ kiến thức (`\dinhnghia`, `\quytac`, `\luuy`, `\vidu`…) và hình mẫu ở trạng thái đã làm xong (hình tĩnh). Bài có trạm thì khối `\begin{lythuyet}` không còn dùng. Thẻ trong chat cố ý ngắn; trạm nào cần câu đầy đủ hơn để ôn thì thêm `\tomtat{…}` (chỉ hiện ở trang Tóm tắt, không hiện trong chat).
- Câu chấm sao: dạng `ex` cần `\sai{…}` ở mọi phương án sai; `exfb` nên có `\saithuong`.
- Tham số (`%@`, xem `hoc-cung-cherry/lib/params.js`): `{{a}}` in giá trị, `{{+b}}` luôn có dấu, `{{~x}}` khi thay số vào biểu thức (âm thì có ngoặc, dương để trần: `3\cdot{{~x}}^2` ra $3\cdot(-2)^2$ hoặc $3\cdot 2^2$), `{{ps(p, q)}}` phân số tối giản. Đáp số `exfb` dạng phân số có thể ra số nguyên với vài bộ số; học sinh gõ số nguyên vẫn được chấm đúng (thầy chấp nhận 30/11).
- Sao của trạm (thầy chốt 30/11/2026): đúng hết ngay lần đầu được 3 sao; có câu đúng ngay lần đầu được 2 sao; sửa đúng sau lời nhắc được 1 sao; 0 sao vẫn qua trạm (không bắt học lại).
- Bài chưa có trạm vẫn hiện như cũ (một nút, 8 câu theo mức), nên soạn dần từng bài được.
