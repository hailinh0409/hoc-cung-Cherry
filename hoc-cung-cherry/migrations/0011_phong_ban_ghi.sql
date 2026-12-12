-- Đấu 1–1 với bản ghi trận (thầy chốt 12/12/2026): phòng chờ lâu không ai vào thì chủ phòng đấu với bản ghi một trận thật
-- của bạn cùng khối, gần sức (lib/phong.js ghepBanGhi). JSON {tran, ai, kq: {score, nOk, n, giay}}; NULL: đấu với bạn thật.
-- Chỉ giữ kết quả gộp của bản ghi: đáp án từng câu không bao giờ gửi xuống máy em.
ALTER TABLE ltt_phong ADD COLUMN ghi TEXT;
