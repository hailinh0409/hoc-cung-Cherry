/* Hình mẫu "trục số chia phần" (30/11/2026): như tia số (client/tiaso.js) nhưng mỗi đoạn đơn vị chia chia= phần bằng nhau,
   số trên thẻ/nhãn là phân số (chồng tử/mẫu) hoặc số thập phân (dấu phẩy). Đọc tham số: trucSoFields (lib/latex.js).
   \hinhmau{truc-so}{tu=-2; den=2; chia=2; thao=dat; the=-3/2,1/2}  kéo thẻ đến đúng vạch
   \hinhmau{truc-so}{tu=0; den=1; chia=10; thao=chon; dung=0.7}     chạm vạch
   Chạm/kéo chỉ để chọn, bấm Kiểm tra mới chấm (client/chonkiem.js). Vạch đánh số 0..n từ trái sang (n = (den-tu)·chia). */
import { soRong, TRUCSO_DAI } from '../lib/latex.js';
import { ckTh, ckChon, ckCoChon, ckKiemChon, ckXongChon, ckDat, ckDuDat, ckKiemDat, ckXongDat, ckCls, ckEsc, ckR, ckSo } from './chonkiem.js';

const TSO_W = 340, TSO_X0 = 22;
// levels: số tầng thẻ phía trên trục (thẻ đặt sát nhau thì lên tầng 2, hình cao thêm)
const tsoGeo = (p, levels = 1) => {
  const n = (p.den - p.tu) * p.chia, step = TRUCSO_DAI / n, dat = p.thao === 'dat';
  const ch = dat && p.the.some(s => s.includes('/')) ? 50 : 38;
  const ay = dat ? 10 + ch * levels + (levels - 1) * 6 + 14 : 32, ly = ay + 27;
  const ty = ly + 22 + ch / 2 + 8, h = dat ? ty + ch / 2 + 10 : ly + 22;
  return { n, step, ch, ay, ly, ty, h, x: k => TSO_X0 + k * step };
};
const tsoCardW = s => Math.max(40, soRong(s, 20) + 20);
const tsoDung = p => p.dung.map(s => p.the.indexOf(s));

export function trucSoPick(p, state, i, where, tap) {
  if (p.thao === 'chon') return ckChon(state, i, p.dung.length);
  return ckDat(state, i, where, tap);
}
export const trucSoReady = (p, state) => p.thao === 'chon' ? ckCoChon(state) : ckDuDat(state, p.the.length);
export function trucSoCheck(p, state) {
  if (p.thao === 'chon') return ckKiemChon(state, tsoDung(p), i => p.the[i]);
  return ckKiemDat(state, p.the.length, (i, w) => w === p.vach[i], i => p.the[i]);
}
export function trucSoFinish(p, state) {
  if (p.thao === 'chon') ckXongChon(state, tsoDung(p));
  else ckXongDat(state, p.vach);
}

// Thẻ đã đặt, xếp theo vạch, kèm tầng (0 hoặc 1) để hai thẻ sát nhau không đè nhau
function tsoTang(p, th) {
  const step = TRUCSO_DAI / ((p.den - p.tu) * p.chia), last = [-1e9, -1e9];
  return p.the.map((s, i) => [i, th.at[i]]).filter(([, w]) => w >= 0).sort((a, b) => a[1] - b[1]).map(([i, w]) => {
    const x = TSO_X0 + w * step, half = tsoCardW(p.the[i]) / 2, lvl = x - half < last[0] + 3 ? 1 : 0;
    last[lvl] = x + half;
    return [i, w, lvl];
  });
}

