// Thi đấu chấm trên máy chủ (thầy chọn "Mức 1", 04/12/2026): lib/thi-dau.js, app/api/tran/*, lib/rank.js (chamCau, tinhTran, tinhPromo),
// lib/validate.js (máy học sinh không tự sửa điểm), client/app.js (gửi đáp án, nhận kết quả).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { moSqlite, dbSqlite } from '../lib/db/may.mjs';
import { parseBank } from '../lib/latex.js';
import { instantiate, seeded } from '../lib/params.js';
import { chamCau, tinhTran, RANK_PTS, RANK_BY_TIER, TIER_LP, PROMO_N, PROMO_MOI, RANK_DOWN, wrongPenalty } from '../lib/rank.js';
import { batDau, nopBai, TRE } from '../lib/thi-dau.js';
import { sanitize } from '../lib/validate.js';

const R = p => readFileSync(new URL('../' + p, import.meta.url), 'utf8');
// Bài mẫu: mức 1 có đủ 4 dạng (+ câu có tham số), mức 2 thêm câu, mức 4 có câu tự luận (không vào Thi đấu)
const cauEx = i => `\\begin{ex}\nCâu ${i}: chọn $${i}$.\n\\choice{$${i + 1}$}{\\True $${i}$}{$0$}{$-1$}\n\\end{ex}`;
const SRC = [
  '\\chude{Thử}', '\\man{1}{Một}',
  '\\begin{extf}', 'Xét.', '\\choiceTF{\\True $2>1$}{$1>2$}', '\\end{extf}',
  '\\begin{exfb}', '%@ a = ngaunhien(2, 9)', 'Tính ${{a}}+1$.', '\\shortans{{{a+1}}}', '\\end{exfb}',
  '\\begin{exmatch}', 'Nối', '\\pair{$1$}{một}\\pair{$2$}{hai}\\pair{$3$}{ba}', '\\end{exmatch}',
  ...Array.from({ length: 9 }, (_, i) => cauEx(i + 1)),
  '\\man{2}{Hai}', ...Array.from({ length: 6 }, (_, i) => cauEx(i + 20)),
  '\\man{3}{Ba}', ...Array.from({ length: 6 }, (_, i) => cauEx(i + 40))
].join('\n');

const B = parseBank(SRC);
const Q = B.levels.flatMap((l, li) => l.qs.map(q => ({ q, li })));
const theo = t => Q.find(x => x.q.type === t).q;

async function coSo({ tier = 0, lp = 0, pr, prh, rseen } = {}) {
  const sq = moSqlite(), db = dbSqlite(sq);
  await db.from('ltt_accounts').insert({ id: 'hs', role: 'student', name: 'An', secret_hash: 'x', khoi: '8' });
  await db.from('ltt_accounts').insert({ id: 'gv', role: 'teacher', name: 'Thầy', secret_hash: 'x' });
  await db.from('ltt_topics').insert({ id: 'u1', slug: 'k8-thu', title: 'Thử', grade: '8', status: 'published', source: SRC });
  await db.from('ltt_topics').insert({ id: 'u2', slug: 'k9-thu', title: 'Thử 9', grade: '9', status: 'published', source: SRC });
  const acc = { id: 'hs', role: 'student', name: 'An', khoi: '8' };
  const data = { ...sanitize(null, {}, acc, T0), tier, lp, ...(pr ? { pr } : {}), ...(prh ? { prh } : {}), ...(rseen ? { rseen } : {}) };
  await db.from('ltt_players').upsert({ account_id: 'hs', data });
  return { db, acc };
}
const T0 = Date.parse('2026-12-04T03:00:00Z');
// 10 câu cho bậc Đồng (8 mức 1 + 2 mức 2): tf, fb, match + 5 trắc nghiệm mức 1, 2 trắc nghiệm mức 2
const de10 = () => [...Q.filter(x => x.li === 0).slice(0, 8), ...Q.filter(x => x.li === 1).slice(0, 2)].map(x => ({ tid: 'k8-thu', key: x.q.key }));
// Đáp án đúng của câu đã dựng từ mầm
const dung = q => q.type === 'ex' ? q.opts.findIndex(o => o.ok) : q.type === 'extf' ? q.items.map(x => !!x.ok) : q.type === 'exfb' ? q.ans[0] : Object.fromEntries(q.pairs.map((_, i) => [i, i]));
const deTu = (st, ds) => ds.map((x, i) => instantiate(Q.find(y => y.q.key === x.key).q, seeded(st.seeds[i] >>> 0)));

