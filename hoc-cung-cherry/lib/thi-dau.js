// Thi đấu chấm trên máy chủ (thầy chọn "Mức 1", 04/12/2026). Dùng ở app/api/tran/start và app/api/tran/submit.
// - Bắt đầu: máy học sinh gửi danh sách câu đã rút (bài + mã câu); máy chủ kiểm tra (đúng khối, đủ số câu, đủ độ khó),
//   sinh mầm số cho từng câu, ghi giờ bắt đầu. Máy học sinh dựng đề từ mầm đó (lib/params.js seeded).
// - Nộp bài: máy học sinh chỉ gửi đáp án; máy chủ dựng lại đúng đề từ mầm, tự chấm, tự tính điểm thi đấu/bậc rồi ghi hồ sơ.
// Học sinh không sửa được điểm, bậc, số trận qua /api/me/save (lib/validate.js giữ các trường này theo máy chủ).
import { randomUUID, getRandomValues } from 'node:crypto';
import { parseBank } from './latex.js';
import { instantiate, seeded } from './params.js';
import { vnDay } from './srs.js';
import { sanitize } from './validate.js';
import { cotXepHang } from './xep-hang.js';
import {
  RANK_BY_TIER, RANK_PICK, RANK_PTS, RANK_TYPES, PROMO_N, PROMO_PER_DAY, TOP, tierOfP, barFull, seasonName,
  promoMix, qGiay, chamCau, tinhTran, tinhPromo
} from './rank.js';

export const TRE = 120;   // giây: nộp trễ hơn hết giờ chừng này (mạng chậm) vẫn nhận; trễ hơn nữa thì bỏ đáp án
export const SO_LAN_DOI = 8; // máy học sinh được đổi số tối đa 8 lần để khỏi gặp lại đề cũ (client rankInst)
const loi = m => Object.assign(new Error(m), { tran: true });

// Đề đã phân tích, nhớ theo bài + lần sửa (máy chủ Cloudflare giữ trong bộ nhớ giữa các lượt gọi)
const BO = new Map();
async function taiBai(db, slugs, khoi) {
  const { data, error } = await db.from('ltt_topics').select('slug,grade,status,source,updated_at').in('slug', slugs);
  if (error) throw error;
  const out = new Map();
  for (const t of data || []) {
    if (t.status !== 'published' || String(t.grade) !== String(khoi)) continue;
    const k = t.slug + '|' + (t.updated_at || '') + '|' + (t.source || '').length;
    let cau = BO.get(k);
    if (!cau) {
      if (BO.size > 400) BO.clear();
      cau = new Map();
      const P = parseBank(t.source || '');
      if (!P.errors.length) P.levels.forEach((l, i) => {
        const L = Math.min(3, Math.max(0, (Number(l.n) || i + 1) - 1));
        l.qs.forEach(q => { if (RANK_TYPES[q.type] && q.key) cau.set(q.key, { q, level: L }); });
      });
      BO.set(k, cau);
    }
    out.set(t.slug, cau);
  }
  return out;
}
// Câu thật của trận: dựng lại từ mầm + số lần đổi số k
const dung = (x, k) => ({ ...instantiate(x.q, seeded((x.seed + k) >>> 0)), level: x.level, type: x.q.type });

async function hoSo(db, acc) {
  const { data } = await db.from('ltt_players').select('data').eq('account_id', acc.id).maybeSingle();
  return data?.data || {};
}

// Trận còn dở (thoát app, mất mạng quá lâu): chấm như không trả lời; bài kiểm tra thăng hạng tính là chưa đạt
export async function dongTranCu(db, acc, now = Date.now()) {
  const { data } = await db.from('ltt_tran').select('id').eq('account_id', acc.id).eq('done', 0);
  for (const r of data || []) await nopBai(db, acc, { id: r.id, ans: [], quit: true, bo: true }, now).catch(() => {});
}

