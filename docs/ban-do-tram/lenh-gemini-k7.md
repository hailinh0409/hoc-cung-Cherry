# Lệnh Gemini soạn bài Toán 7

Sinh bằng `node scripts/lenh-gemini.mjs 7` (03/12/2026). Cách dùng:
1. Mở Gemini, **cuộc trò chuyện mới cho mỗi bài**, chọn bản Pro (Nâng cao).
2. Chép nguyên khối lệnh của bài, dán, gửi. **Để trang mở** tới khi Gemini trả xong.
3. Gemini trả khối mã LaTeX → gửi Claude: **"Nạp bài này"** kèm khối mã.
4. Gemini viết thiếu thì nhắn: "Viết đủ cả tệp, không cắt."

Tài liệu Gemini đọc nằm trong Google Drive của thầy, thư mục "Cherry - Gemini soạn bài". Sửa quy tắc thì sửa bản trong repo rồi nhờ Claude tải lại.

## Chương 1. Số hữu tỉ

### k7-b1 · Bài 1. Tập hợp các số hữu tỉ

```
@Google Drive Đọc kĩ toàn bộ 4 Google Docs này trong Drive của tôi:
1. "Cherry quy tắc soạn bài" https://docs.google.com/document/d/1DMqnXelefe0snDXKNdEUKjuevozrOJCFkyHt1ULixRs/edit — bộ quy tắc, làm đúng theo nó.
2. "Cherry cú pháp hình mẫu" https://docs.google.com/document/d/1y3gzObUybtF_gLTrHYKIlMyDDbLTCT6_kHSIBBQm4gQ/edit — cú pháp các hình, trò chơi.
3. "Cherry khung trạm lớp 7" https://docs.google.com/document/d/16ko6wt2UQrqpOGA2Fuqtf5SNeDV8DLgvx0W64_sJq18/edit — tên và thứ tự trạm.
4. Bài mẫu đã duyệt (k6-b4, đại số) https://docs.google.com/document/d/1lWapoXvjIR93eh6GBnzXqviQ88wtZ4ObiaPCguiUQ54/edit — cách viết mã LaTeX.
Sau đó soạn Bài 1. Tập hợp các số hữu tỉ (mã k7-b1, phan: dai-so) Toán 7 sách Kết nối tri thức.
Các trạm theo khung: 1) Nhận ra số hữu tỉ; 2) Biểu diễn số hữu tỉ trên trục số; 3) Tìm số đối của số hữu tỉ; 4) So sánh hai số hữu tỉ.
Học sinh đã học: Toán 6.
Chưa học (không dùng): Cộng, trừ, nhân, chia số hữu tỉ; Lũy thừa với số mũ tự nhiên của một số hữu tỉ; Thứ tự thực hiện các phép tính. Quy tắc chuyển vế và các bài sau.
\cannho chỉ trỏ tới trạm có thật trong khung trạm (Toán 6 hoặc bài Toán 7 đã học), không chắc thì bỏ.
Trả về đúng một khối mã latex chứa cả tệp (viết đủ mọi trạm, mỗi trạm đủ 8 câu lấy sao, không cắt), sau đó là mục "Ghi chú cho thầy".
```

### k7-b2 · Bài 2. Cộng, trừ, nhân, chia số hữu tỉ

```
@Google Drive Đọc kĩ toàn bộ 4 Google Docs này trong Drive của tôi:
1. "Cherry quy tắc soạn bài" https://docs.google.com/document/d/1DMqnXelefe0snDXKNdEUKjuevozrOJCFkyHt1ULixRs/edit — bộ quy tắc, làm đúng theo nó.
2. "Cherry cú pháp hình mẫu" https://docs.google.com/document/d/1y3gzObUybtF_gLTrHYKIlMyDDbLTCT6_kHSIBBQm4gQ/edit — cú pháp các hình, trò chơi.
3. "Cherry khung trạm lớp 7" https://docs.google.com/document/d/16ko6wt2UQrqpOGA2Fuqtf5SNeDV8DLgvx0W64_sJq18/edit — tên và thứ tự trạm.
4. Bài mẫu đã duyệt (k6-b4, đại số) https://docs.google.com/document/d/1lWapoXvjIR93eh6GBnzXqviQ88wtZ4ObiaPCguiUQ54/edit — cách viết mã LaTeX.
Sau đó soạn Bài 2. Cộng, trừ, nhân, chia số hữu tỉ (mã k7-b2, phan: dai-so) Toán 7 sách Kết nối tri thức.
Các trạm theo khung: 1) Cộng, trừ số hữu tỉ; 2) Nhân, chia số hữu tỉ; 3) Tính hợp lí với số hữu tỉ; 4) Giải bài toán thực tiễn với số hữu tỉ.
Học sinh đã học: Toán 6; Toán 7 Bài 1.
Chưa học (không dùng): Lũy thừa với số mũ tự nhiên của một số hữu tỉ; Thứ tự thực hiện các phép tính. Quy tắc chuyển vế và các bài sau.
\cannho chỉ trỏ tới trạm có thật trong khung trạm (Toán 6 hoặc bài Toán 7 đã học), không chắc thì bỏ.
Trả về đúng một khối mã latex chứa cả tệp (viết đủ mọi trạm, mỗi trạm đủ 8 câu lấy sao, không cắt), sau đó là mục "Ghi chú cho thầy".
```

### k7-c1-lt1 · Luyện tập chung 1

```
@Google Drive Đọc kĩ toàn bộ 4 Google Docs này trong Drive của tôi:
1. "Cherry quy tắc soạn bài" https://docs.google.com/document/d/1DMqnXelefe0snDXKNdEUKjuevozrOJCFkyHt1ULixRs/edit — bộ quy tắc, làm đúng theo nó.
2. "Cherry cú pháp hình mẫu" https://docs.google.com/document/d/1y3gzObUybtF_gLTrHYKIlMyDDbLTCT6_kHSIBBQm4gQ/edit — cú pháp các hình, trò chơi.
3. "Cherry khung trạm lớp 7" https://docs.google.com/document/d/16ko6wt2UQrqpOGA2Fuqtf5SNeDV8DLgvx0W64_sJq18/edit — tên và thứ tự trạm.
4. Bài mẫu đã duyệt (k6-c1-lt1, Luyện tập chung) https://docs.google.com/document/d/1l-fQi4fQYCWExlC0pcS1wtCIJngC9DWS48uB-xfNbM4/edit — cách viết mã LaTeX.
Sau đó soạn Luyện tập chung 1 của Chương 1. Số hữu tỉ (mã k7-c1-lt1, phan: dai-so) Toán 7 sách Kết nối tri thức.
Bài phối hợp: Bài 1 Tập hợp các số hữu tỉ; Bài 2 Cộng, trừ, nhân, chia số hữu tỉ (trọng tâm các bài ngay trước ô này). Luyện tập chung: không lythuyet, không thẻ, 3 trạm, mỗi trạm một dạng phối hợp; tự đặt tên trạm.
Học sinh đã học: Toán 6; Toán 7 Bài 1, Bài 2.
Chưa học (không dùng): Lũy thừa với số mũ tự nhiên của một số hữu tỉ; Thứ tự thực hiện các phép tính. Quy tắc chuyển vế và các bài sau.
\cannho chỉ trỏ tới trạm có thật trong khung trạm (Toán 6 hoặc bài Toán 7 đã học), không chắc thì bỏ.
Trả về đúng một khối mã latex chứa cả tệp (viết đủ mọi trạm, mỗi trạm đủ 8 câu lấy sao, không cắt), sau đó là mục "Ghi chú cho thầy".
```

### k7-b3 · Bài 3. Lũy thừa với số mũ tự nhiên của một số hữu tỉ

```
@Google Drive Đọc kĩ toàn bộ 4 Google Docs này trong Drive của tôi:
1. "Cherry quy tắc soạn bài" https://docs.google.com/document/d/1DMqnXelefe0snDXKNdEUKjuevozrOJCFkyHt1ULixRs/edit — bộ quy tắc, làm đúng theo nó.
2. "Cherry cú pháp hình mẫu" https://docs.google.com/document/d/1y3gzObUybtF_gLTrHYKIlMyDDbLTCT6_kHSIBBQm4gQ/edit — cú pháp các hình, trò chơi.
3. "Cherry khung trạm lớp 7" https://docs.google.com/document/d/16ko6wt2UQrqpOGA2Fuqtf5SNeDV8DLgvx0W64_sJq18/edit — tên và thứ tự trạm.
4. Bài mẫu đã duyệt (k6-b4, đại số) https://docs.google.com/document/d/1lWapoXvjIR93eh6GBnzXqviQ88wtZ4ObiaPCguiUQ54/edit — cách viết mã LaTeX.
Sau đó soạn Bài 3. Lũy thừa với số mũ tự nhiên của một số hữu tỉ (mã k7-b3, phan: dai-so) Toán 7 sách Kết nối tri thức.
Các trạm theo khung: 1) Tính lũy thừa của số hữu tỉ; 2) Nhân, chia hai lũy thừa cùng cơ số; 3) Tính lũy thừa của lũy thừa; 4) Rút gọn biểu thức có lũy thừa.
Học sinh đã học: Toán 6; Toán 7 Bài 1, Bài 2.
Chưa học (không dùng): Thứ tự thực hiện các phép tính. Quy tắc chuyển vế và các bài sau.
\cannho chỉ trỏ tới trạm có thật trong khung trạm (Toán 6 hoặc bài Toán 7 đã học), không chắc thì bỏ.
Trả về đúng một khối mã latex chứa cả tệp (viết đủ mọi trạm, mỗi trạm đủ 8 câu lấy sao, không cắt), sau đó là mục "Ghi chú cho thầy".
```

### k7-b4 · Bài 4. Thứ tự thực hiện các phép tính. Quy tắc chuyển vế

```
@Google Drive Đọc kĩ toàn bộ 4 Google Docs này trong Drive của tôi:
1. "Cherry quy tắc soạn bài" https://docs.google.com/document/d/1DMqnXelefe0snDXKNdEUKjuevozrOJCFkyHt1ULixRs/edit — bộ quy tắc, làm đúng theo nó.
2. "Cherry cú pháp hình mẫu" https://docs.google.com/document/d/1y3gzObUybtF_gLTrHYKIlMyDDbLTCT6_kHSIBBQm4gQ/edit — cú pháp các hình, trò chơi.
3. "Cherry khung trạm lớp 7" https://docs.google.com/document/d/16ko6wt2UQrqpOGA2Fuqtf5SNeDV8DLgvx0W64_sJq18/edit — tên và thứ tự trạm.
4. Bài mẫu đã duyệt (k6-b4, đại số) https://docs.google.com/document/d/1lWapoXvjIR93eh6GBnzXqviQ88wtZ4ObiaPCguiUQ54/edit — cách viết mã LaTeX.
Sau đó soạn Bài 4. Thứ tự thực hiện các phép tính. Quy tắc chuyển vế (mã k7-b4, phan: dai-so) Toán 7 sách Kết nối tri thức.
Các trạm theo khung: 1) Tính đúng thứ tự trong ℚ; 2) Bỏ dấu ngoặc với số hữu tỉ; 3) Hiểu tính chất của đẳng thức; 4) Chuyển vế, đổi dấu; 5) Tìm x bằng quy tắc chuyển vế.
Học sinh đã học: Toán 6; Toán 7 Bài 1, Bài 2, Bài 3.
Chưa học (không dùng): các chương sau.
\cannho chỉ trỏ tới trạm có thật trong khung trạm (Toán 6 hoặc bài Toán 7 đã học), không chắc thì bỏ.
Trả về đúng một khối mã latex chứa cả tệp (viết đủ mọi trạm, mỗi trạm đủ 8 câu lấy sao, không cắt), sau đó là mục "Ghi chú cho thầy".
```

### k7-c1-lt2 · Luyện tập chung 2

```
@Google Drive Đọc kĩ toàn bộ 4 Google Docs này trong Drive của tôi:
1. "Cherry quy tắc soạn bài" https://docs.google.com/document/d/1DMqnXelefe0snDXKNdEUKjuevozrOJCFkyHt1ULixRs/edit — bộ quy tắc, làm đúng theo nó.
2. "Cherry cú pháp hình mẫu" https://docs.google.com/document/d/1y3gzObUybtF_gLTrHYKIlMyDDbLTCT6_kHSIBBQm4gQ/edit — cú pháp các hình, trò chơi.
3. "Cherry khung trạm lớp 7" https://docs.google.com/document/d/16ko6wt2UQrqpOGA2Fuqtf5SNeDV8DLgvx0W64_sJq18/edit — tên và thứ tự trạm.
4. Bài mẫu đã duyệt (k6-c1-lt1, Luyện tập chung) https://docs.google.com/document/d/1l-fQi4fQYCWExlC0pcS1wtCIJngC9DWS48uB-xfNbM4/edit — cách viết mã LaTeX.
Sau đó soạn Luyện tập chung 2 của Chương 1. Số hữu tỉ (mã k7-c1-lt2, phan: dai-so) Toán 7 sách Kết nối tri thức.
Bài phối hợp: Bài 1 Tập hợp các số hữu tỉ; Bài 2 Cộng, trừ, nhân, chia số hữu tỉ; Bài 3 Lũy thừa với số mũ tự nhiên của một số hữu tỉ; Bài 4 Thứ tự thực hiện các phép tính. Quy tắc chuyển vế (trọng tâm các bài ngay trước ô này). Luyện tập chung: không lythuyet, không thẻ, 3 trạm, mỗi trạm một dạng phối hợp; tự đặt tên trạm.
Học sinh đã học: Toán 6; Toán 7 Bài 1, Bài 2, Bài 3, Bài 4.
Chưa học (không dùng): các chương sau.
\cannho chỉ trỏ tới trạm có thật trong khung trạm (Toán 6 hoặc bài Toán 7 đã học), không chắc thì bỏ.
Trả về đúng một khối mã latex chứa cả tệp (viết đủ mọi trạm, mỗi trạm đủ 8 câu lấy sao, không cắt), sau đó là mục "Ghi chú cho thầy".
```

## Chương 2. Số thực

### k7-b5 · Bài 5. Làm quen với số thập phân vô hạn tuần hoàn

```
@Google Drive Đọc kĩ toàn bộ 4 Google Docs này trong Drive của tôi:
1. "Cherry quy tắc soạn bài" https://docs.google.com/document/d/1DMqnXelefe0snDXKNdEUKjuevozrOJCFkyHt1ULixRs/edit — bộ quy tắc, làm đúng theo nó.
2. "Cherry cú pháp hình mẫu" https://docs.google.com/document/d/1y3gzObUybtF_gLTrHYKIlMyDDbLTCT6_kHSIBBQm4gQ/edit — cú pháp các hình, trò chơi.
3. "Cherry khung trạm lớp 7" https://docs.google.com/document/d/16ko6wt2UQrqpOGA2Fuqtf5SNeDV8DLgvx0W64_sJq18/edit — tên và thứ tự trạm.
4. Bài mẫu đã duyệt (k6-b4, đại số) https://docs.google.com/document/d/1lWapoXvjIR93eh6GBnzXqviQ88wtZ4ObiaPCguiUQ54/edit — cách viết mã LaTeX.
Sau đó soạn Bài 5. Làm quen với số thập phân vô hạn tuần hoàn (mã k7-b5, phan: dai-so) Toán 7 sách Kết nối tri thức.
Các trạm theo khung: 1) Viết phân số thành số thập phân; 2) Nhận ra chu kì; 3) Làm tròn số thập phân vô hạn.
Học sinh đã học: Toán 6; Toán 7 Bài 1, Bài 2, Bài 3, Bài 4.
Chưa học (không dùng): Số vô tỉ. Căn bậc hai số học; Tập hợp các số thực và các bài sau.
\cannho chỉ trỏ tới trạm có thật trong khung trạm (Toán 6 hoặc bài Toán 7 đã học), không chắc thì bỏ.
Trả về đúng một khối mã latex chứa cả tệp (viết đủ mọi trạm, mỗi trạm đủ 8 câu lấy sao, không cắt), sau đó là mục "Ghi chú cho thầy".
```