test('chấm 4 dạng câu: trắc nghiệm, đúng/sai, trả lời ngắn (số viết kiểu khác), nối ý; chưa trả lời / sai dạng là null', () => {
  const ex = theo('ex'), tf = theo('extf'), fb = instantiate(theo('exfb'), seeded(7)), mt = theo('exmatch');
  assert.equal(chamCau(ex, ex.opts.findIndex(o => o.ok)), true);
  assert.equal(chamCau(ex, 0), false);
  assert.equal(chamCau(ex, 9), null); assert.equal(chamCau(ex, '1'), null);
  assert.equal(chamCau(tf, [true, false]), true); assert.equal(chamCau(tf, [true, true]), false); assert.equal(chamCau(tf, [true]), null);
  assert.equal(chamCau(fb, ' ' + fb.ans[0] + ' '), true); assert.equal(chamCau(fb, fb.ans[0] + '.0'), true);
  assert.equal(chamCau(fb, '999'), false); assert.equal(chamCau(fb, ''), null);
  assert.equal(chamCau(mt, { 0: 0, 1: 1, 2: 2 }), true); assert.equal(chamCau(mt, { 0: 1, 1: 0, 2: 2 }), false); assert.equal(chamCau(mt, { 0: 0 }), null);
  assert.equal(chamCau(ex, null), null);
});

test('mầm số: máy chủ và máy học sinh dựng ra đúng cùng một đề', () => {
  const q = theo('exfb');
  assert.equal(instantiate(q, seeded(12345)).stem, instantiate(q, seeded(12345)).stem);
  const de = new Set(Array.from({ length: 30 }, (_, i) => instantiate(q, seeded(i)).stem));
  assert.ok(de.size > 3, 'mầm khác cho số khác');
});

test('điểm trận khớp cách chấm cũ của máy học sinh', () => {
  const qs = [{ level: 0 }, { level: 0 }, { level: 1 }, { level: 3 }];
  const r = tinhTran({ qs, kq: [true, false, null, true], leftFrac: 0.5, P: { tier: 0, lp: 50 } });
  const tho = RANK_PTS[0] - wrongPenalty(RANK_PTS[0]) + RANK_PTS[3];
  assert.equal(r.sb, Math.round(tho * 0.15 * 0.5)); assert.equal(r.score, tho + r.sb); assert.equal(r.nOk, 2);
  assert.equal(r.lp, 50 + r.d);
  assert.equal(tinhTran({ qs, kq: [false, false, false, false], leftFrac: 1, P: { tier: 0, lp: 0 } }).score, 0, 'điểm trận không âm');
});

test('trận thật: bắt đầu → nộp đúng hết → máy chủ ghi điểm, số trận, lịch sử; nộp lại không cộng lần nữa', async () => {
  const { db, acc } = await coSo();
  const ds = de10(), st = await batDau(db, acc, { kind: 'rank', qs: ds }, T0);
  assert.equal(st.seeds.length, 10); assert.ok(st.tot >= 10 * 30);
  const de = deTu(st, st.qs);
  const r = await nopBai(db, acc, { id: st.id, ans: de.map(q => ({ k: 0, a: dung(q) })) }, T0 + 60000);
  assert.deepEqual(r.ok, Array(10).fill(true)); assert.equal(r.nOk, 10);
  assert.ok(r.d > 0 && r.sb > 0, 'đúng hết, nhanh: cộng điểm + thưởng thời gian');
  const { data } = await db.from('ltt_players').select('data,lp,tran').eq('account_id', 'hs').maybeSingle();
  assert.equal(data.data.lp, r.lp); assert.equal(data.lp, r.lp); assert.equal(data.data.matches, 1); assert.equal(data.tran, 1);
  assert.equal(data.data.hist.at(-1).d, r.d);
  const r2 = await nopBai(db, acc, { id: st.id, ans: [] }, T0 + 70000);
  assert.equal(r2.lp, r.lp);
  assert.equal((await db.from('ltt_players').select('data').eq('account_id', 'hs').maybeSingle()).data.data.matches, 1);
});

