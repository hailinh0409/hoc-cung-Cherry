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
import { phongVaoTran, phongGiuCho, phongTraCho, phongNop } from './phong.js';
import { lopVaoTran, lopGiuCho, lopTraCho, lopNop } from './phong-lop.js';
import { khoKhoi, rutDon } from './rut-de.js';
import { thamSoYeu } from './tham-so-yeu.js';
import { ghiHoSo } from './ho-so.js';
import { baiConThieu, KHOA_TXT } from './khoa-thi-dau.js';
import {
  RANK_BY_TIER, RANK_PICK, RANK_PTS, RANK_TYPES, PROMO_N, promoNghi, PROMO_MOI, TOP, tierOfP, barFull, seasonName,
  promoMix, qGiay, chamCau, tinhTran, tinhPromo, tlOf, deTranh, docGap, viGap, SAI_GIU
} from './rank.js';

export const TRE = 120;   // giây: nộp trễ hơn hết giờ chừng này (mạng chậm) vẫn nhận; trễ hơn nữa thì bỏ đáp án
export const SO_LAN_DOI = 8; // máy học sinh được đổi số tối đa 8 lần để khỏi gặp lại đề cũ (client rankInst)
const loi = m => Object.assign(new Error(m), { tran: true });

// Đề đã phân tích, nhớ theo bài + lần sửa (máy chủ Cloudflare giữ trong bộ nhớ giữa các lượt gọi)
const BO = new Map();
async function taiBai(db, slugs, khoi) {
  // Chỉ hỏi "bài sửa lúc nào"; toàn văn (vài chục KB mỗi bài) chỉ tải khi máy chủ chưa có bản đọc sẵn của đúng lần sửa đó.
  // updated_at luôn đổi khi bài đổi (trigger ltt_topics_touch).
  const { data, error } = await db.from('ltt_topics').select('slug,grade,status,updated_at').in('slug', slugs);
  if (error) throw error;
  const ds = (data || []).filter(t => t.status === 'published' && String(t.grade) === String(khoi));
  const khoa = t => t.slug + '|' + (t.updated_at || '');
  const san = new Map(ds.map(t => [t.slug, BO.get(khoa(t))])); // giữ bản đọc sẵn trước khi bộ nhớ có thể bị dọn bên dưới
  const thieu = ds.filter(t => !san.get(t.slug)).map(t => t.slug);
  const nguon = new Map();
  if (thieu.length) {
    const { data: s, error: e2 } = await db.from('ltt_topics').select('slug,source').in('slug', thieu);
    if (e2) throw e2;
    for (const r of s || []) nguon.set(r.slug, r.source || '');
  }
  const out = new Map();
  for (const t of ds) {
    const k = khoa(t);
    let cau = san.get(t.slug);
    if (!cau) {
      t.source = nguon.get(t.slug) || '';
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
// Câu đã gặp (data.rseen, chỉ máy chủ ghi từ 04/12/2026): {mã câu: "lượt|mã đề|1 đúng / 0 sai|mã đề đã sai,…"} (lib/rank.js docGap);
// mã đề như hashS trên máy (client/app.js) để lần sau câu có tham số được đổi số, tránh các đề đã sai. Giữ 1500 câu gần nhất.
// ds: [{key, stem, ok, of}]; ok: em làm đúng (bỏ trống, hết giờ tính sai); of: câu này thay cho câu cố định đang sai of → of coi như xong.
const hashS = s => { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); };
export function ghiDaGap(cu, m, ds) {
  const r = { ...(cu && typeof cu === 'object' && !Array.isArray(cu) ? cu : {}) };
  for (const x of ds) {
    if (!x.key) continue;
    const h = hashS(String(x.stem || '')), sai = r[x.key] != null ? docGap(r[x.key]).sai : [];
    if (!x.ok && x.stem && !sai.includes(h)) sai.push(h);
    r[x.key] = viGap({ m, h, ok: !!x.ok, sai: sai.slice(-SAI_GIU) });
    if (x.of && r[x.of] != null) r[x.of] = viGap({ ...docGap(r[x.of]), ok: true });
  }
  const ks = Object.keys(r);
  if (ks.length > 1500) ks.sort((a, b) => (+String(r[a]).split('|')[0]) - (+String(r[b]).split('|')[0])).slice(0, ks.length - 1500).forEach(k => delete r[k]);
  return r;
}
// Câu thật của trận: dựng lại từ mầm + số lần đổi số k
const dung = (x, k) => ({ ...instantiate(x.q, seeded((x.seed + k) >>> 0)), level: x.level, type: x.q.type });

async function hoSo(db, acc) {
  const { data } = await db.from('ltt_players').select('data').eq('account_id', acc.id).maybeSingle();
  return data?.data || {};
}

// Trận còn dở (thoát app, mất mạng quá lâu): chấm như không trả lời; bài kiểm tra thăng hạng tính là chưa đạt
export async function dongTranCu(db, acc, now = Date.now()) {
  const { data } = await db.from('ltt_tran').select('id').eq('account_id', acc.id).in('done', [0, 2]); // 2: có thể kẹt "đang chấm"
  for (const r of data || []) await nopBai(db, acc, { id: r.id, ans: [], quit: true, bo: true }, now).catch(() => {});
}

export async function batDau(db, acc, body, now = Date.now()) {
  const kind = body && body.kind === 'promo' ? 'promo' : 'rank';
  let ds = Array.isArray(body && body.qs) ? body.qs : []; // chỉ Đấu 1–1 gửi (để đối chiếu bộ câu của phòng)
  // Đấu 1–1 (lib/phong.js): bộ câu chung của phòng, độ khó theo bậc trung bình của hai em.
  // Kiểm tra trước khi đóng trận dở: bấm vào trận lần nữa (mạng chập chờn) không làm mất trận đang làm.
  // Phòng thi đấu lớp (lib/phong-lop.js): như Đấu 1–1, bộ câu chung của phòng, hạn nộp chung
  const lop = kind === 'rank' && !body.phong && body.lop;
  const vaoP = () => (lop ? lopVaoTran(db, acc, body.lop, ds, now) : phongVaoTran(db, acc, body.phong, ds, now));
  const ph = kind === 'rank' && (body.phong || lop) ? await vaoP() : null;
  if (ph && ph.lai) return ph.lai;
  const id = randomUUID();
  if (ph && !(await (lop ? lopGiuCho(db, ph.R, acc.id, id) : phongGiuCho(db, ph.R, ph.v, id)))) {
    // lượt bấm khác vừa giữ chỗ trước: trả lại đúng trận đó (nếu còn trong lúc đếm ngược)
    const lai = await vaoP();
    if (lai && lai.lai) return lai.lai;
    throw loi('Em đã vào trận này rồi.');
  }
  try { return await taoTran(db, acc, body, now, kind, ds, ph, id); }
  catch (e) { if (ph) await (lop ? lopTraCho(db, ph.R, acc.id, id) : phongTraCho(db, ph.R, ph.v, id)).catch(() => {}); throw e; }
}
// Câu em đã thấy đáp án ngoài trận đơn mùa này: làm ở phần luyện tập (P.rev, thầy chốt 08/12/2026) hoặc gặp trong Thi đấu
// các mùa trước (P.rcu, lib/validate.js, thầy chốt 11/12/2026). Câu cố định / có tham số yếu trong đó chỉ tính XP.
const ob = x => x && typeof x === 'object' && !Array.isArray(x);
export const daThay = P => ({ ...(ob(P.rcu) ? P.rcu : {}), ...(ob(P.rev) ? P.rev : {}) });
async function taoTran(db, acc, body, now, kind, ds, ph, id) {
  if (acc.role === 'student') await dongTranCu(db, acc, now);
  const P = acc.role === 'student' ? sanitize(await hoSo(db, acc), {}, acc, now) : (body.P || {});
  const lv = acc.role === 'student' ? daThay(P) : {};
  // Còn bài thầy giao chưa làm thì chưa được thi (thầy chốt 09/12/2026); phòng cả lớp thầy mở thì vẫn vào được
  if (acc.role === 'student' && !(ph && ph.lop) && (await baiConThieu(db, acc, P, now)).length) throw loi(KHOA_TXT);
  const tier = tierOfP(P);
  let want, to = null;
  if (kind === 'promo') {
    to = tier + 1;
    if (to > TOP || !barFull(tier, P.lp)) throw loi('Chưa đủ điều kiện làm bài kiểm tra thăng hạng.');
    // Không giới hạn số lần mỗi ngày; trượt liên tiếp hoặc trượt nặng thì nghỉ đến hôm sau (lib/rank.js promoNghi)
    const nghi = acc.role === 'student' && promoNghi(P.prh, to, vnDay(now));
    if (nghi) throw loi(nghi.ly === 'lien' ? `Em đã trượt ${nghi.n} lần liên tiếp. Hôm nay em ôn lại câu sai, mai thi tiếp nhé.` : 'Bài vừa rồi em còn thiếu nhiều so với mức đạt. Hôm nay em ôn lại câu sai, mai thi tiếp nhé.');
    want = promoMix(to);
  } else want = RANK_BY_TIER[tier] || RANK_PICK;
  if (ph) want = ph.mix;
  const n = kind === 'promo' ? PROMO_N : want.reduce((a, b) => a + b, 0);
  const khoi = acc.role === 'student' ? acc.khoi : String(body.khoi || ''); // giáo viên chơi thử: khối đang xem
  // Máy chủ rút đề (thầy chốt 04/12/2026, lib/rut-de.js): máy học sinh không được chọn câu. Đấu 1–1 dùng bộ câu chung của phòng.
  if (!ph) {
    const R = await khoKhoi(db, khoi);
    ds = rutDon(R, want, acc.role === 'student' ? P.rseen : null, tlOf(P), kind === 'promo', acc.role === 'student' ? lv : null);
    if (ds.length < n) throw loi('Khối này cần thêm chủ đề đã giao để mở thi đấu.');
  }
  if (ds.length !== n) throw loi('Số câu của trận không đúng.');
  const keys = new Set();
  for (const x of ds) {
    if (!x || typeof x.tid !== 'string' || typeof x.key !== 'string' || keys.has(x.key)) throw loi('Danh sách câu không hợp lệ.');
    keys.add(x.key);
  }
  const bai = await taiBai(db, [...new Set(ds.map(x => x.tid))], khoi);
  // Câu em đã gặp ở trận trước (đã xem đáp án sau khi nộp): vẫn ra khi kho đã cạn nhưng không tính điểm (thầy chốt 04/12/2026).
  // Câu có tham số đã gặp (thầy chốt 05/12/2026): máy đổi số nên vẫn tính là câu mới; ghi các mã đề phải tránh (cuH: đề lần trước
  // và các đề đã sai) để lúc chấm, nếu đổi mãi vẫn ra một đề đó (ít bộ số) thì câu đó không tính.
  // Câu cố định em đã làm ở phần luyện tập (P.rev: đã thấy đáp án, lời giải) cũng tính là đã gặp (thầy chốt 08/12/2026);
  // câu có tham số đã luyện vẫn tính là câu mới vì máy đổi số.
  const rs = acc.role === 'student' && P.rseen && typeof P.rseen === 'object' ? P.rseen : {};
  const qs = ds.map(x => {
    const c = bai.get(x.tid)?.get(x.key);
    if (!c) throw loi('Có câu không thuộc kho Thi đấu của khối em. Em tải lại app rồi thử lại nhé.');
    // câu có tham số yếu (đáp án không đổi theo số, ít bộ số: lib/tham-so-yeu.js, thầy chốt 11/12/2026) tính như câu cố định
    const ts = !!c.q.params && !thamSoYeu(c.q);
    const v = rs[x.key], cu = v == null ? (!ts && lv[x.key] ? { cu: 1 } : {}) : ts ? { cuH: deTranh(v) } : { cu: 1 };
    const lai = !ph && x.lai ? { lai: 1, ...(typeof x.of === 'string' ? { of: x.of } : {}) } : {};
    return { tid: x.tid, key: x.key, seed: getRandomValues(new Uint32Array(1))[0], level: c.level, type: c.q.type, ...cu, ...lai };
  });
  // Bài kiểm tra thăng hạng chỉ chấm câu mới: quá ít câu mới thì kết quả thành may rủi, nên chưa cho thi
  if (kind === 'promo' && qs.filter(q => !q.cu).length < PROMO_MOI)
    throw loi(`Kho câu của khối chưa còn đủ ${PROMO_MOI} câu mới để em làm bài kiểm tra. Em chờ thầy thêm câu rồi thi nhé.`);
  // Đề không được dễ hơn cơ cấu của bậc quá nhiều (máy được mượn câu mức liền kề khi kho mỏng)
  const pts = a => a.reduce((s, q) => s + RANK_PTS[q.level], 0), muon = want.reduce((s, k, i) => s + k * RANK_PTS[i], 0);
  if (pts(qs) < 0.8 * muon) throw loi('Đề quá dễ so với bậc của em.');
  let tot = qs.reduce((s, q) => s + qGiay(q), 0);
  const t0 = ph ? Math.max(now, ph.batDau) : now;
  if (ph && ph.han) tot = Math.max(30, Math.min(tot, Math.floor((ph.han - t0) / 1000))); // phòng lớp: vào muộn thì ít giờ hơn, hạn chung
  // Giáo viên chơi thử: ghi trận (để máy chủ nào nhận lượt nộp cũng tìm thấy) kèm khối + hồ sơ tạm; không ghi hồ sơ thật
  const gv = acc.role === 'student' ? null : { gv: { khoi, P: { tier, lp: P.lp || 0, shield: P.shield || 0 } } };
  const { error } = await db.from('ltt_tran').insert({ id, account_id: acc.id, kind, tier, promo_to: to, qs, tot, started_at: new Date(t0).toISOString(), done: 0, result: gv, phong: ph && !ph.lop ? ph.R.id : null, ...(ph && ph.lop ? { phong_lop: ph.R.id } : {}) });
  if (error) throw error;
  // cuH: mã đề máy phải tránh khi đổi số; lai: 1 câu "Làm lại" (đổi số), 2 câu tương tự thay cho câu cố định đã sai; lap: câu cố định đã gặp (chỉ tính XP)
  return { id, seeds: qs.map(q => q.seed), tot, qs: qs.map(q => ({ tid: q.tid, key: q.key, ...(q.cuH ? { cuH: q.cuH } : {}), ...(q.lai ? { lai: q.of ? 2 : 1 } : {}), ...(q.cu ? { lap: 1 } : {}) })) };
}

export async function nopBai(db, acc, body, now = Date.now()) {
  const id = String(body && body.id || '');
  const hs = acc.role === 'student';
  const { data: T } = await db.from('ltt_tran').select('*').eq('id', id).eq('account_id', acc.id).maybeSingle();
  if (!T) throw loi('Không tìm thấy trận này.');
  const gv = !hs && T.result && T.result.gv || {};
  // gửi lại (mạng chập chờn): trả kết quả đã chấm. Trận Đấu 1–1 thì ghi lại kết quả vào phòng (lần trước có thể lỗi giữa chừng;
  // ghi hai lần không sao), để em không bị tính bỏ trận.
  const daCham = async r => {
    if (T.phong) await phongNop(db, T.phong, T.id, r, now).catch(e => console.error('phongNop', e));
    if (T.phong_lop) await lopNop(db, T.phong_lop, T.id, acc.id, r, now).catch(e => console.error('lopNop', e));
    return r;
  };
  if (T.done === 1) return daCham(T.result);
  // Kẹt "đang chấm" (máy chủ bị cắt ngang lúc chấm): quá hạn nộp 1 phút thì trả trận về để chấm lại.
  // Hồ sơ ghi mã trận đã tính (data.trx) nên chấm lại không cộng điểm hai lần.
  if (T.done === 2 && now > Date.parse(T.started_at) + (T.tot + TRE + 60) * 1000) await db.from('ltt_tran').update({ done: 0 }).eq('id', T.id).eq('done', 2);
  // Giữ trận (done 0 → 2 "đang chấm"): hai lượt nộp cùng lúc thì chỉ một lượt được chấm, không cộng điểm hai lần
  const { data: giu0 } = await db.from('ltt_tran').update({ done: 2 }).eq('id', T.id).eq('done', 0).select('id');
  if (!giu0 || !giu0.length) {
    const { data: T2 } = await db.from('ltt_tran').select('done,result').eq('id', T.id).maybeSingle();
    if (T2 && T2.done === 1) return daCham(T2.result);
    throw loi('Bài đang được chấm, em chờ chút rồi gửi lại nhé.');
  }
  try { return await cham(db, acc, body, T, gv, hs, now); }
  catch (e) { try { await db.from('ltt_tran').update({ done: 0 }).eq('id', T.id).eq('done', 2); } catch {} throw e; } // lỗi giữa chừng: trả trận về để gửi lại
}
async function cham(db, acc, body, T, gv, hs, now) {
  const ans = Array.isArray(body.ans) ? body.ans : [];
  const giay = Math.max(0, (now - Date.parse(T.started_at)) / 1000), tre = giay > T.tot + TRE || body.bo;
  const qs = T.qs.map((x, i) => { const a = ans[i] || {}, k = Number.isInteger(a.k) && a.k >= 0 && a.k < SO_LAN_DOI ? a.k : 0; return { x, k, a: tre ? null : a.a }; });
  const bai = await taiBai(db, [...new Set(T.qs.map(x => x.tid))], hs ? acc.khoi : gv.khoi);
  const de = qs.map(({ x, k }) => { const c = bai.get(x.tid)?.get(x.key); return c ? dung({ ...c, seed: x.seed }, k) : { level: x.level, type: x.type, bo: true }; });
  // Không tính (không cộng, không trừ): câu thầy vừa xoá/sửa mất trong lúc trận đang diễn ra; câu em đã gặp ở trận trước
  const tranh = x => (Array.isArray(x.cuH) ? x.cuH : x.cuH != null ? [x.cuH] : []); // trận ghi trước 05/12/2026: cuH là một chuỗi
  const daGap = (x, i) => !!x.cu || tranh(x).includes(hashS(String(de[i].stem || ''))); // câu có tham số ra đúng đề phải tránh
  const conLai = de.map((q, i) => !q.bo ? i : -1).filter(i => i >= 0), giu = conLai.filter(i => !daGap(T.qs[i], i));
  const cu = T.qs.map((x, i) => !de[i].bo && daGap(x, i));
  const kq = qs.map(({ a }, i) => de[i].bo ? null : chamCau(de[i], a));
  // Tính kết quả từ hồ sơ P0. Học sinh: tính ngay trong lượt ghi hồ sơ (lib/ho-so.js), có lượt ghi khác chen vào thì
  // tính lại trên bản hồ sơ mới nhất, không đè mất phần vừa lưu.
  let r, doi;
  const tinh = P0 => {
    const dsQ = giu.map(i => de[i]), dsKq = giu.map(i => kq[i]);
    const at = new Date(now).toISOString();
    if (!giu.length) { // cả trận toàn câu đã gặp: không cộng, không trừ, không tính lượt thi thăng hạng,
      // không tính vào số trận (thầy chốt 05/12/2026: thưởng cuối mùa cần 10 trận, không cho cày bằng trận không tính)
      r = { score: 0, sb: 0, bonus: 0, nOk: 0, n: 0, d: 0, t0: T.tier, tier: tierOfP(P0), lp: P0.lp || 0, shield: P0.shield || 0, tdh: P0.tdh || [], pass: false, khongTinh: true };
      doi = { matches: P0.matches || 0, hist: P0.hist || [], prh: P0.prh || [], gct: P0.gct || {}, ...(P0.pr ? { pr: P0.pr } : {}), tl: tlOf(P0) + 1 };
    } else if (T.kind === 'promo') {
      r = tinhPromo({ qs: dsQ, kq: dsKq, P: { ...P0, tier: T.tier }, to: T.promo_to, quit: !!body.quit });
      const today = vnDay(now), ses = seasonName(vnDay(now)), gct = { ...(P0.gct || {}) };
      r.moiBac = r.pass && T.promo_to > (gct[ses] || 0);
      if (r.moiBac) gct[ses] = T.promo_to;
      doi = { tier: r.tier, lp: r.lp, shield: r.shield, tdh: r.tdh, matches: (P0.matches || 0) + 1, gct, tl: tlOf(P0) + 1,
        pr: { d: today, n: (P0.pr && P0.pr.d === today ? P0.pr.n || 0 : 0) + 1 },
        prh: [...(P0.prh || []), { at, from: r.from, to: r.to, pc: r.pc, ok: r.pass, c: r.nOk, n: r.n, ok3: r.ok3, n3: r.n3 }].slice(-20),
        ...(r.pass ? { prw: [] } : {}) };
    } else {
      const leftFrac = tre || body.timeUp ? 0 : Math.max(0, 1 - giay / T.tot);
      r = tinhTran({ qs: dsQ, kq: dsKq, leftFrac, P: { ...P0, tier: T.tier }, he: giu.length / conLai.length });
      if (giu.length < conLai.length) r.he = [giu.length, conLai.length];
      doi = { tier: r.tier, lp: r.lp, shield: r.shield, tdh: r.tdh, matches: (P0.matches || 0) + 1, tl: tlOf(P0) + 1,
        hist: [...(P0.hist || []), { at, s: r.score, c: r.nOk, n: r.n, d: r.d }].slice(-20) };
    }
  };
  // trận bỏ dở cũng tính là đã gặp các câu của trận (không lấy lại đề cũ bằng cách thoát giữa chừng)
  // câu bỏ trống, hết giờ, thoát giữa trận tính là sai (thầy chốt 05/12/2026); câu thầy vừa xoá (bo) không ghi là sai
  const gap = T.qs.map((x, i) => ({ key: x.key, stem: de[i].bo ? '' : de[i].stem, ok: de[i].bo || kq[i] === true, of: x.of }));
  let rsMoi = null; // các dòng rseen vừa đổi: trả về cho máy (đổi số tránh đề đã sai, đếm câu mới) mà không gửi cả bảng
  if (hs) await ghiHoSo(db, acc.id, old => {
    const P0 = sanitize(old || {}, {}, acc, now), trx = Array.isArray(P0.trx) ? P0.trx : [];
    tinh(P0);
    if (trx.includes(T.id)) return P0; // trận này đã cộng vào hồ sơ ở lượt chấm trước (bị cắt ngang sau khi ghi hồ sơ)
    const rs = ghiDaGap(P0.rseen, tlOf(P0), gap);
    rsMoi = {};
    for (const x of gap) for (const k of [x.key, x.of]) if (k && rs[k] != null) rsMoi[k] = rs[k];
    return { ...P0, ...doi, rseen: rs, trx: [...trx, T.id].slice(-10) };
  }, now);
  else tinh(gv.P || {});
  const result = { ...r, kind: T.kind, ok: kq, cu, tre: !!tre, giay: Math.round(Math.min(giay, T.tot + TRE)), ...doi, ...(rsMoi ? { rs: rsMoi } : {}) };
  // Đấu 1–1: hai em làm cùng bộ câu nên so điểm trên cả bộ (kể cả câu đã gặp), thắng/thua chỉ để thống kê
  if (T.phong || T.phong_lop) {
    const t = tinhTran({ qs: conLai.map(i => de[i]), kq: conLai.map(i => kq[i]), leftFrac: tre || body.timeUp ? 0 : Math.max(0, 1 - giay / T.tot), P: { tier: T.tier } });
    result.dau = { score: t.score, nOk: t.nOk, n: t.n };
  }
  await db.from('ltt_tran').update({ done: 1, result }).eq('id', T.id);
  if (T.phong) await phongNop(db, T.phong, T.id, result, now); // trận Đấu 1–1: ghi kết quả vào phòng
  if (T.phong_lop) await lopNop(db, T.phong_lop, T.id, acc.id, result, now); // trận phòng lớp
  return result;
}
