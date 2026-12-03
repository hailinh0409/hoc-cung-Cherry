-- Elo câu hỏi và học sinh (thầy chốt 03/12/2026): chạy ngầm, chỉ giáo viên xem. Tính ở lib/elo.js.
-- Mỗi em chỉ tính LẦN LÀM ĐẦU của mỗi câu (bảng ltt_lam giữ dấu, không tính lại).
CREATE TABLE ltt_q_elo (
  qkey TEXT PRIMARY KEY,                          -- mã câu (lib/latex.js qkeyOf)
  tid TEXT NOT NULL DEFAULT '',                   -- slug bài chứa câu (lần làm gần nhất)
  muc INTEGER NOT NULL DEFAULT 0,                 -- mức thầy gắn (1–4) lúc làm gần nhất; 0: câu trạm/cuối chương không gắn mức
  kieu TEXT NOT NULL DEFAULT '',
  elo REAL NOT NULL,
  n INTEGER NOT NULL DEFAULT 0,                   -- số lượt (lần làm đầu của các em)
  dung REAL NOT NULL DEFAULT 0,                   -- tổng điểm đúng (câu nhiều ý tính phần)
  capnhat TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);
CREATE INDEX ltt_q_elo_tid ON ltt_q_elo (tid);
CREATE TABLE ltt_hs_elo (
  account_id TEXT PRIMARY KEY REFERENCES ltt_accounts (id) ON DELETE CASCADE,
  elo REAL NOT NULL,
  n INTEGER NOT NULL DEFAULT 0,
  dung REAL NOT NULL DEFAULT 0,
  capnhat TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);
CREATE TABLE ltt_lam (
  account_id TEXT NOT NULL REFERENCES ltt_accounts (id) ON DELETE CASCADE,
  qkey TEXT NOT NULL,
  s REAL NOT NULL,
  luc TEXT NOT NULL,
  PRIMARY KEY (account_id, qkey)
) WITHOUT ROWID;
