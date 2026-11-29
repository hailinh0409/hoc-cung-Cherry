# Khung trạm kỹ năng Toán 6–9

Thầy giao ngày 29/11/2026: thiết kế trước các trạm cho mọi bài lớp 6–9, dựa theo yêu cầu cần đạt của Chương trình GDPT 2018 môn Toán; nội dung từng trạm soạn sau.

| Lớp | File | Số bài | Số trạm |
|---|---|---|---|
| 6 | [k6.md](k6.md) | 43 | 154 |
| 7 | [k7.md](k7.md) | 37 | 138 |
| 8 | [k8.md](k8.md) | 39 | 139 |
| 9 | [k9.md](k9.md) | 32 | 122 |
| **Cộng** | | **151** | **553** |

## Cách đọc

Mỗi file có hai phần:

1. **Yêu cầu cần đạt**: các yêu cầu của CT GDPT 2018 cho lớp đó, diễn đạt ngắn lại, mỗi yêu cầu có một mã (ví dụ `6.N1`). Mã chỉ dùng trong app để nối trạm với yêu cầu.
2. **Các trạm theo bài**: số bài và tên bài theo SGK Kết nối tri thức, đúng thứ tự trên bản đồ (khớp `CURR` trong `client/app.js`). Mỗi dòng là một trạm:

   `số. **Tên kỹ năng** — em làm được gì sau trạm · mã yêu cầu cần đạt`

Khi soạn, mỗi dòng thành một khối:

```latex
\begin{tram}{Tên kỹ năng}
\muctieu{Em làm được gì sau trạm}
\yccd{Nội dung yêu cầu cần đạt ứng với mã}
…
\end{tram}
```

## Nguyên tắc chia trạm

- **Một trạm, một kỹ năng nhỏ** học sinh yếu làm được trong khoảng 4 phút: một ý dạy, một thao tác, 2–3 câu chấm sao.
- **Đi từ nhận biết đến vận dụng**: trạm đầu thường là nhận ra khái niệm, trạm giữa là làm phép tính hay quy tắc, trạm cuối là bài toán thực tiễn hoặc trình bày lời giải.
- Mỗi bài 3–5 trạm (bài dài như Bài 13 lớp 7 có 6 trạm).
- **Luyện tập chung không có trạm riêng**: chặng Luyện tập chung ôn lại các trạm của những bài ngay trước nó (làm ở bước sau).
- Trạm chỉ dạy đúng phạm vi bài SGK, không lấn sang bài sau.
- Tên kỹ năng ngắn, bắt đầu bằng động từ, đủ để Cherry đọc lên trên bản đồ.

## Ghi chú

- Yêu cầu cần đạt được diễn đạt lại cho ngắn, không chép nguyên văn văn bản chương trình. Khi soạn nội dung, đối chiếu lại với văn bản CT GDPT 2018 môn Toán (Thông tư 32/2018/TT-BGDĐT).
- Toán 7 Bài 13 đã có nội dung mẫu: [../k7-b13-tram.tex](../k7-b13-tram.tex). Khung dưới đây giữ đúng 6 trạm của bài mẫu.
