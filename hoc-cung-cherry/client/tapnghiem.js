/* Hình mẫu "tập nghiệm trên trục số" (30/11/2026). Đọc tham số: tapNghiemFields (lib/latex.js).
   \hinhmau{tap-nghiem}{tu=-3; den=5; dung=x<2}       \hinhmau{tap-nghiem}{dung=-1<x<=3}
   Học sinh chọn đầu mút (chạm vạch), hướng tô (← →), kiểu đầu mút (ngoặc tròn/vuông hoặc chấm rỗng/đặc); hình vẽ theo lựa chọn
   nhưng chỉ chấm khi bấm Kiểm tra (chat.js KEO_THA, kiểu "can"). Phần đúng khóa lại, phần sai bỏ chọn; sai từ 2 lần thì viền cam gợi ý.
   Quy ước (SGK Kết nối tri thức 9): <, > dùng ngoặc tròn (đầu mút không thuộc tập nghiệm), ≤, ≥ dùng ngoặc vuông; ngoặc quay về phía tập nghiệm.
   state.th = { mut: [vạch đang chọn], huong, ngoac: [kiểu đầu trái, kiểu đầu phải], lock: [phần đã đúng], wrongs, bad: [mã chạm vừa sai] }
   Mã chạm (data-tok): vạch 0..n; 100 hướng trái, 101 hướng phải; 200 + 2·nhóm + kiểu (kiểu 0 tròn, 1 vuông; nhóm 0 đầu trái/duy nhất, 1 đầu phải) */
import { TRUCSO_DAI } from '../lib/latex.js';
import { ckR, ckSo, ckEsc } from './chonkiem.js';

const TN_W = 340, TN_X0 = 28, TN_INK = '#14323a', TN_RED = '#e5484d', TN_FILL = '#149c8c';
const TN_KIEU = ['tron', 'vuong'];
const tnTh = state => state.th ||= { mut: [], huong: null, ngoac: [null, null], lock: [], wrongs: 0, bad: [] };
const tnNhom = p => p.mut.length; // số nhóm chọn kiểu đầu mút
// đáp án đầy đủ, ở dạng state.th
const tnDap = p => ({ mut: p.vach.slice(), huong: p.huong, ngoac: [p.ngoac[0], p.ngoac[1] || null] });
// phần học sinh không phải chọn: app điền sẵn
function tnSan(p, th) {
  const d = tnDap(p);
  if (!p.hoi.includes('mut')) th.mut = d.mut;
  if (!p.hoi.includes('huong')) th.huong = d.huong;
  if (!p.hoi.includes('ngoac')) th.ngoac = d.ngoac;
  return th;
}

export function tapNghiemPick(p, state, i) {
  const th = tnSan(p, tnTh(state));
  th.bad = [];
  if (state.correct) return '';
  delete state.msg;
  if (i < 100) {
    if (th.lock.includes('mut') || !p.hoi.includes('mut')) return '';
    const k = th.mut.indexOf(i);
    if (k >= 0) th.mut.splice(k, 1);
    else { th.mut.push(i); while (th.mut.length > p.mut.length) th.mut.shift(); }
    th.mut.sort((a, b) => a - b);
  } else if (i < 200) {
    if (th.lock.includes('huong') || !p.hoi.includes('huong')) return '';
    const h = i === 100 ? 'trai' : 'phai';
    th.huong = th.huong === h ? null : h;
  } else {
    if (th.lock.includes('ngoac') || !p.hoi.includes('ngoac')) return '';
    const g = (i - 200) >> 1, kieu = TN_KIEU[(i - 200) & 1];
    if (g < tnNhom(p)) th.ngoac[g] = th.ngoac[g] === kieu ? null : kieu;
  }
  return '';
}
export const tapNghiemCan = (p, state) => {
  if (state.correct || !state.th) return false;
  const th = tnSan(p, state.th);
  return th.mut.length === p.mut.length && (p.huong === 'giua' || !!th.huong) && th.ngoac.slice(0, tnNhom(p)).every(Boolean);
};
// Chấm cả ba phần: '' nếu đúng hết, 'sai:<phần sai đầu tiên>' (mut, huong, ngoac)
export function tapNghiemCheck(p, state) {
  const th = tnSan(p, tnTh(state)), d = tnDap(p), wrong = [];
  const ok = {
    mut: th.mut.join() === d.mut.join(),
    huong: p.huong === 'giua' || th.huong === d.huong,
    ngoac: th.ngoac.slice(0, tnNhom(p)).join() === d.ngoac.slice(0, tnNhom(p)).join(),
  };
  th.bad = [];
  for (const k of ['mut', 'huong', 'ngoac']) {
    if (th.lock.includes(k)) continue;
    if (ok[k]) { th.lock.push(k); continue; }
    wrong.push(k);
    if (k === 'mut') { th.bad.push(...th.mut); th.mut = []; }
    if (k === 'huong') { th.bad.push(th.huong === 'trai' ? 100 : 101); th.huong = null; }
    if (k === 'ngoac') th.ngoac = th.ngoac.map((v, g) => {
      if (v === d.ngoac[g]) return v;
      if (v) th.bad.push(200 + 2 * g + TN_KIEU.indexOf(v));
      return null;
    });
  }
  if (wrong.length) { th.wrongs++; return 'sai:' + wrong[0]; }
  state.correct = true;
  return '';
}
export function tapNghiemFinish(p, state) {
  state.th = { ...tnDap(p), lock: ['mut', 'huong', 'ngoac'], wrongs: 0, bad: [] };
  state.correct = true;
}