### k7-b6 · Bài 6. Số vô tỉ. Căn bậc hai số học

```
@Google Drive Đọc kĩ toàn bộ 4 Google Docs này trong Drive của tôi:
1. "Cherry quy tắc soạn bài" https://docs.google.com/document/d/1DMqnXelefe0snDXKNdEUKjuevozrOJCFkyHt1ULixRs/edit — bộ quy tắc, làm đúng theo nó.
2. "Cherry cú pháp hình mẫu" https://docs.google.com/document/d/1y3gzObUybtF_gLTrHYKIlMyDDbLTCT6_kHSIBBQm4gQ/edit — cú pháp các hình, trò chơi.
3. "Cherry khung trạm lớp 7" https://docs.google.com/document/d/16ko6wt2UQrqpOGA2Fuqtf5SNeDV8DLgvx0W64_sJq18/edit — tên và thứ tự trạm.
4. Bài mẫu đã duyệt (k6-b4, đại số) https://docs.google.com/document/d/1lWapoXvjIR93eh6GBnzXqviQ88wtZ4ObiaPCguiUQ54/edit — cách viết mã LaTeX.
Sau đó soạn Bài 6. Số vô tỉ. Căn bậc hai số học (mã k7-b6, phan: dai-so) Toán 7 sách Kết nối tri thức.
Các trạm theo khung: 1) Nhận ra số vô tỉ; 2) Tìm căn bậc hai số học; 3) Tính căn bậc hai bằng máy tính; 4) Ước lượng căn bậc hai.
Học sinh đã học: Toán 6; Toán 7 Bài 1, Bài 2, Bài 3, Bài 4, Bài 5.
Chưa học (không dùng): Tập hợp các số thực và các bài sau.
\cannho chỉ trỏ tới trạm có thật trong khung trạm (Toán 6 hoặc bài Toán 7 đã học), không chắc thì bỏ.
Trả về đúng một khối mã latex chứa cả tệp (viết đủ mọi trạm, mỗi trạm đủ 8 câu lấy sao, không cắt), sau đó là mục "Ghi chú cho thầy".
```

### k7-b7 · Bài 7. Tập hợp các số thực

```
@Google Drive Đọc kĩ toàn bộ 4 Google Docs này trong Drive của tôi:
1. "Cherry quy tắc soạn bài" https://docs.google.com/document/d/1DMqnXelefe0snDXKNdEUKjuevozrOJCFkyHt1ULixRs/edit — bộ quy tắc, làm đúng theo nó.
2. "Cherry cú pháp hình mẫu" https://docs.google.com/document/d/1y3gzObUybtF_gLTrHYKIlMyDDbLTCT6_kHSIBBQm4gQ/edit — cú pháp các hình, trò chơi.
3. "Cherry khung trạm lớp 7" https://docs.google.com/document/d/16ko6wt2UQrqpOGA2Fuqtf5SNeDV8DLgvx0W64_sJq18/edit — tên và thứ tự trạm.
4. Bài mẫu đã duyệt (k6-b4, đại số) https://docs.google.com/document/d/1lWapoXvjIR93eh6GBnzXqviQ88wtZ4ObiaPCguiUQ54/edit — cách viết mã LaTeX.
Sau đó soạn Bài 7. Tập hợp các số thực (mã k7-b7, phan: dai-so) Toán 7 sách Kết nối tri thức.
Các trạm theo khung: 1) Phân loại số thực; 2) So sánh và sắp xếp số thực; 3) Tìm giá trị tuyệt đối; 4) Làm tròn theo độ chính xác.
Học sinh đã học: Toán 6; Toán 7 Bài 1, Bài 2, Bài 3, Bài 4, Bài 5, Bài 6.
Chưa học (không dùng): các chương sau.
\cannho chỉ trỏ tới trạm có thật trong khung trạm (Toán 6 hoặc bài Toán 7 đã học), không chắc thì bỏ.
Trả về đúng một khối mã latex chứa cả tệp (viết đủ mọi trạm, mỗi trạm đủ 8 câu lấy sao, không cắt), sau đó là mục "Ghi chú cho thầy".
```

### k7-c2-lt1 · Luyện tập chung 1

```
@Google Drive Đọc kĩ toàn bộ 4 Google Docs này trong Drive của tôi:
1. "Cherry quy tắc soạn bài" https://docs.google.com/document/d/1DMqnXelefe0snDXKNdEUKjuevozrOJCFkyHt1ULixRs/edit — bộ quy tắc, làm đúng theo nó.
2. "Cherry cú pháp hình mẫu" https://docs.google.com/document/d/1y3gzObUybtF_gLTrHYKIlMyDDbLTCT6_kHSIBBQm4gQ/edit — cú pháp các hình, trò chơi.
3. "Cherry khung trạm lớp 7" https://docs.google.com/document/d/16ko6wt2UQrqpOGA2Fuqtf5SNeDV8DLgvx0W64_sJq18/edit — tên và thứ tự trạm.
4. Bài mẫu đã duyệt (k6-c1-lt1, Luyện tập chung) https://docs.google.com/document/d/1l-fQi4fQYCWExlC0pcS1wtCIJngC9DWS48uB-xfNbM4/edit — cách viết mã LaTeX.
Sau đó soạn Luyện tập chung 1 của Chương 2. Số thực (mã k7-c2-lt1, phan: dai-so) Toán 7 sách Kết nối tri thức.
Bài phối hợp: Bài 5 Làm quen với số thập phân vô hạn tuần hoàn; Bài 6 Số vô tỉ. Căn bậc hai số học; Bài 7 Tập hợp các số thực (trọng tâm các bài ngay trước ô này). Luyện tập chung: không lythuyet, không thẻ, 3 trạm, mỗi trạm một dạng phối hợp; tự đặt tên trạm.
Học sinh đã học: Toán 6; Toán 7 Bài 1, Bài 2, Bài 3, Bài 4, Bài 5, Bài 6, Bài 7.
Chưa học (không dùng): các chương sau.
\cannho chỉ trỏ tới trạm có thật trong khung trạm (Toán 6 hoặc bài Toán 7 đã học), không chắc thì bỏ.
Trả về đúng một khối mã latex chứa cả tệp (viết đủ mọi trạm, mỗi trạm đủ 8 câu lấy sao, không cắt), sau đó là mục "Ghi chú cho thầy".
```

## Chương 3. Góc và đường thẳng song song

### k7-b8 · Bài 8. Góc ở vị trí đặc biệt. Tia phân giác của một góc

```
@Google Drive Đọc kĩ toàn bộ 4 Google Docs này trong Drive của tôi:
1. "Cherry quy tắc soạn bài" https://docs.google.com/document/d/1DMqnXelefe0snDXKNdEUKjuevozrOJCFkyHt1ULixRs/edit — bộ quy tắc, làm đúng theo nó.
2. "Cherry cú pháp hình mẫu" https://docs.google.com/document/d/1y3gzObUybtF_gLTrHYKIlMyDDbLTCT6_kHSIBBQm4gQ/edit — cú pháp các hình, trò chơi.
3. "Cherry khung trạm lớp 7" https://docs.google.com/document/d/16ko6wt2UQrqpOGA2Fuqtf5SNeDV8DLgvx0W64_sJq18/edit — tên và thứ tự trạm.
4. Bài mẫu đã duyệt (k6-b20, hình học) https://docs.google.com/document/d/1kGNNL9DJFloavPThQZTLi3Lsr1E1Qqp55CnLJwmh-LM/edit — cách viết mã LaTeX.
Sau đó soạn Bài 8. Góc ở vị trí đặc biệt. Tia phân giác của một góc (mã k7-b8, phan: hinh-hoc) Toán 7 sách Kết nối tri thức.
Các trạm theo khung: 1) Nhận ra hai góc kề bù; 2) Nhận ra hai góc đối đỉnh; 3) Nhận ra tia phân giác; 4) Vẽ tia phân giác.
Học sinh đã học: Toán 6; Toán 7 Bài 1, Bài 2, Bài 3, Bài 4, Bài 5, Bài 6, Bài 7.
Chưa học (không dùng): Hai đường thẳng song song và dấu hiệu nhận biết; Tiên đề Euclid. Tính chất của hai đường thẳng song song; Định lí và chứng minh định lí và các bài sau.
\cannho chỉ trỏ tới trạm có thật trong khung trạm (Toán 6 hoặc bài Toán 7 đã học), không chắc thì bỏ.
Trả về đúng một khối mã latex chứa cả tệp (viết đủ mọi trạm, mỗi trạm đủ 8 câu lấy sao, không cắt), sau đó là mục "Ghi chú cho thầy".
```

### k7-b9 · Bài 9. Hai đường thẳng song song và dấu hiệu nhận biết

```
@Google Drive Đọc kĩ toàn bộ 4 Google Docs này trong Drive của tôi:
1. "Cherry quy tắc soạn bài" https://docs.google.com/document/d/1DMqnXelefe0snDXKNdEUKjuevozrOJCFkyHt1ULixRs/edit — bộ quy tắc, làm đúng theo nó.
2. "Cherry cú pháp hình mẫu" https://docs.google.com/document/d/1y3gzObUybtF_gLTrHYKIlMyDDbLTCT6_kHSIBBQm4gQ/edit — cú pháp các hình, trò chơi.
3. "Cherry khung trạm lớp 7" https://docs.google.com/document/d/16ko6wt2UQrqpOGA2Fuqtf5SNeDV8DLgvx0W64_sJq18/edit — tên và thứ tự trạm.
4. Bài mẫu đã duyệt (k6-b20, hình học) https://docs.google.com/document/d/1kGNNL9DJFloavPThQZTLi3Lsr1E1Qqp55CnLJwmh-LM/edit — cách viết mã LaTeX.
Sau đó soạn Bài 9. Hai đường thẳng song song và dấu hiệu nhận biết (mã k7-b9, phan: hinh-hoc) Toán 7 sách Kết nối tri thức.
Các trạm theo khung: 1) Gọi tên các cặp góc; 2) Dùng dấu hiệu so le trong, đồng vị; 3) Vẽ đường thẳng song song.
Học sinh đã học: Toán 6; Toán 7 Bài 1, Bài 2, Bài 3, Bài 4, Bài 5, Bài 6, Bài 7, Bài 8.
Chưa học (không dùng): Tiên đề Euclid. Tính chất của hai đường thẳng song song; Định lí và chứng minh định lí và các bài sau.
\cannho chỉ trỏ tới trạm có thật trong khung trạm (Toán 6 hoặc bài Toán 7 đã học), không chắc thì bỏ.
Trả về đúng một khối mã latex chứa cả tệp (viết đủ mọi trạm, mỗi trạm đủ 8 câu lấy sao, không cắt), sau đó là mục "Ghi chú cho thầy".
```

### k7-b10 · Bài 10. Tiên đề Euclid. Tính chất của hai đường thẳng song song

```
@Google Drive Đọc kĩ toàn bộ 4 Google Docs này trong Drive của tôi:
1. "Cherry quy tắc soạn bài" https://docs.google.com/document/d/1DMqnXelefe0snDXKNdEUKjuevozrOJCFkyHt1ULixRs/edit — bộ quy tắc, làm đúng theo nó.
2. "Cherry cú pháp hình mẫu" https://docs.google.com/document/d/1y3gzObUybtF_gLTrHYKIlMyDDbLTCT6_kHSIBBQm4gQ/edit — cú pháp các hình, trò chơi.
3. "Cherry khung trạm lớp 7" https://docs.google.com/document/d/16ko6wt2UQrqpOGA2Fuqtf5SNeDV8DLgvx0W64_sJq18/edit — tên và thứ tự trạm.
4. Bài mẫu đã duyệt (k6-b20, hình học) https://docs.google.com/document/d/1kGNNL9DJFloavPThQZTLi3Lsr1E1Qqp55CnLJwmh-LM/edit — cách viết mã LaTeX.
Sau đó soạn Bài 10. Tiên đề Euclid. Tính chất của hai đường thẳng song song (mã k7-b10, phan: hinh-hoc) Toán 7 sách Kết nối tri thức.
Các trạm theo khung: 1) Hiểu tiên đề Euclid; 2) Dùng tính chất góc khi có song song; 3) Tính góc khi có hai đường song song; 4) Nhận ra song song, vuông góc bắc cầu.
Học sinh đã học: Toán 6; Toán 7 Bài 1, Bài 2, Bài 3, Bài 4, Bài 5, Bài 6, Bài 7, Bài 8, Bài 9.
Chưa học (không dùng): Định lí và chứng minh định lí và các bài sau.
\cannho chỉ trỏ tới trạm có thật trong khung trạm (Toán 6 hoặc bài Toán 7 đã học), không chắc thì bỏ.
Trả về đúng một khối mã latex chứa cả tệp (viết đủ mọi trạm, mỗi trạm đủ 8 câu lấy sao, không cắt), sau đó là mục "Ghi chú cho thầy".
```

### k7-b11 · Bài 11. Định lí và chứng minh định lí

```
@Google Drive Đọc kĩ toàn bộ 4 Google Docs này trong Drive của tôi:
1. "Cherry quy tắc soạn bài" https://docs.google.com/document/d/1DMqnXelefe0snDXKNdEUKjuevozrOJCFkyHt1ULixRs/edit — bộ quy tắc, làm đúng theo nó.
2. "Cherry cú pháp hình mẫu" https://docs.google.com/document/d/1y3gzObUybtF_gLTrHYKIlMyDDbLTCT6_kHSIBBQm4gQ/edit — cú pháp các hình, trò chơi.
3. "Cherry khung trạm lớp 7" https://docs.google.com/document/d/16ko6wt2UQrqpOGA2Fuqtf5SNeDV8DLgvx0W64_sJq18/edit — tên và thứ tự trạm.
4. Bài mẫu đã duyệt (k6-b20, hình học) https://docs.google.com/document/d/1kGNNL9DJFloavPThQZTLi3Lsr1E1Qqp55CnLJwmh-LM/edit — cách viết mã LaTeX.
Sau đó soạn Bài 11. Định lí và chứng minh định lí (mã k7-b11, phan: hinh-hoc) Toán 7 sách Kết nối tri thức.
Các trạm theo khung: 1) Tách giả thiết và kết luận; 2) Viết giả thiết, kết luận bằng kí hiệu; 3) Sắp xếp các bước chứng minh.
Học sinh đã học: Toán 6; Toán 7 Bài 1, Bài 2, Bài 3, Bài 4, Bài 5, Bài 6, Bài 7, Bài 8, Bài 9, Bài 10.
Chưa học (không dùng): các chương sau.
\cannho chỉ trỏ tới trạm có thật trong khung trạm (Toán 6 hoặc bài Toán 7 đã học), không chắc thì bỏ.
Trả về đúng một khối mã latex chứa cả tệp (viết đủ mọi trạm, mỗi trạm đủ 8 câu lấy sao, không cắt), sau đó là mục "Ghi chú cho thầy".
```

### k7-c3-lt1 · Luyện tập chung 1

