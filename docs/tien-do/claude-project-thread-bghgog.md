# Tiến độ: Hình minh hoạ trong câu hỏi tự co giãn theo chỗ trống của màn

- Nhánh: `claude/project-thread-bghgog` · PR: (xem PR của nhánh này)
- Người đang làm: Claude · Cập nhật lần cuối: 10/12/2026
- Trạng thái: xong, chờ thầy duyệt

## Bắt đầu từ đâu
Hàm `qFit()` / `qFitAll()` trong `hoc-cung-cherry/client/app.js` (ngay trước `renderQ`). `renderQ` gọi `qFitAll()` ở cuối; cửa sổ đổi cỡ (xoay máy) thì co giãn lại.

## Mục tiêu
Thầy gửi ảnh iPhone: hình TikZ trong câu hỏi chỉ chiếm ~1/3 chiều rộng, còn nhiều chỗ trống, chữ trong hình nhỏ. Thầy: "nghĩ cách để hình minh hoạ được tối đa hoá hiển thị", "co giãn tự động, không phải co giãn theo hệ số cố định".

## Quyết định đã chốt với thầy
- Hình co giãn tự động theo chỗ trống còn lại trên màn, không theo hệ số cố định (10/12/2026).
- Cỡ chữ đề/phương án giữ 20px, không hạ.

## Đã xong (đã commit)
- [x] Trước đây hình trong đề (img.fig) để nguyên cỡ gốc của SVG (~120–160px). Nay: rộng tối đa bằng cột đề, cao tối đa bằng phần màn còn trống sau khi đã đặt đề + phương án + nút Kiểm tra; ít nhất 30% chiều cao màn (đề dài thì cuộn); không phóng quá 3 lần cỡ gốc. Áp dụng chung Trạm, Ôn tập, Thi đấu (cùng `renderQ`).

## Đang làm dở
- không có

## Việc tiếp theo
- Thầy xem trên iPhone câu có hình (Trạm Toán 9 Bài 1). Nếu muốn hình to hơn nữa khi câu dài, có thể hạ mức tối thiểu 30% hoặc cho phóng quá 3 lần.
- Hình trong phương án, Xem lại câu sai, lý thuyết chưa đổi (lý thuyết đã có `lsFitFig` riêng).

## File liên quan
- `AGENTS.md`
- `hoc-cung-cherry/client/app.js`

## Cách kiểm tra
- `node scripts/build-app.mjs`, `npm test`. Ảnh trước/sau chụp bằng Playwright ở 414×860 (iPhone 11), dựng câu bằng `newG`/`renderQ` trên bản `public/app.html` vá tạm.

## Lưu ý cho người tiếp quản
- Khi đã trả lời (G.done) thì không co giãn lại, để hình không nhảy lúc phiếu đúng/sai hiện ra.
