// Ghép giao diện (thư mục client/) thành public/app.html, và sinh lib/items.js cho máy chủ.
//   node scripts/build-app.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { transformSync } from 'esbuild';
import { createHash } from 'node:crypto';
import { gvSource, moiNguon, topNames, q2Nguon } from './gv-nguon.mjs';
import { hinhMauTach } from './hinh-mau-tach.mjs';
import { nenSang } from './nen-sang.mjs';
import { mkdirSync, rmSync } from 'node:fs';
const R = p => readFileSync(new URL('../' + p, import.meta.url), 'utf8').replace(/\r\n/g, '\n');
const strip = s => s.replace(/^import .*$\n?/gm, '').replace(/^export (default )?/gm, '');
// Máy cũ / máy yếu (Chrome < 85, Safari < 14): chỉ một cú pháp mới (?. ?? ||= …) là cả app không chạy.
// Hạ cấp toàn bộ mã và CSS trong trang về mức Chrome 64 / Safari 12; các hàm thiếu được bù ở client/head.html.
// JS chỉ bỏ khoảng trắng: nén cú pháp đổi "function f" trong khối thành "let f=function" (mất tên toàn cục) nên không dùng. CSS nén đầy đủ.
const TARGET = ['chrome64', 'safari12'];
const SIDES = (v) => { const p = v.trim().split(/\s+/); const [t, r = t, b = t, l = r] = p; return `top:${t};right:${r};bottom:${b};left:${l}`; };
function oldPhones(html) {
  html = html.replace(/<style>([\s\S]*?)<\/style>/g, (_, c) => {
    let out = transformSync(c, { loader: 'css', target: TARGET, minify: true }).code;
    out = out.replace(/(^|[;{\s])inset\s*:\s*([^;}!]+)(!important)?/g, (_, pre, v, imp) => pre + SIDES(v).split(';').map(x => x + (imp || '')).join(';'));
    return `<style>${out}</style>`;
  });
  return html.replace(/<script>([\s\S]*?)<\/script>/g, (_, c) => `<script>${transformSync(c, { loader: 'js', target: TARGET, minifyWhitespace: true }).code}</script>`);
}
const must = (s, a, b) => { if (!s.includes(a)) throw new Error('Không tìm thấy đoạn cần thay: ' + a.slice(0, 60)); return s.replace(a, () => b); };

const lib = ['lib/params.js', 'lib/bieu-thuc.js', 'lib/hinhhoc.js', 'lib/luoi.js', 'lib/bieudo.js', 'lib/latex.js', 'lib/chat-source.js', 'lib/vua-man.js', 'lib/srs.js', 'lib/rank.js', 'lib/cherry-vang.js', 'lib/bai-giao.js', 'lib/loi-chao.js', 'lib/online.js'].map(f => strip(R(f))).join('\n');
const head0 = R('client/head.html');
let head = head0.slice(0, head0.indexOf('</style>'));
const mj = head0.slice(head0.indexOf('</style>'), head0.indexOf('<!-- =====')).replace('/*@@CT-GIA@@*/', () => strip(R('client/ct-gia.js'))); // công thức dựng sẵn trên máy chủ (client/ct-gia.js)
head = head.replace(/<title>[^<]*<\/title>/, '<title>Học cùng Cherry</title>')
  .replace('<head>', '<head>\n<link rel="manifest" href="/manifest.webmanifest"><link rel="apple-touch-icon" href="/apple-icon.png"><link rel="icon" href="/favicon.png" type="image/png">');
head += R('client/mathjax-svg.css') + R('client/hinh-so.css') + R('client/hinh-hoc.css') + R('client/luoi.css') + R('client/bieu-do.css'); // CSS hình mẫu nhóm B (head kết thúc ngay trước </style>, css nối tiếp)
const css = R('client/app1.css') + R('client/app2.css') + R('client/responsive.css') + R('client/lesson.css') + R('client/chat.css') + R('client/tuluan.css') + R('client/tram.css') + R('client/jbar.css') + `
.gvlink{margin-top:4px;font-size:13px;color:#7a9399;text-decoration:underline;align-self:center}
.figmiss{display:inline-block;padding:6px 10px;border-radius:8px;background:#fff3c4;color:#7a5a00;font-size:13px}
img.fig{display:block;max-width:100%;height:auto;margin:8px auto;background:#fff;border-radius:8px}
.btn[disabled]{opacity:.6}`;

