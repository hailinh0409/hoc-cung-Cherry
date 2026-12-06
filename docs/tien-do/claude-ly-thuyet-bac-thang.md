# Tiến độ: Lý thuyết bậc thang trong app (file lý thuyết riêng, không qua LaTeX)

- Nhánh: `claude/ly-thuyet-bac-thang` · PR: #134
- Người đang làm: Claude · Cập nhật lần cuối: 06/12/2026
- Trạng thái: Toán 6 Bài 1 đủ 4 trạm chạy được (chỉ tài khoản giáo viên thấy), chờ thầy thử trên điện thoại

## Bắt đầu từ đâu
Bộ máy bậc thang: `hoc-cung-cherry/client/bac-thang.js`. File này build thành `public/bac-thang.js`, chỉ tải khi em vào trạm có lý thuyết kiểu mới.
Nội dung từng bài: `hoc-cung-cherry/ly-thuyet/<mã bài>.js`, build thành `public/ly/<mã bài>.json`. Chỗ nối vào trạm: `batLy` và `startTram` trong `client/tram.js`.
Soát và chạy thử: `node scripts/kiem-ly-thuyet.mjs`, `node scripts/build-app.mjs`, `npm test`.

## Mục tiêu
Đưa cách học lý thuyết "bậc thang có lưới đỡ" vào app thật, bắt đầu từ Toán 6 Bài 1 Trạm 1. Bản mẫu là `docs/tram-mau/tap-hop.html` ở PR #131.
Thầy viết: "Mã latex nằm chủ yếu trong phần bài tập, phần lý thuyết chúng ta có thể không cần", rồi "Đồng ý, làm theo hướng đó đi".

