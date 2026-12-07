// Thi đấu: mùa 30 ngày, điểm sau trận, trần điểm mỗi ngày (máy chủ)
import test from 'node:test';
import assert from 'node:assert/strict';
import { seasonOf, rankDelta, accBonus, speedBonus, wrongPenalty, rankTarget, applyMatch, seasonStart, barFull, barPct, promoResult, promoPass, promoNghi, pdOf, tierOfP } from '../lib/rank.js';
import { sanitize } from '../lib/validate.js';

test('mùa 30 ngày bắt đầu 05/12/2026', () => {
  assert.equal(seasonOf('2026-12-05').name, 'Mùa 1 (05/12–03/01)');
  assert.equal(seasonOf('2027-01-03').n, 1);
  assert.equal(seasonOf('2027-01-04').name, 'Mùa 2 (04/01–02/02)');
  assert.equal(seasonOf('2027-01-03').left, 1);
});

test('hết mùa chơi thử: về Đồng, không lưu lịch sử, không thưởng', () => {
  const o = { season: 'Mùa 1 (23/11–22/12)', tier: 5, lp: 800, shield: 3, tdh: [0.9], matches: 40, _ms: 0, gcm: 0,
    seasons: [{ s: 'Mùa 1 (23/11–22/12)', lp: 100, t: 1 }], _saved: '2026-12-05T02:00:00Z' };
  const n = sanitize(o, { ...o }, { id: 'a', name: 'Em', khoi: '6' }, Date.parse('2026-12-05T03:00:00Z'));
  assert.equal(n.season, 'Mùa 1 (05/12–03/01)');
  assert.deepEqual([n.tier, n.lp, n.shield, n.tdh, n.seasons, n.gcm, n._ms], [0, 0, 0, [], [], 0, 40]);
});

test('điểm sau trận: bậc cao cần làm tốt hơn, thưởng chính xác', () => {
  assert.deepEqual([accBonus(10, 10), accBonus(9, 10), accBonus(8, 10), accBonus(7, 10)], [6, 4, 2, 0]);
  const mid = { score: 95, max: 180, correct: 6, n: 10 };           // học sinh trung bình: khoảng 53% điểm trận
  assert.ok(rankDelta({ ...mid, tier: 0 }).d > 0);                    // Đồng: vẫn lên
  assert.ok(rankDelta({ ...mid, tier: 5 }).d < 0);                    // Cao Thủ: tụt
  assert.equal(rankDelta({ score: 270, max: 270, correct: 10, n: 10, tier: 0 }).d, 30);
  assert.equal(rankDelta({ score: 0, max: 270, correct: 0, n: 10, tier: 7 }).d, -20);
});

const acc = { id: 'a', name: 'Em', khoi: '6' };
const T0 = Date.parse('2026-11-25T03:00:00Z');
test('thưởng thời gian', () => {
  assert.equal(speedBonus(100, 0.5), 8);       // 15% × 50% thời gian còn dư
  assert.equal(speedBonus(100, 0), 0);
});

test('thanh tiến trình: không vượt mốc, tụt dưới mốc thì xuống bậc, được bảo vệ sau khi lên bậc', () => {
  assert.deepEqual(applyMatch({ tier: 1, lp: 190 }, 30), { tier: 1, lp: 200, shield: 0, down: false }); // Bạc: dừng ở mốc Vàng
  assert.ok(barFull(1, 200) && !barFull(1, 199));
  assert.deepEqual(applyMatch({ tier: 2, lp: 205 }, -20), { tier: 1, lp: 185, shield: 0, down: true });
  assert.deepEqual(applyMatch({ tier: 2, lp: 205, shield: 3 }, -20), { tier: 2, lp: 200, shield: 2, down: false });
  assert.equal(applyMatch({ tier: 0, lp: 5 }, -20).lp, 0);
  assert.equal(applyMatch({ tier: 7, lp: 1290 }, 30).lp, 1300); // Thách Đấu: độ vững tối đa
  assert.equal(barPct(3, 425), 50);
});

test('mùa mới tụt 2 bậc; dữ liệu cũ suy bậc từ điểm', () => {
  assert.deepEqual(seasonStart(5), { tier: 3, lp: 350 });
  assert.deepEqual(seasonStart(1), { tier: 0, lp: 0 });
  assert.equal(tierOfP({ lp: 650 }), 4);
  assert.equal(tierOfP({ lp: 650, tier: 2 }), 2);
});

test('bài kiểm tra thăng hạng: mức đạt tăng dần, từ Bạch Kim cần 2 câu mức 3', () => {
  assert.equal(Math.round(promoPass(1) * 100), 60);
  assert.equal(Math.round(promoPass(7) * 100), 90);
  assert.ok(promoResult({ score: 60, max: 100, ok3: 0, n3: 0, to: 1 }).pass);
  assert.ok(!promoResult({ score: 59, max: 100, ok3: 0, n3: 0, to: 1 }).pass);
  assert.ok(!promoResult({ score: 90, max: 100, ok3: 1, n3: 4, to: 3 }).pass);   // thiếu câu mức 3
  assert.ok(promoResult({ score: 90, max: 100, ok3: 1, n3: 1, to: 3 }).pass);    // đề chỉ có 1 câu mức 3
  assert.equal(promoResult({ score: -10, max: 100, ok3: 0, n3: 0, to: 1 }).pc, 0);
});

