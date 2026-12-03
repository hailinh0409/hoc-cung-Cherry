/* Hình mẫu "phân tích ra thừa số nguyên tố theo cột dọc" (30/11/2026). Đọc tham số: cotDocFields (lib/latex.js).
   \hinhmau{cot-doc}{so=84}
   Bảng hai cột: số đang phân tích bên trái, số nguyên tố chia bên phải. Mỗi dòng học sinh chạm một số ở hàng nút (chỉ để chọn),
   bấm Kiểm tra: chia hết thì app ghi số đó vào cột phải và ghi thương xuống dòng dưới; tới 1 thì hiện kết quả 84 = 2²·3·7.
   Sai thì Cherry nhắc theo lí do: khong-chia (không chia hết), hop-so (không phải số nguyên tố), nho (chia=nho: chưa phải số nhỏ nhất).
   state.th = { steps: [các số đã chia đúng], sel: chỉ số nút đang chọn (-1: chưa), wrongs, bad: chỉ số nút vừa sai } */
import { thuaSoNguyenTo } from '../lib/latex.js';
import { ckR, ckEsc } from './chonkiem.js';

const CD_W = 340, CD_RH = 36, CD_INK = '#14323a', CD_NEW = '#0f7a6e';
const cdTh = state => state.th ||= { steps: [], sel: -1, wrongs: 0, bad: -1 };
const cdCur = (p, steps) => steps.reduce((n, v) => n / v, p.so);
const cdLa = n => n >= 2 && thuaSoNguyenTo(n).length === 1;

export function cotDocPick(p, state, i) {
  const th = cdTh(state);
  if (state.correct) return '';
  delete state.msg;
  th.sel = th.sel === i ? -1 : i;
  th.bad = -1;
  return '';
}
export const cotDocCan = (p, state) => !state.correct && state.th?.sel >= 0;
export function cotDocCheck(p, state) {
  const th = cdTh(state), i = th.sel, v = p.chon[i], cur = cdCur(p, th.steps);
  th.sel = -1;
  if (!(i >= 0) || state.correct) return '';
  const why = !cdLa(v) ? 'hop-so' : cur % v ? 'khong-chia' : p.chia === 'nho' && v !== thuaSoNguyenTo(cur)[0] ? 'nho' : '';
  if (why) { th.bad = i; th.wrongs++; return 'sai:' + why; }
  th.steps.push(v); th.bad = -1;
  if (cur / v === 1) state.correct = true;
  return '';
}
export function cotDocFinish(p, state) {
  state.th = { steps: p.thua.slice(), sel: -1, wrongs: 0, bad: -1 };
  state.correct = true;
}

// Kết quả kiểu MathJax: 84 = 2²·3·7 (số mũ là chữ nhỏ nâng lên bằng dy, máy cũ không có baseline-shift)
// viet=tich (mặc định, 03/12/2026: trạm chia cột dọc chưa học viết gọn): 60 = 2·2·3·5; viet=luythua: 60 = 2²·3·5
function cdKetQua(p, steps, cx, y) {
  if (p.viet !== 'luythua') return `<text class="hs-so" x="${cx}" y="${y}" font-size="24" text-anchor="middle" style="fill:${CD_NEW}" font-weight="700">${p.so} = ${steps.slice().sort((a, b) => a - b).join('·')}</text>`;
  const dem = new Map();
  for (const v of steps.slice().sort((a, b) => a - b)) dem.set(v, (dem.get(v) || 0) + 1);
  let t = `<tspan>${p.so} = </tspan>`, first = true, up = false;
  for (const [v, m] of dem) {
    t += `<tspan${up ? ' dy="9"' : ''}>${first ? '' : '·'}${v}</tspan>` + (m > 1 ? `<tspan dy="-9" font-size="15">${m}</tspan>` : '');
    first = false; up = m > 1;
  }
  return `<text class="hs-so" x="${cx}" y="${y}" font-size="24" text-anchor="middle" style="fill:${CD_NEW}" font-weight="700">${t}</text>`;
}

