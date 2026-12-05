# Tiến độ: Sân khấu của em (trang cá nhân thể hiện cá tính)

- Nhánh: `claude/san-khau` · PR: (đang mở)
- Người đang làm: Claude · Cập nhật lần cuối: 05/12/2026
- Trạng thái: đang làm

## Bắt đầu từ đâu
Đầu trang cá nhân (`profile_()` trong `hoc-cung-cherry/client/app.js`) thay khung avatar tròn bằng **Sân khấu**. Mã sân khấu nằm ở `client/san-khau.js`; ảnh cảnh và đạo cụ do Codex vẽ, ở `public/san-khau/`. Chạy thử: `FAKE_DB=1 … npx next start`, đăng nhập học sinh, vào Cá nhân.

## Mục tiêu
Thầy (05/12/2026): "Tôi muốn trang cá nhân của học sinh là một nơi để các em thể hiện cá tính… Có ý tưởng nào đột phá để làm nổi bật cá tính ở trang cá nhân không?" Claude và Codex đưa 3 hướng (ảnh mô phỏng: `docs/trang-ca-nhan/y-tuong-ca-tinh/tong-quan.jpg`). Thầy chọn **hướng 1: Sân khấu của em** (`1-san-khau.jpg`).

## Quyết định đã chốt với thầy
- Làm hướng 1 (Sân khấu). Hướng 2 (Chòm sao) và 3 (Câu đố chào khách, sticker cổ vũ) chưa làm.
- Hình vẽ do Codex vẽ.

## Thiết kế
- **Sân khấu** (đầu trang cá nhân, cả trang của em và trang bạn): nhân vật cỡ lớn trước **cảnh nền**, **2 đạo cụ** bay hai bên (chạm vào có hiệu ứng), dải **hạng Thi đấu** ở góc, bảng tên + danh hiệu. Chủ trang có nút **Chỉnh sân khấu**.
- **Kiểu chào**: động tác của nhân vật khi mở trang/chạm vào (nhún, lắc lư, bay, xoay, rung rinh). Miễn phí.
- **Thẻ tính cách**: chọn tối đa 3 thẻ từ danh sách có sẵn (không chữ tự do). Miễn phí.
- **Cảnh nền** (`slot:'canh'`) và **đạo cụ** (`slot:'dc'`) là vật phẩm cửa hàng, mua bằng Quả Cherry vàng; 2 cảnh miễn phí; 3 đạo cụ đặc biệt mở bằng thành tích.
- Dữ liệu: cảnh trong `P.eq.canh` (máy chủ đã kiểm tra như đồ khác); đạo cụ, kiểu chào, thẻ trong `P.sk = {dc:[id,id], chao:n, tag:[n,n,n]}`; máy chủ lọc ở `lib/validate.js`, trả ra ở `publicOf()`.

## Đã xong (đã commit)
- [x] Mở nhánh, file tiến độ, ảnh mô phỏng 3 hướng

## Đang làm dở
- Codex vẽ 8 cảnh + 13 đạo cụ.

## Việc tiếp theo
- Viết `client/san-khau.js`, sửa `profile_()`, cửa hàng 2 mục mới, máy chủ.

## Còn lại
- [ ] Ảnh cảnh, đạo cụ vào `public/san-khau/`
- [ ] Sân khấu trên trang cá nhân (của em, của bạn)
- [ ] Màn Chỉnh sân khấu
- [ ] Cửa hàng: mục Sân khấu, Đạo cụ
- [ ] Máy chủ: `sk` trong `validate.js`, `publicOf()`; đồng bộ `myDoc()` và gộp dữ liệu
- [ ] Chạy kiểm tra (AGENTS.md mục 3) và ghi kết quả vào PR

## File liên quan
- `AGENTS.md`
- `hoc-cung-cherry/client/app.js` (`profile_`, `shop`, `myDoc`, `newP`)
- `hoc-cung-cherry/client/items.js`
- `hoc-cung-cherry/client/avatar-anh.js`
- `hoc-cung-cherry/lib/validate.js`

## Cách kiểm tra
(điền khi xong)

## Lưu ý cho người tiếp quản
- Không sửa tay `public/app.html`, `lib/items.js`: chạy `node scripts/build-app.mjs`.
