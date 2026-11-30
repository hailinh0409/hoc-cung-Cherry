# Cú pháp bài có trạm kỹ năng (bản đồ kiểu mới)

Thầy duyệt bản thử ngày 29/11/2026 (artifact "Cherry – bản đồ trạm kỹ năng"). Bài mẫu đầy đủ: [k7-b13-tram.tex](k7-b13-tram.tex).

## Ý tưởng

Mỗi bài SGK là một chặng nhỏ, chia thành **4–6 trạm**. Mỗi trạm dạy **một kỹ năng nhỏ**, lấy từ yêu cầu cần đạt của CT GDPT 2018. Học sinh chạm trạm trên bản đồ là vào thẳng chat với Cherry. Học xong phần chat, 2 câu chấm sao hiện tiếp ngay trong đoạn chat (thầy chốt 30/11/2026). **Mỗi trạm soạn 4–6 câu chấm sao (tối đa 8)**: mỗi lượt app lấy 2 câu, làm lại thì ưu tiên câu chưa gặp; trạm chỉ có 2 câu thì học sinh không được "Làm lại lấy 3 sao" (câu đã lộ đáp án). Câu có tham số (đổi số) càng tốt. **Đánh dấu 1–2 câu vừa sức bằng `\vuasuc`** (đặt trong câu, cùng dạng với "Thử ngay", chỉ đổi số hoặc đối tượng): app luôn lấy một câu như vậy làm câu 1, câu 2 là câu thường khó hơn. Không nên để câu Đúng/Sai làm câu vừa sức. Sao tính lần trả lời đầu; sai thì Cherry chỉ nhắc bằng `\sai`/`\saithuong` (nên viết lời nhắc **không chứa đáp án**), học sinh làm lại một lần, xong mới hiện đáp án và `\loigiai`. Sai cả 2 câu thì chưa qua trạm, học lại cả trạm. Qua trạm này thì trạm sau mới mở; qua trạm cuối thì mở rương bài và mở bài kế.

## Khung một bài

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
- Biểu tượng trong lời Cherry và thẻ kiến thức: `\bt{tao}` (cùng tên như trên).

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

## Quy tắc

- **Bài có trạm thì không dùng `\man`.** Mọi câu hỏi đặt trong các trạm. App tự gộp câu của các trạm vào mức 1, để Thi đấu và Làm lại câu sai vẫn dùng được.
- Thứ tự trạm là thứ tự học. **Không đổi thứ tự các trạm sau khi học sinh đã học**: tiến độ lưu theo số thứ tự trạm (trạm 1, 2, …).
- Phần chat dùng mọi lệnh của bài chat ([docs/bai-chat/cu-phap.md](../bai-chat/cu-phap.md)), trừ `\phan`, `modau`, `ketbai`. Mỗi lượt chat vừa một màn hình, dạy một ý nhỏ.
- Câu chấm sao: dạng `ex` cần `\sai{…}` ở mọi phương án sai; `exfb` nên có `\saithuong`.
- Tham số (`%@`, xem `hoc-cung-cherry/lib/params.js`): `{{a}}` in giá trị, `{{+b}}` luôn có dấu, `{{~x}}` khi thay số vào biểu thức (âm thì có ngoặc, dương để trần: `3\cdot{{~x}}^2` ra $3\cdot(-2)^2$ hoặc $3\cdot 2^2$), `{{ps(p, q)}}` phân số tối giản. Đáp số `exfb` dạng phân số có thể ra số nguyên với vài bộ số; học sinh gõ số nguyên vẫn được chấm đúng (thầy chấp nhận 30/11).
- Sao của trạm: đúng hết được 3 sao, sai 1 câu được 2 sao, còn lại 1 sao (như chặng cũ).
- Bài chưa có trạm vẫn hiện như cũ (một nút, 8 câu theo mức), nên soạn dần từng bài được.
