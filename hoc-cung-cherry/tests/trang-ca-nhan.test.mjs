// Trang cá nhân một mục (thầy dặn 01/12/2026): Hồ sơ · Cửa hàng · Bạn bè · Thành tích là các thẻ của cùng một trang,
// lối vào: thanh Học | Cá nhân chỉ ở trang chủ (thầy chốt 01/12/2026), không còn nút vào ở thanh trên cùng.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const R = p => readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const body = R('client/body.html'), app = R('client/app.js') + R('client/ca-nhan.js'); // trang cá nhân, cửa hàng tách ra client/ca-nhan.js (05/12/2026)
const sec = id => body.slice(body.indexOf(`id="${id}"`), body.indexOf('</section>', body.indexOf(`id="${id}"`)));

test('bốn màn cá nhân dùng chung đầu trang có thẻ và có thanh đáy', () => {
  for (const id of ['profile', 'shop', 'friends', 'achv']) {
    assert.match(sec(id), /data-mtop/, id);
    assert.match(sec(id), /data-bnav/, id);
    assert.doesNotMatch(sec(id), /class="top"/, id + ' còn đầu trang riêng');
  }
  for (const t of ["['profile','Hồ sơ']", "['shop','Cửa hàng']", "['friends','Bạn bè']", "['achv','Thành tích']"]) assert.ok(app.includes(t), t);
});

test('thanh đáy chỉ ở trang chủ và trang cá nhân', () => {
  assert.match(sec('subj'), /data-bnav/);
  for (const id of ['grades', 'anh', 'journey', 'theory', 'play', 'ranked', 'ontap', 'redo', 'tlde']) assert.doesNotMatch(sec(id), /data-bnav/, id);
  assert.doesNotMatch(app, /\{k:'me',n:'Cá nhân'/, 'bản đồ không còn nút Cá nhân');
});

test('thanh trên: avatar, Quả Cherry vàng, chuỗi (ẩn cấp/XP, thầy chốt 11/12/2026); Đăng xuất chỉ trong Hồ sơ', () => {
  assert.doesNotMatch(app, /esc\(P\.nick\|\|ACC\.name\)\}<\/b><small>Cấp/);
  assert.doesNotMatch(app, /<b>Cấp \$\{lv\}<\/b>/);
  assert.doesNotMatch(app, /\+\d+ XP|\+\$\{[^}]+\} XP/, 'học sinh không thấy XP');
  assert.doesNotMatch(app, /id="sOut"/);
  assert.match(app, /\$\{own\?'<button class="btn alt" id="pOut"/);
});

test('thanh trên cùng không còn nút mở trang cá nhân; trang chủ không còn ô Cửa hàng, Bạn bè', () => {
  assert.doesNotMatch(app, /data-me[\s>]/);
  assert.doesNotMatch(app, /id="sShop"|id="sFr"/);
  assert.match(app, /cvb\.onclick=\(\)=>\{sfx\.tap\(\);shop\(\)\}/, 'chip Quả Cherry vàng mở thẻ Cửa hàng');
});