```
@Google Drive Đọc kĩ toàn bộ 4 Google Docs này trong Drive của tôi:
1. "Cherry quy tắc soạn bài" https://docs.google.com/document/d/1DMqnXelefe0snDXKNdEUKjuevozrOJCFkyHt1ULixRs/edit — bộ quy tắc, làm đúng theo nó.
2. "Cherry cú pháp hình mẫu" https://docs.google.com/document/d/1y3gzObUybtF_gLTrHYKIlMyDDbLTCT6_kHSIBBQm4gQ/edit — cú pháp các hình, trò chơi.
3. "Cherry khung trạm lớp 7" https://docs.google.com/document/d/16ko6wt2UQrqpOGA2Fuqtf5SNeDV8DLgvx0W64_sJq18/edit — tên và thứ tự trạm.
4. Bài mẫu đã duyệt (k6-c1-lt1, Luyện tập chung) https://docs.google.com/document/d/1l-fQi4fQYCWExlC0pcS1wtCIJngC9DWS48uB-xfNbM4/edit — cách viết mã LaTeX.
Sau đó soạn Luyện tập chung 1 của Chương 3. Góc và đường thẳng song song (mã k7-c3-lt1, phan: hinh-hoc) Toán 7 sách Kết nối tri thức.
Bài phối hợp: Bài 8 Góc ở vị trí đặc biệt. Tia phân giác của một góc; Bài 9 Hai đường thẳng song song và dấu hiệu nhận biết; Bài 10 Tiên đề Euclid. Tính chất của hai đường thẳng song song; Bài 11 Định lí và chứng minh định lí (trọng tâm các bài ngay trước ô này). Luyện tập chung: không lythuyet, không thẻ, 3 trạm, mỗi trạm một dạng phối hợp; tự đặt tên trạm.
Học sinh đã học: Toán 6; Toán 7 Bài 1, Bài 2, Bài 3, Bài 4, Bài 5, Bài 6, Bài 7, Bài 8, Bài 9, Bài 10, Bài 11.
Chưa học (không dùng): các chương sau.
\cannho chỉ trỏ tới trạm có thật trong khung trạm (Toán 6 hoặc bài Toán 7 đã học), không chắc thì bỏ.
Trả về đúng một khối mã latex chứa cả tệp (viết đủ mọi trạm, mỗi trạm đủ 8 câu lấy sao, không cắt), sau đó là mục "Ghi chú cho thầy".
```

## Chương 4. Tam giác bằng nhau

### k7-b12 · Bài 12. Tổng các góc trong một tam giác

```
@Google Drive Đọc kĩ toàn bộ 4 Google Docs này trong Drive của tôi:
1. "Cherry quy tắc soạn bài" https://docs.google.com/document/d/1DMqnXelefe0snDXKNdEUKjuevozrOJCFkyHt1ULixRs/edit — bộ quy tắc, làm đúng theo nó.
2. "Cherry cú pháp hình mẫu" https://docs.google.com/document/d/1y3gzObUybtF_gLTrHYKIlMyDDbLTCT6_kHSIBBQm4gQ/edit — cú pháp các hình, trò chơi.
3. "Cherry khung trạm lớp 7" https://docs.google.com/document/d/16ko6wt2UQrqpOGA2Fuqtf5SNeDV8DLgvx0W64_sJq18/edit — tên và thứ tự trạm.
4. Bài mẫu đã duyệt (k6-b20, hình học) https://docs.google.com/document/d/1kGNNL9DJFloavPThQZTLi3Lsr1E1Qqp55CnLJwmh-LM/edit — cách viết mã LaTeX.
Sau đó soạn Bài 12. Tổng các góc trong một tam giác (mã k7-b12, phan: hinh-hoc) Toán 7 sách Kết nối tri thức.
Các trạm theo khung: 1) Tính góc thứ ba khi biết hai góc; 2) Tính góc nhọn trong tam giác vuông; 3) Phân loại tam giác theo góc.
Học sinh đã học: Toán 6; Toán 7 Bài 1, Bài 2, Bài 3, Bài 4, Bài 5, Bài 6, Bài 7, Bài 8, Bài 9, Bài 10, Bài 11.
Chưa học (không dùng): Hai tam giác bằng nhau. Trường hợp bằng nhau thứ nhất của tam giác; Trường hợp bằng nhau thứ hai và thứ ba của tam giác; Các trường hợp bằng nhau của tam giác vuông và các bài sau.
\cannho chỉ trỏ tới trạm có thật trong khung trạm (Toán 6 hoặc bài Toán 7 đã học), không chắc thì bỏ.
Trả về đúng một khối mã latex chứa cả tệp (viết đủ mọi trạm, mỗi trạm đủ 8 câu lấy sao, không cắt), sau đó là mục "Ghi chú cho thầy".
```

### k7-b13 · Bài 13. Hai tam giác bằng nhau. Trường hợp bằng nhau thứ nhất của tam giác

```
@Google Drive Đọc kĩ toàn bộ 4 Google Docs này trong Drive của tôi:
1. "Cherry quy tắc soạn bài" https://docs.google.com/document/d/1DMqnXelefe0snDXKNdEUKjuevozrOJCFkyHt1ULixRs/edit — bộ quy tắc, làm đúng theo nó.
2. "Cherry cú pháp hình mẫu" https://docs.google.com/document/d/1y3gzObUybtF_gLTrHYKIlMyDDbLTCT6_kHSIBBQm4gQ/edit — cú pháp các hình, trò chơi.
3. "Cherry khung trạm lớp 7" https://docs.google.com/document/d/16ko6wt2UQrqpOGA2Fuqtf5SNeDV8DLgvx0W64_sJq18/edit — tên và thứ tự trạm.
4. Bài mẫu đã duyệt (k6-b20, hình học) https://docs.google.com/document/d/1kGNNL9DJFloavPThQZTLi3Lsr1E1Qqp55CnLJwmh-LM/edit — cách viết mã LaTeX.
Sau đó soạn Bài 13. Hai tam giác bằng nhau. Trường hợp bằng nhau thứ nhất của tam giác (mã k7-b13, phan: hinh-hoc) Toán 7 sách Kết nối tri thức.
Các trạm theo khung: 1) Tìm phần tương ứng; 2) Viết kí hiệu đúng thứ tự; 3) Suy ra cạnh, góc từ kí hiệu; 4) Nhận đủ 3 cặp cạnh bằng nhau; 5) Trình bày chứng minh c.c.c; 6) Suy ra hai góc bằng nhau.
Học sinh đã học: Toán 6; Toán 7 Bài 1, Bài 2, Bài 3, Bài 4, Bài 5, Bài 6, Bài 7, Bài 8, Bài 9, Bài 10, Bài 11, Bài 12.
Chưa học (không dùng): Trường hợp bằng nhau thứ hai và thứ ba của tam giác; Các trường hợp bằng nhau của tam giác vuông; Tam giác cân. Đường trung trực của đoạn thẳng và các bài sau.
\cannho chỉ trỏ tới trạm có thật trong khung trạm (Toán 6 hoặc bài Toán 7 đã học), không chắc thì bỏ.
Trả về đúng một khối mã latex chứa cả tệp (viết đủ mọi trạm, mỗi trạm đủ 8 câu lấy sao, không cắt), sau đó là mục "Ghi chú cho thầy".
```

### k7-c4-lt1 · Luyện tập chung 1

```
@Google Drive Đọc kĩ toàn bộ 4 Google Docs này trong Drive của tôi:
1. "Cherry quy tắc soạn bài" https://docs.google.com/document/d/1DMqnXelefe0snDXKNdEUKjuevozrOJCFkyHt1ULixRs/edit — bộ quy tắc, làm đúng theo nó.
2. "Cherry cú pháp hình mẫu" https://docs.google.com/document/d/1y3gzObUybtF_gLTrHYKIlMyDDbLTCT6_kHSIBBQm4gQ/edit — cú pháp các hình, trò chơi.
3. "Cherry khung trạm lớp 7" https://docs.google.com/document/d/16ko6wt2UQrqpOGA2Fuqtf5SNeDV8DLgvx0W64_sJq18/edit — tên và thứ tự trạm.
4. Bài mẫu đã duyệt (k6-c1-lt1, Luyện tập chung) https://docs.google.com/document/d/1l-fQi4fQYCWExlC0pcS1wtCIJngC9DWS48uB-xfNbM4/edit — cách viết mã LaTeX.
Sau đó soạn Luyện tập chung 1 của Chương 4. Tam giác bằng nhau (mã k7-c4-lt1, phan: hinh-hoc) Toán 7 sách Kết nối tri thức.
Bài phối hợp: Bài 12 Tổng các góc trong một tam giác; Bài 13 Hai tam giác bằng nhau. Trường hợp bằng nhau thứ nhất của tam giác (trọng tâm các bài ngay trước ô này). Luyện tập chung: không lythuyet, không thẻ, 3 trạm, mỗi trạm một dạng phối hợp; tự đặt tên trạm.
Học sinh đã học: Toán 6; Toán 7 Bài 1, Bài 2, Bài 3, Bài 4, Bài 5, Bài 6, Bài 7, Bài 8, Bài 9, Bài 10, Bài 11, Bài 12, Bài 13.
Chưa học (không dùng): Trường hợp bằng nhau thứ hai và thứ ba của tam giác; Các trường hợp bằng nhau của tam giác vuông; Tam giác cân. Đường trung trực của đoạn thẳng và các bài sau.
\cannho chỉ trỏ tới trạm có thật trong khung trạm (Toán 6 hoặc bài Toán 7 đã học), không chắc thì bỏ.
Trả về đúng một khối mã latex chứa cả tệp (viết đủ mọi trạm, mỗi trạm đủ 8 câu lấy sao, không cắt), sau đó là mục "Ghi chú cho thầy".
```

### k7-b14 · Bài 14. Trường hợp bằng nhau thứ hai và thứ ba của tam giác

```
@Google Drive Đọc kĩ toàn bộ 4 Google Docs này trong Drive của tôi:
1. "Cherry quy tắc soạn bài" https://docs.google.com/document/d/1DMqnXelefe0snDXKNdEUKjuevozrOJCFkyHt1ULixRs/edit — bộ quy tắc, làm đúng theo nó.
2. "Cherry cú pháp hình mẫu" https://docs.google.com/document/d/1y3gzObUybtF_gLTrHYKIlMyDDbLTCT6_kHSIBBQm4gQ/edit — cú pháp các hình, trò chơi.
3. "Cherry khung trạm lớp 7" https://docs.google.com/document/d/16ko6wt2UQrqpOGA2Fuqtf5SNeDV8DLgvx0W64_sJq18/edit — tên và thứ tự trạm.
4. Bài mẫu đã duyệt (k6-b20, hình học) https://docs.google.com/document/d/1kGNNL9DJFloavPThQZTLi3Lsr1E1Qqp55CnLJwmh-LM/edit — cách viết mã LaTeX.
Sau đó soạn Bài 14. Trường hợp bằng nhau thứ hai và thứ ba của tam giác (mã k7-b14, phan: hinh-hoc) Toán 7 sách Kết nối tri thức.
Các trạm theo khung: 1) Nhận ra góc xen giữa hai cạnh; 2) Dùng trường hợp c.g.c; 3) Nhận ra cạnh và hai góc kề; 4) Dùng trường hợp g.c.g; 5) Chọn đúng trường hợp bằng nhau.
Học sinh đã học: Toán 6; Toán 7 Bài 1, Bài 2, Bài 3, Bài 4, Bài 5, Bài 6, Bài 7, Bài 8, Bài 9, Bài 10, Bài 11, Bài 12, Bài 13.
Chưa học (không dùng): Các trường hợp bằng nhau của tam giác vuông; Tam giác cân. Đường trung trực của đoạn thẳng và các bài sau.
\cannho chỉ trỏ tới trạm có thật trong khung trạm (Toán 6 hoặc bài Toán 7 đã học), không chắc thì bỏ.
Trả về đúng một khối mã latex chứa cả tệp (viết đủ mọi trạm, mỗi trạm đủ 8 câu lấy sao, không cắt), sau đó là mục "Ghi chú cho thầy".
```

### k7-c4-lt2 · Luyện tập chung 2

```
@Google Drive Đọc kĩ toàn bộ 4 Google Docs này trong Drive của tôi:
1. "Cherry quy tắc soạn bài" https://docs.google.com/document/d/1DMqnXelefe0snDXKNdEUKjuevozrOJCFkyHt1ULixRs/edit — bộ quy tắc, làm đúng theo nó.
2. "Cherry cú pháp hình mẫu" https://docs.google.com/document/d/1y3gzObUybtF_gLTrHYKIlMyDDbLTCT6_kHSIBBQm4gQ/edit — cú pháp các hình, trò chơi.
3. "Cherry khung trạm lớp 7" https://docs.google.com/document/d/16ko6wt2UQrqpOGA2Fuqtf5SNeDV8DLgvx0W64_sJq18/edit — tên và thứ tự trạm.
4. Bài mẫu đã duyệt (k6-c1-lt1, Luyện tập chung) https://docs.google.com/document/d/1l-fQi4fQYCWExlC0pcS1wtCIJngC9DWS48uB-xfNbM4/edit — cách viết mã LaTeX.
Sau đó soạn Luyện tập chung 2 của Chương 4. Tam giác bằng nhau (mã k7-c4-lt2, phan: hinh-hoc) Toán 7 sách Kết nối tri thức.
Bài phối hợp: Bài 12 Tổng các góc trong một tam giác; Bài 13 Hai tam giác bằng nhau. Trường hợp bằng nhau thứ nhất của tam giác; Bài 14 Trường hợp bằng nhau thứ hai và thứ ba của tam giác (trọng tâm các bài ngay trước ô này). Luyện tập chung: không lythuyet, không thẻ, 3 trạm, mỗi trạm một dạng phối hợp; tự đặt tên trạm.
Học sinh đã học: Toán 6; Toán 7 Bài 1, Bài 2, Bài 3, Bài 4, Bài 5, Bài 6, Bài 7, Bài 8, Bài 9, Bài 10, Bài 11, Bài 12, Bài 13, Bài 14.
Chưa học (không dùng): Các trường hợp bằng nhau của tam giác vuông; Tam giác cân. Đường trung trực của đoạn thẳng và các bài sau.
\cannho chỉ trỏ tới trạm có thật trong khung trạm (Toán 6 hoặc bài Toán 7 đã học), không chắc thì bỏ.
Trả về đúng một khối mã latex chứa cả tệp (viết đủ mọi trạm, mỗi trạm đủ 8 câu lấy sao, không cắt), sau đó là mục "Ghi chú cho thầy".
```

### k7-b15 · Bài 15. Các trường hợp bằng nhau của tam giác vuông

```
@Google Drive Đọc kĩ toàn bộ 4 Google Docs này trong Drive của tôi:
1. "Cherry quy tắc soạn bài" https://docs.google.com/document/d/1DMqnXelefe0snDXKNdEUKjuevozrOJCFkyHt1ULixRs/edit — bộ quy tắc, làm đúng theo nó.
2. "Cherry cú pháp hình mẫu" https://docs.google.com/document/d/1y3gzObUybtF_gLTrHYKIlMyDDbLTCT6_kHSIBBQm4gQ/edit — cú pháp các hình, trò chơi.
3. "Cherry khung trạm lớp 7" https://docs.google.com/document/d/16ko6wt2UQrqpOGA2Fuqtf5SNeDV8DLgvx0W64_sJq18/edit — tên và thứ tự trạm.
4. Bài mẫu đã duyệt (k6-b20, hình học) https://docs.google.com/document/d/1kGNNL9DJFloavPThQZTLi3Lsr1E1Qqp55CnLJwmh-LM/edit — cách viết mã LaTeX.
Sau đó soạn Bài 15. Các trường hợp bằng nhau của tam giác vuông (mã k7-b15, phan: hinh-hoc) Toán 7 sách Kết nối tri thức.
Các trạm theo khung: 1) Gọi tên cạnh huyền, cạnh góc vuông; 2) Dùng hai cạnh góc vuông; 3) Dùng cạnh góc vuông và góc nhọn kề; 4) Dùng cạnh huyền – góc nhọn; 5) Dùng cạnh huyền – cạnh góc vuông.
Học sinh đã học: Toán 6; Toán 7 Bài 1, Bài 2, Bài 3, Bài 4, Bài 5, Bài 6, Bài 7, Bài 8, Bài 9, Bài 10, Bài 11, Bài 12, Bài 13, Bài 14.
Chưa học (không dùng): Tam giác cân. Đường trung trực của đoạn thẳng và các bài sau.
\cannho chỉ trỏ tới trạm có thật trong khung trạm (Toán 6 hoặc bài Toán 7 đã học), không chắc thì bỏ.
Trả về đúng một khối mã latex chứa cả tệp (viết đủ mọi trạm, mỗi trạm đủ 8 câu lấy sao, không cắt), sau đó là mục "Ghi chú cho thầy".
```

