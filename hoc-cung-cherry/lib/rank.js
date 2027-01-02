// Thi đấu: mùa 30 ngày, bậc và thanh tiến trình, bài kiểm tra thăng hạng, điểm phong độ Thách Đấu.
// Dùng chung cho giao diện (scripts/build-app.mjs ghép vào app) và máy chủ (lib/validate.js).
import { vnDay, addDays, dayDiff } from './srs.js';

export const SEASON0 = '2026-12-05';  // ngày bắt đầu Mùa 1 (thầy chốt 05/12/2026: tính lại từ hôm nay)
// Mùa chơi thử (23/11–04/12/2026, thầy chốt 05/12/2026): sang mùa mới thì mọi người về Đồng từ đầu,
// không lưu vào lịch sử các mùa, không thưởng Quả Cherry vàng cuối mùa.
export const SEASON_THU = ['Mùa 1 (23/11–22/12)'];
export const SEASON_DAYS = 30;        // mỗi mùa 30 ngày; sang mùa mới tụt SEASON_DROP bậc
export const SEASON_DROP = 2;
export const RANK_UP = 30, RANK_DOWN = 20; // mỗi trận cộng tối đa / trừ tối đa
export const RANK_WRONG = 1 / 3;      // câu trả lời sai bị trừ 1/3 điểm câu: chọn bừa 1 trong 4 trung bình được 0 điểm
export const RANK_SPEED = 0.15;       // thưởng thời gian tối đa (15% điểm trận), tính theo thời gian còn dư của cả trận

// Bậc: Đồng, Bạc, Vàng, Bạch Kim, Kim Cương, Cao Thủ, Đại Cao Thủ, Thách Đấu.
// Điểm thi đấu (lp) chỉ là thanh tiến trình: ở bậc t, lp chạy từ TIER_LP[t] đến TIER_LP[t+1] (đầy thanh).
// Đầy thanh thì phải làm bài kiểm tra thăng hạng; đạt mới lên bậc. Thách Đấu: lp từ 1200 đến TOP_CAP ("độ vững bậc").
export const TIER_LP = [0, 100, 200, 350, 500, 700, 900, 1200];
export const TOP = TIER_LP.length - 1;
export const TOP_CAP = 1300;
export const tierFromLp = lp => { let t = 0; TIER_LP.forEach((x, i) => { if ((lp || 0) >= x) t = i; }); return t; };
export const tierOfP = p => (p && Number.isInteger(p.tier) ? Math.max(0, Math.min(TOP, p.tier)) : tierFromLp(p && p.lp));
export const capOf = t => (t >= TOP ? TOP_CAP : TIER_LP[t + 1]);
export const barFull = (t, lp) => t < TOP && (lp || 0) >= TIER_LP[t + 1];
export const barPct = (t, lp) => t >= TOP ? Math.round(100 * Math.max(0, Math.min(1, ((lp || 0) - TIER_LP[TOP]) / (TOP_CAP - TIER_LP[TOP]))))
  : Math.round(100 * Math.max(0, Math.min(1, ((lp || 0) - TIER_LP[t]) / (TIER_LP[t + 1] - TIER_LP[t]))));
export const SHIELD = 5;
/* Câu đã gặp trong Thi đấu (thầy chốt 05/12/2026, docs/thi-dau/luat.md mục 1). rseen[mã câu] = "lượt|mã đề|1 đúng / 0 sai|mã đề đã sai,…"
   (dạng cũ "lượt|mã đề" coi như đã đúng). Lượt = bộ đếm lượt trận tl của máy chủ (đếm mọi trận, kể cả trận không tính). */
