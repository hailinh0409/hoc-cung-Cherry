/* Hình mẫu "biểu đồ thống kê" (01/12/2026): vẽ SVG ngay trong app (không TikZ). Đọc tham số: lib/bieudo.js.
   \hinhmau{bieu-do}{loai=cot; ten=Số học sinh thích môn; truc=Môn; nhan=Toán,Văn,Anh,KHTN; so=12,8,10,6; thao=chon; dung=Toán}
   loai=tranh (bảng biểu tượng), cot, cot-kep (hai dãy có chú thích, dãy 2 kẻ sọc), doan-thang, quat (% trên từng phần nếu đủ chỗ).
   thao=chon: chạm cột/điểm/hàng/phần quạt (hoặc dòng chú thích) chỉ để chọn, bấm Kiểm tra mới chấm (client/chonkiem.js):
     cái sai trả lại, cái đúng giữ (tô đỏ); sai từ 2 lần thì cái đúng có viền cam. Mục thứ i = p.the[i].
   thao=ve: cột (điểm, hàng) còn trống p.an[h]; chạm vào cột ở đúng chiều cao (tranh: chạm biểu tượng thứ mấy, nửa trái = nửa
     biểu tượng) để đặt giá trị, đổi được; phím: ←/→ chọn cột, ↑/↓ đổi giá trị. Kiểm tra: cột sai trả về trống, cột đúng giữ.
     Chạm trên lưới (chat.js gridPick): chỉ số = h·1000 + số nấc (p.nac mỗi nấc). state.th.at[h] = số nấc đang đặt, -1 = trống.
   Mọi tên hàm/biến ở đây có tiền tố bd. */
import { ckTh, ckChon, ckCoChon, ckKiemChon, ckXongChon, ckDuDat, ckKiemDat, ckXongDat, ckCls, ckEsc, ckR } from './chonkiem.js';

const BD_W = 340;
const BD_MAU = ['#3b82c4', '#f2a93b', '#2a9d8f', '#d9607e', '#8e6bd8', '#8fb339', '#d9773a', '#5bb4d6'];
let bdSeq = 0;

