# Khung trạm kỹ năng Toán 6–9

Thầy giao ngày 29/11/2026: thiết kế trước các trạm cho mọi bài lớp 6–9, dựa theo yêu cầu cần đạt của Chương trình GDPT 2018 môn Toán; nội dung từng trạm soạn sau.

| Lớp | File | Số bài | Số trạm |
|---|---|---|---|
| 6 | [k6.md](k6.md) | 43 | 123 |
| 7 | [k7.md](k7.md) | 37 | 106 |
| 8 | [k8.md](k8.md) | 39 | 118 |
| 9 | [k9.md](k9.md) | 32 | 93 |
| **Cộng** | | **151** | **440** |

Mỗi bài còn có thêm một **rương trộn** ở cuối (không ghi trong khung). Khung lập lại ngày 10/12/2026 theo luật chia trạm bên dưới (trước đó 558 trạm, lập 29/11 cho kiểu trạm có chat dạy lý thuyết).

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

## Luật chia trạm (thầy chốt 10/12/2026)

Trạm kĩ năng chỉ gồm câu hỏi (thầy chốt 09/12/2026), nên trạm phải là thứ đáng luyện 10–13 câu:

1. **Mỗi trạm là MỘT việc học sinh làm được** (tính, viết, chứng minh, chọn, vẽ…). Không tách trạm chỉ để "nhận ra / gọi tên": phần nhận biết là các câu `\muc{1}` đầu trạm dùng nó (ví dụ "chỉ ra góc xen giữa" là câu dễ của trạm "Dùng trường hợp c.g.c").
2. **Câu `\muc{3}` chỉ dùng kĩ năng của trạm này và các trạm trước**, không chen kĩ năng của trạm sau (ví dụ trạm "tìm đủ 3 cặp cạnh" không bắt viết cả lời chứng minh khi trạm trình bày đứng sau).
3. **Mỗi bài kết thúc bằng rương trộn** `\ruong` (6–8 câu trộn các trạm của bài + câu vận dụng, bài toán thực tế); mỗi chương có Ôn chủ đề trộn các bài. Riêng bài cuối của chương không có `\ruong`: Ôn chủ đề (rương to cuối chương) thay luôn, để không có hai rương liền nhau. Câu lập phương trình từ bài toán thực tế, câu "tìm tham số" khó nhất đặt ở rương.
4. **Mỗi bài 2–4 trạm kĩ năng, mỗi trạm 10–13 câu**, dễ → khó.

Giữ từ trước: tên kĩ năng ngắn, bắt đầu bằng động từ; trạm chỉ dạy đúng phạm vi bài, không lấn sang bài sau; Luyện tập chung không có trạm riêng.

## Ghi chú

- **Nguồn:** Chương trình giáo dục phổ thông môn Toán ban hành kèm Thông tư 32/2018/TT-BGDĐT ngày 26/12/2018, mục V. Nội dung giáo dục, các phần Lớp 6–Lớp 9 (file Word đăng trên thuviennhadat.vn, đối chiếu ngày 29/11/2026). Đã kiểm tra bằng máy hai chiều: mọi câu trong mục yêu cầu của khung đều có trong văn bản gốc, và mọi dòng yêu cầu của lớp 6–9 đều đã có mã. Không đưa vào: thực hành trong phòng máy tính, hoạt động thực hành và trải nghiệm.
- Một số trạm dạy nội dung có trong SGK Kết nối tri thức nhưng chương trình không ghi thành câu riêng (ví dụ: biểu diễn số tự nhiên trên tia số, vị trí của điểm với đường tròn, bất phương trình trong bài toán thực tiễn). Các trạm này gắn với mã gần nhất.
- Sau khi đối chiếu đã sửa: lớp 6 thêm phép chia có dư (`6.C5`), bài toán thực tiễn số học (`6.C6`), cộng trừ phân số nhờ BCNN; lớp 7 chuyển quan hệ góc – cạnh đối diện sang `7.T7`; lớp 8 thêm trạm đồng nhất thức và hằng đẳng thức, lập bảng giá trị hàm số bậc nhất, đường cao ứng với cạnh huyền; lớp 9 bỏ trạm "khử mẫu" và "đường kính vuông góc với dây" (chương trình không có), thêm so sánh đường kính và dây, góc nội tiếp với góc ở tâm, phép quay, phần chung của mặt phẳng và hình cầu.
- Thông tư 17/2025/TT-BGDĐT có sửa đổi chương trình 2018 cho một số môn; chưa kiểm tra môn Toán có bị sửa hay không.
- Bài mẫu theo luật mới: `hoc-cung-cherry/ngan-hang/tram-luyen/lop7/k7-b13.tex` (4 trạm + rương), `k7-b14.tex` (3 trạm + rương), `lop9/k9-b1.tex` (4 trạm + rương).
