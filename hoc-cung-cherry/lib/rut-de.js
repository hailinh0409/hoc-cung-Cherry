// Máy chủ rút bộ câu cho trận Đấu 1–1 (thầy chốt 04/12/2026: máy học sinh không được tự chọn câu).
// Cùng cách rút với trận Thi đấu riêng trên máy (client/app.js rankPools / rankPick / rankMix):
// - kho: chủ đề đã giao của khối, bỏ đề Ôn tập, bỏ chủ đề lỗi; khối có mốc chương Thi đấu thì chỉ lấy chương ≤ mốc;
// - có mốc: nửa trận lấy chương đang học (chương = mốc), nửa còn lại các chương trước, thiếu thì bù toàn kho;
// - câu chưa gặp: câu Kho Thi đấu riêng trước câu bài học, câu có tham số trước câu cố định (uuTien, thầy chốt 08/12/2026);
//   câu cố định em đã làm ở luyện tập tính là đã gặp (rutDon, tham số luyen);
// - Đấu 1–1, phòng lớp: ưu tiên câu cả nhóm chưa gặp (data.rseen), rồi câu có tham số (đổi số), cuối cùng mới tới câu cố định đã gặp;
// - trận đơn, bài kiểm tra thăng hạng (rutDon, thầy chốt 05/12/2026): câu đang sai ("Làm lại", tối đa LAI_MOI_TRAN) → chưa gặp
//   → có tham số đã đúng nghỉ đủ LUOT_NGHI lượt → (thiếu) có tham số chưa nghỉ đủ → cố định đã đúng (chỉ XP), xem hangDon (lib/rank.js);
// - thiếu câu ở một mức thì mượn mức liền kề, không mượn câu khó hơn mức cao nhất của cơ cấu (trừ khi kho quá mỏng).
import { parseBank } from './latex.js';
import { RANK_TYPES, LAI_MOI_TRAN, docGap, hangDon } from './rank.js';
import { CURR, ALIAS } from './chuong-trinh.js';
import { thamSoYeu } from './tham-so-yeu.js';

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

// Mục lục câu của một chủ đề: [[mã câu, mức 0..3, dạng, tham số], …] — chỉ những gì cần để rút đề.
// Tham số (từ 11/12/2026): 0 cố định, 2 có tham số nhưng "yếu" (đáp án không đổi theo số hoặc ít bộ số, lib/tham-so-yeu.js:
// rút đề như câu cố định), 3 có tham số thật. Mục lục cũ ghi 1 cho mọi câu có tham số: gặp số 1 thì đọc lại bài (khoKhoi).
// Ghi ở bảng ltt_kho (migrations/0008) để máy chủ mới khởi động không phải tải toàn văn bài; nhớ trong BO theo lần sửa.
export function mucLuc(source) {
  const P = parseBank(source || ''), out = [];
  if (!P.errors.length) P.levels.forEach((l, i) => {
    const li = Math.min(3, Math.max(0, (Number(l.n) || i + 1) - 1));
    l.qs.forEach(q => { if (RANK_TYPES[q.type] && q.key) out.push([q.key, li, q.type, q.params ? (thamSoYeu(q) ? 2 : 3) : 0]); });
  });
  return out;
}
const BO = new Map(); // bộ câu đã đọc của từng chủ đề (theo lần sửa: updated_at luôn đổi khi bài đổi)
const khoa = t => t.slug + '|' + (t.updated_at || '');
// Câu có tham số yếu (pr 2) nạp như câu cố định: đã gặp / đã luyện thì chỉ tính XP, sai thì thay câu khác cùng bài
const nap = (t, ml) => { const cau = (Array.isArray(ml) ? ml : []).map(([key, li, type, pr]) => ({ q: { key, type, params: pr === 3 ? 1 : null }, tid: t.slug, li })); BO.set(khoa(t), cau); };
const mlCu = r => !Array.isArray(r.cau) || r.cau.some(c => Array.isArray(c) && c[3] === 1); // mục lục trước 11/12/2026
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
    for (const t of thieu) { const r = co.get(t.slug); if (r && r.updated_at === (t.updated_at || null) && !mlCu(r)) nap(t, r.cau); else cu.push(t); }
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
    if (t.phan === 'anh') continue; // Unit Tiếng Anh (12/12/2026, client/anh.js) không vào Thi đấu Toán
    if (t.phan === 'on-tap' || t.phan === 'chuyen-de') continue; // chuyen-de: Chuyên đề khu Chuyên Toán (12/12/2026), không vào Thi đấu
    const c = chuongCua(k, t);
    if (m && c != null && c > m) continue;
    const kho = t.phan === 'thi-dau';
    for (const x of cauCua(t)) { x.kho = kho; all[x.li].push(x); (m && c === m ? rec : old)[x.li].push(x); }
  }
  return { m, all, rec, old };
}

