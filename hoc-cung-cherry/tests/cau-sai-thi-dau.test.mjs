// Câu sai Thi đấu làm lại với số mới, câu đúng nghỉ 20 lượt (thầy chốt 05/12/2026, docs/thi-dau/luat.md mục 1):
// lib/rank.js (docGap, hangDon), lib/rut-de.js (rutDon), lib/thi-dau.js (ghiDaGap), lib/validate.js (tl, xoá rseen khi sang mùa).
import test from 'node:test';
import assert from 'node:assert/strict';
import { docGap, viGap, hangDon, tlOf, deTranh, LUOT_NGHI, LAI_MOI_TRAN } from '../lib/rank.js';
import { rutDon } from '../lib/rut-de.js';
import { ghiDaGap } from '../lib/thi-dau.js';
import { sanitize } from '../lib/validate.js';

// Kho giả: bài A (mức 1: 6 câu cố định a0..a5, 4 câu tham số p0..p3), bài B (mức 1: 6 câu cố định b0..b5)
const cau = (tid, key, params = false, li = 0) => ({ q: { key, type: 'ex', params: params ? 1 : null }, tid, li });
const KHO = () => {
  const l0 = [
    ...Array.from({ length: 6 }, (_, i) => cau('A', 'a' + i)),
    ...Array.from({ length: 4 }, (_, i) => cau('A', 'p' + i, true)),
    ...Array.from({ length: 6 }, (_, i) => cau('B', 'b' + i)),
  ];
  return { m: 0, all: [l0, [], [], []], rec: [[], [], [], []], old: [[], [], [], []] };
};
const W = [4, 0, 0, 0];
const keys = ds => ds.map(x => x.key);

test('dạng ghi câu đã gặp: dạng cũ coi như đã đúng; ghi đúng/sai và mã đề đã sai', () => {
  assert.deepEqual(docGap('7|abc'), { m: 7, h: 'abc', ok: true, sai: [] });
  assert.deepEqual(docGap('3|x|0|x,y'), { m: 3, h: 'x', ok: false, sai: ['x', 'y'] });
  assert.equal(viGap({ m: 3, h: 'x', ok: false, sai: ['a', 'b', 'c', 'd'] }), '3|x|0|b,c,d');
  assert.equal(viGap({ m: 3, h: 'x', ok: true, sai: [] }), '3|x|1');
  assert.deepEqual(deTranh('3|x|1|y'), ['x', 'y']);
  assert.equal(tlOf({ matches: 5 }), 5); assert.equal(tlOf({ matches: 5, tl: 9 }), 9);
});

test('hạng câu: đang sai có tham số lên trước; đã đúng nghỉ đủ 20 lượt trước chưa nghỉ đủ; cố định đã đúng gần cuối', () => {
  assert.ok(hangDon(true, '1|h|0', 2) < 0);
  assert.equal(hangDon(true, null, 2), 0);
  assert.ok(hangDon(true, `0|h|1`, LUOT_NGHI) < hangDon(true, `0|h|1`, LUOT_NGHI - 1));
  assert.ok(hangDon(true, `0|h|1`, 1) < hangDon(false, '0|h|1', 1));
  assert.ok(hangDon(false, '0|h|1', 1) < hangDon(false, '0|h|0', 1));
});

test('rút đề: câu đang sai có tham số ra trước (nhãn Làm lại), tối đa 3 câu mỗi trận', () => {
  const rs = { p0: '0|h0|0|h0', p1: '0|h1|0|h1', p2: '0|h2|0|h2', p3: '0|h3|0|h3' };
  const ds = rutDon(KHO(), W, rs, 1);
  const lai = ds.filter(x => x.lai).map(x => x.key);
  assert.equal(lai.length, LAI_MOI_TRAN);
  assert.ok(lai.every(k => /^p/.test(k)));
  assert.equal(ds.length, 4);
});

test('rút đề: câu đúng có tham số không ra trong 20 lượt khi còn câu mới; nghỉ đủ thì ra (tính điểm)', () => {
  const rs = { p0: '0|h|1', p1: '0|h|1', p2: '0|h|1', p3: '0|h|1' };
  for (let n = 0; n < 20; n++) assert.ok(!keys(rutDon(KHO(), W, rs, LUOT_NGHI - 1)).some(k => /^p/.test(k)));
  // mọi câu cố định đã đúng: câu tham số nghỉ đủ ra trước câu cố định
  const het = { ...rs, ...Object.fromEntries(['a0', 'a1', 'a2', 'a3', 'a4', 'a5', 'b0', 'b1', 'b2', 'b3', 'b4', 'b5'].map(k => [k, '0|z|1'])) };
  assert.deepEqual(keys(rutDon(KHO(), W, het, LUOT_NGHI)).sort(), ['p0', 'p1', 'p2', 'p3']);
  // chưa nghỉ đủ nhưng kho cạn: câu tham số vẫn ra trước câu cố định đã đúng (vẫn tính điểm)
  assert.deepEqual(keys(rutDon(KHO(), W, het, 3)).sort(), ['p0', 'p1', 'p2', 'p3']);
});

