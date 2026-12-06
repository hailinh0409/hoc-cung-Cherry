// Đề Chuyên Toán xé lẻ từng ý (thầy chốt 05/12/2026): mục lục ý, chat riêng từng ý (client/on-tu-luan.js: otlYs, otlFigSteps, onTuLuanY).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { parseBank, parseGiaiMau } from '../lib/latex.js';

// on-tu-luan.js không phải module (gói thành public/on-tu-luan.js, các hàm gắn lên window): đọc mã rồi lấy hàm ra
const otl = new Function(fs.readFileSync(new URL('../client/on-tu-luan.js', import.meta.url), 'utf8') + '\nreturn { otlYs, otlFigSteps, otlGroups };')();
const src = fs.readFileSync(new URL('../../docs/chuyen-toan/hsg-ninh-binh-2025-2026.tex', import.meta.url), 'utf8');

test('đề HSG Ninh Bình: kịch bản từng câu không lỗi, đủ 16 ý', () => {
  const P = parseBank(src);
  assert.deepEqual(P.errors, []);
  const qs = P.levels.flatMap(l => l.qs);
  assert.equal(qs.length, 5);
  for (const q of qs) assert.deepEqual(parseGiaiMau(q.guide, true).errors, [], q.stem.slice(0, 40));
  const ys = otl.otlYs(qs, parseGiaiMau);
  assert.deepEqual(ys.map(y => `${y.cau}:${y.lab}`), ['1:1a', '1:1b', '1:2a', '1:2b', '2:1', '2:2', '3:1', '3:2', '4:1a', '4:1b', '4:1c', '4:2a', '4:2b', '5:1', '5:2a', '5:2b']);
});

test('ý có đáp số nhập số; ý chứng minh có câu chốt (\\kiemtra ở bước cuối có câu hỏi)', () => {
  const qs = parseBank(src).levels.flatMap(l => l.qs);
  const ans = {}, chot = [];
  qs.forEach((q, i) => otl.otlGroups(parseGiaiMau(q.guide, true).items).forEach(gr => {
    const k = `${i + 1}:${gr.cau.title}`;
    if (gr.cau.ans) ans[k] = gr.cau.ans.ans;
    else if (gr.items.some(x => x.k === 'buocgiai' && x.check)) chot.push(k);
  }));
  assert.deepEqual(ans, { '1:1b)': 64, '1:2b)': 54, '2:1)': 4, '2:2)': 40, '4:2a)': 21.5, '4:2b)': 15700, '5:2b)': 1013 });
  assert.deepEqual(chot, ['1:1a)', '1:2a)', '3:1)', '3:2)', '4:1a)', '4:1b)', '4:1c)', '5:1)', '5:2a)']);
});

test('hình của câu 4 chỉ ghim ở ý hình học (bước của ý được tô trên hình), không ghim ở ý khu vườn', () => {
  const q = parseBank(src).levels.flatMap(l => l.qs)[3], G = parseGiaiMau(q.guide, true), used = otl.otlFigSteps(G.tikz);
  const pin = otl.otlGroups(G.items).map(gr => gr.items.some(x => x.k === 'buocgiai' && used.has(x.n)));
  assert.deepEqual(pin, [true, true, true, false, false]);
  assert.deepEqual([...otl.otlFigSteps('\\hien{2}{x}\\sang{5}{y}\\phu{3}{4}{z}')].sort(), [2, 3, 4, 5]);
});

test('câu chưa có kịch bản vẫn là một ý (Cherry đưa đề, em xin gợi ý)', () => {
  const ys = otl.otlYs([{ stem: 'a', hints: ['h'] }, { stem: 'b', guide: '\\cau{a)}{x}\\buocgiai{m}{n}{p}\\cau{b)}{y}\\buocgiai{m}{n}{p}' }], parseGiaiMau);
  assert.deepEqual(ys.map(y => y.key + ' ' + y.lab), ['0.0 1', '1.0 a', '1.1 b']);
});

test('mọi đề tự luận (không riêng Chuyên Toán) mở mục lục ý; đề đã làm trọn kiểu cũ không cộng XP lần nữa (thầy chốt 06/12/2026)', () => {
  const app = fs.readFileSync(new URL('../client/app.js', import.meta.url), 'utf8');
  const de = app.slice(app.indexOf('function tlDe('), app.indexOf('function tlY('));
  assert.match(de, /return tlY\(t,lab\);\s*\}/);
  assert.doesNotMatch(de, /renderOnTL/);
  const y = app.slice(app.indexOf('function tlY('), app.indexOf('function tlDeGiay('));
  assert.match(y, /cu:1/);
  assert.match(y, /again=gv\|\|!!d\[r\.key\]\|\|!!\(P\.otl\[t\.id\]\|\|\{\}\)\.cu/);
});
