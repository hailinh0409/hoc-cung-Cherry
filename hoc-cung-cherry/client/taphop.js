/* Hình mẫu "tập hợp" (thầy duyệt 30/11/2026): vẽ bằng SVG trong app, không qua TikZ.
   \hinhmau{tap-hop}{ten=A; thao=xep; the=tao,chuoi,dau; dung=tao,dau}
   thao: xep (thả thẻ thuộc tập vào vòng) · liet-ke (chạm chữ để ghi tập, chữ trùng bị báo)
         chon-so (chọn số thỏa điều kiện, giống xep) · hai-vung (hai vòng lồng nhau, vd ℕ ⊃ ℕ*; thả mỗi thẻ vào đúng vùng)
         giao (01/12/2026: hai vòng cắt nhau vong=Ư(12),Ư(18); a=, b= các thẻ thuộc từng tập; vùng 0 = chỉ A, 1 = chỉ B, 2 = chung;
               thẻ không thuộc tập nào để ở hàng chờ; ten= tên phần chung (vd ƯC(12,18)) thì có dòng "ƯC(12,18) = { … }")
   Thẻ, tên tập viết được số mũ (2^2, 3^{10}) và tên dài (Ư(12), BC(4,6)): client/ctsvg.js.
   Hình vẽ lại từ trạng thái state.th = {placed:[[thẻ, vùng]], wrongs, bad}; kéo thả chỉ cập nhật trạng thái. */

// Bộ biểu tượng phẳng, hộp 40×40, cùng một kiểu vẽ
export const TH_ICON = {
  tao: '<path d="M20 12c-3-3-11-3-13 5-2 8 3 18 8 19 2 .4 3-1 5-1s3 1.4 5 1c5-1 10-11 8-19-2-8-10-8-13-5z" fill="#e5484d"/><path d="M13 16c-2 2-3 6-2 9" stroke="#fff" stroke-opacity=".55" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M20 12c0-3 1-6 3-8" stroke="#7a4330" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M22 8c3-3 8-3 10 0-3 3-7 3-10 0z" fill="#5cc35a"/>',
  dau: '<path d="M8 15c2-4 22-4 24 0 2 6-6 20-12 21-6-1-14-15-12-21z" fill="#ef3b55"/><path d="M9 14l5-5 3 4 3-6 3 6 3-4 5 5c-4 2-18 2-22 0z" fill="#5cc35a"/><g fill="#ffe14d"><circle cx="15" cy="20" r="1.2"/><circle cx="21" cy="21" r="1.2"/><circle cx="26" cy="19" r="1.2"/><circle cx="18" cy="26" r="1.2"/><circle cx="24" cy="26" r="1.2"/><circle cx="21" cy="31" r="1.2"/></g>',
  cherry: '<path d="M22 6c-3 8-9 12-12 16M22 6c0 9 4 14 8 17" stroke="#3b8a35" stroke-width="2.4" fill="none" stroke-linecap="round"/><circle cx="11" cy="27" r="7.5" fill="#d92d4a"/><circle cx="29" cy="28" r="7.5" fill="#ef3b55"/><circle cx="9" cy="24.5" r="2" fill="#fff" opacity=".5"/><circle cx="27" cy="25.5" r="2" fill="#fff" opacity=".5"/><path d="M22 6c3-3 7-3 9 0-3 2-6 2-9 0z" fill="#5cc35a"/>',
  chuoi: '<path d="M8 10c-2 12 6 23 22 22 3 0 4-3 1-4-12 1-17-7-17-18 0-3-6-3-6 0z" fill="#ffd23f"/><path d="M11 12c0 9 5 15 13 17" stroke="#d6a90b" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M8 10l1-4 4 1-1 3z" fill="#7a4330"/>',
  cam: '<circle cx="20" cy="22" r="13" fill="#ff9f2e"/><g fill="#e8841a"><circle cx="15" cy="19" r="1"/><circle cx="23" cy="17" r="1"/><circle cx="26" cy="25" r="1"/><circle cx="17" cy="28" r="1"/></g><path d="M14 16c-2 2-3 5-2 8" stroke="#fff" stroke-opacity=".5" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M20 9c3-4 8-4 10-1-3 3-7 3-10 1z" fill="#5cc35a"/>',
  nho: '<g fill="#8b5cf6"><circle cx="14" cy="15" r="5"/><circle cx="24" cy="15" r="5"/><circle cx="19" cy="22" r="5"/><circle cx="29" cy="21" r="4.5" fill="#7c4ddf"/><circle cx="14" cy="26" r="4.5" fill="#7c4ddf"/><circle cx="23" cy="29" r="5"/><circle cx="18" cy="34" r="4"/></g><path d="M19 10c0-3 2-6 5-7" stroke="#7a4330" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M21 8c3-3 8-2 9 1-3 2-6 2-9-1z" fill="#5cc35a"/>',
  le: '<path d="M20 9c-4 0-5 5-5 8-4 3-7 7-6 12 1 6 6 8 11 8s10-2 11-8c1-5-2-9-6-12 0-3-1-8-5-8z" fill="#a3d65c"/><path d="M14 24c-1 3 0 6 2 8" stroke="#fff" stroke-opacity=".55" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M20 9c0-2 1-4 3-5" stroke="#7a4330" stroke-width="2.4" fill="none" stroke-linecap="round"/>',
  dua: '<path d="M5 14h30c0 12-7 20-15 20S5 26 5 14z" fill="#3fae5a"/><path d="M8 14h24c0 9-5 16-12 16S8 23 8 14z" fill="#ff5d6c"/><g fill="#2a1410"><ellipse cx="15" cy="19" rx="1" ry="1.6"/><ellipse cx="20" cy="23" rx="1" ry="1.6"/><ellipse cx="25" cy="19" rx="1" ry="1.6"/></g>',
};
export const TH_NAME = { tao: 'táo', dau: 'dâu', cherry: 'cherry', chuoi: 'chuối', cam: 'cam', nho: 'nho', le: 'lê', dua: 'dưa hấu' };
export const thIcon = (key, cls = 'th-ic') => TH_ICON[key]
  ? `<svg class="${cls}" viewBox="0 0 40 40" role="img" aria-label="${TH_NAME[key]}">${TH_ICON[key]}</svg>` : '';

