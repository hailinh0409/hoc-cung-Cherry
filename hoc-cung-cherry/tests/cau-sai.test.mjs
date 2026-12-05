import test from 'node:test';
import assert from 'node:assert/strict';
import { nextReview, redoResult, tdSai, tdChon, TD_MOI_TRAN } from '../lib/srs.js';

// Thầy chốt 28/11/2026: làm lại câu sai bằng câu thay thế, đúng 1 lần là xong;
// làm đúng lại CHÍNH câu đã sai ở bản đồ / đề ôn tập không gạch khỏi sổ (có thể chỉ nhớ đáp án).
test('câu sai vào sổ; làm đúng lại chính câu đó không ra khỏi sổ', () => {
  const w = nextReview(null, false, '2026-11-28');
  assert.equal(w.in_notebook, true);
  assert.equal(w.due, '2026-11-29');
  const a = nextReview(w, true, '2026-11-29');
  assert.equal(a.in_notebook, true);
  const b = nextReview({ ...a, last_ok: '2026-11-29' }, true, '2026-11-30');
  assert.equal(b.in_notebook, true);
});

test('làm lại câu sai: đúng 1 lần là ra khỏi sổ; sai thì ở lại và lùi 1 ngày', () => {
  const w = nextReview(null, false, '2026-11-28');
  const ok = redoResult(w, true, '2026-11-28');
  assert.equal(ok.in_notebook, false);
  assert.equal(ok.last_ok, '2026-11-28');
  const no = redoResult(w, false, '2026-11-28');
  assert.equal(no.in_notebook, true);
  assert.equal(no.due, '2026-11-29');
  assert.equal(no.wrong_count, 2);
});

test('câu không ở sổ vẫn theo lịch ôn cũ', () => {
  const a = nextReview(null, true, '2026-11-28');
  assert.equal(a.in_notebook, false);
  const b = nextReview(a, true, '2026-11-29');
  assert.equal(b.box, 2);
  assert.equal(b.in_notebook, false);
});

// Thầy chốt 05/12/2026: câu sai Thi đấu vào Câu sai, tối đa 3 câu/trận (mức cao trước), câu bỏ trống tính sai
test('câu sai Thi đấu: tối đa 3 câu một trận, ưu tiên mức cao, bỏ qua câu đang ở sổ và chương không có bài Bản đồ', () => {
  const ws = [{ key: 'a', level: 0, tid: 'k1' }, { key: 'b', level: 3, tid: 'k1' }, { key: 'c', level: 2, tid: 'k1' },
    { key: 'd', level: 1, tid: 'k1' }, { key: 'e', level: 3, tid: 'k1' }, { key: 'x', level: 3, tid: 'kx' }];
  const rev = { e: { in_notebook: true, wrong_count: 1 }, d: { in_notebook: false, last_ok: '2026-12-01', wrong_count: 2 } };
  const out = tdSai(ws, rev, q => (q.tid === 'kx' ? null : 4), '2026-12-05');
  assert.equal(TD_MOI_TRAN, 3);
  assert.deepEqual(Object.keys(out).sort(), ['b', 'c', 'd']);
  assert.equal(out.b.td, 1);
  assert.equal(out.b.ch, 4);
  assert.equal(out.b.in_notebook, true);
  assert.equal(out.d.wrong_count, 3);
  assert.equal(out.d.last_ok, '2026-12-01');
  // gạch được bằng redoResult như câu sai thường
  assert.equal(redoResult(out.b, true, '2026-12-05').in_notebook, false);
});

test('câu thay thế cho câu sai Thi đấu: câu chưa gặp trước, mức gần nhất, mức cao hơn trước mức thấp hơn', () => {
  const c = [{ id: 1, li: 0, h: 0 }, { id: 2, li: 2, h: 1 }, { id: 3, li: 3, h: 0 }, { id: 4, li: 1, h: 0 }];
  assert.equal(tdChon(c, 2).id, 3);
  assert.equal(tdChon(c, 0).id, 1);
  assert.equal(tdChon([{ id: 5, li: 1, h: 2 }, { id: 6, li: 0, h: 1 }], 1).id, 6);
  assert.equal(tdChon([], 1), null);
});
