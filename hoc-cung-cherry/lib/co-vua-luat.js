// Luật cờ vua (31/12/2026), dùng chung cho máy chủ (lib/co-vua.js) và máy em (public/co-vua.js, scripts/build-app.mjs).
// Thế cờ: {b: 64 ô, t: lượt 'w'|'b', q: quyền nhập thành 'KQkq', e: ô bắt tốt qua đường hoặc -1, h: số nước không ăn quân/đi tốt}.
// Ô số 0 là a8, 7 là h8, 63 là h1. Quân trắng chữ hoa KQRBNP, đen chữ thường, ô trống ''. Nước đi viết "e2e4", phong cấp "e7e8q".
// Kiểm thử đếm số thế cờ (perft) đúng với số đã công bố: tests/co-vua.test.mjs.
const CV_DAU = 'rnbqkbnrpppppppp' + '.'.repeat(32) + 'PPPPPPPPRNBQKBNR';
const CV_CHEO = [[-1, -1], [-1, 1], [1, -1], [1, 1]], CV_THANG = [[-1, 0], [1, 0], [0, -1], [0, 1]];
const CV_MA = [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]];
const CV_HUONG = { b: CV_CHEO, r: CV_THANG, q: CV_CHEO.concat(CV_THANG), k: CV_CHEO.concat(CV_THANG), n: CV_MA };
export function cvMoi() { return { b: CV_DAU.split('').map(c => (c === '.' ? '' : c)), t: 'w', q: 'KQkq', e: -1, h: 0 }; }
export function cvBen(p) { return p ? (p < 'a' ? 'w' : 'b') : ''; }
export function cvO(i) { return 'abcdefgh'[i & 7] + (8 - (i >> 3)); }
export function cvSo(s) { return 'abcdefgh'.indexOf(s[0]) + (8 - Number(s[1])) * 8; }
export function cvFen(f) { // đọc thế cờ từ FEN (kiểm thử)
  const [a, t, q, e, h] = f.split(' ');
  return { b: a.replace(/\//g, '').replace(/\d/g, d => '.'.repeat(+d)).split('').map(c => (c === '.' ? '' : c)), t, q: q === '-' ? '' : q, e: !e || e === '-' ? -1 : cvSo(e), h: +h || 0 };
}

// Ô i có bị bên `ben` tấn công không
export function cvBiDanh(b, i, ben) {
  const r = i >> 3, c = i & 7, hoa = ben === 'w', P = x => (hoa ? x.toUpperCase() : x);
  const rt = r + (hoa ? 1 : -1); // tốt trắng đánh lên trên: đứng ở hàng dưới ô i
  if (rt >= 0 && rt < 8 && ((c > 0 && b[rt * 8 + c - 1] === P('p')) || (c < 7 && b[rt * 8 + c + 1] === P('p')))) return true;
  for (const [dr, dc] of CV_MA) { const y = r + dr, x = c + dc; if (y >= 0 && y < 8 && x >= 0 && x < 8 && b[y * 8 + x] === P('n')) return true; }
  for (let k = 0; k < 8; k++) {
    const [dr, dc] = CV_HUONG.q[k], xa = k < 4 ? P('b') : P('r');
    for (let y = r + dr, x = c + dc, n = 1; y >= 0 && y < 8 && x >= 0 && x < 8; y += dr, x += dc, n++) {
      const p = b[y * 8 + x];
      if (!p) continue;
      if (p === xa || p === P('q') || (n === 1 && p === P('k'))) return true;
      break;
    }
  }
  return false;
}
export function cvChieu(s, ben = s.t) { return cvBiDanh(s.b, s.b.indexOf(ben === 'w' ? 'K' : 'k'), ben === 'w' ? 'b' : 'w'); }

// Đi một nước {f, t, p?} (không kiểm tra luật), trả thế cờ mới
export function cvDi(s, m) {
  const b = s.b.slice(), p = b[m.f], an = b[m.t], tot = p === 'P' || p === 'p', w = s.t === 'w';
  b[m.t] = m.p ? (w ? m.p.toUpperCase() : m.p) : p; b[m.f] = '';
  if (tot && m.t === s.e) b[m.t + (w ? 8 : -8)] = '';
  if ((p === 'K' || p === 'k') && Math.abs(m.t - m.f) === 2) { const phai = m.t > m.f, x = phai ? m.t + 1 : m.t - 2; b[phai ? m.t - 1 : m.t + 1] = b[x]; b[x] = ''; }
  let q = s.q;
  if (q) for (const [o, x] of [[60, 'KQ'], [63, 'K'], [56, 'Q'], [4, 'kq'], [7, 'k'], [0, 'q']]) if (m.f === o || m.t === o) for (const c of x) q = q.replace(c, '');
  return { b, t: w ? 'b' : 'w', q, e: tot && Math.abs(m.t - m.f) === 16 ? (m.f + m.t) / 2 : -1, h: tot || an ? 0 : s.h + 1 };
}

// Mọi nước hợp lệ (vua không bị chiếu sau khi đi). chiAn: chỉ nước ăn quân, phong cấp (cho máy tính nước)
export function cvNuoc(s, chiAn) {
  const { b, t } = s, w = t === 'w', kia = w ? 'b' : 'w', ra = [];
  const them = (f, to, p) => { const m = p ? { f, t: to, p } : { f, t: to }; if (!cvChieu(cvDi(s, m), t)) ra.push(m); };
  const tot = (f, to) => { if (to < 8 || to > 55) for (const p of 'qrbn') them(f, to, p); else them(f, to); };
  for (let i = 0; i < 64; i++) {
    const p = b[i];
    if (!p || cvBen(p) !== t) continue;
    const k = p.toLowerCase(), r = i >> 3, c = i & 7;
    if (k === 'p') {
      const d = w ? -8 : 8, x1 = i + d;
      if (!b[x1] && (!chiAn || x1 < 8 || x1 > 55)) { tot(i, x1); if (!chiAn && r === (w ? 6 : 1) && !b[x1 + d]) them(i, x1 + d); }
      for (const dc of [-1, 1]) { const x = c + dc; if (x >= 0 && x < 8 && (cvBen(b[x1 + dc]) === kia || x1 + dc === s.e)) tot(i, x1 + dc); }
      continue;
    }
    for (const [dr, dc] of CV_HUONG[k]) for (let y = r + dr, x = c + dc; y >= 0 && y < 8 && x >= 0 && x < 8; y += dr, x += dc) {
      const o = b[y * 8 + x];
      if (o ? cvBen(o) === kia : !chiAn) them(i, y * 8 + x);
      if (o || k === 'n' || k === 'k') break;
    }
    if (k === 'k' && !chiAn && i === (w ? 60 : 4) && s.q && !cvBiDanh(b, i, kia)) {
      if (s.q.includes(w ? 'K' : 'k') && !b[i + 1] && !b[i + 2] && !cvBiDanh(b, i + 1, kia)) them(i, i + 2);
      if (s.q.includes(w ? 'Q' : 'q') && !b[i - 1] && !b[i - 2] && !b[i - 3] && !cvBiDanh(b, i - 1, kia)) them(i, i - 2);
    }
  }
  return ra;
}
export function cvViet(m) { return cvO(m.f) + cvO(m.t) + (m.p || ''); }
export function cvDoc(x) { return /^[a-h][1-8][a-h][1-8][qrbn]?$/.test(x || '') ? { f: cvSo(x), t: cvSo(x.slice(2)), ...(x[4] ? { p: x[4] } : {}) } : null; }

// Khoá thế cờ để đếm lặp ba lần. Ô bắt tốt qua đường chỉ tính khi thật sự bắt được.
function cvKhoa(s) {
  let e = -1;
  if (s.e >= 0) { const d = s.t === 'w' ? 8 : -8, P = s.t === 'w' ? 'P' : 'p', c = s.e & 7; if ((c > 0 && s.b[s.e + d - 1] === P) || (c < 7 && s.b[s.e + d + 1] === P)) e = s.e; }
  return s.b.map(x => x || '.').join('') + s.t + s.q + e;
}
// Bên `ben` chỉ còn vua (hết giờ gặp bên này thì hòa), hoặc cả bàn không đủ quân chiếu hết
export const cvTroi = (s, ben) => !s.b.some(p => p && cvBen(p) === ben && p !== 'K' && p !== 'k');
function cvThieu(s) {
  const nhe = []; // chỉ còn vua và nhiều nhất một mã / các tượng cùng màu ô
  for (let i = 0; i < 64; i++) { const k = s.b[i].toLowerCase(); if (!k || k === 'k') continue; if (k !== 'n' && k !== 'b') return false; nhe.push(k === 'n' ? 'n' : ((i >> 3) + i) & 1); }
  return nhe.length < 2 || (nhe[0] !== 'n' && nhe.every(x => x === nhe[0]));
}
// Dựng lại ván từ chuỗi nước đi (dau: thế cờ ban đầu, mặc định là ván mới; Đố thế cờ bắt đầu từ thế cho sẵn): {s: thế cờ, ds: nước hợp lệ, chieu, het: null | {thang: 'w'|'b'|null, ly}}
export function cvDung(nuoc, dau) {
  let s = dau || cvMoi(); const dem = {}, k0 = cvKhoa(s); dem[k0] = 1; let lap = 1;
  for (const x of nuoc ? nuoc.split(' ') : []) { s = cvDi(s, cvDoc(x)); const k = cvKhoa(s); lap = dem[k] = (dem[k] || 0) + 1; }
  const ds = cvNuoc(s), chieu = cvChieu(s);
  const het = !ds.length ? (chieu ? { thang: s.t === 'w' ? 'b' : 'w', ly: 'chieu-het' } : { thang: null, ly: 'pat' })
    : cvThieu(s) ? { thang: null, ly: 'thieu' } : lap >= 3 ? { thang: null, ly: 'lap' } : s.h >= 100 ? { thang: null, ly: '50' } : null;
  return { s, ds, chieu, het };
}
