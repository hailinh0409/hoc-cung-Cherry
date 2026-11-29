# Cú pháp bài có trạm kỹ năng (bản đồ kiểu mới)

Thầy duyệt bản thử ngày 29/11/2026 (artifact "Cherry – bản đồ trạm kỹ năng"). Bài mẫu đầy đủ: [k7-b13-tram.tex](k7-b13-tram.tex).

## Ý tưởng

Mỗi bài SGK là một chặng nhỏ, chia thành **4–6 trạm**. Mỗi trạm dạy **một kỹ năng nhỏ**, lấy từ yêu cầu cần đạt của CT GDPT 2018. Học sinh chạm trạm trên bản đồ là vào thẳng chat với Cherry. Học xong phần chat, em làm 1–4 câu chấm sao (nên dùng 2–3 câu). Qua trạm này thì trạm sau mới mở; qua trạm cuối thì mở rương bài và mở bài kế.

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

## Quy tắc

- **Bài có trạm thì không dùng `\man`.** Mọi câu hỏi đặt trong các trạm. App tự gộp câu của các trạm vào mức 1, để Thi đấu và Làm lại câu sai vẫn dùng được.
- Thứ tự trạm là thứ tự học. **Không đổi thứ tự các trạm sau khi học sinh đã học**: tiến độ lưu theo số thứ tự trạm (trạm 1, 2, …).
- Phần chat dùng mọi lệnh của bài chat ([docs/bai-chat/cu-phap.md](../bai-chat/cu-phap.md)), trừ `\phan`, `modau`, `ketbai`. Mỗi lượt chat vừa một màn hình, dạy một ý nhỏ.
- Câu chấm sao: dạng `ex` cần `\sai{…}` ở mọi phương án sai; `exfb` nên có `\saithuong`.
- Sao của trạm: đúng hết được 3 sao, sai 1 câu được 2 sao, còn lại 1 sao (như chặng cũ).
- Bài chưa có trạm vẫn hiện như cũ (một nút, 8 câu theo mức), nên soạn dần từng bài được.
