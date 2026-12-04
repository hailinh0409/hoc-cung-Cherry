-- Mục lục kho Thi đấu (04/12/2026, lib/rut-de.js khoKhoi): mỗi chủ đề một dòng gọn [mã câu, mức, dạng, có tham số],
-- máy chủ mới khởi động khỏi phải tải toàn văn mọi bài của khối (vài chục KB mỗi bài) chỉ để rút đề.
-- updated_at trùng ltt_topics.updated_at của lần sửa đã đọc; bài sửa thì dòng được ghi lại.
CREATE TABLE ltt_kho (
  slug TEXT PRIMARY KEY,
  updated_at TEXT,
  cau TEXT NOT NULL DEFAULT '[]'
);
-- Trang giáo viên: đếm số em đang thi đấu, số cặp đang đối kháng (app/api/admin/dang-thi)
CREATE INDEX ltt_tran_dang ON ltt_tran (done, started_at);
CREATE INDEX ltt_phong_tt ON ltt_phong (tt, bat_dau);
