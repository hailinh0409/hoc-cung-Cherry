# Tiến độ: Thanh dưới 4 mục và Trang chủ dạng lưới (bản thử chỉ giáo viên)

- Nhánh: `claude/project-thread-056pzl` · PR: (xem PR nháp của nhánh)
- Người đang làm: Claude · Cập nhật lần cuối: 10/12/2026
- Trạng thái: xong bản thử, chờ thầy duyệt trên tài khoản giáo viên

## Bắt đầu từ đâu
Toàn bộ mã mới ở `hoc-cung-cherry/client/trang-chu.js` + `trang-chu.css`, được ghép vào `public/gv.js` (chỉ tải khi giáo viên đăng nhập) qua `scripts/gv-nguon.mjs`. App học sinh chỉ có 2 dòng móc trong `client/app.js` (`show` gọi `gnavOn`, `journey` gọi `trangChu`), cả hai không làm gì khi chưa tải gv.js. Chạy thử: AGENTS.md mục 3, đăng nhập `thaylinh` / `matkhau123`, Toán → Khối 7.

## Mục tiêu (thầy yêu cầu 10/12/2026)
1. Thanh công cụ dưới cùng giữ cố định. Chỉ ẩn khi bắt đầu vào bài làm.
2. Thanh có 4 mục: Trang chủ, Nhiệm vụ, Thi đấu, Luyện tập.
3. Bấm icon là vào trang tương ứng luôn (không popup). Chỉ Luyện tập hiện popup để chọn mục.
4. Trang chủ là các trạm kĩ năng, chuyển từ bản đồ sang dạng lưới, phân rõ Hình học và Đại số, hai phần chạy song song.
5. Mọi thay đổi hiện chỉ ở trang giáo viên.

