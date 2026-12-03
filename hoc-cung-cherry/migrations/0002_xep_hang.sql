-- Bảng xếp hạng, bạn bè gọn nhẹ (03/12/2026): trước đây mỗi lần đồng bộ gửi hồ sơ của MỌI học sinh về máy
-- (chậm khi đông, lộ thông tin khi mở cho học sinh ngoài CLB). Nay máy chủ chọn sẵn top 50, bạn bè; chi tiết tải khi mở.
-- Các cột dưới đây chép từ cột data mỗi lần lưu (lib/xep-hang.js cotXepHang); "the" NULL = chưa tính, máy chủ tự bù.

ALTER TABLE ltt_players ADD COLUMN khoi TEXT;
ALTER TABLE ltt_players ADD COLUMN xp INTEGER NOT NULL DEFAULT 0;
ALTER TABLE ltt_players ADD COLUMN lp INTEGER NOT NULL DEFAULT 0;
ALTER TABLE ltt_players ADD COLUMN tier INTEGER NOT NULL DEFAULT 0;
ALTER TABLE ltt_players ADD COLUMN season TEXT NOT NULL DEFAULT '';
ALTER TABLE ltt_players ADD COLUMN tran INTEGER NOT NULL DEFAULT 0;      -- số trận thi đấu
ALTER TABLE ltt_players ADD COLUMN pd INTEGER NOT NULL DEFAULT 0;        -- điểm phong độ (Thách Đấu)
ALTER TABLE ltt_players ADD COLUMN pd_ok INTEGER NOT NULL DEFAULT 0;     -- đủ số trận để xếp theo phong độ
ALTER TABLE ltt_players ADD COLUMN wk_w TEXT NOT NULL DEFAULT '';        -- tuần (thứ Hai) của wk_xp, wk_c
ALTER TABLE ltt_players ADD COLUMN wk_xp INTEGER NOT NULL DEFAULT 0;
ALTER TABLE ltt_players ADD COLUMN wk_c INTEGER NOT NULL DEFAULT 0;
ALTER TABLE ltt_players ADD COLUMN tim TEXT NOT NULL DEFAULT '';         -- tên + nickname bỏ dấu, để tìm bạn
ALTER TABLE ltt_players ADD COLUMN the TEXT;                             -- JSON: thẻ gọn (tên, ảnh, bậc, tuần…)

CREATE INDEX ltt_players_tuan_khoi ON ltt_players (khoi, wk_w, wk_xp);
CREATE INDEX ltt_players_tuan ON ltt_players (wk_w, wk_xp);
CREATE INDEX ltt_players_khoi_xp ON ltt_players (khoi, xp);
CREATE INDEX ltt_players_chua_the ON ltt_players (account_id) WHERE the IS NULL;

-- Ai theo dõi ai (chép từ data.follow khi lưu): tìm "người theo dõi em" không phải đọc hồ sơ mọi học sinh
CREATE TABLE ltt_follows (
  nguoi TEXT NOT NULL REFERENCES ltt_accounts (id) ON DELETE CASCADE,  -- người bấm theo dõi
  theo TEXT NOT NULL,                                                  -- người được theo dõi
  luc TEXT,                                                            -- lúc bấm
  PRIMARY KEY (nguoi, theo)
);
CREATE INDEX ltt_follows_theo ON ltt_follows (theo);
