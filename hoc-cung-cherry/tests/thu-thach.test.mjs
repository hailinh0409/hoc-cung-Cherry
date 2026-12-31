// Thử thách 60 giây (client/thu-thach.js): kiểm các mẫu câu tự sinh bằng cách TÍNH giá trị công thức.
// - Nối nhanh (thầy 10/12): thẻ phải là đáp số cuối, thẻ trái bằng đúng giá trị đó; trên màn (4 hàng, kể cả thẻ mới rơi vào)
//   không có hai đáp số cùng giá trị (lỗi thầy báo: √16 và 11 − 7 cùng hiện, ghép kiểu nào cũng "đúng").
// - Nhẩm chớp: đáp án đúng bằng giá trị câu hỏi, 3 đáp án nhiễu khác giá trị.
// - Phán quyết: mệnh đề "A = B" thuần công thức có nhãn Đúng/Sai khớp với phép tính.
// Kiểm ở mọi khối 6–9 và nhiều mốc chương (học tới đâu câu tới đó).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const src = readFileSync(new URL('../client/thu-thach.js', import.meta.url), 'utf8');
const code = src.slice(0, src.indexOf('/* ---------- Mục Thử thách ở màn chọn môn'));
const ctx = {
  Math, JSON, Set, Array, Number, String, Object,
  GV: () => true, curK: '7', ACC: { id: 'thu' }, P: {}, weekId: () => 'w', mocOf: () => 0,
  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; },
  localStorage: { getItem: () => null, setItem: () => {} },
};
vm.createContext(ctx);
vm.runInContext(code + ';globalThis.__T={ttMucCap,ttGan,ttMau,TT_CAP,TT_CAP1,TT_CAP2,chu:c=>{TT_CHU=c},ttThay,ttCap,ttNham,ttPhan,moc:m=>{TT_MOC=m},quen:()=>{TT_GAP=null}};', ctx);
const T = ctx.__T;

