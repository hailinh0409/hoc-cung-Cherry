// Đề ôn tập dạng cuộn, nộp bài mới biết điểm (thầy chốt 27/12/2026): client/de-cuon.js
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const R = f => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
const src = R('client/de-cuon.js'), app = R('client/app.js');

// Chạy phần lưu/khôi phục bài làm dở với kho giả
function moi(kho) {
  const store = { get: (k, d) => k in kho ? JSON.parse(kho[k]) : d, set: (k, v) => { kho[k] = JSON.stringify(v); }, del: k => { delete kho[k]; } };
  return new Function('store', 'ACC', 'G', 'rkDone', src + '\nreturn {cuonQs,cuonLuu,cuonDang};')(store, { id: 'hs' }, null, null);
}
function luu(kho, t, qs) {
  const store = { set: (k, v) => { kho[k] = JSON.stringify(v); } };
  new Function('store', 'ACC', 'G', 'rkDone', src + '\ncuonLuu();')(store, { id: 'hs' }, { cuon: 1, t, qs, giay0: 0, t0: Date.now() }, q => !!q._s.typed);
}

test('thoát ra vào lại: giữ đáp án và đúng bộ số của câu có tham số; câu thầy đã sửa làm lại từ đầu', () => {
  const kho = {}, t = { id: 'de1' };
  luu(kho, t, [{ key: 'a', stem: 'Tính 3·5', raw: { params: 1 }, ans: ['15'], _s: { typed: '15' } }, { key: 'b', stem: 'cũ', _s: { typed: '' } }]);
  const m = moi(kho);
  assert.equal(m.cuonDang(t), '1/2');
  const qs = m.cuonQs(t, [{ key: 'a', stem: 'Tính 8·5', raw: { params: 1 }, ans: ['40'] }, { key: 'c', stem: 'mới' }]);
  assert.equal(qs[0].stem, 'Tính 3·5'); assert.deepEqual(qs[0].ans, ['15']); assert.equal(qs[0]._s.typed, '15');
  assert.ok(qs[0].raw); assert.equal(qs[1].stem, 'mới'); assert.equal(qs[1]._s, undefined);
  assert.equal(m.cuonDang({ id: 'de2' }), '');
});

test('đề ôn tập đi vào dạng cuộn, trước khi nộp không chấm từng câu', () => {
  assert.match(app, /function startDe\([\s\S]{0,300}cuonMo\(t,qs\)\}/);
  assert.match(app, /if\(G&&G\.cuon\)return cuonThoat\(\)/);
  const lam = src.slice(src.indexOf('/* ---- làm bài ---- */'), src.indexOf('/* ---- nộp bài ---- */'));
  assert.doesNotMatch(lam, /recordQ|quaDung|rkGrade|q2Check/);
});