let js = R('client/app.js');
js = must(js, '/*@@LIB@@*/', lib);
js = must(js, '@@FX@@', R('client/fx.js'));
js = must(js, '@@SVG@@', R('client/svg.js'));
// Dạng câu kéo/chạm thẻ (client/q2.js + q2.css, 09/12/2026): file riêng public/q2.js, app tải khi sắp gặp câu dạng này (client/app.js loadQ2)
js = must(js, '@@Q2@@', '');
{ const q2 = transformSync(q2Nguon(TARGET) + `\nObject.assign(window,{${topNames(R('client/q2.js')).join(',')}});window.__q2OK=1;\n`, { loader: 'js', target: TARGET, minifyWhitespace: true }).code;
  js = must(js, '@@Q2V@@', createHash('sha1').update(q2).digest('hex').slice(0, 10));
  writeFileSync(new URL('../public/q2.js', import.meta.url), q2); }
// Hình mẫu có thao tác (taphop, trucso, luoi…): KHÔNG gói vào trang. Mỗi file thành public/hm/<tên>.js, bài cần mới tải
// (thầy chốt 02/12/2026: học tới đâu tải tới đó; client/hinh-mau-bang.js, scripts/hinh-mau-tach.mjs). Trong trang chỉ giữ phần dùng chung:
// chonkiem.js (chọn rồi Kiểm tra), ctsvg.js (công thức SVG), hinhmau.js (căn, hằng đẳng thức, cát tuyến: bài giảng cũ dùng), th-icon.js (biểu tượng trong chữ).
const HM = hinhMauTach(c => transformSync(c, { loader: 'js', target: TARGET, minifyWhitespace: true }).code);
js = must(js, '/*@@LESSON@@*/', ['client/chonkiem.js', 'client/ctsvg.js', 'client/hinhmau.js', 'client/th-icon.js'].map(f => strip(R(f))).join('\n') + '\n' + HM.bang + '\n' + R('client/lesson.js') + '\n' + strip(R('client/chat.js')) + '\n' + strip(R('client/tai-truoc.js')) + '\n' + strip(R('client/tuluan.js')) + '\n' + R('client/khung-tram.js') + '\n' + R('client/tram.js') + '\n' + R('client/cuoi-chuong.js'));
js = must(js, '@@ART@@', R('client/art.js') + R('client/items.js') + R('client/avatar-du-lieu.js') + R('client/avatar-anh.js')); // avatar ảnh: P.avatar 12..19
js = must(js, "function login(view='in',msg=''){", "function login_artifact(view='in',msg=''){");
js = must(js, 'function start(){', 'function start_artifact(){');
js = must(js, 'async function changePin(o,n){', 'async function changePin_artifact(o,n){');
js = must(js, "const doc=PLAYERS.find(x=>x.id===ACC.id);if(doc)mergeP(doc);", "const doc=SERVERP||PLAYERS.find(x=>x.id===ACC.id);SERVERP=null;if(doc)mergeP(doc);");
// Đăng xuất: gửi nốt tiến độ còn chờ (gom 20 giây – 2 phút) rồi mới huỷ phiên trên máy chủ
js = must(js, 'function logout(view){ACC=null;', "function logout(view){flushMine();const w=wq;pushForget().finally(()=>w.finally(()=>api('/api/auth/logout',{}).catch(()=>{})));TEACHER=false;ACC=null;");
js = must(js, 'const tex=s=>brOut(esc(s))', 'const tex=s=>brOut(figImg(esc(figSwap(s))))');
js = must(js, "wq=wq.then(()=>DB.doc('players/'+id).set(part,{keepalive}))", "wq=wq.then(()=>DB.doc('players/'+id).set(part,{keepalive}).then(r=>{if(ACC&&ACC.id===id)reconcile(part,r)}))");
// Bản thật: không còn bước "Chạm để bắt đầu"; mở link là vào thẳng (màn chờ chỉ hiện logo, tên app, tên CLB)
js = must(js, "$('#intro').onclick=()=>{sfx.win();start()};", R('client/real.js').replace('/*@@KHO-BAI@@*/', () => strip(R('client/kho-bai.js')))); // kho bài lưu trên máy (client/kho-bai.js)
const a = js.indexOf("(async()=>{if(!window.claude");
const b = js.lastIndexOf('})();', js.lastIndexOf('</script>'));
if (a < 0 || b < a) throw new Error('Không tìm thấy khối khởi động artifact');
js = js.slice(0, a) + js.slice(b + 5);