import { ctSpans, ctRong, ctHtml, ctNoi } from './ctsvg.js';

const TH_W = 340;
const thEsc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const thSets = p => p.thao === 'giao'
  ? [{ ten: p.vong[0], cx: 120, cy: 122, rx: 118, ry: 92, fill: '#ef3b55', op: .1, stroke: '#ef3b55', lx: 6 },
     { ten: p.vong[1], cx: 220, cy: 122, rx: 118, ry: 92, fill: '#2f80ed', op: .1, stroke: '#2f80ed', rx0: 334 }]
  : p.thao === 'hai-vung'
  ? [{ ten: p.vong[0], cx: 170, cy: 100, rx: 155, ry: 88, fill: '#eef6ff', stroke: '#2f80ed' },
     { ten: p.vong[1], cx: 205, cy: 104, rx: 100, ry: 62, fill: '#fff3e2', stroke: '#f08a24' }]
  : [{ ten: p.ten, cx: 170, cy: 90, rx: 150, ry: 76, fill: '#fff0f1', stroke: '#ef3b55' }];
const TH_SPOTS = {
  one: [[110, 70], [170, 62], [230, 70], [140, 118], [200, 118], [260, 110], [80, 100], [290, 80]],
  ring: [[52, 104], [80, 150], [60, 60], [100, 40]],
  inner: [[150, 100], [200, 78], [250, 95], [195, 135], [245, 140], [280, 110]],
  // giao: chỉ A, chỉ B (đối xứng), phần chung (hình thấu kính giữa hai vòng)
  gA: [[56, 98], [56, 150], [100, 56], [100, 190]],
  gB: [[284, 98], [284, 150], [240, 56], [240, 190]],
  gC: [[147, 96], [193, 96], [147, 148], [193, 148], [170, 52], [170, 192]],
};
// giao nhiều hơn 6 thẻ: hàng chờ hai dòng (thẻ không chồng lên nhau)
const thTwo = p => p.thao === 'giao' && p.the.length > 6;
const thHeight = p => p.thao === 'giao' ? (thTwo(p) ? 330 : 278) : p.thao === 'hai-vung' ? 260 : 240;
const thIn = (p, k) => [p.a.includes(k), p.b.includes(k)];
// Vùng đúng của thẻ: 0 = trong tập (một vòng) hoặc vòng ngoài; 1 = vòng trong (hai-vung); -1 = ngoài tập
function thTarget(p, k) {
  if (p.thao === 'hai-vung') return p.trong.includes(k) ? 1 : 0;
  if (p.thao === 'giao') { const [a, b] = thIn(p, k); return a && b ? 2 : a ? 0 : b ? 1 : -1; }
  if (p.thao === 'liet-ke') return 0;
  return p.dung.includes(k) ? 0 : -1;
}

