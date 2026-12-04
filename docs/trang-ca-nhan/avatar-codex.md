# Avatar vẽ bằng Codex + đồ cửa hàng mới

> **Cập nhật 01/12, 12:30. Đã vào bản thử, xong hết ảnh.**
> Xem trên app: `http://localhost:3001`, đăng nhập **Học sinh thử / 0000**. Vào Trang cá nhân, bấm avatar để chọn 1 trong 8 bạn đầu danh sách. Sau đó vào Tủ đồ & cửa hàng.
> Trang mẫu: `avatar-codex.html` (cửa hàng), `avatar-kiem-tra.html` (mọi món × 8 bạn, 3 cỡ, 10 màu).

![toàn bộ đồ mới](anh/do-tong-quan.jpg)

---

## 1. Thầy đã chốt

| # | Câu hỏi | Thầy chốt |
|---|---|---|
| 1 | Bộ 8 bạn | Ổn |
| 2 | Đồ cũ | Đồ cũ không cần hợp với avatar mới: đồ của bạn mới vẽ bằng ảnh mới |
| 3 | Khung, nền hoa văn | Giữ SVG |
| 4 | Món thử thách | OK |
| 5 | Giá | **Chờ đơn vị tiền mới** (đang để XP tạm) |
| 6 | Tích hợp | Vào bản thử luôn |

---

## 2. 8 bạn

![6 cũ (trên) · 8 mới (dưới)](anh/avatar-cu-moi.jpg)

4 nam, 4 nữ, 13–15 tuổi, đủ màu da. Mắt mở, mặt thẳng, không phụ kiện.
Codex vẽ theo **ảnh khung chuẩn**: cả 8 bạn lệch dưới 2%.

| | Nữ | Nam |
|---|---|---|
| Da sáng | a1 tóc bob · a7 tóc dài | a2 rẽ ngôi · a8 tóc mái |
| Da ngăm | a4 đuôi ngựa · a5 xoăn dài | a3 tóc xoăn · a6 đầu đinh |

Trong app: `P.avatar` 0–11 vẫn là con vật cũ, **12–19 là a1…a8**. Không thêm trường mới.

---

## 3. Cách mặc đồ: ma-nơ-canh

- Mỗi món vẽ **đặt sẵn trên bóng xám của bạn a2**, nên đúng chỗ ngay từ khi vẽ. Mũ có thêm vạch mép mũ để không bị nổi trên tóc.
- Mỗi món lưu 1 hộp (x, y, rộng, cao theo % khung a2) và 1 cách đặt. Sang bạn khác thì tự co dãn:

| Cách đặt | Món | Theo |
|---|---|---|
| Đầu | mũ, vòng, hào quang, kẹp | bề ngang đầu + đỉnh tóc |
| Mắt | kính, băng dán má | khoảng cách 2 mắt |
| Thân | khăn, huy hiệu, mèo con | chỉ dời theo tâm đầu |

- **Màu:** mỗi món đổi màu được vẽ **đỏ**. 10 màu cửa hàng là bộ lọc CSS, có cả Đen, Trắng, Kim, Kim Cương. Không cần vẽ thêm ảnh.

![8 bạn × đồ, 3 cỡ](anh/avatar-3-co.jpg)

---

## 4. Món có trong cửa hàng

| | Ảnh mới | Ghi chú |
|---|---|---|
| Mũ | 26 kiểu | gồm 17 kiểu cũ |
| Kính | 11 kiểu | gồm 9 kiểu cũ |
| Phụ kiện | 13 kiểu | gồm 8 kiểu cũ |
| Khung | 12 khung ảnh | khung còn lại giữ SVG |
| Nền | 3 nền tranh | nền trơn và hoa văn giữ SVG |

→ **339/411 món** hiện bằng ảnh. 72 món còn lại (nền trơn, nền hoa văn, danh hiệu) giữ SVG theo ý số 3.
Id món giữ nguyên (`hat-len-4` = kiểu `hat-len`, màu 4), nên **không ai mất đồ**.

**Món mới**

| Nhóm | Món |
|---|---|
| Dễ thương | Mũ tai mèo (10 màu), Mũ ếch, Kẹp tóc dâu tây, Băng dán má, Mèo con trên vai, Huy hiệu ngôi sao (10 màu), Nền hoa anh đào |
| Đáng giá (hiếm) | Vương miện pha lê, Hào quang thiên thần, Kính tương lai, Nền thiên hà |
| Thử thách (không bán, đạt mới mở) | Mũ số π (500 câu đúng) · Kính lửa (đúng 20 câu liên tiếp) · Vòng nguyệt quế vàng (chuỗi 30 ngày học) · Huy hiệu Thợ sửa sai (gạch 50 câu khỏi danh sách câu sai) · Khung đỉnh tháp (qua đỉnh 5 chủ đề) · Nền bảng đen (30 màn không sai câu nào) |