// Công cụ giáo viên: file riêng public/gv.js, chỉ tải khi thầy đăng nhập (client/app.js loadGV). Máy học sinh không tải.
const gv = transformSync(gvSource(), { loader: 'js', target: TARGET, minifyWhitespace: true }).code;
js = must(js, '/*@@GV@@*/', '');
// iPhone 8 iOS 16 (06/12/2026): mã app nằm trong khối { … } có eval (nạp gv.js, luyen-tap.js, hm…) thì Safari 16 tra sai
// phạm vi biến ("Can't find variable: SESS") và kẹt ở màn chào. Bọc bằng hàm (function(){ … })() thay cho khối trần.
js = must(js, '<script>\n{\n', '<script>\n(function(){\n');
{ const e = js.lastIndexOf('}\n</script>'); if (e < 0) throw new Error('Không tìm thấy cuối khối mã app'); js = js.slice(0, e) + '})();\n</script>' + js.slice(e + 11); }
js = must(js, '@@GVV@@', createHash('sha1').update(gv).digest('hex').slice(0, 10));
writeFileSync(new URL('../public/gv.js', import.meta.url), gv);
// Bản mới cho học sinh (trang chủ danh sách, thanh dưới, Thử thách): public/moi.js, mọi tài khoản tải lúc đăng nhập (client/app.js loadMoi)
// Cờ vua (client/co-vua.js + css, luật và máy chơi ở lib/): file riêng public/co-vua.js, tải khi em mở (client/thu-thach.js ttCoVua)
const coCss = transformSync(R('client/co-vua.css'), { loader: 'css', target: TARGET, minify: true }).code;
const coVua = transformSync(R('client/co-vua-quan.js') + `(function(){
${strip(R('lib/co-vua-luat.js'))}
${strip(R('lib/co-vua-may.js'))}
${R('client/co-vua-the.js')}
${R('client/co-vua.js')}
var s=document.createElement('style');s.textContent=${JSON.stringify(coCss)};document.head.appendChild(s);
window.coVuaMo=coVuaMo;window.__coOK=1})();
`, { loader: 'js', target: TARGET, minifyWhitespace: true }).code;
writeFileSync(new URL('../public/co-vua.js', import.meta.url), coVua);
// Đong nước (client/dong-nuoc.js + css + kho màn, bộ giải lib/dong-nuoc.js): file riêng public/dong-nuoc.js (client/thu-thach.js ttDongNuoc)
const dnCss = transformSync(R('client/dong-nuoc.css'), { loader: 'css', target: TARGET, minify: true }).code;
const dongNuoc = transformSync(`(function(){
${strip(R('lib/dong-nuoc.js'))}
${R('client/dong-nuoc-man.js')}
${R('client/dong-nuoc.js')}
var s=document.createElement('style');s.textContent=${JSON.stringify(dnCss)};document.head.appendChild(s);
window.dongNuocMo=dnDs;window.__dnOK=1})();
`, { loader: 'js', target: TARGET, minifyWhitespace: true }).code;
writeFileSync(new URL('../public/dong-nuoc.js', import.meta.url), dongNuoc);
const moi = transformSync(must(must(moiNguon(), '@@COVUAV@@', createHash('sha1').update(coVua).digest('hex').slice(0, 10)), '@@DONGNUOCV@@', createHash('sha1').update(dongNuoc).digest('hex').slice(0, 10)), { loader: 'js', target: TARGET, minifyWhitespace: true }).code;
js = must(js, '@@MOIV@@', createHash('sha1').update(moi).digest('hex').slice(0, 10));
writeFileSync(new URL('../public/moi.js', import.meta.url), moi);
// Đấu 1–1 (client/dau.js + dau.css): file riêng public/dau.js, chỉ tải khi em mở Đấu 1–1 (client/app.js loadDau)
const dauJs = R('client/dau.js'), dauCss = transformSync(R('client/dau.css'), { loader: 'css', target: TARGET, minify: true }).code;
const dau = transformSync(dauJs + `
(function(){var s=document.createElement('style');s.textContent=${JSON.stringify(dauCss)};document.head.appendChild(s)})();
Object.assign(window,{${topNames(dauJs).join(',')}});window.__dauOK=1;
`, { loader: 'js', target: TARGET, minifyWhitespace: true }).code;
js = must(js, '@@DAUV@@', createHash('sha1').update(dau).digest('hex').slice(0, 10));
writeFileSync(new URL('../public/dau.js', import.meta.url), dau);
// Xem lại bài làm Thi đấu (client/xem-lai.js): file riêng public/xem-lai.js, chỉ tải khi em bấm xem (client/app.js loadXL)
const xlJs = R('client/xem-lai.js');
const xl = transformSync(xlJs + `
Object.assign(window,{${topNames(xlJs).join(',')}});window.__xlOK=1;
`, { loader: 'js', target: TARGET, minifyWhitespace: true }).code;
js = must(js, '@@XLV@@', createHash('sha1').update(xl).digest('hex').slice(0, 10));
writeFileSync(new URL('../public/xem-lai.js', import.meta.url), xl);
// Đề ôn tự luận dạng chat (client/on-tu-luan.js): file riêng public/on-tu-luan.js, chỉ tải khi em mở đề (client/app.js loadOTL)
const otlJs = R('client/on-tu-luan.js');
const otl = transformSync(otlJs + `
Object.assign(window,{${topNames(otlJs).join(',')}});window.__otlOK=1;
`, { loader: 'js', target: TARGET, minifyWhitespace: true }).code;
js = must(js, '@@OTLV@@', createHash('sha1').update(otl).digest('hex').slice(0, 10));
writeFileSync(new URL('../public/on-tu-luan.js', import.meta.url), otl);
// Bảng Luyện tập (client/luyen-tap.js, 05/12/2026): file riêng public/luyen-tap.js, app tải sẵn khi bản đồ hiện (client/app.js loadLT)
const ltJs = R('client/luyen-tap.js');
const ltOut = transformSync(ltJs + `
Object.assign(window,{${topNames(ltJs).join(',')}});window.__ltOK=1;
`, { loader: 'js', target: TARGET, minifyWhitespace: true }).code;
js = must(js, '@@LTV@@', createHash('sha1').update(ltOut).digest('hex').slice(0, 10));
writeFileSync(new URL('../public/luyen-tap.js', import.meta.url), ltOut);
// Trang cá nhân, Thành tích, Cửa hàng, Sân khấu (client/ca-nhan.js, 05/12/2026): file riêng public/ca-nhan.js, app tải sẵn khi bản đồ hiện (client/app.js loadCN)
const cnJs = R('client/ca-nhan.js');
const cnOut = transformSync(cnJs + `
Object.assign(window,{${topNames(cnJs).join(',')}});window.__cnOK=1;
`, { loader: 'js', target: TARGET, minifyWhitespace: true }).code;
js = must(js, '@@CNV@@', createHash('sha1').update(cnOut).digest('hex').slice(0, 10));
writeFileSync(new URL('../public/ca-nhan.js', import.meta.url), cnOut);
// Lý thuyết bậc thang (06/12/2026, PR #134): bộ máy client/bac-thang.js → public/bac-thang.js (tải khi vào trạm có bài mới, client/tram.js loadBT);
// nội dung ly-thuyet/<mã bài>.js → public/ly/<mã>.json; bảng LY_CO trong app chỉ ghi bài nào, trạm nào có bài mới (scripts/ly-thuyet.mjs).
const btJs = R('client/bac-thang.js');
const btOut = transformSync(btJs + `
Object.assign(window,{${topNames(btJs).join(',')}});window.__btOK=1;
`, { loader: 'js', target: TARGET, minifyWhitespace: true }).code;
js = must(js, '@@BTV@@', createHash('sha1').update(btOut).digest('hex').slice(0, 10));
writeFileSync(new URL('../public/bac-thang.js', import.meta.url), btOut);
{ const { docLyThuyet } = await import('./ly-thuyet.mjs'), lyDir = new URL('../public/ly/', import.meta.url), co = {};
  rmSync(lyDir, { recursive: true, force: true }); mkdirSync(lyDir, { recursive: true });
  for (const d of await docLyThuyet()) {
    const json = JSON.stringify(d);
    writeFileSync(new URL(d.bai + '.json', lyDir), json);
    co[d.bai] = { v: createHash('sha1').update(json).digest('hex').slice(0, 10), t: Object.keys(d.trams).map(k => +k - 1).sort((a, b) => a - b), hs: !!d.hocsinh };
  }
  js = must(js, '/*@@LY@@*/{}', JSON.stringify(co)); }
