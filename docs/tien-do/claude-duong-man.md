# Tiến độ: claude/duong-man (màn nhỏ micro learning)

- [x] lib/latex.js: `\mannho{tên}` trong trạm luyện (q.man, tr.mans), `chiaMan(tr)` thêm màn ⚡ Trộn nhanh trước màn 🏆.
- [x] k9-b2.tex chia màn nhỏ (3 trạm × 5–6 màn).
- [x] client/duong-man.js + .css (ghép vào public/moi.js): trang bài một trang, tổng kết màn, tổng kết trạm, thẻ trạm tiếp.
- [x] client/app.js: startLevel(i, ph, mn), finish() gọi manKet; trang-chu.js: bấm bài mở trang mới khi bài có màn nhỏ.
- [x] tests/tram-luyen.test.mjs: kiểm \mannho và chiaMan.
- [ ] Thầy dán k9-b2 mới, chơi thử. Mở cho học sinh: bỏ GV() ở bmtCo (duong-man.js) và manCua (app.js).
- [x] 11/12 thầy chọn màn kĩ năng 7–8 câu: k9-b2 thêm 31 câu (mỗi màn kĩ năng 7 câu), máy kiểm nhắc 6–8 câu/màn (màn 🏆 3–8).
- [ ] Còn để sau: quả thưởng cho mỗi màn (hiện chỉ thưởng khi qua trạm).
- [x] 11/12 thầy chốt sao theo tỉ lệ câu đúng (100% 3, >80% 2, 50–80% 1, <50% qua 0 sao), áp cho mọi trạm luyện, phần, màn nhỏ; phiếu màn có nút Làm lại khi chưa đủ 3 sao (nhánh claude/sao-ti-le).