// Chọn rồi mới chấm (thầy chốt 30/11/2026: chạm chỉ để chọn, bấm Kiểm tra mới chấm).
// Thả/chạm thẻ i vào vùng where (tap = chạm: thẻ chưa đặt thì cho vào tập, thẻ đã đặt thì lấy ra). Đặt sai chỗ vẫn được, đến Kiểm tra mới biết.
export function tapHopPick(p, state, i, where, tap) {
  const th = state.th ||= { placed: [], wrongs: 0 };
  th.bad = -1;
  if (state.correct) return '';
  const at = th.placed.findIndex(([j]) => j === i);
  if (tap) {
    if (at >= 0) { th.placed.splice(at, 1); return ''; }
    if (p.thao === 'hai-vung' || p.thao === 'giao') return 'keo';
    where = 0;
  }
  if (at >= 0) th.placed.splice(at, 1);
  if (where !== -1) th.placed.push([i, where]);
  return '';
}
// Đủ để bấm Kiểm tra: hai vùng thì mọi thẻ đã vào vòng; còn lại có ít nhất một thẻ
export function tapHopReady(p, state) {
  const n = state.th?.placed.length || 0;
  return p.thao === 'hai-vung' ? n >= p.the.length : n > 0;
}
// Chấm: thẻ sai chỗ (và chữ ghi trùng) trả về hàng chờ, thẻ đúng giữ nguyên. Trả về 'sai:thẻ', 'trung:chữ', 'thieu' hoặc '' (đúng hết).
export function tapHopCheck(p, state) {
  const th = state.th ||= { placed: [], wrongs: 0 };
  th.bad = -1;
  const seen = new Set();
  let said = '';
  th.placed = th.placed.filter(([i, w]) => {
    const k = p.the[i];
    if (p.thao === 'liet-ke' && seen.has(k)) { if (!said) { said = 'trung:' + k; th.bad = i; } return false; }
    seen.add(k);
    if (w === thTarget(p, k)) return true;
    if (!said || said.startsWith('trung')) { said = 'sai:' + k; th.bad = i; }
    return false;
  });
  const need = p.thao === 'liet-ke' ? new Set(p.the).size : p.the.filter(x => thTarget(p, x) !== -1).length;
  if (!said && th.placed.length >= need) { state.correct = true; return ''; }
  th.wrongs++;
  return said || 'thieu';
}
// Hoàn thành hộ (khi học sinh bỏ qua hoặc giáo viên nhảy phần)
export function tapHopFinish(p, state) {
  const th = state.th = { placed: [], wrongs: 0 };
  const seen = new Set();
  p.the.forEach((k, i) => { const t = thTarget(p, k); if (t === -1 || seen.has(k) && p.thao === 'liet-ke') return; seen.add(k); th.placed.push([i, t]); });
  state.correct = true;
}
// Chữ có số mũ thì <sup>, còn lại giữ nguyên như cũ
const thTxt = s => /\^/.test(s) ? ctHtml(s) : thEsc(s);
const thHasMu = s => /\^/.test(s);
// Bề rộng ô tên tập hợp (chữ Baloo đậm cỡ 22): 1 kí tự 36, 2 kí tự 44 như cũ; dài hơn (Ư(12), BC(4,6)) thì nới theo chữ
const thBadgeW = t => { const n = [...String(t).replace(/[\^{}]/g, '')].length; return n <= 1 ? 36 : n === 2 ? 44 : Math.max(44, Math.round(ctRong(t, 22, { it: false }) * 1.08 + 16)); };
// Chữ trên thẻ: có số mũ thì vẽ số mũ nâng lên (chữ cái nghiêng như MathJax); không thì như cũ
const thLbl = (k, F = 22) => thHasMu(k) ? ctSpans(k, F) : thEsc(k);
// Chữ viết tập hợp (liệt kê, chọn số): "B = {2; 3; 4}"
export function tapHopLine(p, state) {
  const th = state.th || { placed: [] };
  const items = th.placed.filter(([, w]) => p.thao !== 'giao' || w === 2).map(([i]) => thTxt(p.the[i]));
  return `${thTxt(p.ten)} = { ${items.length ? items.map(x => `<b>${x}</b>`).join(' ; ') : '…'} }`;
}

