// Hình TikZ: mỗi khối \begin{tikzpicture}...\end{tikzpicture} được dịch sẵn thành SVG
// và lưu ở bảng ltt_figures, nhận diện bằng sha1 của nguyên văn khối (sau khi bỏ chú thích %).
export const TIKZ = /\\begin\{tikzpicture\}[\s\S]*?\\end\{tikzpicture\}/g;

import { HINHBUOC, parseHinhBuoc, GIAIMAU, HUONGDAN, parseGiaiMau, QTYPES } from './latex.js';
import { tikzVariants } from './params.js';

export const normalizeSource = s => String(s || '').replace(/\r/g, '').replace(/(^|[^\\])%.*$/gm, '$1');
// Hình thường: mỗi tikzpicture là một khối. Hình từng bước (\begin{hinhbuoc}): mỗi bước là một khối riêng
// (mã khung = \lttbuoc{k} + tikzpicture, xem hbFrame trong latex.js); bản tikzpicture gốc bên trong không dịch riêng.
export function figBlocks(src) {
  const s = normalizeSource(src), out = [];
  for (const m of s.matchAll(HINHBUOC)) { const h = parseHinhBuoc(m[1]); if (h.tikz) out.push(...h.frames); }
  // Bài giải mẫu: mỗi màn một khung (gmFrame), hình gốc bên trong không dịch riêng
  for (const m of s.matchAll(GIAIMAU)) out.push(...parseGiaiMau(m[1]).frames);
  for (const m of s.matchAll(HUONGDAN)) out.push(...parseGiaiMau(m[1], true).frames);
  // Hình theo tham số (có {{...}}): khuôn không dịch, thay bằng mọi bản đã điền số (lib/params.js tikzVariants)
  const khuon = new Set();
  for (const v of hinhTheoThamSo(src)) { khuon.add(v.khuon); out.push(...v.ban); }
  out.push(...(s.replace(HINHBUOC, '').replace(GIAIMAU, '').replace(HUONGDAN, '').match(TIKZ) || []).filter(b => !khuon.has(b)));
  return [...new Set(out)];
}

// Các hình TikZ có {{...}} trong câu hỏi có tham số: { khuon: mã khuôn (đã bỏ chú thích), ban: [mã từng bản], loi }
const QBLOCK = new RegExp('\\\\begin\\{(' + QTYPES + ')\\}([\\s\\S]*?)\\\\end\\{\\1\\}', 'g');
export function hinhTheoThamSo(src) {
  const raw = String(src || '').replace(/\r/g, ''), out = [];
  if (!raw.includes('{{')) return out;
  for (const m of raw.matchAll(QBLOCK)) {
    const lines = [...m[2].matchAll(/^[ \t]*%@(.*)$/gm)].map(x => x[1].replace(/[{}]/g, ''));
    for (const t of m[2].match(TIKZ) || []) {
      if (!t.includes('{{')) continue;
      const khuon = normalizeSource(t);
      let ban = [], loi = null;
      try { ban = lines.length ? tikzVariants(t, lines).map(normalizeSource) : []; } catch (e) { loi = e.message; }
      out.push({ khuon, ban: [...new Set(ban)], loi });
    }
  }
  return out;
}

// Hỏi bảng ltt_figures theo từng nhóm mã hình. Không gửi cả danh sách một lần: từ khoảng 700 mã trở lên
// đường dẫn quá dài, Supabase (trước đây) trả lỗi 400 và trước đây app lặng lẽ coi như chưa có hình nào
// (lỗi 26/11/2026: tài khoản giáo viên tải mọi khối, khoảng 730 hình, nên mất hết hình). Lỗi thì ném ra, không nuốt.
export const FIG_BATCH = 200;
export async function figRows(db, hashes, cols = 'hash,error') {
  const list = [...new Set(hashes)], out = [];
  for (let i = 0; i < list.length; i += FIG_BATCH) {
    const { data, error } = await db.from('ltt_figures').select(cols).in('hash', list.slice(i, i + FIG_BATCH));
    if (error) throw new Error(`Đọc bảng ltt_figures lỗi: ${error.message}`);
    out.push(...(data || []));
  }
  return out;
}

// Thay mỗi khối TikZ bằng \lttfig{hash} (hoặc \lttfig{none} nếu chưa có hình)
export const swapFigs = (s, map) => (typeof s === 'string' ? s.replace(TIKZ, c => `\\lttfig{${map[c] || 'none'}}`) : s);
export function swapQ(q, map) {
  const f = s => swapFigs(s, map);
  return {
    ...q, stem: f(q.stem), sol: f(q.sol),
    ...(q.opts && { opts: q.opts.map(o => ({ ...o, t: f(o.t) })) }),
    ...(q.items && { items: q.items.map(o => ({ ...o, t: f(o.t) })) }),
    ...(q.pairs && { pairs: q.pairs.map(p => p.map(f)) }),
  };
}

// Phần khai báo dùng khi dịch hình (xelatex + pdftocairo/dvisvgm)
export const PREAMBLE = String.raw`\documentclass[tikz,border=3pt]{standalone}
\usepackage{fontspec}
\usepackage{amsmath,amssymb}
\usepackage{tkz-euclide}
\usepackage{pgfplots}\pgfplotsset{compat=1.18}
\usetikzlibrary{calc,angles,quotes,arrows.meta,patterns,intersections,through}
\tikzset{every picture/.append style={line width=0.6pt}}
\newcount\lttstep \lttstep=99
\newcommand\lttbuoc[1]{\global\lttstep=#1\relax}
\newcommand\hien[2]{\ifnum\lttstep<#1\relax\begin{scope}[opacity=0]#2\end{scope}\else#2\fi}
\newcommand\phu[3]{\ifnum\lttstep<#1\relax\begin{scope}[opacity=0]#3\end{scope}\else\ifnum\lttstep>#2\relax\begin{scope}[opacity=0]#3\end{scope}\else#3\fi\fi}
\definecolor{lttcam}{HTML}{FF5A36}
\newcount\lttsangk \lttsangk=0
\newtoks\lttsangtoks
\newcommand\lttsang[1]{\global\lttsangk=#1\relax\global\lttsangtoks{}}
\newcommand\sang[2]{\begin{scope}[opacity=0]#2\end{scope}\ifnum\lttsangk=#1\relax\global\lttsangtoks\expandafter{\the\lttsangtoks#2}\fi}
\newcommand\lttsangve{\begin{scope}[color=lttcam,line width=1.8pt,every node/.append style={text=lttcam}]\the\lttsangtoks\end{scope}}
\begin{document}
`;
export const wrapFigure = block => PREAMBLE + block + '\n\\end{document}\n';

// Nét mặc định của tkz-euclide chỉ 0,2pt: trên điện thoại mảnh như sợi tóc (chơi thử 30/12/2026). Làm đậm lên 0,8pt lúc trả hình,
// nên mọi hình đã dịch đều được sửa, không phải dịch lại.
export const damNet = svg => svg.replace(/stroke-width=(["'])0?\.199\d*\1/g, (_, q) => `stroke-width=${q}0.8${q}`);
