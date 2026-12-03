// Lời chào của Cherry ở trang chủ theo ngữ cảnh (lib/loi-chao.js)
import test from 'node:test';
import assert from 'node:assert/strict';
import { chonLoiChao, chaoBuoi, ngayChuaHoc, LOI_CHAO, MAT_CHAO } from '../lib/loi-chao.js';

const CHERRY = ['chao', 'khen', 'y-tuong', 'suy-nghi', 'dong-vien', 'vui', 'ngac-nhien'];
const hs = o => chonLoiChao({ ten: 'Linh', gio: 9, hom: '2026-12-01', chuoi: 0, hocHom: false, vang: 1, han: null, doDang: false, ...o });

test('buổi trong ngày theo giờ Việt Nam', () => {
  assert.equal(chaoBuoi(5), 'sang'); assert.equal(chaoBuoi(10), 'sang');
  assert.equal(chaoBuoi(11), 'chieu'); assert.equal(chaoBuoi(17), 'chieu');
  assert.equal(chaoBuoi(18), 'toi'); assert.equal(chaoBuoi(21), 'toi');
  assert.equal(chaoBuoi(22), 'khuya'); assert.equal(chaoBuoi(0), 'khuya'); assert.equal(chaoBuoi(4), 'khuya');
});

test('không có gì đặc biệt: chào theo buổi, có tên', () => {
  assert.equal(hs({ gio: 7 }).loai, 'sang');
  assert.equal(hs({ gio: 15 }).loai, 'chieu');
  assert.equal(hs({ gio: 20 }).loai, 'toi');
  assert.equal(hs({ gio: 23 }).loai, 'khuya');
  assert.match(hs({ gio: 7 }).cau, /Linh/);
});

test('bài thầy giao sắp hạn hoặc vừa quá hạn được nhắc trước hết', () => {
  const r = hs({ han: 5.2, chuoi: 6, doDang: true, vang: 10 });
  assert.equal(r.loai, 'sapHan'); assert.match(r.cau, /5 giờ/);
  assert.equal(hs({ han: 30 }).loai, 'hanMai');
  assert.equal(hs({ han: -3 }).loai, 'quaHan');
  assert.equal(hs({ han: 0.2 }).cau.includes('1 giờ'), true, 'còn dưới 1 giờ vẫn ghi 1 giờ');
  // còn lâu mới hạn, hoặc quá hạn đã lâu: không nhắc nữa
  assert.equal(hs({ han: 100 }).loai, 'sang');
  assert.equal(hs({ han: -200 }).loai, 'sang');
});

test('lần đầu vào và lâu không vào', () => {
  assert.equal(hs({ vang: null }).loai, 'moi');
  assert.equal(hs({ vang: 3, chuoi: 0 }).loai, 'quayLai');
  assert.equal(hs({ vang: 2 }).loai, 'sang');
});

test('chuỗi ngày: chưa học hôm nay thì giữ lửa, học rồi thì khen', () => {
  const r = hs({ chuoi: 5, hocHom: false });
  assert.equal(r.loai, 'giuLua'); assert.match(r.cau, /5 ngày/);
  assert.equal(hs({ chuoi: 5, hocHom: true }).loai, 'xongHom');
  assert.equal(hs({ chuoi: 1, hocHom: true }).loai, 'sang', 'chuỗi 1 ngày chưa đáng nói');
});

test('trạm đang dở: gợi ý học tiếp (sau nhắc giữ chuỗi, trước lời khen đã học)', () => {
  assert.equal(hs({ doDang: true }).loai, 'hocTiep');
  assert.equal(hs({ doDang: true, chuoi: 4, hocHom: false }).loai, 'giuLua');
  assert.equal(hs({ doDang: true, chuoi: 4, hocHom: true }).loai, 'hocTiep');
});