// Ngoặc tại (x, y), mở về phía dir (+1: tập nghiệm bên phải, -1: bên trái); cham: chấm rỗng (tron) / đặc (vuong)
function tnDau(kieu, x, y, dir, col, dau, h = 13) {
  if (dau === 'cham') return `<circle cx="${ckR(x)}" cy="${y}" r="6.5" fill="${kieu === 'vuong' ? col : '#fff'}" stroke="${col}" stroke-width="2.6"/>`;
  if (kieu === 'vuong') return `<path d="M${ckR(x + dir * 6)} ${y - h}H${ckR(x)}V${y + h}H${ckR(x + dir * 6)}" fill="none" stroke="${col}" stroke-width="3" stroke-linejoin="round"/>`;
  return `<path d="M${ckR(x + dir * 6)} ${y - h}Q${ckR(x - dir * 5)} ${y} ${ckR(x + dir * 6)} ${y + h}" fill="none" stroke="${col}" stroke-width="3" stroke-linecap="round"/>`;
}
function tnNut(id, cx, cy, glyph, cls, label, live) {
  return `<g class="${cls}" data-tok="${id}" style="transform:translate(${ckR(cx)}px,${ckR(cy)}px)"${/ off/.test(cls) ? ' opacity=".35"' : ''}${live ? ` tabindex="0" role="button" aria-pressed="${/ sel/.test(cls)}" aria-label="${ckEsc(label)}"` : ''}>` +
    `<rect class="hs-pad" x="-24" y="-22" width="48" height="44" rx="11"/>${glyph}</g>`;
}

