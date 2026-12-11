# Mở bản mới cho học sinh + màn chọn khối dạng danh sách

- Người đang làm: Claude · Trạng thái: xong
- Thầy nhắn 11/12: "Mở bản mới cho học sinh đi, có cả trò chơi và bản đồ mới" và "Phần chọn khối chuyển về dạng danh sách".

## Đã làm
- `client/trang-chu.js` + `.css` (thanh dưới 4 mục, Trang chủ danh sách) và `client/thu-thach.js` + `.css` (Thử thách 60 giây) tách khỏi `public/gv.js`, gói thành `public/moi.js` (`scripts/gv-nguon.mjs` `moiNguon`, `scripts/build-app.mjs`). Mọi tài khoản tải lúc đăng nhập (`client/real.js` onLogin → `loadMoi()` trong `client/app.js`; tải lỗi thì vẫn vào app với bản đồ cũ).
- Bỏ điều kiện GV(): `gnavOn`, `trangChu` (trang-chu.js), `ttMo` (thu-thach.js), bóng chat Cherry trong trạm luyện (`BC` trong client/app.js renderQ).
- Phần chỉ thầy vẫn giữ GV(): "+ Dán bài", "✎ Sửa bài", Giao bài/Theo dõi trong Nhiệm vụ (gọi hàm của gv.js).
- trangChu() tải sẵn luyen-tap.js, ca-nhan.js sau 1,5 giây như journey() cũ.
- Màn chọn khối (`grades()` client/app.js, CSS `.ggrid/.gtile` client/app1.css): mỗi khối một hàng (ô số · "Khối N" + số chủ đề · sao), khối của em có nhãn.
- Bản artifact (build-artifact.mjs) chép cả gv lẫn moi vào trang.

## Kiểm tra
`npm test` 429/429; chạy thử cục bộ tài khoản "Học sinh lớp bảy": chọn khối danh sách, Trang chủ danh sách, Thi đấu có Thử thách, vào trạm được, không lỗi console. Ảnh: thư mục dự án `mo-ban-moi/`.

## Việc tiếp theo
Theo dõi góp ý học sinh. Bản đồ cũ (journey) vẫn còn mã, chỉ hiện khi moi.js không tải được.
