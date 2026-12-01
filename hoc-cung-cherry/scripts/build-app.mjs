// Ghép giao diện (thư mục client/) thành public/app.html, và sinh lib/items.js cho máy chủ.
//   node scripts/build-app.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { transformSync } from 'esbuild';
import { createHash } from 'node:crypto';
import { gvSource } from './gv-nguon.mjs';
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

const lib = ['lib/params.js', 'lib/bieu-thuc.js', 'lib/hinhhoc.js', 'lib/luoi.js', 'lib/bieudo.js', 'lib/latex.js', 'lib/chat-source.js', 'lib/vua-man.js', 'lib/srs.js', 'lib/rank.js', 'lib/cherry-vang.js', 'lib/loi-chao.js', 'lib/online.js'].map(f => strip(R(f))).join('\n');
const head0 = R('client/head.html');
let head = head0.slice(0, head0.indexOf('</style>'));
const mj = head0.slice(head0.indexOf('</style>'), head0.indexOf('<!-- ====='));
head = head.replace(/<title>[^<]*<\/title>/, '<title>Học cùng Cherry</title>')
  .replace('<head>', '<head>\n<link rel="manifest" href="/manifest.webmanifest"><meta name="theme-color" content="#0b4654"><link rel="apple-touch-icon" href="/apple-icon.png"><link rel="icon" href="/icon.svg" type="image/svg+xml">');
head += R('client/hinh-so.css') + R('client/hinh-hoc.css') + R('client/luoi.css') + R('client/bieu-do.css'); // CSS hình mẫu nhóm B (head kết thúc ngay trước </style>, css nối tiếp)
const css = R('client/app1.css') + R('client/app2.css') + R('client/responsive.css') + R('client/lesson.css') + R('client/chat.css') + R('client/tuluan.css') + R('client/tram.css') + R('client/jbar.css') + `
.gvlink{margin-top:4px;font-size:13px;color:#7a9399;text-decoration:underline;align-self:center}
.figmiss{display:inline-block;padding:6px 10px;border-radius:8px;background:#fff3c4;color:#7a5a00;font-size:13px}
img.fig{display:block;max-width:100%;height:auto;margin:8px auto;background:#fff;border-radius:8px}
.btn[disabled]{opacity:.6}`;

let js = R('client/app.js');
js = must(js, '/*@@LIB@@*/', lib);
js = must(js, '@@FX@@', R('client/fx.js'));
js = must(js, '@@SVG@@', R('client/svg.js'));
js = must(js, '@@Q2@@', R('client/q2.js'));
// Hình mẫu nhóm B (trục số chia phần, hàng – lớp, tọa độ): chèn trước phần bài học, cùng một khối mã
js = must(js, '/*@@LESSON@@*/', ['client/chonkiem.js', 'client/trucso.js', 'client/hanglop.js', 'client/toado.js', 'client/hinhhoc.js'].map(f => strip(R(f))).join('\n') + '\n/*@@LESSON@@*/');
// Hình mẫu nhóm D (tập nghiệm trên trục số, phân tích ra thừa số theo cột dọc): sau nhóm B (dùng client/chonkiem.js)
js = must(js, '/*@@LESSON@@*/', ['client/tapnghiem.js', 'client/cotdoc.js'].map(f => strip(R(f))).join('\n') + '\n/*@@LESSON@@*/');
// Hình mẫu nhóm E (công thức SVG, phân loại thẻ, diện tích chia ô)
js = must(js, '/*@@LESSON@@*/', ['client/ctsvg.js', 'client/phanloai.js', 'client/dientich.js'].map(f => strip(R(f))).join('\n') + '\n/*@@LESSON@@*/');
// Hình mẫu biểu đồ thống kê (tranh, cột, cột kép, đoạn thẳng, quạt tròn)
js = must(js, '/*@@LESSON@@*/', strip(R('client/bieudo.js')) + '\n/*@@LESSON@@*/');
// Hình mẫu nhóm G (lưới ô vuông, thẻ hình đối xứng, chọn cụm chữ)
js = must(js, '/*@@LESSON@@*/', ['client/luoi.js', 'client/doixung.js', 'client/chonchu.js'].map(f => strip(R(f))).join('\n') + '\n/*@@LESSON@@*/');
js = must(js, '/*@@LESSON@@*/', strip(R('client/hinhmau.js')) + '\n' + strip(R('client/taphop.js')) + '\n' + strip(R('client/tiaso.js')) + '\n' + strip(R('client/tinhbuoc.js')) + '\n' + strip(R('client/luythua.js')) + '\n' + R('client/lesson.js') + '\n' + strip(R('client/chat.js')) + '\n' + strip(R('client/tai-truoc.js')) + '\n' + strip(R('client/tuluan.js')) + '\n' + R('client/khung-tram.js') + '\n' + R('client/tram.js'));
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
js = must(js, "$('#intro').onclick=()=>{sfx.win();start()};", R('client/real.js'));
const a = js.indexOf("(async()=>{if(!window.claude");
const b = js.lastIndexOf('})();', js.lastIndexOf('</script>'));
if (a < 0 || b < a) throw new Error('Không tìm thấy khối khởi động artifact');
js = js.slice(0, a) + js.slice(b + 5);

// Công cụ giáo viên: file riêng public/gv.js, chỉ tải khi thầy đăng nhập (client/app.js loadGV). Máy học sinh không tải.
const gv = transformSync(gvSource(), { loader: 'js', target: TARGET, minifyWhitespace: true }).code;
js = must(js, '/*@@GV@@*/', '');
js = must(js, '@@GVV@@', createHash('sha1').update(gv).digest('hex').slice(0, 10));
writeFileSync(new URL('../public/gv.js', import.meta.url), gv);
writeFileSync(new URL('../public/app.html', import.meta.url), oldPhones(head + css + mj + R('client/body.html') + js));
writeFileSync(new URL('../lib/items.js', import.meta.url), '// SINH TỰ ĐỘNG từ client/items.js bởi scripts/build-app.mjs. Không sửa trực tiếp.\n' + R('client/items.js') + '\nexport { ITEMS, ITEM, SPECIAL, SLOTS, RAR };\n');
console.log('Đã tạo public/app.html, public/gv.js và lib/items.js');
