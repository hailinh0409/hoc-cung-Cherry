/* Hình mẫu nhóm G (01/12/2026): đọc tham số + báo lỗi tiếng Việt. Vẽ: client/luoi.js, client/doixung.js, client/chonchu.js.
   - luoi: lưới ô vuông, đa giác theo đỉnh lưới, tô ô; thao=to (tô ô), chon (cạnh/đỉnh), truc (chạm trục đối xứng),
     anh (hoàn thiện hình đối xứng qua trục), tam (chạm tâm đối xứng).
       \hinhmau{luoi}{rong=6; cao=5; hinh=1,1 5,1 5,4 1,4; thao=to; dung=trong}
   - doi-xung: thẻ hình quen (chữ in hoa, lá, bông tuyết…), chạm các hình có trục (hoặc tâm) đối xứng.
       \hinhmau{doi-xung}{hinh=A,N,H,S,la,tim; hoi=truc}
   - chon-chu: câu chia cụm, chạm cụm để chọn (một hoặc nhiều nhóm GT/KL).
       \hinhmau{chon-chu}{cau=Nếu|hai góc đối đỉnh|thì|chúng bằng nhau; nhom=GT:2; nhom=KL:4}
   Tọa độ lưới: x sang phải, y lên trên, gốc ở góc dưới trái; ô "x,y" là ô có góc dưới trái (x, y).
   Mọi tên hàm/biến ở đây có tiền tố lu, dx, cc (các file được ghép chung một khối mã khi build). */