## Quyết định đã chốt với thầy (từ trước, áp vào bố cục)
- Game hoá, ít chữ; không lướt ngang, không thư mục; mỗi mạch là một trang cuộn dọc hiện mọi chủ đề, bài, trạm (dải màu đầu chủ đề + hàng ô vuông trạm + rương). Không nhái Duolingo.
- Ô trạm chỉ có số; bấm ô hiện hộp giữa màn (tên trạm + sao + "Vào học"), bấm ra ngoài thì tắt.
- Thầy đồng ý (10/12, sau khi xem ảnh): Thống kê & Xác suất nằm trong mạch Đại số; Giao bài và Theo dõi chuyển vào trang Nhiệm vụ; ẩn thanh Học | Cá nhân cũ, vào Trang cá nhân bằng cách chạm ảnh đại diện.
- Nút đóng/quay lại có `aria-label` "Đóng…"/"Quay lại" để nút Back Android tự nhận (PR #153).

## Đã xong (đã commit)
- [x] Thanh dưới `#gnav` (Trang chủ · Nhiệm vụ · Thi đấu · Luyện tập): một phần tử, mỗi lần `show()` chuyển vào cuối màn đang mở. Hiện ở các màn trong `GN_HIEN`; ẩn ở màn làm bài (`play`), trạm/lý thuyết (`theory`), tự luận (`tlde`), đấu 1–1 (`dau`).
- [x] Thanh Học | Cá nhân cũ ẩn với giáo viên; chạm ảnh đại diện ở thanh trên để vào Trang cá nhân (Đăng xuất nằm trong Hồ sơ).
- [x] Trang chủ: `trangChu()` thay bản đồ khi là giáo viên. Hai thẻ màu Đại số (xanh dương, x²) / Hình học (xanh lá, tam giác + tròn), nhớ thẻ đã chọn theo khối. Thống kê & Xác suất nằm trong mạch Đại số (dải màu cam). Dải "Học kì II" ở chủ đề đầu tiên sau mốc của mỗi mạch.
- [x] Trạm mở theo thứ tự TRONG từng mạch (danh sách `TC_DS[mạch]` đưa vào `topicOpen`/`tramOpen`), nên hai mạch học song song. Giáo viên thấy mọi trạm mở như cũ.
- [x] Hộp giữa màn khi bấm ô (`tcHop`): Trạm i/n, tên, sao, "Vào học"; giáo viên có thêm "Sửa câu hỏi" (mở `tOpts`, trong đó có Dán bản thử).
- [x] Trang Nhiệm vụ (`nhiemVu`, màn mới `#nvu`): giáo viên có ô Giao bài, Theo dõi (trước nằm ở thanh dưới bản đồ) và bản xem "Học sinh thấy" của Nhiệm vụ hôm nay.
- [x] Luyện tập: bảng chọn bật lên từ thanh dưới (`ltPanel`/`bindLuyen` của `public/luyen-tap.js`; `bindLuyen` nhận thêm `#gnav [data-lt]`).

## Làm gọn (nhánh claude/trang-chu-gon, 10/12)
- Thầy xem trên điện thoại chê "rối mắt". Em làm 3 bản (A gọn, B liền mạch, C bảng bài), thầy chọn **B liền mạch**: bỏ khung chủ đề; tiêu đề chủ đề là một dòng (ô số màu + tên + sao + Sổ tay); cả chủ đề là một lưới 6 cột ô số đánh LIÊN TỤC, không ghi tên bài (tên bài hiện trong hộp khi bấm ô, dòng "Tên bài · Trạm i/n"); cuối lưới: ô Tự luận, ô Ôn chủ đề, một rương chủ đề. Không còn rương từng bài. Ô "+ Dán bài" của thầy vẫn nằm trong lưới, không chiếm số.
- Phông Baloo 2 cho Trang chủ, hộp ô và thanh dưới (thầy chốt 10/12: giao diện Baloo 2, chỉ câu hỏi LM Sans; phần còn lại của app đổi ở luồng khác).
- Ảnh: /mnt/project-files/trang-chu-luoi/lien-mach-*.png.

## Lối dán bài trên Trang chủ (nhánh claude/trang-chu-dan-bai, 10/12)
- Thầy hỏi dán bài luyện theo trạm ở đâu khi lưới không còn tên bài. Lối vẫn có: bấm một ô bất kì của bài → hộp giữa màn → nút đổi tên thành "✎ Sửa bài · Dán bản mới" → bảng cài đặt bài có "Dán bản mới (thay bài đang học)". Bài chưa có nội dung: ô "+" nét đứt vàng → Dán bài mới.

## Đường uốn lượn (nhánh claude/trang-chu-duong, 10/12)
- Thầy thấy lưới liền mạch "thiếu hấp dẫn"; em làm 3 ảnh thử (/mnt/project-files/trang-chu-luoi/hap-dan-*.png), thầy chọn **2: đường uốn lượn**.
- Mỗi chủ đề một con đường ngoằn ngoèo 4 ô một hàng (`tcDuong`, toạ độ tính theo bề rộng khung), ô số liên tục; ô xong tô màu + sao, ô đang học sáng + nhún + Cherry đứng cạnh, ô chưa mở mờ + khoá; rương bài nằm ngay sau trạm cuối của bài (giữa đường); cuối đường: Tự luận, Ôn chủ đề.
- Dòng mục tiêu "Hôm nay: 2 trạm" (`tcHomNay`: đếm P.pt có ngày hôm nay; chưa có thưởng khi đủ). Chưa làm: dấu ⚔ "kĩ năng hay sai trong Thi đấu" (cần nối câu Thi đấu với trạm theo nhãn kn).

## Một đường liền cả mạch (nhánh claude/trang-chu-lien, 10/12)
- Thầy: nối liền các trạm của các chủ đề thành một đường; bỏ Tự luận và Ôn chủ đề hoặc để rương to sau phần ôn tập cuối phần. Em làm: cả mạch một con đường (`tcDuong(items)`, tiêu đề chủ đề là dải chen giữa đường, đường chạy ngầm phía sau); bỏ nút Tự luận; giữ rương sau mỗi bài (thầy nhắc lại 10/12: sau mỗi bài cũng cần rương; bài có trạm rương trộn thì dùng luôn ô đó); cuối mỗi chủ đề một rương to, bấm vào Ôn chủ đề nếu chủ đề có (ccMo), không có thì nhắc qua hết trạm. Số ô đếm lại từ 1 ở mỗi chủ đề.

## Việc tiếp theo
- Thầy duyệt trên điện thoại (tài khoản giáo viên). Khi chốt cho học sinh: bỏ điều kiện `GV()` trong `gnavOn` và `trangChu`, chuyển hai file sang gói chung của app (app.html đang sát trần ~999/1006 KB: nên tách thành file tải khi cần như `public/luyen-tap.js`, không nhét vào app.html), trang Nhiệm vụ của học sinh thêm thẻ Thử thách cả khối (đã có sẵn nhánh `mine`).
- Có thể bỏ bản đồ cũ (`journey` phần vẽ đảo, `tramRows`, `planRows`) sau khi học sinh chuyển hẳn.

## Còn lại
- [x] Chạy kiểm tra (AGENTS.md mục 3): `npm test` 405/405 đạt; dựng `build:cf` được; chạy thử cục bộ 390×844.

## File liên quan
- `AGENTS.md`
- `hoc-cung-cherry/client/trang-chu.js`
- `hoc-cung-cherry/client/trang-chu.css`
- `hoc-cung-cherry/scripts/gv-nguon.mjs`
- `hoc-cung-cherry/client/app.js` (hàm `show`, `journey`, `jdock`)
- `hoc-cung-cherry/client/luyen-tap.js` (`bindLuyen`)
- `hoc-cung-cherry/client/tram.js` (`tramOpen`, `tramTen`, `startTram`)

## Cách kiểm tra
Đăng nhập `thaylinh`/`matkhau123` → Toán → Khối 7: thấy thanh 4 mục và lưới Đại số; bấm thẻ Hình học; bấm ô 1 → hộp giữa màn → Vào học (thanh dưới biến mất trong trạm) → Back về lại lưới. Bấm Nhiệm vụ, Thi đấu (vào thẳng trang), Luyện tập (bảng bật lên, × hoặc Back để đóng). Đăng nhập học sinh ("Học sinh lớp bảy"/1234): mọi thứ như cũ (bản đồ, thanh Học | Cá nhân).

## Lưu ý cho người tiếp quản
- CSS trong `#journey .jpanel` (jbar.css) có độ ưu tiên id: bảng Luyện tập của thanh mới phải dùng `#gnav .jpanel`.
- Ô trạm dùng `aspect-ratio`; máy cũ không có thì dựa vào `min-height:48px`.
- Không ghi gì lên D1 thật.

## Một rương lớn cuối chủ đề (10/12)
- Thầy: bài cuối của phần có rương nhỏ rồi lại thêm rương lớn, chỉ cần 1 rương lớn.
- trang-chu.js: bài cuối chủ đề không vẽ "Rương bài"; nếu bài cuối có `\ruong` thì ô đó vẽ thành rương to (bấm vào trạm) và không vẽ thêm rương to Ôn chủ đề. Bỏ rương `.tc-cuoi` ở cuối cả mạch (đứng ngay sau rương to chủ đề cuối).
- Luật khung (tram-luyen.md, khung-tram/README.md): bài cuối chương không soạn `\ruong`, Ôn chủ đề thay.

## Trang chủ dạng danh sách (10/12 tối)
- Thầy gửi ảnh so với Duolingo: Cherry rối mắt; làm 3 ảnh thử (toi-gian-1..4.png ở project files), thầy chọn DẠNG DANH SÁCH, dặn đừng giống Duolingo quá.
- trang-chu.js: bỏ đường uốn lượn (tcDuong, dòng "Hôm nay: 2 trạm", ô số). Cây Chủ đề → Bài → Trạm:
  - nút gạt Đại số | Hình học dính trên; mỗi chủ đề một thanh màu dính (sao, Sổ tay, ≡ mở danh sách chủ đề để nhảy tới);
  - mỗi bài một hàng: "Bài n" + tên, chấm tiến độ từng trạm, rương bài (bài cuối chủ đề không có); bài đang học mở to có nút "Học tiếp" (vào thẳng trạm đang học);
  - bấm hàng: bảng các trạm (tên, sao), bấm trạm là vào; giáo viên có "✎ Sửa bài · Dán bản mới";
  - cuối chủ đề hàng "Ôn chủ đề" có cúp (mở Ôn chủ đề nếu có).
- trang-chu.css viết lại, bỏ quy tắc lưới/đường cũ.
