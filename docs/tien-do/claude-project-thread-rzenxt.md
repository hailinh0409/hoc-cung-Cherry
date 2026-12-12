# Tiến độ: Khu Chuyên Toán hai mục Đề thi / Chuyên đề (phần vỏ)

- Nhánh: `claude/project-thread-rzenxt` · Người làm: Claude · Cập nhật: 12/12/2026
- Trạng thái: xong phần vỏ, chờ thầy duyệt. Nội dung (đề, chuyên đề) thêm dần ở PR sau.

## Thầy chốt (12/12/2026)
- Mục Chuyên Toán chỉ có 2 mục: **Đề thi** (đề vào 10 chuyên và đề HSG) và **Chuyên đề** (câu trích từ đề thi thật). Tối giản, làm vỏ trước, nội dung thêm dần.
- Chuyên đề hay trùng câu: khi soạn phải có bước lọc trùng (việc của phần nội dung).

## Đã làm
- `client/chuyen-toan.js` + `.css` (gói trong `public/moi.js`): `ctTrang` hai tab, hàng dạng danh sách như Trang chủ; đề chia nhóm Thi vào 10 chuyên / Học sinh giỏi theo tên (có "HSG" hoặc "học sinh giỏi"). Học sinh bấm hàng là vào thẳng mục lục ý; thầy có bảng Mở / Sửa đề / Cài đặt; nút + Thêm đề / + Thêm chuyên đề.
- `onTap()` (client/app.js) gọi `ctTrang` khi ở khu Chuyên Toán; bỏ nhánh Chuyên Toán cũ (app.html nhẹ hơn ~0,4 KB).
- Chuyên đề = chủ đề `phan='chuyen-de'`, `chuong='chuyen-toan'`. Máy chủ nhận phan này chỉ ở khu Chuyên Toán; `isDe` tính cả chuyên đề; Thi đấu bỏ qua (lib/rut-de.js).
- Test `tests/chuyen-toan-trang.test.mjs`. `npm test` 446/446.

## Việc tiếp
- Nội dung: đưa đề trên Drive của thầy (38 đề vào 10 chuyên 2025–2026), soạn kịch bản ý, cắt câu thành chuyên đề có lọc trùng.
