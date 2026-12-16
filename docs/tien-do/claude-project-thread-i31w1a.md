# Tạm ẩn đáp án Thi đấu với học sinh

- Nhánh: `claude/project-thread-i31w1a` · Người làm: Claude · Trạng thái: xong, chờ thầy duyệt

## Mục tiêu
Thầy chốt 16/12/2026: TẠM THỜI học sinh không xem được đáp án, lời giải ở Thi đấu, chỉ thấy câu mình đúng hay sai (tránh chép cho bạn).

## Đã làm
- `client/xem-lai.js`: cờ `TD_AN_DA=true` và hàm `moDA()`. Màn Xem lại bài làm (Thi đấu đơn, Thăng hạng, Đấu 1–1, Thi đấu lớp) và câu Thi đấu đã lưu (Làm lại câu sai › Đã lưu) không hiện "Đáp án đúng" và "Lời giải" cho học sinh; vẫn hiện Đúng/Sai/Đúng một phần, phương án em chọn, nút Lưu câu và Hỏi thầy.
- Tài khoản giáo viên vẫn xem đầy đủ.
- Trong trận vốn đã không hiện đáp án (rankAnswered), không đổi.

## Bắt đầu từ đâu / Việc tiếp theo
- Mở lại cho học sinh: đổi `TD_AN_DA` thành `false` ở đầu `client/xem-lai.js`, chạy `node scripts/build-app.mjs`, commit. Câu đã lưu trong lúc ẩn vẫn giữ cờ `mo`, nên mở lại là hiện đáp án.
- Chưa bịt: máy học sinh vẫn tải đủ đề kèm đáp án (lỗ 4 trong ghi chú chống thuộc đáp án); em rành kĩ thuật có thể đọc được. Cần máy chủ gửi đề không đáp án, việc lớn.

## Kiểm tra
`npm test` 475/475 đạt; thử hàm `xemTd` trên Node: học sinh không có "Đáp án đúng", giáo viên có.
