# Trang cá nhân & avatar: nghiên cứu và 3 hướng

> **Xem bằng hình:** mở `docs/trang-ca-nhan/index.html` (3 điện thoại cạnh nhau, bấm thử được).
> Từng bản: `a-nhan-vat.html`, `b-the-nguoi-choi.html`, `c-goc-hoc-tap.html`. Bộ phận nhân vật: `bo-phan.html`.
> Các trang này đọc thẳng `hoc-cung-cherry/client/art.js` và `items.js`, nên con vật và đồ cửa hàng là hình thật của app.
> Mở qua máy chủ tĩnh (ví dụ `npx serve D:\hoc-cung-cherry-moi`), không mở kiểu `file://`.

![3 hướng](anh/tong-quan.jpg)

---

## 1. Hiện tại: mạnh và yếu

| | Có gì (mã nguồn) | Nhận xét |
|---|---|---|
| Avatar | 12 con vật (`ANIMALS`, `art.js`), chọn trong `profile_()` | Dễ thương, hợp lớp 6. Lớp 8–9 và THPT thấy "trẻ con". Không có "mình" trong đó. |
| Cửa hàng | **380 món** sinh tự động: 155 mũ, 49 kính, 57 phụ kiện, 47 khung, 45 nền, 27 danh hiệu (`items.js`) | Nhiều, có độ hiếm, có thử trước, có món đặc biệt mở bằng thành tích: **rất tốt**. Nhưng 17 kiểu mũ × 9 màu nên phần lớn là "cùng món khác màu". |
| Đặt đồ | Đồ vẽ đè lên mặt con vật, phải chỉnh vị trí từng con (`POSE`) | Mỗi con vật mới lại phải chỉnh. Mũ/kính nhìn như dán lên. |
| Trang cá nhân | Avatar 96 px, nickname, danh hiệu, 3 ô số (chuỗi, XP, hạng), 10 thành tích, các mùa | Đủ dữ liệu nhưng giống bảng số. Không có gì để **khoe**. |
| Thành tích | 10 mục, **cùng một hình huy chương** (`medal()`), chỉ có/chưa | Không có bậc, không có hình riêng: đạt rồi là hết động lực. |
| Hạng Thi đấu | 8 bậc, `emblem()` đẹp | Chỉ hiện ở ô nhỏ. Không gắn vào avatar. |
| Bạn bè | Theo dõi, bảng tin (`friends.js`), không chat | An toàn. Nhưng xem trang bạn xong không làm được gì. |
| An toàn | Đăng nhập tên + PIN, không ảnh, nickname ≤ 20 ký tự | Giữ nguyên ở mọi hướng. |

**Điểm nghẽn chính:** có kho đồ lớn và kinh tế XP tốt, nhưng thiếu một "nhân vật là mình" và thiếu chỗ để khoe.

---

## 2. Học sinh 11–17 tuổi thích gì (ý tưởng, không sao chép)

| Ứng dụng | Lấy ý gì |
|---|---|
| Duolingo | Tự ghép nhân vật từ bộ phận. Thành tích **nhiều bậc**. Bạn bè chỉ gửi lời chúc có sẵn, không chat. Chuỗi ngày là "tài sản" lớn nhất trên hồ sơ. |
| Khan Academy | Avatar mở khóa bằng điểm học. Huy hiệu chia **độ hiếm**. |
| Quizizz | Avatar và chủ đề vui, đổi nhanh, chỉ dùng trong lớp. |
| Prodigy | Nhân vật + **thú cưng đồng hành** + **nhà để trang trí**. Trẻ rất mê. (Bài học xấu: đồ trả tiền gây so bì; app mình chỉ dùng XP nên công bằng.) |
| Brawl Stars | **Thẻ người chơi**: biểu tượng, khung theo hạng, danh hiệu, cúp. Khung hạng là thứ khoe được ngay. |
| Roblox | Ghép nhân vật từ bộ phận, đồ mặc chung một khung người nên món nào cũng hợp. |

**Theo lứa tuổi**
- **11–13 (lớp 6–7):** thích dễ thương, thú cưng, nhiều màu, sưu tầm.
- **14–17 (lớp 8–THPT):** muốn "ngầu", giống mình: hoodie, tai nghe, nền tối, khung hạng. Sợ bị chê "trẻ con".
- **Mọi tuổi:** tự chọn (tự chủ), khoe thành quả (giỏi), được bạn công nhận (gắn kết).

**Trục so sánh**

| Trục | Hiện tại | A | B | C |
|---|---|---|---|---|
| Avatar là "mình" | ✗ con vật | ✓✓ ghép bộ phận | ✗ con vật | ✓✓ ghép + phòng |
| Huy hiệu nhiều bậc | ✗ | ✓ | ✓✓ kệ + bộ sưu tập | ✓ bày lên kệ |
| Khung theo hạng | ✗ | ✓✓ | ✓✓ | ✓ áp phích |
| Thẻ khoe bạn | ✗ | ✓ | ✓✓ | ✓ phòng để khoe |
| Chuỗi ngày, tiến bộ | số | số | ✓✓ lịch + biểu đồ | số |
| Tiêu XP | 380 món | + tóc, áo, thú cưng | như cũ | + đồ phòng |
| An toàn | ✓ | ✓ | ✓ | ✓ |

**An toàn (chung cả 3 hướng):** không ảnh thật, không chat tự do. Bạn bè chỉ gửi **lời cổ vũ có sẵn** (🔥 Đỉnh! · 💪 Cố lên · 🧠 Giỏi · 👏 Hay). Thẻ khoe tạo ảnh ngay trên máy, không gửi đi đâu. Mặt và màu da là hoạt hình, không có thân hình người lớn.

