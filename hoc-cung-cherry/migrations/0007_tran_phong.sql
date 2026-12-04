-- Trận Thi đấu thuộc phòng Đấu 1–1 nào (null: trận một mình). Nộp bài chỉ tìm phòng khi có, không quét bảng ltt_phong.
ALTER TABLE ltt_tran ADD COLUMN phong TEXT;