// TeX gọn của các mẫu → biểu thức JS. Chữ biến (x, y, t, a, b, m, n) thay bằng X.
function js(tex) {
  let s = tex.replace(/\$/g, '').replace(/\\left\|/g, '§3(').replace(/\\right\|/g, ')').replace(/\{,\}/g, '.')
    .replace(/\\d?frac/g, '§1').replace(/\\sqrt/g, '§2').replace(/\\cdot|\\times/g, '*').replace(/:/g, '/').replace(/−/g, '-')
    .replace(/[a-zA-Z]/g, 'X').replace(/\s+/g, '');
  const conv = t => {
    let o = '', i = 0;
    const grp = () => { let d = 0, j = i; do { if (t[j] === '{') d++; else if (t[j] === '}') d--; j++; } while (d); const g = t.slice(i + 1, j - 1); i = j; return conv(g); };
    while (i < t.length) {
      if (t.startsWith('§1', i)) { i += 2; const a = grp(), b = grp(); o += `((${a})/(${b}))`; continue; }
      if (t.startsWith('§2[3]', i)) { i += 5; o += `C(${grp()})`; continue; }
      if (t.startsWith('§2', i)) { i += 2; o += `Q(${grp()})`; continue; }
      if (t[i] === '^') { i++; o += t[i] === '{' ? `**(${grp()})` : '**' + t[i++]; continue; }
      if (t[i] === '{') { o += '(' + grp() + ')'; continue; }
      o += t[i++];
    }
    return o;
  };
  return conv(s).replace(/§3/g, 'A').replace(/([0-9X)])(?=[(XQCA])/g, '$1*').replace(/(^|[(=,])-/g, '$10-');
}
const tinh = (tex, X) => { try { return Function('X', 'Q', 'C', 'A', `return ${js(tex)}`)(X, Math.sqrt, Math.cbrt, Math.abs); } catch (e) { throw new Error(`không tính được: ${tex} → ${js(tex)}`); } };
const bang = (a, b) => Math.abs(a - b) < 1e-7 * Math.max(1, Math.abs(a));
const MOC = [0, 1, 2, 3, 4, 6, 9];

test('Nối nhanh: thẻ trái bằng đáp số thẻ phải; trên màn không có hai đáp số trùng giá trị', () => {
  for (const k of [6, 7, 8, 9]) for (const m of MOC) for (const muc of [0, 1, 2]) {
    T.moc(m);
    const man = [];
    const moi = () => { T.quen(); return T.ttCap(k, new Set(man.filter(Boolean).map(c => c.k)), muc); };
    for (let i = 0; i < 4; i++) man.push(moi());
    for (let luot = 0; luot < 60; luot++) {
      for (const c of man) {
        assert.ok(c && c.a && c.b, `khối ${k} mốc ${m}: thiếu thẻ`);
        if (!/[a-z]/.test(c.b.replace(/\\[a-z]+/g, ''))) // không có chữ biến: đáp số phải là số, phân số tối giản hoặc a√b
          assert.match(c.b, /^\$-?(\d+(\{,\}\d+)?|\\dfrac\{\d+\}\{\d+\}|\d*\\sqrt\{\d+\}|\d+ [+-] \d*\\sqrt\{\d+\}|\d*\\sqrt\{\d+\} [+-] \d+)\$$/, `khối ${k}: thẻ phải chưa phải đáp số cuối: ${c.b}`);
        for (const X of [1.37, -2.11]) assert.ok(bang(tinh(c.a, X), tinh(c.b, X)), `khối ${k} mốc ${m}: ${c.a} ≠ ${c.b}`);
      }
      for (const X of [1.37, 2.713]) {
        const v = man.map(c => tinh(c.b, X));
        for (let i = 0; i < v.length; i++) for (let j = i + 1; j < v.length; j++)
          assert.ok(!bang(v[i], v[j]), `khối ${k} mốc ${m}: hai thẻ cùng giá trị trên màn: ${man[i].b} | ${man[j].b} (trái ${man[i].a} | ${man[j].a})`);
      }
      man[luot % 4] = null; man[luot % 4] = moi(); // ghép đúng một cặp: thẻ mới rơi vào chỗ trống
    }
  }
});

test('Nhẩm chớp: đáp án đúng bằng giá trị câu hỏi, đáp án nhiễu khác', () => {
  for (const k of [6, 7, 8, 9]) for (const m of MOC) {
    T.moc(m);
    for (let n = 0; n < 300; n++) {
      T.quen();
      const c = T.ttNham(k, n % 4);
      assert.ok(c && c.nh.length === 3 && !c.nh.includes(c.a) && new Set(c.nh).size === 3, `khối ${k}: đáp án nhiễu hỏng ${c && c.q}`);
      if (/\?|\$|cases/.test(c.q)) continue; // câu có chữ / tìm x: chỉ kiểm đáp án nhiễu
      const v = tinh(c.q, 0);
      assert.ok(bang(v, tinh(c.a, 0)), `khối ${k}: ${c.q} ≠ ${c.a}`);
      for (const x of c.nh) assert.ok(!bang(v, tinh(x, 0)), `khối ${k}: đáp án nhiễu ${x} cũng đúng cho ${c.q}`);
    }
  }
});

test('Phán quyết: mệnh đề "A = B" có nhãn Đúng/Sai khớp phép tính, khoảng một nửa đúng', () => {
  for (const k of [6, 7, 8, 9]) for (const m of MOC) {
    T.moc(m);
    let dung = 0, n = 0;
    for (let i = 0; i < 400; i++) {
      T.quen();
      const c = T.ttPhan(k);
      assert.ok(c && typeof c.t === 'boolean', `khối ${k}: thiếu mệnh đề`);
      n++; if (c.t) dung++;
      const t = c.s.match(/^\$([^$]*)\$$/);
      if (!t || /\\gt|\\lt|\\Rightarrow|\\sin|\\cos|\\circ|cases|\|/.test(t[1]) || t[1].split('=').length !== 2) continue;
      const [a, b] = t[1].split('=');
      const eq = [1.37, -2.4, 3.1].every(X => bang(tinh(a, X), tinh(b, X)));
      assert.equal(eq, c.t, `khối ${k} mốc ${m}: "${c.s}" nhãn ${c.t ? 'Đúng' : 'Sai'} nhưng tính ra ${eq ? 'Đúng' : 'Sai'}`);
    }
    assert.ok(dung / n > .3 && dung / n < .7, `khối ${k} mốc ${m}: tỉ lệ Đúng ${dung}/${n}`);
  }
});

// Lỗi thầy báo 10/12: ghép xong một cặp, hai thẻ mới rơi vào đúng hai chỗ trống và luôn là một cặp, em chỉ cần bấm hai ô mới hiện.
test('Nối nhanh: mở màn 4 cặp, sau đó hai thẻ mới hiện không bao giờ ghép với nhau, luôn còn 3 cặp ghép được', () => {
  let id = 0; const cap = () => ({ k: 'p' + (id++) });
  let moiDung = 0, thu = 0, toiDa = 0; const tuoi = {};
  for (let v = 0; v < 300; v++) {
    const L = [cap(), cap(), cap(), cap()], R = ctx.shuffle(L.slice());
    for (let b = 0; b < 40; b++) {
      const ghep = L.map((x, i) => [i, R.findIndex(y => y.k === x.k)]).filter(([, j]) => j >= 0);
      assert.equal(ghep.length, b ? 3 : 4, 'mở màn 4 cặp, sau đó luôn đúng 3 cặp ghép được');
      assert.equal(new Set(L.map(x => x.k)).size, 4); assert.equal(new Set(R.map(x => x.k)).size, 4);
      const [li, ri] = ghep[Math.floor(Math.random() * ghep.length)];
      L[li] = R[ri] = { k: '·' };
      T.ttThay(L, R, li, ri, cap(), cap);
      thu++; if (L[li].k === R[ri].k) moiDung++;
      for (const x of [...L, ...R]) tuoi[x.k] = (tuoi[x.k] || 0) + 1;
      const le = L.filter(x => !R.some(y => y.k === x.k)).concat(R.filter(x => !L.some(y => y.k === x.k)));
      for (const x of le) toiDa = Math.max(toiDa, tuoi[x.k]);
    }
  }
  assert.equal(moiDung, 0, `bấm hai thẻ mới hiện mà đúng ${moiDung}/${thu} lần`);
  assert.ok(toiDa < 60, 'thẻ lẻ không nằm mãi trên màn');
});

// Thầy báo 10/12: phần lượng giác có câu lớp 10. Lớp 9 chỉ có tỉ số lượng giác góc nhọn; lớp 6–8 chưa học lượng giác.
test('Lượng giác đúng chương trình: chỉ khối 9, chỉ góc nhọn', () => {
  for (const k of ['6', '7', '8', '9']) for (let i = 0; i < 400; i++) {
    T.quen();
    const p = T.ttPhan(k), n = T.ttNham(k, i % 4), c = T.ttCap(k, new Set());
    const chu = [p && p.s, n && n.q, n && n.a, ...(n ? n.nh : []), c && c.a, c && c.b].filter(Boolean).join(' ');
    for (const m of chu.matchAll(/\\(sin|cos|tan|cot)\s*\(?\s*(-?\d+)/g)) {
      assert.equal(k, '9', `khối ${k} có lượng giác: ${chu}`);
      const g = +m[2]; assert.ok(g > 0 && g < 90, `góc không nhọn: ${chu}`);
    }
  }
});

// thầy báo 10/12: ∛−729 trong Phán quyết mất số 3 (chỉ số căn nằm trên khung thẻ, bị overflow:hidden cắt).
// Chỉ số căn phải nằm trong khung .txr (không top âm, line-height khác 0).
test('chỉ số căn nằm trong khung dấu căn, không bị thẻ cắt', () => {
  const css = readFileSync(new URL('../client/thu-thach.css', import.meta.url), 'utf8');
  const m = /\.txr>sup\{([^}]*)\}/.exec(css);
  assert.ok(m, 'thiếu luật .txr>sup');
  assert.doesNotMatch(m[1], /top:-/, 'chỉ số căn không được đặt top âm');
  assert.match(m[1], /line-height:1\b/, 'chỉ số căn cần line-height:1 (đừng kế thừa line-height:0 của .txm sup)');
  assert.match(m[1], /bottom:/, 'chỉ số căn neo theo đáy');
});

// Thầy chốt 11/12: Thử thách rèn phản xạ, không đánh đố tính toán: số nhỏ, đẹp. Không số nào (kể cả đáp án nhiễu) quá 200
// (góc theo độ, số đo cm và câu "chia hết cho 3/9" với số ba chữ số không tính); khối 6–7 không quá 150.
test('Số nhỏ, đẹp: không câu nào có số lớn', () => {
  const so = t => [...t.replace(/\d+\^\\circ|\d+°|\d+ cm/g, '').replace(/\{,\}\d+/g, '').matchAll(/\d+/g)].map(m => +m[0]);
  for (const k of ['6', '7', '8', '9']) {
    const tran = k < '8' ? 150 : 200;
    for (let i = 0; i < 1500; i++) {
      T.quen();
      const c = T.ttCap(k, new Set(), i % 3), n = T.ttNham(k, i % 4), p = T.ttPhan(k);
      for (const t of [c && c.a + ' ' + c.b, n && [n.q, n.a, ...n.nh].join(' '), p && !/chia hết/.test(p.s) && p.s]) {
        if (!t) continue;
        assert.doesNotMatch(t, /undefined|NaN/, t);
        const m = Math.max(0, ...so(t));
        assert.ok(m <= tran, `khối ${k}: số ${m} quá lớn trong ${t}`);
      }
    }
  }
});

// 25/12/2026 thầy yêu cầu tăng độ khó: khó dần theo thứ tự cặp, giống nhau cho mọi em.
test('Nối nhanh khó dần: từng mẫu mức 1, 2 đều sinh được câu; đáp số mới thường giống đáp số đang trên màn', () => {
  T.moc(0);
  assert.deepEqual([0, 5, 6, 13, 14, 40].map(T.ttMucCap), [0, 0, 1, 1, 2, 2]);
  for (const D of [T.TT_CAP1, T.TT_CAP2]) for (const k of [6, 7, 8, 9]) D[k].forEach(([, f], i) => {
    let duoc = 0; for (let n = 0; n < 200; n++) { const g = f(); if (g && g.cach.some(h => h())) duoc++; }
    assert.ok(duoc > 100, `khối ${k} mẫu ${i}: chỉ sinh được ${duoc}/200`);
  });
  for (const k of [6, 7, 8, 9]) for (const muc of [1, 2]) {
    let giong = 0;
    for (let n = 0; n < 200; n++) { T.quen(); const s = new Set(); for (let i = 0; i < 3; i++) s.add(T.ttCap(k, s, muc).k); T.quen(); const c = T.ttCap(k, s, muc); if ([...s].some(x => T.ttGan(x, c.k))) giong++; }
    assert.ok(giong > 80, `khối ${k} mức ${muc}: chỉ ${giong}/200 đáp số dễ lẫn`);
  }
});

test('Nối nhanh: cả lượt chung một chữ biến, không ghép được bằng cách nhìn chữ', () => {
  T.moc(0); T.chu('t');
  for (const k of [7, 8]) for (let i = 0; i < 300; i++) {
    T.quen(); const c = T.ttCap(k, new Set(), i % 3);
    for (const x of (c.a + c.b).replace(/\\[a-z]+/g, '').matchAll(/[a-z]/g)) assert.equal(x[0], 't', c.a);
  }
  T.chu('');
});

test('Nối nhanh: em chơi nhiều, đã gặp gần hết câu, vẫn luôn có cặp mới và không trùng đáp số trên màn', () => {
  for (const k of [6, 7, 8, 9]) for (const m of [0, 1, 3]) for (const muc of [0, 1, 2]) {
    T.moc(m); T.quen(); const man = [];
    for (let i = 0; i < 500; i++) { const s = new Set(man), c = T.ttCap(k, s, muc); assert.ok(c, `khối ${k} mốc ${m} mức ${muc}: hết câu`); assert.ok(!s.has(c.k)); man.push(c.k); if (man.length > 6) man.shift(); }
  }
  T.moc(0); T.quen();
});

test('Thử thách nằm ở màn chọn môn, không còn trong trang Thi đấu (thầy chốt 31/12/2026)', () => {
  const app = readFileSync(new URL('../client/app.js', import.meta.url), 'utf8');
  const ham = ten => { const i = app.indexOf(`\nfunction ${ten}(`); assert.ok(i > 0, ten); return app.slice(i, app.indexOf('\nfunction ', i + 5)); };
  assert.match(ham('subjects'), /ttDai\(\)/);
  assert.doesNotMatch(ham('ranked'), /ttDai/);
});