export function trucSo(p, state = {}, { live = false } = {}) {
  const th = state.th || ckTh({}), dat = p.thao === 'dat', on = dat ? tsoTang(p, th) : [];
  const g = tsoGeo(p, on.some(o => o[2]) ? 2 : 1), ay = g.ay;
  const ticks = { x0: TSO_X0, step: g.step, n: g.n, y: [0, ay + 26] };
  let svg = `<svg class="th hs hs-ts" viewBox="0 0 ${TSO_W} ${ckR(g.h)}" role="img" aria-label="Trục số từ ${p.tu} đến ${p.den}, mỗi đơn vị chia ${p.chia} phần"${dat ? ` data-ticks='${JSON.stringify(ticks)}'` : ''}>`;
  // trục và mũi tên
  svg += `<path d="M6 ${ay}H${TSO_W - 10}" stroke="#14323a" stroke-width="3" stroke-linecap="round"/>` +
    `<path d="M${TSO_W - 18} ${ay - 7}L${TSO_W - 8} ${ay}L${TSO_W - 18} ${ay + 7}" stroke="#14323a" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  // vạch: vạch số nguyên dài, vạch chia ngắn, vạch 0 đậm nhất
  for (let k = 0; k <= g.n; k++) {
    const x = ckR(g.x(k)), major = k % p.chia === 0, zero = p.ten[k] === '0';
    const d = zero ? 11 : major ? 9 : 5;
    svg += `<path d="M${x} ${ay - d}V${ay + d}" stroke="#14323a" stroke-width="${zero ? 3 : major ? 2.4 : 1.6}"/>`;
  }
  // nhãn dưới trục: số nguyên và nhan=; trong thao=dat, nhãn trùng vạch của thẻ để trống
  const hidden = new Set(dat ? p.vach : []), labels = new Map();
  for (let k = 0; k <= g.n; k += p.chia) labels.set(k, p.ten[k]);
  p.nhan.forEach((s, i) => { if (p.nhanVach[i] >= 0) labels.set(p.nhanVach[i], s); });
  for (const [k, s] of labels) if (!hidden.has(k)) svg += ckSo(s, g.x(k), g.ly, 17);
  // gợi ý sau 2 lần sai (chọn vạch): vòng cam quanh vạch đúng
  if (!dat && live && th.wrongs >= 2) for (const i of tsoDung(p)) if (!th.lock.includes(i)) svg += `<circle cx="${ckR(g.x(i))}" cy="${ay}" r="12" fill="none" stroke="#f08a24" stroke-width="3" stroke-dasharray="4 3"/>`;
  if (dat) {
    // chấm và thẻ đã đặt (trên trục); thẻ sát nhau thì đặt tầng trên
    const pos = {};
    for (const [i, w, lvl] of on) {
      const x = g.x(w);
      pos[i] = [x, ay - 14 - g.ch / 2 - lvl * (g.ch + 6)];
      svg += `<path d="M${ckR(x)} ${ckR(pos[i][1] + g.ch / 2)}V${ay}" stroke="#e5484d" stroke-width="2"/><circle cx="${ckR(x)}" cy="${ay}" r="6" fill="#e5484d" stroke="#fff" stroke-width="2"/>`;
    }
    const m = p.the.length, gap = Math.min(72, (TSO_W - 30) / Math.max(m, 1));
    p.the.forEach((s, i) => {
      const [x, y] = pos[i] || [TSO_W / 2 + (i - (m - 1) / 2) * gap, g.ty];
      const w = tsoCardW(s), h = g.ch, done = th.lock.includes(i);
      svg += `<g class="${ckCls(th, i, { live, set: !!pos[i] })}" data-tok="${i}" style="transform:translate(${ckR(x)}px,${ckR(y)}px)"${live && !done ? ` tabindex="0" role="button" aria-label="Thẻ số ${ckEsc(s)}"` : ''}>` +
        `<rect class="hs-pad" x="${ckR(-w / 2)}" y="${-h / 2}" width="${ckR(w)}" height="${h}" rx="11"/>${ckSo(s, 0, 0, 20)}</g>`;
    });
  } else {
    // chấm đỏ: vạch đang chọn hoặc đã chấm đúng; mỗi vạch là một ô chạm cao 44
    for (const k of [...th.lock, ...th.sel]) svg += `<circle cx="${ckR(g.x(k))}" cy="${ay}" r="7" fill="#e5484d" stroke="#fff" stroke-width="2"/>`;
    if (live) for (let k = 0; k <= g.n; k++) {
      if (th.lock.includes(k)) continue;
      const w = ckR(Math.max(g.step, 14)), sel = th.sel.includes(k);
      svg += `<g class="${ckCls(th, k, { live, sel })}" data-tok="${k}" style="transform:translate(${ckR(g.x(k))}px,${ay}px)" tabindex="0" role="button" aria-pressed="${sel}" aria-label="Vạch thứ ${k + 1}">` +
        `<rect class="hs-hit" x="${ckR(-w / 2)}" y="-22" width="${w}" height="44" rx="6"/></g>`;
    }
  }
  return `<div class="th-wrap">${svg}</svg></div>`;
}
