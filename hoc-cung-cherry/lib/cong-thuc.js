// Dựng công thức trên máy chủ (02/12/2026, thầy: iPhone 8, Android cũ phải mượt).
// Máy học sinh không tải MathJax (874 KB – 2 MB mã) nữa: app gửi danh sách công thức của màn/trạm, máy chủ dựng bằng đúng
// MathJax 4 + phông mathjax-newcm (như bản chạy trên máy trước đây), trả về SVG; app chỉ gắn vào trang (client/ct-gia.js).
// Khóa: 'I' + TeX (công thức trong dòng) hoặc 'D' + TeX (công thức đứng riêng dòng).
// Kết quả: { ct: {khóa: '<mjx-container…>'}, defs: {id: '<path id=… d=…>'} }. Nét chữ dùng chung (fontCache global):
// mỗi công thức chỉ chứa <use href="#MJX-…">, nét chữ gửi riêng một lần, app gom vào một <svg> ẩn.
import { mathjax } from '@mathjax/src/mjs/mathjax.js';
import { TeX } from '@mathjax/src/mjs/input/tex.js';
import { SVG } from '@mathjax/src/mjs/output/svg.js';
import { liteAdaptor } from '@mathjax/src/mjs/adaptors/liteAdaptor.js';
import { RegisterHTMLHandler } from '@mathjax/src/mjs/handlers/html.js';
import '@mathjax/src/mjs/input/tex/base/BaseConfiguration.js';
import '@mathjax/src/mjs/input/tex/ams/AmsConfiguration.js';
import '@mathjax/src/mjs/input/tex/newcommand/NewcommandConfiguration.js';
import '@mathjax/src/mjs/input/tex/cancel/CancelConfiguration.js';
import '@mathjax/src/mjs/input/tex/color/ColorConfiguration.js';
import '@mathjax/src/mjs/input/tex/boldsymbol/BoldsymbolConfiguration.js';
import '@mathjax/src/mjs/input/tex/mathtools/MathtoolsConfiguration.js';
import '@mathjax/src/mjs/input/tex/textmacros/TextMacrosConfiguration.js';
import { MathJaxNewcmFont } from '@mathjax/mathjax-newcm-font/mjs/svg.js';

export const CT_TOI_DA = 400, CT_DAI_TOI_DA = 1000;
// Phần phông nạp thêm khi cần (chữ Việt trong \text, ℕ ℤ ℚ ℝ, kí hiệu toán hiếm): nạp từ node_modules
// Viết sẵn từng đường dẫn (không ghép chuỗi) để bản build của Next tìm thấy file; bỏ các bộ chữ không dùng (Ả Rập, Kirin, chữ nổi…).
const PHONG = {
  'latin': () => import('@mathjax/mathjax-newcm-font/mjs/svg/dynamic/latin.js'),
  'latin-b': () => import('@mathjax/mathjax-newcm-font/mjs/svg/dynamic/latin-b.js'),
  'latin-i': () => import('@mathjax/mathjax-newcm-font/mjs/svg/dynamic/latin-i.js'),
  'latin-bi': () => import('@mathjax/mathjax-newcm-font/mjs/svg/dynamic/latin-bi.js'),
  'double-struck': () => import('@mathjax/mathjax-newcm-font/mjs/svg/dynamic/double-struck.js'),
  'math': () => import('@mathjax/mathjax-newcm-font/mjs/svg/dynamic/math.js'),
  'symbols': () => import('@mathjax/mathjax-newcm-font/mjs/svg/dynamic/symbols.js'),
  'symbols-b-i': () => import('@mathjax/mathjax-newcm-font/mjs/svg/dynamic/symbols-b-i.js'),
  'arrows': () => import('@mathjax/mathjax-newcm-font/mjs/svg/dynamic/arrows.js'),
  'marrows': () => import('@mathjax/mathjax-newcm-font/mjs/svg/dynamic/marrows.js'),
  'greek': () => import('@mathjax/mathjax-newcm-font/mjs/svg/dynamic/greek.js'),
  'greek-ss': () => import('@mathjax/mathjax-newcm-font/mjs/svg/dynamic/greek-ss.js'),
  'accents': () => import('@mathjax/mathjax-newcm-font/mjs/svg/dynamic/accents.js'),
  'accents-b-i': () => import('@mathjax/mathjax-newcm-font/mjs/svg/dynamic/accents-b-i.js'),
  'shapes': () => import('@mathjax/mathjax-newcm-font/mjs/svg/dynamic/shapes.js'),
  'mshapes': () => import('@mathjax/mathjax-newcm-font/mjs/svg/dynamic/mshapes.js'),
  'variants': () => import('@mathjax/mathjax-newcm-font/mjs/svg/dynamic/variants.js'),
  'calligraphic': () => import('@mathjax/mathjax-newcm-font/mjs/svg/dynamic/calligraphic.js'),
  'fraktur': () => import('@mathjax/mathjax-newcm-font/mjs/svg/dynamic/fraktur.js'),
  'script': () => import('@mathjax/mathjax-newcm-font/mjs/svg/dynamic/script.js'),
  'PUA': () => import('@mathjax/mathjax-newcm-font/mjs/svg/dynamic/PUA.js'),
  'sans-serif': () => import('@mathjax/mathjax-newcm-font/mjs/svg/dynamic/sans-serif.js'),
  'sans-serif-b': () => import('@mathjax/mathjax-newcm-font/mjs/svg/dynamic/sans-serif-b.js'),
  'sans-serif-i': () => import('@mathjax/mathjax-newcm-font/mjs/svg/dynamic/sans-serif-i.js'),
  'sans-serif-bi': () => import('@mathjax/mathjax-newcm-font/mjs/svg/dynamic/sans-serif-bi.js'),
  'monospace': () => import('@mathjax/mathjax-newcm-font/mjs/svg/dynamic/monospace.js'),
};
mathjax.asyncLoad = name => {
  const k = (/dynamic\/([\w-]+)\.js$/.exec(name) || [])[1];
  return PHONG[k] ? PHONG[k]() : Promise.reject(new Error('Không có phần phông ' + name));
};

