/* Hình mẫu "diện tích" (01/12/2026): hình vuông / hình chữ nhật chia ô, cho hằng đẳng thức và nhân đa thức (Toán 8).
   \hinhmau{dien-tich}{kieu=binh-phuong; a=x; b=3; thao=chon; dung=ab}      hình vuông cạnh a+b chia 4 ô a², ab, ab, b²; chạm các ô của 2ab
   \hinhmau{dien-tich}{kieu=binh-phuong; a=x; b=3; thao=xem}                xem từng bước (nút Tiếp), cuối cùng hiện (a+b)² = a² + 2ab + b²
   \hinhmau{dien-tich}{kieu=hieu-binh-phuong; a=x; b=2}                     xem từng bước: a², cắt b², tách hai mảnh, ghép thành (a+b)(a−b)
   \hinhmau{dien-tich}{kieu=chu-nhat; doc=x; ngang=y,2; thao=chon; dung=2x}  chữ nhật chia ô: a(b+c) = ab + ac; doc=x,2; ngang=x,3 cho nhóm hạng tử
   Đọc tham số: dienTichFields (lib/latex.js) → {kieu, thao, doc, ngang (nhãn các đoạn cạnh), wd, wn (độ dài tương đối),
   the (nhãn các ô theo hàng), dung (ô cần chạm), trai, phai (hai vế đẳng thức); hieu-binh-phuong thêm a2, b2, tong, hieu}.
   thao=chon: chạm ô chỉ để chọn, Kiểm tra mới chấm (client/chonkiem.js). thao=xem: state.th.buoc, tới bước cuối là xong lượt. */
import { ckTh, ckChon, ckCoChon, ckKiemChon, ckXongChon, ckCls, ckR } from './chonkiem.js';
import { ctSvg, ctNoi } from './ctsvg.js';

const DT_W = 340, DT_NEXT = 200, DT_BACK = 201; // data-tok của nút Tiếp, nút Lùi
const DT_FILL = ['#dcebff', '#ffe6cc', '#ffe6cc', '#dcf5e3', '#f1e6ff', '#d9f3f1'];
const DT_LINE = '#14323a';
const dtSteps = p => p.kieu === 'hieu-binh-phuong' ? 4 : 3;
// Độ dài (px) các đoạn trên một cạnh: theo tỉ lệ, mỗi đoạn ít nhất 44 px để chạm được
const dtPx = (ws, unit) => ws.map(w => Math.max(44, w * unit));
const dtSum = xs => xs.reduce((s, x) => s + x, 0);

export function dienTichPick(p, state, i) {
  const th = ckTh(state);
  if (state.correct) return '';
  if (p.thao === 'xem') {
    const last = dtSteps(p) - 1;
    th.buoc = Math.max(0, Math.min(last, (th.buoc || 0) + (i === DT_NEXT ? 1 : i === DT_BACK ? -1 : 0)));
    if (th.buoc === last) state.correct = true;
    return '';
  }
  return i >= 0 && i < p.the.length ? ckChon(state, i, p.the.length) : '';
}
export const dienTichReady = (p, state) => p.thao === 'chon' && ckCoChon(state);
export const dienTichCheck = (p, state) => p.thao === 'chon' ? ckKiemChon(state, p.dung, i => p.the[i]) : '';
export function dienTichFinish(p, state) {
  if (p.thao === 'chon') return ckXongChon(state, p.dung);
  state.th = { ...ckTh({}), buoc: dtSteps(p) - 1 };
  state.correct = true;
}

const dtRect = (x, y, w, h, fill, extra = '') => `<rect x="${ckR(x)}" y="${ckR(y)}" width="${ckR(w)}" height="${ckR(h)}" fill="${fill}" stroke="${DT_LINE}" stroke-width="2"${extra}/>`;
// Nhãn độ dài một đoạn: trên (ngang) hoặc bên trái (đứng), có vạch hai đầu
function dtCanhTren(x1, x2, y, t) {
  return `<path d="M${ckR(x1 + 2)} ${y}H${ckR(x2 - 2)}M${ckR(x1 + 2)} ${y - 4}v8M${ckR(x2 - 2)} ${y - 4}v8" stroke="#7a9399" stroke-width="1.4"/>` +
    `<rect x="${ckR((x1 + x2) / 2 - 20)}" y="${y - 10}" width="40" height="20" fill="#fff" rx="4"/>` + ctSvg(t, (x1 + x2) / 2, y, 17);
}
function dtCanhTrai(y1, y2, x, t) {
  return `<path d="M${x} ${ckR(y1 + 2)}V${ckR(y2 - 2)}M${x - 4} ${ckR(y1 + 2)}h8M${x - 4} ${ckR(y2 - 2)}h8" stroke="#7a9399" stroke-width="1.4"/>` +
    ctSvg(t, x - 8, (y1 + y2) / 2, 17, { anchor: 'end' });
}
// Đầu mũi tên hướng lên tại (x, y) (không dùng <marker>: hình có thể hiện hai lần trên trang, trùng id)
const dtMui = (x, y) => `<path d="M${ckR(x - 6)} ${ckR(y + 9)}L${ckR(x)} ${ckR(y)}L${ckR(x + 6)} ${ckR(y + 9)}" fill="none" stroke="#f08a24" stroke-width="2.5" stroke-linejoin="round"/>`;
// Nút trong hình (chỉ chạm, không kéo): Tiếp / Lùi
const dtNut = (tok, x, y, w, label, aria) => `<g class="th-tok hs-tok live dt-nut" data-tok="${tok}" tabindex="0" role="button" aria-label="${aria}">` +
  `<rect class="hs-pad" x="${ckR(x)}" y="${ckR(y)}" width="${w}" height="42" rx="12"/><text class="hs-txt" x="${ckR(x + w / 2)}" y="${ckR(y + 27)}" font-size="16" text-anchor="middle">${label}</text></g>`;

