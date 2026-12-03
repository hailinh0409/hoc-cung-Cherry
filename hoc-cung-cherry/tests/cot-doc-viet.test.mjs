// Hình cột dọc (03/12/2026): trạm chia cột dọc chưa học viết gọn nên kết quả mặc định dạng tích; viet=luythua mới viết lũy thừa.
import test from 'node:test';
import assert from 'node:assert/strict';
import { parseBank } from '../lib/latex.js';
import { cotDoc, cotDocFinish } from '../client/cotdoc.js';

const p = s => parseBank('\\chude{T}\n\\begin{tram}{A}\n\\muctieu{x}\n\\cherry{Chia!}\n\\hinhrieng{\\hinhmau{cot-doc}{' + s + '}}\n\\lamhinh{Chia!}{Chuẩn!}{Gợi ý.}\n\\begin{ex}\nCâu?\n\\choice{\\True Đúng}{Sai \\sai{vì sai}}\n\\end{ex}\n\\end{tram}')
  .trams[0].chat.parts[0].screens.find(x => x.fig?.mau?.name === 'cot-doc').fig.mau.params;
const ve = q => { const st = {}; cotDocFinish(q, st); return cotDoc(q, st).replace(/<[^>]+>/g, ''); };

test('cot-doc: mặc định viết tích 60 = 2·2·3·5, viet=luythua viết 2²', () => {
  assert.equal(p('so=60').viet, 'tich');
  assert.match(ve(p('so=60')), /60 = 2·2·3·5/);
  assert.match(ve(p('so=60; viet=luythua')), /60 = 22·3·5/);
});
