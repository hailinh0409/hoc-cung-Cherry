// Liệt kê câu có tham số "yếu" (lib/tham-so-yeu.js: đáp án không đổi theo số, hoặc ít bộ số) trong các file .tex,
// và kiểm tra câu \Neu{…}: mọi bộ số phải cho đúng 1 phương án đúng (trắc nghiệm).
// Dùng: node scripts/tham-so-yeu.mjs ../docs/thi-dau/*.tex   (thêm --tat-ca để in cả câu đạt)
import { readFileSync } from 'node:fs';
import { parseBank } from '../lib/latex.js';
import { instantiate, seeded } from '../lib/params.js';
import { thamSoYeu, THU, IT_BO } from '../lib/tham-so-yeu.js';

const tatCa = process.argv.includes('--tat-ca');
const files = process.argv.slice(2).filter(f => !f.startsWith('--'));
const dapAn = q => JSON.stringify(q.type === 'ex' ? q.opts.filter(o => o.ok).map(o => o.t) : q.type === 'extf' ? q.items.map(i => i.ok) : q.type === 'exfb' ? q.ans : q.pairs);
let tong = 0, yeu = 0, loi = 0;
for (const f of files) {
  const src = readFileSync(f, 'utf8').replace(/\r/g, '');
  const re = /\\begin\{(ex|extf|exfb|exmatch)\}[\s\S]*?\\end\{\1\}/g;
  for (const m of src.matchAll(re)) {
    if (!/^%@/m.test(m[0])) continue;
    const dong = src.slice(0, m.index).split('\n').length;
    const P = parseBank('\\chude{T}\n\\man{1}{M}\n' + m[0]);
    const q = P.levels[0]?.qs[0];
    if (!q) { loi++; console.log(`${f}:${dong}  LỖI ${JSON.stringify(P.errors)}`); continue; }
    tong++;
    const de = new Set(), da = new Set(); let hong = '';
    for (let i = 1; i <= 300; i++) { try { const r = instantiate(q, seeded(Math.imul(i, 40503) >>> 0)); de.add([r.stem, ...(r.opts || []).map(o => o.t), ...(r.items || []).map(o => o.t), ...(r.pairs || []).flat()].join('|')); da.add(dapAn(r)); } catch (e) { hong = e.message; } }
    const y = thamSoYeu(q);
    if (hong) { loi++; console.log(`${f}:${dong}  LỖI sinh đề: ${hong}`); }
    if (y) yeu++;
    if (y || tatCa) console.log(`${f}:${dong}  ${q.type}  ${y ? 'YẾU' : 'đạt'}  đề≈${de.size}  đáp án≈${da.size}`);
  }
}
console.log(`\n${tong} câu có tham số, ${yeu} câu yếu (dựng thử ${THU} lần: đáp án không đổi hoặc ≤ ${IT_BO} đề), ${loi} lỗi.`);
