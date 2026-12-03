// Hình mẫu có thao tác: học tới đâu tải tới đó (thầy chốt 02/12/2026). Dùng cho scripts/build-app.mjs.
// Đọc client/hinh-mau-bang.js (dòng import + bảng KEO_THA, mỗi loại hình một dòng) rồi trả về:
//   bang: mã của hinh-mau-bang.js cho app.html — KEO_THA rỗng, HM_TEP (tên hình → tên file), HM_V (mã băm từng file);
//   tep:  { tên file: mã } — mỗi file là mã hình + dòng tự điền KEO_THA['…'] khi được tải (public/hm/<tên file>.js).
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

const R = p => readFileSync(new URL('../' + p, import.meta.url), 'utf8').replace(/\r\n/g, '\n');
const strip = s => s.replace(/^import .*$\n?/gm, '').replace(/^export (default )?/gm, '');
const must = (s, a, b) => { if (!s.includes(a)) throw new Error('hinh-mau-tach: không thấy ' + a.slice(0, 60)); return s.replace(a, () => b); };

export function hinhMauTach(lamGon = s => s) {
  const src = R('client/hinh-mau-bang.js');
  const fileOf = {}; // tên hàm → tên file
  for (const m of src.matchAll(/^import \{([^}]*)\} from '\.\/([\w-]+)\.js';$/gm))
    for (const n of m[1].split(',').map(s => s.trim()).filter(Boolean)) fileOf[n] = m[2];
  const a = src.indexOf('export const KEO_THA = {\n'), b = src.indexOf('\n};\n', a);
  if (a < 0 || b < 0) throw new Error('hinh-mau-tach: không thấy bảng KEO_THA');
  const dong = {}, tepCua = {};
  for (const line of src.slice(a, b).split('\n').slice(1)) {
    const m = line.match(/^\s*'?([\w-]+)'?:\s*(\{.*\}),\s*$/);
    if (!m) continue;
    const draw = m[2].match(/draw:\s*(\w+)/)?.[1], f = fileOf[draw];
    if (!f) throw new Error(`hinh-mau-tach: hình ${m[1]} không rõ file (hàm draw ${draw})`);
    for (const fn of m[2].match(/:\s*([A-Za-z_]\w*)\b(?=\s*[,}])/g).map(x => x.replace(/^:\s*/, '')))
      if (fileOf[fn] !== f) throw new Error(`hinh-mau-tach: hình ${m[1]} dùng ${fn} của file khác`);
    tepCua[m[1]] = f;
    (dong[f] = dong[f] || []).push(`KEO_THA[${JSON.stringify(m[1])}]=${m[2]};`);
  }
  const tep = {}, ver = {};
  for (const [f, lines] of Object.entries(dong)) {
    tep[f] = lamGon(strip(R(`client/${f}.js`)) + '\n' + lines.join('\n') + '\n');
    ver[f] = createHash('sha1').update(tep[f]).digest('hex').slice(0, 10);
  }
  let bang = strip(src.slice(0, a) + 'export const KEO_THA = {};' + src.slice(b + 3));
  bang = must(bang, 'const HM_TEP = {}, HM_V = {};', `const HM_TEP = ${JSON.stringify(tepCua)}, HM_V = ${JSON.stringify(ver)};`);
  return { bang, tep, tepCua };
}
