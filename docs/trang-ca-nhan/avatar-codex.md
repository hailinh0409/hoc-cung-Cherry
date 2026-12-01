# Avatar vẽ bằng Codex + mặc đồ cửa hàng

> **Cập nhật 01/12, 07:55 · đang vẽ lại toàn bộ cửa hàng**
> - Đã xong: **34/34 kiểu mũ, kính, phụ kiện cũ** + 3 món đặc biệt, + khung tròn, khung cầu vồng. Soát trên cả 8 bạn: vừa hết.
> - Cách mới: đồ vẽ trên "ma-nơ-canh" (bóng xám của bạn a2) nên tự đúng chỗ; 1 ảnh đỏ → **10 màu** bằng bộ lọc (kể cả Đen, Trắng, Kim).
> - Đang chờ (Codex hết lượt, tự chạy lại lúc 12:06): 9 khung, 13 món mới (dễ thương / đáng giá / thử thách), 3 nền tranh.
> - Xem: `avatar-codex.html` (cửa hàng), `avatar-kiem-tra.html` (mọi món × 8 bạn).

> **Thử trực tiếp:** `docs/trang-ca-nhan/avatar-codex.html` (khung điện thoại 390 px).
> Mở qua máy chủ tĩnh, ví dụ `http://localhost:3011/docs/trang-ca-nhan/avatar-codex.html`.
> Chọn bạn → bấm đồ để mặc/cởi → đổi màu. Nút **"Đồ SVG cũ"** để so với đồ hiện có.

![trang mẫu](anh/avatar-trang-mau.jpg)

**Tóm tắt:** 8 bạn cùng **một khung chuẩn**. Mỗi món đồ là **một ảnh trong suốt riêng**, đặt theo **điểm neo** của từng bạn. 8 bạn × 7 món đều vừa, không phải chỉnh tay từng tổ hợp.

---

## 1. Bộ avatar: vẽ lại 8 bạn theo khung chuẩn

![6 cũ (trên) · 8 mới (dưới)](anh/avatar-cu-moi.jpg)

6 ảnh cũ (hàng trên) không dùng được để mặc đồ:

| Ảnh cũ | Vướng |
|---|---|
| Bạn tóc ngắn kẹp cherry | Trùng với Cherry |
| Bạn đeo kính tròn | Đã có kính sẵn → không đeo kính cửa hàng được |
| 3 bạn nhắm mắt cười, 1 bạn nháy mắt nghiêng đầu | Kính đặt lên mắt nhắm trông lạ; đầu nghiêng làm lệch mũ |
| Bạn búi tóc xù hai bên | Không đội mũ được |
| Cả 6 | Mặt bầu, trông như học sinh tiểu học |

**Cách làm:** gửi Codex 1 ảnh mẫu nét vẽ + 1 **ảnh khung chuẩn** (vùng đầu, đường mắt, cằm, vai, dải trống trên đỉnh để đội mũ).
Codex theo khung rất sát: **8/8 bạn lệch dưới 2%** (đỉnh tóc y≈20%, mắt y≈53–54%). Không phải vẽ lại lần nào.

8 bạn (4 nam, 4 nữ), tuổi 13–15, mắt mở, mặt thẳng, không đồ phụ kiện:

| | Nữ | Nam |
|---|---|---|
| Da sáng | a1 tóc bob đen · a7 tóc dài nâu | a2 tóc rẽ ngôi · a8 tóc mái bồng |
| Da ngăm, nâu | a4 tóc đuôi ngựa · a5 tóc xoăn dài | a3 tóc xoăn ngắn · a6 đầu húi cua |

---

## 2. Cách "mặc đồ"

![8 bạn × 4 bộ đồ](anh/avatar-bang-thu-do.jpg)

**Mỗi avatar lưu 8 số neo** (đo tự động từ ảnh): tâm 2 mắt, đường mắt, đỉnh tóc, bề ngang đầu ở 2 độ cao.
**Mỗi món đồ chọn 1 cách đặt:**

| Cách đặt | Món | Neo |
|---|---|---|
| Mắt | kính | tâm 2 tròng kính trùng tâm 2 mắt |
| Đầu | mũ len, mũ lưỡi trai | đáy mũ ở đường trán, rộng theo bề ngang đầu |
| Tai | tai nghe | vòng ở đỉnh tóc, chụp ngang tai |
| Cổ | khăn quàng | ôm cổ, rộng theo vai |
| Ngực | huy hiệu | cài ngực trái |

Thêm bạn mới: chỉ cần chạy lại bộ đo neo. Thêm món mới: chọn 1 trong 5 cách đặt + 2–3 số.

**Đổi màu:** 1 ảnh → 5 màu bằng `hue-rotate` (bấm thử ở trang mẫu). Giới hạn: không đổi được sang **đen, trắng, vàng kim**. Mấy màu này cần ảnh riêng.

### Ở 3 cỡ

![160 · 96 · 44 px](anh/avatar-3-co.jpg)

44 px (bảng xếp hạng) vẫn nhận ra mũ, kính, khăn.

---

## 3. So 3 cách

