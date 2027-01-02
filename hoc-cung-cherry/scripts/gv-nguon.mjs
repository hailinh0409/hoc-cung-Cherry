// Công cụ giáo viên (client/gv.js): thêm dòng gắn mọi hàm, hằng cấp ngoài cùng lên window.
// Bản thật chạy gv.js bằng eval bên trong hàm loadGV (client/app.js), nên tên khai báo trong đó chỉ sống trong lần eval;
// gắn lên window thì mã của app gọi bank(), qedit()… như cũ. Dùng chung cho build-app.mjs và build-artifact.mjs.
import { readFileSync } from 'node:fs';
import { transformSync } from 'esbuild';

// Tên khai báo ở cấp ngoài cùng: function / async function / const|let (kể cả "const A=…,B=…" ở độ sâu 0)
export function topNames(src) {
  const names = [];
  for (const line of src.split('\n')) {
    let m = line.match(/^(?:async\s+)?function\s+([\w$]+)/);
    if (m) { names.push(m[1]); continue; }
    m = line.match(/^(?:const|let)\s+/);
    if (!m) continue;
    let depth = 0, q = null, i = m[0].length, expectName = true;
    for (; i < line.length; i++) {
      const c = line[i];
      if (q) { if (c === '\\') i++; else if (c === q) q = null; continue; }
      if (expectName && depth === 0) {
        const n = line.slice(i).match(/^\s*([\w$]+)\s*=/);
        if (n) { names.push(n[1]); i += n[0].length - 1; expectName = false; continue; }
      }
      if (c === '"' || c === "'" || c === '`') q = c;
      else if ('([{'.includes(c)) depth++;
      else if (')]}'.includes(c)) depth--;
      else if (c === ',' && depth === 0) expectName = true;
      else if (c === ';' && depth === 0) break;
    }
  }
  return [...new Set(names)];
}

export function gvSource() {
  const R = f => readFileSync(new URL('../client/' + f, import.meta.url), 'utf8').replace(/\r\n/g, '\n');
  const src = R('gv.js') + '\n' + R('gv-bai-giao.js') + '\n' + R('gv-dan-de.js'); // gv-dan-de.js: dán đề .tex của thầy; gv-bai-giao.js: theo dõi từng bài đã giao
  return src + `\nObject.assign(window,{${topNames(src).join(',')}});window.__gvOK=1;\n`;
}

// Bản mới cho học sinh (thầy mở 11/12/2026): thanh dưới 4 mục + Trang chủ danh sách (client/trang-chu.js, .css)
// và Thử thách 60 giây (client/thu-thach.js, .css), khu Chuyên Toán (client/chuyen-toan.js, .css), môn Tiếng Anh (client/anh.js, .css), đề ôn tập dạng cuộn (client/de-cuon.js, .css). Gói thành public/moi.js, mọi tài khoản tải lúc đăng nhập (client/app.js loadMoi).
export function moiNguon() {
  const R = f => readFileSync(new URL('../client/' + f, import.meta.url), 'utf8').replace(/\r\n/g, '\n');
  const src = R('trang-chu.js') + '\n' + R('qua.js') + '\n' + R('thu-thach.js') + '\n' + R('do-iq.js') + '\n' + R('duong-man.js') + '\n' + R('chuyen-toan.js') + '\n' + R('anh.js') + '\n' + R('de-cuon.js') + '\n' + R('vao-giao.js');
  const css = transformSync(R('trang-chu.css') + '\n' + R('qua.css') + '\n' + R('thu-thach.css') + '\n' + R('do-iq.css') + '\n' + R('duong-man.css') + '\n' + R('chuyen-toan.css') + '\n' + R('anh.css') + '\n' + R('de-cuon.css'), { loader: 'css', target: ['chrome64', 'safari12'], minify: true }).code;
  return src + `\n(function(){var s=document.createElement('style');s.textContent=${JSON.stringify(css)};document.head.appendChild(s)})();`
    + `\nObject.assign(window,{${topNames(src).join(',')}});window.__moiOK=1;\n`;
}

// Dạng câu kéo/chạm thẻ (client/q2.js) kèm CSS của nó (client/q2.css, nén) thay vào chỗ '@@Q2CSS@@' (09/12/2026)
export function q2Nguon(target) {
  const R = f => readFileSync(new URL('../' + f, import.meta.url), 'utf8').replace(/\r\n/g, '\n');
  const css = transformSync(R('client/q2.css'), { loader: 'css', target, minify: true }).code.trim();
  return R('client/q2.js').replace("'@@Q2CSS@@'", () => JSON.stringify(css));
}
