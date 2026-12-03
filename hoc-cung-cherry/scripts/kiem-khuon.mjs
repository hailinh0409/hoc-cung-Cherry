// Kiểm khuôn câu Thi đấu (thầy chốt 03/12/2026: Claude tạo khuôn → Gemini soạn → Claude kiểm tra và đăng).
//   node scripts/kiem-khuon.mjs <khuon.tex>                       kiểm khuôn trước khi gửi Gemini
//   node scripts/kiem-khuon.mjs <khuon.tex> <bai-gemini.tex>      kiểm bài Gemini trả về
//   thêm --kho <tệp|thư mục> ... để dò trùng khuôn với các câu đã có (mặc định: docs/thi-dau cùng chương)
//   thêm --lan 2000 để đổi số bộ số thử
// Quy ước khuôn (docs/thi-dau/khuon/README.md): phần toán (tham số %@, phương án, đáp số, bẫy, cặp nối, khẳng định Đ/S)
// do Claude viết và Gemini KHÔNG được sửa; chỗ Gemini viết lời đặt trong «…» (đề, lời nhắc \sai, lời giải).
// LỖI phải sửa; CẢNH BÁO thì Claude xem lại. Thoát mã 1 nếu còn lỗi.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, basename, dirname, resolve } from 'node:path';
import { parseBank, errorText } from '../lib/latex.js';
import { instantiate } from '../lib/params.js';

const RANK_TYPES = ['ex', 'exfb', 'extf', 'exmatch']; // client/app.js RANK_TYPES
const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf(k); if (i < 0) return d; const v = args.splice(i, 2)[1]; return v; };
const LAN = Number(opt('--lan', 2000));
const khoArgs = []; for (let i; (i = args.indexOf('--kho')) >= 0;) khoArgs.push(args.splice(i, 2)[1]);
const [fKhuon, fBai] = args;
if (!fKhuon) { console.log('Cách dùng: node scripts/kiem-khuon.mjs <khuon.tex> [<bai-gemini.tex>] [--kho <tệp|thư mục>] [--lan 2000]'); process.exit(2); }

const RED = s => `\x1b[31m${s}\x1b[0m`, YEL = s => `\x1b[33m${s}\x1b[0m`, GRN = s => `\x1b[32m${s}\x1b[0m`;
let nLoi = 0, nCb = 0;
const loi = (w, m) => { nLoi++; console.log(RED('  LỖI ') + w + ': ' + m); };
const cb = (w, m) => { nCb++; console.log(YEL('  CẢNH BÁO ') + w + ': ' + m); };

function doc(f) {
  const raw = readFileSync(f, 'utf8').replace(/\r/g, '');
  const b = parseBank(raw);
  for (const e of b.errors) loi(basename(f), errorText ? errorText(e) : e.msg);
  const qs = [];
  b.levels.forEach((l, li) => l.qs.forEach(q => qs.push({ ...q, li })));
  return { raw, qs, b };
}
const n = s => String(s ?? '').replace(/\\[,;!]|\\left|\\right|\s+/g, '').replace(/\$/g, '');
const val = s => { s = n(s).replace(/−/g, '-').replace(/,/g, '.').replace(/\{\}/g, '');
  let m = s.match(/^(-?\d+(?:\.\d+)?)\/(-?\d+(?:\.\d+)?)$/); if (m) return +m[1] / +m[2];
  m = s.match(/^(-?)\\d?frac\{(\d+)\}\{(\d+)\}$/); if (m) return (m[1] ? -1 : 1) * m[2] / m[3];
  return /^-?\d*\.?\d+$/.test(s) ? +s : NaN; };
const same = (a, b) => { const x = val(a), y = val(b); return !isNaN(x) && !isNaN(y) ? Math.abs(x - y) < 1e-9 : n(a) === n(b); };
// phần toán do Claude giữ (Gemini không được đổi)
const congThuc = s => String(s || '').replace(/«[^»]*»/g, ' ').match(/\$[^$]*\$/g)?.map(n) || [];
const toan = q => JSON.stringify({ y: q.type, m: q.li, p: q.params || null,
  o: q.opts?.map(o => [n(o.t), !!o.ok]), i: q.items?.map(o => [n(o.t), !!o.ok]), a: q.ans, t: q.traps?.map(x => x.a), c: q.pairs });
// khung để dò trùng khuôn: bỏ số, tham số, khoảng trắng
const khung = q => (q.type + '|' + String(q.stem || '').replace(/«[^»]*»/g, '').replace(/\{\{[^{}]*\}\}/g, '#').replace(/\d+/g, '#').replace(/\s+/g, ' ').trim()
  + '|' + (q.opts || q.items || q.pairs || []).map(o => (Array.isArray(o) ? o.join('~') : o.t)).join('/').replace(/\{\{[^{}]*\}\}/g, '#').replace(/\d+/g, '#').replace(/\s+/g, '')).slice(0, 400);
