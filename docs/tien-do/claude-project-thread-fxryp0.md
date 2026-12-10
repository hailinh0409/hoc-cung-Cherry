# Tiến độ: Sửa dấu căn bậc ba bị cắt chỉ số (Thử thách)

- Nhánh: `claude/project-thread-fxryp0` · PR: (xem PR của nhánh)
- Người đang làm: Claude · Cập nhật lần cuối: 10/12/2026
- Trạng thái: xong, chờ thầy duyệt

## Bắt đầu từ đâu
Đã sửa xong. Luật CSS ở `hoc-cung-cherry/client/thu-thach.css` (`.txr>sup` và khối "nới khung cắt"); dựng lại bằng `node scripts/build-app.mjs` (ra `public/gv.js`, `public/app.html`).

## Mục tiêu
Thầy gửi ảnh Phán quyết: "∛−729 = −9" mất số 3 trên dấu căn ("Dấu căn bị cắt mất số 3"). Sửa cho chỉ số căn hiện đủ ở Nối nhanh, Nhẩm chớp, Phán quyết; quét số mũ, phân số cao.

## Quyết định đã chốt với thầy
- Không có quyết định mới.

## Đã xong (đã commit)
- [x] Nguyên nhân: `.txr>sup` đặt `top:-.05em` và kế thừa `line-height:0` từ `.txm sup`, nên số 3 nhô lên trên khung `.ttmd>div` (overflow:hidden) và bị cắt.
- [x] Chỉ số căn neo `bottom:52%`, `line-height:1`, nằm trong khung dấu căn, ngay trên móc nhỏ.
- [x] Khung cắt của thẻ (.ttthe>span, .ttchon button>span, .ttcau>span, .ttmd>div) nới .2em trên/dưới bằng padding + margin âm (không đổi bố cục) để số mũ, phân số cao không bị xén.
- [x] Kiểm thử `tests/thu-thach.test.mjs`: chỉ số căn không top âm, line-height:1.
- [x] Trạm, Ôn tập, Thi đấu vẽ công thức bằng MathJax SVG (svg overflow:visible, chỉ số nằm trong khung SVG), không dùng bộ vẽ ttTex nên không bị lỗi này.

## Đang làm dở
- không có

## Việc tiếp theo
Thầy mở Thử thách trên điện thoại (Phán quyết khối 9, Nhẩm chớp) xem ∛ đã hiện số 3.

## Còn lại
- [x] Chạy kiểm tra: `node --test tests/*.test.mjs` đạt hết.

## File liên quan
- `AGENTS.md`
- `hoc-cung-cherry/client/thu-thach.css`
- `hoc-cung-cherry/client/thu-thach.js` (ttTex, ttHtml)
- `hoc-cung-cherry/tests/thu-thach.test.mjs`

## Cách kiểm tra
Trang thử dựng riêng: lấy đoạn `TT_KH`…`ttCT` trong thu-thach.js + thu-thach.css, render `\sqrt[3]{-729} = -9` trong `.ttmd>div` ở rộng 414px, chụp bằng Playwright.

## Lưu ý cho người tiếp quản
`.txm sup` (số mũ) có `line-height:0`; mọi `sup` khác trong công thức (như chỉ số căn) phải tự đặt lại line-height, kẻo bị kéo theo.
