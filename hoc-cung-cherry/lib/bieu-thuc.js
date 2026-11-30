/* Biểu thức số cho hình mẫu "tinh-buoc" (tính từng bước, 30/11/2026). Dùng chung ở bộ đọc (lib/latex.js) và hình (client/tinhbuoc.js).
   bt=12+3*(8-2)^2   nhân: * · × \cdot \times   chia: : \div   phân số: 3/4 hoặc \frac{3}{4}   thập phân: 0,5 hoặc 0.5
   ngoặc ( ) [ ] { } (hoặc \{ \}); số mũ: ^2, ^{10}; số âm chỉ ở đầu biểu thức hoặc ngay sau dấu mở ngoặc.
   Cây: dãy {a:[hạng tử], o:[phép]}; hạng tử là số {t:'n', v:{n,d}, f?:[tử, mẫu] khi viết dạng phân số},
   ngoặc {t:'g', br:'(', s:dãy} hoặc lũy thừa {t:'p', b:hạng tử, e:số mũ}.
   Thứ tự (SGK): ngoặc tròn → vuông → nhọn (trong cùng trước), lũy thừa, nhân chia trái sang phải, cộng trừ trái sang phải.
   Tất cả hàm ở đây không đổi đầu vào: btStep trả về cây mới. Tên đều bắt đầu bằng bt để không trùng khi ghép app. */

const btGcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) { const r = a % b; a = b; b = r; } return a || 1; };
export const btQ = (n, d = 1) => { if (d < 0) { n = -n; d = -d; } const g = btGcd(n, d); return { n: n / g, d: d / g }; };
const BT_BIG = 1e12;
const BT_CLOSE = { '(': ')', '[': ']', '{': '}' };
const BT_OPS = { '+': 1, '-': 1, '*': 2, ':': 2 };

function btCalc(op, x, y) {
  if (op === '+') return btQ(x.n * y.d + y.n * x.d, x.d * y.d);
  if (op === '-') return btQ(x.n * y.d - y.n * x.d, x.d * y.d);
  if (op === '*') return btQ(x.n * y.n, x.d * y.d);
  if (y.n === 0) throw new Error('Có phép chia cho 0');
  return btQ(x.n * y.d, x.d * y.n);
}
function btPowQ(x, e) {
  let r = { n: 1, d: 1 };
  for (let i = 0; i < e; i++) r = btQ(r.n * x.n, r.d * x.d);
  return r;
}

// Đọc chuỗi bt thành cây; lỗi tiếng Việt qua throw
export function btParse(src) {
  let s = String(src || '')
    .replace(/\\left|\\right|\\,|\\!|\\;|\s+/g, '')
    .replace(/\\cdot|\\times|[·×⋅]/g, '*').replace(/\\div|÷/g, ':').replace(/−/g, '-')
    .replace(/\\\{/g, '{').replace(/\\\}/g, '}')
    .replace(/\\[dt]?frac\{(\d+)\}\{(\d+)\}/g, '$1/$2');
  if (!s) throw new Error('Hình tinh-buoc cần bt= biểu thức số, vd bt=12+3*(8-2)^2');
  const bad = /[^0-9+\-*:/^.,()[\]{}]/.exec(s);
  if (bad) throw new Error('Biểu thức có kí tự lạ "' + bad[0] + '" (nhân viết *, chia viết :)');
  let i = 0;
  const peek = () => s[i];
  function number(neg) {
    const m = /^(\d+)(?:([.,])(\d+))?(?:\/(\d+))?/.exec(s.slice(i));
    if (!m) throw new Error('Thiếu số ở vị trí ' + (i + 1) + ' của biểu thức');
    i += m[0].length;
    const sg = neg ? -1 : 1;
    if (m[4] !== undefined) {
      if (m[2]) throw new Error('Phân số chỉ viết với tử và mẫu là số tự nhiên');
      if (+m[4] === 0) throw new Error('Phân số có mẫu bằng 0');
      return { t: 'n', v: btQ(sg * +m[1], +m[4]), f: [sg * +m[1], +m[4]] };
    }
    if (m[3] !== undefined) return { t: 'n', v: btQ(sg * +(m[1] + m[3]), 10 ** m[3].length) };
    return { t: 'n', v: btQ(sg * +m[1]) };
  }
  function atom(first) {
    let a, neg = false;
    if (peek() === '-' && first) { neg = true; i++; }
    if (BT_CLOSE[peek()]) {
      if (neg) throw new Error('Dấu trừ đứng trước ngoặc: viết 0 - (…) hoặc đổi đề');
      const br = s[i++];
      const inner = seq(true);
      if (peek() !== BT_CLOSE[br]) throw new Error('Ngoặc ' + br + ' chưa đóng đúng (cần ' + BT_CLOSE[br] + ')');
      i++;
      a = { t: 'g', br, s: inner };
    } else a = number(neg);
    if (peek() === '^') {
      if (neg) throw new Error('Số âm có lũy thừa phải đặt trong ngoặc, vd (-2)^2');
      i++;
      const m = /^\{(\d+)\}|^(\d+)/.exec(s.slice(i));
      if (!m) throw new Error('Số mũ phải là số tự nhiên, vd ^2 hoặc ^{10}');
      i += m[0].length;
      const e = +(m[1] ?? m[2]);
      if (e > 20) throw new Error('Số mũ quá lớn (tối đa 20)');
      if (peek() === '^') throw new Error('Lũy thừa chồng nhau: đặt ngoặc, vd (2^3)^2');
      a = { t: 'p', b: a, e };
    }
    return a;
  }
  function seq(inner) {
    const out = { a: [atom(true)], o: [] };
    while (i < s.length && BT_OPS[peek()]) {
      out.o.push(s[i++]);
      out.a.push(atom(false));
    }
    if (i < s.length && !(inner && /[)\]}]/.test(peek()))) {
      throw new Error(/[)\]}]/.test(peek()) ? 'Thừa dấu đóng ngoặc ' + peek() : 'Biểu thức sai ở "' + s.slice(i, i + 4) + '"');
    }
    return out;
  }
  const tree = seq(false);
  if (i < s.length) throw new Error('Thừa dấu đóng ngoặc ' + peek());
  return btTidy(tree);
}