export const LUOT_NGHI = 20;          // câu có tham số đã đúng: nghỉ 20 lượt trận rồi mới ra lại (đổi số, tính điểm)
export const LAI_MOI_TRAN = 3;        // mỗi trận tối đa 3 câu "Làm lại" (câu đang sai)
export const SAI_GIU = 3;             // giữ tối đa 3 mã đề đã sai mỗi câu (đổi số tránh các đề này)
export function docGap(v) {
  const a = String(v == null ? '' : v).split('|');
  return { m: +a[0] || 0, h: a[1] || '', ok: a.length < 3 || a[2] !== '0', sai: a[3] ? a[3].split(',').filter(Boolean) : [] };
}
export const viGap = g => `${g.m}|${g.h || ''}|${g.ok ? 1 : 0}${g.sai && g.sai.length ? '|' + g.sai.slice(-SAI_GIU).join(',') : ''}`;
export const tlOf = P => (P && Number.isInteger(P.tl) ? P.tl : Math.max(0, Math.floor(Number(P && P.matches) || 0)));
// Mã đề phải tránh khi đổi số một câu có tham số: đề lần trước và các đề đã sai
export const deTranh = v => { if (v == null) return []; const g = docGap(v); return [g.h, ...g.sai].filter(Boolean); };
/* Hạng của một câu với một em khi rút đề trận đơn / bài kiểm tra (nhỏ ra trước):
   < 0 câu đang sai có tham số ("Làm lại", đổi số); 0 chưa gặp; 1e5+ có tham số đã đúng, nghỉ đủ LUOT_NGHI lượt;
   1e6+ có tham số đã đúng chưa nghỉ đủ (chỉ dùng khi thiếu, vẫn tính điểm); 2e6+ cố định đã đúng (chỉ XP);
   3e6+ cố định đang sai (câu thay là câu khác cùng bài, chính câu này chỉ dùng khi cạn hẳn, chỉ XP).
   luyen: em đã làm câu này ở phần luyện tập (P.rev, thầy chốt 08/12/2026): câu cố định đã thấy đáp án, lời giải nên tính như
   cố định đã đúng (chỉ XP); câu có tham số vẫn là câu mới vì máy đổi số. */
export function hangDon(params, v, L, luyen = false) {
  if (v == null) return !params && luyen ? 2e6 : 0;
  const g = docGap(v);
  if (params) return !g.ok ? -1 : (L - g.m >= LUOT_NGHI ? 1e5 : 1e6) + g.m;
  return (g.ok ? 2e6 : 3e6) + g.m;
}
              // vừa lên bậc: 5 trận đầu không bị tụt bậc

// Sau một trận được d điểm: thanh không vượt mốc bậc trên; tụt dưới mốc bậc mình thì xuống bậc (trừ khi đang được bảo vệ).
export function applyMatch({ tier, lp, shield = 0 }, d) {
  let t = tier, x = Math.max(0, (lp || 0) + d);
  x = Math.min(x, capOf(t));
  if (x < TIER_LP[t]) { if (shield > 0) x = TIER_LP[t]; else if (t > 0) t--; }
  return { tier: t, lp: x, shield: Math.max(0, shield - 1), down: t < tier };
}
// Sang mùa mới: tụt SEASON_DROP bậc, thanh tiến trình về đầu bậc
export const seasonStart = tier => { const t = Math.max(0, (tier || 0) - SEASON_DROP); return { tier: t, lp: TIER_LP[t] }; };

// Bài kiểm tra thăng hạng
export const PROMO_N = 12;            // số câu
// Không giới hạn số lần thi mỗi ngày (thầy chốt 07/12/2026), nhưng chặn em cày (trượt mãi, ăn hết câu mới của kho):
// trượt PROMO_NGHI lần liên tiếp lên cùng một bậc, hoặc trượt nặng (thiếu mức đạt từ PROMO_NANG điểm % trở lên),
// thì nghỉ thi thăng hạng đến hôm sau. Thi đạt là xoá chuỗi trượt.
export const PROMO_NGHI = 2;
export const PROMO_NANG = 20;
export const PROMO_MOI = 8;           // cần ít nhất 8/12 câu em chưa gặp (thầy chốt 05/12/2026), thiếu thì chờ thầy thêm câu
export const PROMO_FAIL = 20;         // trượt: thanh tiến trình lùi 20 điểm
export const promoPass = to => 0.55 + 0.05 * to;          // lên Bạc 60%, mỗi bậc +5%, lên Thách Đấu 90%
export const promoNeed3 = to => (to >= 3 ? 2 : 0);         // từ Bạch Kim: đúng ít nhất 2 câu mức 3 trở lên
// Chấm bài kiểm tra: score là điểm bài (đã trừ câu sai), max là tổng điểm các câu; ok3/n3: số câu mức ≥ 3 đúng / có trong đề.
export function promoResult({ score, max, ok3, n3, to }) {
  const pc = max > 0 ? Math.max(0, score) / max : 0, need3 = Math.min(promoNeed3(to), n3);
  return { pc: Math.round(pc * 100), pass: pc >= promoPass(to) - 1e-9 && ok3 >= need3, need3 };
}