test('đổi số (k) để tránh đề cũ: máy chủ dựng lại đúng lần đổi đó', async () => {
  // các câu mức 1 khác đã gặp: máy chủ ưu tiên câu chưa gặp nên chắc chắn rút câu trả lời ngắn
  const dk = new Set(de10().map(x => x.key)), rseen = Object.fromEntries(Q.filter(x => x.li === 0 && !dk.has(x.q.key)).map(x => [x.q.key, '1|a']));
  const { db, acc } = await coSo({ rseen });
  const st = await batDau(db, acc, { kind: 'rank' }, T0);
  const i = st.qs.findIndex(x => x.key === theo('exfb').key);
  assert.ok(i >= 0);
  const ans = deTu(st, st.qs).map(q => ({ k: 0, a: dung(q) }));
  const q3 = instantiate(theo('exfb'), seeded((st.seeds[i] + 3) >>> 0));
  ans[i] = { k: 3, a: q3.ans[0] };
  const r = await nopBai(db, acc, { id: st.id, ans }, T0 + 60000);
  assert.equal(r.ok[i], true);
});

test('máy học sinh không tự sửa được điểm/bậc/số trận qua lưu tiến độ', async () => {
  const { db, acc } = await coSo();
  const st = await batDau(db, acc, { kind: 'rank', qs: de10() }, T0);
  const r = await nopBai(db, acc, { id: st.id, ans: [] }, T0 + 60000);
  const { data } = await db.from('ltt_players').select('data').eq('account_id', 'hs').maybeSingle();
  const n = sanitize(data.data, { ...data.data, lp: 999, tier: 7, matches: 50, shield: 5, hist: [], gct: { a: 7 } }, acc, T0 + 120000);
  assert.equal(n.lp, r.lp); assert.equal(n.tier, r.tier); assert.equal(n.matches, 1); assert.equal(n.hist.length, 1);
});

test('máy chủ rút đề: máy gửi câu lên cũng bị bỏ qua; đề đúng cơ cấu bậc, đúng khối, không trùng', async () => {
  const { db, acc } = await coSo({ tier: 5, lp: TIER_LP[5] });
  // Kim Cương: 5 câu mức 2 + 5 câu mức 3. Máy cố gửi toàn câu mức 1 đã thuộc: máy chủ không dùng
  assert.deepEqual(RANK_BY_TIER[5], [0, 5, 5, 0]);
  const st = await batDau(db, acc, { kind: 'rank', qs: de10() }, T0);
  const lv = new Map(Q.map(x => [x.q.key, x.li]));
  assert.deepEqual([0, 1, 2, 3].map(i => st.qs.filter(x => lv.get(x.key) === i).length), [0, 5, 5, 0]);
  assert.ok(st.qs.every(x => x.tid === 'k8-thu'), 'chỉ kho của khối em');
  assert.equal(new Set(st.qs.map(x => x.key)).size, 10);
  // kho của khối không đủ câu thì báo
  await db.from('ltt_topics').update({ status: 'draft' }).eq('slug', 'k8-thu');
  await assert.rejects(batDau(db, acc, { kind: 'rank' }, T0 + 1e7), /cần thêm chủ đề/);
});

