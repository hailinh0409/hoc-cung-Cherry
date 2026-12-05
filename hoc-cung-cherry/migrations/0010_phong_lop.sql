-- Phòng thi đấu cả lớp do thầy mở (thầy chốt 05/12/2026; docs/thi-dau/phong-lop.md, lib/phong-lop.js, app/api/phong-lop).
-- Thầy mở phòng cho một khối (tuỳ chọn mật khẩu), tối đa 40 em vào, cả phòng làm chung một bộ câu.
-- Mỗi em một dòng ở ltt_phong_lop_hs: 40 máy cùng ghi một dòng JSON sẽ đè mất lượt ghi của nhau.
CREATE TABLE ltt_phong_lop (
  id TEXT PRIMARY KEY,
  khoi TEXT NOT NULL,
  gv TEXT NOT NULL REFERENCES ltt_accounts (id) ON DELETE CASCADE,   -- giáo viên mở phòng
  mk TEXT,                                                            -- mật khẩu phòng (NULL: không cần)
  muc INTEGER,                                                        -- mức đề thầy chọn (bậc 0..7); NULL: tự động theo lớp
  tt TEXT NOT NULL DEFAULT 'cho',                                     -- cho | dang | xong | huy
  mix TEXT, qs TEXT,                                                  -- JSON: số câu mỗi mức; bộ câu chung [{tid, key}]
  tot INTEGER,                                                        -- giây: giờ cả trận
  bat_dau TEXT,                                                       -- giờ phát câu (bấm Bắt đầu + đếm ngược)
  han TEXT,                                                           -- hạn làm bài chung (thầy Kết thúc ngay thì dời về lúc đó)
  dong TEXT,                                                          -- sau mốc này máy chủ chốt kết quả dù còn em chưa nộp
  ping_gv TEXT,
  tao TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);
CREATE INDEX ltt_phong_lop_khoi ON ltt_phong_lop (khoi, tt);
CREATE INDEX ltt_phong_lop_gv ON ltt_phong_lop (gv, tt);

CREATE TABLE ltt_phong_lop_hs (
  phong TEXT NOT NULL REFERENCES ltt_phong_lop (id) ON DELETE CASCADE,
  account_id TEXT NOT NULL REFERENCES ltt_accounts (id) ON DELETE CASCADE,
  the TEXT,                                                           -- JSON thẻ gọn (biệt danh, ảnh, bậc)
  elo REAL,
  vao TEXT NOT NULL,                                                  -- lúc vào phòng
  ping TEXT,                                                          -- lần cuối máy em hỏi phòng (lúc chờ)
  tran TEXT,                                                          -- ltt_tran của em
  kq TEXT,                                                            -- JSON {score, nOk, n, giay, bo} khi đã nộp
  hang INTEGER,                                                       -- hạng, ghi khi chốt kết quả
  PRIMARY KEY (phong, account_id)
);
CREATE INDEX ltt_phong_lop_hs_em ON ltt_phong_lop_hs (account_id);

-- Trận Thi đấu thuộc phòng lớp nào (null: không thuộc)
ALTER TABLE ltt_tran ADD COLUMN phong_lop TEXT;
