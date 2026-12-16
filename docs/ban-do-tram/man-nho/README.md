# Màn nhỏ và dạng câu cho từng trạm (đề xuất, chờ thầy duyệt)

Thầy giao 11/12/2026: trước khi soạn hàng loạt, đề xuất cho mỗi trạm trong khung (`../khung-tram/kN.md`) các **màn nhỏ** (mỗi màn = một dạng toán, một bước kĩ năng) và **dạng câu** dùng trong màn. Khung trạm giữ nguyên; file này chỉ thêm tầng màn nhỏ.

Đợt 1 (chương mẫu để thầy duyệt cách làm): Toán 6 Chương I, Toán 7 Chương I, Toán 8 Chương I, Toán 9 Chương I (Bài 1, 3; Bài 2 đã làm ở `ngan-hang/tram-luyen/lop9/k9-b2.tex`).

## Luật soạn (gom từ các luật thầy đã chốt, không thêm tiêu chí mới)

- Trạm chỉ gồm câu hỏi, không lý thuyết (09/12). Chuẩn gốc: `../chuan-su-pham.md`; cú pháp: `../tram-luyen.md`.
- Mỗi câu một bước, **không quá 10 giây**; số nhỏ, đẹp, nhẩm được; lệnh một dòng; 2–3 phương án; xếp tối đa 3 thẻ, nối tối đa 3 cặp (11/12).
- Mỗi trạm: **2–4 màn kĩ năng × 7–8 câu** (`\mannho`), dễ → khó; app tự thêm ⚡ Trộn nhanh; màn 🏆 (3–8 câu `\muc{3}`) chỉ khi có "giải trọn" nhẩm được (11/12).
- Câu nhiều bước, lập phương trình từ bài toán thực tế, tìm tham số khó: chuyển sang 🏆 / rương / Thi đấu (10/12).
- Câu `\muc{3}` chỉ dùng kĩ năng trạm này và trạm trước (10/12).
- Ưu tiên câu có tham số (đáp án đổi theo số); trạm cần có câu có hình (10/12).
- Tương tác đa dạng: không quá 2 câu chọn phương án liền nhau; mỗi màn có ít nhất 1 câu kéo thả (01/12, 10/12).
- Không nhắc SGK; học sinh yếu cũng làm được.
- **Thuật ngữ chuẩn GDPT 2018, không nói tắt** (thầy chốt 11/12). Đề phải rõ nghĩa khi đọc một mình. Ví dụ: viết "Biết căn bậc hai số học của $9$ là $3$. Tìm căn bậc hai còn lại của $9$.", không viết "Tìm căn bậc hai còn lại của $9$ khi đã biết căn $3$". Không dùng "căn" trống: ghi rõ *căn bậc hai*, *căn bậc hai số học*, *căn bậc ba*, *căn thức (bậc hai)*, *dấu căn*, *biểu thức dưới dấu căn*. Dùng *xác định* (không dùng "có nghĩa"); *khai căn bậc hai*; *đưa thừa số ra ngoài / vào trong dấu căn*; *trục căn thức ở mẫu*; *căn thức đồng dạng*; *thỏa mãn*; *phân tích thành nhân tử*. Không viết tắt (pt, bpt, hpt, đk, VT, VP) và không dùng từ lóng (căn gọn, tách căn, gộp căn, bỏ căn, căn âm/căn dương, trục mẫu, mẫu hết căn). Tên màn, tên nhóm, nhãn ô cũng theo luật này.
- **Chứng minh tứ giác nội tiếp** (thầy chốt 13/12, theo GDPT 2018): chỉ chứng minh bằng cách chỉ ra bốn đỉnh cách đều một điểm $O$ (vd hai tam giác vuông chung cạnh huyền → trung điểm cạnh huyền cách đều bốn đỉnh; hình chữ nhật, hình vuông → giao điểm hai đường chéo). KHÔNG dùng để chứng minh nội tiếp: tổng hai góc đối bằng $180^\circ$, góc ngoài bằng góc trong đối, hai đỉnh kề cùng nhìn một cạnh dưới các góc bằng nhau (kể cả "hai góc vuông cùng nhìn một cạnh"). Tính chất thuận (tứ giác ĐÃ nội tiếp thì tổng hai góc đối bằng $180^\circ$) vẫn dùng để tính góc. Áp dụng cho trạm, rương, Kho Thi đấu, đề ôn tập.
- Câu cần hình minh họa (màn 🖼 và mọi câu hình học, đồ thị, biểu đồ, hình khối) vẽ bằng TikZ + tkz-euclide (thầy nhắc 11/12); hình không dùng tham số.