test('hết giờ quá lâu thì bỏ đáp án; trận bỏ dở được chấm như không trả lời khi bắt đầu trận mới', async () => {
  const { db, acc } = await coSo({ lp: 50 });
  const ds = de10(), st = await batDau(db, acc, { kind: 'rank', qs: ds }, T0);
  const ans = deTu(st, st.qs).map(q => ({ k: 0, a: dung(q) }));
  const r = await nopBai(db, acc, { id: st.id, ans }, T0 + (st.tot + TRE + 5) * 1000);
  assert.equal(r.tre, true); assert.equal(r.nOk, 0); assert.ok(r.d < 0);
  const st2 = await batDau(db, acc, { kind: 'rank', qs: ds }, T0 + 1e7);
  await batDau(db, acc, { kind: 'rank', qs: ds }, T0 + 2e7); // bỏ trận st2 giữa chừng, bắt đầu trận khác
  const { data } = await db.from('ltt_tran').select('done,result').eq('id', st2.id).maybeSingle();
  assert.equal(data.done, 1); assert.equal(data.result.nOk, 0);
  assert.equal((await db.from('ltt_players').select('data').eq('account_id', 'hs').maybeSingle()).data.data.matches, 2);
});

test('bài kiểm tra thăng hạng: cần đầy thanh; đạt thì lên bậc, có khiên; thoát giữa chừng là chưa đạt; trượt liên tiếp/trượt nặng thì nghỉ đến mai', async () => {
  const { db, acc } = await coSo({ tier: 0, lp: 50 });
  const p12 = Q.filter(x => x.li <= 2).slice(0, PROMO_N).map(x => ({ tid: 'k8-thu', key: x.q.key }));
  await assert.rejects(batDau(db, acc, { kind: 'promo', qs: p12 }, T0), /điều kiện/);
  const c2 = await coSo({ tier: 0, lp: TIER_LP[1] });
  const st = await batDau(c2.db, c2.acc, { kind: 'promo', qs: p12 }, T0);
  const r = await nopBai(c2.db, c2.acc, { id: st.id, ans: deTu(st, st.qs).map(q => ({ k: 0, a: dung(q) })) }, T0 + 60000);
  assert.equal(r.pass, true); assert.equal(r.tier, 1); assert.equal(r.shield, 5); assert.equal(r.moiBac, true);
  const c3 = await coSo({ tier: 0, lp: TIER_LP[1] + 10 });
  const s3 = await batDau(c3.db, c3.acc, { kind: 'promo', qs: p12 }, T0);
  const r3 = await nopBai(c3.db, c3.acc, { id: s3.id, ans: deTu(s3, s3.qs).map(q => ({ k: 0, a: dung(q) })), quit: true }, T0 + 60000);
  assert.equal(r3.pass, false); assert.equal(r3.lp, TIER_LP[1] - 20); // thanh đầy (tối đa mốc bậc trên) lùi 20
  // bỏ trần 2 lần/ngày: đã thi 2 lần hôm nay vẫn được thi; trượt 2 lần liên tiếp hoặc trượt nặng thì nghỉ đến mai
  const hom = '2026-12-04T01:00:00Z', qua = '2026-12-03T01:00:00Z';
  const c4 = await coSo({ tier: 0, lp: TIER_LP[1], pr: { d: '2026-12-04', n: 2 }, prh: [{ at: hom, to: 1, pc: 50, ok: false }] });
  await batDau(c4.db, c4.acc, { kind: 'promo', qs: p12 }, T0);
  const c5 = await coSo({ tier: 0, lp: TIER_LP[1], prh: [{ at: qua, to: 1, pc: 55, ok: false }, { at: hom, to: 1, pc: 55, ok: false }] });
  await assert.rejects(batDau(c5.db, c5.acc, { kind: 'promo', qs: p12 }, T0), /trượt 2 lần liên tiếp/);
  const c6 = await coSo({ tier: 0, lp: TIER_LP[1], prh: [{ at: hom, to: 1, pc: 40, ok: false }] });
  await assert.rejects(batDau(c6.db, c6.acc, { kind: 'promo', qs: p12 }, T0), /thiếu nhiều/);
  const c7 = await coSo({ tier: 0, lp: TIER_LP[1], prh: [{ at: qua, to: 1, pc: 40, ok: false }] }); // trượt nặng hôm qua: hôm nay thi được
  await batDau(c7.db, c7.acc, { kind: 'promo', qs: p12 }, T0);
});