// Giá trị một hạng tử đã "xong" (số, hoặc ngoặc chỉ chứa một số)
const btNum = a => a.t === 'n' ? a : a.t === 'g' && a.s.a.length === 1 && a.s.a[0].t === 'n' ? a.s.a[0] : null;
// Ngoặc còn phép tính bên trong
const btWork = a => a.t === 'g' ? !btNum(a) : a.t === 'p' ? btWork(a.b) : false;
const btFlat = s => !s.a.some(btWork);

// Bỏ ngoặc quanh một số không âm (giữ ngoặc cho số âm, và cho phân số làm cơ số lũy thừa)
function btTidy(s) {
  const a = s.a.map(x => {
    if (x.t === 'p') return { ...x, b: btTidyAtom(x.b, true) };
    return btTidyAtom(x, false);
  });
  return { a, o: s.o.slice() };
}
function btTidyAtom(x, base) {
  if (x.t !== 'g') return x;
  const s = btTidy(x.s);
  if (s.a.length === 1 && s.a[0].t === 'n') {
    const n = s.a[0];
    if (n.v.n >= 0 && !(base && (n.f || n.v.d !== 1))) return n;
  }
  if (s.a.length === 1 && s.a[0].t === 'g') return btTidyAtom(s.a[0], base); // ((…)) → (…)
  return { ...x, s };
}

/* Đánh số các phép theo thứ tự đọc trái sang phải (số này là data-tok trên hình).
   Mỗi phép: {k, op: '+','-','*',':','^', seq: dãy chứa, j: vị trí phép trong dãy (với ^: vị trí hạng tử)} */
export function btOps(tree) {
  const ops = [];
  (function walk(s) {
    s.a.forEach((x, j) => {
      const visit = y => { if (y.t === 'g') walk(y.s); else if (y.t === 'p') { visit(y.b); ops.push({ k: ops.length, op: '^', seq: s, j, node: y }); } };
      visit(x);
      if (j < s.o.length) ops.push({ k: ops.length, op: s.o[j], seq: s, j });
    });
  })(tree);
  return ops;
}

