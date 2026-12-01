// Trang cá nhân một mục (thầy dặn 01/12/2026): Hồ sơ · Cửa hàng · Bạn bè · Thành tích là các thẻ của cùng một trang,
// lối vào ở đáy màn (thanh Học | Cá nhân, nút "Cá nhân" trên thanh nút bản đồ), không còn nút vào ở thanh trên cùng.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const R = p => readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const body = R('client/body.html'), app = R('client/app.js');
const sec = id => body.slice(body.indexOf(`id="${id}"`), body.indexOf('</section>', body.indexOf(`id="${id}"`)));

test('bốn màn cá nhân dùng chung đầu trang có thẻ và có thanh đáy', () => {
  for (const id of ['profile', 'shop', 'friends', 'achv']) {
    assert.match(sec(id), /data-mtop/, id);
    assert.match(sec(id), /data-bnav/, id);
    assert.doesNotMatch(sec(id), /class="top"/, id + ' còn đầu trang riêng');
  }
  for (const t of ["['profile','Hồ sơ']", "['shop','Cửa hàng']", "['friends','Bạn bè']", "['achv','Thành tích']"]) assert.ok(app.includes(t), t);
});

test('thanh đáy chỉ ở trang chủ, chọn khối, Tiếng Anh và trang cá nhân; không ở màn học, câu hỏi, Thi đấu', () => {
  for (const id of ['subj', 'grades', 'anh']) assert.match(sec(id), /data-bnav/, id);
  for (const id of ['journey', 'theory', 'play', 'ranked', 'ontap', 'redo', 'tlde']) assert.doesNotMatch(sec(id), /data-bnav/, id);
  assert.match(app, /\{k:'me',n:'Cá nhân'/, 'bản đồ có nút Cá nhân trong thanh nút đáy');
});

test('thanh trên cùng không còn nút mở trang cá nhân; trang chủ không còn ô Cửa hàng, Bạn bè', () => {
  assert.doesNotMatch(app, /data-me[\s>]/);
  assert.doesNotMatch(app, /id="sShop"|id="sFr"/);
  assert.match(app, /cvb\.onclick=\(\)=>\{sfx\.tap\(\);shop\(\)\}/, 'chip Quả Cherry vàng mở thẻ Cửa hàng');
});
