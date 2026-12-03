// Chống bấm bừa ở trạm (thầy chốt 02/12/2026): 4 câu lấy sao, chỉ tính câu đúng ngay lần đầu, chưa đủ ★ thì chưa qua;
// bấm Kiểm tra quá nhanh thì chưa chấm; làm từ 3 lượt chưa qua thì thầy thấy trong "Em cần giúp" và mở trạm hộ.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { saoThang, SAO_NHANH_MS } from '../client/chat.js';
import { sanitize } from '../lib/validate.js';

const R = p => readFileSync(new URL('../' + p, import.meta.url), 'utf8');

test('thang sao: 4 câu → 4/4 ★★★, 3/4 ★★, 2/4 ★ (qua), dưới 2 chưa qua; trạm ít câu vẫn hợp lý', () => {
  assert.deepEqual([0, 1, 2, 3, 4].map(k => saoThang(k, 4)), [0, 0, 1, 2, 3]);
  assert.deepEqual([0, 1, 2, 3].map(k => saoThang(k, 3)), [0, 0, 2, 3]);
  assert.deepEqual([0, 1, 2].map(k => saoThang(k, 2)), [0, 1, 3]);
  assert.equal(saoThang(0, 0), 0);
});

test('bấm bừa khó qua trạm: 4 câu chọn 1 trong 4 thì qua khoảng 26%, có một câu điền số thì khoảng 16%', () => {
  // xác suất đúng ngay lần đầu từng câu khi đoán: câu 4 phương án 1/4, câu điền số coi như 0
  const qua = ps => { let d = [1]; for (const p of ps) { const n = Array(d.length + 1).fill(0); d.forEach((x, k) => { n[k] += x * (1 - p); n[k + 1] += x * p; }); d = n; }
    return d.reduce((s, x, k) => s + (saoThang(k, ps.length) ? x : 0), 0); };
  assert.ok(qua([0.25, 0.25, 0.25, 0.25]) < 0.27);
  assert.ok(qua([0.25, 0.25, 0.25, 0]) < 0.16);
  // em hiểu khoảng 60% bài vẫn qua dễ
  assert.ok(qua([0.6, 0.6, 0.6, 0.6]) > 0.8);
});

test('trạm: 4 câu lấy sao, có câu điền số nếu trạm có; chưa đủ sao thì làm lượt mới, không còn qua với 0 sao', () => {
  const tram = R('client/tram.js'), app = R('client/app.js');
  assert.match(tram, /const TRAM_SAO_N=4;/);
  assert.match(tram, /if\(!pick\.some\(fbTot\)\)/);
  assert.match(tram, /label:!qua\?\(hocLai\?'Học lại trạm':'Làm lượt mới'\)/);
  assert.doesNotMatch(tram, /P\.tq\[key\(t,i\)\]=vnDay\(\)/, 'không ghi "qua với 0 sao" nữa');
  assert.match(tram, /lan=P\.fails\[k\]=\(P\.fails\[k\]\|\|0\)\+1/);
  assert.match(app, /const quaOf=\(t,i\)=>bestOf\(t,i\)>0\|\|!!\(P&&P\.tq&&P\.tq\[key\(t,i\)\]\)\|\|!!\(P&&P\.mo&&P\.mo\[key\(t,i\)\]\)\|\|/);
});