### k7-b16 · Bài 16. Tam giác cân. Đường trung trực của đoạn thẳng

```
@Google Drive Đọc kĩ toàn bộ 4 Google Docs này trong Drive của tôi:
1. "Cherry quy tắc soạn bài" https://docs.google.com/document/d/1DMqnXelefe0snDXKNdEUKjuevozrOJCFkyHt1ULixRs/edit — bộ quy tắc, làm đúng theo nó.
2. "Cherry cú pháp hình mẫu" https://docs.google.com/document/d/1y3gzObUybtF_gLTrHYKIlMyDDbLTCT6_kHSIBBQm4gQ/edit — cú pháp các hình, trò chơi.
3. "Cherry khung trạm lớp 7" https://docs.google.com/document/d/16ko6wt2UQrqpOGA2Fuqtf5SNeDV8DLgvx0W64_sJq18/edit — tên và thứ tự trạm.
4. Bài mẫu đã duyệt (k6-b20, hình học) https://docs.google.com/document/d/1kGNNL9DJFloavPThQZTLi3Lsr1E1Qqp55CnLJwmh-LM/edit — cách viết mã LaTeX.
Sau đó soạn Bài 16. Tam giác cân. Đường trung trực của đoạn thẳng (mã k7-b16, phan: hinh-hoc) Toán 7 sách Kết nối tri thức.
Các trạm theo khung: 1) Nhận biết tam giác cân; 2) Tính góc trong tam giác cân; 3) Chứng minh tam giác cân; 4) Nhận ra đường trung trực; 5) Dùng tính chất đường trung trực.
Học sinh đã học: Toán 6; Toán 7 Bài 1, Bài 2, Bài 3, Bài 4, Bài 5, Bài 6, Bài 7, Bài 8, Bài 9, Bài 10, Bài 11, Bài 12, Bài 13, Bài 14, Bài 15.
Chưa học (không dùng): các chương sau.
\cannho chỉ trỏ tới trạm có thật trong khung trạm (Toán 6 hoặc bài Toán 7 đã học), không chắc thì bỏ.
Trả về đúng một khối mã latex chứa cả tệp (viết đủ mọi trạm, mỗi trạm đủ 8 câu lấy sao, không cắt), sau đó là mục "Ghi chú cho thầy".
```

### k7-c4-lt3 · Luyện tập chung 3

```
@Google Drive Đọc kĩ toàn bộ 4 Google Docs này trong Drive của tôi:
1. "Cherry quy tắc soạn bài" https://docs.google.com/document/d/1DMqnXelefe0snDXKNdEUKjuevozrOJCFkyHt1ULixRs/edit — bộ quy tắc, làm đúng theo nó.
2. "Cherry cú pháp hình mẫu" https://docs.google.com/document/d/1y3gzObUybtF_gLTrHYKIlMyDDbLTCT6_kHSIBBQm4gQ/edit — cú pháp các hình, trò chơi.
3. "Cherry khung trạm lớp 7" https://docs.google.com/document/d/16ko6wt2UQrqpOGA2Fuqtf5SNeDV8DLgvx0W64_sJq18/edit — tên và thứ tự trạm.
4. Bài mẫu đã duyệt (k6-c1-lt1, Luyện tập chung) https://docs.google.com/document/d/1l-fQi4fQYCWExlC0pcS1wtCIJngC9DWS48uB-xfNbM4/edit — cách viết mã LaTeX.
Sau đó soạn Luyện tập chung 3 của Chương 4. Tam giác bằng nhau (mã k7-c4-lt3, phan: hinh-hoc) Toán 7 sách Kết nối tri thức.
Bài phối hợp: Bài 12 Tổng các góc trong một tam giác; Bài 13 Hai tam giác bằng nhau. Trường hợp bằng nhau thứ nhất của tam giác; Bài 14 Trường hợp bằng nhau thứ hai và thứ ba của tam giác; Bài 15 Các trường hợp bằng nhau của tam giác vuông; Bài 16 Tam giác cân. Đường trung trực của đoạn thẳng (trọng tâm các bài ngay trước ô này). Luyện tập chung: không lythuyet, không thẻ, 3 trạm, mỗi trạm một dạng phối hợp; tự đặt tên trạm.
Học sinh đã học: Toán 6; Toán 7 Bài 1, Bài 2, Bài 3, Bài 4, Bài 5, Bài 6, Bài 7, Bài 8, Bài 9, Bài 10, Bài 11, Bài 12, Bài 13, Bài 14, Bài 15, Bài 16.
Chưa học (không dùng): các chương sau.
\cannho chỉ trỏ tới trạm có thật trong khung trạm (Toán 6 hoặc bài Toán 7 đã học), không chắc thì bỏ.
Trả về đúng một khối mã latex chứa cả tệp (viết đủ mọi trạm, mỗi trạm đủ 8 câu lấy sao, không cắt), sau đó là mục "Ghi chú cho thầy".
```

## Chương 5. Thu thập và biểu diễn dữ liệu

### k7-b17 · Bài 17. Thu thập và phân loại dữ liệu

```
@Google Drive Đọc kĩ toàn bộ 4 Google Docs này trong Drive của tôi:
1. "Cherry quy tắc soạn bài" https://docs.google.com/document/d/1DMqnXelefe0snDXKNdEUKjuevozrOJCFkyHt1ULixRs/edit — bộ quy tắc, làm đúng theo nó.
2. "Cherry cú pháp hình mẫu" https://docs.google.com/document/d/1y3gzObUybtF_gLTrHYKIlMyDDbLTCT6_kHSIBBQm4gQ/edit — cú pháp các hình, trò chơi.
3. "Cherry khung trạm lớp 7" https://docs.google.com/document/d/16ko6wt2UQrqpOGA2Fuqtf5SNeDV8DLgvx0W64_sJq18/edit — tên và thứ tự trạm.
4. Bài mẫu đã duyệt (k6-b4) https://docs.google.com/document/d/1lWapoXvjIR93eh6GBnzXqviQ88wtZ4ObiaPCguiUQ54/edit — cách viết mã LaTeX.
Sau đó soạn Bài 17. Thu thập và phân loại dữ liệu (mã k7-b17, phan: thong-ke) Toán 7 sách Kết nối tri thức.
Các trạm theo khung: 1) Phân loại dữ liệu; 2) Chọn cách thu thập dữ liệu; 3) Đánh giá tính đại diện.
Học sinh đã học: Toán 6; Toán 7 Bài 1, Bài 2, Bài 3, Bài 4, Bài 5, Bài 6, Bài 7, Bài 8, Bài 9, Bài 10, Bài 11, Bài 12, Bài 13, Bài 14, Bài 15, Bài 16.
Chưa học (không dùng): Biểu đồ hình quạt tròn; Biểu đồ đoạn thẳng và các bài sau.
\cannho chỉ trỏ tới trạm có thật trong khung trạm (Toán 6 hoặc bài Toán 7 đã học), không chắc thì bỏ.
Trả về đúng một khối mã latex chứa cả tệp (viết đủ mọi trạm, mỗi trạm đủ 8 câu lấy sao, không cắt), sau đó là mục "Ghi chú cho thầy".
```

### k7-b18 · Bài 18. Biểu đồ hình quạt tròn

```
@Google Drive Đọc kĩ toàn bộ 4 Google Docs này trong Drive của tôi:
1. "Cherry quy tắc soạn bài" https://docs.google.com/document/d/1DMqnXelefe0snDXKNdEUKjuevozrOJCFkyHt1ULixRs/edit — bộ quy tắc, làm đúng theo nó.
2. "Cherry cú pháp hình mẫu" https://docs.google.com/document/d/1y3gzObUybtF_gLTrHYKIlMyDDbLTCT6_kHSIBBQm4gQ/edit — cú pháp các hình, trò chơi.
3. "Cherry khung trạm lớp 7" https://docs.google.com/document/d/16ko6wt2UQrqpOGA2Fuqtf5SNeDV8DLgvx0W64_sJq18/edit — tên và thứ tự trạm.
4. Bài mẫu đã duyệt (k6-b4) https://docs.google.com/document/d/1lWapoXvjIR93eh6GBnzXqviQ88wtZ4ObiaPCguiUQ54/edit — cách viết mã LaTeX.
Sau đó soạn Bài 18. Biểu đồ hình quạt tròn (mã k7-b18, phan: thong-ke) Toán 7 sách Kết nối tri thức.
Các trạm theo khung: 1) Đọc biểu đồ hình quạt tròn; 2) Tính số lượng từ tỉ lệ phần trăm; 3) Hoàn thiện biểu đồ hình quạt; 4) Rút ra nhận xét từ biểu đồ.
Học sinh đã học: Toán 6; Toán 7 Bài 1, Bài 2, Bài 3, Bài 4, Bài 5, Bài 6, Bài 7, Bài 8, Bài 9, Bài 10, Bài 11, Bài 12, Bài 13, Bài 14, Bài 15, Bài 16, Bài 17.
Chưa học (không dùng): Biểu đồ đoạn thẳng và các bài sau.
\cannho chỉ trỏ tới trạm có thật trong khung trạm (Toán 6 hoặc bài Toán 7 đã học), không chắc thì bỏ.
Trả về đúng một khối mã latex chứa cả tệp (viết đủ mọi trạm, mỗi trạm đủ 8 câu lấy sao, không cắt), sau đó là mục "Ghi chú cho thầy".
```

### k7-b19 · Bài 19. Biểu đồ đoạn thẳng

```
@Google Drive Đọc kĩ toàn bộ 4 Google Docs này trong Drive của tôi:
1. "Cherry quy tắc soạn bài" https://docs.google.com/document/d/1DMqnXelefe0snDXKNdEUKjuevozrOJCFkyHt1ULixRs/edit — bộ quy tắc, làm đúng theo nó.
2. "Cherry cú pháp hình mẫu" https://docs.google.com/document/d/1y3gzObUybtF_gLTrHYKIlMyDDbLTCT6_kHSIBBQm4gQ/edit — cú pháp các hình, trò chơi.
3. "Cherry khung trạm lớp 7" https://docs.google.com/document/d/16ko6wt2UQrqpOGA2Fuqtf5SNeDV8DLgvx0W64_sJq18/edit — tên và thứ tự trạm.
4. Bài mẫu đã duyệt (k6-b4) https://docs.google.com/document/d/1lWapoXvjIR93eh6GBnzXqviQ88wtZ4ObiaPCguiUQ54/edit — cách viết mã LaTeX.
Sau đó soạn Bài 19. Biểu đồ đoạn thẳng (mã k7-b19, phan: thong-ke) Toán 7 sách Kết nối tri thức.
Các trạm theo khung: 1) Đọc biểu đồ đoạn thẳng; 2) Vẽ biểu đồ đoạn thẳng; 3) Nhận ra xu hướng tăng, giảm.
Học sinh đã học: Toán 6; Toán 7 Bài 1, Bài 2, Bài 3, Bài 4, Bài 5, Bài 6, Bài 7, Bài 8, Bài 9, Bài 10, Bài 11, Bài 12, Bài 13, Bài 14, Bài 15, Bài 16, Bài 17, Bài 18.
Chưa học (không dùng): các chương sau.
\cannho chỉ trỏ tới trạm có thật trong khung trạm (Toán 6 hoặc bài Toán 7 đã học), không chắc thì bỏ.
Trả về đúng một khối mã latex chứa cả tệp (viết đủ mọi trạm, mỗi trạm đủ 8 câu lấy sao, không cắt), sau đó là mục "Ghi chú cho thầy".
```

### k7-c5-lt1 · Luyện tập chung 1

```
@Google Drive Đọc kĩ toàn bộ 4 Google Docs này trong Drive của tôi:
1. "Cherry quy tắc soạn bài" https://docs.google.com/document/d/1DMqnXelefe0snDXKNdEUKjuevozrOJCFkyHt1ULixRs/edit — bộ quy tắc, làm đúng theo nó.
2. "Cherry cú pháp hình mẫu" https://docs.google.com/document/d/1y3gzObUybtF_gLTrHYKIlMyDDbLTCT6_kHSIBBQm4gQ/edit — cú pháp các hình, trò chơi.
3. "Cherry khung trạm lớp 7" https://docs.google.com/document/d/16ko6wt2UQrqpOGA2Fuqtf5SNeDV8DLgvx0W64_sJq18/edit — tên và thứ tự trạm.
4. Bài mẫu đã duyệt (k6-c1-lt1, Luyện tập chung) https://docs.google.com/document/d/1l-fQi4fQYCWExlC0pcS1wtCIJngC9DWS48uB-xfNbM4/edit — cách viết mã LaTeX.
Sau đó soạn Luyện tập chung 1 của Chương 5. Thu thập và biểu diễn dữ liệu (mã k7-c5-lt1, phan: thong-ke) Toán 7 sách Kết nối tri thức.
Bài phối hợp: Bài 17 Thu thập và phân loại dữ liệu; Bài 18 Biểu đồ hình quạt tròn; Bài 19 Biểu đồ đoạn thẳng (trọng tâm các bài ngay trước ô này). Luyện tập chung: không lythuyet, không thẻ, 3 trạm, mỗi trạm một dạng phối hợp; tự đặt tên trạm.
Học sinh đã học: Toán 6; Toán 7 Bài 1, Bài 2, Bài 3, Bài 4, Bài 5, Bài 6, Bài 7, Bài 8, Bài 9, Bài 10, Bài 11, Bài 12, Bài 13, Bài 14, Bài 15, Bài 16, Bài 17, Bài 18, Bài 19.
Chưa học (không dùng): các chương sau.
\cannho chỉ trỏ tới trạm có thật trong khung trạm (Toán 6 hoặc bài Toán 7 đã học), không chắc thì bỏ.
Trả về đúng một khối mã latex chứa cả tệp (viết đủ mọi trạm, mỗi trạm đủ 8 câu lấy sao, không cắt), sau đó là mục "Ghi chú cho thầy".
```

## Chương 6. Tỉ lệ thức và đại lượng tỉ lệ

### k7-b20 · Bài 20. Tỉ lệ thức

```
@Google Drive Đọc kĩ toàn bộ 4 Google Docs này trong Drive của tôi:
1. "Cherry quy tắc soạn bài" https://docs.google.com/document/d/1DMqnXelefe0snDXKNdEUKjuevozrOJCFkyHt1ULixRs/edit — bộ quy tắc, làm đúng theo nó.
2. "Cherry cú pháp hình mẫu" https://docs.google.com/document/d/1y3gzObUybtF_gLTrHYKIlMyDDbLTCT6_kHSIBBQm4gQ/edit — cú pháp các hình, trò chơi.
3. "Cherry khung trạm lớp 7" https://docs.google.com/document/d/16ko6wt2UQrqpOGA2Fuqtf5SNeDV8DLgvx0W64_sJq18/edit — tên và thứ tự trạm.
4. Bài mẫu đã duyệt (k6-b4, đại số) https://docs.google.com/document/d/1lWapoXvjIR93eh6GBnzXqviQ88wtZ4ObiaPCguiUQ54/edit — cách viết mã LaTeX.
Sau đó soạn Bài 20. Tỉ lệ thức (mã k7-b20, phan: dai-so) Toán 7 sách Kết nối tri thức.
Các trạm theo khung: 1) Nhận ra tỉ lệ thức; 2) Dùng tính chất tích chéo; 3) Lập tỉ lệ thức từ đẳng thức tích; 4) Tìm số hạng chưa biết.
Học sinh đã học: Toán 6; Toán 7 Bài 1, Bài 2, Bài 3, Bài 4, Bài 5, Bài 6, Bài 7, Bài 8, Bài 9, Bài 10, Bài 11, Bài 12, Bài 13, Bài 14, Bài 15, Bài 16, Bài 17, Bài 18, Bài 19.
Chưa học (không dùng): Tính chất của dãy tỉ số bằng nhau; Đại lượng tỉ lệ thuận; Đại lượng tỉ lệ nghịch và các bài sau.
\cannho chỉ trỏ tới trạm có thật trong khung trạm (Toán 6 hoặc bài Toán 7 đã học), không chắc thì bỏ.
Trả về đúng một khối mã latex chứa cả tệp (viết đủ mọi trạm, mỗi trạm đủ 8 câu lấy sao, không cắt), sau đó là mục "Ghi chú cho thầy".
```