---

## 5. Dung lượng

| | Số file | Tổng | Nặng nhất |
|---|---|---|---|
| 8 bạn `public/avatar/a*.webp` | 8 | 79 KB | 11 KB |
| Đồ `public/avatar/do/` | 48 | 211 KB | 10 KB |
| Khung `public/avatar/khung/` | 12 | 116 KB | 14 KB |
| Nền `public/avatar/nen/` | 3 | 15 KB | 7 KB |

- Ảnh là file riêng: chỉ tải ảnh đang hiện, `sw.js` nhớ đệm.
- `app.html`: **305,4 KB gzip** (ngân sách 330). Phần mã avatar thêm khoảng 3 KB.
- Ảnh gốc to ở `assets/avatar/`, không đưa lên app.
- ⚠ `sw.js` nhớ đệm `/avatar/` lâu dài. Nếu sau này vẽ lại một món, phải **đổi tên file** (ví dụ `mupi-2.webp`), vì máy học sinh vẫn giữ ảnh cũ.

---

## 6. Mã đã sửa (chưa commit, phiên chính commit)

| File | Sửa |
|---|---|
| `client/avatar-anh.js` (mới) | vẽ avatar ảnh + đồ, 10 bộ lọc màu; bọc hàm `avatar()` cũ |
| `client/avatar-du-lieu.js` (mới, sinh tự động) | neo 8 bạn, hộp từng món |
| `client/items.js` | thêm món mới + 6 món thử thách |
| `client/app.js` | ô Chọn avatar: 8 bạn mới đứng đầu |
| `scripts/build-app.mjs` | ghép 2 file mới vào app |
| `lib/validate.js` | `avatar` cho tới 19 |
| `public/sw.js` | nhớ đệm `/avatar/` |
| `lib/items.js`, `public/app.html` | sinh lại bằng `node scripts/build-app.mjs` |

Kiểm thử: **161/161 đạt**. Đã thử trên app ở cổng 3001: không có ảnh lỗi (63/63 ảnh tải được), không có lỗi trong console.

---

## 7. Thêm món sau này

1. Thêm 1 dòng vào `assets/avatar/viec.txt` theo dạng `ten|mu/mat/than/vien/nen|R hoặc F|mô tả`. Chọn R nếu món đổi được màu.
2. Chạy `chay.sh` để Codex vẽ trên ma-nơ-canh.
3. Chạy `xuat2.py` (xuất webp) rồi `sinh-js.py` (sinh `client/avatar-du-lieu.js`).
4. Chạy `soat.py` để ra bảng món × 8 bạn, xem bằng mắt.
5. Chạy `node scripts/build-app.mjs` và kiểm thử.

Câu lệnh Codex đầy đủ ở `assets/avatar/cau-lenh-codex.txt`.

---

## Còn chờ

- [ ] Giá theo **đơn vị tiền mới** (phiên tiền tệ).
- [ ] Thầy xem trên app, góp ý món nào cần vẽ lại.

---

## 8. Thêm 4 bạn, avatar riêng cho CLB (04/12)

![a9, a10, a11, a12 mới · a1, a2 cũ để so](anh/avatar-moi-4.jpg)

| Bạn | P.avatar | Ai dùng |
|---|---|---|
| a1 Tóc bob (nữ), a2 Rẽ ngôi (nam), 2 bạn áo trắng | 12, 13 | **mặc định**, mọi học sinh |
| a3–a8, a9 Tóc ngắn, a10 Tóc bím, a11 Búi tóc, a12 Tóc rẽ giữa | 14–23 | chỉ học sinh CLB |

- Học sinh CLB = tài khoản thầy tạo (mọi tài khoản hiện có). Tài khoản tự đăng ký sau này đặt `ngoaiClb: true` → `ACC.clb=false`.
- Học sinh ngoài CLB: ô Chọn avatar hiện 2 bạn mặc định trước, 10 bạn còn lại mờ, ghi 🔒 CLB, bấm không đổi. Nếu đang dùng avatar CLB thì khi vào app tự chuyển về a1.
- Số cũ 0..11 vẫn đổi sang a1..a8 như trước (`AVA_SO=8`), nên avatar của các em hiện có không đổi.
- Vẽ bằng `assets/avatar/ve-ban.sh` (Codex, mẫu nét a1 + a2, khung chuẩn). 4 ảnh thêm 45 KB, app.html 290 KB gzip.