export async function batDau(db, acc, body, now = Date.now()) {
  const kind = body && body.kind === 'promo' ? 'promo' : 'rank';
  const ds = Array.isArray(body && body.qs) ? body.qs : [];
  if (acc.role === 'student') await dongTranCu(db, acc, now);
  const P = acc.role === 'student' ? sanitize(await hoSo(db, acc), {}, acc, now) : (body.P || {});
  const tier = tierOfP(P);
  let want, to = null;
  if (kind === 'promo') {
    to = tier + 1;
    if (to > TOP || !barFull(tier, P.lp)) throw loi('Chưa đủ điều kiện làm bài kiểm tra thăng hạng.');
    const pr = P.pr || {};
    if (acc.role === 'student' && pr.d === vnDay(now) && (pr.n || 0) >= PROMO_PER_DAY) throw loi('Hôm nay em đã thi thăng hạng đủ số lần rồi.');
    want = promoMix(to);
  } else want = RANK_BY_TIER[tier] || RANK_PICK;
  const n = kind === 'promo' ? PROMO_N : want.reduce((a, b) => a + b, 0);
  if (ds.length !== n) throw loi('Số câu của trận không đúng.');
  const keys = new Set();
  for (const x of ds) {
    if (!x || typeof x.tid !== 'string' || typeof x.key !== 'string' || keys.has(x.key)) throw loi('Danh sách câu không hợp lệ.');
    keys.add(x.key);
  }
  const khoi = acc.role === 'student' ? acc.khoi : String(body.khoi || ''); // giáo viên chơi thử: khối đang xem
  const bai = await taiBai(db, [...new Set(ds.map(x => x.tid))], khoi);
  const qs = ds.map(x => {
    const c = bai.get(x.tid)?.get(x.key);
    if (!c) throw loi('Có câu không thuộc kho Thi đấu của khối em. Em tải lại app rồi thử lại nhé.');
    return { tid: x.tid, key: x.key, seed: getRandomValues(new Uint32Array(1))[0], level: c.level, type: c.q.type };
  });
  // Đề không được dễ hơn cơ cấu của bậc quá nhiều (máy được mượn câu mức liền kề khi kho mỏng)
  const pts = a => a.reduce((s, q) => s + RANK_PTS[q.level], 0), muon = want.reduce((s, k, i) => s + k * RANK_PTS[i], 0);
  if (pts(qs) < 0.8 * muon) throw loi('Đề quá dễ so với bậc của em.');
  const tot = qs.reduce((s, q) => s + qGiay(q), 0);
  const id = randomUUID();
  // Giáo viên chơi thử: ghi trận (để máy chủ nào nhận lượt nộp cũng tìm thấy) kèm khối + hồ sơ tạm; không ghi hồ sơ thật
  const gv = acc.role === 'student' ? null : { gv: { khoi, P: { tier, lp: P.lp || 0, shield: P.shield || 0 } } };
  const { error } = await db.from('ltt_tran').insert({ id, account_id: acc.id, kind, tier, promo_to: to, qs, tot, started_at: new Date(now).toISOString(), done: 0, result: gv });
  if (error) throw error;
  return { id, seeds: qs.map(q => q.seed), tot };
}

export async function nopBai(db, acc, body, now = Date.now()) {
  const id = String(body && body.id || '');
  const hs = acc.role === 'student';
  const { data: T } = await db.from('ltt_tran').select('*').eq('id', id).eq('account_id', acc.id).maybeSingle();
  if (!T) throw loi('Không tìm thấy trận này.');
  const gv = !hs && T.result && T.result.gv || {};
  if (T.done) return T.result; // gửi lại (mạng chập chờn): trả kết quả đã chấm
  const ans = Array.isArray(body.ans) ? body.ans : [];
  const giay = (now - Date.parse(T.started_at)) / 1000, tre = giay > T.tot + TRE || body.bo;
  const qs = T.qs.map((x, i) => { const a = ans[i] || {}, k = Number.isInteger(a.k) && a.k >= 0 && a.k < SO_LAN_DOI ? a.k : 0; return { x, k, a: tre ? null : a.a }; });
  const bai = await taiBai(db, [...new Set(T.qs.map(x => x.tid))], hs ? acc.khoi : gv.khoi);
  const de = qs.map(({ x, k }) => { const c = bai.get(x.tid)?.get(x.key); return c ? dung({ ...c, seed: x.seed }, k) : { level: x.level, type: x.type, bo: true }; });
  // Câu thầy vừa xoá/sửa mất trong lúc trận đang diễn ra: không tính (không cộng, không trừ)
  const giu = de.map((q, i) => !q.bo ? i : -1).filter(i => i >= 0);
  const kq = qs.map(({ a }, i) => de[i].bo ? null : chamCau(de[i], a));
  const P0 = hs ? sanitize(await hoSo(db, acc), {}, acc, now) : (gv.P || {});
  const dsQ = giu.map(i => de[i]), dsKq = giu.map(i => kq[i]);
  const at = new Date(now).toISOString();
  let r, doi;
  if (T.kind === 'promo') {
    r = tinhPromo({ qs: dsQ, kq: dsKq, P: { ...P0, tier: T.tier }, to: T.promo_to, quit: !!body.quit });
    const today = vnDay(now), ses = seasonName(vnDay(now)), gct = { ...(P0.gct || {}) };
    r.moiBac = r.pass && T.promo_to > (gct[ses] || 0);
    if (r.moiBac) gct[ses] = T.promo_to;
    doi = { tier: r.tier, lp: r.lp, shield: r.shield, tdh: r.tdh, matches: (P0.matches || 0) + 1, gct,
      pr: { d: today, n: (P0.pr && P0.pr.d === today ? P0.pr.n || 0 : 0) + 1 },
      prh: [...(P0.prh || []), { at, from: r.from, to: r.to, pc: r.pc, ok: r.pass, c: r.nOk, n: r.n, ok3: r.ok3, n3: r.n3 }].slice(-20),
      ...(r.pass ? { prw: [] } : {}) };
  } else {
    const leftFrac = tre || body.timeUp ? 0 : Math.max(0, 1 - giay / T.tot);
    r = tinhTran({ qs: dsQ, kq: dsKq, leftFrac, P: { ...P0, tier: T.tier } });
    doi = { tier: r.tier, lp: r.lp, shield: r.shield, tdh: r.tdh, matches: (P0.matches || 0) + 1,
      hist: [...(P0.hist || []), { at, s: r.score, c: r.nOk, n: r.n, d: r.d }].slice(-20) };
  }
  const result = { ...r, kind: T.kind, ok: kq, tre: !!tre, ...doi };
  if (hs) {
    const data = { ...P0, ...doi };
    const { error } = await db.from('ltt_players').upsert({ account_id: acc.id, data, saved_at: at, ...cotXepHang(data) });
    if (error) throw error;
  }
  await db.from('ltt_tran').update({ done: 1, result }).eq('id', T.id);
  return result;
}