export function cotDoc(p, state = {}, { live = false } = {}) {
  // hình đặt ở màn đọc / trang Tóm tắt (không thao tác, chưa làm): vẽ bảng đầy đủ
  const th = !live && !state.th ? { steps: p.thua.slice(), sel: -1, wrongs: 0, bad: -1 } : state.th || { steps: [], sel: -1, wrongs: 0, bad: -1 };
  const steps = th.steps, done = cdCur(p, steps) === 1;
  const nums = [p.so];
  for (const v of steps) nums.push(nums.at(-1) / v);
  const rows = nums.length, xm = 190, y0 = 10;
  let svg = '', y = y0;
  // đường kẻ dọc giữa hai cột
  svg += `<path d="M${xm} ${y0 + 2}V${y0 + rows * CD_RH - 4}" stroke="${CD_INK}" stroke-width="2.2" stroke-linecap="round"/>`;
  nums.forEach((n, r) => {
    const base = y + CD_RH / 2 + 8, fresh = r === rows - 1 && r > 0;
    svg += `<text class="hs-so" x="${xm - 14}" y="${base}" font-size="24" text-anchor="end"${fresh ? ` style="fill:${CD_NEW}" font-weight="700"` : ''}>${n}</text>`;
    if (r < steps.length) svg += `<text class="hs-so" x="${xm + 30}" y="${base}" font-size="24" text-anchor="middle">${steps[r]}</text>`;
    else if (!done) {
      // dòng đang làm: ô chờ số nguyên tố (đang chọn thì hiện số đó)
      const s = th.sel >= 0 ? p.chon[th.sel] : '?';
      svg += `<rect x="${xm + 8}" y="${y + 3}" width="44" height="${CD_RH - 6}" rx="8" fill="${th.sel >= 0 ? '#fff3c4' : '#fff'}" stroke="${th.sel >= 0 ? '#f0c36b' : '#9ad8d6'}" stroke-width="2" stroke-dasharray="${th.sel >= 0 ? 'none' : '4 3'}"/>` +
        `<text class="hs-so" x="${xm + 30}" y="${base}" font-size="22" text-anchor="middle"${th.sel >= 0 ? '' : ' style="fill:#8aa3a8"'}>${s}</text>`;
    }
    y += CD_RH;
  });
  if (done) { svg += cdKetQua(p, steps, CD_W / 2, y + 26); y += 42; }
  else if (live) {
    // hàng nút chọn số (mỗi nút 46 × 44)
    const m = p.chon.length, gap = 8, W = m * 46 + (m - 1) * gap, cy = y + 32, ok = thuaSoNguyenTo(cdCur(p, steps))[0];
    p.chon.forEach((v, i) => {
      const cx = (CD_W - W) / 2 + 23 + i * (46 + gap), sel = th.sel === i, glow = th.wrongs >= 2 && v === ok;
      svg += `<g class="th-tok hs-tok live${sel ? ' sel' : ''}${th.bad === i ? ' shake' : ''}${glow ? ' glow' : ''}" data-tok="${i}" style="transform:translate(${ckR(cx)}px,${ckR(cy)}px)" tabindex="0" role="button" aria-pressed="${sel}" aria-label="Chia cho ${v}">` +
        `<rect class="hs-pad" x="-23" y="-22" width="46" height="44" rx="11"/><text class="hs-so" x="0" y="8" font-size="22" text-anchor="middle">${v}</text></g>`;
    });
    y += 60;
  }
  const H = Math.ceil(y + 6);
  return `<div class="th-wrap"><svg class="th hs hs-cd" viewBox="0 0 ${CD_W} ${H}" role="${live ? 'group' : 'img'}" aria-label="${ckEsc('Phân tích ' + p.so + ' ra thừa số nguyên tố theo cột dọc')}">${svg}</svg></div>`;
}
