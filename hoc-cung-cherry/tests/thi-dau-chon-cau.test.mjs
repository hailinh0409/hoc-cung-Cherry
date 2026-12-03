// Thi đấu: thanh số câu (thầy dặn 03/12/2026). Ô vàng đang làm, ô ✓ đã làm, ô trống chưa làm (bấm để chuyển câu).
// Không lộ đúng/sai trong trận. Thay cho nút "Bỏ qua, làm sau".
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const R = p => readFileSync(new URL('../' + p, import.meta.url), 'utf8');

test('thanh số câu: ba trạng thái, chỉ bấm được câu chưa làm, giữ số câu gốc', () => {
  const app = R('client/app.js');
  assert.match(app, /if\(G\.mode==='rank'\)qNav\(\);else/);
  assert.match(app, /G\.qs\.forEach\(\(q,i\)=>\{if\(!q\._no\)q\._no=i\+1\}\)/, 'số câu gốc giữ nguyên khi đổi thứ tự');
  assert.match(app, /st=i<G\.k\?'xong':i===G\.k\?'on':'chua'/);
  assert.match(app, /\$\{st==='chua'\?'':' disabled'\}/, 'câu đã làm, câu đang làm: không bấm');
  // chuyển câu: đưa câu chọn lên vị trí đang làm, không chuyển khi đang chấm hay đã hết trận
  assert.match(app, /function goQ\(i\)\{if\(!G\|\|G\.mode!=='rank'\|\|G\.done\|\|G\.over\|\|i<=G\.k\|\|i>=G\.qs\.length\)return;sfx\.tap\(\);pauseTimer\(\);const x=G\.qs\.splice\(i,1\)\[0\];G\.qs\.splice\(G\.k,0,x\);renderQ\(\)\}/);
  assert.doesNotMatch(app, /skipB|Bỏ qua, làm sau/, 'bỏ nút cũ');
  assert.match(app, /bấm số câu ở trên để làm câu khác trước/);
  // xem lại bài làm: đánh số như trong trận
  assert.match(app, /no=\(\{x,i\}\)=>x\.q\._no\|\|i\+1/);
});

test('ô đã làm không có màu đúng/sai', () => {
  const css = R('client/app2.css');
  const xong = css.match(/\.qn\.xong\{[^}]*\}/)[0] + css.match(/\.qn\.xong::after\{[^}]*\}/)[0];
  assert.doesNotMatch(xong, /--ok|--bad|#2fd18b|green|red/i);
});

// Mô phỏng: làm câu 1, nhảy sang câu 5, làm xong thì về câu 2
test('chuyển câu giữ đúng thứ tự còn lại', () => {
  const G = { qs: Array.from({ length: 10 }, (_, i) => ({ _no: i + 1 })), k: 0 };
  const goQ = i => { const x = G.qs.splice(i, 1)[0]; G.qs.splice(G.k, 0, x); };
  G.k = 1; goQ(G.qs.findIndex(q => q._no === 5));
  assert.deepEqual(G.qs.map(q => q._no), [1, 5, 2, 3, 4, 6, 7, 8, 9, 10]);
  G.k = 2;
  assert.equal(G.qs[G.k]._no, 2);
});

test('thoát giữa trận: câu chưa làm vẫn vào Xem lại bài làm, ghi "Chưa làm"', () => {
  const app = R('client/app.js');
  assert.match(app, /if\(m==='rank'&&G\.started\)\{G\.qs\.slice\(G\.k\)\.forEach\(x=>\(G\.log\|\|\(G\.log=\[\]\)\)\.push\(rankLogOf\(x,false,null\)\)\)/);
  assert.match(app, /x\.ans==null\?'<b class="n">❌ Chưa làm<\/b>'/);
});
