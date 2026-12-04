-- Đấu 1–1 (thầy chốt 04/12/2026): một em tạo phòng, một bạn cùng khối chạm vào là vào phòng; không ghép tự động.
-- Mỗi em làm bài như trận Thi đấu riêng (một dòng ltt_tran, máy chủ chấm, điểm bậc + Quả Cherry vàng theo bài của riêng em).
-- Phòng chỉ giữ: hai em, bộ câu chung, giờ bắt đầu, ai đã nộp, ai thắng. lib/phong.js, app/api/phong.
CREATE TABLE ltt_phong (
  id TEXT PRIMARY KEY,
  khoi TEXT NOT NULL,
  chu TEXT NOT NULL REFERENCES ltt_accounts (id) ON DELETE CASCADE,   -- em tạo phòng
  khach TEXT,                                                          -- bạn vào phòng (NULL: đang chờ)
  chu_the TEXT,                                                        -- JSON thẻ gọn (tên, ảnh, bậc) để vẽ phòng
  khach_the TEXT,
  tt TEXT NOT NULL DEFAULT 'cho',                                      -- cho | dang | xong | huy
  mix TEXT,                                                            -- JSON số câu mỗi mức của trận
  qs TEXT,                                                             -- JSON [{tid, key}] bộ câu chung
  bat_dau TEXT,                                                        -- giờ phát câu (bấm Bắt đầu + 5 giây đếm ngược)
  tran_chu TEXT, tran_khach TEXT,                                      -- ltt_tran của mỗi em
  kq_chu TEXT, kq_khach TEXT,                                          -- JSON {score, nOk, n, giay} khi đã nộp
  thang TEXT,                                                          -- chu | khach | hoa
  ping_chu TEXT, ping_khach TEXT,                                      -- lần cuối máy mỗi em hỏi phòng
  tao TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);
CREATE INDEX ltt_phong_sanh ON ltt_phong (khoi, tt);
CREATE INDEX ltt_phong_chu ON ltt_phong (chu, tt);
CREATE INDEX ltt_phong_khach ON ltt_phong (khach, tt);
