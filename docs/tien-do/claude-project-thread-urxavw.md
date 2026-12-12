# Tiến độ: Đố IQ trong Thử thách (nhánh claude/project-thread-urxavw)

Thầy yêu cầu 12/12/2026: trò đố kiểu IQ (hình khác loại, hình tiếp theo, số khác/theo quy luật, hệ thức khác/theo quy luật), không quá đánh đố.
Nguyên tắc thầy chốt 12/12: kiến thức không vượt chương trình (lớp 9 dùng kiến thức lớp 6–9, lớp 7 dùng 6–7); chấm điểm theo cả số câu đúng và thời gian; kỷ lục của em + top 10 mọi thời gian như Nối nhanh.
Bản chơi thử (ngoài app): https://claude.ai/artifact/N9yjw2STgVphiAtSt62Ls8

Thầy chốt thêm 12/12: điểm hiện theo thang tham chiếu IQ (100 ± 15, chặn 55–145) nhưng chỉ gọi là "Điểm", không nói là điểm IQ.

- [x] client/do-iq.js (+ do-iq.css): bộ sinh câu 6 dạng, mỗi mẫu gắn [khối, chương], lượt 10 câu, độ khó cùng một đường cho mọi em
- [x] client/thu-thach.js: thêm trò `iq` (gv:1, chỉ giáo viên thấy), điểm thô = đúng 100, ≤ 5 giây +50, ≤ 10 giây +25 (thầy dặn rõ ràng, công bằng), đổi sang thang 100 ± 15 (IQ_CHUAN)
- [x] lib/xep-hang.js: thêm `iq` vào TT_TRO cho top 10 mọi thời gian
- [x] tests/do-iq.test.mjs; dựng lại public/moi.js; chụp ảnh điện thoại (project files tro-logic/anh/)
- [x] Chống lặp: máy nhớ 1000 câu gần nhất (localStorage iq-gap-<id>); đo 300 lượt: không lặp trong 40 lượt gần nhất, lặp ~3% về sau
- [x] Thầy chốt 12/12 (chống cày): Điểm xếp hạng = trung bình 5 lượt gần nhất (cần ít nhất 3 lượt), không phải lượt cao nhất; sai chỉ tô đáp án đúng, không hiện quy luật
- [ ] Thầy chơi thử trên app, chốt mở cho học sinh (bỏ gv:1)
- [ ] Đủ dữ liệu thì tính lại μ, σ theo khối từ P.tt.iqr
