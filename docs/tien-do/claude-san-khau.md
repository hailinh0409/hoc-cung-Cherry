# Tiến độ: Sân khấu của em (trang cá nhân thể hiện cá tính)

- Nhánh: `claude/san-khau` · PR: #121
- Người đang làm: Claude · Cập nhật lần cuối: 05/12/2026
- Trạng thái: xong, chờ thầy duyệt

## Bắt đầu từ đâu
Đầu trang cá nhân (`profile_()` trong `hoc-cung-cherry/client/app.js`) thay khung avatar tròn bằng **Sân khấu**. Mã sân khấu nằm ở `client/san-khau.js`; ảnh cảnh và đạo cụ do Codex vẽ, ở `public/san-khau/`. Chạy thử: `FAKE_DB=1 … npx next start`, đăng nhập học sinh, vào Cá nhân.

## Mục tiêu
Thầy (05/12/2026): "Tôi muốn trang cá nhân của học sinh là một nơi để các em thể hiện cá tính… Có ý tưởng nào đột phá để làm nổi bật cá tính ở trang cá nhân không?" Claude và Codex đưa 3 hướng (ảnh mô phỏng: `docs/trang-ca-nhan/y-tuong-ca-tinh/tong-quan.jpg`). Thầy chọn **hướng 1: Sân khấu của em** (`1-san-khau.jpg`).

## Quyết định đã chốt với thầy
- Thẻ tên không được che thân nhân vật; không để lộ phần thân dưới không được vẽ (05/12).
- Làm hướng 1 (Sân khấu). Hướng 2 (Chòm sao) và 3 (Câu đố chào khách, sticker cổ vũ) chưa làm.
- Hình vẽ do Codex vẽ.

## Thiết kế
- **Sân khấu** (đầu trang cá nhân, cả trang của em và trang bạn): nhân vật cỡ lớn trước **cảnh nền**, **2 đạo cụ** bay hai bên (chạm vào có hiệu ứng), dải **hạng Thi đấu** ở góc, bảng tên + danh hiệu. Chủ trang có nút **Chỉnh sân khấu**.
- **Kiểu chào**: động tác của nhân vật khi mở trang/chạm vào (nhún, lắc lư, bay, xoay, rung rinh). Miễn phí.
- **Thẻ tính cách**: chọn tối đa 3 thẻ từ danh sách có sẵn (không chữ tự do). Miễn phí.
- **Cảnh nền** (`slot:'canh'`) và **đạo cụ** (`slot:'dc'`) là vật phẩm cửa hàng, mua bằng Quả Cherry vàng; 2 cảnh miễn phí; 3 đạo cụ đặc biệt mở bằng thành tích.
- Dữ liệu: cảnh trong `P.eq.canh` (máy chủ đã kiểm tra như đồ khác); đạo cụ, kiểu chào, thẻ trong `P.sk = {dc:[id,id], chao:n, tag:[n,n,n]}`; máy chủ lọc ở `lib/validate.js`, trả ra ở `publicOf()`.

## Đã xong (đã commit)
- [x] Mở nhánh, file tiến độ, ảnh mô phỏng 3 hướng (`docs/trang-ca-nhan/y-tuong-ca-tinh/`)
- [x] Codex vẽ 8 cảnh + 13 đạo cụ; xuất bằng `assets/san-khau/xuat.py` vào `public/san-khau/` (cảnh 720px + ô nhỏ 160px, đạo cụ 256px). Nhân vật cỡ lớn 640px ở `public/avatar/lon/`. Bản gốc nén ở `assets/san-khau/`.
- [x] Kho đồ (`client/items.js`): `canh-*` (8, 2 miễn phí: đêm sao, lớp học), `dc-*` (10 bán + 3 đặc biệt: Cúp vàng = bậc Vàng, Ngọn đuốc = chuỗi 7 ngày, Quả cầu tri thức = 100 câu đúng). Cửa hàng thêm mục Sân khấu, Đạo cụ.
- [x] **Tách file:** Trang cá nhân, Thành tích, Cửa hàng chuyển sang `client/ca-nhan.js` → `public/ca-nhan.js` (tải sẵn khi bản đồ hiện, `loadCN` trong app.js; mở trước khi tải xong thì hiện "Đang mở…"). `app.html` gốc 1004,3 → 995 KB (ngân sách 1005 KB).
- [x] Sân khấu (`skStage`), thẻ tính cách, màn Chỉnh sân khấu (`skSua`: Nhân vật · Cảnh · Đạo cụ · Chào · Thẻ, có xem trước, món chưa có thì sang Cửa hàng). Đổi avatar giờ nằm trong màn này (thẻ Nhân vật).
- [x] Máy chủ: `lib/validate.js` lọc `sk`, `publicOf()` trả `sk`; app gửi `sk` trong `myDoc()`, gộp ở `mergeP()`.
- [x] Bài kiểm tra `tests/san-khau.test.mjs`; sửa 3 bài cũ (đọc thêm `ca-nhan.js`; 2 cảnh miễn phí giá 0).

