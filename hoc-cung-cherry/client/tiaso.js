/* Hình mẫu "tia số" (30/11/2026): vẽ bằng SVG trong app, cùng kiểu kéo thả/chạm với hình tập hợp (client/taphop.js).
   \hinhmau{tia-so}{tu=0; den=10; thao=dat; the=3,7}    kéo thẻ số đến đúng vạch (nhãn các số đó để trống)
   \hinhmau{tia-so}{tu=0; den=10; thao=chon; dung=4,5,6} chạm các số thỏa điều kiện
   tu < 0 thì thành trục số (vẽ thêm phần bên trái số 0).
   Trạng thái dùng chung state.th = {placed:[[thẻ, vạch]], wrongs, bad} như hình tập hợp; vạch = chỉ số 0..den-tu. */

const TS_W = 340, TS_Y = 40, TS_LBL = 72;
const tsEsc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const tsGeo = p => {
  const n = p.den - p.tu, x0 = p.tu < 0 ? 24 : 30, step = (TS_W - x0 - 34) / n;
  return { n, x0, step, x: v => x0 + (v - p.tu) * step };
};
const tsHeight = p => p.thao === 'dat' ? 148 : 96;
// Vạch đúng của thẻ i (chỉ số 0..n)
const tsTarget = (p, i) => +p.the[i] - p.tu;

// Chọn rồi mới chấm (thầy chốt 30/11/2026). where: chỉ số vạch nơi thả thẻ (-1 = ngoài tia).
// chon: chạm số để chọn / bỏ chọn. dat: kéo thẻ đến vạch bất kỳ (sai chỗ vẫn đặt được), chạm thẻ đã đặt để lấy ra.
export function tiaSoPick(p, state, i, where, tap) {
  const th = state.th ||= { placed: [], wrongs: 0 };
  th.bad = -1;
  if (state.correct) return '';
  const at = th.placed.findIndex(([j]) => j === i);
  if (p.thao === 'chon') {
    if (at >= 0) th.placed.splice(at, 1); else th.placed.push([i, i]);
    return '';
  }
  if (tap) { if (at >= 0) { th.placed.splice(at, 1); return ''; } return 'keo'; }
  if (at >= 0) th.placed.splice(at, 1);
  if (where !== -1) th.placed.push([i, where]);
  return '';
}
// Đủ để bấm Kiểm tra: chon có ít nhất một số; dat mọi thẻ đã lên tia
export function tiaSoReady(p, state) {
  const n = state.th?.placed.length || 0;
  return p.thao === 'chon' ? n > 0 : n >= p.the.length;
}
// Chấm: số chọn sai / thẻ đặt sai vạch trả lại, phần đúng giữ nguyên. Trả về 'sai:số', 'thieu' hoặc '' (đúng hết).
export function tiaSoCheck(p, state) {
  const th = state.th ||= { placed: [], wrongs: 0 };
  th.bad = -1;
  let said = '';
  th.placed = th.placed.filter(([i, w]) => {
    const ok = p.thao === 'chon' ? p.dung.includes(p.the[i]) : w === tsTarget(p, i);
    if (!ok && !said) { said = 'sai:' + p.the[i]; th.bad = i; }
    return ok;
  });
  const need = p.thao === 'chon' ? p.dung.length : p.the.length;
  if (!said && th.placed.length >= need) { state.correct = true; return ''; }
  th.wrongs++;
  return said || 'thieu';
}
export function tiaSoFinish(p, state) {
  const th = state.th = { placed: [], wrongs: 0 };
  p.the.forEach((k, i) => {
    if (p.thao === 'dat') th.placed.push([i, tsTarget(p, i)]);
    else if (p.dung.includes(k)) th.placed.push([i, i]);
  });
  state.correct = true;
}