---

## 3. Ba hướng

![bộ phận](anh/bo-phan.jpg)

### A · Nhân vật của em — `a-nhan-vat.html`
Tự ghép nhân vật chibi: **8 kiểu tóc × 7 màu, 5 mắt, 5 miệng, 5 màu da, 5 áo × 7 màu**. Con vật cũ thành **thú cưng** đứng cạnh. Avatar nằm trong **khung hạng Thi đấu**.

- **Ưu:** hấp dẫn nhất với lớp 8 trở lên. Mỗi em một vẻ. Thêm chỗ tiêu XP (tóc hiếm, áo, thú cưng). Đồ cũ mặc vừa ngay (xem hình dưới).
- **Nhược:** phải vẽ thêm bộ phận. Mỗi kiểu tóc là 2 lớp SVG.
- **Độ khó SVG:** vừa. Bản mẫu đã có sẵn bộ vẽ (`chibi.js`, khoảng 90 dòng gồm cả khung hạng và huy hiệu). Mốc cố định (mắt y=49, đỉnh đầu, cổ áo) nên **bỏ được bảng `POSE`**.

![khung hạng và thú cưng](anh/khung-hang-va-thu-cung.jpg)

### B · Thẻ người chơi — `b-the-nguoi-choi.html`
Giữ con vật. Làm lại trang: **thẻ người chơi** đổi màu theo hạng, **kệ 3 huy hiệu** em tự chọn, **lịch chuỗi ngày**, **biểu đồ tuần**, **bộ sưu tập huy hiệu nhiều bậc**, nút **Khoe thẻ**, lời cổ vũ của bạn.

- **Ưu:** nhanh nhất, không đổi dữ liệu avatar. Phần thẻ, huy hiệu, khung hạng dùng lại được cho A và C.
- **Nhược:** avatar vẫn là con vật: chưa giải quyết lời nhận xét của thầy.
- **Độ khó SVG:** thấp. Huy hiệu = 1 khung lục giác + 8 biểu tượng + sao bậc.

### C · Góc học tập — `c-goc-hoc-tap.html`
Mỗi em một **căn phòng**: nhân vật ngồi bàn học, thú cưng dưới sàn, **kệ tự bày huy hiệu và cúp mùa**, đổi tường, cửa sổ, đèn, thảm, áp phích bằng XP. Bạn bè **ghé thăm** và để lại sticker.

- **Ưu:** mới lạ nhất, nhiều chỗ tiêu XP, "phòng cấp" là động lực dài hạn.
- **Nhược:** công vẽ nhiều nhất (mỗi đồ phòng một hình). Màn hình nhỏ khó xem chi tiết. Cần nhân vật của A trước.
- **Độ khó SVG:** cao. Phải sắp lớp (tường → kệ → nhân vật → bàn → sàn).

---

## 4. Chuyển đổi cho học sinh cũ

| Dữ liệu cũ | A | B | C |
|---|---|---|---|
| `P.avatar` (0–11) | thành `P.pet` (thú cưng). Nhân vật mặc định lấy màu theo con vật cũ | giữ nguyên | như A |
| `P.own` mũ, kính, phụ kiện | **mặc lên nhân vật luôn**, giữ id | giữ nguyên | như A |
| `P.own` khung, nền, danh hiệu | giữ nguyên | giữ nguyên | giữ; nền thành giấy dán tường nếu muốn |
| Thành tích `P.ach` | đổi thành huy hiệu bậc 1 | đổi thành huy hiệu bậc 1 | bày lên kệ |

- Không ai mất đồ, không trả lại XP.
- Bạn bè còn dùng bản cũ: nếu hồ sơ chưa có `ch` (nhân vật) thì `avatarOf()` vẽ con vật như cũ.
- **Phải sửa ở máy chủ** (phiên chính lưu ý): `lib/validate.js` đang ép `avatar` về 0–11 và `publicOf()` chỉ cho qua một số trường. Trường mới (`ch`, `pet`, `pin`, `room`) cần thêm kiểm tra ở đó, cùng `myDoc()` và chỗ gộp dữ liệu trong `app.js`.
- Đồ nhân vật mới (tóc, áo) cũng nên thêm vào `ITEMS` để máy chủ kiểm tra giá XP như đồ cũ.

---

## 5. Gợi ý

**Làm B trước rồi A** (C để sau, nếu học sinh thích).

1. **Đợt 1 – B (nhanh):** thẻ người chơi, khung hạng quanh avatar, huy hiệu nhiều bậc, kệ 3 huy hiệu, lịch chuỗi ngày, lời cổ vũ có sẵn.
2. **Đợt 2 – A:** bộ ghép nhân vật, con vật thành thú cưng. Khung hạng và thẻ của đợt 1 dùng lại.
3. **Đợt 3 – C (tùy):** thêm phòng khi đã có nhân vật.

Nếu thầy chỉ chọn một: **A** trúng đúng lời nhận xét "avatar chưa hấp dẫn".

---

## Thầy chọn

- **A** · Nhân vật của em
- **B** · Thẻ người chơi
- **C** · Góc học tập
- **B rồi A** (gợi ý)

Thầy cũng có thể nói phần nào thích ở mỗi bản (ví dụ "lấy lịch chuỗi ngày của B ghép vào A").

---

## Thầy đã chốt (01/12/2026)

**Hướng A · Nhân vật của em.** Phiên chính làm theo `a-nhan-vat.html` và `chibi.js`, chuyển đổi theo mục 4.
