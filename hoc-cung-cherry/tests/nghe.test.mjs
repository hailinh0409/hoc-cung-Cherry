// Bài nghe Tiếng Anh (14/12/2026): lệnh \nghe{…}, tên file âm, và file âm đã sinh đủ cho mọi câu nghe đã soạn.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { parseBank } from '../lib/latex.js';
import { ngheMa } from '../lib/nghe-ma.js';

const anh = readFileSync(new URL('../client/anh.js', import.meta.url), 'utf8');
const banSao = new Function(anh.match(/function ngheMa\(s\)\{[\s\S]*?padStart\(8,'0'\)\}/)[0] + ';return ngheMa')();

test('ngheMa trong client/anh.js khớp lib/nghe-ma.js', () => {
  for (const s of ['I was cooking when the phone rang.', ' Have you ever been to Hue?  |  Yes, I went there last summer. ', 'Tiếng Việt có dấu'])
    assert.equal(banSao(s), ngheMa(s));
  assert.equal(ngheMa('a  b'), ngheMa('a b'));
  assert.notEqual(ngheMa('rang'), ngheMa('rung'));
});

test('\\nghe{…}: câu có q.nghe, lời nghe vào lời giải, không lộ trong đề', () => {
  const { levels, errors } = parseBank(`\\chude{Thử}
\\man{1}{Đề}
\\begin{ex}
\\nghe{Have you ever been to Hue? | Yes, I went there last summer.}
Where did he go?
\\choice{\\True Hue}{Da Lat}{Ha Noi}
\\loigiai{He went there last summer.}
\\end{ex}
\\begin{exdien}
\\nghe{I was cooking.}
Xếp lại câu em nghe.
\\dien{I} \\dien{was} \\dien{cooking.}
\\thenhieu{cooked}
\\end{exdien}`);
  assert.deepEqual(errors, []);
  const [a, b] = levels[0].qs;
  assert.equal(a.nghe, 'Have you ever been to Hue? | Yes, I went there last summer.');
  assert.match(a.sol, /^Lời nghe: Have you ever been to Hue\? — Yes, I went there last summer\.\\\\He went/);
  assert.ok(!/nghe|Hue\?/.test(a.stem));
  assert.equal(b.nghe, 'I was cooking.');
  assert.equal(b.steps.length, 3);
});

test('mọi câu \\nghe đã soạn đều có file âm public/nghe/<mã>.mp3', () => {
  const DIR = new URL('../ngan-hang/tram-luyen/', import.meta.url);
  const thieu = [];
  for (const f of readdirSync(DIR, { recursive: true }).filter(f => /\.tex$/.test(f))) {
    const s = readFileSync(new URL(f, DIR), 'utf8');
    for (const m of s.matchAll(/\\nghe\{([^{}]*)\}/g))
      if (!existsSync(new URL('../public/nghe/' + ngheMa(m[1]) + '.mp3', import.meta.url))) thieu.push(f + ': ' + m[1]);
  }
  assert.deepEqual(thieu, [], 'chạy node scripts/sinh-nghe.mjs rồi python scripts/sinh_nghe.py trên máy có Kokoro');
});
