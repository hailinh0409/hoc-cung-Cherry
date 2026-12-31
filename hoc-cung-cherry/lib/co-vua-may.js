// Máy chơi cờ vua, chạy ngay trên máy em (public/co-vua.js), ba mức: 1 dễ, 2 vừa, 3 khó. Tìm nước alpha-beta, có giới hạn thời gian cho máy yếu.
import { cvNuoc, cvDi, cvChieu, cvBen } from './co-vua-luat.js';
const CV_GIA = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 0 };
// Điểm một thế cờ, nhìn từ bên đang tới lượt: giá quân + quân đứng gần trung tâm + tốt tiến gần phong cấp + vua an toàn
function cvDiem(s) {
  let d = 0, nang = 0;
  for (let i = 0; i < 64; i++) { const k = s.b[i].toLowerCase(); if (k && k !== 'p' && k !== 'k') nang += CV_GIA[k]; }
  for (let i = 0; i < 64; i++) {
    const p = s.b[i]; if (!p) continue;
    const w = cvBen(p) === 'w', k = p.toLowerCase(), r = i >> 3, c = i & 7, tam = 3.5 - Math.max(Math.abs(r - 3.5), Math.abs(c - 3.5)), len = w ? 6 - r : r - 1;
    let v = CV_GIA[k];
    if (k === 'p') v += len * len * 2 + (c > 1 && c < 6 ? tam * 6 : 0);
    else if (k === 'n') v += tam * 14;
    else if (k === 'b') v += tam * 8 + (len >= 0 ? 6 : 0);
    else if (k === 'q') v += tam * 2;
    else if (k === 'r') v += len === 5 ? 20 : 0;
    else v += nang > 2600 ? (r === (w ? 7 : 0) ? 0 : -30) + (c === 6 || c === 2 ? 30 : 0) : tam * 12;
    d += w ? v : -v;
  }
  return s.t === 'w' ? d : -d;
}
const cvXep = (s, ds) => { for (const m of ds) { const a = s.b[m.t]; m.v = (a ? CV_GIA[a.toLowerCase()] * 10 - CV_GIA[s.b[m.f].toLowerCase()] : 0) + (m.p === 'q' ? 9000 : 0); } return ds.sort((a, b) => b.v - a.v); };
function cvYen(s, a, b, H) { // hết độ sâu thì tính nốt các nước ăn quân
  const d = cvDiem(s); if (d >= b) return b; if (d > a) a = d;
  if (Date.now() > H.han) { H.het = true; return a; }
  for (const m of cvXep(s, cvNuoc(s, true))) { const v = -cvYen(cvDi(s, m), -b, -a, H); if (v >= b) return b; if (v > a) a = v; }
  return a;
}
function cvTim(s, sau, a, b, H) {
  if (H.het || Date.now() > H.han) { H.het = true; return 0; }
  if (sau <= 0) return cvYen(s, a, b, H);
  const ds = cvNuoc(s); if (!ds.length) return cvChieu(s) ? -90000 - sau : 0;
  if (s.h >= 100) return 0;
  for (const m of cvXep(s, ds)) { const v = -cvTim(cvDi(s, m), sau - 1, -b, -a, H); if (H.het) return 0; if (v >= b) return b; if (v > a) a = v; }
  return a;
}
// Chọn nước cho máy. Dễ: hay đi ngẫu nhiên; vừa: nhìn trước 2 nước; khó: nhìn sâu dần tới khi hết giờ nghĩ.
export function cvMayDi(s, muc, rand = Math.random, giay = 1200) {
  let ds = cvNuoc(s); if (!ds.length) return null;
  const boc = a => a[Math.floor(rand() * a.length)];
  if (muc === 1 && rand() < 0.35) return boc(ds);
  const H = { han: Date.now() + giay, het: false }, sauMax = muc === 3 ? 6 : muc === 2 ? 2 : 1, lech = muc === 3 ? 8 : muc === 2 ? 25 : 60;
  ds.forEach(m => { m.d = 0; }); cvXep(s, ds);
  for (let sau = 1; sau <= sauMax; sau++) {
    let tot = -1e9; const kq = [];
    for (const m of ds) {
      const v = -cvTim(cvDi(s, m), sau - 1, -1e9, -(tot - lech), H); if (H.het) break;
      kq.push([m, v]); if (v > tot) tot = v;
    }
    if (H.het) break; // tầng này chưa xong: giữ kết quả tầng trước
    for (const [m, v] of kq) m.d = v;
    ds.sort((a, b) => b.d - a.d);
    if (tot > 80000) break;
  }
  if (ds[0].d > 80000) return ds[0];
  return boc(ds.filter(m => m.d > ds[0].d - lech)); // các nước gần ngang nhau: bốc ngẫu nhiên để ván nào cũng khác
}

// ---- Đố thế cờ: chiếu hết trong n nước ----
// Sau nước vừa đi, bên đang tới lượt (s) có bị chiếu hết trong tối đa n nước nữa của bên kia không (n = 1: phải hết ngay)
export function cvBiHet(s, n) {
  const ds = cvNuoc(s); if (!ds.length) return cvChieu(s);
  if (n <= 1) return false;
  return ds.every(m => cvCoHet(cvDi(s, m), n - 1));
}
// Bên đang tới lượt có nước chiếu hết trong n nước không
export function cvCoHet(s, n) { return cvNuoc(s).some(m => { const x = cvDi(s, m); return (n > 1 || cvChieu(x)) && cvBiHet(x, n); }); }
// Nước chống đỡ lâu nhất khi bên kia còn n nước để chiếu hết
export function cvDo(s, n) { const ds = cvNuoc(s); return ds.find(m => n > 1 && !cvCoHet(cvDi(s, m), n - 1)) || ds[0]; }