// Các phép được làm ngay bây giờ (có thể nhiều: hai ngoặc độc lập, hai lũy thừa, hai cụm nhân chia tách bởi + −)
function btReadyIn(s) {
  const pows = s.a.map((x, j) => x.t === 'p' ? j : -1).filter(j => j >= 0);
  if (pows.length) return { kind: '^', js: pows };
  const md = s.o.map((op, j) => BT_OPS[op] === 2 && (j === 0 || BT_OPS[s.o[j - 1]] === 1) ? j : -1).filter(j => j >= 0);
  if (md.length) return { kind: '*', js: md };
  return s.o.length ? { kind: '+', js: [0] } : { kind: '', js: [] };
}
export function btCandidates(tree, ops = btOps(tree)) {
  const flatSeqs = new Set();
  (function walk(s) {
    if (btFlat(s)) { flatSeqs.add(s); return; }
    s.a.forEach(x => { const g = x.t === 'p' ? x.b : x; if (g.t === 'g' && btWork(g)) walk(g.s); });
  })(tree);
  return ops.filter(o => {
    if (!flatSeqs.has(o.seq)) return false;
    const r = btReadyIn(o.seq);
    return o.op === '^' ? r.kind === '^' && r.js.includes(o.j) : r.kind !== '^' && r.js.includes(o.j);
  }).map(o => o.k);
}
// Vì sao phép k chưa được làm: ngoac (còn ngoặc), mu (còn lũy thừa), nhan (nhân chia trước cộng trừ), trai (trái sang phải)
export function btReason(tree, k) {
  const ops = btOps(tree), o = ops[k];
  if (!o) return '';
  if (btCandidates(tree, ops).includes(k)) return '';
  if (!btFlat(o.seq) || (o.op === '^' && btWork(o.node.b)) || !btCandidates(tree, ops).some(c => ops[c].seq === o.seq)) return 'ngoac';
  const r = btReadyIn(o.seq);
  if (r.kind === '^') return 'mu';
  if (BT_OPS[o.op] === 1 && r.kind === '*') return 'nhan';
  return 'trai';
}

// Làm phép k (phải là phép được làm ngay): trả về {tree, fresh} với fresh = hạng tử kết quả (để tô màu)
export function btStep(tree, k) {
  const copy = JSON.parse(JSON.stringify(tree, (key, v) => key === 'fresh' ? undefined : v));
  const ops = btOps(copy), o = ops[k];
  if (!o) throw new Error('Không có phép ' + k);
  let res;
  if (o.op === '^') {
    const v = btPowQ(btNum(o.node.b).v, o.node.e);
    res = { t: 'n', v };
    o.seq.a[o.j] = res;
  } else {
    const x = btNum(o.seq.a[o.j]), y = btNum(o.seq.a[o.j + 1]);
    res = { t: 'n', v: btCalc(o.op, x.v, y.v) };
    o.seq.a.splice(o.j, 2, res);
    o.seq.o.splice(o.j, 1);
  }
  if (Math.abs(res.v.n) > BT_BIG || res.v.d > BT_BIG) throw new Error('Số quá lớn, đổi đề cho gọn hơn');
  res.fresh = true;
  return btTidy(copy);
}
export const btDone = tree => tree.a.length === 1 && !!btNum(tree.a[0]);
export const btValue = tree => btNum(tree.a[0])?.v;

// Lần lượt các bước theo cách làm chuẩn (luôn chọn phép được làm đầu tiên): [{tree, k}] , phần tử cuối là kết quả
export function btSolve(tree) {
  const out = [];
  let t = tree, guard = 0;
  while (!btDone(t) && guard++ < 40) {
    const [k] = btCandidates(t);
    if (k === undefined) throw new Error('Không tính được biểu thức');
    out.push({ tree: t, k });
    t = btStep(t, k);
  }
  out.push({ tree: t });
  return out;
}

// Có phân số viết sẵn thì kết quả không nguyên hiện dạng phân số, không thì hiện số thập phân (phải hữu hạn)
export const btFracMode = tree => JSON.stringify(tree).includes('"f":');
export function btDecimal(v) {
  let d = v.d, k = 0;
  while (d % 2 === 0) d /= 2, k++;
  let k5 = 0;
  while (d % 5 === 0) d /= 5, k5++;
  if (d !== 1) return null;
  const places = Math.max(k, k5), sc = 10 ** places;
  const whole = Math.abs(v.n) * (sc / v.d);
  const str = String(Math.round(whole)).padStart(places + 1, '0');
  return (v.n < 0 ? '−' : '') + (places ? str.slice(0, -places) + ',' + str.slice(-places) : str);
}

// Kiểm cả bài (cho bộ đọc): trả về {tree, steps} hoặc throw lỗi tiếng Việt
export function btCheck(src) {
  const tree = btParse(src);
  const ops = btOps(tree).length;
  if (!ops) throw new Error('Biểu thức tinh-buoc cần ít nhất một phép tính');
  if (ops > 8) throw new Error('Biểu thức tinh-buoc có ' + ops + ' phép tính, tối đa 8 (một màn điện thoại)');
  const steps = btSolve(tree);
  if (!btFracMode(tree)) {
    for (const { tree: t } of steps) {
      for (const x of JSON.stringify(t).match(/"v":\{"n":-?\d+,"d":\d+\}/g) || []) {
        const v = JSON.parse(x.slice(4));
        if (btDecimal(v) === null) throw new Error('Có phép chia ra số thập phân vô hạn; viết đề có phân số (3/4) hoặc đổi số');
      }
    }
  }
  return { tree, steps };
}
