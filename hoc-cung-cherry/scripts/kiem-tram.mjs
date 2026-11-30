// Kiểm tự động bài có trạm trước khi thầy thử (bảng kiểm: docs/ban-do-tram/ke-hoach-san-xuat.md mục 4).
//   node scripts/kiem-tram.mjs <file.tex | thư mục> ...
// LỖI (đỏ) phải sửa; CẢNH BÁO nên xem lại. Thoát mã 1 nếu còn lỗi.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, basename } from 'node:path';
import { parseBank, errorText } from '../lib/latex.js';
import { instantiate } from '../lib/params.js';

const khungSrc = readFileSync(new URL('../client/khung-tram.js', import.meta.url), 'utf8');
const KHUNG = JSON.parse(khungSrc.slice(khungSrc.indexOf('{'), khungSrc.indexOf('};') + 1));

const files = [];
const walk = p => statSync(p).isDirectory() ? readdirSync(p).sort().forEach(f => walk(join(p, f))) : /\.tex$/.test(p) && files.push(p);
process.argv.slice(2).forEach(walk);
if (!files.length) { console.log('Cách dùng: node scripts/kiem-tram.mjs <file.tex | thư mục> ...'); process.exit(2); }

const norm = s => String(s || '').replace(/\\,|\s+/g, '').replace(/\$/g, '');
const words = s => String(s).replace(/\$[^$]*\$/g, 'X').replace(/\\[a-zA-Z]+/g, ' ').split(/\s+/).filter(Boolean).length;
// phần văn bản ngoài công thức, bỏ dòng chú thích và dòng tham số
const textOnly = s => s.replace(/^\s*%.*$/gm, '').replace(/\\begin\{tram\}\{[^}\n]*\}/g, ' ').replace(/\$\$[\s\S]*?\$\$|\$[^$]*\$|\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\]/g, ' ');
const mathOnly = s => (s.replace(/^\s*%.*$/gm, '').match(/\$[^$]*\$/g) || []).join(' ');
function argOf(src, cmd) { const out = []; const re = new RegExp('\\\\' + cmd + '\\{', 'g'); let m;
  while ((m = re.exec(src))) { let d = 1, i = re.lastIndex; for (; i < src.length && d; i++) { if (src[i] === '{') d++; else if (src[i] === '}') d--; } out.push(src.slice(re.lastIndex, i - 1)); }
  return out; }
const blocks = src => { const out = []; const re = /\\begin\{tram\}([\s\S]*?)\\end\{tram\}/g; let m; while ((m = re.exec(src))) out.push(m[1]); return out; };