// ---- chữ: bề rộng ước lượng (Be Vietnam Pro đậm), số kiểu MathJax (dấu phẩy thập phân)
const bdW = (s, F) => [...String(s)].reduce((w, c) => w + (/\s/.test(c) ? .28 : /[A-ZĐƯÂÊÔƠĂ]/.test(c) ? .7 : /[0-9]/.test(c) ? .6 :
  /[iljtfrỉìíịĩ.,:;!'|()/]/.test(c) ? .34 : /[mwMW]/.test(c) ? .92 : .58), 0) * F;
const bdSoW = (s, F) => String(s).length * .52 * F;
export const bdSo = v => String(+(+v).toFixed(2)).replace('.', ',');
// Xuống dòng (tối đa n dòng) cho vừa bề rộng; không vừa thì null
function bdWrap(s, maxW, F, n = 2) {
  const words = String(s).split(/\s+/).filter(Boolean), lines = [];
  for (const w of words) {
    const last = lines.length ? lines[lines.length - 1] : null;
    if (last !== null && bdW(last + ' ' + w, F) <= maxW) lines[lines.length - 1] = last + ' ' + w;
    else lines.push(w);
  }
  return lines.length <= n && lines.every(l => bdW(l, F) <= maxW) ? lines : null;
}
const bdTxt = (x, y, s, F, { cls = 'hs-txt', anchor = 'middle', extra = '' } = {}) =>
  `<text class="${cls}" x="${ckR(x)}" y="${ckR(y)}" font-size="${F}" text-anchor="${anchor}"${extra}>${ckEsc(s)}</text>`;
// Tiêu đề (tên biểu đồ) trên cùng, xuống dòng nếu dài
function bdTitle(p, y) {
  if (!p.ten) return { svg: '', y };
  const lines = bdWrap(p.ten, BD_W - 12, 13.5, 3) || [p.ten];
  const svg = lines.map((l, k) => bdTxt(BD_W / 2, y + 13 + k * 17, l, 13.5, { cls: 'hs-txt bd-ten' })).join('');
  return { svg, y: y + lines.length * 17 + 6 };
}
// Hoa văn (ngoài màu): nét trắng phủ lên phần tô, để không chỉ dựa vào màu. k = 0: không hoa văn.
function bdPat(uid, k) {
  const id = uid + 'p' + k, st = 'stroke="#fff" stroke-opacity=".75"';
  const body = [
    '',
    `<path d="M0 0V7" ${st} stroke-width="2.4"/>`, // sọc chéo (xoay 45°)
    `<circle cx="3.5" cy="3.5" r="1.4" fill="#fff" fill-opacity=".8"/>`, // chấm
    `<path d="M0 3.5H7" ${st} stroke-width="2"/>`, // sọc ngang
    `<path d="M0 0V7M0 3.5H7" ${st} stroke-width="1.6"/>`, // ô lưới (xoay)
    `<path d="M3.5 0V7" ${st} stroke-width="2"/>`, // sọc đứng
    `<path d="M0 0V7" ${st} stroke-width="2.4"/>`, // sọc chéo ngược
    `<circle cx="1.75" cy="1.75" r="1" fill="#fff" fill-opacity=".8"/><circle cx="5.25" cy="5.25" r="1" fill="#fff" fill-opacity=".8"/>`,
  ][k % 8];
  if (!body) return '';
  const rot = k % 8 === 1 || k % 8 === 4 ? ' patternTransform="rotate(45)"' : k % 8 === 6 ? ' patternTransform="rotate(-45)"' : '';
  return `<pattern id="${id}" width="7" height="7" patternUnits="userSpaceOnUse"${rot}>${body}</pattern>`;
}
const bdPhu = (uid, k, shape) => (k % 8 ? shape.replace('/>', ` fill="url(#${uid}p${k})" pointer-events="none"/>`) : '');

// ---- chấm chọn / hoàn thiện (dùng chung cho mọi loại)
const bdDung = p => (p.dung || []).map(k => p.the.indexOf(k));
export function bieuDoPick(p, state, i) {
  if (p.thao === 'chon') return ckChon(state, i, p.dung.length);
  if (p.thao !== 've' || !(i >= 0)) return '';
  const th = ckTh(state), h = Math.floor(i / 1000), s = i % 1000;
  th.bad = [];
  if (state.correct || th.lock.includes(h) || h >= p.an.length) return '';
  delete state.msg;
  th.at[h] = s;
  th.cur = h;
  return '';
}
export const bieuDoReady = (p, state) => p.thao === 'chon' ? ckCoChon(state) : p.thao === 've' && ckDuDat(state, p.an.length);
export function bieuDoCheck(p, state) {
  if (p.thao === 'chon') return ckKiemChon(state, bdDung(p), i => p.the[i]);
  if (p.thao === 've') return ckKiemDat(state, p.an.length, (h, s) => s === p.dapNac[h], h => p.the[h]);
  return '';
}
export function bieuDoFinish(p, state) {
  if (p.thao === 'chon') ckXongChon(state, bdDung(p));
  else if (p.thao === 've') ckXongDat(state, p.dapNac);
}

// ---- biểu đồ có trục (cot, cot-kep, doan-thang)
function bdTrucGeo(p) {
  const kep = p.loai === 'cot-kep', n = p.nhan.length, ve = p.thao === 've';
  let y = 4;
  const t = bdTitle(p, y);
  y = t.y;
  const legY = kep ? y : 0;
  if (kep) y += 26;
  const nameY = p.trucso ? y + 11 : 0;
  if (p.trucso) y += 18;
  const yT = y + 22, PH = ve ? 190 : 160, yB = yT + PH;
  const yZ = p.tu ? yB - 20 : yB, ph = yZ - yT; // tu > 0: trục gãy, số tu đặt cao hơn gốc 0 một đoạn
  const ticks = [];
  for (let v = p.tu || 0; v <= p.dinh + 1e-9; v += p.buoc) ticks.push(+v.toFixed(9));
  const yl = Math.max(...ticks.map(v => bdSoW(bdSo(v), 12)));
  const x0 = Math.max(24, yl + 10);
  const nameW = p.truc ? bdW(p.truc, 11.5) : 0, nameRight = p.truc && nameW <= 64;
  const x1 = BD_W - (nameRight ? nameW + 10 : 14);
  const sx0 = x0 + 4, sw = (x1 - sx0) / n, cx = i => sx0 + sw * (i + .5);
  // nhãn: một dòng → hai dòng → xoay chéo
  const F = 11.5, avail = sw - 4;
  let lab = 'one', lines = p.nhan.map(s => [s]), labH = 18, maxW = Math.max(...p.nhan.map(s => bdW(s, F)));
  if (maxW > avail) {
    const two = p.nhan.map(s => bdWrap(s, avail, F, 2));
    if (two.every(Boolean)) { lab = 'two'; lines = two; labH = 32; }
    else { lab = 'rot'; labH = Math.min(maxW, 110) * .64 + 16; }
  }
  const nameBelow = p.truc && !nameRight;
  const H = yB + labH + (nameBelow ? 16 : 0) + 6;
  return { kep, n, ve, title: t.svg, legY, nameY, yT, PH, yB, ticks, x0, x1, sx0, sw, cx, lab, lines, labH, F, nameRight, nameBelow, nameW, H,
    yZ, ph, y: v => yZ - ((v - (p.tu || 0)) / (p.dinh - (p.tu || 0))) * ph };
}
// Khóa của cột thứ i (dãy d) ↔ vị trí
const bdKhoaCot = (p, i, d) => (p.loai === 'cot-kep' ? p.nhan[i] + '/' + p.chuthich[d] : p.nhan[i]);
const bdBw = (g, p) => (p.loai === 'cot-kep' ? Math.min(g.sw * .4, 26) : Math.min(g.sw * .58, 40));
// hình chữ nhật [x, y, w, h] của cột i dãy d với giá trị v
function bdRect(p, g, i, d, v) {
  const bw = bdBw(g, p), x = p.loai === 'cot-kep' ? (d ? g.cx(i) + 1 : g.cx(i) - bw - 1) : g.cx(i) - bw / 2;
  return [x, g.y(v), bw, g.yB - g.y(v)];
}

// Chạm trên lưới (thao=ve): cột trống gần chỗ chạm và số nấc theo độ cao; ngoài thì -1
export function bieuDoAt(p, x, y, state) {
  if (state) ckTh(state).kb = false;
  if (p.thao !== 've') return -1;
  if (p.loai === 'tranh') {
    const g = bdTranhGeo(p), r = Math.floor((y - g.top) / g.rh);
    if (r < 0 || r >= p.nhan.length) return -1;
    const h = p.an.indexOf(p.nhan[r]);
    if (h < 0) return -1;
    const s = x < g.ix0 + 3 ? 0 : Math.ceil((x - g.ix0) / (g.step / 2));
    return h * 1000 + Math.max(0, Math.min(g.cap * 2, s));
  }
  const g = bdTrucGeo(p), i = Math.floor((x - g.sx0) / g.sw);
  if (i < 0 || i >= g.n) return -1;
  let h = p.an.indexOf(bdKhoaCot(p, i, x >= g.cx(i) ? 1 : 0));
  if (h < 0 && g.kep) h = p.an.indexOf(bdKhoaCot(p, i, x >= g.cx(i) ? 0 : 1));
  if (h < 0) return -1;
  const tam = p.dinh - (p.tu || 0), top = Math.round(tam / p.nac), s = Math.round(((g.yZ - y) / g.ph) * tam / p.nac);
  return h * 1000 + Math.max(0, Math.min(top, s));
}
// Phím trên lưới: ←/→ (tranh: ↑/↓) đổi cột đang làm, ↑/↓ (tranh: ←/→) đổi giá trị; Enter/Space không làm gì
export function bieuDoKey(p, state, key) {
  if (p.thao !== 've') return null;
  const th = ckTh(state), m = p.an.length, tranh = p.loai === 'tranh';
  th.kb = true;
  if (!(th.cur >= 0 && th.cur < m)) th.cur = Math.max(0, p.an.findIndex((_, h) => !th.lock.includes(h)));
  const doi = tranh ? { ArrowUp: -1, ArrowDown: 1 } : { ArrowLeft: -1, ArrowRight: 1 };
  const tang = tranh ? { ArrowLeft: -1, ArrowRight: 1 } : { ArrowDown: -1, ArrowUp: 1 };
  if (key === 'Enter' || key === ' ') return -1;
  if (doi[key]) { // sang cột trống kế tiếp, bỏ qua cột đã chấm đúng
    for (let k = 1; k <= m; k++) { const c = (th.cur + doi[key] * k + m * m) % m; if (!th.lock.includes(c)) { th.cur = c; break; } }
    return -1;
  }
  if (!tang[key]) return null;
  const top = tranh ? bdTranhGeo(p).cap * 2 : Math.round((p.dinh - (p.tu || 0)) / p.nac), cur = th.at[th.cur] >= 0 ? th.at[th.cur] : 0;
  const s = th.at[th.cur] >= 0 ? Math.max(0, Math.min(top, cur + tang[key])) : 0;
  return th.cur * 1000 + s;
}

// Trạng thái hiển thị chung: mục đang chọn/đúng/vừa sai/gợi ý
function bdView(p, state, live) {
  const th = state.th || ckTh({}), chon = p.thao === 'chon', ve = p.thao === 've';
  const dung = chon ? bdDung(p) : [];
  const glow = new Set(chon && live && th.wrongs >= 2 ? dung.filter(i => !th.lock.includes(i)) : []);
  return { th, chon, ve, live, dung, glow, sel: new Set(chon ? th.sel : []), lock: new Set(th.lock), bad: new Set(th.bad || []) };
}
// Lớp nền của một vùng (slot): đang chọn, đúng, gợi ý, vừa sai
const bdNen = (V, i) => (V.lock.has(i) ? 'bd-done' : V.sel.has(i) ? 'bd-sel' : V.bad.has(i) ? 'bd-bad' : V.glow.has(i) ? 'bd-glow' : '');
const bdTok = (V, i, name, inner) => {
  if (i < 0 || V.lock.has(i)) return '';
  const sel = V.sel.has(i);
  return `<g class="${ckCls(V.th, i, { live: true, sel })} bd-tok" data-tok="${i}" tabindex="0" role="button" aria-pressed="${sel}" aria-label="${ckEsc(name)}">${inner}</g>`;
};

function bdTruc(p, state, live) {
  const g = bdTrucGeo(p), V = bdView(p, state, live), R = ckR, uid = 'bd' + (++bdSeq), kep = g.kep, dt = p.loai === 'doan-thang';
  const an = p.an || [], dat = h => (V.th.at[h] >= 0 ? (p.tu || 0) + V.th.at[h] * p.nac : null); // giá trị đang đặt của cột trống h
  const val = (i, d) => p.so[d][i];
  const hIdx = (i, d) => an.indexOf(bdKhoaCot(p, i, d));
  const doc = p.nhan.map((t, i) => kep ? t + ': ' + p.chuthich.map((c, d) => c + ' ' + (V.ve && hIdx(i, d) >= 0 ? '?' : bdSo(val(i, d)))).join(', ')
    : t + ' ' + (V.ve && hIdx(i, 0) >= 0 ? '?' : bdSo(val(i, 0))));
  let svg = `<svg class="hs bd" viewBox="0 0 ${BD_W} ${R(g.H)}" role="img" aria-label="${ckEsc((p.ten ? p.ten + '. ' : '') + doc.join('; '))}">`;
  svg += `<defs>${kep ? bdPat(uid, 1) : ''}</defs>` + g.title;
  // chú thích hai dãy (cot-kep)
  if (kep) {
    const items = p.chuthich.map((c, d) => ({ c, d, w: 18 + bdW(c, 12) })), tot = items.reduce((s, it) => s + it.w, 0) + 18;
    let x = (BD_W - tot) / 2;
    for (const it of items) {
      const sq = `<rect x="${R(x)}" y="${R(g.legY + 5)}" width="14" height="14" rx="2"/>`;
      svg += sq.replace('<rect', `<rect class="bd-d${it.d}"`) + (it.d ? bdPhu(uid, 1, sq) : '') + bdTxt(x + 19, g.legY + 16.5, it.c, 12, { anchor: 'start', cls: 'hs-txt bd-leg' });
      x += it.w + 18;
    }
  }
  // lưới ngang, vạch chia, số trên trục đứng
  for (const v of g.ticks) {
    const y = g.y(v);
    if (v > 0) svg += `<path class="bd-luoi" d="M${R(g.x0)} ${R(y)}H${R(g.x1)}"/>`;
    svg += `<path class="bd-truc" d="M${R(g.x0 - 4)} ${R(y)}H${R(g.x0)}"/>` + bdTxt(g.x0 - 7, y + 4.2, bdSo(v), 12, { cls: 'hs-so', anchor: 'end' });
  }
  if (p.tu) svg += bdTxt(g.x0 - 7, g.yB + 4.2, '0', 12, { cls: 'hs-so', anchor: 'end' }); // gốc 0, trục gãy ở trên (vẽ sau trục)
  // nền các mục chạm được (chon) / cột trống (ve)
  const slot = (i, d) => { // [x, w] của vùng mục: cả nhóm, hoặc nửa nhóm (cot-kep từng cột)
    if (kep && d !== undefined) return d ? [g.cx(i), g.sw / 2 - 1] : [g.cx(i) - g.sw / 2 + 1, g.sw / 2 - 1];
    return [g.cx(i) - g.sw / 2 + 1, g.sw - 2];
  };
  const muc = []; // {i: chỉ số trong p.the, nhom, d}
  if (V.chon) p.the.forEach((k, j) => { const [t, c] = k.split('/'); muc.push({ j, nhom: p.nhan.indexOf(t), d: c === undefined ? undefined : p.chuthich.indexOf(c) }); });
  for (const m of muc) {
    const cls = bdNen(V, m.j);
    if (!cls) continue;
    const [x, w] = slot(m.nhom, m.d);
    svg += `<rect class="${cls}" x="${R(x)}" y="${R(g.yT - 20)}" width="${R(w)}" height="${R(g.yB - g.yT + 20 + g.labH - 2)}" rx="8"/>`;
  }
  if (V.ve) an.forEach((k, h) => {
    const [t, c] = k.split('/'), i = p.nhan.indexOf(t), d = c === undefined ? undefined : p.chuthich.indexOf(c);
    const [x, w] = kep ? slot(i, d) : slot(i);
    const cls = V.lock.has(h) ? 'bd-done' : V.bad.has(h) ? 'bd-trong bd-bad' : 'bd-trong';
    svg += `<rect class="${cls}" x="${R(x + 2)}" y="${R(g.yT - 6)}" width="${R(w - 4)}" height="${R(g.PH + 6)}" rx="6"/>`;
    if (live && V.th.kb && V.th.cur === h) svg += `<rect class="bd-con" x="${R(x)}" y="${R(g.yT - 8)}" width="${R(w)}" height="${R(g.PH + 10)}" rx="7"/>`;
  });
  // cột / đường gấp khúc
  let so = ''; // số ghi trên cột (vẽ sau cùng, trên mọi thứ)
  const ghi = (x, y, v, cls = '') => { so += bdTxt(x, y - 5, bdSo(v), kep ? 11.5 : 12.5, { cls: 'hs-so hs-halo' + cls }); };
  const dSo = p.so.length;
  if (!dt) {
    for (let i = 0; i < g.n; i++) for (let d = 0; d < dSo; d++) {
      const h = hIdx(i, d), trong = V.ve && h >= 0;
      const v = trong ? dat(h) : val(i, d);
      const [x, , w] = bdRect(p, g, i, d, 0);
      if (v === null) { svg += bdTxt(x + w / 2, g.yB - 8, '?', 15, { cls: 'hs-txt bd-hoi' + (V.bad.has(h) ? ' bd-blink' : '') }); continue; }
      const [, y, , hh] = bdRect(p, g, i, d, v);
      const tok = V.chon ? p.the.indexOf(kep && p.the[0].includes('/') ? bdKhoaCot(p, i, d) : p.nhan[i]) : -1;
      const ok = (trong && V.lock.has(h)) || (tok >= 0 && V.lock.has(tok));
      const cls = trong && !V.lock.has(h) ? 'bd-dat' : ok ? 'bd-ok' : kep ? 'bd-d' + d : 'bd-cot';
      if (hh > 0.01) {
        const r = `<rect x="${R(x)}" y="${R(y)}" width="${R(w)}" height="${R(hh)}"/>`;
        svg += r.replace('<rect', `<rect class="${cls}"`) + (kep && d && cls === 'bd-d1' ? bdPhu(uid, 1, r) : '');
      } else svg += `<path class="${cls} bd-0" d="M${R(x)} ${R(g.yB)}H${R(x + w)}"/>`;
      if (p.ghiso || trong) ghi(x + w / 2, y, v, trong && !V.lock.has(h) ? ' bd-sodat' : '');
    }
  } else {
    const pts = p.nhan.map((_, i) => { const h = hIdx(i, 0), trong = V.ve && h >= 0, v = trong ? dat(h) : val(i, 0); return { i, h, trong, v, x: g.cx(i), y: v === null ? null : g.y(v) }; });
    for (let i = 0; i + 1 < pts.length; i++) {
      const a = pts[i], b = pts[i + 1];
      if (a.y === null || b.y === null) continue;
      const tam = (a.trong && !V.lock.has(a.h)) || (b.trong && !V.lock.has(b.h));
      svg += `<path class="bd-duong${tam ? ' bd-tam' : ''}" d="M${R(a.x)} ${R(a.y)}L${R(b.x)} ${R(b.y)}"/>`;
    }
    for (const q of pts) {
      if (q.y === null) { svg += bdTxt(q.x, g.yB - 8, '?', 15, { cls: 'hs-txt bd-hoi' + (V.bad.has(q.h) ? ' bd-blink' : '') }); continue; }
      const tok = V.chon ? p.the.indexOf(p.nhan[q.i]) : -1, ok = (q.trong && V.lock.has(q.h)) || (tok >= 0 && V.lock.has(tok));
      const cls = q.trong && !V.lock.has(q.h) ? 'bd-dat' : ok ? 'bd-ok' : 'bd-diem';
      svg += `<path class="bd-gieng" d="M${R(q.x)} ${R(q.y)}V${R(g.yB)}"/><circle class="${cls}" cx="${R(q.x)}" cy="${R(q.y)}" r="${ok ? 5.5 : 4.5}"/>`;
      if (p.ghiso || q.trong) ghi(q.x, q.y - 3, q.v, q.trong && !V.lock.has(q.h) ? ' bd-sodat' : '');
    }
  }
  // trục: ngang có mũi tên, đứng có mũi tên; tên trục
  svg += `<path class="bd-truc" d="M${R(g.x0)} ${R(g.yB)}H${R(g.x1 + 6)}M${R(g.x0)} ${R(g.yB)}V${R(g.yT - 12)}"/>` +
    `<path class="bd-mui" d="M${R(g.x1 + 6)} ${R(g.yB - 4)}L${R(g.x1 + 12)} ${R(g.yB)}L${R(g.x1 + 6)} ${R(g.yB + 4)}ZM${R(g.x0 - 4)} ${R(g.yT - 11)}L${R(g.x0)} ${R(g.yT - 17)}L${R(g.x0 + 4)} ${R(g.yT - 11)}Z"/>`;
  if (p.tu) { // dấu gãy trên trục đứng, giữa 0 và tu
    const yy = (g.yB + g.yZ) / 2;
    svg += `<rect x="${R(g.x0 - 3)}" y="${R(yy - 4)}" width="6" height="8" fill="#fff"/><path class="bd-truc" d="M${R(g.x0 - 5)} ${R(yy - 1)}L${R(g.x0 + 5)} ${R(yy - 5)}M${R(g.x0 - 5)} ${R(yy + 5)}L${R(g.x0 + 5)} ${R(yy + 1)}"/>`;
  }
  if (p.trucso) svg += bdTxt(Math.max(4, g.x0 - 14), g.nameY, p.trucso, 11.5, { anchor: 'start', cls: 'hs-txt bd-ttruc' });
  if (p.truc) svg += g.nameRight ? bdTxt(BD_W - 3, g.yB + 16, p.truc, 11.5, { anchor: 'end', cls: 'hs-txt bd-ttruc' })
    : bdTxt(BD_W - 3, g.yB + g.labH + 12, p.truc, 11.5, { anchor: 'end', cls: 'hs-txt bd-ttruc' });
  // nhãn dưới trục
  p.nhan.forEach((t, i) => {
    const x = g.cx(i), y = g.yB + 15;
    if (g.lab === 'rot') svg += bdTxt(x + 3, y - 4, t, g.F, { anchor: 'end', cls: 'hs-txt bd-nhan', extra: ` transform="rotate(-40 ${R(x + 3)} ${R(y - 4)})"` });
    else g.lines[i].forEach((l, k) => { svg += bdTxt(x, y + k * 14, l, g.F, { cls: 'hs-txt bd-nhan' }); });
  });
  svg += so;
  // vùng chạm
  if (live && V.chon) for (const m of muc) {
    const [x, w] = slot(m.nhom, m.d), k = p.the[m.j];
    const name = kep && m.d !== undefined ? k.replace('/', ', ') + ': ' + bdSo(val(m.nhom, m.d)) : doc[m.nhom];
    svg += bdTok(V, m.j, name, `<rect class="hs-hit" x="${R(x)}" y="${R(g.yT - 20)}" width="${R(w)}" height="${R(g.yB - g.yT + 20 + g.labH - 2)}" rx="8"/>`);
  }
  if (live && V.ve) svg += `<rect class="hs-grid live bd-grid" x="${R(g.sx0)}" y="${R(g.yT - 12)}" width="${R(g.x1 - g.sx0)}" height="${R(g.PH + 24)}" rx="8" tabindex="0" role="button" aria-label="Chạm vào cột trống ở đúng chiều cao; hoặc phím mũi tên trái phải chọn cột, lên xuống đổi giá trị"/>`;
  return `<div class="th-wrap">${svg}</svg></div>`;
}

// ---- biểu đồ tranh: bảng hai cột (nhãn | biểu tượng), chú thích "biểu tượng = k đơn vị"
const BD_ICON_D = {
  tron: '<circle cx="12" cy="12" r="10"/>',
  nguoi: '<circle cx="12" cy="6.2" r="4.4"/><path d="M3.5 23c0-5.6 3.8-10 8.5-10s8.5 4.4 8.5 10z"/>',
  sach: '<path d="M2 4.5h8.2c1 0 1.8.8 1.8 1.8V22c0-1-.8-1.6-1.8-1.6H2zM22 4.5h-8.2c-1 0-1.8.8-1.8 1.8V22c0-1 .8-1.6 1.8-1.6H22z"/>',
  sao: '<path d="M12 1.5l3.1 6.6 7.2.9-5.3 5 1.4 7.1L12 17.6l-6.4 3.5L7 14l-5.3-5 7.2-.9z"/>',
  tao: '<path d="M12 7.5c-2-1.8-7.5-2.2-8.3 3.8-.6 4.7 2.8 11.2 5.7 11.2 1.3 0 1.7-.7 2.6-.7s1.3.7 2.6.7c2.9 0 6.3-6.5 5.7-11.2-.8-6-6.3-5.6-8.3-3.8z"/><path d="M12.3 7.2c.2-2.6 1.6-4.6 4.6-5.2-.2 2.9-1.9 4.7-4.6 5.2z"/>',
  xe: '<path d="M2 16.5v-4l2.6-5.8c.3-.7 1-1.2 1.8-1.2h11.2c.8 0 1.5.5 1.8 1.2l2.6 5.8v4z"/><circle cx="6.5" cy="18.5" r="3"/><circle cx="17.5" cy="18.5" r="3"/>',
};
export function bdTranhGeo(p) {
  let y = 4;
  const t = bdTitle(p, y);
  y = t.y;
  const F = 12.5, LW = Math.min(118, Math.max(64, ...p.nhan.map(s => Math.min(bdW(s, F), 106) + 14)));
  const need = Math.max(...p.so[0].map(v => Math.ceil(v / p.k - 1e-9)));
  const cap = p.thao === 've' ? Math.min(9, Math.max(need + 1, 6)) : Math.max(1, need);
  const x0 = 4, ix0 = x0 + LW + 8, step = Math.min(30, (BD_W - 6 - ix0) / cap), S = Math.min(24, step - 3);
  const rh = 42, top = y, bot = top + rh * p.nhan.length;
  return { title: t.svg, F, LW, cap, x0, ix0, step, S, rh, top, bot, H: bot + 38 };
}
function bdIcon(p, x, y, S, half, cls = 'bd-ic') {
  const d = BD_ICON_D[p.bieutuong] || BD_ICON_D.tron;
  if (half) return `<svg class="${cls}" x="${ckR(x)}" y="${ckR(y)}" width="${ckR(S / 2)}" height="${ckR(S)}" viewBox="0 0 12 24">${d}</svg>`;
  return `<svg class="${cls}" x="${ckR(x)}" y="${ckR(y)}" width="${ckR(S)}" height="${ckR(S)}" viewBox="0 0 24 24">${d}</svg>`;
}
function bdTranh(p, state, live) {
  const g = bdTranhGeo(p), V = bdView(p, state, live), R = ckR, an = p.an || [];
  const doc = p.nhan.map((t, i) => t + ' ' + (V.ve && an.includes(t) ? '?' : bdSo(p.so[0][i])));
  let svg = `<svg class="hs bd" viewBox="0 0 ${BD_W} ${R(g.H)}" role="img" aria-label="${ckEsc((p.ten ? p.ten + '. ' : '') + doc.join('; ') + '. Mỗi biểu tượng ứng với ' + bdSo(p.k) + (p.donvi ? ' ' + p.donvi : ''))}">` + g.title;
  const W = BD_W - 2 * g.x0;
  // nền từng hàng (chọn / đúng / gợi ý / cột trống)
  p.nhan.forEach((t, r) => {
    const y = g.top + r * g.rh, j = V.chon ? p.the.indexOf(t) : -1, h = an.indexOf(t);
    let cls = j >= 0 ? bdNen(V, j) : '';
    if (V.ve && h >= 0) cls = V.lock.has(h) ? 'bd-done' : V.bad.has(h) ? 'bd-trong bd-bad' : 'bd-trong';
    if (cls) svg += `<rect class="${cls}" x="${R(g.ix0 - 4)}" y="${R(y + 3)}" width="${R(BD_W - g.x0 - g.ix0)}" height="${R(g.rh - 6)}" rx="6"/>`;
    if (cls && !V.ve) svg += `<rect class="${cls}" x="${R(g.x0 + 3)}" y="${R(y + 3)}" width="${R(g.LW - 6)}" height="${R(g.rh - 6)}" rx="6"/>`;
    if (V.ve && h >= 0 && live && V.th.kb && V.th.cur === h) svg += `<rect class="bd-con" x="${R(g.ix0 - 6)}" y="${R(y + 1)}" width="${R(BD_W - g.x0 - g.ix0 + 4)}" height="${R(g.rh - 2)}" rx="7"/>`;
  });
  // khung bảng
  svg += `<rect class="bd-bang" x="${g.x0}" y="${R(g.top)}" width="${R(W)}" height="${R(g.bot - g.top)}" rx="4"/>` +
    `<path class="bd-bang" d="M${R(g.x0 + g.LW)} ${R(g.top)}V${R(g.bot)}${p.nhan.slice(1).map((_, r) => `M${g.x0} ${R(g.top + (r + 1) * g.rh)}H${R(g.x0 + W)}`).join('')}"/>`;
  p.nhan.forEach((t, r) => {
    const y = g.top + r * g.rh, cy = y + g.rh / 2, h = an.indexOf(t), trong = V.ve && h >= 0;
    const lines = bdWrap(t, g.LW - 10, g.F, 2) || [t];
    lines.forEach((l, k) => { svg += bdTxt(g.x0 + g.LW / 2, cy + 4.5 + (k - (lines.length - 1) / 2) * 14, l, g.F, { cls: 'hs-txt bd-nhan' }); });
    const n2 = trong ? (V.th.at[h] >= 0 ? V.th.at[h] : null) : Math.round(p.so[0][r] / (p.k / 2));
    if (n2 === null) { svg += bdTxt(g.ix0 + 10, cy + 5.5, '?', 15, { cls: 'hs-txt bd-hoi' + (V.bad.has(h) ? ' bd-blink' : ''), anchor: 'start' }); return; }
    const j = V.chon ? p.the.indexOf(t) : -1, ok = (trong && V.lock.has(h)) || (j >= 0 && V.lock.has(j));
    const cls = trong && !V.lock.has(h) ? 'bd-ic bd-icdat' : ok ? 'bd-ic bd-icok' : 'bd-ic';
    for (let q = 0; q < Math.floor(n2 / 2); q++) svg += bdIcon(p, g.ix0 + q * g.step, cy - g.S / 2, g.S, false, cls);
    if (n2 % 2) svg += bdIcon(p, g.ix0 + Math.floor(n2 / 2) * g.step, cy - g.S / 2, g.S, true, cls);
    if (trong && !V.lock.has(h) && !n2) svg += bdTxt(g.ix0 + 10, cy + 5.5, '0', 14, { cls: 'hs-so bd-sodat', anchor: 'start' });
  });
  // chú thích
  const ly = g.bot + 12, txt = '= ' + bdSo(p.k) + (p.donvi ? ' ' + p.donvi : ''), lw = 22 + 6 + bdW(txt, 12.5), lx = (BD_W - lw) / 2;
  svg += bdIcon(p, lx, ly, 22, false) + bdTxt(lx + 28, ly + 15.5, txt, 12.5, { anchor: 'start', cls: 'hs-txt bd-leg' });
  if (live && V.chon) p.the.forEach((t, j) => {
    const r = p.nhan.indexOf(t);
    svg += bdTok(V, j, doc[r], `<rect class="hs-hit" x="${g.x0}" y="${R(g.top + r * g.rh)}" width="${R(W)}" height="${g.rh}"/>`);
  });
  if (live && V.ve) svg += `<rect class="hs-grid live bd-grid" x="${g.x0}" y="${R(g.top)}" width="${R(W)}" height="${R(g.bot - g.top)}" tabindex="0" role="button" aria-label="Chạm vào hàng trống ở biểu tượng cuối cùng (nửa trái là nửa biểu tượng); hoặc phím mũi tên lên xuống chọn hàng, trái phải đổi số biểu tượng"/>`;
  return `<div class="th-wrap">${svg}</svg></div>`;
}

// ---- biểu đồ hình quạt tròn: bắt đầu từ trên cùng, theo chiều kim đồng hồ; % trên từng phần nếu đủ chỗ
function bdQuat(p, state, live) {
  const V = bdView(p, state, live), R = ckR, uid = 'bd' + (++bdSeq), n = p.nhan.length;
  let y = 4;
  const t = bdTitle(p, y);
  y = t.y;
  const r0 = 80, cx = BD_W / 2, cy = y + r0 + 22;
  const pt = p.pt, lab = p.so[0].map((v, i) => (p.phantram ? bdSo(v) : bdSo(Math.round(pt[i] * 10) / 10)) + '%');
  // chú thích: hai cột, mỗi dòng 26 (chon: 40, để chạm)
  const lh = V.chon && live ? 40 : 26, cols = 2, cw = (BD_W - 8) / cols, ly = cy + r0 + 26;
  const rows = Math.ceil(n / cols), H = ly + rows * lh + 6;
  const doc = p.nhan.map((s, i) => s + ' ' + lab[i] + (p.phantram || !p.donvi ? '' : ' (' + bdSo(p.so[0][i]) + ' ' + p.donvi + ')'));
  let svg = `<svg class="hs bd" viewBox="0 0 ${BD_W} ${R(H)}" role="img" aria-label="${ckEsc((p.ten ? p.ten + '. ' : '') + doc.join('; '))}">`;
  svg += `<defs>${p.nhan.map((_, k) => bdPat(uid, k)).join('')}</defs>` + t.svg;
  let a = -Math.PI / 2;
  const secs = p.nhan.map((_, i) => {
    const th = (pt[i] / 100) * 2 * Math.PI, s = { i, a0: a, a1: a + th, th, mid: a + th / 2 };
    a += th;
    return s;
  });
  const pos = (ang, r) => [cx + r * Math.cos(ang), cy + r * Math.sin(ang)];
  const sector = (s, r, dx = 0, dy = 0) => {
    if (s.th >= 2 * Math.PI - 1e-6) return `<circle cx="${R(cx + dx)}" cy="${R(cy + dy)}" r="${r}"/>`;
    const [x0, y0] = pos(s.a0, r), [x1, y1] = pos(s.a1, r);
    return `<path d="M${R(cx + dx)} ${R(cy + dy)}L${R(x0 + dx)} ${R(y0 + dy)}A${r} ${r} 0 ${s.th > Math.PI ? 1 : 0} 1 ${R(x1 + dx)} ${R(y1 + dy)}Z"/>`;
  };
  const tokOf = i => (V.chon ? p.the.indexOf(p.nhan[i]) : -1);
  let over = '', labels = '';
  for (const s of secs) {
    const j = tokOf(s.i), nen = j >= 0 ? bdNen(V, j) : '', sel = nen === 'bd-sel';
    const off = sel ? 7 : 0, dx = off * Math.cos(s.mid), dy = off * Math.sin(s.mid);
    const shp = sector(s, r0, dx, dy);
    svg += shp.replace(/^<(path|circle)/, `<$1 class="bd-quat" fill="${BD_MAU[s.i % 8]}"`) + bdPhu(uid, s.i, shp);
    if (nen) over += shp.replace(/^<(path|circle)/, `<$1 class="bd-vien ${nen}"`);
  }
  // % : trong phần nếu đủ chỗ, không thì ra ngoài có đường dẫn (các phần nhỏ liền nhau so le xa gần)
  let xa = false;
  for (const s of secs) {
    const w = bdSoW(lab[s.i], 13) + 4, rr = r0 * .62, inside = s.th > .42 && 2 * rr * Math.sin(Math.min(s.th, Math.PI) / 2) > w + 6;
    if (inside) { const [x, y2] = pos(s.mid, rr); labels += bdTxt(x, y2 + 4.5, lab[s.i], 13, { cls: 'hs-so hs-halo bd-pt' }); xa = false; continue; }
    const ro = r0 + (xa ? 26 : 13), [x, y2] = pos(s.mid, ro), [ax, ay] = pos(s.mid, r0 - 3), [bx, by] = pos(s.mid, ro - 9);
    labels += `<path class="bd-dan" d="M${R(ax)} ${R(ay)}L${R(bx)} ${R(by)}"/>` +
      bdTxt(x + Math.cos(s.mid) * w * .35, y2 + 4.5, lab[s.i], 12.5, { cls: 'hs-so hs-halo bd-pt' });
    xa = !xa;
  }
  svg += over + labels;
  // chú thích: ô màu (cùng hoa văn) + tên
  const legCell = i => { const c = i % cols, r = Math.floor(i / cols); return [4 + c * cw, ly + r * lh]; };
  p.nhan.forEach((s, i) => {
    const [x, y2] = legCell(i), j = tokOf(i), nen = j >= 0 ? bdNen(V, j) : '';
    if (nen) svg += `<rect class="${nen}" x="${R(x + 1)}" y="${R(y2 + 1)}" width="${R(cw - 2)}" height="${R(lh - 2)}" rx="7"/>`;
    const sq = `<rect x="${R(x + 8)}" y="${R(y2 + lh / 2 - 8)}" width="16" height="16" rx="3"/>`;
    const name = bdW(s, 12.5) > cw - 40 ? (bdWrap(s, cw - 38, 12, 2) || [s]) : [s];
    svg += sq.replace('<rect', `<rect class="bd-quat" fill="${BD_MAU[i % 8]}"`) + bdPhu(uid, i, sq);
    name.forEach((l, k) => { svg += bdTxt(x + 30, y2 + lh / 2 + 4.5 + (k - (name.length - 1) / 2) * 13, l, name.length > 1 ? 12 : 12.5, { anchor: 'start', cls: 'hs-txt bd-leg' }); });
  });
  if (live && V.chon) secs.forEach(s => {
    const j = tokOf(s.i), [x, y2] = legCell(s.i);
    if (j < 0) return;
    svg += bdTok(V, j, doc[s.i], sector(s, r0 + 6).replace(/^<(path|circle)/, '<$1 class="hs-hit"') + `<rect class="hs-hit" x="${R(x)}" y="${R(y2)}" width="${R(cw)}" height="${lh}" rx="7"/>`);
  });
  return `<div class="th-wrap">${svg}</svg></div>`;
}

export function bieuDo(p, state = {}, { live = false } = {}) {
  if (p.loai === 'quat') return bdQuat(p, state, live);
  if (p.loai === 'tranh') return bdTranh(p, state, live);
  return bdTruc(p, state, live);
}