const ten = (q, i) => `Câu ${i + 1} (mức ${q.li + 1}, ${q.type})`;

// Sinh LAN bản cụ thể, tìm lỗi số
function thuSo(q, w) {
  if (!q.params) return;
  const gap = new Map(); let hong = 0;
  const ghi = (k, x) => { if (!gap.has(k)) gap.set(k, x); };
  for (let k = 0; k < LAN; k++) {
    let x;
    try { x = instantiate(q); } catch (e) { hong++; ghi('sinh', e.message); continue; }
    const s = JSON.stringify(x);
    if (/\{\{|undefined|NaN|Infinity/.test(s)) ghi('rỗng', 'còn {{ }} hoặc NaN/undefined: ' + s.match(/.{0,40}(\{\{|undefined|NaN|Infinity).{0,40}/)[0]);
    if (/\d[.,{]{1,3}\d{5,}/.test(s)) ghi('lẻ', 'ra số thập phân dài: ' + s.match(/.{0,30}\d[.,{]{1,3}\d{5,}.{0,10}/)[0]);
    if (x.type === 'ex') {
      const t = x.opts.map(o => n(o.t));
      if (new Set(t).size < t.length) ghi('trùng', 'hai phương án giống nhau: ' + x.opts.map(o => o.t).join(' | '));
      if (x.opts.filter(o => o.ok).length !== 1) ghi('đúng', 'số phương án đúng khác 1');
    }
    if (x.type === 'exfb') for (const tr of x.traps || []) if (x.ans.some(a => same(a, tr.a))) ghi('bẫy', `đáp số bẫy ${tr.a} trùng đáp án ${x.ans[0]}`);
    if (x.type === 'exmatch') { const L = x.pairs.map(p => n(p[0])), R = x.pairs.map(p => n(p[1]));
      if (new Set(L).size < L.length || new Set(R).size < R.length) ghi('nối', 'hai ô nối giống nhau: ' + x.pairs.map(p => p.join('→')).join(' | ')); }
  }
  if (hong) loi(w, `${hong}/${LAN} lần không sinh được bộ số (${gap.get('sinh')})`);
  for (const [k, m] of gap) if (k !== 'sinh') loi(w, m + ` (gặp trong ${LAN} lần thử)`);
}

function kiemCau(q, w, laKhuon) {
  if (!RANK_TYPES.includes(q.type)) loi(w, `dạng ${q.type} không dùng trong Thi đấu (chỉ ${RANK_TYPES.join(', ')})`);
  if (q.type === 'ex' && (q.opts || []).length !== 4) cb(w, `trắc nghiệm có ${(q.opts || []).length} phương án (chuẩn là 4)`);
  if (q.type === 'ex') for (const o of q.opts || []) if (!o.ok && !o.why) cb(w, `phương án ${o.t} chưa có \\sai`);
  if (q.type === 'exfb' && !(q.traps || []).length) cb(w, 'trả lời ngắn chưa có \\saithuong (đáp số sai hay gặp)');
  if (!laKhuon) {
    const all = JSON.stringify([q.stem, q.sol, q.opts, q.items, q.traps, q.pairs, q.hints]);
    if (/[«»]/.test(all)) loi(w, 'còn chỗ «…» chưa viết');
    if (!q.sol) loi(w, 'thiếu \\loigiai');
    // dấu ":" sát số hay công thức ngoài công thức (ở Việt Nam ":" là dấu chia)
    const txt = String(q.stem || '') + ' ' + String(q.sol || '');
    const out = txt.replace(/\$[^$]*\$/g, ' $ ');
    if (/(\$|\d)\s*:\s*\S/.test(out)) cb(w, 'có dấu ":" đứng sát số hoặc công thức (dễ đọc thành phép chia)');
  }
  thuSo(q, w);
}

// ---- 1. khuôn ----
console.log('Khuôn: ' + fKhuon);
const K = doc(fKhuon);
K.qs.forEach((q, i) => kiemCau(q, ten(q, i), true));
const kk = new Map();
K.qs.forEach((q, i) => { const k = khung(q); if (kk.has(k)) cb(ten(q, i), `cùng khuôn với Câu ${kk.get(k) + 1}`); else kk.set(k, i); });

// dò trùng với kho đã có
const khoFiles = [];
const walk = p => existsSync(p) && (statSync(p).isDirectory() ? readdirSync(p).sort().forEach(f => walk(join(p, f))) : /\.tex$/.test(p) && khoFiles.push(p));
if (khoArgs.length) khoArgs.forEach(walk);
else { const m = basename(fKhuon).match(/^(k\d+-c\d+)/); const dir = resolve(dirname(fileURLToPathSafe(import.meta.url)), '../../docs/thi-dau');
  if (m && existsSync(dir)) readdirSync(dir).filter(f => f.startsWith(m[1] + '-dot') && f.endsWith('.tex')).forEach(f => khoFiles.push(join(dir, f))); }
function fileURLToPathSafe(u) { return decodeURIComponent(new URL(u).pathname).replace(/^\/([A-Za-z]:)/, '$1'); }
if (fBai) { const bo = resolve(fBai); for (let i = khoFiles.length; i--;) if (resolve(khoFiles[i]) === bo) khoFiles.splice(i, 1); }
if (khoFiles.length) {
  const cu = new Map();
  for (const f of khoFiles) { const b = parseBank(readFileSync(f, 'utf8').replace(/\r/g, '')); b.levels.forEach(l => l.qs.forEach(q => cu.set(khung(q), basename(f)))); }
  K.qs.forEach((q, i) => { const k = khung(q); if (cu.has(k)) cb(ten(q, i), 'trùng khuôn với câu đã có trong ' + cu.get(k)); });
  console.log(`  (đã dò trùng với ${khoFiles.length} tệp: ${khoFiles.map(f => basename(f)).join(', ')})`);
}
const dem = [0, 0, 0, 0], dang = {};
K.qs.forEach(q => { dem[q.li]++; dang[q.type] = (dang[q.type] || 0) + 1; });
console.log(`  ${K.qs.length} khuôn · mức 1–4: ${dem.join(' / ')} · ${Object.entries(dang).map(([k, v]) => k + ' ' + v).join(', ')} · có tham số ${K.qs.filter(q => q.params).length}`);

// ---- 2. bài Gemini ----
if (fBai) {
  console.log('\nBài Gemini: ' + fBai);
  const B = doc(fBai);
  if (B.qs.length !== K.qs.length) loi('Cả bài', `có ${B.qs.length} câu, khuôn có ${K.qs.length} câu (không được thêm, bớt, đổi thứ tự)`);
  B.qs.forEach((q, i) => {
    const w = ten(q, i), k = K.qs[i];
    if (!k) return;
    if (toan(q) !== toan(k)) {
      const a = JSON.parse(toan(k)), b = JSON.parse(toan(q));
      const sai = Object.keys(a).filter(x => JSON.stringify(a[x]) !== JSON.stringify(b[x]));
      const ten2 = { s: 'công thức trong đề', y: 'dạng câu', m: 'mức', p: 'tham số %@', o: 'phương án', i: 'khẳng định Đ/S', a: 'đáp số', t: 'đáp số bẫy', c: 'cặp nối' };
      loi(w, 'Gemini đã sửa phần toán của khuôn: ' + sai.map(x => ten2[x]).join(', '));
    }
    // công thức trong đề: giữ đủ, đúng thứ tự các công thức của khuôn; công thức Gemini thêm vào có số thì Claude xem lại
    const ck = congThuc(k.stem), cg = congThuc(q.stem); let j = 0; const them = [];
    for (const c of cg) { if (j < ck.length && c === ck[j]) j++; else them.push(c); }
    if (j < ck.length) loi(w, 'đề thiếu hoặc đã sửa công thức $' + ck[j] + '$ của khuôn');
    const themSo = them.filter(c => /\d|\{\{/.test(c));
    if (themSo.length) cb(w, 'đề có thêm công thức chứa số: ' + themSo.map(c => '$' + c + '$').join(', ') + ' (xem có khớp khuôn không)');
    // số lạ trong lời Gemini viết (không có trong khuôn): Claude tự giải lại để chắc
    const soKhuon = new Set((JSON.stringify(k).match(/\d+(?:[.,]\d+)?/g) || []));
    const loiG = [q.stem, q.sol, ...(q.opts || []).map(o => o.why), ...(q.items || []).map(o => o.why), ...(q.traps || []).map(x => x.why)].join(' ')
      .replace(/\{\{[^{}]*\}\}/g, ' ');
    const la = [...new Set((loiG.match(/\d+(?:[.,]\d+)?/g) || []).filter(x => !soKhuon.has(x)))];
    if (la.length) cb(w, 'lời Gemini có số không có trong khuôn: ' + la.slice(0, 8).join(', ') + ' (tự giải lại để chắc)');
    kiemCau(q, w, false);
  });
}

console.log('\n' + (nLoi ? RED(`${nLoi} lỗi`) : GRN('Không có lỗi')) + (nCb ? ' · ' + YEL(`${nCb} cảnh báo`) : ''));
process.exit(nLoi ? 1 : 0);
