// Câu đúng/sai Tiếng Anh (13/12/2026): app không xáo ý \choiceTF, nên thứ tự Đ/S do file soạn quyết định.
// Unit 1–5 Anh 9 từng soạn cứng ĐSĐS ở mọi câu; bài này chặn lặp lại ở Unit sau.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

const DIR = new URL('../ngan-hang/tram-luyen/', import.meta.url);
const files = readdirSync(DIR, { recursive: true }).filter(f => /(^|\/)a\d+-u\d+\.tex$/.test(f));
const items = s => [...s.matchAll(/\{((?:[^{}]|\{(?:[^{}]|\{[^{}]*\})*\})*)\}/g)].map(m => m[1]);
const mau = l => items(l.replace(/^\s*\\choiceTF/, '')).map(x => (/^\s*\\True/.test(x) ? 'Đ' : 'S')).join('');

test('Unit Tiếng Anh: đáp án câu đúng/sai đa dạng, không một mẫu cố định', () => {
  assert.ok(files.length, 'không thấy file Unit');
  for (const f of files) {
    const ps = readFileSync(new URL(f, DIR), 'utf8').split('\n').filter(l => /^\s*\\choiceTF/.test(l)).map(mau);
    if (ps.length < 6) continue;
    const dem = {}; for (const p of ps) dem[p] = (dem[p] || 0) + 1;
    const max = Math.max(...Object.values(dem));
    assert.ok(max <= Math.ceil(ps.length * 0.35), `${f}: mẫu ${Object.keys(dem).find(k => dem[k] === max)} chiếm ${max}/${ps.length} câu Đ/S`);
    assert.ok(Object.keys(dem).length >= 4, `${f}: chỉ ${Object.keys(dem).length} mẫu Đ/S`);
    let lien = 0; for (let i = 1; i < ps.length; i++) if (ps[i] === ps[i - 1]) lien++;
    assert.ok(lien <= ps.length * 0.2, `${f}: ${lien} cặp câu Đ/S liền nhau cùng mẫu`);
  }
});
