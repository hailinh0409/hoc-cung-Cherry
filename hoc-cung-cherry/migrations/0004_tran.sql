-- Thi đấu chấm trên máy chủ (thầy chọn "Mức 1", 04/12/2026): lib/thi-dau.js, app/api/tran/*.
-- Mỗi trận/bài kiểm tra thăng hạng là một dòng: máy chủ giữ câu + mầm số, giờ bắt đầu; nộp bài thì máy chủ tự chấm.
CREATE TABLE ltt_tran (
  id TEXT PRIMARY KEY,
  account_id TEXT NOT NULL REFERENCES ltt_accounts (id) ON DELETE CASCADE,
  kind TEXT NOT NULL,                              -- 'rank' (trận thường) | 'promo' (bài kiểm tra thăng hạng)
  tier INTEGER NOT NULL DEFAULT 0,                 -- bậc lúc bắt đầu
  promo_to INTEGER,                                -- promo: bậc sắp lên
  qs TEXT NOT NULL,                                -- JSON [{tid, key, seed, level, type}]
  tot INTEGER NOT NULL,                            -- thời gian cả trận (giây)
  started_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  done INTEGER NOT NULL DEFAULT 0,
  result TEXT                                      -- JSON kết quả máy chủ chấm
);
CREATE INDEX ltt_tran_mo ON ltt_tran (account_id, done);
