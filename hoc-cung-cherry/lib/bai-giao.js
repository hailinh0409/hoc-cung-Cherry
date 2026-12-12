// Bài thầy giao còn tính là "đang nhắc" trên máy học sinh (client/app.js hwLeft: nhắc hạn nộp).
// Từ 12/12/2026 bài giao KHÔNG còn khoá Thi đấu/Thử thách (thầy bỏ khoá thêm ở PR #156).
import { CV_GIAO_NGAY } from './cherry-vang.js';

// Bài quá hạn hơn GIAO_KHOA_NGAY ngày thì thôi nhắc (bài vẫn nằm trong Bài thầy giao).
// Bài không hạn: coi hạn là lúc giao + CV_GIAO_NGAY ngày (như thưởng Cherry vàng).
export const GIAO_KHOA_NGAY = 14;
export const giaoKhoa = (a, now) => (a.due ? Date.parse(a.due) : Date.parse(a.created || 0) + CV_GIAO_NGAY * 864e5) + GIAO_KHOA_NGAY * 864e5 > now;
