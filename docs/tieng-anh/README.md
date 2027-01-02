# Môn Tiếng Anh (vỏ khối 6–9, thầy giao 12/12/2026)

Thiết kế đồng bộ với Toán. Đang thử: **chỉ giáo viên vào được**; học sinh vẫn thấy "Sắp ra mắt".

## Cách học sinh đi
1. Chọn môn → Tiếng Anh → **chọn khối dạng danh sách** (6, 7, 8, 9), như màn chọn khối Toán.
2. **Trang chủ Tiếng Anh** của khối: 12 Unit, chia dải Học kì I (Unit 1–6) và Học kì II (Unit 7–12).
   Unit nào cũng mở (học tự do). Unit đang dở có nút **Học tiếp**.
3. Bấm Unit: **trang Unit một trang** (dùng chung trang bài Toán, `client/duong-man.js`): dải tên phần (vd Từ vựng, Ngữ pháp)
   và mỗi **bài micro** là một ô tròn. Bài micro làm **lần lượt**; xong bài có phiếu tổng kết (đúng, thời gian, sao) và nút "Màn tiếp ›".
4. Sao, XP, chuỗi ngày, xếp hạng chăm chỉ: chung luật với Toán. Unit Tiếng Anh **không** vào Thi đấu Toán, không hiện trên bản đồ Toán.

## Thầy chốt 12/12/2026
- Theo bộ Global Success: 12 Unit mỗi khối, chưa có bài Review. Trong app không ghi tên sách.
- **Nhiều bài micro mỗi Unit, nhiều như Duolingo** (thầy chốt). Thầy chốt thêm (12/12 tối): mỗi trạm 4–5 bài như Toán, **cuối mỗi trạm có bài tổng hợp**.
  Khung một Unit (khoảng 26 bài, ~390 câu):

  | Trạm | Bài |
  |---|---|
  | Từ vựng 1 (nửa đầu từ mới) | 4 bài + Tổng hợp |
  | Từ vựng 2 (nửa sau từ mới, cụm từ) | 4 bài + Tổng hợp |
  | Ngữ pháp 1 | 4 bài + Tổng hợp |
  | Ngữ pháp 2 | 4 bài + Tổng hợp |
  | Đọc và Viết | 4 bài + Tổng hợp |
  | Ôn tập Unit (rương cuối Unit) | 1 bài 12–15 câu trộn cả Unit |

  Bài Tổng hợp: `\mannho{Tổng hợp}` cuối trạm, chỉ gồm câu `\muc{3}` (câu mới trộn các bài của trạm), app vẽ ô cúp như màn 🏆 của Toán.
  Ôn tập Unit: trạm `\ruong` cuối Unit (như rương cuối bài Toán), 12–15 câu.
- Nghe và phát âm: để sau. Chỉ giáo viên thấy trước. Sao, quả, XP, xếp hạng: chung luật với Toán.

## Nguồn soạn (thầy chốt 12/12/2026)
Nguồn chính: tài liệu của cô Ngọc trên Google Drive thầy, `H:\My Drive\10. Bích Ngọc\Anh 6`, `Anh 7`, `Anh 9`
(Drive: thư mục "10. Bích Ngọc", id 18vOs5AGQmPdFswt0mlZhPEcoC-g76Bub; Anh 6 id 1GKc-VId-jA1yfZizLHywBifa-qmyB1XS, Anh 7 id 12tmU3zkNAs188OoUI4tSwgkkmKy6hmtx, Anh 9 id 1cGcAEA7s76APuoMOrOEyoZT6ChePDxWK). Chưa có Anh 8.
- Mỗi Unit một phiếu `UNIT n.pdf`: I. Vocabulary and Grammar (bảng 30–50 từ có phiên âm, nghĩa; trắc nghiệm từ; điền từ trong khung; 2 điểm ngữ pháp; tìm lỗi sai), II. Reading (điền từ vào đoạn, đọc hiểu, lớp 9 thêm biển báo/thông báo), III. Writing (sắp xếp từ thành câu, viết lại câu). Kèm `UNIT n_test từ vựng.pdf`, `30 MINUTE TEST_Unit n.pdf` (lớp 7), `TEST FOR UNIT n.pdf` (lớp 9), chuyên đề ngữ pháp riêng.
- Đang có: Anh 6 chỉ Unit 4–5 và Tổng hợp ngữ pháp HKI; Anh 7 Unit 1–11; Anh 9 Unit 1–12 và đề ôn vào 10.
- Ánh xạ vào khung: bảng từ → 2 trạm Từ vựng (chia đôi danh sách từ, mỗi bài khoảng 5–6 từ); 2 điểm ngữ pháp của phiếu → Ngữ pháp 1, 2; Reading + Writing + câu giao tiếp → Đọc và Viết (điền từ vào đoạn ngắn, đọc hiểu, sắp xếp từ thành câu, chọn câu viết lại cùng nghĩa); đề test của Unit → bài Tổng hợp và rương Ôn tập Unit.
- Dùng nguồn để chọn từ, điểm ngữ pháp, dạng câu; câu hỏi viết lại bằng lời của mình, câu ngắn hợp màn điện thoại (2–3 phút một bài 15 câu), không chép nguyên đoạn đọc dài.

