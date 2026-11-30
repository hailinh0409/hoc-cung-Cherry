# Tiến độ: hình mẫu nhóm E (hai vòng giao nhau, thẻ số mũ, phân loại thẻ, diện tích chia ô)

- Nhánh: `claude/hinh-mau-e` (tách từ `claude/ban-do-tram`) · PR: chưa mở (chưa đẩy)
- Người đang làm: Claude · Cập nhật lần cuối: 01/12/2026
- Trạng thái: xong, chờ thầy duyệt

## Bắt đầu từ đâu
Bốn hình SVG vẽ trong app, cùng luồng chạm/kéo chỉ để chọn → bấm Kiểm tra mới chấm. Cú pháp và ví dụ: `docs/ban-do-tram/cu-phap.md` (mục tập hợp, "Hình mẫu phân loại thẻ", "Hình mẫu diện tích chia ô"). Chạy `npm test` (file `tests/hinh-mau-e.test.mjs`).

## Mục tiêu
1. `tap-hop thao=giao`: hai vòng cắt nhau, ba vùng + ngoài, tên tập dài (Ư(12), BC(4,6)) cho cả thao tác cũ.
2. Thẻ `tap-hop` có số mũ thật (`2^2`).
3. `phan-loai`: 2–7 ô có nhãn công thức, kéo thẻ biểu thức vào ô.
4. `dien-tich`: hình vuông (a+b)² chia 4 ô, a²−b² xem từng bước, hình chữ nhật chia ô a(b+c), (a+b)(c+d).

## Quyết định đã chốt với thầy
- Chạm/kéo chỉ để chọn, Kiểm tra mới chấm (thẻ sai trả về, thẻ đúng giữ); ít chữ; vùng chạm ≥ 40 px.

## Đã xong (đã commit)
- [x] Công thức SVG kiểu MathJax dùng chung — `hoc-cung-cherry/client/ctsvg.js`
- [x] `tap-hop`: `thao=giao`, `a=`, `b=`, tên dài, thẻ số mũ, chữ ô tên màu trắng — `client/taphop.js`, `lib/latex.js` (tapHopFields, tachDanhSach), `client/chat.js` (vùng chung khi thả)
- [x] `phan-loai` — `client/phanloai.js`, `lib/latex.js` (phanLoaiFields)
- [x] `dien-tich` — `client/dientich.js`, `lib/latex.js` (dienTichFields, donThuc)
- [x] Đăng kí: `KEO_THA` (client/chat.js), `HINH_B.set(...)` (lib/latex.js), build-app/build-artifact/build-xem-thu

## Việc tiếp theo
- Thầy thử trên điện thoại thật (Safari cũ): chữ số mũ (dy) và dấu √ (phông Times).

## File liên quan
- `hoc-cung-cherry/client/ctsvg.js`, `client/taphop.js`, `client/phanloai.js`, `client/dientich.js`, `client/chat.js`
- `hoc-cung-cherry/lib/latex.js`, `tests/hinh-mau-e.test.mjs`, `docs/ban-do-tram/cu-phap.md`

## Cách kiểm tra
`npm test`; `node scripts/build-app.mjs`; `node scripts/kiem-tram.mjs ngan-hang/tram` (0 lỗi); bài thử dùng các hình mới qua `kiem-tram.mjs` và `build-artifact.mjs`: 0 lỗi. Đã xem ảnh chụp ở 390 px.

## Lưu ý cho người tiếp quản
- Mọi file client được nối vào một script (bỏ import/export): tên hàm cấp ngoài phải khác nhau (tiền tố `ct`, `pl`, `dt`).
- `.th-lbl`, `.hs-txt` có `fill` trong CSS, thắng thuộc tính `fill=`: muốn đổi màu dùng `style="fill:…"`.
- Chỗ chạm không kéo (ô phan-loai, ô dien-tich, nút Tiếp) là `.th-tok.live` không có `style="transform:…"`: chat.js chỉ kéo khi có transform.
