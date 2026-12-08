// Bản chạy thử trong artifact của Claude (không cần máy chủ):
//   node scripts/build-app.mjs && node scripts/build-artifact.mjs  ->  xem-thu/artifact.html
// Cần chạy build-app trước: các file app tải sau (public/am-ban-do.js, public/hm/*.js, public/bac-thang.js…) lấy từ public/.
// Dữ liệu là bài trong tests/seed.json; tài khoản thử "Học sinh 6/7/8/9", mật khẩu 1234.
// Tiến độ lưu trong trình duyệt của từng máy (localStorage). Không gọi máy chủ nào.
import { readFileSync, writeFileSync, mkdirSync, readdirSync, statSync } from 'node:fs';
import { gvSource } from './gv-nguon.mjs';
import { hinhMauTach } from './hinh-mau-tach.mjs';
import { join, basename } from 'node:path';
import { createHash } from 'node:crypto';
import { transformSync } from 'esbuild';
const R = p => readFileSync(new URL('../' + p, import.meta.url), 'utf8').replace(/\r\n/g, '\n');
const strip = s => s.replace(/^import .*$\n?/gm, '').replace(/^export (default )?/gm, '');
const TARGET = ['chrome64', 'safari12'];
const must = (s, a, b) => { if (!s.includes(a)) throw new Error('Không tìm thấy đoạn cần thay: ' + a.slice(0, 60)); return s.split(a).join(b); };
const low = html => html
  .replace(/<style>([\s\S]*?)<\/style>/g, (_, c) => `<style>${transformSync(c, { loader: 'css', target: TARGET, minify: true }).code}</style>`)
  .replace(/<script>([\s\S]*?)<\/script>/g, (_, c) => `<script>${transformSync(c, { loader: 'js', target: TARGET, minifyWhitespace: true }).code}</script>`);

// ---- dữ liệu mẫu
const seed = JSON.parse(R('tests/seed.json'));
const ST = { draft: 'nhap', published: 'giao', hidden: 'an' };
const topics = {};
for (const t of seed.ltt_topics) topics[t.slug] = { title: t.title, khoi: t.grade, phan: t.phan || 'dai-so', chuong: t.chuong || '', text: t.source, trangthai: ST[t.status] || 'nhap', thutu: t.sort || 0, nguon: t.nguon || '' };
// Bài đang soạn: node scripts/build-artifact.mjs <thư mục | file.tex> ...
// Mỗi file cần dòng "% Mã bài: k6-b3 · phan: dai-so" (hoặc tên file chứa k6-b3); bài cùng mã trong seed bị thay.
const ALIAS = JSON.parse(R('client/app.js').match(/const ALIAS=(\{[^}]*\})/)[1].replace(/'/g, '"'));
const tex = [];
const walk = p => statSync(p).isDirectory() ? readdirSync(p).sort().forEach(f => walk(join(p, f))) : /\.tex$/.test(p) && tex.push(p);
process.argv.slice(2).forEach(walk);
for (const f of tex) {
  const s = readFileSync(f, 'utf8').replace(/\r\n/g, '\n');
  // Bài tự luận của chặng cuối chương: dòng "% Mã tự luận: k9-c6"
  const tl = s.match(/Mã tự luận:\s*(k(\d+)-c(\d+))/);
  if (tl) { topics['tl-' + basename(f)] = { title: (s.match(/\\chude\{([^}]*)\}/) || [])[1] || tl[1], khoi: tl[2], phan: 'bai-mau', chuong: tl[1], text: s, trangthai: 'giao', thutu: 10, nguon: 'Đang soạn' }; continue; }
  const ma = (s.match(/Mã bài:\s*(k(\d+)-b(\d+))/) || basename(f).match(/(k(\d+)-b(\d+))/));
  if (!ma) { console.warn('Bỏ qua (không thấy mã bài): ' + f); continue; }
  // bài cũ cùng mã: theo chuong, hoặc theo ALIAS của app (bài cũ chưa có chuong) — kẻo bản đồ hiện hai đảo cho một bài
  for (const [k, t] of Object.entries(topics)) if (t.chuong === ma[1] || (!t.chuong && ALIAS[k] === ma[1])) delete topics[k];
  topics['soan-' + ma[1]] = { title: (s.match(/\\chude\{([^}]*)\}/) || [])[1] || ma[1], khoi: ma[2], phan: (s.match(/phan:\s*([a-z-]+)/) || [])[1] || 'dai-so', chuong: ma[1], text: s, trangthai: 'giao', thutu: +ma[3] * 10, nguon: 'Đang soạn' };
}
if (tex.length) console.log(`Thêm ${tex.length} bài đang soạn`);
const salt = 'demo';
const ph = createHash('sha256').update(salt + ':1234').digest('hex');
const accounts = {};
for (const k of ['6', '7', '8', '9']) accounts['hs' + k] = { name: 'Học sinh ' + k, khoi: k, salt, ph, isDefault: false, mon: ['toan'] };
const tv = createHash('sha256').update(JSON.stringify(topics)).digest('hex').slice(0, 12);
const SEED = { tv, c: { topics, accounts, players: {}, assignments: {}, reports: {}, settings: {} } };