## Soạn một Unit
Mỗi Unit là một chủ đề trong `ltt_topics`: `phan='anh'`, `grade=<khối>`, `chuong='a<khối>-u<số Unit>'` (vd `a6-u1`).
Tạo bằng nút **+ Dán bài** ở hàng Unit trên Trang chủ Tiếng Anh (tài khoản giáo viên); bài mới là Nháp.

```latex
\chude{My New School}
\begin{tram}{Từ vựng}        % một phần của Unit, hiện thành dải tên
\tienganh                    % trạm Tiếng Anh: không chèn màn Trộn nhanh, bài micro 12–15 câu, trạm tối đa 120 câu (8 bài)
\mannho{Từ vựng 1}           % một bài micro (2–3 phút)
\begin{ex} ... \end{ex}
...
\mannho{Từ vựng 2}
...
\mannho{Tổng hợp}          % bài tổng hợp cuối trạm: chỉ câu \muc{3}
...
\end{tram}
\begin{tram}{Ngữ pháp}
\tienganh
\mannho{Ngữ pháp 1}
...
\end{tram}
...
\begin{tram}{Ôn tập Unit}
\tienganh
\ruong                       % rương cuối Unit, 12–15 câu, không chia bài
...
\end{tram}
```

Dạng câu (dùng chung với Toán, cú pháp ở `docs/soan-bai.md` và `docs/ban-do-tram/tram-luyen.md`):
- Trắc nghiệm 4 phương án: `ex` (`\choice{..}{\True ..}{..}{..}`).
- Ghép từ và nghĩa: `exmatch` (`\pair{word}{nghĩa}`, 3–4 cặp).
- Sắp xếp thành câu hoàn chỉnh: `exdien`, mỗi từ một `\dien{…}` theo đúng thứ tự, có thể thêm `\thenhieu{từ nhiễu}`. App xáo thẻ, em chạm thẻ để xếp. Câu có cách xếp khác cũng đúng (vd “Lan and Mai” / “Mai and Lan”) thì thêm `\cachkhac{Mai and Lan walk to school}` (viết cả câu, dùng đúng các thẻ); chỉ ghi cách bắt đầu bằng thẻ viết hoa.
- Điền từ còn thiếu: `exdien` với một `\dien{…}` trong câu + `\thenhieu{…}`.
- Đúng/sai: `extf`; phân loại (vd danh từ đếm được/không đếm được): `expl`.
  App KHÔNG xáo ý câu Đ/S: soạn tự đảo thứ tự ý và đổi số ý đúng (1–3/4), không theo một mẫu cố định (Unit 1–5 Anh 9 từng bị ĐSĐS ở mọi câu, sửa 13/12). `tests/anh-dung-sai.test.mjs` báo lỗi nếu một mẫu chiếm quá 35% số câu Đ/S của Unit.
- Ngoài `$…$` không dùng lệnh LaTeX (không `\textbf`); chỗ trống viết `___`.

Mẫu chạy thử (chưa phải nội dung đã duyệt): [mau-unit.tex](mau-unit.tex). Trong app không nhắc tên sách.

## Đề ôn tập Tiếng Anh (13/12/2026)
Mục **Đề ôn tập** trong Luyện tập Tiếng Anh. Mỗi đề một chủ đề `phan='anh'`, `grade=<khối>`, `chuong='a<khối>-de<số>'` (vd `a9-de1`), viết như đề ôn tập Toán:
```latex
%%% slug: a9-de1
%%% grade: 9
%%% phan: anh
%%% chuong: a9-de1
\chude{Đề ôn tập 1}
\man{1}{Đề}
\begin{ex} ... \end{ex}
```
Thiếu dòng `phan`/`chuong` thì script nạp lưu thành đề Toán. Giáo viên cũng dán được trong app (Luyện tập › Đề ôn tập › + Dán đề mới). Đề mới là Nháp; học sinh chỉ thấy đề đã duyệt.

## Thi đấu, Xếp hạng ở môn Tiếng Anh (13/12/2026)
Thi đấu Tiếng Anh tách khỏi Toán, đang hiện "sắp có". Xếp hạng: Chăm chỉ chung với Toán; Thi đấu, Thử thách là bảng riêng của Tiếng Anh (đang trống).

## Mã
- `hoc-cung-cherry/client/anh.js`, `anh.css` (gói vào `public/moi.js`): danh sách 12 Unit mỗi khối (`ANH_U`), chọn khối, Trang chủ Unit, dán Unit.
- `client/app.js`: `anh()` mở vỏ cho giáo viên; `subjects()` đặt lại `MON_ANH`; `mapItems` bỏ chủ đề `anh` khỏi bản đồ Toán; `PHAN.anh`.
- `client/trang-chu.js`: `trangChu()` khi `window.MON_ANH` thì vẽ Trang chủ Tiếng Anh (nút Trang chủ ở thanh dưới, nút quay lại trong trang Unit).
- `lib/latex.js`: lệnh `\tienganh`; `chiaMan` không chèn Trộn nhanh cho trạm này.
- Máy chủ: `app/api/admin/topic/route.js` nhận `phan='anh'` với mã `a<khối>-u<số>`; `lib/rut-de.js` bỏ chủ đề `anh` khỏi Thi đấu.
