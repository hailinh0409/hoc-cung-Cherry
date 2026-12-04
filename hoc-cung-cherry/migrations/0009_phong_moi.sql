-- Đấu 1–1: chủ phòng mời bạn vào trận (04/12/2026). JSON [{id, at}] các bạn đã được mời; bạn được mời thấy phòng ở đầu sảnh,
-- vào được dù Elo chênh nhiều (lib/phong.js moiBan).
ALTER TABLE ltt_phong ADD COLUMN moi TEXT;