export function tiaSo(p, state = {}, { live = false } = {}) {
  const th = state.th || { placed: [], wrongs: 0 }, H = tsHeight(p), g = tsGeo(p);
  const placed = new Map(th.placed.map(([i, w]) => [i, w]));
  const hidden = new Set(p.thao === 'dat' ? p.the.map(Number) : []);
  const ticks = { x0: g.x0, step: g.step, n: g.n, y: [0, TS_LBL + 30] };
  let svg = `<svg class="th ts" viewBox="0 0 ${TS_W} ${H}" role="img" aria-label="Tia số từ ${p.tu} đến ${p.den}" data-ticks='${JSON.stringify(ticks)}'>`;
  // tia (trục) và mũi tên
  const left = p.tu < 0 ? 6 : g.x0;
  svg += `<path d="M${left} ${TS_Y}H${TS_W - 10}" stroke="#14323a" stroke-width="3" stroke-linecap="round"/>` +
    `<path d="M${TS_W - 18} ${TS_Y - 7}L${TS_W - 8} ${TS_Y}L${TS_W - 18} ${TS_Y + 7}" stroke="#14323a" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  if (p.tu === 0) svg += `<circle cx="${g.x0}" cy="${TS_Y}" r="4.5" fill="#14323a"/>`;
  for (let v = p.tu; v <= p.den; v++) {
    const x = g.x(v), zero = v === 0;
    svg += `<path d="M${x} ${TS_Y - (zero ? 10 : 7)}V${TS_Y + (zero ? 10 : 7)}" stroke="#14323a" stroke-width="${zero ? 3 : 2.4}"/>`;
    if (p.thao === 'dat') {
      if (hidden.has(v)) svg += `<rect x="${x - 15}" y="${TS_LBL - 21}" width="30" height="28" rx="8" fill="#fff8e6" stroke="#f0c36b" stroke-width="2" stroke-dasharray="4 3"/>`;
      else svg += `<text class="ts-num" x="${x}" y="${TS_LBL}" text-anchor="middle">${v}</text>`;
    }
  }
  // chấm đỏ trên tia cho số đã chọn/đã đặt đúng
  for (const [, w] of th.placed) svg += `<circle cx="${g.x(p.tu + w)}" cy="${TS_Y}" r="6.5" fill="#e5484d" stroke="#fff" stroke-width="2"/>`;
  const m = p.the.length, gap = Math.min(60, (TS_W - 40) / Math.max(m, 1));
  p.the.forEach((k, i) => {
    const done = placed.has(i);
    let x, y;
    if (p.thao === 'chon') { x = g.x(+k); y = TS_LBL - 4; }
    else if (done) { x = g.x(p.tu + placed.get(i)); y = TS_LBL - 7; }
    else { x = TS_W / 2 + (i - (m - 1) / 2) * gap; y = H - 30; }
    const glow = live && !done && th.wrongs >= 2 && p.thao === 'chon' && p.dung.includes(k);
    // đã chọn/đã đặt vẫn chạm được để bỏ, cho tới khi chấm đúng hết
    const cls = 'th-tok ts-tok' + (done ? ' done' : '') + (glow ? ' glow' : '') + (th.bad === i ? ' shake' : '') + (live ? ' live' : '');
    // ô số để chạm: rộng gần hết khoảng giữa hai vạch, cao 34 cho dễ bấm trên điện thoại
    const small = p.thao === 'chon', w = small ? Math.max(Math.min(g.step - 3, 40), 12 + 10 * k.length) : Math.max(36, 16 + 13 * k.length);
    const h = small ? 34 : 36;
    svg += `<g class="${cls}" data-tok="${i}" style="transform:translate(${x}px,${y}px)"${live ? ` tabindex="0" role="button" aria-label="Số ${tsEsc(k)}${done ? ' (chạm để bỏ)' : ''}"` : ''}>` +
      `<rect class="th-pad" x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${small ? 8 : 11}"/>` +
      `<text class="th-lbl${small ? ' ts-sm' : ''}" y="${small ? 6 : 8}" text-anchor="middle">${tsEsc(k)}</text></g>`;
  });
  return `<div class="th-wrap">${svg}</svg></div>`;
}