| | **A. Khung chuẩn + đồ ảnh riêng** ✅ | B. Vẽ sẵn từng tổ hợp | C. Giữ đồ SVG cũ |
|---|---|---|---|
| Đẹp, cùng nét | ✓ cùng nét Codex | ✓✓ | ✗ phẳng, không viền, như dán (bấm "Đồ SVG cũ") |
| Số ảnh | 8 bạn + ~70 món | 8 × mũ × kính × phụ kiện = **hàng chục nghìn** | 8 bạn |
| Thêm bạn / món | rẻ | rất đắt | rẻ |
| Dung lượng | nhẹ (dưới) | rất nặng | nhẹ nhất |
| Kết luận | **chọn** | loại | chỉ dùng tạm khi món chưa có ảnh |

---

## 4. Dung lượng (app nhẹ)

| | Tổng | Mỗi ảnh |
|---|---|---|
| 8 avatar `public/avatar/a1…a8.webp` (300 px) | **79 KB** | 9–11 KB |
| 7 món `public/avatar/do/*.webp` (220 px) | **66 KB** | 6–13 KB |
| Ảnh gốc to `assets/avatar/` (không đưa lên app) | 872 KB | |

- `public/app.html` **không tăng ảnh nào**: ảnh để file riêng, chỉ tải ảnh của bạn đang hiện, sw.js nhớ đệm.
- Mã thêm vào app ước ~1,5 KB gzip (bảng neo 8 bạn + bảng cách đặt + hàm đặt ~10 dòng).
- Bảng xếp hạng 30 bạn: tối đa 8 ảnh avatar + vài ảnh đồ, mỗi ảnh tải 1 lần.

---

## 5. Chuyển đồ cũ (380 món SVG) sang đồ mới

| Loại | Số món cũ | Làm gì |
|---|---|---|
| Khung, nền, danh hiệu | 47 + 45 + 27 | **Giữ nguyên SVG.** Không dính vào mặt, vẫn đẹp. |
| Mũ | 155 (17 kiểu × màu) | Codex vẽ **17 kiểu**; màu thường dùng `hue-rotate`, Đen/Trắng/Kim vẽ riêng |
| Kính | 49 (9 kiểu × màu) | như trên, **9 kiểu** |
| Phụ kiện | 57 (8 kiểu × màu) | như trên, **8 kiểu** |

→ Khoảng **34 kiểu × 1–3 ảnh ≈ 70 ảnh**, ~10 KB/ảnh. Codex vẽ 6 món cùng lúc trong ~2 phút.

**Giữ quyền sở hữu:**
- **Giữ nguyên id món** (`hat-len-4`, `glass-tron-7`…). Bảng tra: `kiểu → ảnh`, `màu → độ xoay màu` hoặc `ảnh riêng`. `P.own`, `P.eq` không đổi gì. Không ai mất đồ, không trả XP.
- Món chưa có ảnh mới: vẽ **đồ SVG cũ** lên avatar mới (trang mẫu đã chạy được). Vẽ dần, không phải chờ đủ.
- Món đặc biệt (thành tích, hạng) giữ điều kiện mở cũ.

**Avatar:**
- Thêm trường `P.ch` (`'a1'…'a8'`). `P.avatar` (con vật 0–11) giữ, thành **thú cưng** như hướng A.
- Học sinh chưa chọn `ch`: vẫn vẽ con vật như cũ, có lời mời "Chọn bạn của em".
- Máy chủ: `lib/validate.js` thêm kiểm tra `ch` thuộc danh sách; `publicOf()`, `myDoc()` cho qua `ch`.

---

## 6. Việc của phiên chính (khi thầy duyệt)

1. Thêm `client/avatar-anh.js`: bảng `AV` (neo), bảng đặt đồ, hàm `avatarAnh(p, sz)` (lấy từ trang mẫu).
2. `avatarOf()`: có `p.ch` → avatar ảnh; không có → con vật cũ.
3. `items.js`: thêm bảng tra id cũ → ảnh/màu; `svg()` giữ làm dự phòng.
4. Trang cá nhân: mục "Chọn bạn" (8 ô).
5. `validate.js`, `publicOf()`, `myDoc()`: trường `ch`.
6. Codex vẽ ~34 kiểu đồ còn lại theo cùng câu lệnh (đã lưu ở phần Phụ lục).

---

## Phụ lục: câu lệnh Codex

- **Avatar:** đính kèm ảnh mẫu nét + `khung-chuan.png`; yêu cầu đầu trong vòng xanh, mắt trên vạch đỏ, dải trên để trống, mặt thẳng, mắt mở, không kính/mũ/kẹp, nền trong suốt 1024 px.
- **Đồ:** đính kèm ảnh mẫu nét; "vẽ riêng món đồ, không có người, nhìn thẳng, đối xứng, rộng 80% ảnh, nền trong suốt". Kính: tròng trong suốt.
- Lưu ở `hoc-cung-cherry/assets/avatar/`: `khung-chuan.png`, `cau-lenh-codex.txt` (câu lệnh đầy đủ + số neo), `neo.py` (đo neo), `xuat.py` (xuất webp), ảnh gốc to.

---

## Thầy duyệt

- [ ] Bộ 8 bạn được chưa? (cần thêm bạn nào: đeo khăn trùm, tóc nhuộm, tóc dài nam…)
- [ ] Đổi màu bằng xoay màu (rẻ, hơi đục ở vài màu) hay vẽ riêng từng màu (đẹp hơn, ~250 ảnh)?
- [ ] Đồng ý giữ id món cũ, khung/nền/danh hiệu giữ SVG?
