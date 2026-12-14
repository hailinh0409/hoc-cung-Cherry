// Bài giao theo môn (thầy chốt 14/12/2026): bài Toán chỉ áp cho em học Toán, bài Anh chỉ cho em học Anh.
// Môn của bài: chủ đề phan 'anh' là Anh, còn lại là Toán. Tài khoản chưa ghi môn coi là Toán.
export const monBai = phan => (phan === 'anh' ? 'anh' : 'toan');
export const monHs = acc => {
  let m = acc?.mon;
  if (typeof m === 'string') { try { m = JSON.parse(m); } catch { m = [m]; } }
  return Array.isArray(m) && m.length ? m : ['toan'];
};
export const hocMon = (acc, mon) => monHs(acc).includes(mon);