## Khuôn một màn 7 câu (đề xuất)

| Câu | Việc | Dạng hay dùng |
|---|---|---|
| 1–2 | Nhận ra / làm mẫu dễ nhất | TN 2 phương án, Đ/S |
| 3–5 | Làm đúng bước kĩ năng, số đổi | Điền số, Thẻ, Nối |
| 6 | Bẫy hay gặp | Dòng sai, Nhóm |
| 7 | Cùng bước, số khó hơn một chút | Điền số, Nhiều ô |

Ít nhất 4/7 câu có tham số (🔢).

## Kí hiệu dạng câu

| Kí hiệu | Môi trường | Dùng cho |
|---|---|---|
| TN | `ex` | chọn 2–3 phương án |
| Đ/S | `extf` | đúng/sai, tối đa 2 ý (câu 4 ý che phương án trên điện thoại) |
| Số | `exfb` | điền một đáp số |
| Ô | `exfbs` | điền 2–4 ô số |
| Nối | `exmatch` | nối 3 cặp |
| Xếp | `exsx` | xếp 3 bước/3 số |
| Nhóm | `expl` | kéo thẻ vào 2 nhóm |
| Thẻ | `exdien` | kéo thẻ vào chỗ trống |
| Lỗi | `exloi` | chạm dòng sai |
| LCK | `exld` | luôn / có khi / không bao giờ đúng |
| Ước | `exuoc` | thanh trượt ước lượng |

🔢 = màn có nhiều câu tham số; 🖼 = màn có câu có hình; 📝 = màn bổ sung sát đề HK1 / vào 10.

## Sát đề thi (thầy góp ý 11/12)

- Đối chiếu đề HK1 Toán 9 (TN, Đ/S 4 ý, trả lời ngắn, tự luận) và đề vào 10 Hà Nội 2026. Đề 80% tự luận, nên **chỉ lấy bước kĩ năng** hay gặp, chuyển thành câu ngắn một bước. Không luyện trình bày tự luận: đã có mục Luyện tập riêng.
- Thêm trạm k9-b9 T4 "Rút gọn biểu thức chứa căn có biến" (dạng cho A, B có trong hầu hết đề).
- Dạng tìm x nguyên để P nguyên, bất phương trình chứa căn, bài tối ưu: để Thi đấu / rương.
- 11/12 đọc thêm 6 đề HK1 Toán 9 2025–2026 trong kho Drive của thầy (`H:\My Drive\5. Tài liệu\THCS\Lớp 9\de-hk1-toan-9`, ~100 đề): Ngô Sĩ Liên, Trưng Vương (HN), Sở Bắc Ninh, Sở Hưng Yên, NTMK (Đà Nẵng), Chu Văn An (HCM). Đề mới có Đ/S 4 ý và trả lời ngắn (Hưng Yên): hợp với rương / Ôn chủ đề.
- 11/12 đọc thêm 4 đề thi thử vào 10 thầy soạn (Drive: ĐỀ THI THỬ VÀO 10-1, 10-2, 10-3.4; dạng Hà Nội: 8 TN + tự luận) để bổ sung phần HK2 (hàm $y=ax^2$, Viète, thống kê, xác suất, hình khối thực tế). thcs.toanmath.com đề vào 10 năm 2026 phần lớn là ảnh/PDF, chưa đọc được văn bản.

## Cách đọc file khối

```
#### T1. Tên trạm (giữ nguyên khung)
- Tên màn | dạng câu | cờ | câu mẫu
- 🏆 Tên màn giải trọn | dạng | cờ | câu mẫu
```

Trang xem trên điện thoại: sinh từ các file này bằng `python3 docs/ban-do-tram/man-nho/tao-trang.py > /tmp/man-nho.html`.
