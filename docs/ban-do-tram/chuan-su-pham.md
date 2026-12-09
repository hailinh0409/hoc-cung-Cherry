# Chuẩn sư phạm phần chat của trạm

Thầy chốt ngày 01/12/2026. Chuẩn này dựa trên bản Gemini, đã sửa để hợp với định dạng trạm; phản biện ở `docs/tien-do/phan-bien-chuan-gemini.md`. Áp dụng cho **phần chat** (trước câu lấy sao). Cú pháp xem [cu-phap.md](cu-phap.md). **Bài mẫu để soạn theo: [bai-mau-k8-b1.md](bai-mau-k8-b1.md)** (k8-b1 Đơn thức).

**Giữ định dạng trạm.** Mỗi trạm luyện một kĩ năng, đúng cho học sinh yếu. Chia việc như sau:
- Chat để **hiểu**.
- 4–6 câu lấy sao để **luyện**.

## 1. Năm luật

1. **Không đánh đố.** Mọi câu hỏi, Thử ngay, chạm hình đứng **trước** thẻ kiến thức chỉ được dùng kiến thức học sinh đã có: bài trước, trạm trước, tính nhẩm, đếm, quan sát. Lệnh, lời nhắc, phương án đều không được dùng thuật ngữ mới. Tên thuật ngữ để trong lời khen hoặc trong thẻ.
2. **Ba lối vào kiến thức mới.** Mỗi trạm chọn một lối:
   - (a) **Giàn giáo từ kiến thức cũ**: học sinh tính hoặc làm bằng công cụ đã biết, tự thấy quy luật.
   - (b) **Quan sát chủ động**: học sinh chạm, kéo trên hình (`\lamhinh`) để thấy hiện tượng trước khi gọi tên. Hình hiện sẵn kết quả để xem thì không tính là bước này.
   - (c) **Thẻ sớm kèm ví dụ và phản ví dụ**: chỉ dành cho định nghĩa, kí hiệu, quy ước, tức những thứ không tự suy ra được. Không bắt học sinh đoán tên gọi hay quy ước.
3. **Thẻ đủ ý, rồi kiểm tra đọc hiểu.**
   - Thẻ (`\dinhnghia`, `\quytac`, `\tinhchat`) phát biểu **đủ điều kiện, đủ đối tượng như SGK**, càng gọn càng tốt nhưng không cắt ý. Bẫy và ngoại lệ tách sang `\luuy`.
   - Thẻ phải tự đọc được ở trang Tóm tắt.
   - Sau **thẻ chính** của trạm có **ít nhất 1 câu đọc hiểu** mức nhận biết. Ba kiểu: nhận đúng dạng ("trong $(x+3)^2$, $b$ là?"), nhận đủ điều kiện (hình gài bẫy thiếu điều kiện), ví dụ và phản ví dụ.
   - Lời `\sai` có hai vế: chỉ đúng chỗ nhầm, rồi nhắc lại ý trong thẻ.
4. **Có điểm tựa.**
   - Không nhảy thẳng từ thẻ sang bài khó.
   - Thứ tự là: ví dụ mẫu (`\vidu`, các bước thẳng hàng) → học sinh tự làm 1 câu tương tự, chỉ thêm một yếu tố mới.
   - Phần luyện nhiều để cho câu lấy sao.
5. **Khép vòng.**
   - Tình huống mở bài ở trạm 1 phải được giải lại, ở cuối trạm có đủ kiến thức (thường là trạm cuối): Cherry nhắc lại câu hỏi lúc đầu và trả lời.
   - Câu **tranh luận** ("Bạn Minh làm thế này, sai ở đâu?") **chỉ dùng khi có lỗi kinh điển rõ**, không gượng ép.

## 2. Năm nguyên mẫu

Trước khi viết, xác định nguyên mẫu của **từng trạm**. Một bài có thể lai: trạm 1 là D, trạm 2 là B.

| Nguyên mẫu | Dấu hiệu | Lối vào | Câu đọc hiểu nên là |
|---|---|---|---|
| **A. Thực tiễn, mô hình hóa** | Kiến thức sinh ra từ đo đạc, tính toán đời sống | (a): tính 1–2 trường hợp số cụ thể rồi mới tổng quát | Ý nghĩa thực tế của từng số, từng đại lượng |
| **B. Quy tắc biến đổi** | Công thức, phép biến đổi; không cần chuyện đời sống | (a): làm bằng cách cũ (nhân phá ngoặc, cộng từng số), thấy phần triệt tiêu hoặc quy luật. Mở bằng "phép tính cồng kềnh, làm sao nhanh?". **Không bịa chuyện đời sống gượng.** | Khớp khuôn: thành phần nào là $a$, là $b$; biểu thức nào đúng dạng |
| **C. Hình học** | Định lí, tính chất, cấu hình hình | (b): chạm, đo, vẽ thêm trên hình rồi mới phát biểu | Đọc hình, lọc bẫy thiếu điều kiện. Thẻ định lí có GT ⇒ KL gắn kí hiệu trên hình |
| **D. Khái niệm, phân loại** | Định nghĩa mới, kí hiệu mới, thuộc/không thuộc | (c): 2–3 ví dụ cụ thể có điểm chung → thẻ sớm → `\luuy` trường hợp biên ($0$, $1$, tập rỗng…) | Ví dụ và phản ví dụ: chọn đối tượng thỏa hoặc không thỏa |
| **E. Dữ liệu, thống kê, xác suất** | Bảng, biểu đồ, đếm khả năng; trực giác hay đánh lừa | (a) hoặc (b): biểu đồ hoặc bảng hiện dần, đếm bằng phép tính cơ bản | Đọc đúng bảng, biểu đồ; xác định đúng tổng số trước khi tính |