test('thi thăng hạng: không trần ngày, trượt 2 lần liên tiếp hoặc trượt nặng thì nghỉ đến mai', () => {
  const d = '2026-12-07', h = (day, to, pc, ok) => ({ at: day + 'T03:00:00Z', to, pc, ok });
  assert.equal(promoNghi([], 1, d), null);
  assert.equal(promoNghi([h(d, 1, 59, false)], 1, d), null);                       // trượt sát nút 1 lần: thi tiếp được
  assert.deepEqual(promoNghi([h('2026-12-06', 1, 59, false), h(d, 1, 59, false)], 1, d), { ly: 'lien', n: 2 });
  assert.equal(promoNghi([h(d, 1, 59, false), h(d, 1, 61, true)], 1, d), null);     // đạt thì xoá chuỗi
  assert.equal(promoNghi([h(d, 1, 59, false), h(d, 1, 61, true), h(d, 2, 60, false)], 2, d), null); // bậc mới: đếm lại
  assert.deepEqual(promoNghi([h(d, 1, 40, false)], 1, d), { ly: 'nang', pc: 40 });   // thiếu 20%
  assert.equal(promoNghi([h(d, 1, 41, false)], 1, d), null);
  assert.equal(promoNghi([h('2026-12-05', 1, 10, false), h('2026-12-06', 1, 10, false)], 1, d), null); // sang ngày mới thi được
  assert.deepEqual(promoNghi([h('2026-12-05', 1, 59, false), h('2026-12-06', 1, 59, false), h(d, 1, 59, false)], 1, d), { ly: 'lien', n: 3 }); // vẫn trượt: mỗi ngày 1 lần
});

test('điểm phong độ Thách Đấu: trung bình 10 trận gần nhất', () => {
  assert.equal(pdOf([0.5, 0.7]), 600);
  assert.equal(pdOf([...Array(20).fill(0.2), ...Array(10).fill(0.9)]), 900);
  assert.equal(pdOf([]), 0);
});

test('máy chủ: máy học sinh không tự đổi được bậc, điểm, số trận (máy chủ chấm trận, lib/thi-dau.js)', () => {
  let d = sanitize(null, { lp: 0, matches: 0 }, acc, T0);
  d = sanitize(d, { ...d, tier: 3, lp: 400, matches: 9, shield: 5, tdh: [1, 1, 1], hist: [{ d: 30 }], pr: { n: 0 }, gct: { x: 7 } }, acc, T0 + 120000);
  assert.equal(d.tier, 0); assert.equal(d.lp, 0); assert.equal(d.matches, 0); assert.equal(d.shield, 0);
  assert.deepEqual(d.tdh, []); assert.equal(d.hist, undefined); assert.equal(d.gct, undefined);
  const old = { ...sanitize(null, { lp: 0 }, acc, T0), lp: 760, tier: 5, shield: 3, tdh: [0.5], season: 'Mùa cũ' };
  const s2 = sanitize(old, { ...old }, acc, T0 + 60000);
  assert.equal(s2.tier, 3); assert.equal(s2.lp, 350); assert.equal(s2.shield, 0); assert.deepEqual(s2.tdh, []);
  assert.deepEqual(s2.seasons.at(-1), { s: 'Mùa cũ', lp: 760, t: 5 });
});

test('trừ điểm câu sai: chọn bừa trung bình được 0 điểm và bị tụt hạng', () => {
  assert.deepEqual([10, 15, 20, 30].map(wrongPenalty), [3, 5, 7, 10]);
  // 40 câu mức 1 chọn bừa: đúng 10 câu, sai 30 câu
  const guess = 10 * 10 - 30 * wrongPenalty(10);
  assert.ok(guess <= 10);
  assert.ok(rankDelta({ score: Math.max(0, guess / 4), max: 115, correct: 2, n: 10, tier: 0 }).d < 0);
  // học sinh đúng 6/10 câu mức 1 vẫn được cộng ở Đồng
  const s6 = 6 * 10 - 4 * wrongPenalty(10);
  assert.ok(s6 / 115 >= rankTarget(0));
});

test('máy chủ: sang mùa mới tụt 2 bậc, gửi mùa cũ cũng không giữ được điểm', () => {
  const old = { ...sanitize(null, { lp: 0 }, acc, T0), lp: 650, season: 'Mùa HK1 2026–2027' };
  delete old.tier;                                                     // dữ liệu cũ chưa có bậc riêng: suy từ điểm (650 → Kim Cương)
  const d = sanitize(old, { ...old, lp: 650 }, acc, T0 + 60000);
  assert.equal(d.tier, 2); assert.equal(d.lp, 200);
  assert.equal(d.season, 'Mùa 1 (05/12–03/01)');
});