const hmDir = new URL('../public/hm/', import.meta.url);
rmSync(hmDir, { recursive: true, force: true }); mkdirSync(hmDir, { recursive: true });
for (const [f, code] of Object.entries(HM.tep)) writeFileSync(new URL(f + '.js', hmDir), code);
// Nền sáng (14/12/2026, scripts/nen-sang.mjs): máy để chế độ sáng mới nạp public/sang.css; chế độ tối giữ giao diện xanh đậm gốc
const sang = transformSync(nenSang(), { loader: 'css', target: TARGET, minify: true }).code;
writeFileSync(new URL('../public/sang.css', import.meta.url), sang);
// (bỏ thẻ theme-color cố định màu xanh đậm: nenTren() trong client/trang-chu.js tự đặt theo màu đầu màn, kể cả nền sáng)
const sangLink = `<link rel=stylesheet href=/sang.css?v=${createHash('sha1').update(sang).digest('hex').slice(0, 6)} media=(prefers-color-scheme:light)>`;
writeFileSync(new URL('../public/app.html', import.meta.url), oldPhones(must(head + css + mj + R('client/body.html') + js, '</head>', sangLink + '</head>')));
writeFileSync(new URL('../lib/items.js', import.meta.url), '// SINH TỰ ĐỘNG từ client/items.js bởi scripts/build-app.mjs. Không sửa trực tiếp.\n' + R('client/items.js') + '\nexport { ITEMS, ITEM, SPECIAL, SLOTS, RAR };\n');
{ // bảng chương trình SGK cho máy chủ (lib/rut-de.js: bài nào thuộc chương nào, để lọc theo mốc chương Thi đấu)
  const A = R('client/app.js'), a = A.indexOf('const CURR={'), b = A.indexOf('\n', A.indexOf('const ALIAS={'));
  if (a < 0 || b < 0) throw new Error('Không thấy CURR / ALIAS trong client/app.js');
  writeFileSync(new URL('../lib/chuong-trinh.js', import.meta.url), '// SINH TỰ ĐỘNG từ client/app.js (CURR, ALIAS) bởi scripts/build-app.mjs. Không sửa trực tiếp.\n' + A.slice(a, b) + '\nexport { CURR, ALIAS };\n');
}
console.log('Đã tạo public/app.html, public/gv.js, lib/items.js và lib/chuong-trinh.js');
