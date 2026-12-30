import test from 'node:test';
import assert from 'node:assert/strict';
import { damNet } from '../lib/figcode.js';

test('Nét mặc định 0,2pt của tkz-euclide được làm đậm, nét khác giữ nguyên', () => {
  assert.equal(damNet(`<path stroke-width='.19925'/>`), `<path stroke-width='0.8'/>`);
  assert.equal(damNet(`<path stroke-width="0.1993"/>`), `<path stroke-width="0.8"/>`);
  const giu = `<path stroke-width='.3985'/><path stroke-width='1.19925'/><path stroke-width='.79701'/>`;
  assert.equal(damNet(giu), giu);
});