// Em có đang phải nghỉ thi lên bậc `to` hôm nay (ngày `day`) không. prh: lịch sử thi ({at, to, pc, ok}).
// Trả null nếu được thi; { ly: 'lien', n } trượt n lần liên tiếp; { ly: 'nang', pc } vừa trượt nặng.
export function promoNghi(prh, to, day = vnDay()) {
  const h = Array.isArray(prh) ? prh.filter(x => x && x.at) : [], last = h[h.length - 1];
  if (!last || last.ok || last.to !== to || vnDay(Date.parse(last.at)) !== day) return null;
  let n = 0;
  for (let i = h.length - 1; i >= 0 && !h[i].ok && h[i].to === to; i--) n++;
  if (n >= PROMO_NGHI) return { ly: 'lien', n };
  if ((last.pc || 0) <= Math.round(promoPass(to) * 100) - PROMO_NANG) return { ly: 'nang', pc: last.pc || 0 };
  return null;
}

// Thách Đấu: điểm phong độ = trung bình tỉ lệ CÂU ĐÚNG của PD_N trận gần nhất × 1000 (đánh nhiều không tăng điểm).
// Thầy chốt 15/12/2026: tính theo số câu đúng (trước đây theo điểm trận: mức câu, trừ câu sai, thưởng thời gian).
export const tdhTran = (nOk, n) => (n > 0 ? Math.round(1000 * Math.max(0, Math.min(1, nOk / n))) / 1000 : 0);
export const PD_N = 10, PD_MIN = 3;
export const pdOf = h => { const a = (Array.isArray(h) ? h : []).slice(-PD_N).map(Number).filter(Number.isFinite); return a.length ? Math.round(1000 * a.reduce((s, x) => s + Math.max(0, Math.min(1, x)), 0) / a.length) : 0; };
// Tụt khỏi Thách Đấu (thầy chốt 15/12/2026): không dùng thanh độ vững bậc nữa; đủ PD_TUT_N trận mà phong độ dưới PD_TUT thì xuống Đại Cao Thủ.
export const PD_TUT = 700, PD_TUT_N = 5;
// Sau một trận được d điểm thi đấu, nOk/n câu đúng: bậc, thanh, bảo vệ, lịch sử phong độ mới.
export function sauTran(P, d, nOk, n) {
  if (P.tier < TOP) return { ...applyMatch(P, d), tdh: P.tdh };
  const h = [...P.tdh, tdhTran(nOk, n)].slice(-PD_N);
  return h.length >= PD_TUT_N && pdOf(h) < PD_TUT ? { tier: TOP - 1, lp: TIER_LP[TOP] - RANK_DOWN, shield: 0, down: true, tdh: [] }
    : { tier: TOP, lp: Math.max(TIER_LP[TOP], Math.min(TOP_CAP, P.lp + d)), shield: Math.max(0, P.shield - 1), tdh: h };
}

export function seasonOf(day = vnDay()) {
  const k = Math.max(0, Math.floor(dayDiff(SEASON0, day) / SEASON_DAYS));
  const start = addDays(SEASON0, k * SEASON_DAYS), end = addDays(start, SEASON_DAYS - 1);
  const f = d => d.slice(8, 10) + '/' + d.slice(5, 7);
  return { n: k + 1, start, end, name: `Mùa ${k + 1} (${f(start)}–${f(end)})`, left: dayDiff(day, end) + 1 };
}
export const seasonName = (day = vnDay()) => seasonOf(day).name;