test('bấm Kiểm tra quá nhanh thì chưa chấm, nhắc đọc đề', () => {
  assert.equal(SAO_NHANH_MS, 3000);
  const chat = R('client/chat.js');
  assert.match(chat, /if \(open && !st\.t0\) st\.t0 = Date\.now\(\);/);
  assert.match(chat, /if \(st\.t0 && Date\.now\(\) - st\.t0 < SAO_NHANH_MS\) \{\s+st\.nhanh = true;/);
  assert.match(chat, /'Đọc kĩ đề đã nhé!'/);
  // kiểm tra nhanh nằm trước khi chấm
  assert.ok(chat.indexOf('st.t0 && Date.now() - st.t0 < SAO_NHANH_MS') < chat.indexOf('const graded = saoGrade(q, st);'));
});

test('trạm thầy mở hộ (P.mo): chỉ giáo viên ghi; học sinh gửi lên thì bỏ, mất trường cũng không mất', () => {
  const acc = { id: 'hs1', name: 'An', khoi: '8' };
  assert.equal(sanitize({}, { mo: { 'soan-k8-b1|1': '2026-12-02' } }, acc).mo, undefined, 'học sinh tự mở');
  assert.deepEqual(sanitize({ mo: { 'a|0': '2026-12-01' } }, { mo: { 'b|1': 'x' } }, acc).mo, { 'a|0': '2026-12-01' });
  assert.deepEqual(sanitize({ mo: { 'a|0': '2026-12-01' } }, { xp: 0 }, acc).mo, { 'a|0': '2026-12-01' });
  const route = R('app/api/admin/accounts/route.js');
  assert.match(route, /if \(b\.action === 'motram'\)/);
  assert.match(route, /needTeacher/);
  const gv = R('client/gv.js');
  assert.match(gv, /data-motram=/);
  assert.match(gv, /for\(const \[k,n\] of Object\.entries\(v\.fails\|\|\{\}\)\)if\(n>=3\)add\(v,k,\{lan:n\}\)/);
});

test('k8-b1 (bài mẫu): mỗi trạm 8 câu lấy sao, ít nhất 2 câu điền số có tham số; câu điền số ưu tiên câu đổi số hoặc chưa gặp', async () => {
  const { parseBank } = await import('../lib/latex.js');
  const P = parseBank(R('ngan-hang/tram/lop8/k8-b1.tex'));
  assert.deepEqual(P.errors, []);
  const ts = q => !!(q.params && Object.keys(q.params).length);
  for (const [i, t] of P.trams.entries()) {
    assert.equal(t.qs.length, 8, 'trạm ' + (i + 1));
    assert.ok(t.qs.filter(q => q.type === 'exfb' && ts(q)).length >= 2, 'trạm ' + (i + 1));
  }
  assert.match(R('client/tram.js'), /fbTot=k=>tr\.qs\[k\]\.type==='exfb'&&\(coTS\(k\)\|\|!seen\.includes\(k\)\)/);
});

test('chưa qua trạm: lần 1 "Làm lượt mới" (phụ: Học lại trạm), từ lần 2 "Học lại trạm" (phụ: Làm lượt mới); vào lại từ bản đồ thì học lại nếu chưa học lại sau lần trượt gần nhất', () => {
  const tram = R('client/tram.js');
  assert.match(tram, /const hocLai=!qua&&lan>=2,luot=\(\)=>startTram\(t,i,'sao'\),lai=\(\)=>startTram\(t,i,'lai'\);/);
  assert.match(tram, /label:!qua\?\(hocLai\?'Học lại trạm':'Làm lượt mới'\)/);
  assert.match(tram, /retry:!qua\?\(hocLai\?'Làm lượt mới':'Học lại trạm'\)/);
  assert.match(tram, /retry:\(\)=>\{sfx\.tap\(\);\(retryGo\|\|/);
  assert.match(tram, /return f>=2&&\(\(P\.hlt&&P\.hlt\[k\]\)\|\|0\)<f\}/);
  assert.match(tram, /if\(mode===false&&canHocLaiTram\(t,i\)\)mode='lai';/);
  // 'lai' = học lại từ đầu (client/chat.js options.fresh xoá phần học đã lưu)
  assert.match(tram, /fresh:mode==='lai'/);
  assert.match(R('client/chat.js'), /if \(options\.fresh\) \{ visits = \[\]; storage\.write\(null\); \}/);
});

test('màn đầu có hình tải sau (dien-tich, lat-the…): tải xong thì vẽ lại màn đang hiện, không kẹt "Hình đang chờ dịch"', () => {
  const chat = R('client/chat.js');
  assert.match(chat, /const veLai = \(\) => \{ if \(root\.isConnected && visits\.length\) refresh\(\); \};/);
  assert.match(chat, /return doi\(\)\.then\(\(\) => \{ veLai\(\);/);
});