## 3. Khuôn một trạm

```
\anh / tình huống          (chỉ trạm 1, khi có; dùng từ ngữ đời thường)
\cherry{câu hỏi mở}        (không chứa thuật ngữ mới)
KHÁM PHÁ                   (thu / lamhinh theo lối a, b; lối c thì bỏ qua)
\cherry{gọi tên ý vừa thấy}
THẺ CHÍNH                  (\dinhnghia | \quytac | \tinhchat, đủ ý)
\luuy                      (khi có bẫy, trường hợp biên)
ĐỌC HIỂU                   (thu mức nhận biết)
\vidu                      (khi kĩ năng có nhiều bước)
TỰ LÀM                     (thu tương tự, thêm một yếu tố mới)
[TRANH LUẬN]               (chỉ khi có lỗi kinh điển)
[KHÉP VÒNG]                (trạm giải được tình huống mở bài)
câu lấy sao …
```

**Độ dài:** khoảng 5–9 lượt chat mỗi trạm. Lời Cherry ngắn, không cắt bước suy luận. Một trạm cần gánh cả định nghĩa lẫn quy tắc thì được dài hơn, khoảng 10 lượt. **Không tách trạm** chỉ để rút ngắn (thầy chốt 01/12/2026).

**Mỗi màn đọc hết trên một màn điện thoại, không phải cuộn** (thầy chốt 01/12/2026 sau khi học thử k8-b1). Ít chữ quan trọng hơn ít lần chạm.
- Mỗi thẻ chỉ một ý.
- Ví dụ tách khỏi thẻ.
- `\luuy` nhiều ý thì tách ra, mỗi ý kèm một câu thử minh họa. Ý phụ chuyển sang `\tomtat`.

**Mỗi màn có một câu `\cherry` riêng, ngắn; không quá 2 câu chọn phương án liền nhau** (thầy chốt 01/12/2026, cách làm ở [bai-mau-k8-b1.md](bai-mau-k8-b1.md) mục 3): xen kéo thả, chạm hình… bằng các hình mẫu app đã có.

**Trạm không có thẻ trong SGK** (ví dụ trạm giải bài toán thực tế): tự lập thẻ ghi cách làm, phát biểu đủ ý (thầy chốt 01/12/2026).

## 4. Tự kiểm trước khi giao

1. Học sinh yếu học một mình buổi tối có câu nào **phải bấm bừa vì chưa được dạy** không? Phải là **không**.
2. Mỗi trạm có bước khám phá **trước** thẻ chính chưa (trừ lối c)?
3. Sau thẻ chính có câu đọc hiểu chưa?
4. Có thuật ngữ, kí hiệu nào dùng trước chỗ nó được dạy không, kể cả trong lệnh `\lamhinh`, phương án, lời nhắc?
5. Tình huống mở bài đã được giải lại chưa?
6. `node scripts/kiem-tram.mjs <file>` có ra 0 lỗi không? Không có dấu ":" đứng sát số hoặc công thức.
7. Màn nào cũng có lời Cherry riêng chưa? Có trạm nào quá 2 câu chọn phương án liền nhau không? (`kiem-tram.mjs` cảnh báo cả hai.)
8. Câu lấy sao giữ nguyên, trừ khi chúng hỏi thứ chat chưa dạy.

## 5. Bổ sung (thầy nhắc 09/12/2026)

1. **Luôn giữ chuẩn sư phạm; học sinh yếu cũng phải hiểu được bài.** Câu tự kiểm số 1 ở mục 4 là tiêu chí đầu tiên cho mọi màn.
2. **Tình huống thực tế có hình minh họa vector của chính vật đó.** Ví dụ: bài mái nhà thì vẽ ngôi nhà, không chỉ vẽ tam giác trơn. Áp cho mọi bài có tình huống mở đầu.
3. Áp chuẩn này cho cả **màn học trên bản đồ lưới ô** (`docs/ban-do-tram/thu-hai-nhip/`), không chỉ trạm `.tex`. Ở đó:
   - Bước "Khám phá" chỉ hỏi điều quan sát, đo, đếm được. Tên gọi đặt trong lời khen.
   - Luật "không quá 2 câu chọn liền nhau" áp như trạm chat: xen kéo thả (`khay` phân loại hoặc ghép cặp, `sx` sắp xếp), điền số, chạm hình.
   - Thư viện hình minh họa nằm ở `thu-hai-nhip/cong-cu/khoi/minh.js`.
