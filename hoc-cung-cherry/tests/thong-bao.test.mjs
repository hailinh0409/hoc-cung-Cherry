import test from 'node:test';
import assert from 'node:assert/strict';
import { daXong, soMan, nhacBai, conNhac, tinNhac, tinBaiMoi, NHAC_CHO_GIO } from '../lib/push-core.mjs';

const H = 36e5, now = Date.parse('2026-11-26T12:00:00Z');
test('daXong: giống asgStatus (pt hoặc best của chặng 0)', () => {
  assert.equal(daXong({ pt: { 'a|0': '2026-11-25' } }, 'a'), true);
  assert.equal(daXong({ best: { 'a|0': 2 } }, 'a'), true);
  assert.equal(daXong({ best: { 'a|0': 0 } }, 'a'), false);
  assert.equal(daXong(undefined, 'a'), false);
});
test('daXong: đọc đúng dạng máy học sinh lưu lên máy chủ (best = { st, s, t }, không có pt)', () => {
  // Lỗi 12/12/2026: trước đây Number({ st, s, t }) = NaN nên em đã làm vẫn bị coi là chưa làm.
  assert.equal(daXong({ best: { 'a|0': { st: 2, s: 80, t: '2026-12-10T10:00:00Z' } } }, 'a'), true);
  assert.equal(daXong({ best: { 'a|0': { st: 0, s: 40, t: '2026-12-10T10:00:00Z' } } }, 'a'), true); // trạm qua 0 sao / đề tự luận
  assert.equal(daXong({ best: { 'a|0': { st: 0, s: 30, t: null } } }, 'a'), false); // làm dở, chưa qua
  // bài nhiều màn: phải qua đủ số màn thầy giao
  const p = { best: { 'a|0': { st: 3, s: 100, t: 'x' }, 'a|1': { st: 1, s: 60, t: 'y' } } };
  assert.equal(daXong(p, 'a', 2), true);
  assert.equal(daXong(p, 'a', 3), false);
});
test('soMan: bài thường 1 màn', () => {
  assert.equal(soMan(''), 1);
  assert.equal(soMan(null), 1);
});
test('nhacBai: chỉ nhắc em chưa làm', async () => {
  const sent = [], rows = {
    ltt_assignments: [{ id: 1, class: '7', levels: 1, due_at: null, created_at: new Date(now - 24 * H).toISOString(), topic: { slug: 'a', title: 'Bài A', status: 'published', source: '' } }],
    ltt_push_subs: [{ endpoint: 'https://x/1', account_id: 'u1', sub: {} }, { endpoint: 'https://x/2', account_id: 'u2', sub: {} }],
    ltt_accounts: [{ id: 'u1', khoi: '7', active: true, role: 'student' }, { id: 'u2', khoi: '7', active: true, role: 'student' }],
    ltt_players: [{ account_id: 'u1', best: { 'a|0': { st: 2, s: 80, t: '2026-12-11T10:00:00Z' } } }, { account_id: 'u2', best: {} }],
  };
  const q = t => { const o = { select: () => o, in: () => o, eq: () => o, update: () => o, delete: () => o,
    then: (r, j) => Promise.resolve({ data: rows[t] || [] }).then(r, j) }; return o; };
  const db = { from: q };
  const wp = (await import('web-push')).default, goc = wp.sendNotification;
  wp.sendNotification = async s => { sent.push(s); };
  process.env.VAPID_PUBLIC_KEY ||= 'k'; process.env.VAPID_PRIVATE_KEY ||= 'k';
  try {
    const r = await nhacBai(db, now);
    assert.equal(r.hocSinh, 1); // chỉ u2 (chưa làm)
  } finally { wp.sendNotification = goc; }
});
test('conNhac: chờ vài giờ sau khi giao, nhắc tới 2 ngày sau hạn, bài không hạn nhắc 7 ngày', () => {
  assert.equal(conNhac({ created_at: new Date(now - (NHAC_CHO_GIO - 1) * H).toISOString() }, now), false);
  assert.equal(conNhac({ created_at: new Date(now - 24 * H).toISOString() }, now), true);
  assert.equal(conNhac({ created_at: new Date(now - 8 * 24 * H).toISOString() }, now), false);
  assert.equal(conNhac({ created_at: new Date(now - 10 * 24 * H).toISOString(), due_at: new Date(now - 24 * H).toISOString() }, now), true);
  assert.equal(conNhac({ created_at: new Date(now - 10 * 24 * H).toISOString(), due_at: new Date(now - 3 * 24 * H).toISOString() }, now), false);
});
test('nội dung thông báo không chứa tên học sinh', () => {
  const m = tinNhac([{ title: 'Tập hợp', due_at: '2026-11-27T15:00:00Z' }, { title: 'Phân số', due_at: '2026-11-20T15:00:00Z' }], now);
  assert.match(m.title, /2 bài/);
  assert.match(m.body, /quá hạn/);
  assert.match(m.body, /22:00 ngày 27\/11/);
  assert.match(tinBaiMoi('7', 'Số hữu tỉ', null).body, /Khối 7: Số hữu tỉ \(không có hạn\)/);
});
