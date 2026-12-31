// Đong nước (31/12/2026), trò giải đố trong Thử thách: luật rót và bộ giải tìm số lần ÍT NHẤT (duyệt theo chiều rộng).
// Dùng trong public/dong-nuoc.js (client/dong-nuoc.js), scripts/dong-nuoc-kho.mjs và tests/dong-nuoc.test.mjs.
// màn: {b:[dung tích], d:[nước lúc đầu, bỏ trống = 0], voi:-1 vô hạn | 0 không có | W lít trong bể, bo:1 được đổ bỏ,
//       dich:[a] một bình có a lít | [a,a] hai bình khác nhau, mỗi bình a lít}
// trạng thái: [nước từng bình…, nước còn trong bể]; bước [từ, tới]: 'v' là vòi, 'x' là đổ bỏ. Mỗi bước tính 1 lần.
export const dnDau = m => [...(m.d || m.b.map(() => 0)), m.voi];
export function dnLam(m, s, a, z) {
  const n = m.b.length, t = s.slice();
  if (a === 'v') {
    if (z === 'x' || !m.voi) return null;
    const c = m.b[z] - s[z], q = m.voi < 0 ? c : Math.min(c, s[n]);
    if (!q) return null; t[z] += q; if (m.voi > 0) t[n] -= q; return t;
  }
  if (!s[a] || z === 'v' || z === a) return null;
  if (z === 'x') { if (!m.bo) return null; t[a] = 0; return t; }
  const q = Math.min(s[a], m.b[z] - s[z]);
  if (!q) return null; t[a] -= q; t[z] += q; return t;
}
export function dnBuoc(m, s) {
  const n = m.b.length, o = [], thu = (a, z) => { const t = dnLam(m, s, a, z); if (t) o.push([a, z, t]); };
  for (let i = 0; i < n; i++) { thu('v', i); thu(i, 'x'); for (let j = 0; j < n; j++) if (i !== j) thu(i, j); }
  return o;
}
export function dnDat(m, s) {
  const r = s.slice(0, m.b.length);
  return m.dich.every(v => { const i = r.indexOf(v); if (i < 0) return false; r[i] = -1; return true; });
}
// Từ thế s: {it: số lần ít nhất, cach: số cách đi ít nhất, di: [[từ, tới]…]}; null nếu không đong được
export function dnGiai(m, s = dnDau(m)) {
  const T = new Map([[s.join(), { s, k: 1, tr: null }]]); let q = [s.join()], d = 0;
  while (q.length) {
    const x = q.filter(k => dnDat(m, T.get(k).s));
    if (x.length) {
      const di = []; let e = T.get(x[0]);
      while (e.tr) { di.unshift(e.tr.slice(0, 2)); e = T.get(e.tr[2]); }
      return { it: d, cach: x.reduce((c, k) => c + T.get(k).k, 0), di };
    }
    const nx = new Set();
    for (const k of q) for (const [a, z, t] of dnBuoc(m, T.get(k).s)) {
      const u = t.join(), e = T.get(u);
      if (!e) { T.set(u, { s: t, k: T.get(k).k, tr: [a, z, k] }); nx.add(u); } else if (nx.has(u)) e.k += T.get(k).k;
    }
    q = [...nx]; d++;
  }
  return null;
}