### k7-b21 · Bài 21. Tính chất của dãy tỉ số bằng nhau

```
@Google Drive Đọc kĩ toàn bộ 4 Google Docs này trong Drive của tôi:
1. "Cherry quy tắc soạn bài" https://docs.google.com/document/d/1DMqnXelefe0snDXKNdEUKjuevozrOJCFkyHt1ULixRs/edit — bộ quy tắc, làm đúng theo nó.
2. "Cherry cú pháp hình mẫu" https://docs.google.com/document/d/1y3gzObUybtF_gLTrHYKIlMyDDbLTCT6_kHSIBBQm4gQ/edit — cú pháp các hình, trò chơi.
3. "Cherry khung trạm lớp 7" https://docs.google.com/document/d/16ko6wt2UQrqpOGA2Fuqtf5SNeDV8DLgvx0W64_sJq18/edit — tên và thứ tự trạm.
4. Bài mẫu đã duyệt (k6-b4, đại số) https://docs.google.com/document/d/1lWapoXvjIR93eh6GBnzXqviQ88wtZ4ObiaPCguiUQ54/edit — cách viết mã LaTeX.
Sau đó soạn Bài 21. Tính chất của dãy tỉ số bằng nhau (mã k7-b21, phan: dai-so) Toán 7 sách Kết nối tri thức.
Các trạm theo khung: 1) Dùng tính chất dãy tỉ số bằng nhau; 2) Tìm hai số biết tổng và tỉ số; 3) Chia một số thành các phần tỉ lệ.
Học sinh đã học: Toán 6; Toán 7 Bài 1, Bài 2, Bài 3, Bài 4, Bài 5, Bài 6, Bài 7, Bài 8, Bài 9, Bài 10, Bài 11, Bài 12, Bài 13, Bài 14, Bài 15, Bài 16, Bài 17, Bài 18, Bài 19, Bài 20.
Chưa học (không dùng): Đại lượng tỉ lệ thuận; Đại lượng tỉ lệ nghịch và các bài sau.
\cannho chỉ trỏ tới trạm có thật trong khung trạm (Toán 6 hoặc bài Toán 7 đã học), không chắc thì bỏ.
Trả về đúng một khối mã latex chứa cả tệp (viết đủ mọi trạm, mỗi trạm đủ 8 câu lấy sao, không cắt), sau đó là mục "Ghi chú cho thầy".
```

### k7-c6-lt1 · Luyện tập chung 1

```
@Google Drive Đọc kĩ toàn bộ 4 Google Docs này trong Drive của tôi:
1. "Cherry quy tắc soạn bài" https://docs.google.com/document/d/1DMqnXelefe0snDXKNdEUKjuevozrOJCFkyHt1ULixRs/edit — bộ quy tắc, làm đúng theo nó.
2. "Cherry cú pháp hình mẫu" https://docs.google.com/document/d/1y3gzObUybtF_gLTrHYKIlMyDDbLTCT6_kHSIBBQm4gQ/edit — cú pháp các hình, trò chơi.
3. "Cherry khung trạm lớp 7" https://docs.google.com/document/d/16ko6wt2UQrqpOGA2Fuqtf5SNeDV8DLgvx0W64_sJq18/edit — tên và thứ tự trạm.
4. Bài mẫu đã duyệt (k6-c1-lt1, Luyện tập chung) https://docs.google.com/document/d/1l-fQi4fQYCWExlC0pcS1wtCIJngC9DWS48uB-xfNbM4/edit — cách viết mã LaTeX.
Sau đó soạn Luyện tập chung 1 của Chương 6. Tỉ lệ thức và đại lượng tỉ lệ (mã k7-c6-lt1, phan: dai-so) Toán 7 sách Kết nối tri thức.
Bài phối hợp: Bài 20 Tỉ lệ thức; Bài 21 Tính chất của dãy tỉ số bằng nhau (trọng tâm các bài ngay trước ô này). Luyện tập chung: không lythuyet, không thẻ, 3 trạm, mỗi trạm một dạng phối hợp; tự đặt tên trạm.
Học sinh đã học: Toán 6; Toán 7 Bài 1, Bài 2, Bài 3, Bài 4, Bài 5, Bài 6, Bài 7, Bài 8, Bài 9, Bài 10, Bài 11, Bài 12, Bài 13, Bài 14, Bài 15, Bài 16, Bài 17, Bài 18, Bài 19, Bài 20, Bài 21.
Chưa học (không dùng): Đại lượng tỉ lệ thuận; Đại lượng tỉ lệ nghịch và các bài sau.
\cannho chỉ trỏ tới trạm có thật trong khung trạm (Toán 6 hoặc bài Toán 7 đã học), không chắc thì bỏ.
Trả về đúng một khối mã latex chứa cả tệp (viết đủ mọi trạm, mỗi trạm đủ 8 câu lấy sao, không cắt), sau đó là mục "Ghi chú cho thầy".
```

### k7-b22 · Bài 22. Đại lượng tỉ lệ thuận

```
@Google Drive Đọc kĩ toàn bộ 4 Google Docs này trong Drive của tôi:
1. "Cherry quy tắc soạn bài" https://docs.google.com/document/d/1DMqnXelefe0snDXKNdEUKjuevozrOJCFkyHt1ULixRs/edit — bộ quy tắc, làm đúng theo nó.
2. "Cherry cú pháp hình mẫu" https://docs.google.com/document/d/1y3gzObUybtF_gLTrHYKIlMyDDbLTCT6_kHSIBBQm4gQ/edit — cú pháp các hình, trò chơi.
3. "Cherry khung trạm lớp 7" https://docs.google.com/document/d/16ko6wt2UQrqpOGA2Fuqtf5SNeDV8DLgvx0W64_sJq18/edit — tên và thứ tự trạm.
4. Bài mẫu đã duyệt (k6-b4, đại số) https://docs.google.com/document/d/1lWapoXvjIR93eh6GBnzXqviQ88wtZ4ObiaPCguiUQ54/edit — cách viết mã LaTeX.
Sau đó soạn Bài 22. Đại lượng tỉ lệ thuận (mã k7-b22, phan: dai-so) Toán 7 sách Kết nối tri thức.
Các trạm theo khung: 1) Nhận ra hai đại lượng tỉ lệ thuận; 2) Tính giá trị tương ứng; 3) Giải bài toán tỉ lệ thuận.
Học sinh đã học: Toán 6; Toán 7 Bài 1, Bài 2, Bài 3, Bài 4, Bài 5, Bài 6, Bài 7, Bài 8, Bài 9, Bài 10, Bài 11, Bài 12, Bài 13, Bài 14, Bài 15, Bài 16, Bài 17, Bài 18, Bài 19, Bài 20, Bài 21.
Chưa học (không dùng): Đại lượng tỉ lệ nghịch và các bài sau.
\cannho chỉ trỏ tới trạm có thật trong khung trạm (Toán 6 hoặc bài Toán 7 đã học), không chắc thì bỏ.
Trả về đúng một khối mã latex chứa cả tệp (viết đủ mọi trạm, mỗi trạm đủ 8 câu lấy sao, không cắt), sau đó là mục "Ghi chú cho thầy".
```

### k7-b23 · Bài 23. Đại lượng tỉ lệ nghịch

```
@Google Drive Đọc kĩ toàn bộ 4 Google Docs này trong Drive của tôi:
1. "Cherry quy tắc soạn bài" https://docs.google.com/document/d/1DMqnXelefe0snDXKNdEUKjuevozrOJCFkyHt1ULixRs/edit — bộ quy tắc, làm đúng theo nó.
2. "Cherry cú pháp hình mẫu" https://docs.google.com/document/d/1y3gzObUybtF_gLTrHYKIlMyDDbLTCT6_kHSIBBQm4gQ/edit — cú pháp các hình, trò chơi.
3. "Cherry khung trạm lớp 7" https://docs.google.com/document/d/16ko6wt2UQrqpOGA2Fuqtf5SNeDV8DLgvx0W64_sJq18/edit — tên và thứ tự trạm.
4. Bài mẫu đã duyệt (k6-b4, đại số) https://docs.google.com/document/d/1lWapoXvjIR93eh6GBnzXqviQ88wtZ4ObiaPCguiUQ54/edit — cách viết mã LaTeX.
Sau đó soạn Bài 23. Đại lượng tỉ lệ nghịch (mã k7-b23, phan: dai-so) Toán 7 sách Kết nối tri thức.
Các trạm theo khung: 1) Nhận ra hai đại lượng tỉ lệ nghịch; 2) Tính giá trị tương ứng; 3) Phân biệt tỉ lệ thuận và tỉ lệ nghịch; 4) Giải bài toán tỉ lệ nghịch.
Học sinh đã học: Toán 6; Toán 7 Bài 1, Bài 2, Bài 3, Bài 4, Bài 5, Bài 6, Bài 7, Bài 8, Bài 9, Bài 10, Bài 11, Bài 12, Bài 13, Bài 14, Bài 15, Bài 16, Bài 17, Bài 18, Bài 19, Bài 20, Bài 21, Bài 22.
Chưa học (không dùng): các chương sau.
\cannho chỉ trỏ tới trạm có thật trong khung trạm (Toán 6 hoặc bài Toán 7 đã học), không chắc thì bỏ.
Trả về đúng một khối mã latex chứa cả tệp (viết đủ mọi trạm, mỗi trạm đủ 8 câu lấy sao, không cắt), sau đó là mục "Ghi chú cho thầy".
```

### k7-c6-lt2 · Luyện tập chung 2

```
@Google Drive Đọc kĩ toàn bộ 4 Google Docs này trong Drive của tôi:
1. "Cherry quy tắc soạn bài" https://docs.google.com/document/d/1DMqnXelefe0snDXKNdEUKjuevozrOJCFkyHt1ULixRs/edit — bộ quy tắc, làm đúng theo nó.
2. "Cherry cú pháp hình mẫu" https://docs.google.com/document/d/1y3gzObUybtF_gLTrHYKIlMyDDbLTCT6_kHSIBBQm4gQ/edit — cú pháp các hình, trò chơi.
3. "Cherry khung trạm lớp 7" https://docs.google.com/document/d/16ko6wt2UQrqpOGA2Fuqtf5SNeDV8DLgvx0W64_sJq18/edit — tên và thứ tự trạm.
4. Bài mẫu đã duyệt (k6-c1-lt1, Luyện tập chung) https://docs.google.com/document/d/1l-fQi4fQYCWExlC0pcS1wtCIJngC9DWS48uB-xfNbM4/edit — cách viết mã LaTeX.
Sau đó soạn Luyện tập chung 2 của Chương 6. Tỉ lệ thức và đại lượng tỉ lệ (mã k7-c6-lt2, phan: dai-so) Toán 7 sách Kết nối tri thức.
Bài phối hợp: Bài 20 Tỉ lệ thức; Bài 21 Tính chất của dãy tỉ số bằng nhau; Bài 22 Đại lượng tỉ lệ thuận; Bài 23 Đại lượng tỉ lệ nghịch (trọng tâm các bài ngay trước ô này). Luyện tập chung: không lythuyet, không thẻ, 3 trạm, mỗi trạm một dạng phối hợp; tự đặt tên trạm.
Học sinh đã học: Toán 6; Toán 7 Bài 1, Bài 2, Bài 3, Bài 4, Bài 5, Bài 6, Bài 7, Bài 8, Bài 9, Bài 10, Bài 11, Bài 12, Bài 13, Bài 14, Bài 15, Bài 16, Bài 17, Bài 18, Bài 19, Bài 20, Bài 21, Bài 22, Bài 23.
Chưa học (không dùng): các chương sau.
\cannho chỉ trỏ tới trạm có thật trong khung trạm (Toán 6 hoặc bài Toán 7 đã học), không chắc thì bỏ.
Trả về đúng một khối mã latex chứa cả tệp (viết đủ mọi trạm, mỗi trạm đủ 8 câu lấy sao, không cắt), sau đó là mục "Ghi chú cho thầy".
```

## Chương 7. Biểu thức đại số và đa thức một biến

### k7-b24 · Bài 24. Biểu thức đại số

```
@Google Drive Đọc kĩ toàn bộ 4 Google Docs này trong Drive của tôi:
1. "Cherry quy tắc soạn bài" https://docs.google.com/document/d/1DMqnXelefe0snDXKNdEUKjuevozrOJCFkyHt1ULixRs/edit — bộ quy tắc, làm đúng theo nó.
2. "Cherry cú pháp hình mẫu" https://docs.google.com/document/d/1y3gzObUybtF_gLTrHYKIlMyDDbLTCT6_kHSIBBQm4gQ/edit — cú pháp các hình, trò chơi.
3. "Cherry khung trạm lớp 7" https://docs.google.com/document/d/16ko6wt2UQrqpOGA2Fuqtf5SNeDV8DLgvx0W64_sJq18/edit — tên và thứ tự trạm.
4. Bài mẫu đã duyệt (k6-b4, đại số) https://docs.google.com/document/d/1lWapoXvjIR93eh6GBnzXqviQ88wtZ4ObiaPCguiUQ54/edit — cách viết mã LaTeX.
Sau đó soạn Bài 24. Biểu thức đại số (mã k7-b24, phan: dai-so) Toán 7 sách Kết nối tri thức.
Các trạm theo khung: 1) Nhận ra biểu thức số, biểu thức đại số; 2) Viết biểu thức từ lời; 3) Tính giá trị biểu thức đại số.
Học sinh đã học: Toán 6; Toán 7 Bài 1, Bài 2, Bài 3, Bài 4, Bài 5, Bài 6, Bài 7, Bài 8, Bài 9, Bài 10, Bài 11, Bài 12, Bài 13, Bài 14, Bài 15, Bài 16, Bài 17, Bài 18, Bài 19, Bài 20, Bài 21, Bài 22, Bài 23.
Chưa học (không dùng): Đa thức một biến; Phép cộng và phép trừ đa thức một biến; Phép nhân đa thức một biến và các bài sau.
\cannho chỉ trỏ tới trạm có thật trong khung trạm (Toán 6 hoặc bài Toán 7 đã học), không chắc thì bỏ.
Trả về đúng một khối mã latex chứa cả tệp (viết đủ mọi trạm, mỗi trạm đủ 8 câu lấy sao, không cắt), sau đó là mục "Ghi chú cho thầy".
```

### k7-b25 · Bài 25. Đa thức một biến