test('tài khoản thầy: báo lỗi chờ xem, không thì chào theo buổi', () => {
  assert.equal(chonLoiChao({ gv: true, bao: 3, gio: 9 }).cau, 'Có 3 câu học sinh báo lỗi, thầy xem giúp em nhé!');
  assert.equal(chonLoiChao({ gv: true, gio: 20, han: 2 }).loai, 'thayToi');
});

test('trong một ngày cùng ngữ cảnh luôn ra cùng một câu', () => {
  assert.equal(hs({ gio: 7 }).cau, hs({ gio: 8 }).cau);
});

test('bộ câu: mọi loại có câu, ngắn, đủ chỗ điền, nét mặt thuộc bộ 7 ảnh', () => {
  for (const [loai, ds] of Object.entries(LOI_CHAO)) {
    assert.ok(ds.length >= 1, loai);
    assert.ok(CHERRY.includes(MAT_CHAO[loai]), 'nét mặt ' + loai);
    for (const c of ds) assert.ok(c.replace(/\{.\}/g, 'Linh').length <= 52, 'câu dài quá: ' + c);
  }
  for (let d = 1; d <= 9; d++) for (const o of [{ gio: 7 }, { gio: 20 }, { chuoi: 3 }, { vang: 5 }, { han: 6 }]) {
    const r = hs({ ...o, hom: '2026-12-0' + d });
    assert.doesNotMatch(r.cau, /\{|\}|undefined|NaN/);
  }
});

test('"lâu chưa học" tính theo ngày học gần nhất (P.st.last_day), không theo lần mở app', () => {
  assert.equal(ngayChuaHoc('2026-11-26', '2026-12-01'), 5);
  assert.equal(ngayChuaHoc('2026-11-26T08:00:00Z', '2026-12-01'), 5, 'chỉ lấy phần ngày');
  assert.equal(ngayChuaHoc('2026-12-01', '2026-12-01'), 0);
  assert.equal(ngayChuaHoc('', '2026-12-01'), null, 'chưa học lần nào');
  assert.equal(ngayChuaHoc(null, '2026-12-01', true), 0, 'có XP từ trước khi có chuỗi: không coi là mới');
  // hôm qua có mở app nhưng 5 ngày chưa học: vẫn là "quay lại", câu nói số ngày chưa học
  const v = ngayChuaHoc('2026-11-26', '2026-12-01');
  assert.equal(hs({ vang: v }).loai, 'quayLai');
  for (let d = 1; d <= 9; d++) assert.match(hs({ vang: v, hom: '2026-12-0' + d }).cau, /Linh|5 ngày/);
  assert.notEqual(hs({ vang: ngayChuaHoc('2026-11-29', '2026-12-01') }).loai, 'quayLai', '2 ngày chưa học: chưa nhắc');
});

test('app dùng ngày học gần nhất cho lời chào', async () => {
  const { readFileSync } = await import('node:fs');
  const app = readFileSync(new URL('../client/app.js', import.meta.url), 'utf8');
  assert.match(app, /vang:ngayChuaHoc\(last,hom,P\.xp>0\)/);
  assert.match(app, /last=st\.last_day\?/);
});

test('trang chủ: Cherry bên trái, bong bóng bên phải (một hàng), ảnh Cherry', async () => {
  const { readFileSync } = await import('node:fs');
  const app = readFileSync(new URL('../client/app.js', import.meta.url), 'utf8');
  const css = readFileSync(new URL('../client/app2.css', import.meta.url), 'utf8');
  assert.match(app, /<div class="chao-hang"><img class="chao-mat" alt="Cherry"[^>]*src="\$\{CHERRY_IMG\[r\.mat\]\|\|CHERRY_IMG\.chao\}"><div class="chao-bub">/);
  assert.match(css, /\.chao-hang\{display:flex;/);
  assert.doesNotMatch(css, /\.chao-hang\{[^}]*(flex-direction:column|justify-content:center)/);
  assert.match(css, /\.chao-bub::before\{[^}]*left:-11px/, 'đuôi bong bóng chỉ sang trái, về phía Cherry');
});