- [x] Sửa theo góp ý thầy (05/12): thẻ tên dời xuống dưới sân khấu (không che người); thêm **mép sân khấu** Codex vẽ (`public/san-khau/mep.webp`) đứng trước nhân vật, che đường cắt ngang ngực của ảnh, kể cả lúc nhân vật nhún/bay/bật cao (nhân vật đặt cao 8%, nhảy tối đa 30px). Ảnh: `docs/trang-ca-nhan/y-tuong-ca-tinh/san-khau-mep.jpg`.

## Đang làm dở
Không có.

## Việc tiếp theo
- Thầy xem trên điện thoại sau khi gộp: trang Cá nhân → Chỉnh sân khấu; Cửa hàng → mục Sân khấu, Đạo cụ.
- Giá cảnh 60–160 quả, đạo cụ 30–90 quả là giá đề xuất; thầy muốn đổi thì sửa bảng ở cuối `client/items.js` (giá thang cũ, chia 10).
- Muốn thêm thẻ tính cách: thêm vào **cuối** `SK_TAG` trong `client/ca-nhan.js` (lưu theo số thứ tự, không đổi chỗ, tối đa 64).
- Hướng 2 (Chòm sao của em) và 3 (Câu đố chào khách, sticker cổ vũ) chưa làm, chờ thầy chọn.

## Còn lại
- [x] Chạy kiểm tra (AGENTS.md mục 3): `npm test` 358/358 qua; `next build` qua.

## File liên quan
- `AGENTS.md`
- `hoc-cung-cherry/client/ca-nhan.js` (`profile_`, `shop_`, `achList_`, `skStage`, `skSua`)
- `hoc-cung-cherry/client/app.js` (`loadCN`, `profile`, `shop`, `achList`, `myDoc`, `mergeP`)
- `hoc-cung-cherry/scripts/build-app.mjs`
- `hoc-cung-cherry/assets/san-khau/xuat.py`
- `hoc-cung-cherry/tests/san-khau.test.mjs`
- `hoc-cung-cherry/client/items.js`
- `hoc-cung-cherry/client/avatar-anh.js`
- `hoc-cung-cherry/lib/validate.js`

## Cách kiểm tra
- `cd hoc-cung-cherry && node scripts/build-app.mjs && npm test` (358 bài qua).
- Chạy thử trên máy: `npm run db:local`, file `.dev.vars` có `SESSION_SECRET` ≥ 32 kí tự, rồi `npx next dev`. Học sinh mẫu **Học sinh lớp bảy / 1234**, giáo viên `thaylinh` / `matkhau123`. Đã thử ở 390×844: trang Cá nhân (học sinh, giáo viên), Chỉnh sân khấu (đổi cảnh, kiểu chào, Lưu), Cửa hàng mục Đạo cụ (Dùng → hiện trên sân khấu), API `/api/player` trả `sk`. Ảnh: `docs/trang-ca-nhan/y-tuong-ca-tinh/da-lam-san-khau.jpg`.

## Lưu ý cho người tiếp quản
- Không sửa tay `public/app.html`, `lib/items.js`: chạy `node scripts/build-app.mjs`.
- Code trong `client/ca-nhan.js` chạy bằng `eval` trong phạm vi app.js: biến trạng thái mà app.js cũng dùng (`shopTab`, `shopSel`, `tryEq`, `achOf`, `profId`) phải khai báo ở app.js, không khai báo lại trong ca-nhan.js.
- Thêm cảnh/đạo cụ: thêm dòng ở `client/items.js`, nhờ Codex vẽ (câu lệnh mẫu: cảnh 1024×1024 giữa thoáng, nền đất 22% dưới; đạo cụ PNG trong suốt), chạy `python assets/san-khau/xuat.py <thư mục png>`.
