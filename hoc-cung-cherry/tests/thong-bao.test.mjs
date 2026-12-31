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
test('nhacBai: bài Toán chỉ nhắc em học Toán, bài Anh chỉ nhắc em học Anh (14/12/2026)', async () => {
  const sent = [], tg = new Date(now - 24 * H).toISOString(), rows = {
    ltt_assignments: [
      { id: 1, class: '7', levels: 1, due_at: null, created_at: tg, topic: { slug: 't', title: 'Bài Toán', status: 'published', source: '', phan: 'dai-so' } },
      { id: 2, class: '7', levels: 1, due_at: null, created_at: tg, topic: { slug: 'e', title: 'Unit 1', status: 'published', source: '', phan: 'anh' } }],
    ltt_push_subs: ['toan', 'anh', 'ca', 'cu'].map(id => ({ endpoint: 'https://x/' + id, account_id: id, sub: { endpoint: 'https://x/' + id } })),
    ltt_accounts: [
      { id: 'toan', khoi: '7', active: true, role: 'student', mon: ['toan'] },
      { id: 'anh', khoi: '7', active: true, role: 'student', mon: '["anh"]' },
      { id: 'ca', khoi: '7', active: true, role: 'student', mon: ['toan', 'anh'] },
      { id: 'cu', khoi: '7', active: true, role: 'student', mon: null }],
    ltt_players: [{ account_id: 'ca', best: { 't|0': { st: 2, s: 80, t: 'x' } } }],
  };
  const q = t => { const o = { select: () => o, in: () => o, eq: () => o, update: () => o,
    then: (r, j) => Promise.resolve({ data: rows[t] || [] }).then(r, j) }; return o; };
  const wp = (await import('web-push')).default, goc = wp.sendNotification;
  wp.sendNotification = async (s, body) => { sent.push([s, JSON.parse(body)]); };
  process.env.VAPID_PUBLIC_KEY ||= 'k'; process.env.VAPID_PRIVATE_KEY ||= 'k';
  try {
    const r = await nhacBai({ from: q }, now);
    assert.equal(r.hocSinh, 4);
    const tin = Object.fromEntries(sent.map(([s, b]) => [s.endpoint.split('/').pop(), JSON.stringify(b)]));
    assert.match(tin.toan, /Bài Toán/); assert.doesNotMatch(tin.toan, /Unit 1/);
    assert.match(tin.anh, /Unit 1/); assert.doesNotMatch(tin.anh, /Bài Toán/);
    assert.match(tin.ca, /Unit 1/); assert.doesNotMatch(tin.ca, /Bài Toán/); // đã xong bài Toán
    assert.match(tin.cu, /Bài Toán/); assert.doesNotMatch(tin.cu, /Unit 1/); // chưa ghi môn = Toán
  } finally { wp.sendNotification = goc; }
});
test('monBai, hocMon', async () => {
  const { monBai, hocMon } = await import('../lib/mon-bai.mjs');
  assert.equal(monBai('anh'), 'anh'); assert.equal(monBai('hinh-hoc'), 'toan'); assert.equal(monBai(undefined), 'toan');
  assert.equal(hocMon({ mon: null }, 'toan'), true); assert.equal(hocMon({ mon: ['anh'] }, 'toan'), false);
  assert.equal(hocMon({ mon: ['chuyen-toan', 'anh'] }, 'anh'), true);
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
test('Bài giao Chuyên Toán (16/12/2026): nhắc mọi em được đánh dấu môn Chuyên Toán, khối nào cũng vậy; em khác không nhận', async () => {
  const sent = [], tg = new Date(now - 24 * H).toISOString(), rows = {
    ltt_assignments: [{ id: 1, class: 'chuyen-toan', levels: 1, due_at: null, created_at: tg, topic: { slug: 'nn1', title: 'NN1', status: 'published', source: '', phan: 'chuyen-de' } }],
    ltt_push_subs: ['c9', 'c8', 't9', 'xong'].map(id => ({ endpoint: 'https://x/' + id, account_id: id, sub: { endpoint: 'https://x/' + id } })),
    ltt_accounts: [
      { id: 'c9', khoi: '9', active: true, role: 'student', mon: ['toan', 'chuyen-toan'] },
      { id: 'c8', khoi: '8', active: true, role: 'student', mon: '["anh","chuyen-toan"]' },
      { id: 't9', khoi: '9', active: true, role: 'student', mon: ['toan'] },
      { id: 'xong', khoi: '9', active: true, role: 'student', mon: ['chuyen-toan'] }],
    ltt_players: [{ account_id: 'xong', best: { 'nn1|0': { st: 0, s: 0, t: '2026-11-26T10:00:00Z' } } }],
  };
  const q = t => { const o = { select: () => o, in: () => o, eq: () => o, update: () => o,
    then: (r, j) => Promise.resolve({ data: rows[t] || [] }).then(r, j) }; return o; };
  const wp = (await import('web-push')).default, goc = wp.sendNotification;
  wp.sendNotification = async (s) => { sent.push(s.endpoint.split('/').pop()); };
  process.env.VAPID_PUBLIC_KEY ||= 'k'; process.env.VAPID_PRIVATE_KEY ||= 'k';
  try {
    const r = await nhacBai({ from: q }, now);
    assert.equal(r.hocSinh, 2);
    assert.deepEqual(sent.sort(), ['c8', 'c9']);
  } finally { wp.sendNotification = goc; }
  assert.match(tinBaiMoi('chuyen-toan', 'NN1', null).body, /^Chuyên Toán: NN1/);
});
test('baoBaiMoi Chuyên Toán: không lọc theo khối, chỉ em có môn Chuyên Toán', async () => {
  const { baoBaiMoi } = await import('../lib/push-core.mjs');
  const eqs = [], rows = {
    ltt_accounts: [{ id: 'c9', khoi: '9', active: true, mon: ['chuyen-toan'] }, { id: 't9', khoi: '9', active: true, mon: ['toan'] }],
    ltt_push_subs: [{ endpoint: 'https://x/c9', account_id: 'c9', sub: { endpoint: 'https://x/c9' } }],
  };
  let ids;
  const q = t => { const o = { select: () => o, eq: (k, v) => { eqs.push(k); return o; }, in: (k, v) => { ids = v; return o; }, update: () => o,
    then: (r, j) => Promise.resolve({ data: rows[t] || [] }).then(r, j) }; return o; };
  const wp = (await import('web-push')).default, goc = wp.sendNotification;
  wp.sendNotification = async () => {};
  process.env.VAPID_PUBLIC_KEY ||= 'k'; process.env.VAPID_PRIVATE_KEY ||= 'k';
  try { await baoBaiMoi({ from: q }, { khoi: 'chuyen-toan', mon: 'chuyen-toan', title: 'NN1', due: null }); } finally { wp.sendNotification = goc; }
  assert.ok(!eqs.includes('khoi'));
  assert.deepEqual(ids, ['c9']);
});

test('Giãn cách nhắc (31/12/2026): nhắc lúc 2 giờ sáng thì 19 giờ tối vẫn nhắc; vừa nhắc xong thì không nhắc lại', async () => {
  const chay = async gio => {
    const rows = {
      ltt_assignments: [{ id: 1, class: '7', levels: 1, due_at: null, created_at: new Date(now - 48 * H).toISOString(), topic: { slug: 'a', title: 'Bài A', status: 'published', source: '' } }],
      ltt_push_subs: [{ endpoint: 'https://x/1', account_id: 'u1', sub: {}, last_nhac: new Date(now - gio * H).toISOString() }],
      ltt_accounts: [{ id: 'u1', khoi: '7', active: true, role: 'student' }], ltt_players: [],
    };
    const q = t => { const o = { select: () => o, in: () => o, eq: () => o, update: () => o, delete: () => o,
      then: (r, j) => Promise.resolve({ data: rows[t] || [] }).then(r, j) }; return o; };
    return (await nhacBai({ from: q }, now)).hocSinh;
  };
  const wp = (await import('web-push')).default, goc = wp.sendNotification;
  wp.sendNotification = async () => {};
  process.env.VAPID_PUBLIC_KEY ||= 'k'; process.env.VAPID_PRIVATE_KEY ||= 'k';
  try {
    assert.equal(await chay(17), 1);
    assert.equal(await chay(1), 0);
  } finally { wp.sendNotification = goc; }
});
test('Lịch nhắc 19 giờ Việt Nam đặt trên Cloudflare, cửa vào có hàm scheduled', async () => {
  const { readFileSync } = await import('node:fs');
  const doc = f => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
  assert.match(doc('wrangler.jsonc'), /"crons": \["0 12 \* \* \*"\]/);
  assert.match(doc('worker-cherry.js'), /async scheduled\(/);
});
