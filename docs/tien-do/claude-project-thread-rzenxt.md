# Tiến độ: Khu Chuyên Toán hai mục Đề thi / Chuyên đề (phần vỏ)

- Nhánh: `claude/project-thread-rzenxt` · Người làm: Claude · Cập nhật: 12/12/2026
- Trạng thái: xong phần vỏ, thầy đồng ý gộp (12/12). Nội dung (đề, chuyên đề) thêm dần ở PR sau.

## Thầy chốt (12/12/2026)
- Mục Chuyên Toán chỉ có 2 mục: **Đề thi** (đề vào 10 chuyên và đề HSG) và **Chuyên đề** (câu trích từ đề thi thật). Tối giản, làm vỏ trước, nội dung thêm dần.
- Chuyên đề hay trùng câu: khi soạn phải có bước lọc trùng (việc của phần nội dung).
- Mỗi chuyên đề gồm các đề nhỏ 4–5 câu, kí hiệu mã + số theo thứ tự thời gian (NN1, HH1…); đề xong có dấu ✓.

## Đã làm
- `client/chuyen-toan.js` + `.css` (gói trong `public/moi.js`): `ctTrang` hai tab, hàng dạng danh sách như Trang chủ; đề chia nhóm Thi vào 10 chuyên / Học sinh giỏi theo tên (có "HSG" hoặc "học sinh giỏi"). Học sinh bấm hàng là vào thẳng mục lục ý; thầy có bảng Mở / Sửa đề / Cài đặt; nút + Thêm đề / + Thêm chuyên đề.
- `onTap()` (client/app.js) gọi `ctTrang` khi ở khu Chuyên Toán; bỏ nhánh Chuyên Toán cũ (app.html nhẹ hơn ~0,4 KB).
- Danh mục chuyên đề `CT_CD` (BT, PT, NN, SH, BĐT, HH, TH). Đề nhỏ = chủ đề `phan='chuyen-de'`, `chuong='chuyen-toan'`, tên đúng bằng mã + số (`ctMa`). Bấm chuyên đề ra ô tròn các đề nhỏ (deTile như Ôn tập, xong có ✓); thầy có nút + Thêm đề <mã><số tiếp>. Học sinh chỉ thấy chuyên đề đã có đề.
- Máy chủ nhận phan này chỉ ở khu Chuyên Toán; `isDe` tính cả chuyên đề; Thi đấu bỏ qua (lib/rut-de.js).
- Thẻ Phương pháp: đề mã 0 (vd NN0) chỉ có khối `lythuyet`, hiện thành thẻ đóng sẵn trên đầu màn chuyên đề (theoryHTML); thầy có nút Thêm/Sửa phương pháp (editTheory). Máy chủ cho duyệt đề Chuyên Toán chỉ có lythuyet.
- Lưu ý: moi.js eval chung phạm vi với app, tên trùng là đè hàm của app (ctMo đè hàm của ct-gia.js làm hỏng công thức); test chặn trùng tên.
- Test `tests/chuyen-toan-trang.test.mjs`. `npm test` 446/446.

## Việc tiếp
- Nội dung: đưa đề trên Drive của thầy (38 đề vào 10 chuyên 2025–2026), soạn kịch bản ý, cắt câu thành chuyên đề có lọc trùng.
