# Tiến độ: Làm dày kho Thi đấu: sửa câu tham số yếu

- Nhánh: `claude/project-thread-efq8p7` · PR: (điền sau khi mở)
- Người đang làm: Claude · Cập nhật lần cuối: 11/12/2026
- Trạng thái: đang làm

## Bắt đầu từ đâu
Chạy `cd hoc-cung-cherry && node scripts/tham-so-yeu.mjs ../docs/thi-dau/k*.tex` để xem câu còn yếu (file:dòng). Sửa từng câu trong `docs/thi-dau/*.tex`.

## Mục tiêu
Sau PR #198 (đã gộp 11/12), câu có tham số yếu (đáp án không đổi theo số hoặc ≤ 6 đề) chỉ tính XP khi gặp lại, nên kho câu tính điểm mỏng đi. Việc này sửa các câu đó cho đạt: đáp án đổi theo số, nhiều tham số hơn.

## Quyết định đã chốt với thầy
- 11/12: thầy chọn "cách 1": sửa câu yếu để làm dày kho; thầy không soạn tay, chỉ duyệt; giữ đúng toán và chuẩn sư phạm.
- 11/12: "Cho nhiều tham số để mỗi câu sinh được nhiều câu hơn".
- Mở PR, báo số câu đã sửa / còn lại; **chưa gộp khi thầy chưa duyệt**.
- PR #198 thầy giữ (không gỡ).

## Đã xong
- [x] Cú pháp `\Neu{biểu thức}` trong phương án / ý Đúng-Sai: đúng khi biểu thức đúng theo bộ số (`lib/latex.js` opt, `lib/params.js` fillQ `dung`). Trắc nghiệm: bộ số nào cho khác 1 phương án đúng thì báo lỗi lúc dựng (thêm `dieukien`). Trong `\Neu` viết `\%` cho phép chia lấy dư. Hàm mới `nguyento(n)`.
- [x] `scripts/tham-so-yeu.mjs`: liệt kê câu yếu, kiểm tra 300 bộ số.

## Đang làm dở
- Sửa câu yếu: lúc bắt đầu có 110/338 câu yếu trong 30 file `docs/thi-dau/k*.tex`.

## Lưu ý cho người tiếp quản
- Các file Kho Thi đấu này trên app đang ở trạng thái nháp (draft). Sau khi thầy duyệt, cần nạp lại lên app (skill nap-bai-cho-cherry).
