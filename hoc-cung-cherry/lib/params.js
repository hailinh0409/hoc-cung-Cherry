// Câu hỏi có tham số (giống cú pháp game lớp học):
//   %@ a = ngaunhien(2, 9)        số nguyên ngẫu nhiên trong [2; 9]
//   %@ b = chon(2, 3, 5)          chọn ngẫu nhiên một giá trị
//   %@ c = a*b + 1                biểu thức từ các tham số trước
//   %@ dieukien: a != b           điều kiện phải thỏa (thử lại tối đa 300 lần)
//   \Neu{a \% 2 == 0} đặt trong một phương án / một ý Đúng-Sai: đúng khi biểu thức đúng (đáp án đổi theo số); nguyento(n) = 1 nếu n nguyên tố
// Trong đề viết {{a}}, {{2*a+b}}, {{+b}} (luôn có dấu), {{~b}} (thay số: âm thì có ngoặc, dương để trần), {{ps(p, q)}} (phân số tối giản).
// Kết quả là số thập phân vô hạn (vd {{p/q}} = 7/3) tự in thành phân số tối giản: đáp số "7/3", trong đề \dfrac{7}{3}.
// Hình TikZ cũng dùng được {{...}} (toạ độ, góc, bán kính) để hình đổi theo số liệu: trong hình, số in dạng thập phân dấu chấm.
// Mỗi bộ tham số cho một bản hình riêng, dịch sẵn từ trước (lib/figcode.js figBlocks liệt kê mọi bản bằng tikzVariants),
// nên tham số có mặt trong hình phải lấy từ ngaunhien/chon với ít giá trị: tối đa HINH_TOI_DA bản hình mỗi câu.

const FUNCS = new Set(['ngaunhien', 'chon', 'ps', 'abs', 'min', 'max', 'ucln', 'bcnn', 'sqrt', 'tron', 'nguyento']);
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };

// ---- số hữu tỉ ----
class Frac {
  constructor(p, q) {
    if (!Number.isInteger(p) || !Number.isInteger(q) || q === 0) throw new Error('ps(p, q) cần p, q nguyên và q ≠ 0');
    const g = gcd(p, q) || 1, s = q < 0 ? -1 : 1;
    this.p = (s * p) / g; this.q = (s * q) / g;
  }
  get v() { return this.p / this.q; }
}
const isF = x => x instanceof Frac;
const toF = x => (isF(x) ? x : Number.isInteger(x) ? new Frac(x, 1) : null);
function arith(op, a, b) {
  if (isF(a) || isF(b)) {
    const A = toF(a), B = toF(b);
    if (A && B) {
      if (op === '+') return new Frac(A.p * B.q + B.p * A.q, A.q * B.q);
      if (op === '-') return new Frac(A.p * B.q - B.p * A.q, A.q * B.q);
      if (op === '*') return new Frac(A.p * B.p, A.q * B.q);
      if (op === '/') return new Frac(A.p * B.q, A.q * B.p);
    }
    a = isF(a) ? a.v : a; b = isF(b) ? b.v : b;
  }
  switch (op) {
    case '+': return a + b; case '-': return a - b; case '*': return a * b;
    case '/': if (b === 0) throw new Error('chia cho 0'); return a / b;
    case '%': return a % b; case '^': return a ** b;
  }
}
const num = x => (isF(x) ? x.v : x);