// Mức chuẩn của bậc (tỉ lệ điểm trận so với điểm tối đa): Đồng 40%, mỗi bậc +6%, Thách Đấu 82%.
// Điểm tối đa = điểm các câu × (1 + RANK_SPEED); thưởng thời gian nhỏ nên mức chuẩn chủ yếu đo số câu đúng.
// Câu sai bị trừ điểm (RANK_WRONG) nên mức chuẩn để như cũ: học sinh đúng 60% vẫn lên được ở Đồng, chọn bừa thì tụt.
export const rankTarget = tier => 0.4 + 0.06 * tier;
// Điểm bị trừ khi trả lời sai một câu được pts điểm
export const wrongPenalty = pts => Math.round(pts * RANK_WRONG);
// Thưởng thời gian cuối trận: điểm câu đúng × RANK_SPEED × tỉ lệ thời gian còn dư
export const speedBonus = (score, leftFrac) => Math.round(score * RANK_SPEED * Math.max(0, Math.min(1, leftFrac)));
// Thưởng chính xác theo số câu đúng trong trận
export const accBonus = (correct, n) => { const a = n ? correct / n : 0; return a >= 1 ? 6 : a >= 0.9 ? 4 : a >= 0.8 ? 2 : 0; };

// Điểm thi đấu cộng/trừ sau một trận. score: điểm trận; max: điểm trận tối đa (đúng hết, thật nhanh).
export function rankDelta({ score, max, correct, n, tier }) {
  const r = max > 0 ? score / max : 0;
  const base = Math.max(-RANK_DOWN, Math.min(RANK_UP - 6, Math.round((r - rankTarget(tier)) * 100)));
  const bonus = accBonus(correct, n);
  return { d: Math.min(RANK_UP, base + bonus), base, bonus };
}

/* ---------- Chấm trận trên máy chủ (04/12/2026, thầy chọn "Mức 1") ----------
   Dùng chung: app/api/tran (máy chủ chấm thật, ghi điểm) và client/app.js (hằng số, cơ cấu đề). */
