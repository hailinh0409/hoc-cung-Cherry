# Khung trạm kỹ năng Toán 6–9

Thầy giao ngày 29/11/2026: thiết kế trước các trạm cho mọi bài lớp 6–9, dựa theo yêu cầu cần đạt của Chương trình GDPT 2018 môn Toán; nội dung từng trạm soạn sau.

| Lớp | File | Số bài | Số trạm |
|---|---|---|---|
| 6 | [k6.md](k6.md) | 43 | 154 |
| 7 | [k7.md](k7.md) | 37 | 138 |
| 8 | [k8.md](k8.md) | 39 | 142 |
| 9 | [k9.md](k9.md) | 32 | 124 |
| **Cộng** | | **151** | **558** |

## Trên bản đồ

App đọc khung này qua `hoc-cung-cherry/client/khung-tram.js`. Bài chưa có khối `\begin{tram}` hiện các trạm nét đứt "đang soạn"; bài có câu hỏi kiểu cũ giữ nút **Luyện tập bài** ở cuối chặng. **Sửa khung xong phải chạy** `node scripts/khung-tram.mjs` (trong thư mục `hoc-cung-cherry`) rồi `node scripts/build-app.mjs`, commit cả file sinh ra.

## Cách đọc

Mỗi file có hai phần:

1. **Yêu cầu cần đạt**: các yêu cầu của CT GDPT 2018 cho lớp đó, **trích nguyên văn**; mỗi mã (ví dụ `6.N1`) gom một hoặc vài dòng yêu cầu liền nhau. Mã chỉ dùng trong app để nối trạm với yêu cầu.
2. **Các trạm theo bài**: số bài và tên bài theo SGK Kết nối tri thức, đúng thứ tự trên bản đồ (khớp `CURR` trong `client/app.js`). Mỗi dòng là một trạm:

   `số. **Tên kỹ năng** — em làm được gì sau trạm · mã yêu cầu cần đạt`

Khi soạn, mỗi dòng thành một khối:

```latex
\begin{tram}{Tên kỹ năng}
\muctieu{Em làm được gì sau trạm}
\yccd{Câu yêu cầu cần đạt mà trạm phục vụ, chép từ mục của mã}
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

- **Nguồn:** Chương trình giáo dục phổ thông môn Toán ban hành kèm Thông tư 32/2018/TT-BGDĐT ngày 26/12/2018, mục V. Nội dung giáo dục, các phần Lớp 6–Lớp 9 (file Word đăng trên thuviennhadat.vn, đối chiếu ngày 29/11/2026). Đã kiểm tra bằng máy hai chiều: mọi câu trong mục yêu cầu của khung đều có trong văn bản gốc, và mọi dòng yêu cầu của lớp 6–9 đều đã có mã. Không đưa vào: thực hành trong phòng máy tính, hoạt động thực hành và trải nghiệm.
- Một số trạm dạy nội dung có trong SGK Kết nối tri thức nhưng chương trình không ghi thành câu riêng (ví dụ: biểu diễn số tự nhiên trên tia số, vị trí của điểm với đường tròn, bất phương trình trong bài toán thực tiễn). Các trạm này gắn với mã gần nhất.
- Sau khi đối chiếu đã sửa: lớp 6 thêm phép chia có dư (`6.C5`), bài toán thực tiễn số học (`6.C6`), cộng trừ phân số nhờ BCNN; lớp 7 chuyển quan hệ góc – cạnh đối diện sang `7.T7`; lớp 8 thêm trạm đồng nhất thức và hằng đẳng thức, lập bảng giá trị hàm số bậc nhất, đường cao ứng với cạnh huyền; lớp 9 bỏ trạm "khử mẫu" và "đường kính vuông góc với dây" (chương trình không có), thêm so sánh đường kính và dây, góc nội tiếp với góc ở tâm, phép quay, phần chung của mặt phẳng và hình cầu.
- Thông tư 17/2025/TT-BGDĐT có sửa đổi chương trình 2018 cho một số môn; chưa kiểm tra môn Toán có bị sửa hay không.
- Toán 7 Bài 13 đã có nội dung mẫu: [../k7-b13-tram.tex](../k7-b13-tram.tex). Khung dưới đây giữ đúng 6 trạm của bài mẫu.
