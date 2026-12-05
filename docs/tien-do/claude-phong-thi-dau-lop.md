# Tiến độ: Phòng thi đấu cả lớp do thầy mở (nghiên cứu)

- Nhánh: `claude/phong-thi-dau-lop` · PR: (xem PR nháp cùng tên nhánh)
- Người đang làm: Claude · Cập nhật lần cuối: 05/12/2026
- Trạng thái: xong bản nghiên cứu, chờ thầy chốt các câu ở mục 7 của tài liệu

## Bắt đầu từ đâu
Đọc `docs/thi-dau/phong-lop.md` (thiết kế đầy đủ). Chưa có dòng mã nào. Khi thầy chốt mục 7, làm theo thứ tự mục 8, mỗi bước một PR, dựa trên khuôn `hoc-cung-cherry/lib/phong.js` (Đấu 1–1).

## Mục tiêu
Thầy (05/12/2026): "Thầy giáo sẽ mở phòng thi đấu cho cả lớp, cả lớp vào cùng một phòng thi chung. Tương tự như thi đấu 1-1, khác ở chỗ sẽ tăng số học sinh trong mỗi phòng (tối đa 40). Cách tính điểm tương tự, các em sẽ nộp bài khi hết thời gian hoặc làm xong."

## Quyết định đã chốt với thầy
- Tối đa 40 em một phòng; giáo viên mở phòng; tính điểm như Thi đấu 1–1; nộp khi xong hoặc hết giờ.
- Các câu A–F (mục 7 tài liệu) chưa chốt.

## Đã xong (đã commit)
- [x] Tài liệu nghiên cứu — `docs/thi-dau/phong-lop.md`

## Đang làm dở
- Không có.

## Việc tiếp theo
Thầy trả lời mục 7 (A–F) trong tài liệu; sau đó làm bước 1 của mục 8 (cơ sở dữ liệu `migrations/0010_phong_lop.sql`, `lib/phong-lop.js`, `app/api/phong-lop/route.js`, test).

## Còn lại
- [ ] Bước 1–4 ở mục 8 tài liệu
- [ ] Chạy kiểm tra (AGENTS.md mục 3) ở mỗi PR mã

## File liên quan
- `AGENTS.md`
- `docs/thi-dau/phong-lop.md`
- `hoc-cung-cherry/lib/phong.js`
- `hoc-cung-cherry/lib/thi-dau.js`
- `hoc-cung-cherry/lib/rut-de.js`
- `hoc-cung-cherry/client/dau.js`
- `hoc-cung-cherry/migrations/0005_phong.sql`
- `hoc-cung-cherry/lib/gioi-han.js`

## Cách kiểm tra
Chưa có mã. Bản nghiên cứu chỉ cần thầy đọc.

## Lưu ý cho người tiếp quản
- Không nhét 40 em vào một dòng JSON của `ltt_phong`: nhiều máy cùng ghi sẽ đè nhau. Dùng bảng riêng mỗi em một dòng (mục 4.1).
- Đáp án/lời giải sau khi nộp (PR #110) phải ẩn cho tới khi phòng lớp kết thúc.
- Chưa ghi gì lên cơ sở dữ liệu thật.
