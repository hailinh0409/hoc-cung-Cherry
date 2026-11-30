/* Hình mẫu "hình học phẳng" (30/11/2026): đọc tham số + báo lỗi tiếng Việt. Vẽ: client/hinhhoc.js.
   \hinhmau{hinh-hoc}{diem=A(0,0),B(4,0),C(1,3); doan=AB,BC,CA; goc=ABC:1,BAC:2; thao=chon; dung=goc:ABC}
   Đối tượng: diem= (tọa độ; tên chữ thường như x, y, t là tên tia/đường, không vẽ chấm), doan=, tia=, duong= (AB hoặc AB:a),
   goc= (ABC:số cung 0–3 hoặc v:số đo), canh= (AB:số gạch), songsong= (AB:số mũi tên), to= (đa giác tô nhạt), tron= (O,3 hoặc O,A),
   an= (điểm phụ không vẽ). thao=xem (chỉ hiện) hoặc chon (chạm chọn, dung= các đối tượng đúng; chon= loại chạm được).
   Mọi tên hàm/biến ở đây có tiền tố hh (các file được ghép chung một khối mã khi build). */

export const HH_LOAI = ['diem', 'doan', 'tia', 'duong', 'goc'];
const HH_KEYS = ['diem', 'doan', 'tia', 'duong', 'goc', 'canh', 'songsong', 'to', 'tron', 'an', 'thao', 'dung', 'chon'];
const HH_TEN1 = /^[A-Za-z]\d?'{0,2}$/;
const HH_GOC_TEN = { alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', phi: 'φ' };

// "AB" → ['A', 'B'], "A'B'" → ["A'", "B'"], "xOy" → ['x', 'O', 'y']; đọc không hết thì null
export function hhTach(s) {
  s = String(s || '').replace(/[’′]/g, "'").replace(/\s+/g, '');
  const out = s.match(/[A-Za-z]\d?'{0,2}/g) || [];
  return out.join('') === s && out.length ? out : null;
}
const hhNum = v => Number(String(v).replace(/−/g, '-'));

// Khóa chuẩn của một đối tượng chạm được: 'goc.ABC', 'doan.AB', 'diem.A', 'tia.Ox', 'duong.AB' (dấu chấm, vì chat.js tách
// lời chấm 'sai:khóa' theo dấu hai chấm). Người soạn viết dung=, \nhac kiểu goc:ABC (hoặc goc.ABC); viết ngược (goc:CBA, doan:BA),
// viết tắt (A, AB, ABC) hoặc canh:AB đều được. Không có trong hình thì ''.
export function hhKhoa(p, raw) {
  const m = /^([a-z]+)[:.](.+)$/.exec(String(raw || '').trim()), loai = m ? (m[1] === 'canh' ? 'doan' : m[1]) : '';
  const t = hhTach(m ? m[2] : raw);
  if (!t) return '';
  const has = k => p.the.includes(k) || (p.tat || []).includes(k);
  const tries = [];
  const add = (l, names) => tries.push(l + '.' + names.join(''));
  if ((!loai || loai === 'diem') && t.length === 1) add('diem', t);
  if (t.length === 2) {
    for (const l of loai ? [loai] : ['doan', 'duong', 'tia']) {
      add(l, t);
      if (l !== 'tia') add(l, [t[1], t[0]]);
    }
  }
  if ((!loai || loai === 'goc') && t.length === 3) { add('goc', t); add('goc', [t[2], t[1], t[0]]); }
  return tries.find(has) || '';
}

export function hinhHocFields(source, error) {
  const E = msg => error('Hình hinh-hoc: ' + msg);
  const f = {};
  for (const field of String(source || '').split(';').map(s => s.trim()).filter(Boolean)) {
    const [, key, value] = /^([a-z-]+)\s*=\s*(.*)$/.exec(field) || [];
    if (!key) { error('Tham số hình hinh-hoc không hợp lệ: ' + field); continue; }
    if (!HH_KEYS.includes(key)) { error('Hình hinh-hoc không có tham số ' + key + ' (chỉ có ' + HH_KEYS.join(', ') + ')'); continue; }
    (f[key] ||= []).push(value.trim());
  }
  const list = k => (f[k] || []).flatMap(v => v.split(',')).map(s => s.trim()).filter(Boolean);
  const p = { diem: [], doan: [], tia: [], duong: [], goc: [], canh: [], songsong: [], to: [], tron: [], the: [], dung: [] };

  // điểm: A(0,0),B(4,0),x(-3,1.5)
  const at = {};
  for (const v of f.diem || []) {
    const re = /([A-Za-z]\d?['’′]{0,2})\s*\(\s*([-−]?\d+(?:\.\d+)?)\s*,\s*([-−]?\d+(?:\.\d+)?)\s*\)/g;
    const rest = v.replace(re, (_, ten, x, y) => {
      ten = ten.replace(/[’′]/g, "'");
      if (at[ten]) E('điểm ' + ten + ' khai báo hai lần');
      else { at[ten] = [hhNum(x), hhNum(y)]; p.diem.push({ ten, x: hhNum(x), y: hhNum(y) }); }
      return '';
    });
    if (rest.replace(/[\s,]/g, '')) E('không đọc được điểm "' + rest.replace(/^[\s,]+|[\s,]+$/g, '') + '" (viết kiểu diem=A(0,0),B(4,0); số thập phân dùng dấu chấm: 1.5)');
  }
  if (!p.diem.length) E('cần diem= các điểm có tọa độ, vd diem=A(0,0),B(4,0),C(1,3)');
  if (p.diem.length > 20) E('tối đa 20 điểm');
  const an = new Set(list('an'));
  for (const d of p.diem) { d.an = an.has(d.ten); d.nho = /^[a-z]/.test(d.ten); }
  for (const t of an) if (!at[t]) E('an=' + t + ': chưa có điểm ' + t);

  const same = (a, b) => Math.abs(at[a][0] - at[b][0]) < 1e-9 && Math.abs(at[a][1] - at[b][1]) < 1e-9;
  // đọc "AB" (k điểm) có hậu tố ":…", báo lỗi nếu sai
  const names = (raw, k, what, vd) => {
    const [body, ...tail] = raw.split(':');
    const t = hhTach(body);
    if (!t || (k && t.length !== k) || (!k && t.length < 3)) { E(what + ' "' + raw + '" cần ' + (k ? k : 'ít nhất 3') + ' tên điểm, vd ' + vd); return null; }
    const miss = t.find(n => !at[n]);
    if (miss) { E('chưa có điểm ' + miss + ' (khai báo trong diem=)'); return null; }
    return [t, tail];
  };
  const two = (raw, what, vd) => {
    const r = names(raw, 2, what, vd);
    if (r && same(r[0][0], r[0][1])) { E(what + ' ' + r[0].join('') + ': hai điểm trùng nhau'); return null; }
    return r;
  };
  for (const raw of list('doan')) { const r = two(raw, 'doan=', 'doan=AB'); if (r) { if (r[1].length) E('doan=' + raw + ': không có hậu tố ":"'); p.doan.push(r[0]); } }
  for (const raw of list('tia')) { const r = two(raw, 'tia=', 'tia=Ox (gốc O, đi qua x)'); if (r) p.tia.push(r[0]); }
  for (const raw of list('duong')) {
    const r = two(raw, 'duong=', 'duong=AB hoặc duong=AB:a');
    if (!r) continue;
    const ten = (r[1][0] || '').trim();
    if (ten && !/^[a-z]\d?'?$/.test(ten)) E('duong=' + raw + ': tên đường thẳng là một chữ thường, vd duong=AB:a');
    p.duong.push({ a: r[0][0], b: r[0][1], ten });
  }
  for (const raw of list('goc')) {
    const r = names(raw, 3, 'goc=', 'goc=ABC:1 (đỉnh ở giữa)');
    if (!r) continue;
    const [[a, o, b], [n = '1', nhan = '']] = r;
    if (same(a, o) || same(b, o)) { E('góc ' + a + o + b + ': điểm trùng đỉnh'); continue; }
    const u = [at[a][0] - at[o][0], at[a][1] - at[o][1]], w = [at[b][0] - at[o][0], at[b][1] - at[o][1]];
    if (Math.abs(u[0] * w[1] - u[1] * w[0]) < 1e-9 * Math.hypot(...u) * Math.hypot(...w)) { E('góc ' + a + o + b + ': ba điểm thẳng hàng (góc bẹt hoặc góc không), không vẽ được cung'); continue; }
    if (!/^(?:[0-3]|v)$/.test(n.trim())) { E('góc ' + a + o + b + ': số cung là 0, 1, 2, 3 hoặc v (góc vuông), không phải ' + n); continue; }
    let lb = nhan.trim();
    if (/^\d+(?:\.\d+)?$/.test(lb)) lb = lb.replace('.', ',') + '°';
    else if (HH_GOC_TEN[lb.replace(/^\\/, '')]) lb = HH_GOC_TEN[lb.replace(/^\\/, '')];
    else if (lb && [...lb].length > 4) { E('góc ' + a + o + b + ': nhãn góc ngắn thôi (số đo như 60, hoặc alpha, 1)'); lb = ''; }
    const cos = (u[0] * w[0] + u[1] * w[1]) / Math.hypot(...u) / Math.hypot(...w);
    p.goc.push({ a, o, b, n: n.trim() === 'v' ? 1 : +n, v: n.trim() === 'v' || (Math.abs(cos) < 1e-6 && n.trim() !== '0'), nhan: lb });
  }
  // gạch cạnh bằng nhau, mũi tên song song: AB phải nằm trên một nét đã vẽ
  const onLine = (a, b, c) => { const u = [at[b][0] - at[a][0], at[b][1] - at[a][1]], w = [at[c][0] - at[a][0], at[c][1] - at[a][1]]; return Math.abs(u[0] * w[1] - u[1] * w[0]) < 1e-9 * (1 + Math.hypot(...u) * Math.hypot(...w)); };
  const drawn = (a, b) => [...p.doan, ...p.tia].map(([x, y]) => ({ a: x, b: y })).concat(p.duong).some(l => onLine(l.a, l.b, a) && onLine(l.a, l.b, b));
  for (const [key, what] of [['canh', 'gạch'], ['songsong', 'mũi tên']]) {
    for (const raw of list(key)) {
      const r = two(raw, key + '=', key + '=AB:1');
      if (!r) continue;
      const [[a, b], [n = '1']] = r;
      if (!/^[1-3]$/.test(n.trim())) { E(key + '=' + raw + ': số ' + what + ' là 1, 2 hoặc 3'); continue; }
      if (!drawn(a, b)) { E(key + '=' + raw + ': chưa vẽ ' + a + b + ' (thêm doan=' + a + b + ' hoặc duong=, tia= đi qua ' + a + ', ' + b + ')'); continue; }
      p[key].push({ a, b, n: +n.trim() });
    }
  }
  for (const raw of list('to')) { const r = names(raw, 0, 'to=', 'to=ABC'); if (r) p.to.push(r[0]); }
  if (p.to.length > 3) E('to= tô tối đa 3 vùng');
  for (const raw of f.tron || []) {
    const [o, r, ...more] = raw.split(',').map(s => s.trim());
    if (!at[o] || more.length) { E('tron=' + raw + ' cần tâm là một điểm đã có và bán kính, vd tron=O,3 hoặc tron=O,A'); continue; }
    const R = at[r] ? Math.hypot(at[r][0] - at[o][0], at[r][1] - at[o][1]) : hhNum(r);
    if (!(R > 0)) { E('tron=' + raw + ': bán kính phải là số dương hoặc một điểm khác tâm'); continue; }
    p.tron.push({ o, r: R });
  }
  if (p.tron.length > 3) E('tron= tối đa 3 đường tròn');
  if (!p.doan.length && !p.tia.length && !p.duong.length && !p.tron.length && p.diem.length) E('chưa có nét nào (doan=, tia=, duong=, tron=)');

  // các đối tượng chạm được, theo thứ tự: điểm, đoạn, tia, đường thẳng, góc
  const all = {
    diem: p.diem.filter(d => !d.an).map(d => 'diem.' + d.ten),
    doan: p.doan.map(t => 'doan.' + t.join('')),
    tia: p.tia.map(t => 'tia.' + t.join('')),
    duong: p.duong.map(l => 'duong.' + l.a + l.b),
    goc: p.goc.map(g => 'goc.' + g.a + g.o + g.b),
  };
  p.thao = (f.thao || []).at(-1) || 'xem';
  if (!['xem', 'chon'].includes(p.thao)) E('thao= là xem (chỉ hiện) hoặc chon (chạm chọn)');
  p.tat = HH_LOAI.flatMap(l => all[l]); // mọi đối tượng (để đọc dung=, báo lỗi rõ)
  if (p.thao === 'chon') {
    const raw = list('dung');
    if (!raw.length) E('thao=chon cần dung= các đối tượng đúng, vd dung=goc:ABC hoặc dung=doan:AB,diem:C');
    const keys = raw.map(k => { const c = hhKhoa(p, k); if (!c) E('dung=' + k + ': không có trong hình (vẽ bằng goc=, doan=, tia=, duong= hoặc diem=)'); return c; }).filter(Boolean);
    const chon = list('chon');
    for (const l of chon) if (!HH_LOAI.includes(l)) E('chon=' + l + ': loại chạm được là ' + HH_LOAI.join(', '));
    p.chon = chon.length ? chon.filter(l => HH_LOAI.includes(l)) : [...new Set(keys.map(k => k.split('.')[0]))];
    for (const k of keys) if (!p.chon.includes(k.split('.')[0])) E('dung=' + k + ' nhưng chon= không cho chạm ' + k.split('.')[0]);
    p.the = HH_LOAI.filter(l => p.chon.includes(l)).flatMap(l => all[l]);
    p.dung = [...new Set(keys)].filter(k => p.the.includes(k));
    if (p.the.length > 30) E('quá nhiều đối tượng chạm được (tối đa 30); giới hạn bằng chon=');
  } else if (f.dung || f.chon) E('thao=xem không dùng dung=, chon= (muốn chấm thì thao=chon)');
  return p;
}