let nErr = 0, nWarn = 0;
for (const f of files) {
  const src = readFileSync(f, 'utf8').replace(/\r\n/g, '\n');
  const ma = (src.match(/Mã bài:\s*(k\d+-b\d+)/) || basename(f).match(/(k\d+-b\d+)/) || [])[1];
  const E = [], W = [];
  const P = parseBank(src);
  P.errors.forEach(e => E.push(errorText(e)));
  const trams = P.trams || [];
  if (!trams.length) E.push('Bài chưa có \\begin{tram}');
  if (/\\man\b/.test(src.replace(/^\s*%.*$/gm, '')) && trams.length) E.push('Bài có trạm không dùng \\man');
  const kh = ma && KHUNG[ma];
  if (!ma) W.push('Không thấy mã bài (dòng "% Mã bài: k6-b3" hoặc tên file)');
  else if (!kh) W.push(`Mã ${ma} không có trong khung trạm`);
  else if (kh.length !== trams.length) W.push(`Khung có ${kh.length} trạm, bài có ${trams.length}`);
  const raws = blocks(src);
  trams.forEach((t, i) => {
    const at = `Trạm ${i + 1} "${t.name}"`, raw = raws[i] || '';
    if (kh && kh[i] && norm(kh[i][0]) !== norm(t.name)) W.push(`${at}: tên khác khung ("${kh[i][0]}")`);
    if (!t.goal) E.push(`${at}: thiếu \\muctieu`);
    if (!t.yc) W.push(`${at}: thiếu \\yccd`);
    const qs = t.qs || [];
    if (qs.length < 4) E.push(`${at}: có ${qs.length} câu lấy sao, cần 4–6`);
    else if (qs.length > 6) W.push(`${at}: có ${qs.length} câu lấy sao (nên 4–6)`);
    const vs = qs.filter(q => q.vuasuc);
    if (!vs.length) E.push(`${at}: chưa có câu \\vuasuc`);
    if (vs.length > 2) W.push(`${at}: ${vs.length} câu \\vuasuc (nên 1–2)`);
    if (vs.some(q => q.type === 'extf')) W.push(`${at}: câu Đúng/Sai không nên làm câu vừa sức`);
    if (qs.length >= 4 && qs.filter(q => q.params).length * 2 < qs.length) W.push(`${at}: ${qs.filter(q => q.params).length}/${qs.length} câu có tham số (nên ≥ một nửa)`);
    const screens = (t.chat?.parts || []).flatMap(p => p.screens || []);
    const thu = screens.filter(s => s.type === 'quiz');
    if (!thu.length && !/\\lamhinh\{/.test(raw)) W.push(`${at}: chưa có Thử ngay`);
    const thuQ = new Set(thu.map(s => norm(s.quiz?.q)));
    argOf(raw, 'cherry').forEach(c => { if (words(c) > 15) W.push(`${at}: lời Cherry dài ${words(c)} chữ: "${c.slice(0, 50)}…"`); });
    qs.forEach((q, j) => {
      const cq = `${at} câu ${j + 1}`;
      if (thuQ.has(norm(q.stem))) W.push(`${cq}: trùng câu Thử ngay trong chat`);
      if (q.type === 'extf' && (q.items || []).length !== 4) W.push(`${cq}: câu Đúng/Sai nên có đúng 4 ý`);
      if (!q.sol) W.push(`${cq}: thiếu \\loigiai`);
      if (q.type === 'exfb' && !(q.traps || []).length) W.push(`${cq}: câu điền đáp số nên có \\saithuong`);
      for (let k = 0; k < (q.params ? 50 : 1); k++) {
        let x; try { x = instantiate(q); } catch (e) { E.push(`${cq}: tham số lỗi (${e.message})`); break; }
        if (x.type === 'ex') {
          const ok = (x.opts || []).filter(o => o.ok), bad = (x.opts || []).filter(o => !o.ok);
          if (ok.length !== 1) { E.push(`${cq}: cần đúng 1 phương án \\True`); break; }
          bad.forEach(o => { if (!o.why) { E.push(`${cq}: phương án "${o.t}" thiếu \\sai{…}`); } });
          if (bad.some(o => norm(o.t) === norm(ok[0].t)) || new Set(x.opts.map(o => norm(o.t))).size < x.opts.length) { E.push(`${cq}: ${q.params ? 'với một bộ tham số, ' : ''}có hai phương án trùng nhau`); break; }
          const ans = norm(ok[0].t);
          // đáp án đứng riêng trong lời nhắc (không tính khi chỉ là một phần của số khác: "80°" trong "180°")
          const hit = w => { const s = norm(w); let i = s.indexOf(ans); while (i >= 0) { if (!/\d/.test(s[i - 1] || '') && !/\d/.test(s[i + ans.length] || '')) return true; i = s.indexOf(ans, i + 1); } return false; };
          if (ans.length >= 2 && bad.some(o => hit(o.why))) { W.push(`${cq}: lời nhắc \\sai có chứa đáp án đúng "${ok[0].t}"`); break; }
        }
        if (x.type === 'exfb') {
          if (!(x.ans || []).length) { E.push(`${cq}: thiếu \\shortans`); break; }
          const a = (x.ans || []).map(norm);
          // chỉ bắt câu nói thẳng đáp số: "= 5", "là 5", "có 5 phần tử"… (số trùng ngẫu nhiên với tham số thì bỏ qua)
          const esc = v => v.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
          if ((x.traps || []).some(tr => a.some(v => v.length && new RegExp('(=|là|bằng|có|được)' + esc(v) + '(?![\\d,])').test(norm(tr.why))))) { W.push(`${cq}: lời nhắc \\saithuong có chứa đáp số`); break; }
        }
      }
    });
  });
  const txt = textOnly(src);
  const uni = txt.match(/[≤≥∈∉≠×÷⊂∅]/g);
  if (uni) W.push(`Kí hiệu toán ngoài $…$: ${[...new Set(uni)].join(' ')} (đặt vào công thức)`);
  // chỉ phần nguyên: chữ số sau dấu phẩy thập phân ({,} hoặc ,) không cần tách nhóm
  const big = mathOnly(src).match(/(?<![\d.,]|\{,\}|\\,)\d{4,}(?![\d])/g);
  if (big) W.push(`Số từ 4 chữ số chưa tách nhóm bằng \\,: ${[...new Set(big)].slice(0, 6).join(', ')}`);
  P.warnings.forEach(w => W.push(errorText(w)));
  nErr += E.length; nWarn += W.length;
  const nq = trams.reduce((s, t) => s + (t.qs || []).length, 0);
  console.log(`\n${E.length ? '✗' : '✓'} ${f}  (${ma || '?'} · ${trams.length} trạm · ${nq} câu lấy sao)`);
  E.forEach(e => console.log('  LỖI      ' + e));
  W.forEach(w => console.log('  CẢNH BÁO ' + w));
}
console.log(`\n${files.length} file · ${nErr} lỗi · ${nWarn} cảnh báo`);
process.exit(nErr ? 1 : 0);
