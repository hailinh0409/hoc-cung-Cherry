// Câu có tham số "yếu" trong Thi đấu (thầy chốt 11/12/2026, docs/thi-dau/luat.md mục 1): đổi số mà vẫn học thuộc được, nên
// máy chủ xử lý như câu cố định (đã gặp hoặc đã luyện thì chỉ tính XP). Hai loại:
// - đáp án không đổi theo số: Đúng/Sai lúc nào cũng cùng một mẫu (vd Đ Đ S S), chọn đáp án lúc nào cũng cùng một chữ
//   ("hợp số"), điền lúc nào cũng cùng một số, ghép cặp lúc nào cũng cùng các cặp;
// - ít bộ số: dựng THU lần chỉ ra không quá IT_BO đề khác nhau (tính cả phương án) (em làm vài lượt là thuộc hết các bộ).
// Chỉ máy chủ dùng (lib/rut-de.js mucLuc, lib/thi-dau.js taoTran); máy học sinh không tải file này.
import { instantiate, seeded } from './params.js';

export const THU = 24;   // số lần dựng thử mỗi câu (mầm cố định, kết quả luôn như nhau)
export const IT_BO = 6;  // không quá 6 đề khác nhau thì tính là ít bộ số

const dapAn = q => {
  if (q.type === 'ex') return (q.opts || []).filter(o => o.ok).map(o => o.t).join('\u0001');
  if (q.type === 'extf') return (q.items || []).map(i => (i.ok ? 1 : 0)).join('');
  if (q.type === 'exfb') return (q.ans || []).map(String).join('\u0001');
  if (q.type === 'exmatch') return (q.pairs || []).map(p => p[0] + '\u0002' + p[1]).join('\u0001');
  return '';
};

// Cả đề lẫn các phương án / ý / cặp: hai bộ số cùng đề nhưng khác phương án vẫn là hai đề khác nhau
const deCua = r => [r.stem, ...(r.opts || []).map(o => o.t), ...(r.items || []).map(o => o.t), ...(r.pairs || []).flat()].join('\u0001');

const NHO = new WeakMap();
export function thamSoYeu(q) {
  if (!q || !q.params) return false;
  if (NHO.has(q)) return NHO.get(q);
  const de = new Set(), da = new Set();
  for (let i = 1; i <= THU; i++) {
    try { const r = instantiate(q, seeded(Math.imul(i, 2654435761) >>> 0)); de.add(deCua(r)); da.add(dapAn(r)); } catch { /* bộ số lỗi: bỏ qua */ }
  }
  const yeu = de.size > 0 && (da.size <= 1 || de.size <= IT_BO);
  NHO.set(q, yeu);
  return yeu;
}