const LU_KEYS = ['rong', 'cao', 'hinh', 'to', 'nhan', 'thao', 'dung', 'dang', 'truc', 'ung', 'chon'];
export const LU_THAO = ['xem', 'to', 'chon', 'truc', 'anh', 'tam'];
const LU_MAX = 12, LU_CHAM = 8; // lưới tối đa 12 × 12; học sinh chạm ô/điểm lưới thì tối đa 8 × 8 (ô ≥ 39 px trên khung 340)
const luR = v => Math.round(v * 1000) / 1000 + 0; // + 0: bỏ -0
export const luKhoa = ([x, y]) => luR(x) + ',' + luR(y);
const LU_DIEM = /^(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)$/;
export function luDiem(s) { const m = LU_DIEM.exec(String(s ?? '').trim().replace(/−/g, '-')); return m ? [+m[1], +m[2]] : null; }
// "0,0 4,0 4,3" → [[0,0],[4,0],[4,3]]; sai thì null
function luDiems(s) {
  const parts = String(s || '').trim().split(/\s+/).filter(Boolean), pts = parts.map(luDiem);
  return pts.length && pts.every(Boolean) ? pts : null;
}
// Đường thẳng: "x=2" (đứng), "y=1.5" (ngang) hoặc hai điểm "0,0 4,4"
export function luDuong(s) {
  const t = String(s || '').trim().replace(/−/g, '-');
  const m = /^([xy])\s*=\s*(-?\d+(?:\.\d+)?)$/.exec(t);
  if (m) { const c = +m[2]; return m[1] === 'x' ? { a: [c, 0], b: [c, 1] } : { a: [0, c], b: [1, c] }; }
  const pts = luDiems(t);
  return pts && pts.length === 2 && luKhoa(pts[0]) !== luKhoa(pts[1]) ? { a: pts[0], b: pts[1] } : null;
}
// Phép đối xứng trục (qua đường L) và đối xứng tâm c
export function luPhanXa(L) {
  const [ax, ay] = L.a, dx = L.b[0] - ax, dy = L.b[1] - ay, l2 = dx * dx + dy * dy;
  return ([x, y]) => { const t = ((x - ax) * dx + (y - ay) * dy) / l2; return [2 * (ax + t * dx) - x, 2 * (ay + t * dy) - y]; };
}
export const luQuay = c => ([x, y]) => [2 * c[0] - x, 2 * c[1] - y];
// Cạnh của đa giác sau khi bỏ đỉnh nằm giữa hai đỉnh kề (thẳng hàng)
function luCanh(poly) {
  const pts = poly.slice();
  for (let i = 0; pts.length > 3 && i < pts.length;) {
    const a = pts[(i + pts.length - 1) % pts.length], b = pts[i], c = pts[(i + 1) % pts.length];
    if (Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])) < 1e-9) { pts.splice(i, 1); i = 0; } else i++;
  }
  return pts.map((p, i) => [p, pts[(i + 1) % pts.length]]);
}
const luCanhK = ([p, q]) => [luKhoa(p), luKhoa(q)].sort().join('|');
const luO = k => k.split(',').map(Number);
// Hình (các đa giác + các ô tô) có biến thành chính nó qua phép T không
export function luDoiXung(fig, T) {
  const cells = new Set(fig.o);
  for (const k of fig.o) {
    const [x, y] = luO(k), c = T([x + 0.5, y + 0.5]);
    if (!cells.has(luKhoa([c[0] - 0.5, c[1] - 0.5]))) return false;
  }
  const edges = fig.hinh.flatMap(luCanh), keys = new Set(edges.map(luCanhK));
  return edges.every(([p, q]) => keys.has(luCanhK([T(p), T(q)])));
}
// Tâm đối xứng (tâm hình chữ nhật bao quanh) nếu có, không thì null
export function luTam(fig) {
  const pts = [...fig.hinh.flat(), ...fig.o.flatMap(k => { const [x, y] = luO(k); return [[x, y], [x + 1, y + 1]]; })];
  if (!pts.length) return null;
  const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
  const c = [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2];
  return luDoiXung(fig, luQuay(c)) ? c : null;
}
// Ô (tâm ô) nằm trong đa giác
function luTrong(poly, [x, y]) {
  let ins = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) ins = !ins;
  }
  return ins;
}
const luTach = s => { const t = String(s || '').replace(/[’′]/g, "'").replace(/\s+/g, ''), out = t.match(/[A-Za-z]\d?'{0,2}/g) || []; return out.join('') === t && out.length ? out : null; };
const LU_TEN_DUONG = 'abcdefgh';

export function luoiFields(source, error) {
  const E = msg => error('Hình luoi: ' + msg);
  const f = {};
  for (const field of String(source || '').split(';').map(s => s.trim()).filter(Boolean)) {
    const [, key, value] = /^([a-z-]+)\s*=\s*(.*)$/.exec(field) || [];
    if (!key) { error('Tham số hình luoi không hợp lệ: ' + field); continue; }
    if (!LU_KEYS.includes(key)) { E('không có tham số ' + key + ' (chỉ có ' + LU_KEYS.join(', ') + ')'); continue; }
    if (key !== 'hinh' && f[key]) E(key + '= viết hai lần');
    (f[key] ||= []).push(value.trim());
  }
  const one = k => (f[k] || []).at(-1);
  const p = { hinh: [], o: [], nhan: [], truc: [], the: [], dung: [], thao: one('thao') || 'xem' };
  if (!LU_THAO.includes(p.thao)) { E('thao= là ' + LU_THAO.join(', ') + ' (không có ' + p.thao + ')'); p.thao = 'xem'; }

  // đa giác: đỉnh là điểm lưới (số nguyên), cách nhau bằng dấu cách
  for (const v of f.hinh || []) {
    const pts = luDiems(v);
    if (!pts || pts.length < 3) { E('hinh=' + v + ' cần ít nhất 3 đỉnh, mỗi đỉnh "x,y", cách nhau dấu cách, vd hinh=0,0 4,0 4,3 0,3'); continue; }
    if (pts.some(([x, y]) => !Number.isInteger(x) || !Number.isInteger(y))) { E('hinh=' + v + ': đỉnh phải là điểm lưới (số nguyên)'); continue; }
    if (new Set(pts.map(luKhoa)).size < pts.length) { E('hinh=' + v + ': có hai đỉnh trùng nhau'); continue; }
    p.hinh.push(pts);
  }
  if (p.hinh.length > 3) E('tối đa 3 hình (hinh=)');
  // ô tô sẵn: "x,y" hoặc khoảng "0-3,0-2"
  for (const it of String(one('to') || '').split(/\s+/).filter(Boolean)) {
    const m = /^(\d+)(?:-(\d+))?,(\d+)(?:-(\d+))?$/.exec(it);
    if (!m) { E('to=: không đọc được ô "' + it + '" (viết x,y hoặc khoảng 0-3,0-2, cách nhau dấu cách)'); continue; }
    const [x0, x1, y0, y1] = [+m[1], +(m[2] ?? m[1]), +m[3], +(m[4] ?? m[3])];
    for (let x = Math.min(x0, x1); x <= Math.max(x0, x1); x++) for (let y = Math.min(y0, y1); y <= Math.max(y0, y1); y++) if (!p.o.includes(x + ',' + y)) p.o.push(x + ',' + y);
  }
  // kích thước: mặc định lề phải/trên bằng lề trái/dưới
  const xs = [...p.hinh.flat().map(q => q[0]), ...p.o.map(k => luO(k)[0]), ...p.o.map(k => luO(k)[0] + 1)];
  const ys = [...p.hinh.flat().map(q => q[1]), ...p.o.map(k => luO(k)[1]), ...p.o.map(k => luO(k)[1] + 1)];
  const size = (k, vs) => {
    const raw = one(k);
    if (raw !== undefined) { const n = Number(raw); if (Number.isInteger(n) && n >= 1 && n <= LU_MAX) return n; E(k + '= là số nguyên 1–' + LU_MAX); }
    return vs.length ? Math.max(1, Math.min(LU_MAX, Math.ceil(Math.max(...vs) + Math.min(...vs)))) : 6;
  };
  p.rong = size('rong', xs); p.cao = size('cao', ys);
  if (!p.hinh.length && !p.o.length && p.thao !== 'to') E('cần hinh= (đa giác) hoặc to= (ô tô sẵn)');
  const inGrid = ([x, y]) => x >= -1e-9 && y >= -1e-9 && x <= p.rong + 1e-9 && y <= p.cao + 1e-9;
  if (p.hinh.flat().some(q => !inGrid(q))) E('hình ra ngoài lưới ' + p.rong + ' × ' + p.cao + ' (tăng rong=, cao=)');
  if (p.o.some(k => { const [x, y] = luO(k); return x >= p.rong || y >= p.cao; })) E('ô tô sẵn ra ngoài lưới ' + p.rong + ' × ' + p.cao);
  const nhoCham = () => { if (p.rong > LU_CHAM || p.cao > LU_CHAM) E('thao=' + p.thao + ' (chạm ô, chạm điểm lưới) cần lưới tối đa ' + LU_CHAM + ' × ' + LU_CHAM + ' để ô đủ to'); };

  // tên đỉnh: theo thứ tự đỉnh của hinh= thứ nhất, rồi hình thứ hai…
  const allV = p.hinh.flatMap((poly, k) => poly.map((at, j) => ({ at, k, j })));
  if (one('nhan')) {
    p.nhan = one('nhan').split(',').map(s => s.trim()).filter(Boolean);
    for (const t of p.nhan) if (!/^[A-Za-z]\d?'{0,2}$/.test(t)) E('nhan=' + t + ': tên đỉnh là một chữ (có thể thêm một chữ số hoặc dấu phẩy), vd nhan=A,B,C,D');
    if (p.nhan.length > allV.length) E('nhan= có ' + p.nhan.length + ' tên nhưng các hình chỉ có ' + allV.length + ' đỉnh');
    if (new Set(p.nhan).size < p.nhan.length) E('nhan=: có hai đỉnh cùng tên');
  }
  p.dinh = allV.slice(0, p.nhan.length).map((v, i) => ({ ...v, ten: p.nhan[i] }));
  const fig = { hinh: p.hinh, o: p.o };
  const allCells = [];
  for (let y = p.cao - 1; y >= 0; y--) for (let x = 0; x < p.rong; x++) allCells.push(x + ',' + y);
  const allPts = [];
  for (let y = p.cao; y >= 0; y--) for (let x = 0; x <= p.rong; x++) allPts.push(x + ',' + y);
  const dungRaw = one('dung'), lines = String(one('truc') || '').split('|').map(s => s.trim()).filter(Boolean);
  for (const s of lines) { const L = luDuong(s); if (L) p.truc.push(L); else E('truc=' + s + ': viết x=2, y=1.5 hoặc hai điểm 0,0 4,4'); }
  const unused = keys => { for (const k of keys) if (f[k]) E('thao=' + p.thao + ' không dùng ' + k + '='); };

  if (p.thao === 'xem') {
    unused(['dung', 'dang', 'ung', 'chon']);
    p.loai = '';
    return p;
  }
  if (p.thao === 'to') {
    nhoCham(); unused(['truc', 'ung', 'chon']);
    p.loai = 'o';
    p.the = allCells.filter(k => !p.o.includes(k)); // ô tô sẵn không chạm được
    if (!dungRaw) { E('thao=to cần dung= số ô cần tô (vd dung=12), dung=trong (các ô trong hình) hoặc các ô đúng'); return p; }
    if (/^\d+$/.test(dungRaw)) {
      p.dem = +dungRaw;
      p.dang = one('dang') || '';
      if (p.dang && !['chu-nhat', 'vuong'].includes(p.dang)) { E('dang= là chu-nhat hoặc vuong'); p.dang = ''; }
      if (!p.dem || p.dem >= p.the.length) { E('dung=' + dungRaw + ': số ô cần tô phải từ 1 đến ' + (p.the.length - 1)); return p; }
      // một cách tô mẫu (cho trang Tóm tắt): hình chữ nhật gần vuông nhất đặt giữa lưới, không đè ô tô sẵn
      const free = new Set(p.the);
      let mau = null;
      const sizes = [];
      for (let w = 1; w <= p.rong; w++) if (p.dem % w === 0 && p.dem / w <= p.cao && (p.dang !== 'vuong' || w * w === p.dem)) sizes.push([w, p.dem / w]);
      sizes.sort((a, b) => Math.abs(a[0] - a[1]) - Math.abs(b[0] - b[1]));
      for (const [w, h] of sizes) {
        const spots = [];
        for (let x = 0; x + w <= p.rong; x++) for (let y = 0; y + h <= p.cao; y++) spots.push([x, y]);
        spots.sort((a, b) => Math.hypot(a[0] + w / 2 - p.rong / 2, a[1] + h / 2 - p.cao / 2) - Math.hypot(b[0] + w / 2 - p.rong / 2, b[1] + h / 2 - p.cao / 2));
        for (const [x0, y0] of spots) {
          const ks = [];
          for (let x = x0; x < x0 + w; x++) for (let y = y0; y < y0 + h; y++) ks.push(x + ',' + y);
          if (ks.every(k => free.has(k))) { mau = ks; break; }
        }
        if (mau) break;
      }
      if (!mau && p.dang) E('không xếp được hình ' + (p.dang === 'vuong' ? 'vuông' : 'chữ nhật') + ' ' + p.dem + ' ô trong lưới ' + p.rong + ' × ' + p.cao);
      mau ||= p.the.slice(0, p.dem);
      p.dung = mau.map(k => p.the.indexOf(k)).sort((a, b) => a - b);
      p.nhacKhoa = ['thua', 'thieu', 'dang'];
    } else {
      if (f.dang) E('dang= chỉ dùng khi dung= là số ô');
      let want;
      if (dungRaw === 'trong') {
        const poly = p.hinh[0];
        if (!poly) { E('dung=trong cần hinh='); return p; }
        if (poly.some((q, i) => { const r = poly[(i + 1) % poly.length]; return q[0] !== r[0] && q[1] !== r[1]; })) E('dung=trong chỉ dùng cho hình có cạnh nằm trên đường lưới (cạnh xiên cắt ô thành nửa ô)');
        want = allCells.filter(k => { const [x, y] = luO(k); return luTrong(poly, [x + 0.5, y + 0.5]); });
      } else {
        want = [];
        for (const it of dungRaw.split(/\s+/).filter(Boolean)) {
          const m = /^(\d+)(?:-(\d+))?,(\d+)(?:-(\d+))?$/.exec(it);
          if (!m) { E('dung=: không đọc được ô "' + it + '" (viết số ô, trong, hoặc các ô x,y / 0-3,0-2)'); continue; }
          for (let x = Math.min(+m[1], +(m[2] ?? m[1])); x <= Math.max(+m[1], +(m[2] ?? m[1])); x++)
            for (let y = Math.min(+m[3], +(m[4] ?? m[3])); y <= Math.max(+m[3], +(m[4] ?? m[3])); y++) want.push(x + ',' + y);
        }
      }
      for (const k of want) if (!p.the.includes(k)) E('ô ' + k + (p.o.includes(k) ? ' đã tô sẵn' : ' nằm ngoài lưới'));
      p.dung = [...new Set(want)].map(k => p.the.indexOf(k)).filter(i => i >= 0).sort((a, b) => a - b);
      if (!p.dung.length) E('thao=to: không có ô nào cần tô');
      p.nhacKhoa = ['thieu'];
    }
    return p;
  }
  if (p.thao === 'chon') {
    unused(['truc', 'ung', 'dang']);
    p.loai = 'hinh';
    if (!p.hinh.length) { E('thao=chon cần hinh= (đa giác) và nhan= tên các đỉnh'); return p; }
    if (!p.nhan.length) { E('thao=chon cần nhan= tên các đỉnh, vd nhan=A,B,C,D'); return p; }
    // cạnh: hai đỉnh kề nhau trong cùng hình, cả hai có tên
    p.canh = [];
    p.hinh.forEach((poly, k) => poly.forEach((_, j) => {
      const a = p.dinh.find(d => d.k === k && d.j === j), b = p.dinh.find(d => d.k === k && d.j === (j + 1) % poly.length);
      if (a && b) p.canh.push({ ten: a.ten + b.ten, a: a.at, b: b.at });
    }));
    const keys = [];
    for (const raw of String(dungRaw || '').split(',').map(s => s.trim()).filter(Boolean)) {
      const t = luTach(raw.replace(/^(canh|dinh)[:.]/, ''));
      let key = '';
      if (t && t.length === 1 && p.nhan.includes(t[0])) key = t[0];
      if (t && t.length === 2) key = (p.canh.find(c => c.ten === t[0] + t[1] || c.ten === t[1] + t[0]) || {}).ten || '';
      if (!key) E('dung=' + raw + ': không có đỉnh hoặc cạnh này (cạnh là hai đỉnh kề nhau, vd AB)');
      else keys.push(key);
    }
    if (!dungRaw) E('thao=chon cần dung= các đỉnh/cạnh đúng, vd dung=AB,CD hoặc dung=A');
    const chon = one('chon') ? one('chon').split(',').map(s => s.trim()) : [...new Set(keys.map(k => p.nhan.includes(k) ? 'dinh' : 'canh'))];
    for (const c of chon) if (!['dinh', 'canh'].includes(c)) E('chon= là dinh, canh hoặc dinh,canh');
    for (const k of keys) if (!chon.includes(p.nhan.includes(k) ? 'dinh' : 'canh')) E('dung=' + k + ' nhưng chon= không cho chạm ' + (p.nhan.includes(k) ? 'đỉnh' : 'cạnh'));
    p.chon = chon;
    p.the = [...(chon.includes('dinh') ? p.nhan : []), ...(chon.includes('canh') ? p.canh.map(c => c.ten) : [])];
    p.dung = [...new Set(keys)].map(k => p.the.indexOf(k)).filter(i => i >= 0);
    return p;
  }
  if (p.thao === 'truc') {
    unused(['ung', 'dang', 'chon']);
    p.loai = 'duong';
    if (p.truc.length < 2 || p.truc.length > 5) E('thao=truc cần truc= 2–5 đường để chọn, cách nhau dấu |, vd truc=x=2|y=1.5|0,0 4,3');
    p.truc = p.truc.slice(0, 5);
    p.the = p.truc.map((_, i) => LU_TEN_DUONG[i]);
    const that = p.truc.map(L => luDoiXung(fig, luPhanXa(L)));
    p.dung = that.map((ok, i) => ok ? i : -1).filter(i => i >= 0);
    if (!p.dung.length) E('thao=truc: không đường nào là trục đối xứng của hình');
    if (dungRaw) {
      // người soạn ghi đáp án: đối chiếu với đáp án app tự tính
      const want = dungRaw.split(',').map(s => s.trim()).filter(Boolean);
      for (const w of want) if (!p.the.includes(w)) E('dung=' + w + ': các đường tên ' + p.the.join(', ') + ' (theo thứ tự trong truc=)');
      p.the.forEach((t, i) => {
        if (want.includes(t) && !that[i]) E('đường ' + t + ' không phải trục đối xứng của hình');
        if (!want.includes(t) && that[i]) E('đường ' + t + ' cũng là trục đối xứng, thêm vào dung=');
      });
    }
    return p;
  }
  if (p.thao === 'anh') {
    nhoCham(); unused(['ung', 'dang']);
    if (p.truc.length !== 1) { E('thao=anh cần truc= đúng một trục, vd truc=x=3'); return p; }
    const L = p.truc[0], T = luPhanXa(L), d = [L.b[0] - L.a[0], L.b[1] - L.a[1]];
    const ngang = Math.abs(d[1]) < 1e-9, doc = Math.abs(d[0]) < 1e-9, cheo = Math.abs(Math.abs(d[0]) - Math.abs(d[1])) < 1e-9;
    if (!ngang && !doc && !cheo) E('thao=anh: trục phải đứng, ngang hoặc chéo 45° (ảnh của điểm lưới mới là điểm lưới)');
    const lat = q => Math.abs(q[0] - Math.round(q[0])) < 1e-9 && Math.abs(q[1] - Math.round(q[1])) < 1e-9;
    if (!lat(T([0, 0])) || !lat(T([1, 0]))) E('thao=anh: trục phải đi qua điểm lưới hoặc giữa hai điểm lưới');
    if (dungRaw) E('thao=anh: app tự tính đáp án, không cần dung=');
    p.chon = one('chon') || (p.o.length ? 'o' : 'dinh');
    if (!['o', 'dinh'].includes(p.chon)) { E('thao=anh: chon=o (tô ô) hoặc chon=dinh (chạm đỉnh ảnh)'); p.chon = 'o'; }
    if (p.chon === 'o') {
      p.loai = 'o';
      if (!p.o.length) { E('thao=anh chon=o cần to= các ô của nửa hình'); return p; }
      const img = p.o.map(k => { const [x, y] = luO(k), c = T([x + 0.5, y + 0.5]); return luKhoa([c[0] - 0.5, c[1] - 0.5]); });
      if (img.some(k => !allCells.includes(k))) E('ảnh của các ô ra ngoài lưới (tăng rong=, cao= hoặc dời trục)');
      p.the = allCells.filter(k => !p.o.includes(k));
      p.dung = [...new Set(img)].map(k => p.the.indexOf(k)).filter(i => i >= 0).sort((a, b) => a - b);
      if (!p.dung.length) E('thao=anh: hình đã đối xứng qua trục, không còn ô nào cần tô');
    } else {
      p.loai = 'diem';
      if (!p.hinh.length) { E('thao=anh chon=dinh cần hinh= (đa giác)'); return p; }
      p.anh = p.hinh[0].map(T);
      if (p.anh.some(q => !inGrid(q))) E('ảnh của hình ra ngoài lưới (tăng rong=, cao= hoặc dời trục)');
      p.the = allPts;
      const want = [...new Set(p.anh.map(luKhoa))].filter(k => !p.hinh[0].some(q => luKhoa(q) === k)); // đỉnh nằm trên trục là ảnh của chính nó
      p.dung = want.map(k => p.the.indexOf(k)).filter(i => i >= 0);
      if (!p.dung.length) E('thao=anh: mọi đỉnh nằm trên trục, không còn đỉnh nào cần chạm');
    }
    p.nhacKhoa = ['thieu'];
    return p;
  }
  // thao=tam: chạm điểm là tâm đối xứng, chọn trong các điểm ung=
  unused(['truc', 'dang', 'chon']);
  p.loai = 'diem';
  const c = luTam(fig);
  if (!c) { E('thao=tam: hình không có tâm đối xứng'); return p; }
  let ung = [];
  if (one('ung')) {
    ung = luDiems(one('ung')) || [];
    if (!ung.length) E('ung= các điểm để chọn, mỗi điểm "x,y" cách nhau dấu cách, vd ung=2,1.5 0,0 4,3');
    if (!ung.some(q => luKhoa(q) === luKhoa(c))) E('ung= chưa có tâm đối xứng ' + luKhoa(c));
  } else ung = [c, ...(p.hinh[0] || [[0, 0], [p.rong, p.cao], [p.rong, 0]])].slice(0, 5);
  ung = ung.filter((q, i) => ung.findIndex(r => luKhoa(r) === luKhoa(q)) === i);
  if (ung.length < 2 || ung.length > 6) E('ung= cần 2–6 điểm');
  if (ung.some(q => !inGrid(q))) E('ung= có điểm ngoài lưới');
  if (dungRaw && luKhoa(luDiem(dungRaw) || [NaN, NaN]) !== luKhoa(c)) E('dung=' + dungRaw + ' không phải tâm đối xứng (tâm là ' + luKhoa(c) + ')');
  p.ung = ung;
  p.the = ung.map(luKhoa);
  p.dung = [p.the.indexOf(luKhoa(c))];
  return p;
}

/* ---- Thẻ hình quen cho doi-xung: vẽ trong hộp 100 × 100 (y hướng xuống).
   ve: [[path, 'n' (nét) | 't' (tô), màu, bề rộng nét (mặc định 11)]], truc: các trục [x1, y1, x2, y2], tam: tâm đối xứng hoặc null. */
const dxR = v => Math.round(v * 10) / 10;
const dxPoly = pts => 'M' + pts.map(q => dxR(q[0]) + ' ' + dxR(q[1])).join('L') + 'Z';
const dxDeu = (n, r, cx = 50, cy = 50, a0 = -90) => Array.from({ length: n }, (_, k) => { const a = (a0 + 360 * k / n) * Math.PI / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; });
const dxTruc = (deg, cx = 50, cy = 50, r = 50) => { const a = deg * Math.PI / 180, x = Math.cos(a) * r, y = Math.sin(a) * r; return [dxR(cx - x), dxR(cy - y), dxR(cx + x), dxR(cy + y)]; };
const DX_DOC = [50, 0, 50, 100], DX_NGANG = [0, 50, 100, 50], DX_C = [50, 50];
const DX_CHU = '#0f7a6e', DX_HINHMAU = '#9ad8d6';
const dxChu = (d, truc, tam = null, ten = '') => ({ ve: [[d, 'n', DX_CHU]], truc, tam, ten });
const dxDa = (pts, truc, tam = null, ten = '', mau = DX_HINHMAU) => ({ ve: [[dxPoly(pts), 't', mau]], truc, tam, ten });
const dxBong = () => {
  let d = '';
  for (let k = 0; k < 6; k++) {
    const a = (-90 + 60 * k) * Math.PI / 180, u = [Math.cos(a), Math.sin(a)], at = t => [50 + t * u[0], 50 + t * u[1]];
    d += `M50 50L${dxR(at(40)[0])} ${dxR(at(40)[1])}`;
    for (const s of [-1, 1]) { const b = at(24), v = [Math.cos(a + s * 0.75), Math.sin(a + s * 0.75)]; d += `M${dxR(b[0])} ${dxR(b[1])}L${dxR(b[0] + 13 * v[0])} ${dxR(b[1] + 13 * v[1])}`; }
  }
  return d;
};
const dxSao = () => Array.from({ length: 10 }, (_, k) => { const a = (-90 + 36 * k) * Math.PI / 180, r = k % 2 ? 18 : 44; return [50 + r * Math.cos(a), 54 + r * Math.sin(a)]; });
const dxCanh = () => Array.from({ length: 4 }, (_, k) => {
  const rot = ([x, y]) => { const a = k * Math.PI / 2; return [50 + (x - 50) * Math.cos(a) - (y - 50) * Math.sin(a), 50 + (x - 50) * Math.sin(a) + (y - 50) * Math.cos(a)]; };
  return dxPoly([[50, 50], [50, 10], [78, 26]].map(rot));
}).join('');
export const DX_HINH = {
  A: dxChu('M22 90L50 10L78 90M33.2 58H66.8', [DX_DOC], null, 'chữ A'),
  C: dxChu('M74 24A30 30 0 1 0 74 76', [DX_NGANG], null, 'chữ C'),
  D: dxChu('M30 14V86H46A36 36 0 0 0 46 14Z', [DX_NGANG], null, 'chữ D'),
  E: dxChu('M70 14H30V86H70M30 50H62', [DX_NGANG], null, 'chữ E'),
  F: dxChu('M70 14H30V88M30 50H62', [], null, 'chữ F'),
  H: dxChu('M28 12V88M72 12V88M28 50H72', [DX_DOC, DX_NGANG], DX_C, 'chữ H'),
  I: dxChu('M50 14V86M32 14H68M32 86H68', [DX_DOC, DX_NGANG], DX_C, 'chữ I'),
  K: dxChu('M30 12V88M70 12L32 50L70 88', [DX_NGANG], null, 'chữ K'),
  L: dxChu('M32 12V86H72', [], null, 'chữ L'),
  M: dxChu('M24 88V12L50 56L76 12V88', [DX_DOC], null, 'chữ M'),
  N: dxChu('M28 88V12L72 88V12', [], DX_C, 'chữ N'),
  O: dxChu('M50 14A24 36 0 1 0 50 86A24 36 0 1 0 50 14Z', [DX_DOC, DX_NGANG], DX_C, 'chữ O'),
  P: dxChu('M32 88V14H54A18 18 0 0 1 54 50H32', [], null, 'chữ P'),
  R: dxChu('M32 88V14H54A18 18 0 0 1 54 50H32M50 50L70 88', [], null, 'chữ R'),
  S: dxChu('M72 14H28V50H72V86H28', [], DX_C, 'chữ S'),
  T: dxChu('M24 14H76M50 14V88', [DX_DOC], null, 'chữ T'),
  U: dxChu('M28 12V60A22 22 0 0 0 72 60V12', [DX_DOC], null, 'chữ U'),
  V: dxChu('M26 12L50 88L74 12', [DX_DOC], null, 'chữ V'),
  W: dxChu('M16 12L32 88L50 42L68 88L84 12', [DX_DOC], null, 'chữ W'),
  X: dxChu('M30 12L70 88M70 12L30 88', [DX_DOC, DX_NGANG], DX_C, 'chữ X'),
  Y: dxChu('M28 12L50 48L72 12M50 48V88', [DX_DOC], null, 'chữ Y'),
  Z: dxChu('M28 14H72L28 86H72', [], DX_C, 'chữ Z'),
  la: { ve: [['M50 8C80 30 80 62 50 84C20 62 20 30 50 8Z', 't', '#5cc35a'], ['M50 18V96', 'n', '#2f6b2b', 4]], truc: [DX_DOC], tam: null, ten: 'chiếc lá' },
  tim: { ve: [['M50 86C20 64 10 44 18 28C26 14 44 14 50 30C56 14 74 14 82 28C90 44 80 64 50 86Z', 't', '#ef3b55']], truc: [DX_DOC], tam: null, ten: 'trái tim' },
  'bong-tuyet': { ve: [[dxBong(), 'n', '#2f80ed', 6]], truc: Array.from({ length: 6 }, (_, k) => dxTruc(-90 + 30 * k)), tam: DX_C, ten: 'bông tuyết' },
  sao: { ve: [[dxPoly(dxSao()), 't', '#f0b400']], truc: Array.from({ length: 5 }, (_, k) => dxTruc(-90 + 36 * k, 50, 54)), tam: null, ten: 'ngôi sao năm cánh' },
  'hinh-vuong': dxDa([[22, 22], [78, 22], [78, 78], [22, 78]], [DX_DOC, DX_NGANG, dxTruc(45), dxTruc(-45)], DX_C, 'hình vuông'),
  'chu-nhat': dxDa([[12, 30], [88, 30], [88, 70], [12, 70]], [DX_DOC, DX_NGANG], DX_C, 'hình chữ nhật'),
  'hinh-thoi': dxDa([[50, 10], [80, 50], [50, 90], [20, 50]], [DX_DOC, DX_NGANG], DX_C, 'hình thoi'),
  'binh-hanh': dxDa([[14, 72], [36, 28], [86, 28], [64, 72]], [], DX_C, 'hình bình hành'),
  'thang-can': dxDa([[16, 74], [34, 28], [66, 28], [84, 74]], [DX_DOC], null, 'hình thang cân'),
  'tam-giac-deu': dxDa(dxDeu(3, 44, 50, 58), [dxTruc(-90, 50, 58), dxTruc(-30, 50, 58), dxTruc(30, 50, 58)], null, 'tam giác đều'),
  'tam-giac-can': dxDa([[50, 12], [78, 86], [22, 86]], [DX_DOC], null, 'tam giác cân'),
  'luc-giac': dxDa(dxDeu(6, 42, 50, 50, 0), Array.from({ length: 6 }, (_, k) => dxTruc(30 * k)), DX_C, 'lục giác đều'),
  tron: { ve: [['M50 12A38 38 0 1 0 50 88A38 38 0 1 0 50 12Z', 't', DX_HINHMAU]], truc: [DX_DOC, DX_NGANG, dxTruc(45), dxTruc(-45)], tam: DX_C, ten: 'hình tròn' },
  'chong-chong': { ve: [[dxCanh(), 't', '#c9b6f2']], truc: [], tam: DX_C, ten: 'chong chóng' },
  'mui-ten': dxDa([[50, 10], [82, 44], [62, 44], [62, 90], [38, 90], [38, 44], [18, 44]], [DX_DOC], null, 'mũi tên', '#ffc98f'),
};

export function doiXungFields(source, error) {
  const E = msg => error('Hình doi-xung: ' + msg);
  const f = {};
  for (const field of String(source || '').split(';').map(s => s.trim()).filter(Boolean)) {
    const [, key, value] = /^([a-z-]+)\s*=\s*(.*)$/.exec(field) || [];
    if (!key) { error('Tham số hình doi-xung không hợp lệ: ' + field); continue; }
    if (!['hinh', 'hoi', 'dung'].includes(key)) { E('không có tham số ' + key + ' (chỉ có hinh, hoi, dung)'); continue; }
    f[key] = value.trim();
  }
  const p = { hoi: f.hoi || 'truc', the: [], dung: [] };
  if (!['truc', 'tam'].includes(p.hoi)) { E('hoi= là truc (có trục đối xứng) hoặc tam (có tâm đối xứng)'); p.hoi = 'truc'; }
  const names = String(f.hinh || '').split(',').map(s => s.trim()).filter(Boolean);
  for (const n of names) if (!DX_HINH[n]) E('chưa có hình ' + n + ' (có: chữ in hoa ' + Object.keys(DX_HINH).filter(k => k.length === 1).join(' ') + '; ' + Object.keys(DX_HINH).filter(k => k.length > 1).join(', ') + ')');
  p.the = [...new Set(names.filter(n => DX_HINH[n]))];
  if (p.the.length < names.length && new Set(names).size < names.length) E('có hình viết hai lần');
  if (p.the.length < 2 || p.the.length > 8) E('cần hinh= 2–8 hình');
  const co = n => p.hoi === 'truc' ? DX_HINH[n].truc.length > 0 : !!DX_HINH[n].tam;
  const loai = p.hoi === 'truc' ? 'trục đối xứng' : 'tâm đối xứng';
  p.dung = p.the.map((n, i) => co(n) ? i : -1).filter(i => i >= 0);
  if (!p.dung.length || p.dung.length === p.the.length) E('nên có cả hình có và hình không có ' + loai);
  if (f.dung !== undefined) {
    // người soạn ghi đáp án: đối chiếu với đáp án của app
    const want = f.dung.split(',').map(s => s.trim()).filter(Boolean);
    for (const w of want) if (!p.the.includes(w)) E('dung=' + w + ' chưa có trong hinh=');
    for (const n of p.the) {
      if (want.includes(n) && !co(n)) E('hình ' + n + ' không có ' + loai);
      if (!want.includes(n) && co(n)) E('hình ' + n + ' có ' + loai + ', thêm vào dung=');
    }
  }
  return p;
}

/* ---- Chọn cụm chữ: cau= các cụm ngăn bằng |; một nhóm (nhan=GT; dung=2) hoặc nhiều nhóm (nhom=GT:2; nhom=KL:4) */
export function chonChuFields(source, error) {
  const E = msg => error('Hình chon-chu: ' + msg);
  const f = {};
  for (const field of String(source || '').split(';').map(s => s.trim()).filter(Boolean)) {
    const [, key, value] = /^([a-z-]+)\s*=\s*([\s\S]*)$/.exec(field) || [];
    if (!key) { error('Tham số hình chon-chu không hợp lệ: ' + field + ' (trong câu không dùng dấu ;)'); continue; }
    if (!['cau', 'nhan', 'dung', 'nhom'].includes(key)) { E('không có tham số ' + key + ' (chỉ có cau, nhan, dung, nhom)'); continue; }
    (f[key] ||= []).push(value.trim());
  }
  const cau = String((f.cau || []).at(-1) || '').split('|').map(s => s.trim());
  const p = { cau: cau.filter(Boolean), nhan: [], vao: [], the: [], dung: [] };
  if (cau.some(s => !s)) E('có cụm trống (hai dấu | liền nhau)');
  if (p.cau.length < 2 || p.cau.length > 10) E('cau= cần 2–10 cụm, ngăn bằng dấu |');
  for (const s of p.cau) {
    if ((s.match(/\$/g) || []).length % 2) E('cụm "' + s + '" thiếu dấu $ đóng');
    if ([...s].length > 140) E('cụm "' + s.slice(0, 30) + '…" dài quá (tối đa 140 kí tự)');
  }
  const n = p.cau.length;
  p.vao = Array(n).fill(-1);
  p.the = p.cau.map((_, i) => String(i + 1));
  const nums = (v, where) => String(v || '').split(',').map(s => s.trim()).filter(Boolean).map(s => {
    const k = Number(s);
    if (!Number.isInteger(k) || k < 1 || k > n) { E(where + ': ' + s + ' không phải số thứ tự cụm (1–' + n + ')'); return -1; }
    return k - 1;
  }).filter(k => k >= 0);
  const groups = [];
  if (f.nhom) {
    if (f.nhan || f.dung) E('dùng nhom=TÊN:các cụm hoặc nhan= + dung=, không dùng cả hai');
    for (const v of f.nhom) {
      const m = /^([^:]+):(.*)$/.exec(v);
      if (!m) { E('nhom=' + v + ' viết kiểu nhom=GT:2 hoặc nhom=KL:3,4'); continue; }
      groups.push([m[1].trim(), nums(m[2], 'nhom=' + v)]);
    }
  } else groups.push([(f.nhan || []).at(-1) || 'Chọn', nums((f.dung || []).at(-1), 'dung')]);
  if (groups.length > 3) E('tối đa 3 nhóm');
  groups.slice(0, 3).forEach(([ten, ks], g) => {
    if (!ten || [...ten].length > 8) E('tên nhóm ' + ten + ' ngắn thôi (tối đa 8 kí tự, vd GT, KL)');
    if (!ks.length) E('nhóm ' + ten + ' chưa có cụm nào' + (f.nhom ? '' : ' (dung= số thứ tự cụm, vd dung=2)'));
    p.nhan.push(ten);
    for (const k of ks) { if (p.vao[k] >= 0 && p.vao[k] !== g) E('cụm ' + (k + 1) + ' nằm trong hai nhóm'); p.vao[k] = g; }
  });
  if (new Set(p.nhan).size < p.nhan.length) E('hai nhóm cùng tên');
  p.dung = p.vao.map((g, i) => g >= 0 ? i : -1).filter(i => i >= 0);
  if (p.dung.length === n && p.nhan.length === 1) E('mọi cụm đều đúng, như thế không còn gì để chọn');
  return p;
}