```
@Google Drive Đọc kĩ toàn bộ 4 Google Docs này trong Drive của tôi:
1. "Cherry quy tắc soạn bài" https://docs.google.com/document/d/1DMqnXelefe0snDXKNdEUKjuevozrOJCFkyHt1ULixRs/edit — bộ quy tắc, làm đúng theo nó.
2. "Cherry cú pháp hình mẫu" https://docs.google.com/document/d/1y3gzObUybtF_gLTrHYKIlMyDDbLTCT6_kHSIBBQm4gQ/edit — cú pháp các hình, trò chơi.
3. "Cherry khung trạm lớp 7" https://docs.google.com/document/d/16ko6wt2UQrqpOGA2Fuqtf5SNeDV8DLgvx0W64_sJq18/edit — tên và thứ tự trạm.
4. Bài mẫu đã duyệt (k6-b4, đại số) https://docs.google.com/document/d/1lWapoXvjIR93eh6GBnzXqviQ88wtZ4ObiaPCguiUQ54/edit — cách viết mã LaTeX.
Sau đó soạn Bài 25. Đa thức một biến (mã k7-b25, phan: dai-so) Toán 7 sách Kết nối tri thức.
Các trạm theo khung: 1) Nhận ra đơn thức, đa thức một biến; 2) Thu gọn và sắp xếp đa thức; 3) Tìm bậc và các hệ số; 4) Kiểm tra nghiệm của đa thức.
Học sinh đã học: Toán 6; Toán 7 Bài 1, Bài 2, Bài 3, Bài 4, Bài 5, Bài 6, Bài 7, Bài 8, Bài 9, Bài 10, Bài 11, Bài 12, Bài 13, Bài 14, Bài 15, Bài 16, Bài 17, Bài 18, Bài 19, Bài 20, Bài 21, Bài 22, Bài 23, Bài 24.
Chưa học (không dùng): Phép cộng và phép trừ đa thức một biến; Phép nhân đa thức một biến; Phép chia đa thức một biến và các bài sau.
\cannho chỉ trỏ tới trạm có thật trong khung trạm (Toán 6 hoặc bài Toán 7 đã học), không chắc thì bỏ.
Trả về đúng một khối mã latex chứa cả tệp (viết đủ mọi trạm, mỗi trạm đủ 8 câu lấy sao, không cắt), sau đó là mục "Ghi chú cho thầy".
```

### k7-b26 · Bài 26. Phép cộng và phép trừ đa thức một biến

```
@Google Drive Đọc kĩ toàn bộ 4 Google Docs này trong Drive của tôi:
1. "Cherry quy tắc soạn bài" https://docs.google.com/document/d/1DMqnXelefe0snDXKNdEUKjuevozrOJCFkyHt1ULixRs/edit — bộ quy tắc, làm đúng theo nó.
2. "Cherry cú pháp hình mẫu" https://docs.google.com/document/d/1y3gzObUybtF_gLTrHYKIlMyDDbLTCT6_kHSIBBQm4gQ/edit — cú pháp các hình, trò chơi.
3. "Cherry khung trạm lớp 7" https://docs.google.com/document/d/16ko6wt2UQrqpOGA2Fuqtf5SNeDV8DLgvx0W64_sJq18/edit — tên và thứ tự trạm.
4. Bài mẫu đã duyệt (k6-b4, đại số) https://docs.google.com/document/d/1lWapoXvjIR93eh6GBnzXqviQ88wtZ4ObiaPCguiUQ54/edit — cách viết mã LaTeX.
Sau đó soạn Bài 26. Phép cộng và phép trừ đa thức một biến (mã k7-b26, phan: dai-so) Toán 7 sách Kết nối tri thức.
Các trạm theo khung: 1) Cộng hai đa thức; 2) Trừ hai đa thức; 3) Cộng, trừ theo cột dọc.
Học sinh đã học: Toán 6; Toán 7 Bài 1, Bài 2, Bài 3, Bài 4, Bài 5, Bài 6, Bài 7, Bài 8, Bài 9, Bài 10, Bài 11, Bài 12, Bài 13, Bài 14, Bài 15, Bài 16, Bài 17, Bài 18, Bài 19, Bài 20, Bài 21, Bài 22, Bài 23, Bài 24, Bài 25.
Chưa học (không dùng): Phép nhân đa thức một biến; Phép chia đa thức một biến và các bài sau.
\cannho chỉ trỏ tới trạm có thật trong khung trạm (Toán 6 hoặc bài Toán 7 đã học), không chắc thì bỏ.
Trả về đúng một khối mã latex chứa cả tệp (viết đủ mọi trạm, mỗi trạm đủ 8 câu lấy sao, không cắt), sau đó là mục "Ghi chú cho thầy".
```

### k7-c7-lt1 · Luyện tập chung 1

```
@Google Drive Đọc kĩ toàn bộ 4 Google Docs này trong Drive của tôi:
1. "Cherry quy tắc soạn bài" https://docs.google.com/document/d/1DMqnXelefe0snDXKNdEUKjuevozrOJCFkyHt1ULixRs/edit — bộ quy tắc, làm đúng theo nó.
2. "Cherry cú pháp hình mẫu" https://docs.google.com/document/d/1y3gzObUybtF_gLTrHYKIlMyDDbLTCT6_kHSIBBQm4gQ/edit — cú pháp các hình, trò chơi.
3. "Cherry khung trạm lớp 7" https://docs.google.com/document/d/16ko6wt2UQrqpOGA2Fuqtf5SNeDV8DLgvx0W64_sJq18/edit — tên và thứ tự trạm.
4. Bài mẫu đã duyệt (k6-c1-lt1, Luyện tập chung) https://docs.google.com/document/d/1l-fQi4fQYCWExlC0pcS1wtCIJngC9DWS48uB-xfNbM4/edit — cách viết mã LaTeX.
Sau đó soạn Luyện tập chung 1 của Chương 7. Biểu thức đại số và đa thức một biến (mã k7-c7-lt1, phan: dai-so) Toán 7 sách Kết nối tri thức.
Bài phối hợp: Bài 24 Biểu thức đại số; Bài 25 Đa thức một biến; Bài 26 Phép cộng và phép trừ đa thức một biến (trọng tâm các bài ngay trước ô này). Luyện tập chung: không lythuyet, không thẻ, 3 trạm, mỗi trạm một dạng phối hợp; tự đặt tên trạm.
Học sinh đã học: Toán 6; Toán 7 Bài 1, Bài 2, Bài 3, Bài 4, Bài 5, Bài 6, Bài 7, Bài 8, Bài 9, Bài 10, Bài 11, Bài 12, Bài 13, Bài 14, Bài 15, Bài 16, Bài 17, Bài 18, Bài 19, Bài 20, Bài 21, Bài 22, Bài 23, Bài 24, Bài 25, Bài 26.
Chưa học (không dùng): Phép nhân đa thức một biến; Phép chia đa thức một biến và các bài sau.
\cannho chỉ trỏ tới trạm có thật trong khung trạm (Toán 6 hoặc bài Toán 7 đã học), không chắc thì bỏ.
Trả về đúng một khối mã latex chứa cả tệp (viết đủ mọi trạm, mỗi trạm đủ 8 câu lấy sao, không cắt), sau đó là mục "Ghi chú cho thầy".
```

### k7-b27 · Bài 27. Phép nhân đa thức một biến

```
@Google Drive Đọc kĩ toàn bộ 4 Google Docs này trong Drive của tôi:
1. "Cherry quy tắc soạn bài" https://docs.google.com/document/d/1DMqnXelefe0snDXKNdEUKjuevozrOJCFkyHt1ULixRs/edit — bộ quy tắc, làm đúng theo nó.
2. "Cherry cú pháp hình mẫu" https://docs.google.com/document/d/1y3gzObUybtF_gLTrHYKIlMyDDbLTCT6_kHSIBBQm4gQ/edit — cú pháp các hình, trò chơi.
3. "Cherry khung trạm lớp 7" https://docs.google.com/document/d/16ko6wt2UQrqpOGA2Fuqtf5SNeDV8DLgvx0W64_sJq18/edit — tên và thứ tự trạm.
4. Bài mẫu đã duyệt (k6-b4, đại số) https://docs.google.com/document/d/1lWapoXvjIR93eh6GBnzXqviQ88wtZ4ObiaPCguiUQ54/edit — cách viết mã LaTeX.
Sau đó soạn Bài 27. Phép nhân đa thức một biến (mã k7-b27, phan: dai-so) Toán 7 sách Kết nối tri thức.
Các trạm theo khung: 1) Nhân đơn thức với đa thức; 2) Nhân đa thức với đa thức; 3) Rút gọn biểu thức có phép nhân.
Học sinh đã học: Toán 6; Toán 7 Bài 1, Bài 2, Bài 3, Bài 4, Bài 5, Bài 6, Bài 7, Bài 8, Bài 9, Bài 10, Bài 11, Bài 12, Bài 13, Bài 14, Bài 15, Bài 16, Bài 17, Bài 18, Bài 19, Bài 20, Bài 21, Bài 22, Bài 23, Bài 24, Bài 25, Bài 26.
Chưa học (không dùng): Phép chia đa thức một biến và các bài sau.
\cannho chỉ trỏ tới trạm có thật trong khung trạm (Toán 6 hoặc bài Toán 7 đã học), không chắc thì bỏ.
Trả về đúng một khối mã latex chứa cả tệp (viết đủ mọi trạm, mỗi trạm đủ 8 câu lấy sao, không cắt), sau đó là mục "Ghi chú cho thầy".
```

### k7-b28 · Bài 28. Phép chia đa thức một biến

```
@Google Drive Đọc kĩ toàn bộ 4 Google Docs này trong Drive của tôi:
1. "Cherry quy tắc soạn bài" https://docs.google.com/document/d/1DMqnXelefe0snDXKNdEUKjuevozrOJCFkyHt1ULixRs/edit — bộ quy tắc, làm đúng theo nó.
2. "Cherry cú pháp hình mẫu" https://docs.google.com/document/d/1y3gzObUybtF_gLTrHYKIlMyDDbLTCT6_kHSIBBQm4gQ/edit — cú pháp các hình, trò chơi.
3. "Cherry khung trạm lớp 7" https://docs.google.com/document/d/16ko6wt2UQrqpOGA2Fuqtf5SNeDV8DLgvx0W64_sJq18/edit — tên và thứ tự trạm.
4. Bài mẫu đã duyệt (k6-b4, đại số) https://docs.google.com/document/d/1lWapoXvjIR93eh6GBnzXqviQ88wtZ4ObiaPCguiUQ54/edit — cách viết mã LaTeX.
Sau đó soạn Bài 28. Phép chia đa thức một biến (mã k7-b28, phan: dai-so) Toán 7 sách Kết nối tri thức.
Các trạm theo khung: 1) Chia đơn thức cho đơn thức; 2) Chia đa thức cho đơn thức; 3) Chia đa thức cho đa thức theo cột; 4) Tìm thương và dư.
Học sinh đã học: Toán 6; Toán 7 Bài 1, Bài 2, Bài 3, Bài 4, Bài 5, Bài 6, Bài 7, Bài 8, Bài 9, Bài 10, Bài 11, Bài 12, Bài 13, Bài 14, Bài 15, Bài 16, Bài 17, Bài 18, Bài 19, Bài 20, Bài 21, Bài 22, Bài 23, Bài 24, Bài 25, Bài 26, Bài 27.
Chưa học (không dùng): các chương sau.
\cannho chỉ trỏ tới trạm có thật trong khung trạm (Toán 6 hoặc bài Toán 7 đã học), không chắc thì bỏ.
Trả về đúng một khối mã latex chứa cả tệp (viết đủ mọi trạm, mỗi trạm đủ 8 câu lấy sao, không cắt), sau đó là mục "Ghi chú cho thầy".
```

### k7-c7-lt2 · Luyện tập chung 2

```
@Google Drive Đọc kĩ toàn bộ 4 Google Docs này trong Drive của tôi:
1. "Cherry quy tắc soạn bài" https://docs.google.com/document/d/1DMqnXelefe0snDXKNdEUKjuevozrOJCFkyHt1ULixRs/edit — bộ quy tắc, làm đúng theo nó.
2. "Cherry cú pháp hình mẫu" https://docs.google.com/document/d/1y3gzObUybtF_gLTrHYKIlMyDDbLTCT6_kHSIBBQm4gQ/edit — cú pháp các hình, trò chơi.
3. "Cherry khung trạm lớp 7" https://docs.google.com/document/d/16ko6wt2UQrqpOGA2Fuqtf5SNeDV8DLgvx0W64_sJq18/edit — tên và thứ tự trạm.
4. Bài mẫu đã duyệt (k6-c1-lt1, Luyện tập chung) https://docs.google.com/document/d/1l-fQi4fQYCWExlC0pcS1wtCIJngC9DWS48uB-xfNbM4/edit — cách viết mã LaTeX.
Sau đó soạn Luyện tập chung 2 của Chương 7. Biểu thức đại số và đa thức một biến (mã k7-c7-lt2, phan: dai-so) Toán 7 sách Kết nối tri thức.
Bài phối hợp: Bài 24 Biểu thức đại số; Bài 25 Đa thức một biến; Bài 26 Phép cộng và phép trừ đa thức một biến; Bài 27 Phép nhân đa thức một biến; Bài 28 Phép chia đa thức một biến (trọng tâm các bài ngay trước ô này). Luyện tập chung: không lythuyet, không thẻ, 3 trạm, mỗi trạm một dạng phối hợp; tự đặt tên trạm.
Học sinh đã học: Toán 6; Toán 7 Bài 1, Bài 2, Bài 3, Bài 4, Bài 5, Bài 6, Bài 7, Bài 8, Bài 9, Bài 10, Bài 11, Bài 12, Bài 13, Bài 14, Bài 15, Bài 16, Bài 17, Bài 18, Bài 19, Bài 20, Bài 21, Bài 22, Bài 23, Bài 24, Bài 25, Bài 26, Bài 27, Bài 28.
Chưa học (không dùng): các chương sau.
\cannho chỉ trỏ tới trạm có thật trong khung trạm (Toán 6 hoặc bài Toán 7 đã học), không chắc thì bỏ.
Trả về đúng một khối mã latex chứa cả tệp (viết đủ mọi trạm, mỗi trạm đủ 8 câu lấy sao, không cắt), sau đó là mục "Ghi chú cho thầy".
```

## Chương 8. Làm quen với biến cố và xác suất của biến cố

### k7-b29 · Bài 29. Làm quen với biến cố

```
@Google Drive Đọc kĩ toàn bộ 4 Google Docs này trong Drive của tôi:
1. "Cherry quy tắc soạn bài" https://docs.google.com/document/d/1DMqnXelefe0snDXKNdEUKjuevozrOJCFkyHt1ULixRs/edit — bộ quy tắc, làm đúng theo nó.
2. "Cherry cú pháp hình mẫu" https://docs.google.com/document/d/1y3gzObUybtF_gLTrHYKIlMyDDbLTCT6_kHSIBBQm4gQ/edit — cú pháp các hình, trò chơi.
3. "Cherry khung trạm lớp 7" https://docs.google.com/document/d/16ko6wt2UQrqpOGA2Fuqtf5SNeDV8DLgvx0W64_sJq18/edit — tên và thứ tự trạm.
4. Bài mẫu đã duyệt (k6-b4) https://docs.google.com/document/d/1lWapoXvjIR93eh6GBnzXqviQ88wtZ4ObiaPCguiUQ54/edit — cách viết mã LaTeX.
Sau đó soạn Bài 29. Làm quen với biến cố (mã k7-b29, phan: thong-ke) Toán 7 sách Kết nối tri thức.
Các trạm theo khung: 1) Nhận ra biến cố; 2) Phân loại biến cố; 3) So sánh khả năng xảy ra.
Học sinh đã học: Toán 6; Toán 7 Bài 1, Bài 2, Bài 3, Bài 4, Bài 5, Bài 6, Bài 7, Bài 8, Bài 9, Bài 10, Bài 11, Bài 12, Bài 13, Bài 14, Bài 15, Bài 16, Bài 17, Bài 18, Bài 19, Bài 20, Bài 21, Bài 22, Bài 23, Bài 24, Bài 25, Bài 26, Bài 27, Bài 28.
Chưa học (không dùng): Làm quen với xác suất của biến cố và các bài sau.
\cannho chỉ trỏ tới trạm có thật trong khung trạm (Toán 6 hoặc bài Toán 7 đã học), không chắc thì bỏ.
Trả về đúng một khối mã latex chứa cả tệp (viết đủ mọi trạm, mỗi trạm đủ 8 câu lấy sao, không cắt), sau đó là mục "Ghi chú cho thầy".
```

