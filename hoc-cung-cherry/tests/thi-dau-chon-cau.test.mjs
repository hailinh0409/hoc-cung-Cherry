// Thi đấu (thầy dặn 03/12/2026): thanh số câu (ô vàng đang làm, ô ✓ đã trả lời, ô trống chưa làm), bấm số để chuyển câu.
// Chưa chấm khi chọn: đáp án từng câu giữ lại, sửa được đến khi nộp. Nút dưới cùng: Câu tiếp theo → Nộp bài. Chấm cả bài lúc nộp.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { RANK_TYPES } from '../lib/rank.js';

const R = p => readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const app = R('client/app.js') + R('client/xem-lai.js'), q2 = R('client/q2.js'); // xem lại bài làm tách ra client/xem-lai.js

test('thanh số câu: ba trạng thái, bấm được mọi câu trừ câu đang làm', () => {
  assert.match(app, /if\(G\.mode==='rank'\)qNav\(\);else/);
  assert.match(app, /const st=i===G\.k\?'on':rkDone\(q\)\?'xong':'chua'/);
  assert.match(app, /\$\{st==='on'\?' disabled':''\}/, 'câu đã trả lời bấm vào để sửa');
  assert.match(app, /function goQ\(i\)\{if\(!G\|\|G\.mode!=='rank'\|\|!G\.started\|\|G\.done\|\|G\.over\|\|i===G\.k\|\|i<0\|\|i>=G\.qs\.length\)return;sfx\.tap\(\);rkSave\(\);pauseTimer\(\);G\.k=i;renderQ\(\)\}/);
  assert.doesNotMatch(app, /skipB|Bỏ qua, làm sau/, 'bỏ nút cũ');
  assert.match(app, /no=\(\{x,i\}\)=>x\.q\._no\|\|i\+1/, 'xem lại bài làm đánh số như trong trận');
});

test('giữ đáp án, không có nút Kiểm tra trong trận; Câu tiếp theo → Nộp bài (có hỏi lại)', () => {
  assert.match(app, /q\._s=\{opts:G\.opts,sel:G\.sel,tf:G\.tf,typed:G\.typed,L:G\.L,R:G\.R,link:G\.link,q2:G\.q2\}/);
  for (const k of ["G.opts=SV?SV.opts:", "G.tf=SV?SV.tf:", "G.typed=SV&&SV.typed||''", "G.link=SV?SV.link:{}", "if(SV&&SV.q2)G.q2=SV.q2;else q2Init(q)"])
    assert.ok(app.includes(k), 'khôi phục: ' + k);
  assert.match(app, /if\(!RK&&!CN\)\{\$\('#dock'\)\.innerHTML=`<div class="chk"><button class="btn" id="ochk"/); // trạm (CN): chấm ngay, cũng không có nút
  assert.match(app, /\.concat\(RK\?\[\]:\['OK'\]\)/, 'bàn phím số: Thi đấu không có phím Kiểm tra');
  assert.match(q2, /K=G\.mode==='rank'\|\|q2Ngay\(q\)/);
  assert.match(q2, /\$\{K\?'':`<button class="btn" id="q2chk"/);
  assert.match(app, /b\.textContent=sub\?'Nộp bài':'Câu tiếp theo'/);
  assert.match(app, /<h2>Nộp bài\?<\/h2>/);
  assert.match(app, /if\(G\.mode==='rank'\)\{G\.timeUp=true;return rkSubmit\(\)\}/, 'hết giờ: tự nộp');
  assert.match(app, /if\(m==='rank'&&G\.started\)\{if\(G\.promo\)G\.quit=1;rkSubmit\(\);return\}/, 'thoát: chấm câu đã trả lời');
  assert.match(app, /if\(G\.quit\)r\.pass=false/, 'thoát bài kiểm tra thăng hạng: chưa đạt');
  assert.match(app, /if\(!g\)\{G\.miss\+\+;G\.combo=0;G\.log\.push\(rankLogOf\(q,false,null\)\);return\}/, 'câu chưa làm: sai, không trừ điểm, không tính Elo');
  assert.match(app, /x\.ans==null\?'<b class="n">❌ Chưa làm<\/b>'/);
});

test('ô đã trả lời không có màu đúng/sai', () => {
  const css = R('client/app2.css');
  const xong = css.match(/\.qn\.xong\{[^}]*\}/)[0] + css.match(/\.qn\.xong::after\{[^}]*\}/)[0];
  assert.doesNotMatch(xong, /--ok|--bad|#2fd18b|green|red/i);
});

// Mô phỏng nút Câu tiếp theo: tới câu chưa làm kế tiếp (vòng lại đầu); không còn câu khác chưa làm thì là Nộp bài
test('Câu tiếp theo chọn đúng câu', () => {
  const next = (k, done) => { const n = done.length; return [...Array(n - 1)].map((_, j) => (k + 1 + j) % n).find(i => !done[i]); };
  assert.equal(next(0, [1, 0, 0, 0]), 1);
  assert.equal(next(1, [1, 1, 1, 0]), 3, 'bỏ qua câu đã trả lời');
  assert.equal(next(3, [0, 1, 1, 0]), 0, 'vòng lại câu bỏ dở ở đầu');
  assert.equal(next(2, [1, 1, 0, 1]), undefined, 'chỉ còn câu đang làm: thành Nộp bài');
});

test('Thi đấu chỉ ra trắc nghiệm, trả lời ngắn, đúng/sai, nối ý', () => {
  assert.deepEqual(RANK_TYPES, { ex: 1, exfb: 1, extf: 1, exmatch: 1 }); // lib/rank.js, dùng chung với máy chủ
  assert.match(app, /l\.qs\.forEach\(q=>\{if\(!RANK_TYPES\[q\.type\]\)return;/);
  assert.match(app, /Dạng câu: trắc nghiệm, trả lời ngắn, đúng\/sai, nối ý\./);
});