## Quyết định đã chốt với thầy
- 06/12/2026: lý thuyết kiểu mới viết thành **file dữ liệu riêng** cho mỗi bài (`ly-thuyet/<mã bài>.js`), không dùng LaTeX. **Câu lấy sao và bài tập vẫn ở `.tex`** như cũ.
- Mục tiêu: học sinh trung bình cũng hiểu. Làm chuẩn từ lớp 6 trước (xem PR #131, `docs/tien-do/claude-tram-mau.md`).
- Bài chưa có file lý thuyết mới vẫn chạy kiểu cũ từ `.tex`.
- 06/12/2026, thầy chọn cách A: **giữ câu lấy sao** (cả app tính theo sao: qua trạm, giao bài, XP, Quả Cherry, nhiệm vụ tuần), bậc ③ "Tự làm" của phần học **chỉ còn 1 câu** để không trùng với câu lấy sao. Thẻ úp cuối trạm vẫn giữ.
- Dòng "SGK: …" của thẻ: học sinh không thấy ở màn học, chỉ thấy trong Sổ tay; thầy thấy cả hai chỗ (thầy đồng ý 06/12/2026). Lý do: thẻ đã nói ý đó bằng lời dễ hiểu, lời SGK để em đối chiếu lúc ôn.
- Cherry trong phần học dùng ảnh nguyên người và bóng chat có đuôi như màn câu lấy sao (thầy yêu cầu 06/12/2026).
- (Claude tự đặt, chờ thầy xác nhận) Mỗi file có cờ `hocsinh`. Đặt `false` thì chỉ tài khoản giáo viên thấy bản mới, học sinh vẫn học kiểu cũ. Thầy thử xong mới đổi sang `true`.

## Đã xong (đã commit)
- [x] Bộ máy bậc thang tải sau. File: `client/bac-thang.js`, `public/bac-thang.js`.
  - 9 loại màn: `gio`, `lac`, `the`, `mau`, `ghep`, `dong`, `chon`, `up`, `xong`.
  - Có: dải giữ mạch, Sổ tay, nút xem lại màn trước, nhãn bậc ①②③.
  - Lưới đỡ khi sai: Cherry soi từng phần tử, chèn câu dễ hơn ngay sau. Có hỏi Chắc chắn / Đoán.
  - Căn cứ và bảng "chỗ vướng" chỉ thầy thấy.
- [x] File dữ liệu `ly-thuyet/k6-b1.js` (Trạm 1, 15 màn), build ra `public/ly/k6-b1.json`. Bảng `LY_CO` trong `app.html` (`scripts/build-app.mjs`).
- [x] Nối vào `startTram`: trạm có bài mới thì chạy bậc thang, học xong bấm "Làm câu lấy sao ›" thì vào `startTram(t,i,'sao')` như cũ.
  - "Học lại trạm" cũng chạy bậc thang.
  - Tải lỗi thì quay về học kiểu cũ.
- [x] Bộ soát `scripts/ly-thuyet.mjs`: build dừng nếu file sai. Lệnh `scripts/kiem-ly-thuyet.mjs`, kiểm thử `tests/ly-thuyet.test.mjs`.
- [x] Hướng dẫn soạn cho Gemini: `docs/ly-thuyet-bac-thang/cu-phap.md`. AGENTS.md mục 5 có dòng trỏ tới.
- [x] Trạm 2–4 Bài 1 (06/12/2026). Sau khi rút bậc ③ còn 1 câu mỗi trạm, cả bài 49 màn:
  - Trạm 2 liệt kê: mẫu chữ số 2026, ghép K từ 1213, soi thứ tự, đếm phần tử, tìm lỗi bạn Mai.
  - Trạm 3 tính chất: thêm bậc đỡ cho dấu "∣" và đầu mút (4 < x < 8 không lấy 4, 8), làm ngược từ liệt kê sang tính chất.
  - Trạm 4 ℕ, ℕ*: tách thành 2 thẻ (ℕ rồi ℕ*), mẫu số 0, viết gọn x ∈ ℕ*.
  - Câu tự làm giữ lại ở bậc ③: Trạm 1 "∈, ∉ với M", Trạm 2 "sửa bài của Mai", Trạm 3 "tìm tính chất", Trạm 4 "thuộc ℕ, không thuộc ℕ*".
- [x] Cherry nguyên người 84px, bóng chat viền xám có đuôi, giống `.mb-talk` ở màn câu lấy sao.
  - Bộ máy: chữ toán in nghiêng đúng cả sát chữ Việt, ℕ* có dấu sao trên; khay nhiều quả tự xuống dòng; dải giữ mạch hiện ngay từ màn đầu.

- [x] Chuẩn bị cho Gemini soạn hàng loạt (06/12/2026):
  - Kế hoạch `docs/ly-thuyet-bac-thang/ke-hoach-gemini.md`.
  - Lời nhắn gửi Gemini `docs/ly-thuyet-bac-thang/loi-nhan-gemini.md`.
  - Lệnh tạo gói đính kèm `scripts/goi-gemini.mjs <mã bài>`, ghi ra `goi-gemini/<mã bài>.md` (không đưa lên GitHub).
  - Bộ soát có thêm cảnh báo (`canhBaoLy` trong `scripts/ly-thuyet.mjs`): nhịp cuối quá 1 câu tự làm, thiếu `nhan` hoặc `de`, lời Cherry quá 110 kí tự, tên trạm lệch `.tex`, số màn, thiếu thẻ úp.
  - Bài 1: thêm câu dễ hơn cho câu tự làm Trạm 2 và Trạm 4, do cảnh báo mới bắt được.

## Đang làm dở
- Không có.

## Việc tiếp theo
- Thầy thử Trạm 1 Bài 1 trên điện thoại thật, bằng tài khoản giáo viên. Thử với vài em trung bình thì cần bật `hocsinh: true` trong `ly-thuyet/k6-b1.js`.
- Soạn hàng loạt với Gemini theo [kế hoạch](../ly-thuyet-bac-thang/ke-hoach-gemini.md): đợt 0 thử Bài 2 (k6-b2), chờ thầy duyệt kế hoạch và gộp PR này trước.
- Bộ máy cho các đợt sau (Claude): số mũ và tia số (đợt 2), trục số có số âm (đợt 3), màn có hình vẽ (đợt 4), phân số chồng (đợt 5).
- Nối "Chắc mà sai" với lịch ôn `lib/srs.js`. Hiện mới ghi vào nhật ký trên máy em.

## Còn lại
- [ ] Bảng "chỗ vướng" của cả lớp cho thầy: hiện chỉ lưu trên máy em (`localStorage` `ltt-bt:<tài khoản>:<mã bài>:<trạm>`). Muốn gửi lên máy chủ phải chờ thầy đồng ý vì là dữ liệu học sinh.
- [ ] Chữ toán khó (phân số, căn lồng): bản đầu chỉ có chữ toán một dòng (`$…$`), chưa dùng MathJax.
- [ ] Em thoát giữa chừng thì lần sau học lại từ đầu trạm (khoảng 5–7 phút), chưa nhớ chỗ dừng.

## File liên quan
- `docs/ly-thuyet-bac-thang/ke-hoach-gemini.md`, `docs/ly-thuyet-bac-thang/loi-nhan-gemini.md`
- `hoc-cung-cherry/scripts/goi-gemini.mjs`
- `AGENTS.md`
- `docs/ly-thuyet-bac-thang/cu-phap.md`
- `hoc-cung-cherry/ly-thuyet/k6-b1.js`
- `hoc-cung-cherry/client/bac-thang.js`
- `hoc-cung-cherry/client/tram.js` (`LY_CO`, `loadBT`, `batLy`, đầu `startTram`)
- `hoc-cung-cherry/scripts/ly-thuyet.mjs`, `scripts/kiem-ly-thuyet.mjs`, `scripts/build-app.mjs`
- `hoc-cung-cherry/tests/ly-thuyet.test.mjs`
- `hoc-cung-cherry/ngan-hang/tram/lop6/k6-b1.tex` (câu lấy sao, không đổi)

## Cách kiểm tra
- `node scripts/kiem-ly-thuyet.mjs` → "Không có lỗi".
- `npm test` → 379/379 đạt (06/12/2026). Thỉnh thoảng có 1 kiểm thử hỏng ngẫu nhiên, chạy lại thì đạt; chưa tìm ra kiểm thử nào.
- `public/app.html` 1.000,8 KB, dưới ngân sách 1.006 KB. Bộ máy (34 KB) và nội dung (11 KB) là file riêng, tải khi cần.
- Chạy thử trên máy:
  - `npm run db:local` nạp D1 cục bộ, rồi `next dev`. Từ 03/12 app dùng Cloudflare D1, `FAKE_DB` trong AGENTS.md mục 3 đã cũ.
  - Đăng nhập giáo viên `thaylinh`, vào Toán → Khối 6 → Bài 1 → Trạm 1, khung 390×844.
  - Đã cho máy tự bấm qua hết, cố ý chọn sai trước:
    - Trạm 1: 17 màn, gồm 2 câu dễ hơn được chèn; Trạm 2: 23 bước bấm; Trạm 3: 25; Trạm 4: 22;
    - không màn nào phải cuộn;
    - màn cuối vào đúng câu lấy sao của `.tex`;
    - không có lỗi console.

## Lưu ý cho người tiếp quản
- Không ghi gì lên Supabase hay D1 thật.
- Chữ trong file lý thuyết không dùng dấu `\`, gõ thẳng ∈ ∉ ℕ. Bộ soát báo lỗi nếu còn `\`.
- Số trạm trong file đếm từ 1 như bản đồ. Trong `LY_CO` thì đếm từ 0, vì `startTram(t, i)` dùng `i` từ 0.
- `bac-thang.js` chạy bằng `eval` trong phạm vi app, giống `luyen-tap.js`. Nó dùng `thIcon`, `TH_NAME`, `sfx`, ảnh nét mặt `/cherry/<tên>.webp`.