const shim = `<script>
window.DEMO=(function(){var K='cherry-demo-db',SEED=${JSON.stringify(SEED)},D=null;
try{D=JSON.parse(localStorage.getItem(K))}catch(e){}
var cp=function(x){return JSON.parse(JSON.stringify(x))};
if(!D||!D.c)D=cp(SEED);else if(D.tv!==SEED.tv){D.c.topics=cp(SEED.c.topics);D.tv=SEED.tv}
for(var c in SEED.c)if(!D.c[c])D.c[c]={};
var subs={};
function persist(){try{localStorage.setItem(K,JSON.stringify(D))}catch(e){}}
function snap(c){var m=D.c[c]||{};return{docs:Object.keys(m).map(function(id){return{id:id,exists:true,data:function(){return m[id]}}})}}
function emit(c){persist();(subs[c]||[]).forEach(function(f){setTimeout(function(){f(snap(c))},0)})}
function put(c,id,v){D.c[c]=D.c[c]||{};D.c[c][id]=Object.assign({},D.c[c][id],v);emit(c);return Promise.resolve({updated_at:new Date().toISOString()})}
function doc(path){var p=path.split('/'),c=p[0],id=p[1];return{id:id,
  set:function(v){return put(c,id,v)},update:function(v){return put(c,id,v)},
  delete:function(){if(D.c[c])delete D.c[c][id];emit(c);return Promise.resolve({})}}}
var db={doc:doc,collection:function(c){return{
  doc:function(id){return doc(c+'/'+(id||('d'+Date.now().toString(36)+Math.random().toString(36).slice(2,7))))},
  onSnapshot:function(f){(subs[c]=subs[c]||[]).push(f);setTimeout(function(){f(snap(c))},0);return function(){}}}}};
return{use:function(n){return Promise.resolve(n==='user'?{canEdit:function(){return Promise.resolve(true)}}:n==='db'?db:null)},
  reset:function(){try{localStorage.clear()}catch(e){}location.reload()}}})();
</script>`;

