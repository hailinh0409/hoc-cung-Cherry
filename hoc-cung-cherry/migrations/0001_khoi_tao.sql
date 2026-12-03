-- Cơ sở dữ liệu Học cùng Cherry trên Cloudflare D1 (SQLite), 03/12/2026: chuyển từ Supabase (Postgres).
-- Cùng tên bảng, tên cột như trước để mã app không phải đổi (lớp nối lib/db/d1.js).
-- Thời gian lưu dạng chữ ISO 8601 (như new Date().toISOString()); đúng/sai lưu 0/1; cột JSON lưu chữ JSON.
-- Chạy: npx wrangler d1 migrations apply cherry --local (trên máy) / --remote (lên Cloudflare).

CREATE TABLE ltt_accounts (
  id TEXT PRIMARY KEY,
  role TEXT NOT NULL CHECK (role IN ('student', 'teacher')),
  username TEXT,                                  -- chỉ giáo viên (đăng nhập bằng tên đăng nhập + mật khẩu)
  name TEXT NOT NULL,
  name_norm TEXT NOT NULL DEFAULT '',             -- tên chuẩn hoá để tìm (lib/accounts.js normName)
  name_plain TEXT NOT NULL DEFAULT '',            -- tên bỏ dấu
  khoi TEXT,
  mon TEXT NOT NULL DEFAULT '["toan"]',           -- JSON: các môn được học
  secret_hash TEXT NOT NULL,
  is_default INTEGER NOT NULL DEFAULT 1,          -- còn mật khẩu mặc định
  reset_req INTEGER NOT NULL DEFAULT 0,           -- học sinh bấm "Quên mật khẩu"
  reset_at TEXT,
  fails INTEGER NOT NULL DEFAULT 0,
  locked_until TEXT,
  active INTEGER NOT NULL DEFAULT 1,
  last_seen TEXT,                                 -- lần cuối hoạt động (ai đang online)
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);
CREATE UNIQUE INDEX ltt_accounts_username ON ltt_accounts (username) WHERE username IS NOT NULL;
CREATE INDEX ltt_accounts_tim ON ltt_accounts (role, active, name_norm);
CREATE INDEX ltt_accounts_tim_khong_dau ON ltt_accounts (role, active, name_plain);

CREATE TABLE ltt_players (
  account_id TEXT PRIMARY KEY REFERENCES ltt_accounts (id) ON DELETE CASCADE,
  data TEXT NOT NULL DEFAULT '{}',                -- JSON: toàn bộ tiến độ của học sinh
  mau INTEGER NOT NULL DEFAULT 0,                 -- dữ liệu mẫu (xoá được ở trang giáo viên)
  saved_at TEXT
);

CREATE TABLE ltt_topics (
  id TEXT PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL DEFAULT '',
  grade TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'draft',
  source TEXT NOT NULL DEFAULT '',                -- nguyên văn LaTeX của bài
  sort INTEGER NOT NULL DEFAULT 0,
  nguon TEXT NOT NULL DEFAULT '',
  phan TEXT,
  chuong TEXT,
  ban_truoc TEXT,                                 -- bản trước lần sửa gần nhất
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);
CREATE INDEX ltt_topics_status ON ltt_topics (status, grade);
-- Như trigger ltt_topics_touch trên Supabase: sửa bài mà quên đặt updated_at thì tự đặt (máy học sinh nhờ cột này biết bài đổi)
CREATE TRIGGER ltt_topics_touch AFTER UPDATE ON ltt_topics
  FOR EACH ROW WHEN NEW.updated_at IS OLD.updated_at
  BEGIN UPDATE ltt_topics SET updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now') WHERE id = NEW.id; END;

CREATE TABLE ltt_assignments (
  id TEXT PRIMARY KEY,
  class TEXT NOT NULL,                            -- khối
  topic_id TEXT NOT NULL REFERENCES ltt_topics (id) ON DELETE CASCADE,
  levels INTEGER NOT NULL DEFAULT 1,
  due_at TEXT,
  note TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

CREATE TABLE ltt_figures (
  hash TEXT PRIMARY KEY,                          -- sha1 của nguyên văn khối TikZ
  tikz TEXT NOT NULL,
  svgz TEXT,                                      -- SVG nén gzip, base64
  error TEXT,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);
CREATE INDEX ltt_figures_updated ON ltt_figures (updated_at);

CREATE TABLE ltt_reports (
  id TEXT PRIMARY KEY,
  account_id TEXT NOT NULL REFERENCES ltt_accounts (id) ON DELETE CASCADE,
  topic_slug TEXT NOT NULL,
  qkey TEXT NOT NULL,
  kind TEXT NOT NULL CHECK (kind IN ('de', 'dapan', 'khac', 'hoi')),
  note TEXT NOT NULL DEFAULT '',
  snap TEXT NOT NULL DEFAULT '{}',                -- JSON: câu hỏi đúng như học sinh thấy
  status TEXT NOT NULL DEFAULT 'moi' CHECK (status IN ('moi', 'xong')),
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  resolved_at TEXT
);
CREATE INDEX ltt_reports_status_idx ON ltt_reports (status, created_at DESC);
CREATE INDEX ltt_reports_account_idx ON ltt_reports (account_id, created_at DESC);

CREATE TABLE ltt_settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL DEFAULT '{}',               -- JSON
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

CREATE TABLE ltt_push_subs (
  endpoint TEXT PRIMARY KEY,
  account_id TEXT NOT NULL REFERENCES ltt_accounts (id) ON DELETE CASCADE,
  sub TEXT NOT NULL,                              -- JSON: PushSubscription
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  last_nhac TEXT
);
CREATE INDEX ltt_push_subs_account ON ltt_push_subs (account_id);