### k7-b30 · Bài 30. Làm quen với xác suất của biến cố

```
@Google Drive Đọc kĩ toàn bộ 4 Google Docs này trong Drive của tôi:
1. "Cherry quy tắc soạn bài" https://docs.google.com/document/d/1DMqnXelefe0snDXKNdEUKjuevozrOJCFkyHt1ULixRs/edit — bộ quy tắc, làm đúng theo nó.
2. "Cherry cú pháp hình mẫu" https://docs.google.com/document/d/1y3gzObUybtF_gLTrHYKIlMyDDbLTCT6_kHSIBBQm4gQ/edit — cú pháp các hình, trò chơi.
3. "Cherry khung trạm lớp 7" https://docs.google.com/document/d/16ko6wt2UQrqpOGA2Fuqtf5SNeDV8DLgvx0W64_sJq18/edit — tên và thứ tự trạm.
4. Bài mẫu đã duyệt (k6-b4) https://docs.google.com/document/d/1lWapoXvjIR93eh6GBnzXqviQ88wtZ4ObiaPCguiUQ54/edit — cách viết mã LaTeX.
Sau đó soạn Bài 30. Làm quen với xác suất của biến cố (mã k7-b30, phan: thong-ke) Toán 7 sách Kết nối tri thức.
Các trạm theo khung: 1) Hiểu xác suất là số từ 0 đến 1; 2) Tính xác suất khi các kết quả đồng khả năng; 3) So sánh xác suất của các biến cố.
Học sinh đã học: Toán 6; Toán 7 Bài 1, Bài 2, Bài 3, Bài 4, Bài 5, Bài 6, Bài 7, Bài 8, Bài 9, Bài 10, Bài 11, Bài 12, Bài 13, Bài 14, Bài 15, Bài 16, Bài 17, Bài 18, Bài 19, Bài 20, Bài 21, Bài 22, Bài 23, Bài 24, Bài 25, Bài 26, Bài 27, Bài 28, Bài 29.
Chưa học (không dùng): các chương sau.
\cannho chỉ trỏ tới trạm có thật trong khung trạm (Toán 6 hoặc bài Toán 7 đã học), không chắc thì bỏ.
Trả về đúng một khối mã latex chứa cả tệp (viết đủ mọi trạm, mỗi trạm đủ 8 câu lấy sao, không cắt), sau đó là mục "Ghi chú cho thầy".
```

### k7-c8-lt1 · Luyện tập chung 1

```
@Google Drive Đọc kĩ toàn bộ 4 Google Docs này trong Drive của tôi:
1. "Cherry quy tắc soạn bài" https://docs.google.com/document/d/1DMqnXelefe0snDXKNdEUKjuevozrOJCFkyHt1ULixRs/edit — bộ quy tắc, làm đúng theo nó.
2. "Cherry cú pháp hình mẫu" https://docs.google.com/document/d/1y3gzObUybtF_gLTrHYKIlMyDDbLTCT6_kHSIBBQm4gQ/edit — cú pháp các hình, trò chơi.
3. "Cherry khung trạm lớp 7" https://docs.google.com/document/d/16ko6wt2UQrqpOGA2Fuqtf5SNeDV8DLgvx0W64_sJq18/edit — tên và thứ tự trạm.
4. Bài mẫu đã duyệt (k6-c1-lt1, Luyện tập chung) https://docs.google.com/document/d/1l-fQi4fQYCWExlC0pcS1wtCIJngC9DWS48uB-xfNbM4/edit — cách viết mã LaTeX.
Sau đó soạn Luyện tập chung 1 của Chương 8. Làm quen với biến cố và xác suất của biến cố (mã k7-c8-lt1, phan: thong-ke) Toán 7 sách Kết nối tri thức.
Bài phối hợp: Bài 29 Làm quen với biến cố; Bài 30 Làm quen với xác suất của biến cố (trọng tâm các bài ngay trước ô này). Luyện tập chung: không lythuyet, không thẻ, 3 trạm, mỗi trạm một dạng phối hợp; tự đặt tên trạm.
Học sinh đã học: Toán 6; Toán 7 Bài 1, Bài 2, Bài 3, Bài 4, Bài 5, Bài 6, Bài 7, Bài 8, Bài 9, Bài 10, Bài 11, Bài 12, Bài 13, Bài 14, Bài 15, Bài 16, Bài 17, Bài 18, Bài 19, Bài 20, Bài 21, Bài 22, Bài 23, Bài 24, Bài 25, Bài 26, Bài 27, Bài 28, Bài 29, Bài 30.
Chưa học (không dùng): các chương sau.
\cannho chỉ trỏ tới trạm có thật trong khung trạm (Toán 6 hoặc bài Toán 7 đã học), không chắc thì bỏ.
Trả về đúng một khối mã latex chứa cả tệp (viết đủ mọi trạm, mỗi trạm đủ 8 câu lấy sao, không cắt), sau đó là mục "Ghi chú cho thầy".
```

## Chương 9. Quan hệ giữa các yếu tố trong một tam giác

### k7-b31 · Bài 31. Quan hệ giữa góc và cạnh đối diện trong một tam giác

```
@Google Drive Đọc kĩ toàn bộ 4 Google Docs này trong Drive của tôi:
1. "Cherry quy tắc soạn bài" https://docs.google.com/document/d/1DMqnXelefe0snDXKNdEUKjuevozrOJCFkyHt1ULixRs/edit — bộ quy tắc, làm đúng theo nó.
2. "Cherry cú pháp hình mẫu" https://docs.google.com/document/d/1y3gzObUybtF_gLTrHYKIlMyDDbLTCT6_kHSIBBQm4gQ/edit — cú pháp các hình, trò chơi.
3. "Cherry khung trạm lớp 7" https://docs.google.com/document/d/16ko6wt2UQrqpOGA2Fuqtf5SNeDV8DLgvx0W64_sJq18/edit — tên và thứ tự trạm.
4. Bài mẫu đã duyệt (k6-b20, hình học) https://docs.google.com/document/d/1kGNNL9DJFloavPThQZTLi3Lsr1E1Qqp55CnLJwmh-LM/edit — cách viết mã LaTeX.
Sau đó soạn Bài 31. Quan hệ giữa góc và cạnh đối diện trong một tam giác (mã k7-b31, phan: hinh-hoc) Toán 7 sách Kết nối tri thức.
Các trạm theo khung: 1) Chỉ ra cạnh đối diện, góc đối diện; 2) So sánh góc từ cạnh; 3) So sánh cạnh từ góc.
Học sinh đã học: Toán 6; Toán 7 Bài 1, Bài 2, Bài 3, Bài 4, Bài 5, Bài 6, Bài 7, Bài 8, Bài 9, Bài 10, Bài 11, Bài 12, Bài 13, Bài 14, Bài 15, Bài 16, Bài 17, Bài 18, Bài 19, Bài 20, Bài 21, Bài 22, Bài 23, Bài 24, Bài 25, Bài 26, Bài 27, Bài 28, Bài 29, Bài 30.
Chưa học (không dùng): Quan hệ giữa đường vuông góc và đường xiên; Quan hệ giữa ba cạnh của một tam giác; Sự đồng quy của ba đường trung tuyến, ba đường phân giác trong một tam giác và các bài sau.
\cannho chỉ trỏ tới trạm có thật trong khung trạm (Toán 6 hoặc bài Toán 7 đã học), không chắc thì bỏ.
Trả về đúng một khối mã latex chứa cả tệp (viết đủ mọi trạm, mỗi trạm đủ 8 câu lấy sao, không cắt), sau đó là mục "Ghi chú cho thầy".
```

### k7-b32 · Bài 32. Quan hệ giữa đường vuông góc và đường xiên

```
@Google Drive Đọc kĩ toàn bộ 4 Google Docs này trong Drive của tôi:
1. "Cherry quy tắc soạn bài" https://docs.google.com/document/d/1DMqnXelefe0snDXKNdEUKjuevozrOJCFkyHt1ULixRs/edit — bộ quy tắc, làm đúng theo nó.
2. "Cherry cú pháp hình mẫu" https://docs.google.com/document/d/1y3gzObUybtF_gLTrHYKIlMyDDbLTCT6_kHSIBBQm4gQ/edit — cú pháp các hình, trò chơi.
3. "Cherry khung trạm lớp 7" https://docs.google.com/document/d/16ko6wt2UQrqpOGA2Fuqtf5SNeDV8DLgvx0W64_sJq18/edit — tên và thứ tự trạm.
4. Bài mẫu đã duyệt (k6-b20, hình học) https://docs.google.com/document/d/1kGNNL9DJFloavPThQZTLi3Lsr1E1Qqp55CnLJwmh-LM/edit — cách viết mã LaTeX.
Sau đó soạn Bài 32. Quan hệ giữa đường vuông góc và đường xiên (mã k7-b32, phan: hinh-hoc) Toán 7 sách Kết nối tri thức.
Các trạm theo khung: 1) Nhận ra đường vuông góc, đường xiên; 2) So sánh đường vuông góc và đường xiên; 3) Tìm khoảng cách từ điểm đến đường thẳng.
Học sinh đã học: Toán 6; Toán 7 Bài 1, Bài 2, Bài 3, Bài 4, Bài 5, Bài 6, Bài 7, Bài 8, Bài 9, Bài 10, Bài 11, Bài 12, Bài 13, Bài 14, Bài 15, Bài 16, Bài 17, Bài 18, Bài 19, Bài 20, Bài 21, Bài 22, Bài 23, Bài 24, Bài 25, Bài 26, Bài 27, Bài 28, Bài 29, Bài 30, Bài 31.
Chưa học (không dùng): Quan hệ giữa ba cạnh của một tam giác; Sự đồng quy của ba đường trung tuyến, ba đường phân giác trong một tam giác; Sự đồng quy của ba đường trung trực, ba đường cao trong một tam giác và các bài sau.
\cannho chỉ trỏ tới trạm có thật trong khung trạm (Toán 6 hoặc bài Toán 7 đã học), không chắc thì bỏ.
Trả về đúng một khối mã latex chứa cả tệp (viết đủ mọi trạm, mỗi trạm đủ 8 câu lấy sao, không cắt), sau đó là mục "Ghi chú cho thầy".
```

### k7-b33 · Bài 33. Quan hệ giữa ba cạnh của một tam giác

```
@Google Drive Đọc kĩ toàn bộ 4 Google Docs này trong Drive của tôi:
1. "Cherry quy tắc soạn bài" https://docs.google.com/document/d/1DMqnXelefe0snDXKNdEUKjuevozrOJCFkyHt1ULixRs/edit — bộ quy tắc, làm đúng theo nó.
2. "Cherry cú pháp hình mẫu" https://docs.google.com/document/d/1y3gzObUybtF_gLTrHYKIlMyDDbLTCT6_kHSIBBQm4gQ/edit — cú pháp các hình, trò chơi.
3. "Cherry khung trạm lớp 7" https://docs.google.com/document/d/16ko6wt2UQrqpOGA2Fuqtf5SNeDV8DLgvx0W64_sJq18/edit — tên và thứ tự trạm.
4. Bài mẫu đã duyệt (k6-b20, hình học) https://docs.google.com/document/d/1kGNNL9DJFloavPThQZTLi3Lsr1E1Qqp55CnLJwmh-LM/edit — cách viết mã LaTeX.
Sau đó soạn Bài 33. Quan hệ giữa ba cạnh của một tam giác (mã k7-b33, phan: hinh-hoc) Toán 7 sách Kết nối tri thức.
Các trạm theo khung: 1) Dùng bất đẳng thức tam giác; 2) Tìm khoảng của cạnh thứ ba; 3) Giải bài toán khoảng cách.
Học sinh đã học: Toán 6; Toán 7 Bài 1, Bài 2, Bài 3, Bài 4, Bài 5, Bài 6, Bài 7, Bài 8, Bài 9, Bài 10, Bài 11, Bài 12, Bài 13, Bài 14, Bài 15, Bài 16, Bài 17, Bài 18, Bài 19, Bài 20, Bài 21, Bài 22, Bài 23, Bài 24, Bài 25, Bài 26, Bài 27, Bài 28, Bài 29, Bài 30, Bài 31, Bài 32.
Chưa học (không dùng): Sự đồng quy của ba đường trung tuyến, ba đường phân giác trong một tam giác; Sự đồng quy của ba đường trung trực, ba đường cao trong một tam giác và các bài sau.
\cannho chỉ trỏ tới trạm có thật trong khung trạm (Toán 6 hoặc bài Toán 7 đã học), không chắc thì bỏ.
Trả về đúng một khối mã latex chứa cả tệp (viết đủ mọi trạm, mỗi trạm đủ 8 câu lấy sao, không cắt), sau đó là mục "Ghi chú cho thầy".
```

### k7-c9-lt1 · Luyện tập chung 1

```
@Google Drive Đọc kĩ toàn bộ 4 Google Docs này trong Drive của tôi:
1. "Cherry quy tắc soạn bài" https://docs.google.com/document/d/1DMqnXelefe0snDXKNdEUKjuevozrOJCFkyHt1ULixRs/edit — bộ quy tắc, làm đúng theo nó.
2. "Cherry cú pháp hình mẫu" https://docs.google.com/document/d/1y3gzObUybtF_gLTrHYKIlMyDDbLTCT6_kHSIBBQm4gQ/edit — cú pháp các hình, trò chơi.
3. "Cherry khung trạm lớp 7" https://docs.google.com/document/d/16ko6wt2UQrqpOGA2Fuqtf5SNeDV8DLgvx0W64_sJq18/edit — tên và thứ tự trạm.
4. Bài mẫu đã duyệt (k6-c1-lt1, Luyện tập chung) https://docs.google.com/document/d/1l-fQi4fQYCWExlC0pcS1wtCIJngC9DWS48uB-xfNbM4/edit — cách viết mã LaTeX.
Sau đó soạn Luyện tập chung 1 của Chương 9. Quan hệ giữa các yếu tố trong một tam giác (mã k7-c9-lt1, phan: hinh-hoc) Toán 7 sách Kết nối tri thức.
Bài phối hợp: Bài 31 Quan hệ giữa góc và cạnh đối diện trong một tam giác; Bài 32 Quan hệ giữa đường vuông góc và đường xiên; Bài 33 Quan hệ giữa ba cạnh của một tam giác (trọng tâm các bài ngay trước ô này). Luyện tập chung: không lythuyet, không thẻ, 3 trạm, mỗi trạm một dạng phối hợp; tự đặt tên trạm.
Học sinh đã học: Toán 6; Toán 7 Bài 1, Bài 2, Bài 3, Bài 4, Bài 5, Bài 6, Bài 7, Bài 8, Bài 9, Bài 10, Bài 11, Bài 12, Bài 13, Bài 14, Bài 15, Bài 16, Bài 17, Bài 18, Bài 19, Bài 20, Bài 21, Bài 22, Bài 23, Bài 24, Bài 25, Bài 26, Bài 27, Bài 28, Bài 29, Bài 30, Bài 31, Bài 32, Bài 33.
Chưa học (không dùng): Sự đồng quy của ba đường trung tuyến, ba đường phân giác trong một tam giác; Sự đồng quy của ba đường trung trực, ba đường cao trong một tam giác và các bài sau.
\cannho chỉ trỏ tới trạm có thật trong khung trạm (Toán 6 hoặc bài Toán 7 đã học), không chắc thì bỏ.
Trả về đúng một khối mã latex chứa cả tệp (viết đủ mọi trạm, mỗi trạm đủ 8 câu lấy sao, không cắt), sau đó là mục "Ghi chú cho thầy".
```