test('giáo viên chơi thử: chấm như thật, không ghi hồ sơ', async () => {
  const { db } = await coSo();
  const gv = { id: 'gv', role: 'teacher', name: 'Thầy', khoi: null };
  const ds = de10(), st = await batDau(db, gv, { kind: 'rank', qs: ds, khoi: '8', P: { tier: 0, lp: 0 } }, T0);
  const r = await nopBai(db, gv, { id: st.id, ans: deTu(st, st.qs).map(q => ({ k: 0, a: dung(q) })) }, T0 + 60000);
  assert.equal(r.nOk, 10);
  assert.equal((await db.from('ltt_players').select('account_id').eq('account_id', 'gv').maybeSingle()).data, null);
});

test('máy học sinh: bấm Bắt đầu mới lấy mầm số, nộp bài gửi đáp án và dùng kết quả máy chủ', () => {
  const app = R('client/app.js');
  assert.match(app, /api\('\/api\/tran\/start'/);
  assert.match(app, /api\('\/api\/tran\/submit'/);
  assert.match(app, /seeded\(\(seed\+k\)>>>0\)/);
  assert.match(app, /if\(G\.mode==='rank'&&TRAN_MC\(\)&&!G\.sv\)\{pauseTimer\(\);return tranKetQua\(\)\}/);
  // api khai báo sau (client/real.js): chỉ hỏi lúc dùng, không hỏi lúc tải app (lỗi 04/12: "Cannot access 'api' before initialization")
  assert.match(app, /const TRAN_MC=\(\)=>\{try\{return typeof api==='function'\}catch\(e\)\{return false\}\};/);
  assert.ok(!/const RANK_TIME=/.test(app), 'hằng số Thi đấu nằm ở lib/rank.js (dùng chung máy chủ)');
});

test('đang xem lại bài làm Thi đấu: tự làm mới (đồng bộ 60 giây) không nhảy sang Làm lại câu sai', () => {
  const app = R('client/app.js');
  assert.match(R('client/xem-lai.js'), /async function rvXem\(\)\{const L=rankLast\(\);if\(!L\)return ranked\(\);redoRv=true;show\('redo'\);/);
  assert.match(app, /function redo\(\)\{redoRv=false;show\('redo'\);/);
  assert.match(app, /else if\(on==='redo'&&!redoRv\)redo\(\);/);
});

// Kho cạn (thầy chốt 05/12/2026): câu tham số đã gặp mà đổi số thì vẫn tính; trận ít câu mới cộng/trừ theo tỉ lệ;
// trận toàn câu cũ không tính vào số trận; bài kiểm tra thăng hạng cần ít nhất PROMO_MOI câu mới.
const daGapHet = (tru = []) => Object.fromEntries(Q.filter(x => !tru.includes(x.q.key)).map(x => [x.q.key, '1|' + 'a']));
const hs1 = async db => (await db.from('ltt_players').select('data').eq('account_id', 'hs').maybeSingle()).data.data;

test('câu có tham số đã gặp, đổi số rồi: vẫn tính điểm; ra đúng đề cũ thì không tính', async () => {
  const fb = theo('exfb');
  const { db, acc } = await coSo({ rseen: daGapHet() });
  const st = await batDau(db, acc, { kind: 'rank' }, T0);
  const i = st.qs.findIndex(x => x.key === fb.key);
  assert.ok(i >= 0, 'câu tham số được ưu tiên rút trước câu cố định đã gặp');
  const de = deTu(st, st.qs), ans = de.map(q => ({ k: 0, a: dung(q) }));
  const r = await nopBai(db, acc, { id: st.id, ans }, T0 + 60000);
  assert.equal(r.n, 1); assert.equal(r.cu[i], false); assert.equal(r.cu.filter(Boolean).length, 9);
  assert.deepEqual(r.he, [1, 10]);
  // lần sau: máy chủ ghi mã đề của lần này; nếu máy ra lại đúng đề đó (k = 0 với cùng mầm) thì không tính
  const st2 = await batDau(db, acc, { kind: 'rank' }, T0 + 100000);
  const j = st2.qs.findIndex(x => x.key === fb.key);
  const T = (await db.from('ltt_tran').select('qs').eq('id', st2.id).maybeSingle()).data.qs;
  const P = await hs1(db), cuH = String(P.rseen[fb.key]).split('|')[1];
  assert.ok(Array.isArray(T[j].cuH) && T[j].cuH.includes(cuH)); assert.ok(!T[j].cu);
  await db.from('ltt_tran').update({ qs: T.map((x, n) => n === j ? { ...x, seed: st.seeds[i] } : x) }).eq('id', st2.id);
  const r2 = await nopBai(db, acc, { id: st2.id, ans: [] }, T0 + 160000);
  assert.equal(r2.khongTinh, true); assert.equal(r2.cu[j], true);
});

test('câu sai có tham số: trận sau ra lại (Làm lại), tránh đề đã sai; mọi trận cộng lượt (thầy chốt 05/12/2026)', async () => {
  const fb = theo('exfb');
  const { db, acc } = await coSo({ rseen: daGapHet([theo('exfb').key]) }); // câu tham số là câu duy nhất chưa gặp: chắc chắn được rút
  const st = await batDau(db, acc, { kind: 'rank' }, T0);
  const i = st.qs.findIndex(x => x.key === fb.key);
  assert.ok(i >= 0);
  const de = deTu(st, st.qs), ans = de.map((q, n) => ({ k: 0, a: n === i ? '-12345' : dung(q) }));
  const r = await nopBai(db, acc, { id: st.id, ans }, T0 + 60000);
  assert.equal(r.tl, 1); assert.ok(r.rs && r.rs[fb.key], 'trả về dòng câu đã gặp vừa đổi');
  const P = await hs1(db), g = String(P.rseen[fb.key]).split('|');
  assert.equal(g[2], '0'); assert.equal(g[3], g[1]);
  const st2 = await batDau(db, acc, { kind: 'rank' }, T0 + 100000);
  const j = st2.qs.findIndex(x => x.key === fb.key);
  assert.ok(j >= 0, 'câu sai ra lại ở trận sau'); assert.equal(st2.qs[j].lai, 1, "câu có tham số: Làm lại"); assert.ok(st2.qs[j].cuH.includes(g[1]));
  // trận không tính (toàn câu đã gặp) vẫn cộng lượt
  const r2 = await nopBai(db, acc, { id: st2.id, ans: [] }, T0 + 160000);
  assert.equal(r2.tl, r.tl + 1);
});

test('trận ít câu mới: điểm cộng/trừ theo tỉ lệ câu mới', () => {
  const qs = Array.from({ length: 10 }, () => ({ level: 0 })), kq = Array(10).fill(true);
  const du = tinhTran({ qs, kq, leftFrac: 0.5, P: { tier: 0, lp: 50 } });
  const it = tinhTran({ qs, kq, leftFrac: 0.5, P: { tier: 0, lp: 50 }, he: 0.2 });
  assert.equal(it.d, Math.round(du.d * 0.2)); assert.ok(it.d < du.d);
  const sai = tinhTran({ qs, kq: Array(10).fill(false), leftFrac: 0, P: { tier: 0, lp: 50 }, he: 0.2 });
  assert.equal(sai.d, -Math.round(RANK_DOWN * 0.2));
});

test('trận toàn câu đã gặp không tính vào số trận', async () => {
  const { db, acc } = await coSo({ rseen: daGapHet() });
  const st = await batDau(db, acc, { kind: 'rank' }, T0);
  // câu tham số (nếu có) cho ra đúng đề cũ: giả bằng cách ghi mã đề cũ = đề của trận
  const T = (await db.from('ltt_tran').select('qs').eq('id', st.id).maybeSingle()).data.qs;
  await db.from('ltt_tran').update({ qs: T.map(x => x.cuH != null ? { ...x, cuH: undefined, cu: 1 } : x) }).eq('id', st.id);
  const r = await nopBai(db, acc, { id: st.id, ans: [] }, T0 + 60000);
  assert.equal(r.khongTinh, true); assert.equal(r.matches, 0);
  assert.equal((await hs1(db)).matches, 0);
});

test('bài kiểm tra thăng hạng cần đủ câu mới', async () => {
  const { db, acc } = await coSo({ lp: TIER_LP[1], rseen: daGapHet() });
  await assert.rejects(batDau(db, acc, { kind: 'promo' }, T0), new RegExp(`đủ ${PROMO_MOI} câu mới`));
  assert.equal((await db.from('ltt_tran').select('id')).data.length, 0, 'không ghi trận, không tính lượt thi');
  const { db: db2, acc: a2 } = await coSo({ lp: TIER_LP[1] });
  const st = await batDau(db2, a2, { kind: 'promo' }, T0);
  assert.equal(st.qs.length, PROMO_N);
});

// Thách Đấu (thầy chốt 15/12/2026): điểm phong độ theo tỉ lệ CÂU ĐÚNG, không theo điểm trận (mức câu, trừ câu sai, thưởng thời gian)
test('Thách Đấu: phong độ ghi tỉ lệ câu đúng của trận', () => {
  const qs = [0, 0, 1, 3].map(l => ({ type: 'ex', level: l }));
  const r = tinhTran({ qs, kq: [true, false, true, null], leftFrac: 1, P: { tier: TIER_LP.length - 1, lp: 1250, tdh: [0.9] } });
  assert.deepEqual(r.tdh, [0.9, 0.5], '2/4 câu đúng → 0,5 dù có thưởng thời gian');
  const thap = tinhTran({ qs, kq: [true, true, true, true], leftFrac: 0, P: { tier: 3, lp: 400, tdh: [] } });
  assert.deepEqual(thap.tdh, [], 'dưới Thách Đấu không ghi phong độ');
});

// Thách Đấu (thầy chốt 15/12/2026): trận thoát giữa chừng không tính; tụt khi phong độ dưới 700 từ 5 trận
test('Thách Đấu: trận thoát không tính, phong độ thấp mới tụt', async () => {
  const { pdOf, sauTran, TOP, PD_TUT } = await import('../lib/rank.js');
  const qs = Array.from({ length: 10 }, () => ({ type: 'ex', level: 2 }));
  const P = { tier: TOP, lp: 1200, shield: 0, tdh: [0.8, 0.8, 0.8, 0.8] };
  const th = tinhTran({ qs, kq: Array(10).fill(null), leftFrac: 0, P, thoat: true });
  assert.deepEqual([th.tier, th.lp, th.tdh], [TOP, 1200, [0.8, 0.8, 0.8, 0.8]], 'thoát: không vào phong độ, không đổi bậc');
  const du = tinhTran({ qs, kq: Array(10).fill(null), leftFrac: 0, P: { ...P, tdh: [1, 1, 1, 1] } });
  assert.deepEqual([du.tier, du.tdh], [TOP, [1, 1, 1, 1, 0]], 'nộp đủ mà 0 câu đúng thì vẫn tính');
  const kem = sauTran({ tier: TOP, lp: 1250, shield: 0, tdh: [0.6, 0.6, 0.6, 0.6] }, 5, 6, 10);
  assert.ok(pdOf([0.6, 0.6, 0.6, 0.6, 0.6]) < PD_TUT);
  assert.deepEqual([kem.tier, kem.down, kem.tdh], [TOP - 1, true, []], 'phong độ dưới 700 từ 5 trận thì tụt');
  assert.equal(sauTran({ tier: TOP, lp: 1200, shield: 0, tdh: [0.5] }, -20, 5, 10).tier, TOP, 'mới 2 trận chưa xét tụt');
});

test('Câu nối có hai vế phải trùng chữ: nối thẻ nào cũng đúng (02/01/2027)', () => {
  const q = { type: 'exmatch', pairs: [['tall', 'short'], ['long', 'short'], ['big', 'small']] };
  assert.equal(chamCau(q, { 0: 1, 1: 0, 2: 2 }), true);
  assert.equal(chamCau(q, { 0: 0, 1: 2, 2: 1 }), false);
  assert.equal(chamCau(q, { 0: 9, 1: 0, 2: 2 }), false);
});
