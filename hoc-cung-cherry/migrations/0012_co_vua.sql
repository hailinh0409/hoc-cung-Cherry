-- Cờ vua trong mục Thử thách, hai em chơi qua mạng (thầy yêu cầu 31/12/2026). lib/co-vua.js, app/api/co-vua.
-- Mỗi dòng một ván. Máy chủ chỉ giữ chuỗi nước đi; thế cờ dựng lại từ chuỗi này (lib/co-vua-luat.js).
CREATE TABLE ltt_co_vua (
  id TEXT PRIMARY KEY,
  chu TEXT NOT NULL REFERENCES ltt_accounts (id) ON DELETE CASCADE,   -- em tạo bàn
  khach TEXT,                                                          -- bạn vào bàn (NULL: đang chờ)
  chu_the TEXT,                                                        -- JSON thẻ gọn (biệt danh, ảnh)
  khach_the TEXT,
  tt TEXT NOT NULL DEFAULT 'cho',                                      -- cho | dang | xong | huy
  chu_trang INTEGER NOT NULL DEFAULT 1,                                -- 1: chủ bàn cầm quân trắng
  nuoc TEXT NOT NULL DEFAULT '',                                       -- "e2e4 e7e5 …"
  so INTEGER NOT NULL DEFAULT 0,                                       -- số nước đã đi (khoá chống hai lượt ghi chồng nhau)
  gio_t INTEGER NOT NULL DEFAULT 0,                                    -- đồng hồ còn lại của Trắng, của Đen (ms)
  gio_d INTEGER NOT NULL DEFAULT 0,
  luc TEXT,                                                            -- lúc đồng hồ của bên đang tới lượt bắt đầu chạy
  kq TEXT,                                                             -- chu | khach | hoa
  ly_do TEXT,                                                          -- chieu-het | thua | het-gio | vang | pat | lap | 50 | thieu | dong-y
  hoa_xin TEXT,                                                        -- chu | khach: đang xin hòa
  hoa_so INTEGER NOT NULL DEFAULT -99,                                 -- xin hòa lần cuối ở nước thứ mấy
  moi TEXT,                                                            -- JSON [{id, at}] các bạn đã mời
  rieng TEXT,                                                          -- ván đấu lại: chỉ bạn này vào được
  lai TEXT,                                                            -- ván đấu lại của ván này
  ping_chu TEXT, ping_khach TEXT,                                      -- lần cuối máy mỗi em hỏi bàn cờ
  tao TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);
CREATE INDEX ltt_co_vua_tt ON ltt_co_vua (tt);
CREATE INDEX ltt_co_vua_chu ON ltt_co_vua (chu, tt);
CREATE INDEX ltt_co_vua_khach ON ltt_co_vua (khach, tt);
