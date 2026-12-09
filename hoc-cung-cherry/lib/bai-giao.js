// Bài thầy giao dùng chung cho máy học sinh (client/app.js hwLeft) và máy chủ (lib/khoa-thi-dau.js).
import { CV_GIAO_NGAY } from './cherry-vang.js';

// Còn bài thầy giao chưa làm thì chưa được Thi đấu (thầy chốt 09/12/2026). Bài quá hạn lâu thì thôi khoá, để em vào lớp
// muộn hay quên một bài cũ không bị khoá mãi: quá hạn hơn GIAO_KHOA_NGAY ngày thì không tính nữa (bài vẫn nằm trong
// Bài thầy giao). Bài không hạn: coi hạn là lúc giao + CV_GIAO_NGAY ngày (như thưởng Cherry vàng).
export const GIAO_KHOA_NGAY = 14;
export const giaoKhoa = (a, now) => (a.due ? Date.parse(a.due) : Date.parse(a.created || 0) + CV_GIAO_NGAY * 864e5) + GIAO_KHOA_NGAY * 864e5 > now;