// ---- ghép trang như scripts/build-app.mjs, nhưng giữ đường khởi động kiểu artifact
const lib = ['lib/params.js', 'lib/bieu-thuc.js', 'lib/hinhhoc.js', 'lib/luoi.js', 'lib/bieudo.js', 'lib/latex.js', 'lib/chat-source.js', 'lib/vua-man.js', 'lib/srs.js', 'lib/rank.js', 'lib/cherry-vang.js', 'lib/loi-chao.js', 'lib/online.js'].map(f => strip(R(f))).join('\n');
const head0 = R('client/head.html');
let head = head0.slice(0, head0.indexOf('</style>'));
// Phông nội dung LM Sans: bản thật tải file riêng (public/phong/), artifact không có máy chủ nên nhúng data URI
for (const w of ['400', '700']) head = must(head, `url(/phong/lmsans-${w}.woff2)`, `url(data:font/woff2;base64,${readFileSync(new URL(`../public/phong/lmsans-${w}.woff2`, import.meta.url)).toString('base64')})`);
for (const k of ['nunito-toan-700', 'nunito-toan-800', 'nunito-toan-900', 'newcm-sao', 'newcm-tap-so']) head = must(head, `url(/phong/${k}.woff2)`, `url(data:font/woff2;base64,${readFileSync(new URL(`../public/phong/${k}.woff2`, import.meta.url)).toString('base64')})`);
for (const k of ['thuong', 'nghieng']) head = must(head, `url(/phong/newcm-${k}.woff2)`, `url(data:font/woff2;base64,${readFileSync(new URL(`../public/phong/newcm-${k}.woff2`, import.meta.url)).toString('base64')})`);
const mj = head0.slice(head0.indexOf('</style>'), head0.indexOf('<!-- =====')).replace('/*@@CT-GIA@@*/', () => 'window.__ctKhongMayChu=1;' + strip(R('client/ct-gia.js'))); // công thức dựng sẵn trên máy chủ (client/ct-gia.js)
const css = R('client/app1.css') + R('client/app2.css') + R('client/responsive.css') + R('client/lesson.css') + R('client/chat.css') + R('client/tuluan.css') + R('client/tram.css') + R('client/jbar.css') + `
.btn[disabled]{opacity:.6}
/* Khung artifact đã chừa tai thỏ, thanh dưới (padding của :root). App không cộng thêm lần nữa,
   và cao theo khung (100%) thay vì 100dvh, để nút dưới cùng không bị đẩy ra ngoài màn hình (thầy chụp 30/11). */
html{box-sizing:border-box}
.app{height:100%!important}
.scr{padding-top:0!important;padding-bottom:0!important}
.ls-top{padding-top:12px!important}.ls-zx{top:10px!important}.tl-top{padding-top:10px!important}
.chat-dock{padding-bottom:14px!important}.ls-foot,.tl-foot{padding-bottom:14px!important}.ls-sheet-content{padding-bottom:20px!important}`;
let js = R('client/app.js');
js = must(js, '/*@@LIB@@*/', lib);
js = must(js, '@@FX@@', R('client/fx.js'));
js = must(js, '@@SVG@@', R('client/svg.js'));
js = must(js, '@@Q2@@', R('client/q2.js'));
// Hình mẫu có thao tác: như scripts/build-app.mjs, trang chỉ giữ phần dùng chung, mỗi hình một file app tải khi bài cần
// (artifact một trang nên các file đó nằm trong bảng LAZY bên dưới, xem đoạn "File app tải sau").
const HM = hinhMauTach(c => c);
js = must(js, '/*@@LESSON@@*/', ['client/chonkiem.js', 'client/ctsvg.js', 'client/hinhmau.js', 'client/th-icon.js'].map(f => strip(R(f))).join('\n') + '\n' + HM.bang + '\n' + R('client/lesson.js') + '\n' + strip(R('client/chat.js')) + '\n' + strip(R('client/tai-truoc.js')) + '\n' + strip(R('client/tuluan.js')) + '\n' + R('client/khung-tram.js') + '\n' + R('client/tram.js') + '\n' + R('client/cuoi-chuong.js'));
// File app tải sau (fetch rồi chạy): âm bản đồ, lý thuyết bậc thang, Luyện tập, Thi đấu… lấy bản build-app đã dựng ở public/;
// hình mẫu (public/hm/), bài lý thuyết mới (public/ly/). Artifact không có máy chủ: trang trả các file này từ bảng LAZY.
const LAZY = {};
for (const f of ['am-ban-do', 'bac-thang', 'ca-nhan', 'dau', 'luyen-tap', 'on-tu-luan', 'xem-lai']) {
  try { LAZY['/' + f + '.js'] = readFileSync(new URL(`../public/${f}.js`, import.meta.url), 'utf8'); } catch { throw new Error(`Thiếu public/${f}.js: chạy node scripts/build-app.mjs trước`); }
}
for (const [f, code] of Object.entries(HM.tep)) LAZY['/hm/' + f + '.js'] = code;
{ const { docLyThuyet } = await import('./ly-thuyet.mjs'), co = {};
  for (const d of await docLyThuyet()) {
    LAZY['/ly/' + d.bai + '.json'] = JSON.stringify(d);
    co[d.bai] = { v: '1', t: Object.keys(d.trams).map(k => +k - 1).sort((a, b) => a - b), hs: !!d.hocsinh };
  }
  js = must(js, '/*@@LY@@*/{}', JSON.stringify(co)); }