export const RANK_TIME = [30, 45, 60, 90], RANK_PTS = [10, 15, 20, 30], RANK_PICK = [3, 3, 2, 2];
export const RANK_BY_TIER = [[8, 2, 0, 0], [6, 4, 0, 0], [5, 5, 0, 0], [5, 3, 2, 0], [3, 3, 4, 0], [0, 5, 5, 0], [0, 3, 5, 2], [0, 0, 6, 4]];
export const RANK_TYPES = { ex: 1, exfb: 1, extf: 1, exmatch: 1 };
// Cơ cấu mức của bài kiểm tra lên bậc `to`: PROMO_N câu, thêm câu vào các mức khó nhất có trong bậc
export function promoMix(to) {
  const w = [...(RANK_BY_TIER[to] || RANK_PICK)]; let add = PROMO_N - w.reduce((a, b) => a + b, 0);
  const ix = w.map((n, i) => n ? i : -1).filter(i => i >= 0).reverse();
  for (let k = 0; add > 0; k++, add--) w[ix[k % ix.length]]++;
  return w;
}
// Thời gian của một câu (giây); cả trận = tổng các câu
export const qGiay = q => RANK_TIME[Math.min(3, q.level || 0)] + (q.type === 'exmatch' || q.type === 'extf' ? 15 : 0);
const tdNorm = s => String(s).replace(/\s/g, '').replace(/−/g, '-').replace(/,/g, '.');
const tdVal = s => { s = tdNorm(s); if (/^-?\d+(\.\d+)?\/-?\d+(\.\d+)?$/.test(s)) { const [a, b] = s.split('/').map(Number); return b ? a / b : NaN; } return /^-?\d*\.?\d+$/.test(s) ? Number(s) : NaN; };
export const tdSame = (a, b) => { const x = tdVal(a), y = tdVal(b); return !isNaN(x) && !isNaN(y) ? Math.abs(x - y) < 1e-9 : tdNorm(a) === tdNorm(b); };
// Chấm một câu từ đáp án gửi lên. a: ex → chỉ số phương án gốc (q.opts); extf → mảng true/false; exfb → chuỗi;
// exmatch → { chỉ số vế trái: chỉ số cặp của vế phải đã nối }. Trả null nếu chưa trả lời (hoặc gửi sai dạng).
export function chamCau(q, a) {
  if (a == null) return null;
  if (q.type === 'ex') { const o = Number.isInteger(a) ? (q.opts || [])[a] : null; return o ? !!o.ok : null; }
  if (q.type === 'extf') { const it = q.items || []; if (!Array.isArray(a) || a.length !== it.length || a.some(x => typeof x !== 'boolean')) return null; return it.every((x, i) => a[i] === !!x.ok); }
  if (q.type === 'exfb') { if (typeof a !== 'string' || !a.trim()) return null; return (q.ans || []).some(x => tdSame(a.slice(0, 200), x)); }
  if (q.type === 'exmatch') { const p = q.pairs || []; if (!a || typeof a !== 'object' || p.some((_, i) => !Number.isInteger(a[i]))) return null; return p.every((x, i) => !!p[a[i]] && p[a[i]][1] === x[1]); } // so chữ: hai vế phải trùng chữ thì nối vế nào cũng đúng
  return null;
}
// Điểm một trận (thi đấu thường) như client trước đây: đúng +RANK_PTS, sai −1/3, chưa làm 0; điểm trận không âm;
// thưởng thời gian theo thời gian còn dư; rồi điểm thi đấu cộng/trừ (rankDelta) và bậc mới (applyMatch).
// he: phần câu tính điểm trong trận (câu mới / cả trận, thầy chốt 05/12/2026): trận ít câu mới thì cộng/trừ ít đi theo tỉ lệ
// thoat: thoát giữa chừng / tắt app (thầy chốt 15/12/2026): ở Thách Đấu trận này không tính (không vào phong độ, không đổi bậc)
export function tinhTran({ qs, kq, leftFrac, P, he = 1, thoat = false }) {
  let score = 0, nOk = 0;
  qs.forEach((q, i) => { const lv = Math.min(3, q.level || 0), g = kq[i]; if (g === true) { nOk++; score += RANK_PTS[lv]; } else if (g === false) score -= wrongPenalty(RANK_PTS[lv]); });
  score = Math.max(0, score);
  const sb = speedBonus(score, leftFrac); score += sb;
  const t0 = tierOfP(P), mx = qs.reduce((s, q) => s + RANK_PTS[Math.min(3, q.level || 0)] * (1 + RANK_SPEED), 0);
  const RD = rankDelta({ score, max: mx, correct: nOk, n: qs.length, tier: t0 });
  const before = P.lp || 0, A = thoat && t0 >= TOP ? { tier: t0, lp: before, shield: P.shield || 0, tdh: P.tdh || [] } : sauTran({ tier: t0, lp: before, shield: P.shield || 0, tdh: P.tdh || [] }, Math.round(RD.d * Math.max(0, Math.min(1, he))), nOk, qs.length);
  return { score, sb, bonus: RD.bonus, nOk, n: qs.length, d: A.lp - before, t0, tier: A.tier, lp: A.lp, shield: A.shield, tdh: A.tdh };
}
// Bài kiểm tra thăng hạng: không thưởng thời gian; thoát giữa chừng (quit) là chưa đạt.
export function tinhPromo({ qs, kq, P, to, quit }) {
  let score = 0, nOk = 0, ok3 = 0;
  qs.forEach((q, i) => { const lv = Math.min(3, q.level || 0), g = kq[i]; if (g === true) { nOk++; score += RANK_PTS[lv]; if ((q.level || 0) >= 2) ok3++; } else if (g === false) score -= wrongPenalty(RANK_PTS[lv]); });
  const mx = qs.reduce((s, q) => s + RANK_PTS[Math.min(3, q.level || 0)], 0), n3 = qs.filter(q => (q.level || 0) >= 2).length;
  const r = promoResult({ score, max: mx, ok3, n3, to }); if (quit) r.pass = false;
  const from = tierOfP(P);
  const out = { score, nOk, n: qs.length, ok3, n3, pc: r.pc, pass: r.pass, need3: r.need3, from, to, tier: from, lp: P.lp || 0, shield: P.shield || 0, tdh: P.tdh || [] };
  if (r.pass) { out.tier = to; out.lp = Math.max(P.lp || 0, TIER_LP[to]); out.shield = SHIELD; if (to === TOP) out.tdh = []; }
  else out.lp = Math.max(TIER_LP[from], (P.lp || 0) - PROMO_FAIL);
  return out;
}