### k7-b34 · Bài 34. Sự đồng quy của ba đường trung tuyến, ba đường phân giác trong một tam giác

```
@Google Drive Đọc kĩ toàn bộ 4 Google Docs này trong Drive của tôi:
1. "Cherry quy tắc soạn bài" https://docs.google.com/document/d/1DMqnXelefe0snDXKNdEUKjuevozrOJCFkyHt1ULixRs/edit — bộ quy tắc, làm đúng theo nó.
2. "Cherry cú pháp hình mẫu" https://docs.google.com/document/d/1y3gzObUybtF_gLTrHYKIlMyDDbLTCT6_kHSIBBQm4gQ/edit — cú pháp các hình, trò chơi.
3. "Cherry khung trạm lớp 7" https://docs.google.com/document/d/16ko6wt2UQrqpOGA2Fuqtf5SNeDV8DLgvx0W64_sJq18/edit — tên và thứ tự trạm.
4. Bài mẫu đã duyệt (k6-b20, hình học) https://docs.google.com/document/d/1kGNNL9DJFloavPThQZTLi3Lsr1E1Qqp55CnLJwmh-LM/edit — cách viết mã LaTeX.
Sau đó soạn Bài 34. Sự đồng quy của ba đường trung tuyến, ba đường phân giác trong một tam giác (mã k7-b34, phan: hinh-hoc) Toán 7 sách Kết nối tri thức.
Các trạm theo khung: 1) Nhận ra đường trung tuyến; 2) Dùng tính chất trọng tâm; 3) Nhận ra đường phân giác của tam giác; 4) Dùng điểm cách đều ba cạnh.
Học sinh đã học: Toán 6; Toán 7 Bài 1, Bài 2, Bài 3, Bài 4, Bài 5, Bài 6, Bài 7, Bài 8, Bài 9, Bài 10, Bài 11, Bài 12, Bài 13, Bài 14, Bài 15, Bài 16, Bài 17, Bài 18, Bài 19, Bài 20, Bài 21, Bài 22, Bài 23, Bài 24, Bài 25, Bài 26, Bài 27, Bài 28, Bài 29, Bài 30, Bài 31, Bài 32, Bài 33.
Chưa học (không dùng): Sự đồng quy của ba đường trung trực, ba đường cao trong một tam giác và các bài sau.
\cannho chỉ trỏ tới trạm có thật trong khung trạm (Toán 6 hoặc bài Toán 7 đã học), không chắc thì bỏ.
Trả về đúng một khối mã latex chứa cả tệp (viết đủ mọi trạm, mỗi trạm đủ 8 câu lấy sao, không cắt), sau đó là mục "Ghi chú cho thầy".
```

### k7-b35 · Bài 35. Sự đồng quy của ba đường trung trực, ba đường cao trong một tam giác

```
@Google Drive Đọc kĩ toàn bộ 4 Google Docs này trong Drive của tôi:
1. "Cherry quy tắc soạn bài" https://docs.google.com/document/d/1DMqnXelefe0snDXKNdEUKjuevozrOJCFkyHt1ULixRs/edit — bộ quy tắc, làm đúng theo nó.
2. "Cherry cú pháp hình mẫu" https://docs.google.com/document/d/1y3gzObUybtF_gLTrHYKIlMyDDbLTCT6_kHSIBBQm4gQ/edit — cú pháp các hình, trò chơi.
3. "Cherry khung trạm lớp 7" https://docs.google.com/document/d/16ko6wt2UQrqpOGA2Fuqtf5SNeDV8DLgvx0W64_sJq18/edit — tên và thứ tự trạm.
4. Bài mẫu đã duyệt (k6-b20, hình học) https://docs.google.com/document/d/1kGNNL9DJFloavPThQZTLi3Lsr1E1Qqp55CnLJwmh-LM/edit — cách viết mã LaTeX.
Sau đó soạn Bài 35. Sự đồng quy của ba đường trung trực, ba đường cao trong một tam giác (mã k7-b35, phan: hinh-hoc) Toán 7 sách Kết nối tri thức.
Các trạm theo khung: 1) Nhận ra đường trung trực của tam giác; 2) Dùng điểm cách đều ba đỉnh; 3) Nhận ra đường cao, trực tâm; 4) Phân biệt bốn đường đặc biệt.
Học sinh đã học: Toán 6; Toán 7 Bài 1, Bài 2, Bài 3, Bài 4, Bài 5, Bài 6, Bài 7, Bài 8, Bài 9, Bài 10, Bài 11, Bài 12, Bài 13, Bài 14, Bài 15, Bài 16, Bài 17, Bài 18, Bài 19, Bài 20, Bài 21, Bài 22, Bài 23, Bài 24, Bài 25, Bài 26, Bài 27, Bài 28, Bài 29, Bài 30, Bài 31, Bài 32, Bài 33, Bài 34.
Chưa học (không dùng): các chương sau.
\cannho chỉ trỏ tới trạm có thật trong khung trạm (Toán 6 hoặc bài Toán 7 đã học), không chắc thì bỏ.
Trả về đúng một khối mã latex chứa cả tệp (viết đủ mọi trạm, mỗi trạm đủ 8 câu lấy sao, không cắt), sau đó là mục "Ghi chú cho thầy".
```

### k7-c9-lt2 · Luyện tập chung 2

```
@Google Drive Đọc kĩ toàn bộ 4 Google Docs này trong Drive của tôi:
1. "Cherry quy tắc soạn bài" https://docs.google.com/document/d/1DMqnXelefe0snDXKNdEUKjuevozrOJCFkyHt1ULixRs/edit — bộ quy tắc, làm đúng theo nó.
2. "Cherry cú pháp hình mẫu" https://docs.google.com/document/d/1y3gzObUybtF_gLTrHYKIlMyDDbLTCT6_kHSIBBQm4gQ/edit — cú pháp các hình, trò chơi.
3. "Cherry khung trạm lớp 7" https://docs.google.com/document/d/16ko6wt2UQrqpOGA2Fuqtf5SNeDV8DLgvx0W64_sJq18/edit — tên và thứ tự trạm.
4. Bài mẫu đã duyệt (k6-c1-lt1, Luyện tập chung) https://docs.google.com/document/d/1l-fQi4fQYCWExlC0pcS1wtCIJngC9DWS48uB-xfNbM4/edit — cách viết mã LaTeX.
Sau đó soạn Luyện tập chung 2 của Chương 9. Quan hệ giữa các yếu tố trong một tam giác (mã k7-c9-lt2, phan: hinh-hoc) Toán 7 sách Kết nối tri thức.
Bài phối hợp: Bài 31 Quan hệ giữa góc và cạnh đối diện trong một tam giác; Bài 32 Quan hệ giữa đường vuông góc và đường xiên; Bài 33 Quan hệ giữa ba cạnh của một tam giác; Bài 34 Sự đồng quy của ba đường trung tuyến, ba đường phân giác trong một tam giác; Bài 35 Sự đồng quy của ba đường trung trực, ba đường cao trong một tam giác (trọng tâm các bài ngay trước ô này). Luyện tập chung: không lythuyet, không thẻ, 3 trạm, mỗi trạm một dạng phối hợp; tự đặt tên trạm.
Học sinh đã học: Toán 6; Toán 7 Bài 1, Bài 2, Bài 3, Bài 4, Bài 5, Bài 6, Bài 7, Bài 8, Bài 9, Bài 10, Bài 11, Bài 12, Bài 13, Bài 14, Bài 15, Bài 16, Bài 17, Bài 18, Bài 19, Bài 20, Bài 21, Bài 22, Bài 23, Bài 24, Bài 25, Bài 26, Bài 27, Bài 28, Bài 29, Bài 30, Bài 31, Bài 32, Bài 33, Bài 34, Bài 35.
Chưa học (không dùng): các chương sau.
\cannho chỉ trỏ tới trạm có thật trong khung trạm (Toán 6 hoặc bài Toán 7 đã học), không chắc thì bỏ.
Trả về đúng một khối mã latex chứa cả tệp (viết đủ mọi trạm, mỗi trạm đủ 8 câu lấy sao, không cắt), sau đó là mục "Ghi chú cho thầy".
```

## Chương 10. Một số hình khối trong thực tiễn

### k7-b36 · Bài 36. Hình hộp chữ nhật và hình lập phương

```
@Google Drive Đọc kĩ toàn bộ 4 Google Docs này trong Drive của tôi:
1. "Cherry quy tắc soạn bài" https://docs.google.com/document/d/1DMqnXelefe0snDXKNdEUKjuevozrOJCFkyHt1ULixRs/edit — bộ quy tắc, làm đúng theo nó.
2. "Cherry cú pháp hình mẫu" https://docs.google.com/document/d/1y3gzObUybtF_gLTrHYKIlMyDDbLTCT6_kHSIBBQm4gQ/edit — cú pháp các hình, trò chơi.
3. "Cherry khung trạm lớp 7" https://docs.google.com/document/d/16ko6wt2UQrqpOGA2Fuqtf5SNeDV8DLgvx0W64_sJq18/edit — tên và thứ tự trạm.
4. Bài mẫu đã duyệt (k6-b20, hình học) https://docs.google.com/document/d/1kGNNL9DJFloavPThQZTLi3Lsr1E1Qqp55CnLJwmh-LM/edit — cách viết mã LaTeX.
Sau đó soạn Bài 36. Hình hộp chữ nhật và hình lập phương (mã k7-b36, phan: hinh-hoc) Toán 7 sách Kết nối tri thức.
Các trạm theo khung: 1) Mô tả hình hộp chữ nhật, hình lập phương; 2) Gấp hình từ hình khai triển; 3) Tính diện tích xung quanh; 4) Tính thể tích.
Học sinh đã học: Toán 6; Toán 7 Bài 1, Bài 2, Bài 3, Bài 4, Bài 5, Bài 6, Bài 7, Bài 8, Bài 9, Bài 10, Bài 11, Bài 12, Bài 13, Bài 14, Bài 15, Bài 16, Bài 17, Bài 18, Bài 19, Bài 20, Bài 21, Bài 22, Bài 23, Bài 24, Bài 25, Bài 26, Bài 27, Bài 28, Bài 29, Bài 30, Bài 31, Bài 32, Bài 33, Bài 34, Bài 35.
Chưa học (không dùng): Hình lăng trụ đứng tam giác và hình lăng trụ đứng tứ giác và các bài sau.
\cannho chỉ trỏ tới trạm có thật trong khung trạm (Toán 6 hoặc bài Toán 7 đã học), không chắc thì bỏ.
Trả về đúng một khối mã latex chứa cả tệp (viết đủ mọi trạm, mỗi trạm đủ 8 câu lấy sao, không cắt), sau đó là mục "Ghi chú cho thầy".
```

### k7-b37 · Bài 37. Hình lăng trụ đứng tam giác và hình lăng trụ đứng tứ giác

```
@Google Drive Đọc kĩ toàn bộ 4 Google Docs này trong Drive của tôi:
1. "Cherry quy tắc soạn bài" https://docs.google.com/document/d/1DMqnXelefe0snDXKNdEUKjuevozrOJCFkyHt1ULixRs/edit — bộ quy tắc, làm đúng theo nó.
2. "Cherry cú pháp hình mẫu" https://docs.google.com/document/d/1y3gzObUybtF_gLTrHYKIlMyDDbLTCT6_kHSIBBQm4gQ/edit — cú pháp các hình, trò chơi.
3. "Cherry khung trạm lớp 7" https://docs.google.com/document/d/16ko6wt2UQrqpOGA2Fuqtf5SNeDV8DLgvx0W64_sJq18/edit — tên và thứ tự trạm.
4. Bài mẫu đã duyệt (k6-b20, hình học) https://docs.google.com/document/d/1kGNNL9DJFloavPThQZTLi3Lsr1E1Qqp55CnLJwmh-LM/edit — cách viết mã LaTeX.
Sau đó soạn Bài 37. Hình lăng trụ đứng tam giác và hình lăng trụ đứng tứ giác (mã k7-b37, phan: hinh-hoc) Toán 7 sách Kết nối tri thức.
Các trạm theo khung: 1) Mô tả hình lăng trụ đứng; 2) Gấp lăng trụ từ hình khai triển; 3) Tính diện tích xung quanh; 4) Tính thể tích.
Học sinh đã học: Toán 6; Toán 7 Bài 1, Bài 2, Bài 3, Bài 4, Bài 5, Bài 6, Bài 7, Bài 8, Bài 9, Bài 10, Bài 11, Bài 12, Bài 13, Bài 14, Bài 15, Bài 16, Bài 17, Bài 18, Bài 19, Bài 20, Bài 21, Bài 22, Bài 23, Bài 24, Bài 25, Bài 26, Bài 27, Bài 28, Bài 29, Bài 30, Bài 31, Bài 32, Bài 33, Bài 34, Bài 35, Bài 36.
Chưa học (không dùng): các chương sau.
\cannho chỉ trỏ tới trạm có thật trong khung trạm (Toán 6 hoặc bài Toán 7 đã học), không chắc thì bỏ.
Trả về đúng một khối mã latex chứa cả tệp (viết đủ mọi trạm, mỗi trạm đủ 8 câu lấy sao, không cắt), sau đó là mục "Ghi chú cho thầy".
```

### k7-c10-lt1 · Luyện tập chung 1

```
@Google Drive Đọc kĩ toàn bộ 4 Google Docs này trong Drive của tôi:
1. "Cherry quy tắc soạn bài" https://docs.google.com/document/d/1DMqnXelefe0snDXKNdEUKjuevozrOJCFkyHt1ULixRs/edit — bộ quy tắc, làm đúng theo nó.
2. "Cherry cú pháp hình mẫu" https://docs.google.com/document/d/1y3gzObUybtF_gLTrHYKIlMyDDbLTCT6_kHSIBBQm4gQ/edit — cú pháp các hình, trò chơi.
3. "Cherry khung trạm lớp 7" https://docs.google.com/document/d/16ko6wt2UQrqpOGA2Fuqtf5SNeDV8DLgvx0W64_sJq18/edit — tên và thứ tự trạm.
4. Bài mẫu đã duyệt (k6-c1-lt1, Luyện tập chung) https://docs.google.com/document/d/1l-fQi4fQYCWExlC0pcS1wtCIJngC9DWS48uB-xfNbM4/edit — cách viết mã LaTeX.
Sau đó soạn Luyện tập chung 1 của Chương 10. Một số hình khối trong thực tiễn (mã k7-c10-lt1, phan: hinh-hoc) Toán 7 sách Kết nối tri thức.
Bài phối hợp: Bài 36 Hình hộp chữ nhật và hình lập phương; Bài 37 Hình lăng trụ đứng tam giác và hình lăng trụ đứng tứ giác (trọng tâm các bài ngay trước ô này). Luyện tập chung: không lythuyet, không thẻ, 3 trạm, mỗi trạm một dạng phối hợp; tự đặt tên trạm.
Học sinh đã học: Toán 6; Toán 7 Bài 1, Bài 2, Bài 3, Bài 4, Bài 5, Bài 6, Bài 7, Bài 8, Bài 9, Bài 10, Bài 11, Bài 12, Bài 13, Bài 14, Bài 15, Bài 16, Bài 17, Bài 18, Bài 19, Bài 20, Bài 21, Bài 22, Bài 23, Bài 24, Bài 25, Bài 26, Bài 27, Bài 28, Bài 29, Bài 30, Bài 31, Bài 32, Bài 33, Bài 34, Bài 35, Bài 36, Bài 37.
Chưa học (không dùng): các chương sau.
\cannho chỉ trỏ tới trạm có thật trong khung trạm (Toán 6 hoặc bài Toán 7 đã học), không chắc thì bỏ.
Trả về đúng một khối mã latex chứa cả tệp (viết đủ mọi trạm, mỗi trạm đủ 8 câu lấy sao, không cắt), sau đó là mục "Ghi chú cho thầy".
```
