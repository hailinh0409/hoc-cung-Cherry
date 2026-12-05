// Máy chủ rút bộ câu cho trận Đấu 1–1 (thầy chốt 04/12/2026: máy học sinh không được tự chọn câu).
// Cùng cách rút với trận Thi đấu riêng trên máy (client/app.js rankPools / rankPick / rankMix):
// - kho: chủ đề đã giao của khối, bỏ đề Ôn tập, bỏ chủ đề lỗi; khối có mốc chương Thi đấu thì chỉ lấy chương ≤ mốc;
// - có mốc: nửa trận lấy chương đang học (chương = mốc), nửa còn lại các chương trước, thiếu thì bù toàn kho;
// - ưu tiên câu cả hai em chưa gặp (data.rseen), rồi câu có tham số (đổi số), cuối cùng mới tới câu cố định đã gặp;
// - thiếu câu ở một mức thì mượn mức liền kề, không mượn câu khó hơn mức cao nhất của cơ cấu (trừ khi kho quá mỏng).
import { parseBank } from './latex.js';
import { RANK_TYPES } from './rank.js';
import { CURR, ALIAS } from './chuong-trinh.js';

// Chương của một chủ đề (như chapOf trên máy): Kho Thi đấu / bài tự luận ghi thẳng mã chương; bài học ghi mã bài trên bản đồ
export function chuongCua(khoi, t) {
  if (t.phan === 'thi-dau' || t.phan === 'bai-mau') { const m = /^k\d+-c(\d+)$/.exec(t.chuong || ''); return m ? +m[1] : null; }
  const id = t.chuong || ALIAS[t.slug];
  if (!id) return null;
  let m = /^k\d+-c(\d+)-(?:lt\d+|cc)$/.exec(id);
  if (m) return +m[1];
  m = /^k\d+-b(\d+)$/.exec(id);
  if (!m) return null;
  let num = 0, cn = 0;
  for (const c of CURR[khoi] || []) {
    if (c === 'HK1') continue;
    cn++;
    for (const b of c[2]) if (b !== 'LT' && b !== 'CC' && ++num === +m[1]) return cn;
  }
  return null;
}

// Mục lục câu của một chủ đề: [[mã câu, mức 0..3, dạng, có tham số 0/1], …] — chỉ những gì cần để rút đề.
// Ghi ở bảng ltt_kho (migrations/0008) để máy chủ mới khởi động không phải tải toàn văn bài; nhớ trong BO theo lần sửa.
export function mucLuc(source) {
  const P = parseBank(source || ''), out = [];
  if (!P.errors.length) P.levels.forEach((l, i) => {
    const li = Math.min(3, Math.max(0, (Number(l.n) || i + 1) - 1));
    l.qs.forEach(q => { if (RANK_TYPES[q.type] && q.key) out.push([q.key, li, q.type, q.params ? 1 : 0]); });
  });
  return out;
}
const BO = new Map(); // bộ câu đã đọc của từng chủ đề (theo lần sửa: updated_at luôn đổi khi bài đổi)
const khoa = t => t.slug + '|' + (t.updated_at || '');
const nap = (t, ml) => { const cau = (Array.isArray(ml) ? ml : []).map(([key, li, type, pr]) => ({ q: { key, type, params: pr ? 1 : null }, tid: t.slug, li })); BO.set(khoa(t), cau); };
const cauCua = t => BO.get(khoa(t)) || [];
export const quenKho = () => BO.clear(); // cho test: giả máy chủ mới khởi động

export async function khoKhoi(db, khoi) {
  const k = String(khoi || '');
  const [{ data, error }, { data: st }] = await Promise.all([
    db.from('ltt_topics').select('slug,grade,status,updated_at,phan,chuong').eq('grade', k).eq('status', 'published'),
    db.from('ltt_settings').select('value').eq('key', 'moc_thi_dau').maybeSingle(),
  ]);
  if (error) throw error;
  // máy chủ chưa nhớ bộ câu của đúng lần sửa: đọc mục lục ltt_kho; mục lục chưa có / cũ thì mới tải toàn văn bài rồi ghi mục lục
  let thieu = (data || []).filter(t => !BO.has(khoa(t)));
  if (thieu.length) {
    if (BO.size + thieu.length > 400) { BO.clear(); thieu = data || []; } // dọn bộ nhớ thì đọc lại cả khối
    const { data: ml } = await db.from('ltt_kho').select('slug,updated_at,cau').in('slug', thieu.map(t => t.slug));
    const co = new Map((ml || []).map(r => [r.slug, r]));
    const cu = [];
    for (const t of thieu) { const r = co.get(t.slug); if (r && r.updated_at === (t.updated_at || null)) nap(t, r.cau); else cu.push(t); }
    if (cu.length) {
      const { data: s, error: e2 } = await db.from('ltt_topics').select('slug,source').in('slug', cu.map(t => t.slug));
      if (e2) throw e2;
      const nguon = new Map((s || []).map(r => [r.slug, r.source || '']));
      const ghi = cu.filter(t => nguon.has(t.slug)).map(t => ({ slug: t.slug, updated_at: t.updated_at || null, cau: mucLuc(nguon.get(t.slug)) }));
      for (const r of ghi) nap(r, r.cau);
      if (ghi.length) { const { error: e3 } = await db.from('ltt_kho').upsert(ghi); if (e3) console.error('ltt_kho', e3); }
    }
  }
  const m = Number(st?.value?.[k]) || 0, P4 = () => [[], [], [], []], all = P4(), rec = P4(), old = P4();
  for (const t of data || []) {
    if (t.phan === 'on-tap') continue;
    const c = chuongCua(k, t);
    if (m && c != null && c > m) continue;
    for (const x of cauCua(t)) { all[x.li].push(x); (m && c === m ? rec : old)[x.li].push(x); }
  }
  return { m, all, rec, old };
}