export function dienTich(p, state = {}, { live = false } = {}) {
  const th = state.th || ckTh({});
  return p.kieu === 'hieu-binh-phuong' ? dtHieu(p, state, th, live) : dtLuoi(p, state, th, live);
}

// Hình vuông (a+b)² và hình chữ nhật chia ô
function dtLuoi(p, state, th, live) {
  const sq = p.kieu === 'binh-phuong', xem = p.thao === 'xem', buoc = xem ? th.buoc || 0 : 2;
  const unit = sq ? 220 / dtSum(p.wn) : Math.min(250 / dtSum(p.wn), 170 / dtSum(p.wd));
  const ws = dtPx(p.wn, unit), hs = sq ? ws : dtPx(p.wd, unit), W = dtSum(ws), Hh = dtSum(hs);
  const x0 = ckR((DT_W - W) / 2 + 16), y0 = 34, eqY = y0 + Hh + 30;
  const H = eqY + 24 + (live && xem ? 58 : 0);
  let svg = `<svg class="th hs hs-dt" viewBox="0 0 ${DT_W} ${ckR(H)}" role="img" aria-label="${sq ? 'Hình vuông cạnh ' : 'Hình chữ nhật '}${ctNoi(p.trai)}">`;
  const xs = [x0], ys = [y0];
  ws.forEach(w => xs.push(xs.at(-1) + w));
  hs.forEach(h => ys.push(ys.at(-1) + h));
  // nhãn cạnh: trên là các đoạn ngang, trái là các đoạn đứng
  p.ngang.forEach((t, c) => { svg += dtCanhTren(xs[c], xs[c + 1], y0 - 14, t); });
  p.doc.forEach((t, r) => { svg += dtCanhTrai(ys[r], ys[r + 1], x0 - 10, t); });
  const C = p.ngang.length, ans = p.dung;
  p.the.forEach((t, i) => {
    const r = Math.floor(i / C), c = i % C, x = xs[c], y = ys[r], w = ws[c], h = hs[r];
    const fill = buoc >= 1 ? DT_FILL[sq ? i : (r * 2 + c) % DT_FILL.length] : '#f4f8f8';
    svg += dtRect(x, y, w, h, fill, buoc >= 1 ? '' : ' stroke-dasharray="6 4"');
    if (buoc < 1) return;
    const F = ckR(Math.min(22, Math.min(w, h) / 2.2)), lbl = ctSvg(t, x + w / 2, y + h / 2, F);
    if (xem) { svg += lbl; return; }
    const sel = th.sel.includes(i), glow = live && th.wrongs >= 2 && ans.includes(i);
    svg += `<g class="${ckCls(th, i, { live, sel, glow })}" data-tok="${i}"${live && !th.lock.includes(i) ? ` tabindex="0" role="button" aria-pressed="${sel}" aria-label="Ô ${ctNoi(t)}"` : ''}>` +
      `<rect class="hs-pad hs-cell" x="${ckR(x + 3)}" y="${ckR(y + 3)}" width="${ckR(w - 6)}" height="${ckR(h - 6)}" rx="6"/>${lbl}</g>`;
  });
  svg += `<rect x="${x0}" y="${y0}" width="${ckR(W)}" height="${ckR(Hh)}" fill="none" stroke="${DT_LINE}" stroke-width="3"/>`;
  if (state.correct || (xem && buoc >= 2)) svg += ctSvg(p.trai + '=' + p.phai, DT_W / 2, eqY, 20);
  if (live && xem) svg += dtNav(buoc, dtSteps(p), H - 50);
  return `<div class="th-wrap">${svg}</svg></div>`;
}
// Nút Lùi, chấm tiến độ, nút Tiếp
function dtNav(buoc, n, y) {
  let s = buoc > 0 ? dtNut(DT_BACK, 40, y, 56, '‹', 'Bước trước') : '';
  for (let k = 0; k < n; k++) s += `<circle cx="${DT_W / 2 - (n - 1) * 8 + k * 16}" cy="${y + 21}" r="4.5" fill="${k <= buoc ? '#0f7a6e' : '#cfe3e5'}"/>`;
  return s + (buoc < n - 1 ? dtNut(DT_NEXT, DT_W - 40 - 96, y, 96, 'Tiếp ›', 'Bước tiếp') : '');
}

