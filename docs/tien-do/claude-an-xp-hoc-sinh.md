# Tiến độ: Ẩn XP với học sinh

- Nhánh: `claude/an-xp-hoc-sinh` · Người làm: Claude · 11/12/2026
- Trạng thái: xong, chờ gộp

## Bắt đầu từ đâu
Chỉ sửa chữ hiện ra, không đổi cách tính: XP vẫn cộng ngầm (`addXP`), chỉ không hiện cho học sinh.

## Mục tiêu
Thầy (11/12): "Thống kê nào không cần thiết thì ẩn đi, XP là không cần thiết vì học sinh ít quan tâm." Thầy chốt không gộp Sao với Quả.

## Đã xong
- Thanh trên: bỏ "Cấp n" và thanh XP, chỉ còn avatar, Quả, chuỗi ngày (client/app.js ubar, client/app2.css .ubar .me).
- Hồ sơ: bỏ ô XP · cấp (client/ca-nhan.js).
- Nhiệm vụ: nút "+30 XP" → "Nhận"; rương nhiệm vụ, rương Tự luận, rương bài chỉ ghi quả.
- Bảng "Tiến bộ tuần" xếp theo số câu đúng trong tuần (hiện "n câu"), không theo XP.
- Thi đấu: nhãn "Ôn, chỉ tính XP" → "Ôn, không tính điểm".
- Bậc thang lý thuyết: bỏ dòng "+n XP".

## Việc tiếp theo
Không có. (Thành tích "Bền bỉ", leo cấp… vẫn tính XP ngầm; nếu thầy muốn bỏ hẳn XP thì làm việc riêng.)
