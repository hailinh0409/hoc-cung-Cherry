# Bài mẫu: k8-b1 Đơn thức

Thầy chốt ngày 01/12/2026: k8-b1 là **bài mẫu**, các bài sau soạn và soát theo bài này.
- File bài: `hoc-cung-cherry/ngan-hang/tram/lop8/k8-b1.tex`.
- Luật chung: [chuan-su-pham.md](chuan-su-pham.md).
- Cú pháp: [cu-phap.md](cu-phap.md).
- Hồ sơ này ghi **cách chuẩn ấy hiện ra trong một bài cụ thể**, kèm những điều thầy sửa khi học thử. Mỗi mục có lí do, để người soạn bài sau hiểu vì sao làm thế, không chỉ chép khuôn.

## 1. Khung bài

| Trạm | Kĩ năng | Nguyên mẫu | Mở trạm bằng | Thẻ |
|---|---|---|---|---|
| 1. Nhận ra đơn thức | phân biệt đơn thức | D | hai thùng quà → $3x$, $5x$ → kéo thả phân loại | Đơn thức + 2 `\luuy` |
| 2. Thu gọn đơn thức | nhân số, gộp lũy thừa | D + B | hộp có thể tích $3x\cdot x\cdot y$ → tự viết gọn | Đơn thức thu gọn, quy tắc thu gọn |
| 3. Hệ số, phần biến, bậc | đọc các thành phần | D | "số đứng trước các biến là?" → gọi tên | Hệ số, phần biến; bậc + 2 `\luuy` |
| 4. Đơn thức đồng dạng | cộng, trừ | B | $3a+5a=8a$ → thay $a$ bằng $x^2y$ | Đồng dạng, quy tắc cộng trừ; **khép vòng** hai thùng quà |

- Mỗi trạm có 5 câu lấy sao: 1–2 câu `\vuasuc`, ít nhất 3 câu có tham số.
- Mỗi trạm dài 8–11 lượt. Trạm 1 dài nhất (11 lượt), thầy cho giữ.

## 2. Mở bài và câu chuyện xuyên suốt

- **Mở bằng một tình huống đếm được, có chữ thay cho số chưa biết.** "Mỗi hộp có $x$ quả", An 3 hộp, Bình 5 hộp. Học sinh tự viết ra $3x$, $5x$ trước khi nghe chữ "đơn thức".
  - *Vì sao:* đơn thức sinh ra từ việc "đếm một thứ chưa biết số lượng". Viết được $3x$ là đã hiểu nửa định nghĩa.
- **Mở bài không chứa thuật ngữ mới.** Cả lời Cherry, câu hỏi, phương án lẫn phản hồi đều không có "đơn thức", "hệ số". Có test kiểm điều này.
- **Khép vòng ở trạm cuối** bằng **đúng hình đó**. "Quay lại hai thùng quà nhé!" → "An và Bình có tất cả bao nhiêu quả?" → $3x+5x=8x$. Thầy chọn câu khép vòng này thay cho câu thể tích $8x^2y$ cũ.
- **Mục tiêu trạm (`\muctieu`) cũng không được dùng thuật ngữ chưa học.** Trạm 2 ghi "Nhân các số…", không ghi "Nhân các hệ số" vì hệ số học ở trạm 3.

## 3. Trong một trạm

- **Khám phá → gọi tên → thẻ.** Ví dụ trạm 3: hỏi "số đứng trước các biến là?" → Cherry: "Số ấy gọi là hệ số" → thẻ.
- **Thẻ đủ ý như SGK.** Định nghĩa đơn thức có đủ "một số, hoặc một biến, hoặc một tích…". Câu đọc hiểu ngay sau thẻ kiểm đúng phần dễ bị bỏ ($5$ và $x$ đứng riêng cũng là đơn thức).
- **Mỗi `\luuy` một ý, kèm ngay một câu thử.** Trạm 1 có số thực bất kì, rồi chia cho số. Trạm 3 có số mũ 1, rồi số $0$ không có bậc.
- **Câu thử là câu chọn 3–4 phương án, không dùng Có/Không.** Mỗi phương án sai là một lỗi hay gặp (xem mục 5).
- **Lời `\sai` có hai vế:** chỉ chỗ nhầm, rồi nhắc ý trong thẻ. Vế nhắc lặp lại nhiều lần trong file không sao, vì học sinh chỉ thấy khi chọn sai.
- **Kéo thả (`\hinhmau{phan-loai}`) để phân loại**, kèm `\nhac` riêng cho thẻ dễ nhầm. Ví dụ: $-2xy^2$ có dấu trừ là dấu của số, không phải phép trừ.
- **`\vidu` tách khỏi thẻ.** Các bước thẳng hàng, sau đó là một câu tự làm chỉ thêm một yếu tố mới.

## 4. Trình bày trên điện thoại

- **Mỗi màn đọc hết không cuộn.** Thẻ dài thì tách. Lời Cherry ngắn nhất có thể, hình nói thay chữ.
- **Hình cho mọi đồ vật có nhắc tới.** Bài nói "hộp", "thùng" thì phải có hình TikZ. Cách làm:
  - Đặt `font=\large` để nhãn khoảng 13 px trên điện thoại.
  - Dịch hình vào kho máy (`ngan-hang/hinh/`). Chỉ đẩy lên khi thầy nói phát hành.
- **Phương án ngắn:** công thức trước, mô tả trong ngoặc sau. Ví dụ "$2(x+y)$ (chu vi)". Không viết thành câu dài.
- **Không đặt dấu ":" sát số hay công thức** (học sinh đọc thành phép chia). Thay bằng "là", phẩy hoặc xuống dòng.
- Màn giới thiệu bài và trạm, màn tổng kết trạm, âm thanh, tải trước đều do app lo. Bài không cần viết gì thêm.

## 5. Câu lấy sao

- **Không hỏi ý chưa luyện trong trạm.** Câu "tính giá trị tại $x$, $y$" bị bỏ khỏi trạm 4, vì tính giá trị học ở k8-b2.
- **Không hai câu cùng khuôn đề trong một trạm.** Câu thứ hai được đổi thành tình huống mảnh vườn.
- **Có ít nhất một câu tình huống** dùng lại ý của trạm (mảnh vườn, hai mảnh đất).
- **Mỗi phương án sai là một lỗi thật.** Danh sách lỗi của bài này:
  - cộng thay vì nhân hệ số;
  - $x\cdot x=x$;
  - $x^m+x^m=x^{2m}$;
  - bình phương số âm ra âm;
  - quên số mũ 1;
  - tính hệ số vào bậc;
  - số $0$ có bậc $0$;
  - bỏ dấu trừ của hệ số.
- **Điều kiện tham số (`%@ dieukien`)** phải chặn mọi trường hợp làm phương án sai trùng đáp án đúng.

## 6. Quy trình một bài

1. Đọc SGK, xác định nguyên mẫu từng trạm. Chọn tình huống mở bài dùng được tới trạm cuối.
2. Soạn `.tex` (chat rồi câu lấy sao). Vẽ đủ hình.
3. Chạy `node scripts/kiem-tram.mjs <file>`, phải ra 0 lỗi, 0 cảnh báo. Chạy `node --test tests/`.
4. Tự soát theo mục 2–5 ở trên và mục 4 của chuẩn sư phạm.
5. Học thử trên khung điện thoại 390×844: không màn nào cuộn, hình đọc được, phản hồi khớp.
6. Bật màn theo bước (`MAN_BUOC` trong `client/tram.js`), đưa lên bản thử. Báo thầy, **thầy tick mới sang bài kế**.