export function tapHop(p, state = {}, { live = false } = {}) {
  const th = state.th || { placed: [], wrongs: 0 }, sets = thSets(p);
  // giao, hình tĩnh mà mọi thẻ đã vào vòng (trang Tóm tắt): bỏ hàng chờ trống
  const H = p.thao === 'giao' && !live && th.placed.length === p.the.length ? 222 : thHeight(p);
  let svg = `<svg class="th" viewBox="0 0 ${TH_W} ${H}" role="img" aria-label="Hình tập hợp ${thEsc(p.ten || sets.map(s => s.ten).join(', '))}" data-sets='${JSON.stringify(sets.map(({ cx, cy, rx, ry }) => [cx, cy, rx, ry]))}'${p.thao === 'giao' ? ' data-giao="1"' : ''}>`;
  for (const s of sets) {
    svg += `<ellipse cx="${s.cx}" cy="${s.cy}" rx="${s.rx}" ry="${s.ry}" fill="${s.fill}"${s.op ? ` fill-opacity="${s.op}"` : ''} stroke="${s.stroke}" stroke-width="3.5"/>`;
  }
  for (const s of sets) {
    // ô tên: như cũ ở góc trên trái của vòng; hai vòng giao nhau thì ở hai góc trên của hình
    const w = thBadgeW(s.ten), tx = s.lx !== undefined ? s.lx + 18 : s.rx0 !== undefined ? s.rx0 - w + 18 : s.cx - s.rx * .78;
    const ty = s.lx !== undefined || s.rx0 !== undefined ? 22 : s.cy - s.ry * .78;
    svg += `<g transform="translate(${tx},${ty})"><rect x="-18" y="-16" width="${w}" height="32" rx="10" fill="${s.stroke}"/>` +
      `<text class="th-lbl" x="${w === 36 ? 0 : -18 + w / 2}" y="8" text-anchor="middle" fill="#fff" style="fill:#fff">${thHasMu(s.ten) ? ctSpans(s.ten, 22, { it: false }) : thEsc(s.ten)}</text></g>`;
  }
  const count = { 0: 0, 1: 0, 2: 0 }, pos = {};
  for (const [i, where] of th.placed) {
    const list = p.thao === 'giao' ? [TH_SPOTS.gA, TH_SPOTS.gB, TH_SPOTS.gC][where] : p.thao === 'hai-vung' ? (where ? TH_SPOTS.inner : TH_SPOTS.ring) : TH_SPOTS.one;
    pos[i] = list[count[where]++ % list.length];
  }
  const two = thTwo(p), per = two ? Math.ceil(p.the.length / 2) : p.the.length, gap = Math.min(56, (TH_W - 30) / per);
  p.the.forEach((k, i) => {
    const row = two && i >= per ? 1 : 0, j = i - row * per, m = row ? p.the.length - per : per;
    const [x, y] = pos[i] || [TH_W / 2 + (j - (m - 1) / 2) * gap, H - 30 - (two && !row ? 52 : 0)];
    const placed = !!pos[i];
    const glow = live && !placed && th.wrongs >= 2 && thTarget(p, k) !== -1 &&
      !(p.thao === 'liet-ke' && th.placed.some(([j]) => p.the[j] === k));
    // thẻ đã đặt vẫn chạm được (lấy ra) cho tới khi chấm đúng hết
    const cls = 'th-tok' + (placed ? ' done' : '') + (glow ? ' glow' : '') + (th.bad === i ? ' shake' : '') + (live ? ' live' : '');
    const body = TH_ICON[k]
      ? `<circle class="th-pad" r="23"/><g transform="translate(-20,-20)">${TH_ICON[k]}</g>`
      : `<rect class="th-pad" x="-21" y="-21" width="42" height="42" rx="12"/><text class="th-lbl" y="8" text-anchor="middle">${thLbl(k)}</text>`;
    svg += `<g class="${cls}" data-tok="${i}" style="transform:translate(${x}px,${y}px)"${live ? ` tabindex="0" role="button" aria-label="${thEsc(TH_NAME[k] || (thHasMu(k) ? ctNoi(k) : k))}${placed ? ' (chạm để lấy ra)' : ''}"` : ''}>${body}</g>`;
  });
  svg += '</svg>';
  const line = p.thao === 'liet-ke' || p.thao === 'chon-so' || (p.thao === 'giao' && p.ten) ? `<div class="th-line">${tapHopLine(p, state)}</div>` : '';
  return `<div class="th-wrap">${svg}${line}</div>`;
}