const lazyShim = `<script>(function(){var L=${JSON.stringify(LAZY).replace(/</g, '\u003c')},f=window.fetch;
window.fetch=function(u){var p=typeof u==='string'?u.split('?')[0]:'';if(Object.prototype.hasOwnProperty.call(L,p))
return Promise.resolve(new Response(L[p],{status:200,headers:{'Content-Type':/\.json$/.test(p)?'application/json':'text/javascript'}}));
return f.apply(this,arguments)}})();</script>`;
// Artifact chỉ có một trang: chép thẳng công cụ giáo viên vào (bản thật tải riêng public/gv.js)
js = must(js, '/*@@GV@@*/', gvSource());
js = must(js, '@@ART@@', R('client/art.js') + R('client/items.js') + R('client/avatar-du-lieu.js') + R('client/avatar-anh.js')); // như build-app (avatar ảnh)
// Artifact chỉ có một trang: nhúng ảnh Cherry (public/cherry/*.webp) thay cho đường dẫn tải riêng của bản thật
js = must(js, "CHERRY_IMG[n]='/cherry/'+n+'.webp?v='+CHERRY_V", "CHERRY_IMG[n]=CHERRY_DATA[n]");
// Hình TikZ đã dịch trên máy (ngan-hang/hinh/<sha1>.svgz, danh-muc.json): nhúng vào bản artifact (không có máy chủ /hinh/)
{
  const dir = new URL('../ngan-hang/hinh/', import.meta.url);
  let dm = {}; try { dm = JSON.parse(readFileSync(new URL('danh-muc.json', dir), 'utf8')); } catch {}
  const { gunzipSync } = await import('node:zlib');
  const figs = {}, data = {};
  for (const [h, v] of Object.entries(dm)) {
    try { data[h] = 'data:image/svg+xml;base64,' + gunzipSync(readFileSync(new URL(h + '.svgz', dir))).toString('base64'); figs[v.tikz] = h; } catch {}
  }
  js = must(js, '<script>\n{', '<script>\nvar FIGS=' + JSON.stringify(figs) + ',FIGDATA=' + JSON.stringify(data) + ';\n{'); // trong thẻ script (đặt trước thẻ thì hiện thành chữ trên trang)
  js = must(js, 'src="/hinh/${hash}"', 'src="${FIGDATA[hash]||\'/hinh/\'+hash}"');
}
js = must(js, 'const CHERRY_V=1,', 'const CHERRY_DATA=' + JSON.stringify(Object.fromEntries(readdirSync(new URL('../public/cherry/', import.meta.url)).filter(f => f.endsWith('.webp')).map(f => [f.slice(0, -5), 'data:image/webp;base64,' + readFileSync(new URL('../public/cherry/' + f, import.meta.url)).toString('base64')]))) + ';const CHERRY_V=1,');
// Ảnh đời sống \anh (public/tinh-huong/*.webp): bản thật tải file riêng, artifact một trang thì nhúng
const ANH_DIR = new URL('../public/tinh-huong/', import.meta.url);
const anhData = (() => { try { return readdirSync(ANH_DIR).filter(f => f.endsWith('.webp')); } catch { return []; } })()
  .map(f => ['tinh-huong/' + f, 'data:image/webp;base64,' + readFileSync(new URL(f, ANH_DIR)).toString('base64')]);
js = must(js, 'const CHAT_ANH_DATA = null;', 'const CHAT_ANH_DATA = ' + JSON.stringify(Object.fromEntries(anhData)) + ';');
// Ảnh nhân vật tròn (public/avatar/a*.webp): artifact đăng từ file thì kèm thư mục avatar/ cạnh trang, gọi theo đường tương đối
js = must(js, "AVA_DIR='/avatar/'", "AVA_DIR='avatar/'");
js = must(js, 'if(!window.claude||!claude.use)', 'if(!window.DEMO)');
js = must(js, 'claude.use(', 'DEMO.use(');
js = must(js, "$('#intro').onclick=()=>{sfx.win();start()};", "$('#intro').onclick=()=>{sfx.win();start()};window.__cherryUp=1;");

let html = head + css + mj + R('client/body.html') + shim + '<!--@@LAZY@@-->' + js;
html = html.replace('</style>', () => R('client/mathjax-svg.css') + R('client/hinh-so.css') + R('client/hinh-hoc.css') + R('client/luoi.css') + R('client/bieu-do.css') + '</style>'); // CSS hình mẫu nhóm B
html = html.replace(/<!DOCTYPE[^>]*>\s*/i, '').replace(/<\/?html[^>]*>\s*/g, '').replace(/<\/?head>\s*/g, '').replace(/<\/?body[^>]*>\s*/g, '')
  .replace(/<meta charset[^>]*>\s*/, '').replace(/<meta name="viewport"[^>]*>\s*/, '');
html = low(html);
html = must(html, '<!--@@LAZY@@-->', lazyShim); // sau low(): mã trong LAZY đã gọn sẵn, esbuild đọc lại sẽ gỡ lối thoát của dấu nhỏ hơn
mkdirSync(new URL('../xem-thu/', import.meta.url), { recursive: true });
writeFileSync(new URL('../xem-thu/artifact.html', import.meta.url), html);
console.log('Đã tạo xem-thu/artifact.html', (html.length / 1024).toFixed(0) + ' KB');
