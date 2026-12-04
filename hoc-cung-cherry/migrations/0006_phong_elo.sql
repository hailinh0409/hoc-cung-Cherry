-- Đấu 1–1 (thầy chốt 04/12/2026): độ khó trận và ghép phòng theo Elo ngầm của hai em (chỉ máy chủ biết, học sinh không thấy)
ALTER TABLE ltt_phong ADD COLUMN chu_elo REAL;
ALTER TABLE ltt_phong ADD COLUMN khach_elo REAL;