// a² − b² = (a+b)(a−b): cắt hình vuông b², tách phần còn lại thành hai hình chữ nhật, ghép lại
function dtHieu(p, state, th, live) {
  const buoc = th.buoc || 0, r = Math.min(.55, Math.max(.25, p.wd[1] / p.wd[0]));
  // x0 chừa chỗ nhãn a−b bên trái; bước cuối (hình chữ nhật thấp) thì đẳng thức lên sát hình
  const A = Math.min(180, 270 / (1 + r)), B = A * r, D = A - B, x0 = 60, y0 = 34, eqY = buoc >= 3 ? y0 + D + 58 : y0 + A + 34;
  const H = eqY + 24 + (live ? 58 : 0), blue = DT_FILL[0], org = DT_FILL[1];
  let svg = `<svg class="th hs hs-dt" viewBox="0 0 ${DT_W} ${ckR(H)}" role="img" aria-label="Hình vuông cạnh ${ctNoi(p.doc[0])} bỏ đi hình vuông cạnh ${ctNoi(p.doc[1])}">`;
  if (buoc === 0) {
    svg += dtRect(x0, y0, A, A, blue) + ctSvg(p.a2, x0 + A / 2, y0 + A / 2, 24) +
      dtCanhTren(x0, x0 + A, y0 - 14, p.doc[0]) + dtCanhTrai(y0, y0 + A, x0 - 10, p.doc[0]);
  } else if (buoc === 1) {
    svg += `<path d="M${x0} ${y0}H${ckR(x0 + A)}V${ckR(y0 + D)}H${ckR(x0 + D)}V${ckR(y0 + A)}H${x0}Z" fill="${blue}" stroke="${DT_LINE}" stroke-width="2"/>` +
      dtRect(x0 + D, y0 + D, B, B, '#fff', ' stroke-dasharray="6 4" opacity=".7"') +
      `<g opacity=".55">${ctSvg(p.b2, x0 + D + B / 2, y0 + D + B / 2, 18)}</g>` +
      ctSvg(p.trai, x0 + D / 2 + 8, y0 + D / 2, 20) +
      dtCanhTren(x0, x0 + A, y0 - 14, p.doc[0]) + dtCanhTrai(y0, y0 + A, x0 - 10, p.doc[0]) +
      dtCanhTren(x0 + D, x0 + A, y0 + A + 14, p.doc[1]);
  } else {
    const moved = buoc >= 3;
    svg += dtRect(x0, y0, A, D, blue) + (moved ? dtRect(x0 + A, y0, B, D, org) : dtRect(x0, y0 + D, D, B, org));
    if (!moved) {
      svg += dtCanhTren(x0, x0 + A, y0 - 14, p.doc[0]) + dtCanhTrai(y0, y0 + D, x0 - 10, p.hieu) + dtCanhTrai(y0 + D, y0 + A, x0 - 10, p.doc[1]) +
        dtCanhTren(x0, x0 + D, y0 + A + 14, p.hieu) +
        `<path d="M${ckR(x0 + D + 8)} ${ckR(y0 + D + B / 2)}c${ckR(B * .6)} 0 ${ckR(B)} ${ckR(-B * .3)} ${ckR(B * .9)} ${ckR(-B * .9)}" fill="none" stroke="#f08a24" stroke-width="2.5" stroke-dasharray="5 4"/>` +
        dtMui(x0 + D + 8 + B * .9, y0 + D + B / 2 - B * .9); // mũi tên: mảnh cam sẽ quay lên ghép bên phải
    } else {
      svg += dtCanhTren(x0, x0 + A, y0 - 14, p.doc[0]) + dtCanhTren(x0 + A, x0 + A + B, y0 - 14, p.doc[1]) + dtCanhTrai(y0, y0 + D, x0 - 10, p.hieu) +
        dtCanhTren(x0, x0 + A + B, y0 + D + 16, p.tong) +
        `<rect x="${x0}" y="${y0}" width="${ckR(A + B)}" height="${ckR(D)}" fill="none" stroke="${DT_LINE}" stroke-width="3"/>`;
    }
  }
  if (state.correct || buoc >= 3) svg += ctSvg(p.trai + '=' + p.phai, DT_W / 2, eqY, 20);
  if (live) svg += dtNav(buoc, dtSteps(p), H - 50);
  return `<div class="th-wrap">${svg}</svg></div>`;
}