// Trong nhóm câu chưa gặp (thầy chốt 08/12/2026): câu Kho Thi đấu riêng (phan='thi-dau', em chưa thấy ở đâu) trước câu lấy từ
// bài học; trong mỗi bên, câu có tham số (đổi số, khó học thuộc) trước câu cố định. Câu có tham số em đã làm ở luyện tập vẫn là câu
// mới nhưng xếp sau câu có tham số chưa làm. Trả về số nhỏ trong [0, 0.4), cộng vào hạng 0.
export const uuTien = (x, luyen) => (x.kho ? 0 : 0.2) + (x.q.params ? (luyen && luyen[x.q.key] ? 0.05 : 0) : 0.1);
const coLuyen = l => (l && typeof l === 'object' && !Array.isArray(l) ? l : null);
const tron = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const dem = (ps, i) => ps.filter(x => x.li === i).length;

// hang(x): nhỏ ra trước. Nhóm: 0 chưa ai gặp; câu đã gặp: có tham số (đổi số được) xếp trước câu cố định; gặp càng lâu càng trước.
// Trận đơn (có lai), mức từ 2 trở lên: hết câu dùng ngay thì lấy lại câu có tham số cùng mức đã gặp (đổi số, lâu chưa gặp ra trước)
// rồi mới mượn mức khác, để đề bậc cao không bị kéo xuống câu dễ (thầy chốt 22/12/2026).
// du (nếu có): đếm số câu đã lấy cho từng mức của want, kể cả câu mượn mức khác.
// moi: hạng dưới bao nhiêu thì là câu dùng ngay (lượt đầu, chỉ mượn mức liền kề); lượt sau (thiếu câu) lấy mọi câu.
// lai (trận đơn): câu hạng âm là câu "Làm lại", lấy tối đa lai.n câu; câu thay cho cùng một câu cố định chỉ lấy 1;
// quá số đó thì câu thay (chưa gặp) coi như câu chưa gặp thường, câu đang sai có tham số để trận sau.
function chon(pools, want, used, hang, lai = null, nguong = 2e6, du = null) {
  const picks = [];
  const take = (li, n, ok, dauLuot) => {
    const c = tron(pools[li].filter(x => !used.has(x.q.key) && ok(x))).sort((a, b) => hang(a) - hang(b));
    for (const x of c) {
      if (n <= 0) break;
      if (lai && dauLuot && hang(x) < 0) {
        const o = lai.of.get(x.q.key), con = lai.n > 0 && !(o && lai.goc.has(o));
        if (con) { lai.n--; lai.keys.add(x.q.key); if (o) lai.goc.add(o); }
        else if (!o) continue;
      }
      used.add(x.q.key); picks.push(x); n--;
    }
    return n;
  };
  const moi = x => hang(x) < nguong, doiSo = x => hang(x) < 2e6, bat = () => true, gan = [0, -1, 1, -2, 2, -3, 3], top = want.reduce((m, n, i) => (n ? i : m), 0);
  want.forEach((n, i) => {
    let left = n;
    for (const [ok, ds, dau] of [...(lai && i ? [[moi, [0], true], [doiSo, [0], false]] : []), [moi, [0, -1, 1], true], [bat, gan, false]]) for (const d of ds) { if (left <= 0) break; const j = i + d; if (j >= 0 && j <= top) left = take(j, left, ok, dau); }
    if (du) du[i] = n - left;
  });
  return picks;
}

