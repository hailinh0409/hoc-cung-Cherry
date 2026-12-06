# Tiến độ: lý thuyết bậc thang Toán 6 Bài 2 (đợt 0, Gemini soạn, Claude soát)

Nhánh `gemini/ly-thuyet-k6-b2`. Kế hoạch: [ke-hoach-gemini.md](../ly-thuyet-bac-thang/ke-hoach-gemini.md).

## Đã xong

- [x] Gộp 4 commit cuối của PR #134 chưa vào `main` (PR #134 được gộp trước khi các commit đó được đẩy): bỏ bớt câu tự làm, SGK chỉ trong Sổ tay, chữ liền công thức, công cụ cho Gemini.
- [x] `hoc-cung-cherry/ly-thuyet/k6-b2.js`, 4 trạm, 51 màn, `hocsinh: false`.
  - Gemini soạn: phiếu thiết kế, Trạm 1, nửa đầu Trạm 2, câu tự làm và thẻ úp Trạm 4.
  - Câu trả lời của Gemini bị đứt giữa Trạm 2. Claude soạn bù: nửa sau Trạm 2, cả Trạm 3, phần đầu Trạm 4.
  - Claude sửa: "8 câu lấy sao" thành 4, khối căn cứ viết lại cho Bài 2.
- [x] Bộ máy: kí hiệu số có gạch trên `$‾ab‾$` (Trạm 3), có kiểm thử.
- [x] Lời nhắn Gemini: mỗi lượt một trạm; 4 câu lấy sao; viết lại căn cứ; dòng `dong` ngắn; kí hiệu gạch trên.
- [x] Soát: `kiem-ly-thuyet` không lỗi, không cảnh báo; `npm test` đạt.
- [x] Chạy thử 390×844, máy tự bấm hết 4 trạm, chọn sai trước: không lỗi, không màn nào phải cuộn. Sửa 2 dòng bị nút che hoặc bóp hẹp.

## Còn lại

- [ ] Thầy thử trên điện thoại bằng tài khoản giáo viên, góp ý.
- [ ] Thầy duyệt thì đổi `hocsinh: true`.
- [ ] Đợt 1 (b4, b5, b8, b9) theo lời nhắn mới.