// ---- tách từ & phân tích biểu thức ----
function tokenize(s) {
  const t = []; let i = 0;
  while (i < s.length) {
    const c = s[i];
    if (/\s/.test(c)) { i++; continue; }
    const two = s.slice(i, i + 2);
    if (['==', '!=', '<=', '>=', '&&', '||'].includes(two)) { t.push(two); i += 2; continue; }
    if ('+-*/%^(),<>!'.includes(c)) { t.push(c); i++; continue; }
    const m = s.slice(i).match(/^(\d+(?:\.\d+)?|[A-Za-z_]\w*)/);
    if (!m) throw new Error(`ký tự lạ "${c}"`);
    t.push(m[1]); i += m[1].length;
  }
  return t;
}
export function evaluate(src, env, rng = Math.random) {
  const t = tokenize(String(src)); let k = 0;
  const peek = () => t[k], eat = x => { if (t[k] !== x) throw new Error(`thiếu "${x}"`); k++; };
  const bin = (next, ops, f) => () => { let a = next(); while (ops.includes(peek())) { const o = t[k++]; a = f(o, a, next()); } return a; };
  const atom = () => {
    const x = t[k++];
    if (x === undefined) throw new Error('biểu thức dở dang');
    if (x === '(') { const v = or(); eat(')'); return v; }
    if (/^\d/.test(x)) return Number(x);
    if (peek() === '(') {
      if (!FUNCS.has(x)) throw new Error(`không có hàm ${x}`);
      k++; const args = [];
      if (peek() !== ')') { args.push(or()); while (peek() === ',') { k++; args.push(or()); } }
      eat(')');
      return call(x, args, rng);
    }
    if (!(x in env)) throw new Error(`chưa khai báo tham số ${x}`);
    return env[x];
  };
  const pow = () => { const a = atom(); if (peek() === '^') { k++; return arith('^', num(a), num(unary())); } return a; };
  const unary = () => {
    if (peek() === '-') { k++; const v = unary(); return isF(v) ? new Frac(-v.p, v.q) : -v; }
    if (peek() === '+') { k++; return unary(); }
    if (peek() === '!') { k++; return !unary(); }
    return pow();
  };
  const mul = bin(unary, ['*', '/', '%'], (o, a, b) => arith(o, a, b));
  const add = bin(mul, ['+', '-'], (o, a, b) => arith(o, a, b));
  const cmp = () => {
    const a = add();
    if (['==', '!=', '<', '>', '<=', '>='].includes(peek())) {
      const o = t[k++], x = num(a), y = num(add()), e = 1e-9;
      return o === '==' ? Math.abs(x - y) < e : o === '!=' ? Math.abs(x - y) >= e : o === '<' ? x < y : o === '>' ? x > y : o === '<=' ? x <= y + e : x >= y - e;
    }
    return a;
  };
  const and = bin(cmp, ['&&'], (o, a, b) => a && b);
  const or = bin(and, ['||'], (o, a, b) => a || b);
  const v = or();
  if (k < t.length) throw new Error(`thừa "${t[k]}"`);
  return v;
}
function call(f, a, rng) {
  const n = a.map(num);
  switch (f) {
    case 'ngaunhien': {
      const [lo, hi] = n;
      if (!Number.isInteger(lo) || !Number.isInteger(hi) || lo > hi) throw new Error('ngaunhien(a, b) cần a ≤ b nguyên');
      return lo + Math.floor(rng() * (hi - lo + 1));
    }
    case 'chon': if (!a.length) throw new Error('chon() cần ít nhất 1 giá trị'); return a[Math.floor(rng() * a.length)];
    case 'ps': return new Frac(n[0], n[1]);
    case 'abs': return isF(a[0]) ? new Frac(Math.abs(a[0].p), a[0].q) : Math.abs(n[0]);
    case 'min': return Math.min(...n); case 'max': return Math.max(...n);
    case 'ucln': return gcd(n[0], n[1]);
    case 'bcnn': return Math.abs(n[0] * n[1]) / (gcd(n[0], n[1]) || 1);
    case 'sqrt': return Math.sqrt(n[0]);
    case 'nguyento': { const x = n[0]; if (!Number.isInteger(x) || x < 2) return 0; for (let d = 2; d * d <= x; d++) if (x % d === 0) return 0; return 1; }
    case 'tron': { const d = n[1] ?? 0; return Math.round(n[0] * 10 ** d) / 10 ** d; }
  }
}

// ---- khai báo tham số ----
export function parseSpec(lines) {
  const vars = [], conds = [];
  for (const raw of lines) {
    const l = raw.trim();
    if (!l) continue;
    let m = l.match(/^dieukien\s*:\s*(.+)$/i);
    if (m) { conds.push(m[1]); continue; }
    m = l.match(/^([A-Za-z_]\w*)\s*=\s*(.+)$/);
    if (!m) throw new Error(`dòng tham số không hiểu: "${l}"`);
    if (FUNCS.has(m[1])) throw new Error(`không đặt tên tham số trùng tên hàm: ${m[1]}`);
    vars.push({ name: m[1], expr: m[2] });
  }
  return { vars, conds };
}
export function sampleEnv(spec, rng = Math.random) {
  for (let tries = 0; tries < 300; tries++) {
    const env = {};
    for (const v of spec.vars) env[v.name] = evaluate(v.expr, env, rng);
    if (spec.conds.every(c => evaluate(c, env, rng))) return env;
  }
  throw new Error('không tìm được bộ tham số thỏa điều kiện sau 300 lần thử');
}