const tron = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const dem = (ps, i) => ps.filter(x => x.li === i).length;

// hang(x): 0 chưa ai gặp; câu đã gặp: có tham số (đổi số được) xếp trước câu cố định; gặp càng lâu càng trước
function chon(pools, want, used, hang) {
  const picks = [];
  const take = (li, n, ok) => {
    const c = tron(pools[li].filter(x => !used.has(x.q.key) && ok(x))).sort((a, b) => hang(a) - hang(b));
    for (const x of c) { if (n <= 0) break; used.add(x.q.key); picks.push(x); n--; }
    return n;
  };
  const moi = x => hang(x) < 2e6, bat = () => true, gan = [0, -1, 1, -2, 2, -3, 3], top = want.reduce((m, n, i) => (n ? i : m), 0);
  want.forEach((n, i) => {
    let left = n;
    for (const [ok, ds] of [[moi, [0, -1, 1]], [bat, gan]]) for (const d of ds) { if (left <= 0) break; const j = i + d; if (j >= 0 && j <= top) left = take(j, left, ok); }
  });
  return picks;
}

// seen: các bảng rseen của các em cùng làm đề ({mã câu: "số trận|mã đề"}). Trả về [{tid, key}].
// dem: phòng lớp (lib/phong-lop.js, tới 40 em): câu đã gặp xếp theo số em đã gặp (ít em gặp lên trước) thay vì theo trận gần nhất
export const rutDe = (R, want, seen = [], dem = false) => rut(R, want, seen, dem ? hangDem(seen) : hangCua(seen)).map(x => ({ tid: x.tid, key: x.q.key }));
const hangDem = seen => x => {
  let n = 0;
  for (const s of seen) if (s && s[x.q.key] != null) n++;
  return n ? (x.q.params ? 1e6 : 2e6) + n : 0;
};
const hangCua = seen => x => {
  let h = 0;
  for (const s of seen) { const v = s && s[x.q.key]; if (v != null) h = Math.max(h, (x.q.params ? 1e6 : 2e6) + (+String(v).split('|')[0] || 0)); }
  return h;
};
// Bài kiểm tra thăng hạng (như promoPicks trên máy): ít nhất một nửa không phải trắc nghiệm chọn đáp án
export function rutPromo(R, want, seen = []) {
  const picks = rut(R, want, seen, hangCua(seen)), used = new Set(picks.map(x => x.q.key)), khac = x => x.q.type !== 'ex', can = Math.ceil(picks.length / 2), hang = hangCua(seen);
  for (let i = 0; i < picks.length && picks.filter(khac).length < can; i++) {
    if (khac(picks[i])) continue;
    const c = tron((R.all[picks[i].li] || []).filter(x => khac(x) && !used.has(x.q.key))).sort((a, b) => hang(a) - hang(b))[0];
    if (c) { used.add(c.q.key); picks[i] = c; }
  }
  return picks.map(x => ({ tid: x.tid, key: x.q.key }));
}
function rut(R, want, seen, hang) {
  const used = new Set(), tot = want.reduce((a, b) => a + b, 0);
  let got;
  if (!R.m) got = chon(R.all, want, used, hang);
  else {
    const wr = want.map(n => Math.floor(n / 2));
    let more = Math.round(tot / 2) - wr.reduce((a, b) => a + b, 0);
    want.forEach((n, i) => { if (more > 0 && n % 2) { wr[i]++; more--; } });
    const pr = chon(R.rec, wr, used, hang), po = chon(R.old, want.map((n, i) => Math.max(0, n - dem(pr, i))), used, hang).slice(0, tot - pr.length);
    got = [...pr, ...po];
  }
  const bu = w => { const need = tot - got.length; if (need > 0) got.push(...chon(R.all, w, used, hang).slice(0, need)); };
  bu(want.map((n, i) => Math.max(0, n - dem(got, i))));
  bu([0, 0, 0, tot - got.length]);
  return got.sort((a, b) => a.li - b.li);
}
