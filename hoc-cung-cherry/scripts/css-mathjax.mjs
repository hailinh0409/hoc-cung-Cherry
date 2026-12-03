// Sinh client/mathjax-svg.css: CSS mà MathJax 4 (đầu ra SVG) tự chèn khi chạy trên máy. Nay công thức dựng trên máy chủ
// (lib/cong-thuc.js) nên app đưa sẵn CSS này vào trang (scripts/build-app.mjs). Chạy lại khi nâng phiên bản MathJax.
//   node scripts/css-mathjax.mjs
import { writeFileSync } from 'node:fs';
import { transformSync } from 'esbuild';
import { cssMathJax } from '../lib/cong-thuc.js';
let css = cssMathJax()
  // bỏ phần tô sáng của trình đọc toán (app đã tắt) và phần cho chế độ tối
  .replace(/rect\[data-sre-highlighter[^{]*\{[^}]*\}/g, '')
  .replace(/@media \(prefers-color-scheme: dark\) \{\s*rect\[data-sre[^{]*\{[^}]*\}\s*\}/g, '');
css = transformSync(css, { loader: 'css', minify: true }).code;
writeFileSync(new URL('../client/mathjax-svg.css', import.meta.url), '/* SINH TỰ ĐỘNG bởi scripts/css-mathjax.mjs (CSS của MathJax 4, đầu ra SVG). Không sửa trực tiếp. */\n' + css);
console.log('client/mathjax-svg.css', css.length, 'B');