test('rút đề: câu cố định đang sai không ra lại; câu chưa gặp cùng bài, cùng mức thay vào (ghi câu gốc), mỗi câu gốc 1 câu thay', () => {
  const rs = { b0: '0|h|0|h' };
  for (let n = 0; n < 20; n++) {
    const ds = rutDon(KHO(), W, rs, 1), thay = ds.filter(x => x.of);
    assert.ok(!keys(ds).includes('b0'));
    assert.equal(thay.length, 1); assert.equal(thay[0].of, 'b0'); assert.ok(/^b/.test(thay[0].key)); assert.equal(thay[0].lai, 1);
  }
});

test('ghi câu đã gặp sau trận: sai thì ghi mã đề vào danh sách tránh; câu thay xong thì câu gốc coi như xong', () => {
  let r = ghiDaGap({}, 4, [{ key: 'p0', stem: 'Tính 2+1', ok: false }, { key: 'a0', stem: 'Câu a0', ok: true }]);
  const g = docGap(r.p0);
  assert.equal(g.m, 4); assert.equal(g.ok, false); assert.deepEqual(g.sai, [g.h]);
  assert.equal(docGap(r.a0).ok, true);
  r = ghiDaGap(r, 5, [{ key: 'p0', stem: 'Tính 7+1', ok: true }]);
  assert.equal(docGap(r.p0).ok, true); assert.equal(docGap(r.p0).sai.length, 1, 'đúng rồi vẫn nhớ đề đã sai');
  r = ghiDaGap({ b0: '1|h|0|h' }, 6, [{ key: 'b3', stem: 'Câu b3', ok: false, of: 'b0' }]);
  assert.equal(docGap(r.b0).ok, true); assert.equal(docGap(r.b3).ok, false);
});

test('máy chủ giữ bộ đếm lượt trận (máy em không sửa được); sang mùa mới xoá dấu câu đã gặp', () => {
  const acc = { id: 'hs', role: 'student', name: 'An', khoi: '8' }, now = Date.parse('2026-12-10T03:00:00Z');
  const o = { ...sanitize(null, {}, acc, now), tl: 7, rseen: { a: '1|x|1' } };
  const n = sanitize(o, { tl: 99, rseen: {} }, acc, now + 1000);
  assert.equal(n.tl, 7); assert.deepEqual(n.rseen, { a: '1|x|1' });
  const moi = sanitize(o, {}, acc, Date.parse('2027-01-10T03:00:00Z'));
  assert.equal(moi.rseen, undefined); assert.equal(moi.tl, 7);
});

// Thầy chốt 22/12/2026: em bậc cao hết câu khó mới thì gặp lại câu khó đổi số, không bị kéo xuống câu dễ rồi bị chặn "Đề quá dễ".
test('rút đề bậc cao: hết câu khó mới thì lấy lại câu có tham số cùng mức trước khi hạ mức, đủ điểm đề', () => {
  const kho = (tid, n) => n.map((k, li) => Array.from({ length: k }, (_, i) => cau(tid, `${tid}${li}_${i}`, i % 4 !== 0, li)));
  const rec = kho('R', [12, 12, 8, 6]), old = kho('O', [12, 12, 8, 6]), all = rec.map((a, i) => [...a, ...old[i]]);
  const R = { m: 2, all, rec, old }, muc = new Map(all.flat().map(x => [x.q.key, x.li])), diem = [10, 15, 20, 30];
  // đã gặp hết câu mức 3, 4; câu mức 1, 2 còn mới
  const rs = Object.fromEntries([...all[2], ...all[3]].map(x => [x.q.key, '0|h|1']));
  for (let n = 0; n < 20; n++) {
    const ds = rutDon(R, [0, 0, 6, 4], rs, 1);
    assert.deepEqual(ds.map(x => muc.get(x.key)), [2, 2, 2, 2, 2, 2, 3, 3, 3, 3]);
    assert.ok(ds.every(x => !/_[048]$/.test(x.key)), 'chỉ câu có tham số');
  }
  // đánh liên tiếp nhiều trận: đề luôn đủ 10 câu, không trùng, không dưới 80% điểm chuẩn của bậc
  for (const w of [[0, 5, 5, 0], [0, 3, 5, 2], [0, 0, 6, 4]]) {
    const chuan = w.reduce((s, k, i) => s + k * diem[i], 0), gap = {};
    for (let l = 0; l < 40; l++) {
      const ds = rutDon(R, w, gap, l);
      assert.equal(new Set(ds.map(x => x.key)).size, 10);
      assert.ok(ds.reduce((s, x) => s + diem[muc.get(x.key)], 0) >= 0.8 * chuan, `trận ${l + 1}`);
      ds.forEach((x, i) => { gap[x.key] = `${l}|h|${(l + i) % 5 ? 1 : 0}`; });
    }
  }
});
