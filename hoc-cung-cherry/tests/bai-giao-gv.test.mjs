// Theo dõi từng bài đã giao (client/gv-bai-giao.js, 30/12/2026): xếp nhóm học sinh, đúng/sai từng câu, chỉ có trong công cụ giáo viên.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { nextReview, redoResult, addDays } from '../lib/srs.js';

const R = p => readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const src = R('client/gv-bai-giao.js'), app = R('client/app.js');
const asgStatus = app.match(/function asgStatus[\s\S]*?\n[\s\S]*?\n[^\n]*overdue[^\n]*\n/)[0];
const T = { id: 'b1', title: 'Bài 1', trams: Array.from({ length: 5 }, (_, i) => ({ name: 'T' + i, qs: [{ key: 'a' + i }, { key: 'b' + i }] })) };
const ACCS = [{ id: '1', name: 'An', khoi: '7', mon: ['toan'] }, { id: '2', name: 'Bình', khoi: '7', mon: ['anh'] }, { id: '3', name: 'Chi', khoi: '8', mon: ['toan'] }, { id: '4', name: 'Dũng', khoi: '7' }];
const M = new Function('addDays', 'TOPICS', 'ACCS', 'PLAYERS', `const CHUYEN_TOAN='chuyen-toan',nMan=t=>t.trams.length,hasTram=()=>true,key=(t,i)=>t.id+'|'+i,asgMon=a=>a.mon,
  monOf=a=>a.mon&&a.mon.length?a.mon:['toan'];${asgStatus}${src};return {bgHs,bgPhan,bgCau,bgKq}`)(addDays, [T], ACCS, [{ id: '1', name: 'An', xp: 5 }]);
const D = '2026-12-20', a = { topicId: 'b1', khoi: '7', mon: 'toan', levels: 5, due: '2026-12-25T00:00:00.000Z' };

test('chỉ tính em đúng khối và học môn của bài, kể cả em chưa mở app', () => {
  assert.deepEqual(M.bgHs(a).map(x => x.name), ['An', 'Dũng']);
});

test('từng câu theo đúng dữ liệu app ghi (lib/srs.js)', () => {
  const ok = nextReview(null, true, D), sai = nextReview(null, false, D);
  const c = r => M.bgCau({ rev: { x: r } }, 'x');
  assert.equal(M.bgCau({}, 'x'), 0);
  assert.equal(c(ok), 1);
  assert.equal(c(sai), 3);
  assert.equal(c(redoResult(sai, true, addDays(D, 1))), 2);           // sửa bằng câu thay thế
  assert.equal(c(nextReview(sai, true, D)), 2);                       // làm lại chính câu đó đúng
  assert.equal(c(nextReview(ok, false, addDays(D, 3))), 3);           // đúng trước, sai sau
});

test('xếp nhóm: chưa làm, đang làm, xong, xong muộn', () => {
  const PH = M.bgPhan(a, T), kq = v => M.bgKq(a, T, v, PH), best = (n, t) => Object.fromEntries(Array.from({ length: n }, (_, i) => ['b1|' + i, { st: 0, s: 0, t }]));
  assert.equal(PH.length, 5);
  assert.equal(kq({}).nhom, 'chua');
  assert.equal(kq({ rev: { a0: nextReview(null, false, D) } }).nhom, 'dang'); // mới làm dở trạm 1
  assert.equal(kq({ best: best(3, '2026-12-22T00:00:00.000Z') }).nhom, 'dang');
  const x = kq({ best: best(5, '2026-12-26T00:00:00.000Z') });               // qua với 0 sao vẫn là xong
  assert.equal(x.nhom, 'xong'); assert.equal(x.s.late, true);
  assert.equal(M.bgPhan({ ...a, levels: 2 }, T).length, 2);
});

test('giao được cả bài có hơn 4 trạm; công cụ chỉ nằm trong gv.js', () => {
  assert.match(R('app/api/admin/assign/route.js'), /Math\.min\(20, Number\(b\.levels\)/);
  assert.ok(R('public/gv.js').includes('function bgMo(') && !R('public/app.html').includes('bgMo'));
});