let doc, adaptor;
const KHO = new Map(), NET = new Map(); // khóa → {html, ids}; id nét chữ → <path>
function moi() {
  if (doc) return;
  adaptor = liteAdaptor();
  RegisterHTMLHandler(adaptor);
  // Cùng cấu hình MathJax 4 trước đây chạy trên máy (client/head.html): cỡ 92% (04/12/2026: 115% làm công thức to ~1,3 lần chữ Be Vietnam Pro; 92% chỉ nhỉnh hơn chữ ~4%), công thức dài tự xuống dòng
  doc = mathjax.document('', {
    InputJax: new TeX({ packages: ['base', 'ams', 'newcommand', 'cancel', 'color', 'boldsymbol', 'mathtools', 'textmacros'] }),
    OutputJax: new SVG({ fontData: MathJaxNewcmFont, fontCache: 'global', scale: 0.92, displayOverflow: 'linebreak', linebreaks: { inline: true } }),
  });
}
const gon = h => h.replace(/ data-(mml-node|latex|latex-item|c|semantic-[a-z-]+)="[^"]*"/g, '');

async function mot(khoa) {
  if (KHO.has(khoa)) return KHO.get(khoa);
  moi();
  const tex = khoa.slice(1), display = khoa[0] === 'D';
  let html;
  try { html = gon(adaptor.outerHTML(await mathjax.handleRetriesFor(() => doc.convert(tex, { display })))); }
  catch { html = null; }
  if (html && /data-mjx-error|<merror/.test(html)) html = null; // lỗi cú pháp: để app tự xử lí (hiện chữ thô như MathJax)
  const ids = html ? [...new Set([...html.matchAll(/href="#([^"]+)"/g)].map(m => m[1]))] : [];
  const r = { html, ids };
  if (KHO.size > 50000) KHO.clear();
  KHO.set(khoa, r);
  return r;
}
function netChu(ids) {
  const thieu = ids.filter(id => !NET.has(id));
  if (thieu.length) {
    const cache = adaptor.outerHTML(doc.outputJax.fontCache.getCache());
    for (const m of cache.matchAll(/<path id="([^"]+)"[^>]*>(?:<\/path>)?/g)) if (!NET.has(m[1])) NET.set(m[1], m[0].replace(/<\/path>$/, '').replace(/>$/, '/>'));
  }
  return Object.fromEntries(ids.map(id => [id, NET.get(id)]).filter(([, v]) => v));
}

// co: id nét chữ app đã có (client/ct-gia.js), không gửi lại
export async function veCongThuc(ds, co = []) {
  const ct = {}, ids = new Set(), daCo = new Set(co);
  for (const khoa of ds) {
    if (typeof khoa !== 'string' || !/^[ID]/.test(khoa) || khoa.length > CT_DAI_TOI_DA + 1) continue;
    const r = await mot(khoa);
    ct[khoa] = r.html;
    r.ids.forEach(i => ids.add(i));
  }
  return { ct, defs: doc ? netChu([...ids].filter(i => !daCo.has(i))) : {} };
}

// CSS MathJax tự chèn khi chạy trên máy (đầu ra SVG): app đưa sẵn vào trang (scripts/build-app.mjs)
export function cssMathJax() {
  moi();
  return adaptor.textContent(doc.outputJax.styleSheet(doc));
}