// ---- in giá trị ----
// Số thập phân vô hạn (7/3 = 2,333…) học sinh không gõ đúng được: nếu số là phân số mẫu ≤ 1000 thì đổi về phân số tối giản.
// Số thập phân hữu hạn (5/2 = 2,5) vẫn in thập phân như cũ.
function vohan(v) {
  if (Number.isInteger(v) || !Number.isFinite(v) || Math.abs(Math.round(v * 1e6) / 1e6 - v) < 1e-12) return null;
  for (let q = 2; q <= 1000; q++) { const p = Math.round(v * q); if (Math.abs(p / q - v) < 1e-9) return new Frac(p, q); }
  return null;
}
function fmt(v, mode) {
  if (typeof v === 'boolean') return v ? 'đúng' : 'sai';
  if (mode === 'tikz') return String(Math.round(num(v) * 1e4) / 1e4);
  if (!isF(v) && typeof v === 'number') v = vohan(v) || v;
  if (isF(v)) {
    if (v.q === 1) return String(v.p);
    if (mode === 'ans') return `${v.p}/${v.q}`;
    return (v.p < 0 ? '-' : '') + `\\dfrac{${Math.abs(v.p)}}{${v.q}}`;
  }
  let s = Number.isInteger(v) ? String(v) : String(Math.round(v * 1e6) / 1e6);
  if (s.includes('.')) s = mode === 'ans' ? s.replace('.', ',') : s.replace('.', '{,}');
  return s;
}
const TIKZ_TS = /\\begin\{tikzpicture\}[\s\S]*?\\end\{tikzpicture\}/g;
export function fill(str, env, mode = 'text') {
  if (typeof str !== 'string') return str;
  // Trong hình TikZ: số in kiểu toạ độ (1.25), không kiểu chữ (1{,}25)
  if (mode !== 'tikz' && str.includes('\\begin{tikzpicture}')) {
    let out = '', i = 0;
    for (const m of str.matchAll(TIKZ_TS)) { out += fill(str.slice(i, m.index), env, mode) + fill(m[0], env, 'tikz'); i = m.index + m[0].length; }
    return out + fill(str.slice(i), env, mode);
  }
  // {{+e}}: luôn có dấu; {{~e}}: số âm thì đặt trong ngoặc, số dương để trần (thay số vào biểu thức: 3\cdot{{~b}})
  return str.replace(/\{\{([+~]?)([^{}]+)\}\}/g, (_, sign, e) => {
    const v = evaluate(e, env);
    const s = fmt(v, mode);
    if (sign === '~') return num(v) < 0 ? '(' + s + ')' : s;
    return sign === '+' && num(v) >= 0 ? '+' + s : s;
  });
}
// Phương án / ý Đúng-Sai: \Neu{…} (dk) tính đúng/sai theo bộ số; phương án hoá đúng thì bỏ lời "vì sao sai"
function dung(o, env, f) {
  const { dk, why, ...r } = o; r.t = f(o.t);
  if (dk) r.ok = !!evaluate(dk, env);
  if (why && !r.ok) r.why = f(why);
  return r;
}
export function fillQ(q, env) {
  const f = s => fill(s, env);
  const o = q.opts && q.opts.some(x => x.dk) && q.opts.filter(x => (x.dk ? evaluate(x.dk, env) : x.ok)).length;
  if (o != null && o !== false && q.type === 'ex' && o !== 1) throw new Error(`bộ số cho ${o} phương án đúng (cần đúng 1): thêm dieukien`);
  return {
    ...q, stem: f(q.stem), sol: f(q.sol),
    ...(q.hints && { hints: q.hints.map(f) }),
    ...(q.opts && { opts: q.opts.map(o => dung(o, env, f)) }),
    ...(q.items && { items: q.items.map(o => dung(o, env, f)) }),
    ...(q.traps && { traps: q.traps.map(x => ({ a: fill(x.a, env, 'ans'), why: f(x.why) })) }),
    ...(q.pairs && { pairs: q.pairs.map(p => p.map(f)) }),
    ...(q.ans && { ans: q.ans.map(a => fill(a, env, 'ans')) }),
    ...(q.steps && { steps: q.steps.map(x => ({ ...x, t: f(x.t) })) }),
    ...(q.nodes && { nodes: q.nodes.map(x => ({ ...x, t: f(x.t), c: f(x.c) })) }),
    ...(q.bad && { bad: q.bad.map(x => ({ ...x, t: f(x.t), ...(x.why && { why: f(x.why) }) })) }),
    ...(q.badc && { badc: q.badc.map(x => ({ ...x, t: f(x.t), ...(x.why && { why: f(x.why) }) })) }),
    ...(q.groups && { groups: q.groups.map(f) }),
    ...(q.cells && { cells: q.cells.map(c => ({ l: f(c.l), ans: c.ans.map(x => fill(x, env, 'ans')) })) }),
    ...(q.thanh && { thanh: Object.fromEntries(Object.entries(q.thanh).map(([k, v]) => [k, k === 'dv' ? f(v) : fill(v, env, 'ans')])) }),
  };
}
// ---- hình theo tham số: liệt kê mọi bộ tham số ----
export const HINH_TOI_DA = 60;
const khongNgauNhien = () => { throw new Error('hàm ngaunhien/chon chỉ đặt ở ngoài cùng: x = ngaunhien(a, b) hoặc x = chon(...)'); };
function tachDoiSo(s) { // tách đối số ở cấp ngoài cùng: "1, ps(1, 2), 3" -> 3 phần
  const out = []; let d = 0, cur = '';
  for (const c of s) { if (c === ',' && !d) { out.push(cur); cur = ''; continue; } if (c === '(') d++; if (c === ')') d--; cur += c; }
  if (cur.trim()) out.push(cur);
  return out;
}
function cacGiaTri(expr, env) {
  const m = expr.trim().match(/^(ngaunhien|chon)\s*\(([\s\S]*)\)$/);
  if (!m) return [evaluate(expr, env, khongNgauNhien)];
  const a = tachDoiSo(m[2]).map(x => evaluate(x, env, khongNgauNhien));
  if (m[1] === 'chon') { if (!a.length) throw new Error('chon() cần ít nhất 1 giá trị'); return a; }
  const [lo, hi] = a.map(num);
  if (!Number.isInteger(lo) || !Number.isInteger(hi) || lo > hi) throw new Error('ngaunhien(a, b) cần a ≤ b nguyên');
  return Array.from({ length: hi - lo + 1 }, (_, i) => lo + i);
}
// Giới hạn số bộ tham số khi dựng hình: máy chủ liệt kê lại mỗi lần dựng kho bài, nên giữ nhỏ (5000 bộ ≈ 40 ms).
export function allEnvs(spec, cap = 5000) {
  let envs = [{}];
  for (const v of spec.vars) {
    const next = [];
    for (const env of envs) for (const x of cacGiaTri(v.expr, env)) {
      next.push({ ...env, [v.name]: x });
      if (next.length > cap) throw new Error(`quá nhiều bộ tham số (trên ${cap}) để dựng sẵn hình: dùng chon(...) với ít giá trị cho các tham số có trong hình`);
    }
    envs = next;
  }
  return envs.filter(env => spec.conds.every(c => evaluate(c, env, khongNgauNhien)));
}
// Mọi bản của một hình TikZ có {{...}} (đã bỏ trùng). lines: các dòng %@ của câu.
export function tikzVariants(tikz, lines) {
  return [...new Set(allEnvs(parseSpec(lines)).map(env => fill(tikz, env, 'tikz')))];
}

// Sinh một bản cụ thể của câu hỏi (câu không có tham số giữ nguyên)
export function instantiate(q, rng = Math.random) {
  if (!q.params) return q;
  const env = sampleEnv(parseSpec(q.params), rng);
  const { params, ...rest } = fillQ(q, env);
  return rest;
}

// Số ngẫu nhiên theo mầm (mulberry32): máy chủ và máy học sinh dựng ra đúng cùng một đề từ cùng một mầm (Thi đấu, 04/12/2026)
export const seeded = s => { let a = s >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