export function tapNghiem(p, state = {}, { live = false } = {}) {
  // không thao tác và chưa có lựa chọn (hình đặt ở màn đọc, trang Tóm tắt): vẽ đáp án
  const th = !live && !state.th ? { ...tnDap(p), lock: ['mut', 'huong', 'ngoac'], bad: [] } : tnSan(p, { ...tnTh(state) });
  const n = p.n, step = TRUCSO_DAI / n, X = k => TN_X0 + k * step, ay = 34, ly = ay + 27;
  const groups = live && !state.correct;
  const H = groups ? ly + 76 : ly + 14;
  const glow = live && th.wrongs >= 2, d = tnDap(p);
  const nhom = tnNhom(p), sorted = th.mut.slice().sort((a, b) => a - b);
  let svg = `<svg class="th hs hs-tn" viewBox="0 0 ${TN_W} ${H}" role="${live ? 'group' : 'img'}" aria-label="${ckEsc('Tập nghiệm của ' + p.dung.replace(/\\le(q)?/g, '≤').replace(/\\ge(q)?/g, '≥') + ' trên trục số')}">`;
  // phần tô (hoặc gạch bỏ) theo lựa chọn hiện tại
  const full = sorted.length === nhom;
  let seg = null; // [x1, x2] tập nghiệm
  if (full && nhom === 2) seg = [X(sorted[0]), X(sorted[1])];
  else if (full && th.huong) seg = th.huong === 'phai' ? [X(sorted[0]), TN_W - 10] : [6, X(sorted[0])];
  if (seg && p.ve === 'to') svg += `<path d="M${ckR(seg[0])} ${ay}H${ckR(seg[1])}" stroke="${TN_FILL}" stroke-width="10" stroke-opacity=".45"/>`;
  if (seg && p.ve === 'gach') {
    const out = [[6, seg[0]], [seg[1], TN_W - 14]].filter(([a, b]) => b - a > 4);
    let hatch = '';
    for (const [a, b] of out) for (let x = a + 3; x < b - 2; x += 7) hatch += `M${ckR(x)} ${ay + 8}L${ckR(x + 6)} ${ay - 8}`;
    if (hatch) svg += `<path d="${hatch}" stroke="#7a8c90" stroke-width="1.8" stroke-linecap="round"/>`;
  }
  // trục, mũi tên, vạch, nhãn số nguyên
  svg += `<path d="M6 ${ay}H${TN_W - 10}" stroke="${TN_INK}" stroke-width="2.6" stroke-linecap="round"/>` +
    `<path d="M${TN_W - 18} ${ay - 7}L${TN_W - 8} ${ay}L${TN_W - 18} ${ay + 7}" stroke="${TN_INK}" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  for (let k = 0; k <= n; k++) {
    const major = k % p.chia === 0, zero = p.ten[k] === '0', dd = zero ? 10 : major ? 8 : 5;
    svg += `<path d="M${ckR(X(k))} ${ay - dd}V${ay + dd}" stroke="${TN_INK}" stroke-width="${zero ? 2.8 : major ? 2.2 : 1.5}"/>`;
    if (major) svg += ckSo(p.ten[k], X(k), ly, 15);
  }
  // đầu mút đã chấm đúng (hoặc hình tĩnh) mà không phải số nguyên: ghi số dưới vạch
  if (th.lock.includes('mut')) for (const k of sorted) if (k % p.chia) svg += ckSo(p.ten[k], X(k), ly, 15);
  // đầu mút đang chọn: ngoặc theo kiểu đã chọn, chưa chọn kiểu thì chấm nhỏ
  sorted.forEach((k, g) => {
    const kieu = th.ngoac[g], dir = nhom === 2 ? (g ? -1 : 1) : th.huong === 'trai' ? -1 : 1;
    const col = th.lock.includes('mut') ? TN_RED : '#2f80ed';
    svg += kieu ? tnDau(kieu, X(k), ay, dir, col, p.dau) : `<circle cx="${ckR(X(k))}" cy="${ay}" r="5.5" fill="${col}" stroke="#fff" stroke-width="2"/>`;
  });
  if (live && glow && !th.lock.includes('mut')) for (const k of d.mut) svg += `<circle cx="${ckR(X(k))}" cy="${ay}" r="13" fill="none" stroke="#f08a24" stroke-width="3" stroke-dasharray="4 3"/>`;
  // ô chạm các vạch (cao 44)
  if (groups && p.hoi.includes('mut') && !th.lock.includes('mut')) for (let k = 0; k <= n; k++) {
    const w = ckR(Math.max(step, 14)), sel = th.mut.includes(k), bad = th.bad.includes(k);
    svg += `<g class="th-tok hs-tok live${sel ? ' sel' : ''}${bad ? ' shake' : ''}" data-tok="${k}" style="transform:translate(${ckR(X(k))}px,${ay}px)" tabindex="0" role="button" aria-pressed="${sel}" aria-label="Vạch ${ckEsc(p.ten[k].replace('-', '−'))}">` +
      `<rect class="hs-hit" x="${ckR(-w / 2)}" y="-22" width="${w}" height="44" rx="6"/></g>`;
  }
  // hàng nút: hướng tô (← →) và kiểu đầu mút
  if (groups) {
    const cy = ly + 42, nuts = [];
    // phần đã chấm đúng: nút đã chọn tô đỏ (done), nút còn lại mờ đi (off)
    const cls = (id, on, part, right) => 'th-tok hs-tok' + (th.lock.includes(part) ? (on ? ' done' : ' off') : ' live' + (on ? ' sel' : '')) +
      (th.bad.includes(id) ? ' shake' : '') + (glow && right && !th.lock.includes(part) ? ' glow' : '');
    if (nhom === 1 && p.hoi.includes('huong')) {
      for (const [id, h, s] of [[100, 'trai', -1], [101, 'phai', 1]]) {
        const col = th.huong === h && th.lock.includes('huong') ? '#fff' : TN_INK;
        const g = `<path d="M${-11 * s} 0H${11 * s}M${5 * s} -6L${11 * s} 0L${5 * s} 6" stroke="${col}" stroke-width="2.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
        nuts.push([id, g, cls(id, th.huong === h, 'huong', d.huong === h), s < 0 ? 'Tô sang trái' : 'Tô sang phải']);
      }
      nuts.push(null); // khoảng cách giữa hai nhóm
    }
    if (p.hoi.includes('ngoac')) for (let g = 0; g < nhom; g++) {
      if (g) nuts.push(null);
      const dir = nhom === 2 ? (g ? -1 : 1) : th.huong === 'trai' ? -1 : 1;
      TN_KIEU.forEach((kieu, j) => {
        const id = 200 + 2 * g + j, col = th.ngoac[g] === kieu && th.lock.includes('ngoac') ? '#fff' : TN_INK;
        const say = p.dau === 'cham' ? (j ? 'Chấm đặc: lấy cả đầu mút' : 'Chấm rỗng: bỏ đầu mút') : (j ? 'Ngoặc vuông: lấy cả đầu mút' : 'Ngoặc tròn: bỏ đầu mút');
        nuts.push([id, tnDau(kieu, -dir * 3, 0, dir, col, p.dau, 11), cls(id, th.ngoac[g] === kieu, 'ngoac', d.ngoac[g] === kieu), say + (nhom === 2 ? (g ? ' (đầu phải)' : ' (đầu trái)') : '')]);
      });
    }
    const W = nuts.reduce((w, v) => w + (v ? 52 : 18), -4);
    let x = (TN_W - W) / 2;
    for (const v of nuts) {
      if (!v) { x += 18; continue; }
      const [id, g, c, say] = v;
      svg += tnNut(id, x + 24, cy, g, c, say, / live/.test(c));
      x += 52;
    }
  }
  return `<div class="th-wrap">${svg}</svg></div>`;
}