// seen: các bảng rseen của các em cùng làm đề ({mã câu: "số trận|mã đề"}). Trả về [{tid, key}].
// dem: phòng lớp (lib/phong-lop.js, tới 40 em): câu đã gặp xếp theo số em đã gặp (ít em gặp lên trước) thay vì theo trận gần nhất
export const rutDe = (R, want, seen = [], dem = false) => rut(R, want, seen, dem ? hangDem(seen) : hangCua(seen)).map(x => ({ tid: x.tid, key: x.q.key }));
const hangDem = seen => x => {
  let n = 0;
  for (const s of seen) if (s && s[x.q.key] != null) n++;
  return n ? (x.q.params ? 1e6 : 2e6) + n : uuTien(x);
};
const hangCua = seen => x => {
  let h = 0;
  for (const s of seen) { const v = s && s[x.q.key]; if (v != null) h = Math.max(h, (x.q.params ? 1e6 : 2e6) + (+String(v).split('|')[0] || 0)); }
  return h || uuTien(x);
};
// Bài kiểm tra thăng hạng (như promoPicks trên máy): ít nhất một nửa không phải trắc nghiệm chọn đáp án
export function rutPromo(R, want, seen = []) {
  return doiPromo(R, rut(R, want, seen, hangCua(seen)), hangCua(seen)).map(x => ({ tid: x.tid, key: x.q.key }));
}
function doiPromo(R, picks, hang) {
  const used = new Set(picks.map(x => x.q.key)), khac = x => x.q.type !== 'ex', can = Math.ceil(picks.length / 2);
  for (let i = 0; i < picks.length && picks.filter(khac).length < can; i++) {
    if (khac(picks[i])) continue;
    const c = tron((R.all[picks[i].li] || []).filter(x => khac(x) && !used.has(x.q.key))).sort((a, b) => hang(a) - hang(b))[0];
    if (c) { used.add(c.q.key); picks[i] = c; }
  }
  return picks;
}
// Trận đơn / bài kiểm tra thăng hạng của một em (thầy chốt 05/12/2026). rs: data.rseen của em; L: lượt hiện tại (tlOf).
// Câu cố định đang sai: câu chưa gặp cùng bài, cùng mức được ưu tiên như câu "Làm lại" (of: mã câu gốc, để ghi là đã thay).
// luyen: P.rev của em (câu đã làm ở phần luyện tập: Hành trình, Ôn tập, Bài tập cuối chương). Câu cố định đã luyện coi như
// đã gặp (chỉ dùng khi cạn kho, chỉ XP) và không được làm câu thay; câu có tham số đã luyện vẫn là câu mới (thầy chốt 08/12/2026).
// Trả về [{tid, key, lai?, of?}].
export function rutDon(R, want, rs, L, promo = false, luyen = null) {
  rs = rs && typeof rs === 'object' && !Array.isArray(rs) ? rs : {};
  luyen = coLuyen(luyen);
  const daLuyen = x => !!(luyen && !x.q.params && luyen[x.q.key]);
  const thay = new Map(), of = new Map();
  for (const ps of R.all) for (const x of ps) {
    const v = rs[x.q.key];
    if (v != null && !x.q.params && !docGap(v).ok && !thay.has(x.tid + '|' + x.li)) thay.set(x.tid + '|' + x.li, x.q.key);
  }
  const hang = x => {
    const v = rs[x.q.key];
    if (v == null) {
      if (daLuyen(x)) return hangDon(false, null, L, true);
      const o = thay.get(x.tid + '|' + x.li); if (o) { of.set(x.q.key, o); return -0.5; } return uuTien(x, luyen);
    }
    return hangDon(x.q.params, v, L);
  };
  const lai = { n: LAI_MOI_TRAN, of, goc: new Set(), keys: new Set() };
  let picks = rut(R, want, [], hang, lai, 1e6);
  if (promo) picks = doiPromo(R, picks, hang);
  return picks.map(x => ({ tid: x.tid, key: x.q.key, ...(lai.keys.has(x.q.key) ? { lai: 1, ...(of.has(x.q.key) ? { of: of.get(x.q.key) } : {}) } : {}) }));
}
function rut(R, want, seen, hang, lai = null, nguong = 2e6) {
  const used = new Set(), tot = want.reduce((a, b) => a + b, 0);
  let got;
  if (!R.m) got = chon(R.all, want, used, hang, lai, nguong);
  else {
    const wr = want.map(n => Math.floor(n / 2));
    let more = Math.round(tot / 2) - wr.reduce((a, b) => a + b, 0);
    want.forEach((n, i) => { if (more > 0 && n % 2) { wr[i]++; more--; } });
    // phần chương cũ lấy đúng số câu còn thiếu của từng mức (câu mượn mức khác vẫn tính cho mức nó thay)
    const du = [0, 0, 0, 0], pr = chon(R.rec, wr, used, hang, lai, nguong, du), po = chon(R.old, want.map((n, i) => n - du[i]), used, hang, lai, nguong);
    got = [...pr, ...po];
  }
  const bu = w => { const need = tot - got.length; if (need > 0) got.push(...chon(R.all, w, used, hang, lai, nguong).slice(0, need)); };
  bu(want.map((n, i) => Math.max(0, n - dem(got, i))));
  bu([0, 0, 0, tot - got.length]);
  return got.sort((a, b) => a.li - b.li);
}
