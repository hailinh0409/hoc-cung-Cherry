// Đọc ngân hàng câu hỏi LaTeX của game.
// Cú pháp:
//   \chude{Tên chủ đề}
//   \man{1}{Nhận biết}
//   \begin{ex}    đề \choice{..}{\True ..}{..}{..}        \loigiai{..} \end{ex}     trắc nghiệm
//   \begin{extf}  đề \choiceTF{\True ..}{..}{\True ..}{..} \loigiai{..} \end{extf}   đúng/sai từng ý
//   \begin{exfb}  đề \shortans{đáp số;đáp số khác}          \loigiai{..} \end{exfb}   điền đáp số
//   \begin{exmatch} đề \pair{trái}{phải} \pair{..}{..}       \loigiai{..} \end{exmatch} nối ý
//   \begin{extl}  đề \goiy{gợi ý 1} \goiy{gợi ý 2}          \end{extl}     tự luận (chỉ dùng trong đề ôn tập,
//                 học sinh làm vào vở; app chỉ hiện đề và gợi ý, mỗi gợi ý mở lần đầu trừ XP)
// Báo lỗi theo đáp án sai (hiện ngay khi học sinh chọn sai):
//   ex:   \sai{vì sao sai} đặt trong phương án sai, ví dụ \choice{$5$ \sai{Quên đổi dấu}}{\True $-5$}..
//   extf: \sai{giải thích} đặt trong ý, hiện khi học sinh đánh giá sai ý đó
//   exfb: \saithuong{đáp số sai hay gặp}{vì sao sai}, viết nhiều lần được
// Sắp xếp lời giải:
//   \begin{exsx} đề \buoc{bước 1} \buoc{bước 2} … \nhieu{khối sai}{vì sao sai} \loigiai{..} \end{exsx}
//   các bước liền nhau cùng nhãn \buoc[1]{..} được đổi chỗ cho nhau
// Sơ đồ phân tích đi lên:
//   \begin{exsd} đề \nut{số}[ô cha]{mệnh đề}{căn cứ} … (ô kết luận không có [ô cha])
//     \an{2,3} ẩn mệnh đề, \anly{3} ẩn căn cứ, \nhieu{mệnh đề sai}{vì sao}, \nhieuly{căn cứ sai}{vì sao} \end{exsd}
// Dạng thêm cho trạm kĩ năng chỉ gồm câu hỏi (thầy chốt 09/12/2026, cú pháp đầy đủ: docs/ban-do-tram/tram-luyen.md):
//   \begin{expl}  đề \nhom{tên nhóm}{thẻ}{thẻ}… (2–4 nhóm)                     phân loại: kéo thẻ vào đúng nhóm
//   \begin{exld}  đề \luon{…} \cokhi{…} \khong{…}                             luôn đúng / có khi đúng / không bao giờ đúng
//   \begin{exloi} đề \dong{…} \dongsai{dòng sai}{vì sao} \dong{…} [\lydo{\True lí do}{lí do}…]   tìm dòng sai (và lí do)
//   \begin{exdien} đề có chỗ trống \dien{đáp án} … \thenhieu{thẻ nhiễu}{…}       điền thẻ vào chỗ trống
//        \cachkhac{cả câu xếp theo cách khác}{…}: thứ tự khác cũng được chấm đúng (dùng đúng các thẻ \dien)
//   \begin{exfbs} đề \oso{nhãn}{đáp số;đáp số khác} \oso{…}{…}                  nhiều ô đáp số, chấm từng ô
//   \begin{exuoc} đề \thanh{nhỏ nhất}{lớn nhất}{bước}{đáp án}{sai số cho phép} [\donvi{°}]   ước lượng bằng thanh trượt
//   Mọi câu: \muc{1|2|3} (dễ/vừa/khó, trạm xếp câu theo mức này), \kn{nhãn kĩ năng} (dùng chung kho với Thi đấu)

import { instantiate, tikzVariants, HINH_TOI_DA } from './params.js';
import { btCheck } from './bieu-thuc.js';
import { hinhHocFields, hhKhoa } from './hinhhoc.js';
import { bieuDoFields } from './bieudo.js';
import { luoiFields, doiXungFields, chonChuFields } from './luoi.js';

export const QTYPES = 'ex|extf|exfb|exmatch|extl|exsx|exsd|expl|exld|exloi|exdien|exfbs|exuoc';
// Tên ba nhóm của dạng exld
export const LD_NHOM = ['Luôn đúng', 'Có khi đúng', 'Không bao giờ đúng'];
const ENV = new RegExp('\\\\begin\\{(' + QTYPES + ')\\}([\\s\\S]*?)\\\\end\\{\\1\\}', 'g');

export function group(s, i) {
  while (i < s.length && /\s/.test(s[i])) i++;
  if (s[i] !== '{') return null;
  let d = 0, j = i;
  for (; j < s.length; j++) {
    if (s[j] === '\\') { j++; continue; }
    if (s[j] === '{') d++;
    else if (s[j] === '}') { d--; if (!d) break; }
  }
  if (d) return null;
  return [s.slice(i + 1, j), j + 1];
}

// Hình từng bước (dùng ở mọi chỗ có nội dung, thường trong lythuyet):
//   \begin{hinhbuoc}
//   \begin{tikzpicture} … \hien{2}{phần hiện từ bước 2} … \end{tikzpicture}
//   \loibuoc{lời bước 1} \loibuoc{lời bước 2} …
//   \end{hinhbuoc}
// Mỗi bước là một khung hình dịch riêng: mã khung = hbFrame(tikz, k). Phần chưa đến lượt vẫn vẽ nhưng trong suốt
// (xem PREAMBLE trong figcode.js) nên mọi khung cùng kích thước. Máy chủ và giao diện phải tính mã khung giống hệt nhau.
export const HINHBUOC = /\\begin\{hinhbuoc\}([\s\S]*?)\\end\{hinhbuoc\}/g;
export const HB_MAX = 8;
const TIKZ_ONE = /\\begin\{tikzpicture\}[\s\S]*?\\end\{tikzpicture\}/g;
const noComment = s => String(s || '').replace(/\r/g, '').replace(/(^|[^\\])%.*$/gm, '$1');
// Công thức lệch (10/12/2026): một $ thiếu/thừa hoặc ngoặc {} không cân trong $…$ làm MathJax bỏ qua cả công thức,
// học sinh thấy nguyên mã LaTeX (vd "$M = \sqrt{30-10\sqrt{5}$" thiếu một "}"). Trả về [{ line, msg }].
// Bỏ qua chú thích % và hình tikzpicture (nhãn hình có $ riêng, đã có bước dịch hình kiểm).
export function congThucLoi(raw) {
  const s = noComment(raw).replace(/\\begin\{tikzpicture\}[\s\S]*?\\end\{tikzpicture\}/g, m => m.replace(/[^\n]/g, ' '));
  const out = [], lineAt = i => s.slice(0, i).split('\n').length;
  const doan = (a, b) => s.slice(a, b).replace(/\s+/g, ' ').trim().slice(0, 80);
  let mode = 0, start = 0, depth = 0;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (c === '\\') { i++; continue; }  // \$, \{, \}, \\ và lệnh: bỏ qua kí tự sau dấu \
    if (c === '$') {
      if (!mode) { mode = s[i + 1] === '$' ? 2 : 1; start = i; if (mode === 2) i++; depth = 0; continue; }
      if (mode === 2 && s[i + 1] !== '$') { out.push({ line: lineAt(start), msg: `Công thức $$…$$ chỉ đóng bằng một dấu $: ${doan(start, i + 1)}` }); mode = 0; continue; }
      if (depth) out.push({ line: lineAt(start), msg: `Công thức ${depth > 0 ? 'thiếu ' + depth : 'thừa ' + -depth} dấu "}": ${doan(start, i + 1)}` });
      if (mode === 2) i++;
      mode = 0; continue;
    }
    if (!mode) continue;
    if (c === '{') depth++; else if (c === '}') depth--;
    else if (c === '\n' && /^\n[ \t]*\n/.test(s.slice(i))) { out.push({ line: lineAt(start), msg: `Công thức chưa có dấu $ đóng: ${doan(start, i)}` }); mode = 0; }
  }
  if (mode) out.push({ line: lineAt(start), msg: `Công thức chưa có dấu $ đóng: ${doan(start, start + 80)}` });
  return out;
}
export const hbFrame = (tikz, k) => '\\lttbuoc{' + k + '}\n' + tikz;
export function parseHinhBuoc(body) {
  body = noComment(body);
  const pics = body.match(TIKZ_ONE) || [];
  const tikz = pics[0] || '';
  const rest = pics.reduce((s, p) => s.replace(p, ''), body);
  const caps = [], re = /\\loibuoc\b/g; let m;
  while ((m = re.exec(rest))) { const g = group(rest, re.lastIndex); if (!g) { caps.push(''); continue; } caps.push(g[0].trim()); re.lastIndex = g[1]; }
  const steps = [...tikz.matchAll(/\\hien\s*\{\s*(\d+)\s*\}/g)].map(x => Number(x[1]));
  return { tikz, pics: pics.length, caps, steps, frames: caps.map((_, i) => hbFrame(tikz, i + 1)) };
}
// Lỗi soạn của các khối hinhbuoc trong một đoạn mã
export function hinhBuocErrors(raw) {
  const errors = [], src = noComment(raw);
  const opened = (src.match(/\\begin\{hinhbuoc\}/g) || []).length, all = [...src.matchAll(HINHBUOC)];
  if (opened !== all.length) errors.push('Hình từng bước chưa đóng \\end{hinhbuoc}');
  all.forEach((m, i) => {
    const h = parseHinhBuoc(m[1]), at = all.length > 1 ? ` thứ ${i + 1}` : '';
    if (h.pics !== 1) errors.push(`Hình từng bước${at} cần đúng một hình tikzpicture (đang có ${h.pics})`);
    if (h.caps.length < 2) errors.push(`Hình từng bước${at} cần ít nhất 2 dòng \\loibuoc{…}, mỗi bước một dòng`);
    if (h.caps.length > HB_MAX) errors.push(`Hình từng bước${at} tối đa ${HB_MAX} bước`);
    if (h.caps.some(c => !c)) errors.push(`Hình từng bước${at}: có \\loibuoc thiếu nội dung {…}`);
    if (h.pics === 1 && !h.steps.length) errors.push(`Hình từng bước${at} chưa có \\hien{số bước}{…} nào, các bước sẽ giống nhau`);
    const bad = h.steps.filter(k => k < 1 || k > h.caps.length);
    if (h.caps.length >= 2 && bad.length) errors.push(`Hình từng bước${at}: \\hien{${bad[0]}} vượt quá số bước (${h.caps.length} dòng \\loibuoc)`);
  });
  return errors;
}

// Bài giải mẫu từng bước (trong lythuyet; sau này dùng cho mục Bài mẫu và gợi ý Ôn tập tự luận):
//   \begin{giaimau}
//   \de{đề bài}
//   \begin{tikzpicture} … \hien{k}{hiện từ bước k} … \phu{a}{b}{nét phụ chỉ hiện từ bước a đến b} … \sang{k}{tô cam ở bước k} … \end{tikzpicture}   (tùy chọn, một hình)
//   \cau{Câu 1}{yêu cầu}                                   mở một câu (ý) của bài
//   \doan{câu hỏi}{đúng}{sai}{vì sao đúng}{vì sao sai}[{sai 2}{vì sao sai 2}]   học sinh đoán hướng trước bước then chốt
//   \buocgiai{mục tiêu}{các dòng biến đổi, xuống dòng \\}{vì sao}                bước k (đếm từ 1 trong cả bài)
//   \begin{sodo} \nut{cấp}{nội dung}{ghi chú} … \end{sodo}                       sơ đồ phân tích đi lên, cấp 1 là gốc
//   \nhanxet{…}
//   \end{giaimau}
// Chặng Tự luận (chat cùng Cherry) dùng thêm ba lệnh tùy chọn, đặt NGAY SAU một \buocgiai và gắn vào bước đó:
//   \huong{lời Cherry nêu hướng làm bước này}            không có thì Cherry chỉ nêu mục tiêu
//   \goiy{gợi ý}  (1–3 lần)                            học sinh bấm "Tớ bí rồi"; không có thì dùng {vì sao} làm gợi ý
//   \kiemtra{câu hỏi}{đúng}{sai}{vì sao đúng}{vì sao sai}[{sai 2}{vì sao sai 2}]   câu hỏi nhỏ sau khi học sinh viết xong bước
//   hoặc \kiemtra{câu hỏi}{=đáp số}{vì sao đúng}[{đáp số sai}{vì sao sai}…]       học sinh nhập đáp số (số nguyên, thập phân, phân số)
// Hình: mỗi màn một khung. Khung = gmFrame(tikz, k, s): đã hiện tới bước k, tô sáng bước s (0 = không tô).
// Phần tô sáng được vẽ sau cùng, phần còn lại mờ đi; phần chưa hiện vẫn vẽ trong suốt nên mọi khung cùng kích thước.
export const GIAIMAU = /\\begin\{giaimau\}([\s\S]*?)\\end\{giaimau\}/g;
export function gmFrame(tikz, k, s) {
  let t = tikz;
  if (s && new RegExp('\\\\sang\\s*\\{\\s*' + s + '\\s*\\}').test(t)) {
    let i = t.indexOf('\\begin{tikzpicture}') + 19;
    while (/\s/.test(t[i] || '')) i++;
    if (t[i] === '[') { let d = 0; for (; i < t.length; i++) { if (t[i] === '[') d++; else if (t[i] === ']') { d--; if (!d) { i++; break; } } } }
    const e = t.lastIndexOf('\\end{tikzpicture}');
    t = t.slice(0, i) + '\\begin{scope}[opacity=.3]' + t.slice(i, e) + '\\end{scope}\\lttsangve\n' + t.slice(e);
  }
  return '\\lttbuoc{' + k + '}\\lttsang{' + s + '}\n' + t;
}
function gmArgs(body, at, n) {
  const args = []; let g;
  while ((n == null || args.length < n) && (g = group(body, at))) { args.push(g[0].trim()); at = g[1]; }
  return [args, at];
}
// Hướng dẫn tự luận (\begin{huongdan} trong \begin{extl}) = kịch bản chat ôn tập cùng Cherry (thầy chốt 04/12/2026, client/tuluan.js renderOnTL):
// cùng cú pháp bài mẫu (\cau, \buocgiai, \huong, \goiy, \kiemtra, \doan, \nhanxet) nhưng không có \de (đề nằm trong extl). Thêm:
//   \cau{a)}{đề ý}\dapso{đáp số}[{đáp số sai}{vì sao sai}…]   học sinh làm vở rồi nhập đáp số của cả ý trước;
//                                                           đúng thì xem trình bày mẫu, sai hoặc bí thì Cherry dắt từng \buocgiai của ý đó.
export const HUONGDAN = /\\begin\{huongdan\}([\s\S]*?)\\end\{huongdan\}/g;
// Số trong đáp số: nguyên, thập phân (phẩy hoặc chấm), phân số a/b; bỏ $ và khoảng trắng
const gmNum = v => { const x = String(v).replace(/\s|\$/g, '').replace(',', '.'), f = /^(-?\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/.exec(x); return f ? Number(f[1]) / Number(f[2]) : (x === '' ? NaN : Number(x)); };
export function parseGiaiMau(raw, guide = false) {
  const body = noComment(raw), errors = [];
  const pics = body.match(TIKZ_ONE) || [], tikz = pics[0] || '';
  if (pics.length > 1) errors.push(`Bài giải mẫu chỉ có một hình tikzpicture (đang có ${pics.length}); phần thay đổi theo bước dùng \\hien{k}{…} và \\sang{k}{…}`);
  const rest = pics.reduce((x, p) => x.replace(p, ''), body);
  const items = []; let de = '', n = 0, m;
  const re = /\\(de|cau|dapso|doan|buocgiai|nhanxet|huong|goiy|kiemtra)\b|\\begin\{sodo\}/g;
  while ((m = re.exec(rest))) {
    const k = m[1];
    if (!k) {
      const end = rest.indexOf('\\end{sodo}', m.index);
      if (end < 0) { errors.push('Sơ đồ chưa đóng \\end{sodo}'); break; }
      const inner = rest.slice(re.lastIndex, end), nodes = []; let q; const rn = /\\nut\b/g;
      while ((q = rn.exec(inner))) { const [a, at] = gmArgs(inner, rn.lastIndex, 3); rn.lastIndex = at; nodes.push({ lv: Number(a[0]) || 0, t: a[1] || '', note: a[2] || '' }); }
      if (!nodes.length || nodes[0].lv !== 1) errors.push('Sơ đồ cần bắt đầu bằng \\nut{1}{điều cần chứng minh}{}');
      if (nodes.some((x, i) => !x.lv || (i && x.lv > nodes[i - 1].lv + 1))) errors.push('Sơ đồ: cấp của \\nut phải là số, mỗi ô con chỉ sâu hơn ô trước tối đa một cấp');
      items.push({ k: 'sodo', nodes, done: n });
      re.lastIndex = end + 10; continue;
    }
    const want = { de: 1, cau: 2, buocgiai: 3, nhanxet: 1, huong: 1 }[k];
    const [a, at] = gmArgs(rest, re.lastIndex, want); re.lastIndex = at;
    if (k === 'de') { if (guide) errors.push('Hướng dẫn tự luận không dùng \\de: đề bài viết ngay trong \\begin{extl}'); else de = a[0] || ''; continue; }
    if (k === 'dapso') {
      const c = items[items.length - 1];
      if (!c || c.k !== 'cau') { errors.push('\\dapso phải đứng ngay sau một \\cau{…}{…}'); continue; }
      if (c.ans) { errors.push(`${c.title}: chỉ một \\dapso`); continue; }
      if (!a.length || a.length % 2 === 0) errors.push(`${c.title}: \\dapso cần {đáp số}, thêm đáp số sai thì thêm từng cặp {đáp số sai}{vì sao sai}`);
      const ansText = String(a[0] || '').replace(/\$/g, '').trim(), wrong = [];
      for (let i = 1; i + 1 < a.length; i += 2) { wrong.push({ v: gmNum(a[i]), t: a[i], ex: a[i + 1] }); if (!Number.isFinite(gmNum(a[i]))) errors.push(`${c.title}: \\dapso có đáp số sai "${a[i]}" không phải số`); }
      if (!Number.isFinite(gmNum(ansText))) errors.push(`${c.title}: \\dapso "${ansText}" phải là số nguyên, số thập phân hoặc phân số a/b`);
      c.ans = { ans: gmNum(ansText), ansText, wrong };
      continue;
    }
    if (k === 'huong' || k === 'goiy' || k === 'kiemtra') {
      const st = items[items.length - 1];
      if (!st || st.k !== 'buocgiai') { errors.push(`\\${k} phải đứng ngay sau một \\buocgiai`); continue; }
      if (k === 'huong') { if (st.lead) errors.push(`Bước ${st.n}: chỉ một \\huong`); st.lead = a[0] || ''; if (!st.lead) errors.push(`Bước ${st.n}: \\huong để trống`); continue; }
      if (k === 'goiy') { (st.hints = st.hints || []).push(a.join(' ')); if (!a[0]) errors.push(`Bước ${st.n}: \\goiy để trống`); if (st.hints.length > 3) errors.push(`Bước ${st.n}: tối đa 3 \\goiy`); continue; }
      if (st.check) { errors.push(`Bước ${st.n}: chỉ một \\kiemtra`); continue; }
      if (/^=/.test(a[1] || '')) {
        const num = gmNum;
        const ans = a[1].slice(1).trim(), wrong = [];
        if (a.length < 3 || a.length % 2 === 0) errors.push(`Bước ${st.n}: \\kiemtra nhập số cần {câu hỏi}{=đáp số}{vì sao đúng}, thêm đáp số sai thì thêm từng cặp {đáp số sai}{vì sao sai}`);
        for (let i = 3; i + 1 < a.length; i += 2) { wrong.push({ v: num(a[i]), t: a[i], ex: a[i + 1] }); if (!Number.isFinite(num(a[i]))) errors.push(`Bước ${st.n}: \\kiemtra có đáp số sai "${a[i]}" không phải số`); }
        if (!Number.isFinite(num(ans))) errors.push(`Bước ${st.n}: \\kiemtra đáp số "${ans}" phải là số nguyên, số thập phân hoặc phân số a/b`);
        st.check = { type: 'num', q: a[0] || '', ans: num(ans), ansText: ans, ex: a[2] || '', wrong };
      } else {
        if (a.length < 5 || a.length % 2 === 0) errors.push(`Bước ${st.n}: \\kiemtra cần {câu hỏi}{đúng}{sai}{vì sao đúng}{vì sao sai}, thêm đáp án sai thì thêm từng cặp {sai}{vì sao} (đang có ${a.length} cặp ngoặc)`);
        const opts = [{ t: a[1] || '', ok: true, ex: a[3] || '' }, { t: a[2] || '', ok: false, ex: a[4] || '' }];
        for (let i = 5; i + 1 < a.length; i += 2) opts.push({ t: a[i], ok: false, ex: a[i + 1] });
        if (opts.some(o => !o.t || !o.ex)) errors.push(`Bước ${st.n}: \\kiemtra có đáp án hoặc lời giải thích để trống`);
        st.check = { type: 'mc', q: a[0] || '', opts };
      }
      if (!st.check.q) errors.push(`Bước ${st.n}: \\kiemtra thiếu câu hỏi`);
      continue;
    }
    if (k === 'doan') {
      if (a.length < 5 || a.length % 2 === 0) errors.push(`\\doan cần {câu hỏi}{đúng}{sai}{vì sao đúng}{vì sao sai}, thêm đáp án sai thì thêm từng cặp {sai}{vì sao} (đang có ${a.length} cặp ngoặc)`);
      const opts = [{ t: a[1] || '', ok: true, ex: a[3] || '' }, { t: a[2] || '', ok: false, ex: a[4] || '' }];
      for (let i = 5; i + 1 < a.length; i += 2) opts.push({ t: a[i], ok: false, ex: a[i + 1] });
      if (opts.some(o => !o.t)) errors.push('\\doan có đáp án để trống');
      items.push({ k: 'doan', q: a[0] || '', opts, done: n }); continue;
    }
    if (a.length < want) errors.push(`\\${k} cần ${want} cặp ngoặc {…} (đang có ${a.length})`);
    if (k === 'cau') items.push({ k, title: a[0] || '', body: a[1] || '', done: n });
    if (k === 'buocgiai') { n++; items.push({ k, n, goal: a[0] || '', body: a[1] || '', why: a[2] || '' }); }
    if (k === 'nhanxet') items.push({ k, body: a[0] || '', done: n });
  }
  if (guide) {
    if (!items.some(x => x.k === 'buocgiai' || x.k === 'sodo')) errors.push('Hướng dẫn tự luận cần ít nhất một \\buocgiai hoặc một sơ đồ');
    // ý có đáp số cần ít nhất một bước để Cherry dắt khi học sinh sai hoặc bí
    items.forEach((x, i) => { if (x.k === 'cau' && x.ans && items.slice(i + 1).find(y => y.k === 'cau' || y.k === 'buocgiai')?.k !== 'buocgiai') errors.push(`${x.title}: có \\dapso nhưng chưa có \\buocgiai nào để Cherry dắt khi học sinh bí`); });
  } else {
    if (!de) errors.push('Bài giải mẫu thiếu \\de{đề bài}');
    if (!n) errors.push('Bài giải mẫu cần ít nhất một \\buocgiai{mục tiêu}{lời giải}{vì sao}');
  }
  if (tikz) {
    const bad = [...tikz.matchAll(/\\(hien|sang)\s*\{\s*(\d+)\s*\}/g)].filter(x => +x[2] < 1 || +x[2] > n);
    if (bad.length) errors.push(`Hình bài giải mẫu: \\${bad[0][1]}{${bad[0][2]}} không khớp số bước (có ${n} \\buocgiai)`);
    const badPhu = [...tikz.matchAll(/\\phu\s*\{\s*(\d+)\s*\}\s*\{\s*(\d+)\s*\}/g)].filter(x => +x[1] < 1 || +x[2] < +x[1] || +x[2] > n);
    if (badPhu.length) errors.push(`Hình bài giải mẫu: \\phu{${badPhu[0][1]}}{${badPhu[0][2]}} cần 1 ≤ bước đầu ≤ bước cuối ≤ ${n}`);
  }
  // khung hình của từng màn
  const fr = (k, s) => tikz ? gmFrame(tikz, k, s) : '';
  const full = fr(99, 0);
  for (const it of items) it.frame = it.k === 'buocgiai' ? fr(it.n, it.n) : fr(it.done, 0);
  const frames = tikz ? [...new Set([...(guide ? [] : [full]), ...items.map(it => it.frame)])] : [];
  return { de, tikz, full, items, steps: n, frames, errors };
}
export function giaiMauErrors(raw) {
  const src = noComment(raw), errors = [];
  const opened = (src.match(/\\begin\{giaimau\}/g) || []).length, all = [...src.matchAll(GIAIMAU)];
  if (opened !== all.length) errors.push('Bài giải mẫu chưa đóng \\end{giaimau}');
  all.forEach((m, i) => { for (const e of parseGiaiMau(m[1]).errors) errors.push(all.length > 1 ? `Bài giải mẫu thứ ${i + 1}: ${e}` : e); });
  const hd = [...src.matchAll(HUONGDAN)];
  if ((src.match(/\\begin\{huongdan\}/g) || []).length !== hd.length) errors.push('Hướng dẫn tự luận chưa đóng \\end{huongdan}');
  hd.forEach((m, i) => { for (const e of parseGiaiMau(m[1], true).errors) errors.push(`Hướng dẫn tự luận${hd.length > 1 ? ` thứ ${i + 1}` : ''}: ${e}`); });
  return errors;
}

function takeCmd(body, cmd) {
  const k = body.indexOf('\\' + cmd);
  if (k < 0) return [body, null];
  const g = group(body, k + cmd.length + 1);
  if (!g) return [body, null];
  return [body.slice(0, k) + body.slice(g[1]), g[0].trim()];
}

function readGroups(b, i) {
  const out = []; let g;
  while ((g = group(b, i))) { out.push(g[0]); i = g[1]; }
  return out;
}

// Các cặp {…} liền nhau từ vị trí i (tối đa max cặp): { g: [nội dung], end: vị trí sau cặp cuối }
function readGroupsAt(b, i, max = 99) {
  const g = []; let x;
  while (g.length < max && (x = group(b, i))) { g.push(x[0]); i = x[1]; }
  return { g, end: i };
}
// Thanh ước lượng (exuoc): kiểm tra số sau khi đã thay tham số. Trả về lời báo lỗi hoặc ''.
export function uocSo(t) {
  const n = x => Number(String(x).replace(',', '.').replace('−', '-').trim());
  return { lo: n(t.lo), hi: n(t.hi), st: n(t.st), da: n(t.da), ss: n(t.ss) };
}
export function uocLoi(t) {
  const { lo, hi, st, da, ss } = uocSo(t);
  if ([lo, hi, st, da, ss].some(v => !Number.isFinite(v))) return '\\thanh cần 5 số: nhỏ nhất, lớn nhất, bước, đáp án, sai số';
  if (!(lo < hi) || !(st > 0) || (hi - lo) / st > 2000) return '\\thanh: cần nhỏ nhất < lớn nhất, bước > 0 và không quá 2000 nấc';
  if (da < lo || da > hi) return '\\thanh: đáp án phải nằm trong khoảng của thanh';
  if (ss < 0) return '\\thanh: sai số cho phép không âm';
  return '';
}
function takeAll(body, cmd) {
  const out = []; let r;
  for (;;) { [body, r] = takeCmd(body, cmd); if (r === null) break; out.push(r); }
  return [body, out];
}
const gon1 = s => String(s).trim().replace(/\s+/g, ' ');
// Mã nhận diện câu hỏi (ổn định khi soạn lại không đổi nội dung câu)
export function qkeyOf(q) {
  // Lời báo lỗi (\sai, \saithuong) không tính vào mã: thêm/sửa lời báo lỗi không làm mất lịch ôn của câu
  const strip = a => a && a.map(({ why, ...o }) => o);
  const base = [q.type, q.stem, strip(q.opts), strip(q.items), q.ans, q.pairs, q.params];
  // Dạng mới (sắp xếp, sơ đồ): thêm trường riêng; dạng cũ giữ nguyên chuỗi băm để không đổi mã câu
  if (q.steps || q.nodes) base.push(q.steps, strip(q.bad), q.nodes, q.hid, q.hidc, strip(q.badc));
  if (q.groups || q.cells || q.thanh) base.push(q.groups, q.cells, q.thanh);
  const str = JSON.stringify(base);
  let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
  for (let i = 0; i < str.length; i++) { const c = str.charCodeAt(i); h1 = Math.imul(h1 ^ c, 2654435761); h2 = Math.imul(h2 ^ c, 1597334677); }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (h2 >>> 0).toString(16).padStart(8, '0') + (h1 >>> 0).toString(16).padStart(8, '0');
}

// Lấy mọi lệnh \ten[tùy chọn]{..}{..} (đúng tên, không nhầm \an với \angle hay \anly).
// Trả về [phần còn lại, [{o, a:[..]}]]. Thiếu đối số bắt buộc thì ghi vào bad.
function takeArgs(body, name, n, min, withOpt, bad) {
  const out = [], re = new RegExp('\\\\' + name + '(?![a-zA-Z])');
  for (let m; (m = re.exec(body));) {
    let i = m.index + m[0].length, o = null;
    if (withOpt) { let k = i; while (/\s/.test(body[k] || '')) k++; if (body[k] === '[') { const e = body.indexOf(']', k); if (e > 0) { o = body.slice(k + 1, e).trim(); i = e + 1; } } }
    const a = [];
    for (let x = 0; x < n; x++) { const g = group(body, i); if (!g) break; a.push(g[0].trim()); i = g[1]; }
    if (a.length < min) bad.push('\\' + name + ' thiếu phần trong ngoặc {…}');
    else out.push({ o, a });
    body = body.slice(0, m.index) + body.slice(a.length < min ? m.index + m[0].length : i);
  }
  return [body, out];
}
const ids = xs => xs.flatMap(x => x.a[0].split(',').map(v => v.trim()).filter(Boolean));
const trap = x => (x.a[1] ? { t: x.a[0], why: x.a[1] } : { t: x.a[0] });

// \nut{số}[ô cha]{mệnh đề}{căn cứ}: phần [ô cha] nằm giữa {số} và {mệnh đề}
function takeNut(body, bad) {
  const out = [], re = /\\nut(?![a-zA-Z])/;
  for (let m; (m = re.exec(body));) {
    const g1 = group(body, m.index + 4);
    if (!g1) { bad.push('\\nut thiếu số ô'); body = body.slice(0, m.index) + body.slice(m.index + 4); continue; }
    let i = g1[1], p = '', k = i;
    while (/\s/.test(body[k] || '')) k++;
    if (body[k] === '[') { const e = body.indexOf(']', k); if (e > 0) { p = body.slice(k + 1, e).trim(); i = e + 1; } }
    const g2 = group(body, i), g3 = g2 && group(body, g2[1]);
    if (!g2) { bad.push(`\\nut{${g1[0].trim()}} thiếu mệnh đề`); body = body.slice(0, m.index) + body.slice(i); continue; }
    out.push({ id: g1[0].trim(), p, t: g2[0].trim(), c: g3 ? g3[0].trim() : '' });
    body = body.slice(0, m.index) + body.slice(g3 ? g3[1] : g2[1]);
  }
  return [body, out];
}
// Kiểm tra sơ đồ: đúng một ô kết luận, ô cha có thật, không vòng lặp, có ô ẩn, không ẩn ô kết luận
function checkTree(q) {
  const by = {};
  for (const n of q.nodes) { if (by[n.id]) return `Có hai ô cùng số ${n.id}`; by[n.id] = n; }
  const roots = q.nodes.filter(n => !n.p);
  if (q.nodes.length < 2) return 'Sơ đồ cần ít nhất 2 \\nut{…}';
  if (roots.length !== 1) return roots.length ? 'Chỉ được một ô kết luận (ô không có [ô cha])' : 'Chưa có ô kết luận (ô không có [ô cha])';
  for (const n of q.nodes) {
    if (n.p && !by[n.p]) return `Ô ${n.id} ghi ô cha [${n.p}] nhưng chưa có \\nut{${n.p}}`;
    let x = n, d = 0; while (x.p && d++ <= q.nodes.length) x = by[x.p];
    if (d > q.nodes.length) return `Ô ${n.id} nằm trong một vòng lặp ô cha`;
  }
  for (const id of [...q.hid, ...q.hidc]) if (!by[id]) return `\\an hoặc \\anly nhắc ô ${id} nhưng chưa có ô này`;
  for (const id of q.hidc) if (!by[id].c) return `Ô ${id} chưa có căn cứ nên không ẩn được bằng \\anly`;
  if (q.hid.includes(roots[0].id)) return 'Không ẩn ô kết luận: học sinh cần biết phải chứng minh gì';
  if (!q.hid.length && !q.hidc.length) return 'Chưa ẩn ô nào: thêm \\an{…} hoặc \\anly{…}';
  return '';
}
const isTrue = t => /\\True\b/.test(t);
const clean = t => t.replace(/\\True\b/g, '').trim();
// Tách \sai{...} khỏi một phương án / một ý (không nhầm với \saithuong)
function takeWhy(t) {
  const m = /\\sai(?![a-zA-Z])/.exec(t);
  if (!m) return [t, null];
  const g = group(t, m.index + 4);
  if (!g) return [t, null];
  return [t.slice(0, m.index) + t.slice(g[1]), g[0].trim()];
}
// \Neu{biểu thức}: phương án / ý đúng khi biểu thức theo tham số đúng (thầy chốt 11/12/2026: đáp án đổi theo số, khó học thuộc)
const opt = o => { let [t, why] = takeWhy(o), dk; const m = /\\Neu(?![a-zA-Z])/.exec(t), g = m && group(t, m.index + 4);
  if (g) { dk = g[0].trim().replace(/\\%/g, "%"); t = t.slice(0, m.index) + t.slice(g[1]); }
  const r = { t: clean(t), ok: isTrue(t) }; if (dk) r.dk = dk; if (why) r.why = why; return r; };

export function parseBank(raw) {
  const errors = [], warnings = [];
  raw = String(raw || '').replace(/\r/g, '')
    .replace(/^[ \t]*%@(.*)$/gm, (_, x) => '\\lttp{' + x.replace(/[{}]/g, '').replace(/%/g, '\u0001') + '}')
    .replace(/(^|[^\\])%.*$/gm, '$1');
  const t = raw.match(/\\chude\s*\{/);
  const tg = t ? group(raw, t.index + 6) : null;
  const topic = tg ? tg[0].trim() : '';
  if (!topic) errors.push({ msg: 'Thiếu \\chude{Tên chủ đề}' });
  for (const msg of hinhBuocErrors(raw)) errors.push({ msg });
  for (const msg of giaiMauErrors(raw)) errors.push({ msg });

  // Tóm tắt lý thuyết: \begin{lythuyet} ... \end{lythuyet} (một khối, thường đặt trước \man{1})
  let theory = null, lesson = null, chat = null;
  const chatTags = [...raw.matchAll(/\\(begin|end)\s*\{baichat\}/g)];
  if (chatTags.length) {
    const [open, close] = chatTags;
    const line = at => raw.slice(0, at).split('\n').length;
    if (open[1] !== 'begin' || close?.[1] !== 'end') {
      errors.push({ line: line(open.index), msg: 'Cần một khối \\begin{baichat}…\\end{baichat} đầy đủ' });
    } else {
      const start = open.index + open[0].length;
      chat = parseLesson(raw.slice(start, close.index), errors, warnings, line(start)).lesson;
    }
    if (chatTags.length > 2) errors.push({ line: line(chatTags[2].index), msg: 'Chỉ được có một khối baichat' });
    const end = chatTags.at(-1);
    const endIndex = end[1] === 'end' ? end.index + end[0].length : raw.length;
    raw = raw.slice(0, open.index) + raw.slice(open.index, endIndex).replace(/[^\n]/g, ' ') + raw.slice(endIndex);
  }
  const trams = [];
  for (const m of raw.matchAll(TRAM)) trams.push(parseTram(m[1], trams.length + 1, raw.slice(0, m.index).split('\n').length, errors, warnings));
  // Rương trộn (thầy chốt 10/12/2026): chỉ một, đứng cuối bài, sau ít nhất một trạm thường
  { const rs = trams.filter(t => t.ruong);
    if (rs.length > 1) errors.push({ msg: 'Mỗi bài chỉ một trạm \\ruong (rương trộn)' });
    else if (rs.length && (trams[trams.length - 1] !== rs[0] || trams.length < 2)) errors.push({ msg: 'Trạm \\ruong (rương trộn) phải đứng cuối bài, sau các trạm kĩ năng' }); }
  if (trams.length) raw = raw.replace(TRAM, s => s.replace(/[^\n]/g, ' '));
  if (/\\(begin|end)\{tram\}/.test(raw)) errors.push({ msg: 'Khối trạm chưa đóng: mỗi \\begin{tram} cần một \\end{tram}' });
  const lt = raw.match(/\\begin\{lythuyet\}([\s\S]*?)\\end\{lythuyet\}/);
  if (lt) {
    ({ theory, lesson } = parseLesson(lt[1], errors, warnings));
    raw = raw.slice(0, lt.index) + raw.slice(lt.index + lt[0].length);
  }
  else if (/\\begin\{lythuyet\}/.test(raw)) errors.push({ msg: 'Khối lý thuyết chưa đóng \\end{lythuyet}' });
  if (/\\(?:loidan|minhhoa|thungay)\b/.test(raw)) {
    errors.push({ msg: '\\loidan, \\minhhoa và \\thungay phải đặt trong khối lythuyet' });
  }

  const marks = []; const re = /\\man\s*\{/g; let m;
  while ((m = re.exec(raw))) marks.push(m.index);
  // Bài mẫu (phan bai-mau) chỉ có khối giaimau, không có màn câu hỏi
  if (!marks.length && !theory && !chat && !trams.length && !/\\begin\{giaimau\}/.test(raw)) errors.push({ msg: 'Chưa có màn nào. Mỗi màn bắt đầu bằng \\man{số}{tên mức}' });
  if (marks.length && trams.length) errors.push({ msg: 'Bài có trạm thì đặt mọi câu hỏi vào các trạm, không dùng \\man' });

  const levels = [];
  marks.forEach((at, x) => {
    const g1 = group(raw, at + 4), g2 = g1 && group(raw, g1[1]);
    if (!g1 || !g2) { errors.push({ msg: `\\man thứ ${x + 1} phải có dạng \\man{số}{tên mức}` }); return; }
    const n = Number(g1[0]) || x + 1;
    const body = raw.slice(g2[1], x + 1 < marks.length ? marks[x + 1] : raw.length);
    const qs = readQuestions(body, { level: n }, errors);
    if (!qs.length && !errors.some(er => er.level === n)) errors.push({ level: n, msg: 'Màn này chưa có câu hỏi nào' });
    levels.push({ n, title: g2[0].trim(), qs });
  });
  // Bài có trạm: mọi câu của các trạm gộp vào mức 1 (Thi đấu, Câu sai vẫn tìm thấy câu theo mức)
  // Trạm luyện (chỉ câu hỏi): câu chia theo \muc vào mức 1–3 để Thi đấu biết độ khó
  if (trams.length) { const tq = trams.flatMap(tr => tr.qs); [1, 2, 3].forEach(n => { const qs = tq.filter(q => (q.muc || 1) === n); if (qs.length || n === 1) levels.push({ n, title: 'Trạm kỹ năng', qs }); }); }
  const all = levels.flatMap(l => l.qs);
  if (all.some(q => q.type === 'extl') && all.some(q => q.type !== 'extl'))
    errors.push({ msg: 'Đề tự luận (\\begin{extl}) không trộn chung với câu trắc nghiệm, đúng/sai, điền số, nối ý. Thầy tách thành hai đề.' });
  // Công thức lệch: chỉ cảnh báo (không ẩn cả bài khỏi học sinh); lưu trên app và các script soạn bài thì chặn.
  for (const e of congThucLoi(raw)) warnings.push(e);
  return { topic, levels, errors, warnings, theory, lesson, chat, trams };
}

// Trạm kỹ năng trên bản đồ (thầy duyệt 29/11/2026):
//   \begin{tram}{Tên kỹ năng}
//   \muctieu{Em làm được gì sau trạm (một câu ngắn)}
//   \yccd{Yêu cầu cần đạt CT GDPT 2018 mà trạm phục vụ}     (tuỳ chọn, chỉ thầy cô thấy)
//   các lượt chat như khối baichat (\cherry, \thu, \tinhchat, \hinhrieng, …; không cần \phan)
//   2–3 câu chấm sao \begin{ex} / \begin{exfb} / \begin{extf} …
//   \end{tram}
const TRAM = /\\begin\{tram\}([\s\S]*?)\\end\{tram\}/g;
const TRAM_QTYPES = new Set(['ex', 'exfb', 'extf']);
// Trạm luyện: dạng câu có kéo/chạm thẻ (mỗi trạm nên có ít nhất một câu như vậy)
const KEO_THA_Q = new Set(['exmatch', 'exsx', 'exsd', 'expl', 'exld', 'exloi', 'exdien']);
const TRAM_TEN = { ex: 'trắc nghiệm', extf: 'đúng/sai' };
export const CANNHO_MA = /^k\d+-b\d+:\d+$/;
function parseTram(body, n, line, errors, warnings) {
  const err = msg => errors.push({ line, msg: `Trạm ${n}: ${msg}` });
  const g = group(body, 0);
  const name = g ? g[0].trim() : '';
  if (!name) err('cần tên kỹ năng ngay sau \\begin{tram}{…}');
  let rest = g ? body.slice(g[1]) : body, goal, yc, kinang;
  [rest, goal] = takeCmd(rest, 'muctieu');
  [rest, yc] = takeCmd(rest, 'yccd');
  [rest, kinang] = takeCmd(rest, 'kinang');
  // \ruong: rương trộn cuối bài (thầy chốt 10/12/2026), 6–8 câu trộn các trạm trước + câu vận dụng; ô hiện hình rương
  const ruong = /\\ruong(?![a-zA-Z])/.test(rest); if (ruong) rest = rest.replace(/\\ruong(?![a-zA-Z])\s*/g, '');
  // \tienganh: trạm môn Tiếng Anh (thầy giao 12/12/2026): mỗi màn nhỏ là một bài micro 12–15 câu (2–3 phút), không chèn màn Trộn nhanh
  const anh = /\\tienganh(?![a-zA-Z])/.test(rest); if (anh) rest = rest.replace(/\\tienganh(?![a-zA-Z])\s*/g, '');
  // Trạm luyện (thầy chốt 09/12/2026): trạm chỉ gồm câu hỏi, không có lượt chat nào
  const luyen = !rest.replace(ENV, '').replace(/\\cannho\s*\{[^{}]*\}\s*\{[^{}]*\}/g, '').replace(/\\mannho(?![a-zA-Z])\s*\{[^{}]*\}/g, '').trim();
  if (!goal && !luyen) err('thiếu \\muctieu{em làm được gì sau trạm}');
  // \cannho{k6-b6:3}{nhãn}: kĩ năng nền ở trạm cũ (thầy chốt 01/12/2026). Màn giới thiệu trạm hiện chip "Cần nhớ",
  // chạm thì mở Ôn nhanh (thẻ + 1–2 câu thử của trạm cũ). Phương án sai trỏ tới được bằng \sai[k6-b6:3]{…}{…}.
  const cannho = [];
  rest = rest.replace(/\\cannho\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g, (_, ma, nhan) => {
    ma = ma.trim(); nhan = nhan.trim();
    if (!CANNHO_MA.test(ma)) err('\\cannho cần mã trạm dạng k6-b6:3 (bài:số trạm), đang là ' + ma);
    else if (!nhan || [...nhan].length > 40) err('\\cannho{' + ma + '} cần nhãn ngắn (1–40 kí tự)');
    else if (cannho.some(c => c.ma === ma)) err('\\cannho{' + ma + '} viết hai lần');
    else cannho.push({ ma, nhan });
    return '';
  });
  if (cannho.length > 3) err('tối đa 3 \\cannho mỗi trạm');
  // \mannho{Tên màn}: chia trạm luyện thành các màn nhỏ khoảng 1 phút (micro learning, thầy chốt 11/12/2026).
  // Câu sau mỗi \mannho thuộc màn đó; app thêm màn ⚡ Trộn nhanh trước màn 🏆 (màn chỉ gồm câu \muc{3}). Xem chiaMan.
  const mans = [], manDem = [];
  if (/\\mannho(?![a-zA-Z])/.test(rest)) {
    const parts = rest.split(/\\mannho(?![a-zA-Z])\s*\{([^{}]*)\}/), dem = x => (x.match(new RegExp(ENV.source, 'g')) || []).length;
    if (dem(parts[0])) err('câu đầu tiên phải nằm sau \\mannho{tên màn}');
    for (let k = 1; k < parts.length; k += 2) { const ten = parts[k].trim();
      if (!ten || [...ten].length > 40) err('\\mannho cần tên ngắn (1–40 kí tự)');
      mans.push({ ten }); manDem.push(dem(parts[k + 1])); }
    rest = parts.filter((_, k) => k % 2 === 0).join('\n');
  }
  const qbody = [];
  rest = rest.replace(ENV, m => { qbody.push(m); return ''; });
  const before = errors.length;
  const qs = readQuestions(qbody.join('\n'), { tram: n }, errors);
  for (const er of errors.slice(before)) er.msg = `Trạm ${n}: ${er.msg}`;
  if (kinang) for (const q of qs) q.kn = [...new Set([kinang, ...(q.kn || [])])];
  if (mans.length) {
    if (!luyen || ruong) err('\\mannho chỉ dùng cho trạm kĩ năng chỉ gồm câu hỏi (không dùng cho rương)');
    else if (manDem.reduce((a, b) => a + b, 0) === qs.length) { let j = 0; manDem.forEach((c, m) => { for (let x = 0; x < c; x++) qs[j++].man = m; });
      mans.forEach((m, k) => { m.n = manDem[k]; if (!m.n) err(`màn nhỏ "${m.ten}" chưa có câu nào`);
        else if (anh) { if (m.n < 12 || m.n > 15) warnings.push({ line, msg: `Trạm ${n}: bài "${m.ten}" nên có 12–15 câu, 2–3 phút (đang có ${m.n})` }); }
        else { const cup = qs.filter(q => q.man === k).every(q => (q.muc || 1) === 3), lo = cup ? 3 : 6; // thầy chốt 11/12/2026: màn kĩ năng 7–8 câu (~1 phút)
          if (m.n < lo || m.n > 8) warnings.push({ line, msg: `Trạm ${n}: màn nhỏ "${m.ten}" nên có ${lo}–8 câu, khoảng 1 phút (đang có ${m.n})` }); } }); }
  }
  if (luyen) {
    if (qs.some(q => q.type === 'extl')) err('trạm không dùng câu tự luận extl');
    if (qs.length < 3 || qs.length > (anh ? 120 : 40)) err(`trạm chỉ câu hỏi cần 3–${anh ? 120 : 40} câu (đang có ${qs.length})`);
    // Luyện dễ → khó theo thứ tự soạn; nhắc khi trái quy tắc soạn (không chặn)
    const warn = msg => warnings.push({ line, msg: `Trạm ${n}: ${msg}` });
    for (let k = 2; k < qs.length; k++) if (['ex', 'extf'].includes(qs[k].type) && qs[k - 1].type === qs[k].type && qs[k - 2].type === qs[k].type) { warn(`câu ${k - 1}–${k + 1} là 3 câu ${TRAM_TEN[qs[k].type]} liền nhau, nên xen dạng khác`); break; }
    if (ruong) { const [lo, hi] = anh ? [12, 15] : [6, 8]; if (qs.length >= 3 && (qs.length < lo || qs.length > hi)) warn(`rương trộn nên có ${lo}–${hi} câu (đang có ${qs.length})`); } // Tiếng Anh: rương Ôn tập Unit là một bài 12–15 câu
    else if (mans.length) { if (qs.length > (anh ? 120 : 40)) warn(`trạm có màn nhỏ nên dưới 40 câu (đang có ${qs.length})`); }
    else if (chiaPhan(qs)) { if (qs.length > 36) warn(`trạm 3 phần nên có 24–36 câu (đang có ${qs.length})`); } // thầy chốt 11/12/2026
    else if (qs.length >= 3 && (qs.length < 10 || qs.length > 15)) warn(`nên có 10–15 câu (đang có ${qs.length})`); // thầy chốt 10/12/2026; trạm dài hơn thì chia 3 phần (≥ PHAN_MIN câu mức 1 và mức 2)
    if (!qs.some(q => KEO_THA_Q.has(q.type))) warn('chưa có câu kéo thả (phân loại, nối ý, sắp xếp, điền thẻ, sơ đồ, tìm dòng sai)');
    for (let k = 1; k < qs.length; k++) if ((qs[k].muc || 1) < (qs[k - 1].muc || 1)) { warn(`câu ${k + 1} dễ hơn câu trước (\\muc), nên xếp dễ → khó`); break; }
    const chat = { parts: [{ title: name, goal: goal || '', screens: [] }], tram: true };
    return { n, name, goal: goal || '', yc: yc || '', chat, qs, luyen: true, ...(ruong ? { ruong: true } : {}), ...(mans.length && !ruong ? { mans } : {}), ...(anh ? { anh: true } : {}), ...(kinang ? { kinang } : {}), ...(cannho.length ? { cannho } : {}) };
  }
  if (ruong) err('\\ruong chỉ dùng cho trạm chỉ gồm câu hỏi');
  if (anh) err('\\tienganh chỉ dùng cho trạm chỉ gồm câu hỏi');
  if (qs.some(q => !TRAM_QTYPES.has(q.type))) err('câu chấm sao chỉ dùng ex, exfb hoặc extf');
  // Kho câu: mỗi lượt app lấy 2 câu, ưu tiên câu chưa gặp (client/tram.js saoPick), nên soạn 4–6 câu
  if (qs.length < 1 || qs.length > 8) err(`cần 1–8 câu chấm sao (đang có ${qs.length})`);
  // Phần chat: đọc bằng bộ đọc bài chat, coi cả trạm là một \phan
  const chatErrors = [], chatWarnings = [];
  const parsed = parseLesson(`\\phan{${name || 'Trạm'}}{${goal || ''}}\n` + rest, chatErrors, chatWarnings, line);
  const chat = parsed.lesson;
  chat.tram = true; // bộ chat bỏ màn mục lục và màn tóm tắt phần: trạm chỉ dạy một ý nhỏ
  const screens = chat.parts[0]?.screens || [];
  if (!screens.length) err('chưa có lượt chat nào (\\cherry, \\thu, \\tinhchat, …)');
  for (const e of chatErrors) errors.push({ line: e.line, msg: `Trạm ${n}: ${e.msg.replace(/^Bài chat: /, '')}` });
  // Trạm không có modau/ketbai riêng; lời nhắc về hai khối đó không áp dụng
  for (const w of chatWarnings) if (!/Thiếu khối|chưa dùng \\ten/.test(w.msg)) warnings.push({ line: w.line, msg: `Trạm ${n}: ${w.msg.replace(/^Bài chat: /, '')}` });
  for (const sc of screens) for (const o of sc.quiz?.opts || []) {
    if (o.onlai && !cannho.some(c => c.ma === o.onlai)) err('\\sai[' + o.onlai + '] cần \\cannho{' + o.onlai + '}{…} trong cùng trạm');
  }
  return { n, name, goal: goal || '', yc: yc || '', chat, qs, ...(kinang ? { kinang } : {}), ...(cannho.length ? { cannho } : {}) };
}

function readQuestions(body, where, errors) {
    const qs = [];
    const err = (msg) => errors.push({ ...where, q: qs.length + 1, msg });
    let e; ENV.lastIndex = 0;
    while ((e = ENV.exec(body))) {
      let [b, sol] = takeCmd(e[2], 'loigiai');
      let params, hints, guide = null, ng;
      // \nghe{câu tiếng Anh} (bài nghe Tiếng Anh, thầy chốt 14/12/2026): app phát file âm public/nghe/<ngheMa>.mp3 (lib/nghe-ma.js; sinh sẵn bằng Kokoro,
      // scripts/sinh-nghe.mjs). Hội thoại: \nghe{A nói | B nói}, các lượt đổi giọng nữ/nam. Lời nghe hiện trong lời giải sau khi trả lời.
      [b, ng] = takeCmd(b, 'nghe');
      // đoạn nghe dài (bài Nghe hiểu, nhiều câu chung một đoạn): không chép cả đoạn vào lời giải, \loigiai trích câu chứa đáp án
      if (ng && ng.split(' ').length < 40) sol = 'Lời nghe: ' + ng.replace(/\s*\|\s*/g, ' — ') + (sol ? '\\\\' + sol : '');
      if (e[1] === 'extl') { const g = /\\begin\{huongdan\}([\s\S]*?)\\end\{huongdan\}/.exec(b); if (g) { guide = g[1]; b = b.replace(g[0], ''); } }
      [b, params] = takeAll(b, 'lttp');
      [b, hints] = takeAll(b, 'goiy');
      const q = { type: e[1], sol: sol || null };
      if (ng) q.nghe = ng;
      // \vuasuc: câu chấm sao vừa sức (cùng dạng "Thử ngay"); trạm luôn lấy một câu như vậy làm câu 1 (client/tram.js saoPick)
      if (/\\vuasuc(?![a-zA-Z])/.test(b)) { q.vuasuc = true; b = b.replace(/\\vuasuc(?![a-zA-Z])\s*/g, ''); }
      if (params.length) q.params = params.map(x => x.replace(/\u0001/g, '%'));
      { let mu, kn; [b, mu] = takeCmd(b, 'muc'); [b, kn] = takeAll(b, 'kn');
        if (mu != null) { if (!/^[123]$/.test(mu)) { err('\\muc{…} chỉ nhận 1, 2 hoặc 3 (dễ, vừa, khó)'); continue; } q.muc = +mu; }
        kn = kn.flatMap(x => x.split(',')).map(x => x.trim()).filter(Boolean); if (kn.length) q.kn = [...new Set(kn)]; }
      if (hints.length) q.hints = hints;
      if (guide != null) q.guide = guide;
      if (q.type === 'ex') {
        const k = b.indexOf('\\choice');
        if (k < 0) { err('Câu trắc nghiệm thiếu \\choice'); continue; }
        q.stem = b.slice(0, k).trim();
        q.opts = readGroups(b, k + 7).map(opt);
        const nt = q.opts.filter(o => o.ok).length, nd = q.opts.filter(o => o.dk).length;
        if (q.opts.some(o => o.ok && o.why)) { err('\\sai{…} chỉ đặt trong phương án sai, không đặt trong phương án \\True'); continue; }
        if (q.opts.length < 2) { err('Câu trắc nghiệm cần ít nhất 2 phương án'); continue; }
        if (nd && !q.params) { err('\\Neu{…} chỉ dùng trong câu có tham số'); continue; }
        if (nd && q.opts.some(o => o.ok && o.dk)) { err('Một phương án không vừa có \\True vừa có \\Neu{…}'); continue; }
        if (!nd && nt !== 1) { err(nt ? 'Câu trắc nghiệm có nhiều hơn một \\True' : 'Câu trắc nghiệm chưa đánh dấu \\True cho đáp án đúng'); continue; }
      } else if (q.type === 'extf') {
        let k = b.indexOf('\\choiceTF'), len = 9;
        if (k < 0) { k = b.indexOf('\\choice'); len = 7; }
        if (k < 0) { err('Câu đúng/sai thiếu \\choiceTF'); continue; }
        q.stem = b.slice(0, k).trim();
        q.items = readGroups(b, k + len).map(opt);
        if (q.items.length < 2) { err('Câu đúng/sai cần ít nhất 2 ý'); continue; }
        if (q.items.some(o => o.dk) && !q.params) { err('\\Neu{…} chỉ dùng trong câu có tham số'); continue; }
      } else if (q.type === 'exfb') {
        const traps = []; let bad = false;
        for (let m; (m = b.indexOf('\\saithuong')) >= 0;) {
          const a = group(b, m + 10), c = a && group(b, a[1]);
          if (!a || !c) { bad = true; break; }
          traps.push({ a: a[0].trim(), why: c[0].trim() }); b = b.slice(0, m) + b.slice(c[1]);
        }
        if (bad) { err('\\saithuong cần hai cặp: \\saithuong{đáp số sai}{vì sao sai}'); continue; }
        if (traps.length) q.traps = traps;
        const k = b.indexOf('\\shortans');
        const g = k >= 0 && group(b, k + 9);
        if (!g || !g[0].trim()) { err('Câu điền đáp số thiếu \\shortans{đáp số}'); continue; }
        q.stem = b.slice(0, k).trim();
        q.ans = g[0].split(';').map(s => s.trim()).filter(Boolean);
      } else if (q.type === 'extl') {
        q.stem = b.trim();
      } else if (q.type === 'exsx') {
        const bad = []; let st, nh;
        [b, nh] = takeArgs(b, 'nhieu', 2, 1, false, bad);
        [b, st] = takeArgs(b, 'buoc', 1, 1, true, bad);
        if (bad.length) { err(bad[0]); continue; }
        q.steps = st.map(x => ({ t: x.a[0], g: x.o || '' }));
        q.bad = nh.map(trap);
        q.stem = b.trim();
        if (q.steps.length < 2) { err('Câu sắp xếp cần ít nhất 2 \\buoc{…}'); continue; }
      } else if (q.type === 'exsd') {
        const bad = []; let nu, an, al, nl, nh;
        [b, q.nodes] = takeNut(b, bad);
        [b, an] = takeArgs(b, 'an', 1, 1, false, bad);
        [b, al] = takeArgs(b, 'anly', 1, 1, false, bad);
        [b, nl] = takeArgs(b, 'nhieuly', 2, 1, false, bad);
        [b, nh] = takeArgs(b, 'nhieu', 2, 1, false, bad);
        if (bad.length) { err(bad[0]); continue; }
        q.hid = ids(an); q.hidc = ids(al); q.bad = nh.map(trap); q.badc = nl.map(trap);
        q.stem = b.trim();
        const e2 = checkTree(q);
        if (e2) { err(e2); continue; }
      } else if (q.type === 'expl' || q.type === 'exld') {
        const bad = []; let gs = [];
        if (q.type === 'expl') {
          const re = /\\nhom(?![a-zA-Z])/; let m2;
          while ((m2 = re.exec(b))) { const a = readGroupsAt(b, m2.index + 5); gs.push(a.g.map(x => x.trim())); b = b.slice(0, m2.index) + b.slice(a.end); }
          q.groups = gs.map(g => g[0]);
          q.items = gs.flatMap((g, k) => g.slice(1).map(t => ({ ...opt(t), g: k })));
          if (gs.length < 2 || gs.length > 4) { err('Câu phân loại cần 2–4 \\nhom{tên nhóm}{thẻ}{thẻ}…'); continue; }
          if (gs.some(g => !g[0])) { err('\\nhom cần tên nhóm ở cặp {…} đầu tiên'); continue; }
        } else {
          q.groups = LD_NHOM.slice(); q.items = [];
          ['luon', 'cokhi', 'khong'].forEach((c, k) => { let xs; [b, xs] = takeArgs(b, c, 1, 1, false, bad); xs.forEach(x => q.items.push({ ...opt(x.a[0]), g: k })); });
          if (bad.length) { err(bad[0]); continue; }
        }
        q.items.forEach(it => delete it.ok);
        if (q.items.length < 3 || q.items.length > 12) { err(`Câu phân loại cần 3–12 thẻ (đang có ${q.items.length})`); continue; }
        if (q.items.some(it => !it.t)) { err('Có thẻ trống trong câu phân loại'); continue; }
        q.stem = b.trim();
      } else if (q.type === 'exloi') {
        const bad = [];
        { const k = b.search(/\\lydo(?![a-zA-Z])/); if (k >= 0) { const a = readGroupsAt(b, k + 5); q.opts = a.g.map(opt); b = b.slice(0, k) + b.slice(a.end);
          if (q.opts.length < 2 || q.opts.filter(o => o.ok).length !== 1) { err('\\lydo cần ít nhất 2 lí do và đúng một \\True'); continue; } } }
        // \dong và \dongsai giữ đúng thứ tự trong bài
        const lines = [], re = /\\dong(sai)?(?![a-zA-Z])/; let m2;
        while ((m2 = re.exec(b))) { const a = readGroupsAt(b, m2.index + m2[0].length, m2[1] ? 2 : 1); if (!a.g.length) { bad.push('\\dong thiếu {…}'); b = b.slice(0, m2.index) + b.slice(m2.index + m2[0].length); continue; }
          lines.push(m2[1] ? { t: a.g[0].trim(), x: 1, ...(a.g[1] && a.g[1].trim() ? { why: a.g[1].trim() } : {}) } : { t: a.g[0].trim() }); b = b.slice(0, m2.index) + b.slice(a.end); }
        if (bad.length) { err(bad[0]); continue; }
        q.items = lines;
        if (lines.length < 2) { err('Câu tìm dòng sai cần ít nhất 2 dòng \\dong{…}'); continue; }
        if (lines.filter(l => l.x).length !== 1) { err('Câu tìm dòng sai cần đúng một \\dongsai{dòng sai}{vì sao sai}'); continue; }
        q.stem = b.trim();
      } else if (q.type === 'exdien') {
        const nh = [], khac = [];
        for (let k; (k = b.search(/\\cachkhac(?![a-zA-Z])/)) >= 0;) { const a = readGroupsAt(b, k + 9); khac.push(...a.g.map(gon1)); b = b.slice(0, k) + b.slice(a.end); }
        for (let k; (k = b.search(/\\thenhieu(?![a-zA-Z])/)) >= 0;) { const a = readGroupsAt(b, k + 9); nh.push(...a.g); b = b.slice(0, k) + b.slice(a.end); }
        const blanks = []; const re = /\\dien(?![a-zA-Z])/; let m2, inMath = false;
        while ((m2 = re.exec(b))) { const g = group(b, m2.index + 5); if (!g || !g[0].trim()) { err('\\dien cần đáp án trong {…}'); blanks.length = 0; b = ''; break; }
          if ((b.slice(0, m2.index).replace(/\\\$/g, '').match(/\$/g) || []).length % 2) inMath = true;
          b = b.slice(0, m2.index) + '[[' + blanks.length + ']]' + b.slice(g[1]); blanks.push({ t: g[0].trim() }); }
        if (!b) continue;
        if (inMath) { err('\\dien{…} đặt ngoài $…$ (đáp án có công thức thì viết \\dien{$…$})'); continue; }
        if (blanks.length < 1 || blanks.length > 8) { err('Câu điền thẻ cần 1–8 chỗ trống \\dien{…}'); continue; }
        q.steps = blanks; q.bad = nh.map(t => ({ t: t.trim() })).filter(x => x.t);
        const tu = s => gon1(s).split(' ').sort().join(' '), goc = tu(blanks.map(x => x.t).join(' ')), lech = khac.find(s => tu(s) !== goc);
        if (lech != null) { err('\\cachkhac{' + lech + '} phải dùng đúng các từ của \\dien'); continue; }
        if (khac.length) q.khac = khac;
        q.stem = b.trim();
      } else if (q.type === 'exfbs') {
        const bad = []; let os;
        [b, os] = takeArgs(b, 'oso', 2, 2, false, bad);
        if (bad.length) { err('\\oso cần hai cặp: \\oso{nhãn}{đáp số}'); continue; }
        q.cells = os.map(x => ({ l: x.a[0], ans: x.a[1].split(';').map(s => s.trim()).filter(Boolean) }));
        if (q.cells.length < 2 || q.cells.length > 6) { err('Câu nhiều ô cần 2–6 \\oso{nhãn}{đáp số}'); continue; }
        if (q.cells.some(c => !c.ans.length)) { err('\\oso thiếu đáp số'); continue; }
        q.stem = b.trim();
      } else if (q.type === 'exuoc') {
        const bad = []; let th, dv;
        [b, th] = takeArgs(b, 'thanh', 5, 5, false, bad);
        [b, dv] = takeCmd(b, 'donvi');
        if (bad.length || th.length !== 1) { err('Câu ước lượng cần đúng một \\thanh{nhỏ nhất}{lớn nhất}{bước}{đáp án}{sai số cho phép}'); continue; }
        const [lo, hi, st, da, ss] = th[0].a; q.thanh = { lo, hi, st, da, ss }; if (dv) q.thanh.dv = dv;
        if (!/\{\{/.test(th[0].a.join(''))) { const e2 = uocLoi(q.thanh); if (e2) { err(e2); continue; } }
        q.stem = b.trim();
      } else {
        const k = b.indexOf('\\pair');
        if (k < 0) { err('Câu nối ý thiếu \\pair{..}{..}'); continue; }
        q.stem = b.slice(0, k).trim(); q.pairs = [];
        let i = k, bad = false;
        while (i >= 0) {
          const a = group(b, i + 5), c = a && group(b, a[1]);
          if (!a || !c) { bad = true; break; }
          q.pairs.push([a[0].trim(), c[0].trim()]);
          i = b.indexOf('\\pair', c[1]);
        }
        if (bad) { err('\\pair phải có 2 vế: \\pair{trái}{phải}'); continue; }
        if (q.pairs.length < 2) { err('Câu nối ý cần ít nhất 2 cặp'); continue; }
      }
      if (!q.stem) { err('Câu hỏi chưa có đề bài'); continue; }
      if (q.params) {
        try { for (let t = 0; t < 5; t++) instantiate(q); } catch (ex) { err('tham số: ' + ex.message); continue; }
        // Hình có {{...}}: mỗi bộ số một bản hình dịch sẵn (lib/figcode.js), nên số bản phải ít
        const chu = [q.stem, q.sol, ...(q.opts || []).map(o => o.t), ...(q.items || []).map(o => o.t)].filter(x => typeof x === 'string').join('\n');
        const hinhTs = (chu.match(/\\begin\{tikzpicture\}[\s\S]*?\\end\{tikzpicture\}/g) || []).filter(t => t.includes('{{'));
        if (hinhTs.length) {
          let loi = null;
          try {
            for (const t of hinhTs) {
              const n = tikzVariants(t, q.params).length;
              if (n > HINH_TOI_DA) loi = `hình theo tham số có ${n} bản, tối đa ${HINH_TOI_DA}: thu hẹp chon/ngaunhien hoặc làm tròn bằng tron()`;
            }
          } catch (ex) { loi = 'hình theo tham số: ' + ex.message; }
          if (loi) { err(loi); continue; }
        }
      } else if (/\{\{[^{}]+\}\}/.test(JSON.stringify([q.stem, q.opts, q.items, q.ans, q.pairs, q.sol, q.traps, q.steps, q.nodes, q.bad, q.badc, q.groups, q.cells, q.thanh]))) {
        err('có {{...}} nhưng chưa khai báo tham số %@'); continue;
      }
      q.key = qkeyOf(q);
      qs.push(q);
    }
    const opened = (body.match(new RegExp('\\\\begin\\{(' + QTYPES + ')\\}', 'g')) || []).length;
    const closed = (body.match(new RegExp('\\\\begin\\{(' + QTYPES + ')\\}[\\s\\S]*?\\\\end\\{(' + QTYPES + ')\\}', 'g')) || []).length;
    if (opened > closed) errors.push({ ...where, msg: 'Có câu chưa đóng \\end{...} hoặc \\begin và \\end không cùng loại' });
    return qs;
}
// Đề tự luận: mọi câu là extl
export const isTLBank = levels => levels.some(l => l.qs.some(q => q.type === 'extl'));

// Các mục của khối lý thuyết. Hai đối số {tiêu đề}{nội dung}, riêng \luuy{nội dung}; \vidu{đề}{lời giải}.
export const THEORY_KINDS = { dinhnghia: 'Định nghĩa', quytac: 'Quy tắc', congthuc: 'Công thức', dinhly: 'Định lý', tinhchat: 'Tính chất', luuy: 'Lưu ý', vidu: 'Ví dụ' };
function parseTheory(body, errors) {
  const items = [], re = /\\(dinhnghia|quytac|congthuc|dinhly|tinhchat|luuy|vidu|loidan|minhhoa|thungay)\b|\\begin\{(hinhbuoc|giaimau)\}/g; let m;
  while ((m = re.exec(body))) {
    const k = m[1];
    if (!k) {
      // Hình từng bước đứng riêng trong lythuyet: hiện ở cột minh họa như \minhhoa (lỗi soạn đã báo ở hinhBuocErrors)
      const env = m[2], endTag = '\\end{' + env + '}', end = body.indexOf(endTag, m.index);
      if (end < 0) break;
      re.lastIndex = end + endTag.length;
      items.push({ k: env, body: body.slice(m.index, re.lastIndex) });
      continue;
    }
    if (k === 'loidan' || k === 'minhhoa' || k === 'thungay') {
      const args = [];
      let at = re.lastIndex, arg;
      while ((arg = group(body, at))) {
        args.push(arg[0].trim());
        at = arg[1];
      }
      re.lastIndex = at;
      const count = k === 'loidan' ? 1 : k === 'minhhoa' ? 2 : 5;
      if (args.length !== count || args.some(s => !s)) {
        errors.push({ msg: 'Lý thuyết: \\' + k + ' cần đúng ' + count + ' cặp {…} có nội dung' });
        continue;
      }
      if (k === 'minhhoa') {
        const [template, value] = args;
        if (template === 'gia-tri-theo-hang') {
          if (!/^(?:0|[1-9]\d{0,11})$/.test(value)) {
            errors.push({ msg: 'Mẫu gia-tri-theo-hang cần số tự nhiên tối đa 12 chữ số, viết liền và không thêm số 0 ở đầu' });
            continue;
          }
        } else if (template === 'ghep-so-la-ma') {
          if (!/^(?:[1-9]|[12]\d|3\d)$/.test(value)) {
            errors.push({ msg: 'Mẫu ghep-so-la-ma cần số nguyên từ 1 đến 39' });
            continue;
          }
        } else {
          errors.push({ msg: 'Lý thuyết: chưa có mẫu minh họa ' + template });
          continue;
        }
        items.push({ k, template, value });
      } else if (k === 'thungay') {
        const [body, correct, wrong, explainCorrect, explainWrong] = args;
        if (correct === wrong) {
          errors.push({ msg: 'Lý thuyết: hai đáp án của \\thungay phải khác nhau' });
          continue;
        }
        items.push({ k, body, correct, wrong, explainCorrect, explainWrong });
      } else {
        items.push({ k, body: args[0] });
      }
      continue;
    }
    const g1 = group(body, re.lastIndex);
    if (!g1) { errors.push({ msg: `Lý thuyết: \\${k} thiếu {…}` }); continue; }
    if (k === 'luuy') { items.push({ k, title: '', body: g1[0].trim() }); re.lastIndex = g1[1]; continue; }
    const g2 = group(body, g1[1]);
    if (!g2) { errors.push({ msg: `Lý thuyết: \\${k} cần hai cặp {…}{…}` }); re.lastIndex = g1[1]; continue; }
    items.push(k === 'vidu' ? { k, title: '', body: g1[0].trim(), sol: g2[0].trim() } : { k, title: g1[0].trim(), body: g2[0].trim() });
    re.lastIndex = g2[1];
  }
  if (!items.length) errors.push({ msg: 'Khối lý thuyết chưa có mục nào (\\dinhnghia, \\quytac, \\congthuc, \\dinhly, \\tinhchat, \\luuy, \\vidu)' });
  return items;
}

const LESSON_ARGS = {
  phan: 2, nhaclai: 1, hinhchung: 1, cherry: 1, loidan: 1, hinhrieng: 1,
  trangthai: 1, saukhitra: 1, chuyen: 4, cauhoi: 1, nutbuoc: 1,
  dinhnghia: 2, quytac: 2, congthuc: 2, dinhly: 2, tinhchat: 2, nhanxet: 2,
  luuy: 1, vidu: 2, thungay: 5, chamhinh: 4, nhac: 2, chamvung: 3,
  truot: 2, emtinh: 6, ketluan: 1, xemtungbuoc: 0, minhhoa: 2, hinhmau: 2,
};
// \anh{tinh-huong/k8-b15.webp}{mô tả}: ảnh đời sống (file riêng trong public/, không nhúng), gắn vào màn kế tiếp
// như \cherry, hiện ngay dưới lời Cherry (thầy chốt 01/12/2026).
const CHAT_ARGS = { dung: 2, sai: 2, thaotac: 3, lamhinh: 3, tomtat: 1, anh: 2 };
export const CHAT_ANH = /^[a-z0-9-]+\/[a-z0-9-]+\.webp$/;
// Hình mẫu tập hợp (client/taphop.js): \hinhmau{tap-hop}{ten=A; thao=xep; the=tao,chuoi; dung=tao}
const TAPHOP_THAO = new Set(['xep', 'liet-ke', 'chon-so', 'hai-vung', 'giao']);
// Tách danh sách theo dấu phẩy ngoài ngoặc: "Ư(12),BC(4,6)" → ["Ư(12)", "BC(4,6)"]; có | thì tách theo | (viết được 0,5)
export function tachDanhSach(value) {
  const v = String(value ?? '');
  if (v.includes('|')) return v.split('|').map(s => s.trim()).filter(Boolean);
  const out = [];
  let d = 0, cur = '';
  for (const c of v) {
    if ('([{'.includes(c)) d++;
    else if (')]}'.includes(c)) d = Math.max(0, d - 1);
    if (c === ',' && !d) { out.push(cur); cur = ''; } else cur += c;
  }
  out.push(cur);
  return out.map(s => s.trim()).filter(Boolean);
}
// Số kí tự hiện ra (2^{10} là 3 kí tự)
const tapHopDai = k => [...String(k).replace(/[\^{}]/g, '')].length;
function tapHopFields(source, error) {
  const p = {};
  for (const field of source.split(';').map(s => s.trim()).filter(Boolean)) {
    const [, key, value] = /^([a-z-]+)\s*=\s*(.*)$/.exec(field) || [];
    if (!key) { error('Tham số hình tap-hop không hợp lệ: ' + field); continue; }
    const list = tachDanhSach(value);
    if (key === 'ten' || key === 'thao') p[key] = value.trim();
    else if (['the', 'dung', 'trong', 'vong', 'a', 'b'].includes(key)) p[key] = list;
    else error('Hình tap-hop không có tham số ' + key);
  }
  if (!TAPHOP_THAO.has(p.thao)) error('Hình tap-hop cần thao=xep, liet-ke, chon-so, hai-vung hoặc giao');
  if (!p.the?.length || p.the.length > 8) error('Hình tap-hop cần the= 1–8 thẻ (biểu tượng như tao, chuoi hoặc chữ, số ngắn)');
  if (p.the?.some(k => tapHopDai(k) > 6)) error('Thẻ của hình tap-hop phải ngắn (tối đa 6 kí tự)');
  if (p.the?.some(k => /\^\s*(\{\s*\}|$)/.test(k))) error('Thẻ của hình tap-hop: sau ^ cần số mũ, vd 2^3 hoặc 2^{10}');
  for (const t of [p.ten, ...(p.vong || [])]) if (t && tapHopDai(t) > 10) error('Tên tập hợp ' + t + ' dài quá (tối đa 10 kí tự, vd Ư(12), BC(4,6))');
  if ((p.a || p.b) && p.thao !== 'giao') error('Hình tap-hop: a=, b= chỉ dùng với thao=giao');
  if (p.thao === 'giao') {
    // hai vòng cắt nhau: a=, b= các thẻ thuộc từng tập; thẻ thuộc cả hai nằm ở phần chung, không thuộc tập nào thì để ngoài
    if (p.vong && p.vong.length !== 2) error('Hình tap-hop thao=giao cần vong= đúng hai tên, vd vong=Ư(12),Ư(18)');
    p.vong = p.vong?.length === 2 ? p.vong : ['A', 'B'];
    if (!p.a?.length || !p.b?.length) error('Hình tap-hop thao=giao cần a= các thẻ thuộc tập thứ nhất và b= các thẻ thuộc tập thứ hai');
    p.a = p.a || []; p.b = p.b || [];
    if (p.dung || p.trong) error('Hình tap-hop thao=giao không dùng dung=, trong= (dùng a=, b=)');
    for (const k of [...p.a, ...p.b]) if (!p.the?.includes(k)) error('Thẻ ' + k + ' chưa có trong the=');
    const vung = [0, 0, 0];
    for (const k of p.the || []) { const A = p.a.includes(k), B = p.b.includes(k); if (A || B) vung[A && B ? 2 : A ? 0 : 1]++; }
    if (vung[0] > 4 || vung[1] > 4 || vung[2] > 6) error('Hình tap-hop thao=giao: mỗi phần riêng tối đa 4 thẻ, phần chung tối đa 6 thẻ');
    if (!p.ten) delete p.ten;
    return p;
  }
  if (p.thao === 'hai-vung') {
    p.vong = p.vong?.length === 2 ? p.vong : ['ℕ', 'ℕ*'];
    if (!p.trong?.length) error('Hình tap-hop thao=hai-vung cần trong= các thẻ thuộc vòng trong');
    p.trong = p.trong || [];
  } else {
    if (!p.ten) error('Hình tap-hop cần ten= tên tập hợp');
    if (p.thao !== 'liet-ke' && !p.dung?.length) error('Hình tap-hop cần dung= các thẻ thuộc tập hợp');
    p.dung = p.dung || [];
  }
  for (const k of [...(p.dung || []), ...(p.trong || [])]) if (!p.the?.includes(k)) error('Thẻ ' + k + ' chưa có trong the=');
  return p;
}
// Hình mẫu tia số (client/tiaso.js): \hinhmau{tia-so}{tu=0; den=10; thao=dat; the=3,7} hoặc {tu=0; den=10; thao=chon; dung=4,5,6}
function tiaSoFields(source, error) {
  const p = {};
  for (const field of source.split(';').map(s => s.trim()).filter(Boolean)) {
    const [, key, value] = /^([a-z-]+)\s*=\s*(.*)$/.exec(field) || [];
    if (!key) { error('Tham số hình tia-so không hợp lệ: ' + field); continue; }
    if (key === 'thao') p.thao = value.trim();
    else if (key === 'tu' || key === 'den') p[key] = Number(value.trim());
    else if (key === 'the' || key === 'dung') p[key] = value.split(',').map(s => s.trim()).filter(Boolean);
    else error('Hình tia-so không có tham số ' + key);
  }
  if (!Number.isInteger(p.tu) || !Number.isInteger(p.den) || p.den <= p.tu || p.den - p.tu > 12) {
    error('Hình tia-so cần tu=, den= là số nguyên, den lớn hơn tu, cách nhau không quá 12');
    p.tu = 0; p.den = 10;
  }
  const inRange = k => /^-?\d+$/.test(k) && +k >= p.tu && +k <= p.den;
  if (p.thao === 'dat') {
    if (!p.the?.length || p.the.length > 6) error('Hình tia-so thao=dat cần the= 1–6 số để kéo lên tia');
    p.the = p.the || [];
    for (const k of p.the) if (!inRange(k)) error('Số ' + k + ' không nằm trên tia (từ ' + p.tu + ' đến ' + p.den + ')');
    if (new Set(p.the).size < p.the.length) error('Hình tia-so: the= có số trùng');
  } else if (p.thao === 'chon') {
    p.the = Array.from({ length: p.den - p.tu + 1 }, (_, i) => String(p.tu + i));
    if (!p.dung?.length) error('Hình tia-so thao=chon cần dung= các số cần chạm');
    p.dung = p.dung || [];
    for (const k of p.dung) if (!inRange(k)) error('Số ' + k + ' không nằm trên tia (từ ' + p.tu + ' đến ' + p.den + ')');
  } else error('Hình tia-so cần thao=dat hoặc chon');
  return p;
}
// Hình mẫu tính từng bước (client/tinhbuoc.js): \hinhmau{tinh-buoc}{bt=12+3*(8-2)^2}
const TINHBUOC_NHAC = ['ngoac', 'mu', 'nhan', 'trai'];
function tinhBuocFields(source, error) {
  const p = {};
  for (const field of source.split(';').map(s => s.trim()).filter(Boolean)) {
    const [, key, value] = /^([a-z-]+)\s*=\s*(.*)$/.exec(field) || [];
    if (key === 'bt') p.bt = value.trim();
    else error(key ? 'Hình tinh-buoc không có tham số ' + key + ' (chỉ có bt=)' : 'Tham số hình tinh-buoc không hợp lệ: ' + field);
  }
  if (!p.bt) { error('Hình tinh-buoc cần bt= biểu thức số, vd bt=12+3*(8-2)^2'); p.bt = '1+1'; return p; }
  try { btCheck(p.bt); } catch (e) { error('Hình tinh-buoc: ' + e.message); p.bt = '1+1'; }
  return p;
}
// Hình mẫu lũy thừa (client/luythua.js): \hinhmau{luy-thua}{co=2; mu=5} · {co=a; mu=4; thao=gop} · {co=3; mu=3,2; thao=nhan} · {co=x; mu=5,2; thao=chia}
const LUYTHUA_THAO = new Set(['bung', 'gop', 'nhan', 'chia']);
const LUYTHUA_CO = /^(?:[a-zA-Z]|-?\d+(?:[.,]\d+)?|-?\d+\/\d+|-?\\[dt]?frac\{\d+\}\{\d+\})$/;
function luyThuaFields(source, error) {
  const p = {};
  for (const field of source.split(';').map(s => s.trim()).filter(Boolean)) {
    const [, key, value] = /^([a-z-]+)\s*=\s*(.*)$/.exec(field) || [];
    if (!key) { error('Tham số hình luy-thua không hợp lệ: ' + field); continue; }
    const v = value.trim();
    if (key === 'co') p.co = v.replace(/−/g, '-').replace(/^\((.*)\)$/, '$1');
    else if (key === 'thao') p.thao = v;
    else if (key === 'mu' || key === 'chon') p[key] = v.split(',').map(x => x.trim()).filter(Boolean);
    else error('Hình luy-thua không có tham số ' + key + ' (có co=, mu=, thao=, chon=)');
  }
  if (!p.co || !LUYTHUA_CO.test(p.co)) {
    error('Hình luy-thua cần co= cơ số: số (2, -3, 0,5), chữ (a, x) hoặc phân số (1/2)');
    p.co = 'a';
  }
  let mu = (p.mu || []).map(x => /^\d+$/.test(x) ? +x : NaN);
  if (!mu.length || mu.length > 2 || mu.some(x => !(x >= 1))) {
    error('Hình luy-thua cần mu= một số mũ (mu=5) hoặc hai số mũ (mu=3,2), là số tự nhiên khác 0');
    mu = [2];
  }
  if (!p.thao) p.thao = mu.length === 2 ? '' : 'bung';
  if (!LUYTHUA_THAO.has(p.thao)) {
    error('Hình luy-thua cần thao=bung, gop (một số mũ) hoặc nhan, chia (hai số mũ)');
    p.thao = mu.length === 2 ? 'nhan' : 'bung';
  }
  const two = p.thao === 'nhan' || p.thao === 'chia';
  if (two !== (mu.length === 2)) {
    error(two ? 'Hình luy-thua thao=' + p.thao + ' cần hai số mũ, vd mu=3,2' : 'Hình luy-thua thao=' + p.thao + ' cần một số mũ, vd mu=5');
    mu = two ? [Math.max(mu[0], 2), 1] : mu.slice(0, 1);
  }
  const [m, n] = mu;
  if (p.thao === 'bung' && m > 10) error('Hình luy-thua thao=bung: số mũ tối đa 10');
  if (p.thao === 'gop' && (m < 2 || m > 10)) error('Hình luy-thua thao=gop: số thừa số từ 2 đến 10');
  if (p.thao === 'nhan' && m + n > 12) error('Hình luy-thua thao=nhan: tổng hai số mũ tối đa 12');
  if (p.thao === 'chia') {
    if (m > 12) error('Hình luy-thua thao=chia: số mũ tối đa 12');
    if (n > m) error('Hình luy-thua thao=chia cần số mũ thứ nhất không nhỏ hơn số mũ thứ hai');
    if (/^-?0+(?:[.,]0+)?$|^-?0+\//.test(p.co)) error('Hình luy-thua thao=chia: cơ số phải khác 0');
  }
  p.mu = mu;
  if (p.thao === 'bung') {
    if (p.chon) error('Hình luy-thua thao=bung không có chon= (chỉ chạm để bung)');
    delete p.chon;
    return p;
  }
  const dap = p.thao === 'gop' ? m : p.thao === 'nhan' ? m + n : m - n;
  p.dap = String(dap);
  if (p.chon) {
    if (p.chon.length < 2 || p.chon.length > 4 || p.chon.some(x => !/^\d+$/.test(x)) || new Set(p.chon).size < p.chon.length) {
      error('Hình luy-thua: chon= cần 2–4 số mũ tự nhiên khác nhau');
    } else if (!p.chon.includes(p.dap)) error('Hình luy-thua: chon= phải có số mũ đúng ' + p.dap);
  } else {
    const set = new Set([dap]);
    const add = x => { if (Number.isInteger(x) && x >= 0 && set.size < 3) set.add(x); };
    if (p.thao === 'gop') { add(m - 1); add(m + 1); }
    if (p.thao === 'nhan') { add(m * n); add(Math.abs(m - n)); }
    if (p.thao === 'chia') { add(m + n); add(m % n === 0 ? m / n : m * n); }
    for (let d = 1; set.size < 3; d++) { add(dap + d); add(dap - d); }
    p.chon = [...set].sort((a, b) => a - b).map(String);
  }
  return p;
}
// Khóa của \nhac theo hình: thẻ (tap-hop, tia-so), lí do (tinh-buoc), số mũ để chọn (luy-thua)
function mauNhacKeys(mau) {
  if (mau?.name === 'tinh-buoc') return TINHBUOC_NHAC;
  if (mau?.name === 'luy-thua') return mau.params.chon || [];
  if (mau?.params?.nhacKhoa) return [...mau.params.the, ...mau.params.nhacKhoa]; // luoi: \nhac{thua|thieu|dang}
  return mau?.params?.the || [];
}
const MAU_LAMHINH = ['tap-hop', 'tia-so', 'tinh-buoc', 'luy-thua'];
// ---- Hình mẫu nhóm B (30/11/2026): trục số chia phần, bảng hàng – lớp, mặt phẳng tọa độ.
// Cả ba đều theo luồng "chạm/kéo chỉ để chọn, bấm Kiểm tra mới chấm" (client/chonkiem.js).
function hinhFieldList(name, source, error, keys) {
  const p = {};
  for (const field of source.split(';').map(s => s.trim()).filter(Boolean)) {
    const [, key, value] = /^([a-z-]+)\s*=\s*(.*)$/.exec(field) || [];
    if (!key) { error('Tham số hình ' + name + ' không hợp lệ: ' + field); continue; }
    if (!keys.includes(key)) { error('Hình ' + name + ' không có tham số ' + key + ' (chỉ có ' + keys.join(', ') + ')'); continue; }
    if (key === 'duong') (p.duong ||= []).push(value.trim());
    else p[key] = value.trim();
  }
  return p;
}
const hinhList = v => String(v || '').split(',').map(s => s.trim()).filter(Boolean);
const hinhGcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
// "-3/2", "0,5" (hoặc "0.5"), "2" → [tử, mẫu] tối giản, mẫu > 0; viết sai thì null
export function soHuuTi(s) {
  const m = /^([-−]?)(\d+)(?:\/(\d+)|[.,](\d+))?$/.exec(String(s ?? '').trim());
  if (!m) return null;
  let n = +m[2], d = 1;
  if (m[3] !== undefined) { d = +m[3]; if (!d) return null; }
  if (m[4] !== undefined) { d = 10 ** m[4].length; n = n * d + +m[4]; }
  if (m[1]) n = -n;
  const g = hinhGcd(n, d);
  return [n / g, d / g];
}
// Bề rộng ước lượng của một số khi vẽ (chữ serif cỡ size; phân số chồng tử/mẫu cỡ nhỏ hơn), dùng chung với client/trucso.js
export function soRong(s, size = 17) {
  s = String(s);
  const neg = /^[-−]/.test(s), body = neg ? s.slice(1) : s, [a, b] = body.split('/');
  const run = t => [...t].reduce((w, c) => w + (/[.,]/.test(c) ? 0.28 : 0.5), 0) * size;
  return (neg ? 0.62 * size : 0) + (b === undefined ? run(a) : Math.max(run(a), run(b)) * 0.78 + 5);
}
// Tên một vạch: phân số tối giản "-3/2", số nguyên "2", hoặc số thập phân "-0,25" khi thapPhan
function soTen([n, d], thapPhan) {
  if (d === 1) return String(n);
  if (!thapPhan) return n + '/' + d;
  let k = 0, p10 = 1;
  while (p10 % d && k < 6) { p10 *= 10; k++; } // d | 10^k
  const s = String(Math.round(Math.abs(n) * p10 / d)).padStart(k + 1, '0');
  return (n < 0 ? '-' : '') + s.slice(0, -k) + ',' + s.slice(-k);
}

// Trục số chia phần (client/trucso.js): \hinhmau{truc-so}{tu=-2; den=2; chia=2; thao=dat; the=-3/2,1/2}
//   chia= số phần bằng nhau của mỗi đoạn đơn vị (1, 2, 3, 4, 5, 10); thao=dat (kéo thẻ the=) hoặc chon (chạm vạch dung=)
//   nhan= các số ghi thêm dưới vạch (ngoài các số nguyên)
const TRUCSO_CHIA = [1, 2, 3, 4, 5, 10];
export const TRUCSO_DAI = 284; // chiều dài từ vạch đầu đến vạch cuối (đơn vị SVG, client/trucso.js)
function trucSoFields(source, error) {
  const f = hinhFieldList('truc-so', source, error, ['tu', 'den', 'chia', 'thao', 'the', 'dung', 'nhan']);
  const p = { tu: Number(f.tu), den: Number(f.den), chia: f.chia === undefined ? 1 : Number(f.chia), thao: f.thao };
  if (!Number.isInteger(p.tu) || !Number.isInteger(p.den) || p.den <= p.tu || p.den - p.tu > 12) {
    error('Hình truc-so cần tu=, den= là số nguyên, den lớn hơn tu, cách nhau không quá 12');
    p.tu = -2; p.den = 2;
  }
  if (!TRUCSO_CHIA.includes(p.chia)) { error('Hình truc-so cần chia=1, 2, 3, 4, 5 hoặc 10 (số phần của mỗi đoạn đơn vị)'); p.chia = 1; }
  const n = (p.den - p.tu) * p.chia;
  if (n > 20) error(`Hình truc-so có ${n} vạch chia, tối đa 20: thu hẹp tu–den hoặc giảm chia`);
  // danh sách số: cách nhau bằng dấu phẩy (số thập phân viết 0.5), hoặc bằng | (khi đó viết được 0,5)
  const list = v => String(v || '').includes('|') ? String(v).split('|').map(s => s.trim()).filter(Boolean) : hinhList(v);
  const raw = [...list(f.the), ...list(f.dung), ...list(f.nhan)];
  p.thapPhan = raw.some(s => /[.,]/.test(s));
  if (p.thapPhan && p.chia === 3) error('Hình truc-so: số thập phân không dùng với chia=3');
  // chỉ số vạch (0..n) của một số, hoặc -1 kèm báo lỗi
  const vach = s => {
    const r = soHuuTi(s);
    if (!r) { error('Hình truc-so: không đọc được số ' + s + ' (viết kiểu -3/2, 0.5 hoặc 2)'); return -1; }
    if (r[0] < p.tu * r[1] || r[0] > p.den * r[1]) { error('Số ' + s + ' không nằm trên trục (từ ' + p.tu + ' đến ' + p.den + ')' + (/[.,]/.test(source) && !source.includes('|') ? '; số thập phân viết 0.5, hoặc ngăn các số bằng |' : '')); return -1; }
    const k = (r[0] - p.tu * r[1]) * p.chia;
    if (k % r[1]) { error('Số ' + s + ' không rơi đúng vạch: mỗi đơn vị chỉ chia ' + p.chia + ' phần'); return -1; }
    return k / r[1];
  };
  p.ten = Array.from({ length: n + 1 }, (_, k) => { const t = p.tu * p.chia + k, g = hinhGcd(t, p.chia); return soTen([t / g, p.chia / g], p.thapPhan); });
  p.nhan = list(f.nhan).map(s => s.replace('.', ','));
  p.nhanVach = p.nhan.map(vach);
  if (p.thao === 'dat') {
    p.the = list(f.the).map(s => s.replace('.', ','));
    if (!p.the.length || p.the.length > 5) error('Hình truc-so thao=dat cần the= 1–5 số để kéo lên trục');
    p.vach = p.the.map(vach);
    if (new Set(p.vach).size < p.vach.length) error('Hình truc-so: the= có hai số cùng một vạch');
    if (f.dung) error('Hình truc-so thao=dat không dùng dung= (vạch đúng là chính số trên thẻ)');
  } else if (p.thao === 'chon') {
    p.the = p.ten.slice();
    p.dung = list(f.dung).map(s => p.ten[vach(s)]).filter(Boolean);
    if (!list(f.dung).length) error('Hình truc-so thao=chon cần dung= các số cần chạm');
    if (f.the) error('Hình truc-so thao=chon không dùng the= (mọi vạch đều chạm được)');
  } else { error('Hình truc-so cần thao=dat hoặc chon'); p.the = []; }
  // nhãn dưới trục (số nguyên + nhan=) không được sát nhau
  const step = TRUCSO_DAI / Math.max(n, 1), at = new Map();
  for (let k = 0; k <= n; k += p.chia) at.set(k, p.ten[k]);
  p.nhan.forEach((s, i) => { if (p.nhanVach[i] >= 0) at.set(p.nhanVach[i], s); });
  const ks = [...at.keys()].sort((a, b) => a - b);
  for (let i = 1; i < ks.length; i++) {
    if ((ks[i] - ks[i - 1]) * step < (soRong(at.get(ks[i])) + soRong(at.get(ks[i - 1]))) / 2 + 8) { error('Hình truc-so: nhãn ' + at.get(ks[i - 1]) + ' và ' + at.get(ks[i]) + ' sát nhau quá; bớt nhan= hoặc thu hẹp tu–den'); break; }
  }
  return p;
}

// Bảng hàng – lớp (client/hanglop.js): \hinhmau{hang-lop}{so=12045300; thao=xep} hoặc {so=7305; thao=chon; hoi=tram}
//   xep: kéo các chữ số vào đúng ô hàng; chon: chạm ô của hàng hoi= (hoặc ô chứa chữ số chu=)
//   cot= số cột (mặc định đủ các lớp của số), hang=an để giấu tên hàng
export const HANG_TEN = ['don-vi', 'chuc', 'tram', 'nghin', 'chuc-nghin', 'tram-nghin', 'trieu', 'chuc-trieu', 'tram-trieu', 'ti'];
function hangLopFields(source, error) {
  const f = hinhFieldList('hang-lop', source, error, ['so', 'thao', 'hoi', 'chu', 'cot', 'hang']);
  const so = String(f.so || '').replace(/[\s.]/g, '');
  const p = { so, thao: f.thao };
  if (!/^\d{1,10}$/.test(so) || (so.length > 1 && so[0] === '0')) {
    error('Hình hang-lop cần so= số tự nhiên 1–10 chữ số (tới hàng tỉ), không bắt đầu bằng 0');
    p.so = '0';
  }
  const L = p.so.length;
  p.cot = f.cot === undefined ? Math.min(10, Math.ceil(L / 3) * 3) : Number(f.cot);
  if (!Number.isInteger(p.cot) || p.cot < L || p.cot > 10) { error('Hình hang-lop: cot= phải từ ' + L + ' đến 10'); p.cot = Math.min(10, Math.ceil(L / 3) * 3); }
  if (f.hang !== undefined && f.hang !== 'an') error('Hình hang-lop: hang= chỉ nhận hang=an (giấu tên hàng)');
  if (f.hang === 'an') p.an = true;
  if (p.thao === 'xep') {
    p.the = [...p.so];
    if (f.hoi || f.chu) error('Hình hang-lop thao=xep không dùng hoi=, chu=');
  } else if (p.thao === 'chon') {
    p.the = Array.from({ length: p.cot }, (_, c) => HANG_TEN[p.cot - 1 - c]);
    if (!!f.hoi === !!f.chu) error('Hình hang-lop thao=chon cần đúng một trong hai: hoi= tên hàng (vd hoi=tram) hoặc chu= một chữ số');
    if (f.hoi) {
      const r = HANG_TEN.indexOf(f.hoi);
      if (r < 0) error('Hình hang-lop: không có hàng ' + f.hoi + ' (dùng ' + HANG_TEN.join(', ') + ')');
      else if (r >= L) error('Số ' + p.so + ' không có hàng ' + f.hoi);
      else p.dung = HANG_TEN[r];
    }
    if (f.chu) {
      const at = [...p.so].reduce((a, c, i) => c === f.chu ? [...a, i] : a, []);
      if (!/^\d$/.test(f.chu) || at.length !== 1) error('Hình hang-lop: chu= phải là một chữ số có đúng một lần trong ' + p.so);
      else p.dung = HANG_TEN[L - 1 - at[0]];
    }
    p.dung = p.dung || '';
  } else { error('Hình hang-lop cần thao=xep hoặc chon'); p.the = []; }
  return p;
}

// Mặt phẳng tọa độ (client/toado.js): \hinhmau{toa-do}{x=-4,4; y=-4,4; duong=x+y=3; dung=truc}
//   dung= điểm cần chạm: "2,-1" (nhiều điểm cách nhau |), hoặc giao (giao hai đường), ox, oy, truc (giao với trục)
//   duong= phương trình ax+by=c, viết tối đa 2 lần
const TOADO_MAX = 10;
// "2x-y=3", "y=-x+1" → [a, b, c] với ax + by = c; viết sai thì null
export function ptBacNhat(s) {
  const sides = String(s || '').replace(/\s+/g, '').replace(/−/g, '-').replace(/(\d),(\d)/g, '$1.$2').split('=');
  if (sides.length !== 2 || sides.some(x => !x)) return null;
  const v = [0, 0, 0]; // hệ số x, y, hằng số (vế trái - vế phải)
  for (let side = 0; side < 2; side++) {
    const re = /([+-]?)(\d+(?:\.\d+)?(?:\/\d+)?)?([xy])?(?:\/(\d+))?/g, src = sides[side];
    let i = 0, m;
    while (i < src.length) {
      re.lastIndex = i;
      m = re.exec(src);
      if (!m || m.index !== i || !m[0] || (!m[2] && !m[3]) || (i > 0 && !m[1])) return null;
      const [num, den = '1'] = (m[2] || '1').split('/');
      if (!+den || (m[4] && !m[3]) || m[4] === '0') return null;
      const val = (m[1] === '-' ? -1 : 1) * (side ? -1 : 1) * Number(num) / Number(den) / Number(m[4] || 1);
      v[m[3] === 'x' ? 0 : m[3] === 'y' ? 1 : 2] += val;
      i = re.lastIndex;
    }
  }
  if (!v[0] && !v[1]) return null;
  return [v[0], v[1], -v[2]].map(x => x + 0); // bỏ -0
}
const TD_NEAR = v => Math.abs(v - Math.round(v)) < 1e-9;
function toaDoFields(source, error) {
  const f = hinhFieldList('toa-do', source, error, ['x', 'y', 'thao', 'duong', 'dung']);
  const p = { thao: f.thao || 'chon' };
  for (const k of ['x', 'y']) {
    const r = f[k] === undefined ? [-4, 4] : hinhList(f[k]).map(Number);
    if (r.length !== 2 || !r.every(Number.isInteger) || r[0] > 0 || r[1] <= 0 || r[1] - r[0] > TOADO_MAX) {
      error(`Hình toa-do: ${k}= cần hai số nguyên nhỏ, lớn (vd ${k}=-4,4), chứa 0, cách nhau không quá ${TOADO_MAX}`);
      p[k] = [-4, 4];
    } else p[k] = r;
  }
  if (p.thao !== 'chon') error('Hình toa-do chỉ có thao=chon (chạm điểm trên lưới)');
  p.pt = f.duong || [];
  if (p.pt.length > 2) error('Hình toa-do vẽ tối đa 2 đường (duong= viết tối đa 2 lần)');
  p.duong = p.pt.slice(0, 2).map(s => { const d = ptBacNhat(s); if (!d) error('Hình toa-do: không đọc được phương trình ' + s + ' (viết kiểu 2x-y=3)'); return d; }).filter(Boolean);
  p.the = [];
  for (let y = p.y[0]; y <= p.y[1]; y++) for (let x = p.x[0]; x <= p.x[1]; x++) p.the.push(x + ',' + y);
  const pts = [], want = String(f.dung || '').trim(), [d1, d2] = p.duong;
  const need = (ok, msg) => { if (!ok) error('Hình toa-do: ' + msg); return ok; };
  if (!want) error('Hình toa-do cần dung= điểm cần chạm (vd dung=2,-1 hoặc dung=giao)');
  else if (want === 'giao') {
    if (need(p.duong.length === 2, 'dung=giao cần hai đường duong=')) {
      const det = d1[0] * d2[1] - d1[1] * d2[0];
      if (need(Math.abs(det) > 1e-12, 'hai đường song song hoặc trùng nhau, không có một giao điểm')) pts.push([(d1[2] * d2[1] - d1[1] * d2[2]) / det, (d1[0] * d2[2] - d1[2] * d2[0]) / det]);
    }
  } else if (['ox', 'oy', 'truc'].includes(want)) {
    if (need(p.duong.length >= 1, 'dung=' + want + ' cần duong=')) {
      if (want !== 'oy' && need(Math.abs(d1[0]) > 1e-12, 'đường ' + p.pt[0] + ' không cắt trục Ox tại một điểm')) pts.push([d1[2] / d1[0], 0]);
      if (want !== 'ox' && need(Math.abs(d1[1]) > 1e-12, 'đường ' + p.pt[0] + ' không cắt trục Oy tại một điểm')) pts.push([0, d1[2] / d1[1]]);
    }
  } else {
    for (const s of want.split('|').map(t => t.trim())) {
      const xy = hinhList(s).map(Number);
      if (need(xy.length === 2 && xy.every(Number.isFinite), 'điểm ' + s + ' cần viết kiểu 2,-1')) pts.push(xy);
    }
  }
  p.dung = [];
  for (const [x, y] of pts) {
    const show = '(' + +x.toFixed(3) + '; ' + +y.toFixed(3) + ')';
    if (!need(TD_NEAR(x) && TD_NEAR(y), 'điểm ' + show + ' không phải điểm lưới (tọa độ nguyên)')) continue;
    const X = Math.round(x), Y = Math.round(y);
    if (!need(X >= p.x[0] && X <= p.x[1] && Y >= p.y[0] && Y <= p.y[1], 'điểm ' + show + ' nằm ngoài lưới; nới x=, y=')) continue;
    if (!p.dung.includes(X + ',' + Y)) p.dung.push(X + ',' + Y);
  }
  if (p.dung.length > 4) error('Hình toa-do: tối đa 4 điểm cần chạm');
  return p;
}
// ---- Hình mẫu nhóm E (01/12/2026): phân loại thẻ, diện tích hình vuông/chữ nhật chia ô. Cùng luồng chọn → Kiểm tra (client/chonkiem.js).
// Phân loại thẻ (client/phanloai.js): mỗi ô một tham số o=nhãn: các thẻ thuộc ô đó
//   \hinhmau{phan-loai}{o=$(A+B)^2$: x^2+6x+9, 4+4y+y^2; o=$A^2-B^2$: x^2-9; o=$(A-B)^2$: 1-2a+a^2}
//   nhãn có $…$ là công thức (ngoài $ là chữ, vd o=Số vô tỉ: √2, π); thẻ luôn là công thức; thẻ có dấu phẩy thập phân thì ngăn bằng |
// Bản gọn của client/ctsvg.js ctTex, chỉ để đếm kí tự hiện ra
const plTexLite = s => String(s ?? '').replace(/\\(left|right)/g, '').replace(/\\(cdot|times|pi|le|ge|ne|sqrt|in|notin|cap|cup|pm)\b/g, '·').replace(/\\d?frac\{([^{}]*)\}\{([^{}]*)\}/g, '$1/$2').replace(/\\[,;!]/g, '');
const plDai = s => [...plTexLite(s).replace(/[\^{}$]/g, '')].length;
function phanLoaiFields(source, error) {
  const p = { o: [], the: [], vao: [] }, boxes = [];
  for (const field of source.split(';').map(s => s.trim()).filter(Boolean)) {
    const [, key, value] = /^([a-z-]+)\s*=\s*([\s\S]*)$/.exec(field) || [];
    if (!key) { error('Tham số hình phan-loai không hợp lệ: ' + field); continue; }
    if (key !== 'o') { error('Hình phan-loai không có tham số ' + key + ' (mỗi ô viết o=nhãn: thẻ, thẻ)'); continue; }
    // dấu : đầu tiên nằm ngoài $…$ ngăn nhãn với các thẻ
    let cut = -1, math = false;
    for (let i = 0; i < value.length; i++) { if (value[i] === '$') math = !math; else if (value[i] === ':' && !math) { cut = i; break; } }
    const label = (cut < 0 ? value : value.slice(0, cut)).trim();
    const cards = cut < 0 ? [] : tachDanhSach(value.slice(cut + 1)).map(c => c.replace(/^\$(.*)\$$/, '$1').trim());
    if (cut < 0) error('Hình phan-loai: ô ' + label + ' cần dấu : rồi các thẻ (ô không có thẻ nào thì viết o=' + label + ':)');
    if (!label) error('Hình phan-loai: có ô chưa có nhãn (viết o=nhãn: thẻ, thẻ)');
    if ((label.match(/\$/g) || []).length % 2) error('Hình phan-loai: nhãn ' + label + ' thiếu dấu $ đóng');
    if (plDai(label) > 16) error('Hình phan-loai: nhãn ' + label + ' dài quá (tối đa 16 kí tự)');
    boxes.push({ label, cards });
  }
  if (boxes.length < 2 || boxes.length > 7) error('Hình phan-loai cần 2–7 ô (mỗi ô một o=)');
  p.o = boxes.map(b => b.label);
  // hàng chờ: lấy lần lượt từng ô một thẻ, để thẻ cùng ô không đứng liền nhau
  for (let r = 0; boxes.some(b => b.cards.length > r); r++) boxes.forEach((b, k) => { if (b.cards[r] !== undefined) { p.the.push(b.cards[r]); p.vao.push(k); } });
  if (!p.the.length || p.the.length > 8) error('Hình phan-loai cần 1–8 thẻ tất cả');
  for (const c of p.the) {
    if (plDai(c) > 12) error('Hình phan-loai: thẻ ' + c + ' dài quá (tối đa 12 kí tự)');
    if (/\^\s*(\{\s*\}|$)/.test(c)) error('Hình phan-loai: thẻ ' + c + ' thiếu số mũ sau ^');
  }
  if (new Set(p.the).size < p.the.length) error('Hình phan-loai: có hai thẻ giống nhau');
  return p;
}

// Đơn thức dương đơn giản cho hình dien-tich: "3", "x", "2x", "xy", "x^2" → {c: hệ số, v: {chữ: số mũ}}; viết sai thì null
export function donThuc(s) {
  const t = String(s ?? '').replace(/\s+/g, '');
  const m = /^(\d+)?((?:[a-zA-Z](?:\^\d+)?)*)$/.exec(t);
  if (!t || !m || (m[1] && +m[1] === 0)) return null;
  const v = {};
  for (const [, ch, e] of m[2].matchAll(/([a-zA-Z])(?:\^(\d+))?/g)) v[ch] = (v[ch] || 0) + (e ? +e : 1);
  return { c: m[1] ? +m[1] : 1, v };
}
const dtNhan = (a, b) => { const v = { ...a.v }; for (const k in b.v) v[k] = (v[k] || 0) + b.v[k]; return { c: a.c * b.c, v }; };
export function dtViet(d) {
  const keys = Object.keys(d.v).filter(k => d.v[k]).sort();
  return (d.c !== 1 || !keys.length ? String(d.c) : '') + keys.map(k => k + (d.v[k] > 1 ? '^' + d.v[k] : '')).join('');
}
const dtSo = d => !Object.keys(d.v).length;
// Bề rộng tương đối của các đoạn trên một cạnh: toàn số thì theo giá trị; có chữ thì chữ 3 phần, số 2 phần
const dtCanh = ds => ds.every(dtSo) ? ds.map(d => d.c) : ds.map(d => dtSo(d) ? 2 : 3);
const DT_KIEU = { 'binh-phuong': ['chon', 'xem'], 'hieu-binh-phuong': ['xem'], 'chu-nhat': ['chon', 'xem'] };
// Diện tích (client/dientich.js):
//   \hinhmau{dien-tich}{kieu=binh-phuong; a=x; b=3; thao=chon; dung=ab}     hình vuông cạnh a+b, 4 ô; chạm các ô của một hạng tử (ab: hai ô)
//   \hinhmau{dien-tich}{kieu=hieu-binh-phuong; a=x; b=2}                    xem từng bước: cắt b², ghép thành (a+b)(a−b)
//   \hinhmau{dien-tich}{kieu=chu-nhat; doc=x; ngang=y,2; thao=chon; dung=2x} chữ nhật chia ô: a(b+c), (a+b)(c+d)
function dienTichFields(source, error) {
  const f = hinhFieldList('dien-tich', source, error, ['kieu', 'a', 'b', 'doc', 'ngang', 'thao', 'dung']);
  const p = { kieu: f.kieu, thao: f.thao || (f.kieu === 'hieu-binh-phuong' ? 'xem' : 'chon'), the: [], dung: [] };
  if (!DT_KIEU[p.kieu]) { error('Hình dien-tich cần kieu=binh-phuong, hieu-binh-phuong hoặc chu-nhat'); p.kieu = 'binh-phuong'; }
  if (!DT_KIEU[p.kieu].includes(p.thao)) { error('Hình dien-tich kieu=' + p.kieu + ' chỉ có thao=' + DT_KIEU[p.kieu].join(' hoặc ')); p.thao = DT_KIEU[p.kieu][0]; }
  const mono = (s, name) => {
    const d = donThuc(s);
    if (!d) error('Hình dien-tich: ' + name + '= cần một số hoặc đơn thức đơn giản (3, x, 2x, xy), không đọc được ' + (s || '(trống)'));
    return d || donThuc(name === 'b' ? '1' : 'x');
  };
  let doc, ngang;
  if (p.kieu === 'chu-nhat') {
    if (f.a || f.b) error('Hình dien-tich kieu=chu-nhat dùng doc=, ngang= (không dùng a=, b=)');
    const dl = hinhList(f.doc), nl = hinhList(f.ngang);
    if (dl.length < 1 || dl.length > 2) error('Hình dien-tich kieu=chu-nhat cần doc= 1–2 đoạn (cạnh đứng), vd doc=x hoặc doc=x,2');
    if (nl.length < 1 || nl.length > 3) error('Hình dien-tich kieu=chu-nhat cần ngang= 1–3 đoạn (cạnh ngang), vd ngang=y,2');
    doc = (dl.length ? dl : ['x']).slice(0, 2).map(s => mono(s, 'doc'));
    ngang = (nl.length ? nl : ['x']).slice(0, 3).map(s => mono(s, 'ngang'));
    if (doc.length * ngang.length < 2) error('Hình dien-tich kieu=chu-nhat cần ít nhất 2 ô (doc= hoặc ngang= có 2 đoạn)');
  } else {
    if (f.doc || f.ngang) error('Hình dien-tich kieu=' + p.kieu + ' dùng a=, b= (không dùng doc=, ngang=)');
    const a = mono(f.a, 'a'), b = mono(f.b, 'b');
    doc = [a, b]; ngang = [a, b];
    if (p.kieu === 'hieu-binh-phuong' && dtSo(a) && dtSo(b) && a.c <= b.c) error('Hình dien-tich kieu=hieu-binh-phuong cần a lớn hơn b');
    if (dtViet(a) === dtViet(b)) error('Hình dien-tich: a= và b= phải khác nhau');
  }
  p.doc = doc.map(dtViet); p.ngang = ngang.map(dtViet);
  p.wd = dtCanh(doc); p.wn = dtCanh(ngang);
  const sum = xs => xs.join('+');
  if (p.kieu === 'hieu-binh-phuong') {
    const [a, b] = doc, A = p.doc[0], B = p.doc[1];
    p.a2 = dtViet(dtNhan(a, a)); p.b2 = dtViet(dtNhan(b, b));
    p.tong = A + '+' + B; p.hieu = A + '-' + B;
    p.trai = p.a2 + '-' + p.b2; p.phai = '(' + p.tong + ')(' + p.hieu + ')';
    if (f.dung) error('Hình dien-tich kieu=hieu-binh-phuong là hình xem từng bước, không có dung=');
    return p;
  }
  // các ô theo hàng: ô (hàng r, cột c) = doc[r]·ngang[c]
  const cells = [];
  doc.forEach(d => ngang.forEach(n => cells.push(dtNhan(d, n))));
  p.the = cells.map(dtViet);
  if (p.kieu === 'binh-phuong') {
    const [a, b] = doc, ab = dtNhan(a, b);
    p.trai = '(' + sum(p.doc) + ')^2';
    p.phai = [dtNhan(a, a), { ...ab, c: ab.c * 2 }, dtNhan(b, b)].map(dtViet).join('+');
  } else {
    const side = xs => xs.length > 1 ? '(' + sum(xs) + ')' : xs[0];
    p.trai = side(p.doc) + (p.ngang.length > 1 ? side(p.ngang) : '·' + p.ngang[0]);
    p.phai = sum(p.the);
  }
  if (p.thao === 'xem') { if (f.dung) error('Hình dien-tich thao=xem không có dung= (chỉ xem từng bước)'); return p; }
  const alias = p.kieu === 'binh-phuong' ? { 'a^2': [0], ab: [1, 2], ba: [1, 2], 'b^2': [3] } : {};
  const want = hinhList(f.dung);
  if (!want.length) error('Hình dien-tich thao=chon cần dung= hạng tử cần chạm (vd dung=ab hoặc dung=' + p.the[1] + ')');
  for (const w0 of want) {
    const w = w0.replace(/\s+/g, ''), d = donThuc(w), key = d ? dtViet(d) : w;
    let at = p.the.reduce((xs, t, i) => t === key ? [...xs, i] : xs, []);
    if (!at.length && alias[w]) at = alias[w];
    if (!at.length) error('Hình dien-tich: không có ô ' + w0 + ' (các ô: ' + [...new Set(p.the)].join(', ') + (alias.ab ? '; hoặc viết a^2, ab, b^2' : '') + ')');
    for (const i of at) if (!p.dung.includes(i)) p.dung.push(i);
  }
  p.dung.sort((x, y) => x - y);
  if (p.dung.length && p.dung.length === p.the.length) error('Hình dien-tich: dung= gồm mọi ô, như thế không còn gì để chọn');
  return p;
}
const HINH_B = new Map([['truc-so', trucSoFields], ['hang-lop', hangLopFields], ['toa-do', toaDoFields]]);
HINH_B.set('hinh-hoc', hinhHocFields); // hình học phẳng (lib/hinhhoc.js, client/hinhhoc.js)
HINH_B.set('bieu-do', bieuDoFields); // biểu đồ thống kê (lib/bieudo.js, client/bieudo.js)

// ---- Hình mẫu nhóm D (30/11/2026): tập nghiệm trên trục số (client/tapnghiem.js), phân tích ra thừa số theo cột dọc (client/cotdoc.js).
// Cùng luồng chọn rồi bấm Kiểm tra (chat.js KEO_THA, kiểu "can"). Lời nhắc \nhac dùng khóa trong p.the.
// "x<2", "x>=-1", "3/2 >= x", "-1<x\le 3" → { bien, mut: [[tử, mẫu]…] (trái → phải), ngoac: ['tron'|'vuong'…], huong: 'trai'|'phai'|'giua' }; sai thì null
export function batPhuongTrinh(s) {
  const t = String(s || '').replace(/\s+/g, '').replace(/−/g, '-').replace(/\\leq?(?![a-zA-Z])|≤|<=|=</g, '≤').replace(/\\geq?(?![a-zA-Z])|≥|>=|=>/g, '≥');
  const parts = t.split(/([<>≤≥])/), isVar = v => /^[a-zA-Z]$/.test(v), lt = op => op === '<' || op === '≤';
  const flip = { '<': '>', '>': '<', '≤': '≥', '≥': '≤' }, kind = op => op === '<' || op === '>' ? 'tron' : 'vuong';
  if (parts.length === 3) {
    let [a, op, b] = parts;
    if (isVar(b) && !isVar(a)) [a, op, b] = [b, flip[op], a];
    const c = soHuuTi(b);
    if (!isVar(a) || !c) return null;
    return { bien: a, mut: [c], ngoac: [kind(op)], huong: lt(op) ? 'trai' : 'phai' };
  }
  if (parts.length === 5) {
    let [a, o1, x, o2, b] = parts;
    if (!isVar(x) || lt(o1) !== lt(o2)) return null;
    if (!lt(o1)) [a, o1, o2, b] = [b, flip[o2], flip[o1], a];
    const A = soHuuTi(a), B = soHuuTi(b);
    if (!A || !B || A[0] * B[1] >= B[0] * A[1]) return null;
    return { bien: x, mut: [A, B], ngoac: [kind(o1), kind(o2)], huong: 'giua' };
  }
  return null;
}
// \hinhmau{tap-nghiem}{tu=-3; den=5; dung=x<2}: trục số, học sinh chọn đầu mút, hướng tô, kiểu đầu mút rồi Kiểm tra
//   chia= như truc-so (đầu mút 3/2 cần chia=2); hoi= những gì học sinh chọn (mặc định mut,huong,ngoac; phần không hỏi app vẽ sẵn)
//   ve=to (tô phần là tập nghiệm, mặc định) | gach (gạch bỏ phần không thuộc tập nghiệm); dau=ngoac (mặc định ( [ ) | cham (○ ●)
export const TAPNGHIEM_HOI = ['mut', 'huong', 'ngoac'];
function tapNghiemFields(source, error) {
  const f = hinhFieldList('tap-nghiem', source, error, ['tu', 'den', 'chia', 'dung', 'hoi', 've', 'dau']);
  const bpt = batPhuongTrinh(f.dung);
  const p = { dung: f.dung || '', ve: f.ve || 'to', dau: f.dau || 'ngoac', chia: f.chia === undefined ? 1 : Number(f.chia) };
  if (!bpt) {
    error('Hình tap-nghiem cần dung= một bất đẳng thức như x<2, x>=-1, x\\le 3/2 hoặc -1<x<=3 (hai đầu: số nhỏ bên trái)');
    Object.assign(p, { bien: 'x', mut: [[0, 1]], ngoac: ['tron'], huong: 'phai' });
  } else Object.assign(p, bpt);
  if (!['to', 'gach'].includes(p.ve)) { error('Hình tap-nghiem: ve= chỉ nhận to (tô tập nghiệm) hoặc gach (gạch bỏ phần không thuộc tập nghiệm)'); p.ve = 'to'; }
  if (!['ngoac', 'cham'].includes(p.dau)) { error('Hình tap-nghiem: dau= chỉ nhận ngoac (ngoặc tròn/vuông) hoặc cham (chấm rỗng/đặc)'); p.dau = 'ngoac'; }
  if (!TRUCSO_CHIA.includes(p.chia)) { error('Hình tap-nghiem cần chia=1, 2, 3, 4, 5 hoặc 10'); p.chia = 1; }
  const val = ([n, d]) => n / d;
  const lo = Math.floor(val(p.mut[0])), hi = Math.ceil(val(p.mut.at(-1)));
  p.tu = f.tu === undefined ? lo - 3 : Number(f.tu);
  p.den = f.den === undefined ? hi + 3 : Number(f.den);
  if (!Number.isInteger(p.tu) || !Number.isInteger(p.den) || p.den <= p.tu || p.den - p.tu > 12) {
    error('Hình tap-nghiem cần tu=, den= là số nguyên, den lớn hơn tu, cách nhau không quá 12');
    p.tu = lo - 1; p.den = Math.max(hi + 1, p.tu + 2);
  }
  p.n = (p.den - p.tu) * p.chia;
  if (p.n > 20) error(`Hình tap-nghiem có ${p.n} vạch chia, tối đa 20: thu hẹp tu–den hoặc giảm chia`);
  p.thapPhan = /\d[.,]\d/.test(p.dung);
  p.ten = Array.from({ length: p.n + 1 }, (_, k) => { const t = p.tu * p.chia + k, g = hinhGcd(t, p.chia); return soTen([t / g, p.chia / g], p.thapPhan); });
  p.vach = p.mut.map(([n, d]) => {
    const s = soTen([n, d], p.thapPhan);
    if (n <= p.tu * d || n >= p.den * d) { error('Hình tap-nghiem: đầu mút ' + s + ' phải nằm trong trục (giữa tu=' + p.tu + ' và den=' + p.den + ')'); return 0; }
    const k = (n - p.tu * d) * p.chia;
    if (k % d) { error('Hình tap-nghiem: đầu mút ' + s + ' không rơi đúng vạch; thêm chia=' + d); return 0; }
    return k / d;
  });
  p.hoi = f.hoi === undefined ? TAPNGHIEM_HOI.slice() : hinhList(f.hoi);
  if (!p.hoi.length || p.hoi.some(h => !TAPNGHIEM_HOI.includes(h))) { error('Hình tap-nghiem: hoi= gồm một vài trong mut, huong, ngoac'); p.hoi = TAPNGHIEM_HOI.slice(); }
  if (p.huong === 'giua') p.hoi = p.hoi.filter(h => h !== 'huong'); // hai đầu mút: phần tô là đoạn ở giữa, không hỏi hướng
  if (!p.hoi.length) error('Hình tap-nghiem: hai đầu mút thì hoi= cần mut hoặc ngoac');
  p.the = p.hoi.slice(); // khóa của \nhac: mut (chọn nhầm đầu mút), huong (tô nhầm phía), ngoac (nhầm ngoặc tròn/vuông)
  // nhãn số nguyên dưới trục không được sát nhau
  const step = TRUCSO_DAI / Math.max(p.n, 1);
  for (let k = p.chia; k <= p.n; k += p.chia) {
    if (p.chia * step < (soRong(p.ten[k], 15) + soRong(p.ten[k - p.chia], 15)) / 2 + 4) { error('Hình tap-nghiem: nhãn số sát nhau quá; thu hẹp tu–den'); break; }
  }
  return p;
}

// Phân tích ra thừa số nguyên tố, tăng dần: 84 → [2, 2, 3, 7]
export function thuaSoNguyenTo(n) {
  const out = [];
  for (let d = 2; d * d <= n; d++) while (n % d === 0) { out.push(d); n /= d; }
  if (n > 1) out.push(n);
  return out;
}
const laNguyenTo = n => n >= 2 && thuaSoNguyenTo(n).length === 1;
// \hinhmau{cot-doc}{so=84}: sơ đồ cột dọc; mỗi dòng học sinh chọn số nguyên tố để chia, bấm Kiểm tra, app ghi thương
//   chon= các số để chọn (2–6 số, phải có mọi thừa số nguyên tố); chia=tuy (mặc định: số nguyên tố nào chia hết cũng được) | nho (phải chia số nhỏ nhất)
export const COTDOC_NHAC = ['khong-chia', 'hop-so', 'nho'];
function cotDocFields(source, error) {
  const f = hinhFieldList('cot-doc', source, error, ['so', 'chon', 'chia', 'viet']);
  const p = { so: Number(f.so), chia: f.chia || 'tuy', viet: f.viet || 'tich' };
  // viet=tich (mặc định): kết quả 60 = 2·2·3·5; viet=luythua: 60 = 2²·3·5 (chỉ dùng khi đã học viết gọn bằng lũy thừa)
  if (!['tich', 'luythua'].includes(p.viet)) { error('Hình cot-doc: viet= chỉ nhận tich hoặc luythua'); p.viet = 'tich'; }
  if (!/^\d+$/.test(f.so || '') || p.so < 4 || p.so > 100000) { error('Hình cot-doc cần so= số tự nhiên từ 4 đến 100000'); p.so = 12; }
  if (!['tuy', 'nho'].includes(p.chia)) { error('Hình cot-doc: chia= chỉ nhận tuy hoặc nho (phải chia cho số nguyên tố nhỏ nhất trước)'); p.chia = 'tuy'; }
  p.thua = thuaSoNguyenTo(p.so);
  if (p.thua.length === 1) error('Hình cot-doc: ' + p.so + ' là số nguyên tố, không có gì để phân tích');
  if (p.thua.length > 8) error('Hình cot-doc: ' + p.so + ' có ' + p.thua.length + ' thừa số nguyên tố, tối đa 8 dòng');
  const ps = [...new Set(p.thua)];
  if (f.chon === undefined) p.chon = [...new Set([2, 3, 5, 7, ...ps])].sort((a, b) => a - b);
  else {
    p.chon = hinhList(f.chon).map(Number);
    if (p.chon.some(v => !Number.isInteger(v) || v < 2) || new Set(p.chon).size < p.chon.length) error('Hình cot-doc: chon= là các số tự nhiên lớn hơn 1, không lặp');
    const thieu = ps.filter(v => !p.chon.includes(v));
    if (thieu.length) error('Hình cot-doc: chon= thiếu thừa số nguyên tố ' + thieu.join(', '));
  }
  if (p.chon.length < 2 || p.chon.length > 6) { error('Hình cot-doc: cần 2–6 số để chọn (chon=); ' + p.so + ' có thừa số ' + ps.join(', ')); p.chon = p.chon.slice(0, 6); }
  p.the = COTDOC_NHAC.filter(k => k !== 'nho' || p.chia === 'nho'); // khóa \nhac: khong-chia, hop-so, nho
  if (!p.chon.some(v => !laNguyenTo(v))) p.the = p.the.filter(k => k !== 'hop-so');
  return p;
}
HINH_B.set('tap-nghiem', tapNghiemFields).set('cot-doc', cotDocFields);
// Thẻ gộp (client/thegop.js, 02/12/2026): các thẻ đơn thức của một tổng, kéo chồng để gộp thẻ cùng phần biến.
//   \hinhmau{the-gop}{the=3x^2y, 5x^2y, 2xy^2, -xy^2, 4xy^2}   — thẻ: hệ số nguyên (có thể âm, bỏ 1) + phần biến, hoặc một số
//   \nhac{khac}{…}: lời nhắc khi em gộp hai thẻ khác phần biến.
export function tgDonThuc(s) {
  const t = String(s ?? '').replace(/\s+/g, '').replace(/−/g, '-');
  const m = /^([+-]?)(\d*)((?:[a-z](?:\^\{?\d+\}?)?)*)$/.exec(t);
  if (!t || !m || (!m[2] && !m[3])) return null;
  const c = (m[1] === '-' ? -1 : 1) * (m[2] ? +m[2] : 1);
  if (c === 0) return null;
  const mu = {};
  for (const [, x, e] of m[3].matchAll(/([a-z])(?:\^\{?(\d+)\}?)?/g)) mu[x] = (mu[x] || 0) + (e ? +e : 1);
  const v = Object.keys(mu).sort().map(x => x + (mu[x] === 1 ? '' : '^' + mu[x])).join('');
  return { c, v };
}
function theGopFields(source, error) {
  const p = { the: [], c: [], v: [], k: [], loai: [], nhacKhoa: ['khac'] };
  for (const field of source.split(';').map(s => s.trim()).filter(Boolean)) {
    const [, key, value] = /^([a-z-]+)\s*=\s*([\s\S]*)$/.exec(field) || [];
    if (key !== 'the') { error('Hình the-gop chỉ có tham số the= (các thẻ đơn thức, ngăn bằng dấu phẩy)'); continue; }
    p.the = tachDanhSach(value).map(c => c.replace(/^\$(.*)\$$/, '$1').trim()).filter(Boolean);
  }
  if (p.the.length < 2 || p.the.length > 8) error('Hình the-gop cần 2–8 thẻ');
  for (const t of p.the) {
    const d = tgDonThuc(t);
    if (!d) { error('Hình the-gop: thẻ ' + t + ' không phải đơn thức thu gọn có hệ số nguyên khác 0 (vd 3x^2y, -xy^2, 7)'); p.c.push(1); p.v.push(''); p.k.push(0); continue; }
    if (plDai(t) > 10) error('Hình the-gop: thẻ ' + t + ' dài quá (tối đa 10 kí tự)');
    let k = p.loai.indexOf(d.v);
    if (k < 0) { k = p.loai.length; p.loai.push(d.v); }
    p.c.push(d.c); p.v.push(d.v); p.k.push(k);
  }
  if (p.loai.length > 6) error('Hình the-gop: tối đa 6 loại phần biến');
  if (p.the.length && p.loai.length === p.the.length) error('Hình the-gop: cần ít nhất hai thẻ cùng phần biến để gộp');
  return p;
}
HINH_B.set('phan-loai', phanLoaiFields).set('dien-tich', dienTichFields); // nhóm E: \lamhinh + chọn → Kiểm tra như nhóm B
HINH_B.set('the-gop', theGopFields); // trò Thẻ gộp trong trạm (client/thegop.js)
// Ba trò trong trạm (02/12/2026, k8-b1): lật thẻ tìm cặp, ai nói sai, két sắt tiếp sức.
const troFields = (ten, keys, source, error) => {
  const out = [];
  for (const field of source.split(';').map(s => s.trim()).filter(Boolean)) {
    const [, key, value] = /^([a-z-]+)\s*=\s*([\s\S]*)$/.exec(field) || [];
    if (!keys.includes(key)) { error('Hình ' + ten + ' không có tham số ' + (key || field) + ' (dùng ' + keys.map(k => k + '=').join(', ') + ')'); continue; }
    out.push([key, value.trim()]);
  }
  return out;
};
const boDo = s => String(s).replace(/^\$(.*)\$$/, '$1').trim();
//   \hinhmau{lat-the}{cap=2x\cdot 3xy|6x^2y; cap=-2x\cdot 3xy|-6x^2y; cap=x\cdot 4x|4x^2}   2–4 cặp; \nhac{thẻ}{…} khi lật lệch
function latTheFields(source, error) {
  const caps = troFields('lat-the', ['cap'], source, error).map(([, v]) => v.split('|').map(boDo));
  if (caps.length < 2 || caps.length > 4) error('Hình lat-the cần 2–4 cặp (mỗi cặp cap=thẻ|thẻ)');
  caps.forEach(c => { if (c.length !== 2 || !c[0] || !c[1]) error('Hình lat-the: mỗi cặp viết cap=thẻ|thẻ'); });
  const ok = caps.filter(c => c.length === 2), n = ok.length;
  // xếp chỗ cố định, hai thẻ cùng cặp không đứng cạnh nhau: mặt trước theo thứ tự, mặt sau lệch đi hai (2 cặp thì xen kẽ)
  const the = [], cap = [];
  if (n === 2) for (const [i, k] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { the.push(ok[i][k]); cap.push(i); }
  else for (let i = 0; i < n; i++) { the.push(ok[i][0]); cap.push(i); const j = (i + 2) % n; the.push(ok[j][1]); cap.push(j); }
  for (const t of the) if (plDai(t) > 12) error('Hình lat-the: thẻ ' + t + ' dài quá (tối đa 12 kí tự)');
  if (new Set(the).size < the.length) error('Hình lat-the: có hai thẻ giống nhau');
  return { the, cap };
}
//   \hinhmau{noi-y}{cap=x\in\mathbb{N}, x<3|3; cap=…}   2–5 cặp, cột trái giữ thứ tự, cột phải xoay vòng một chỗ (không hàng nào thẳng cặp);
//   \nhac{thẻ trái}{…} khi nối lệch (03/12/2026, thầy: dạng tính rồi ghép thì nối ý hay hơn lật thẻ)
function noiYFields(source, error) {
  const caps = troFields('noi-y', ['cap'], source, error).map(([, v]) => v.split('|').map(boDo));
  if (caps.length < 2 || caps.length > 5) error('Hình noi-y cần 2–5 cặp (mỗi cặp cap=thẻ trái|thẻ phải)');
  caps.forEach(c => { if (c.length !== 2 || !c[0] || !c[1]) error('Hình noi-y: mỗi cặp viết cap=thẻ trái|thẻ phải'); });
  const ok = caps.filter(c => c.length === 2), n = ok.length;
  const trai = ok.map(c => c[0]), phai = ok.map((_, j) => ok[(j + 1) % n][1]), dung = trai.map((_, i) => (i - 1 + n) % n);
  for (const t of [...trai, ...phai]) if (plDai(t) > 14) error('Hình noi-y: thẻ ' + t + ' dài quá (tối đa 14 kí tự)');
  if (new Set(trai).size < n || new Set(phai).size < n) error('Hình noi-y: có hai thẻ cùng cột giống nhau');
  return { trai, phai, dung, the: trai };
}
//   \hinhmau{noi-sai}{de=2x\cdot x^2y; ban=An: Thu gọn được $2x^3y$; ban=!Chi: Bậc là $3$}   2–4 bạn, dấu ! = nói sai; \nhac{tên}{…}
function noiSaiFields(source, error) {
  const p = { de: '', ten: [], loi: [], sai: [] };
  for (const [key, v] of troFields('noi-sai', ['de', 'ban'], source, error)) {
    if (key === 'de') { p.de = boDo(v); continue; }
    const cut = v.indexOf(':');
    if (cut < 0) { error('Hình noi-sai: mỗi bạn viết ban=Tên: câu nói (thêm ! trước tên nếu bạn ấy nói sai)'); continue; }
    let ten = v.slice(0, cut).trim();
    const sai = ten.startsWith('!');
    if (sai) ten = ten.slice(1).trim();
    const loi = v.slice(cut + 1).trim();
    if (!ten || !loi) { error('Hình noi-sai: bạn thiếu tên hoặc câu nói'); continue; }
    if (plDai(loi) > 24) error('Hình noi-sai: câu của ' + ten + ' dài quá (tối đa 24 kí tự)');
    if (/\$\s*[.:]/.test(loi)) error('Hình noi-sai: câu của ' + ten + ' có dấu chấm hoặc hai chấm ngay sau công thức (dễ nhầm dấu nhân, phép chia)');
    p.ten.push(ten); p.loi.push(loi); p.sai.push(sai);
  }
  if (!p.de) error('Hình noi-sai cần de= (biểu thức các bạn cùng nói tới)');
  if (p.ten.length < 2 || p.ten.length > 4) error('Hình noi-sai cần 2–4 bạn (ban=)');
  if (!p.sai.some(Boolean)) error('Hình noi-sai: cần ít nhất một bạn nói sai (thêm ! trước tên)');
  if (new Set(p.ten).size < p.ten.length) error('Hình noi-sai: hai bạn trùng tên');
  p.the = p.ten.slice();
  return p;
}
//   \hinhmau{ket-sat}{cau=Thu gọn $2x\cdot 3xy$ được $ax^2y$. $a$ = ?|6|5,8; …}   2–4 câu: câu|đáp số|các số nhiễu; \nhac{số câu}{…}
function ketSatFields(source, error) {
  const p = { cau: [], chon: [], dap: [] };
  troFields('ket-sat', ['cau'], source, error).forEach(([, v], c) => {
    const [cau, dap, nhieu] = v.split('|').map(x => (x ?? '').trim());
    if (!cau || !dap || !nhieu) { error('Hình ket-sat: câu ' + (c + 1) + ' viết cau=câu hỏi|đáp số|số nhiễu, số nhiễu'); return; }
    if (plDai(cau) > 34) error('Hình ket-sat: câu ' + (c + 1) + ' dài quá (tối đa 34 kí tự)');
    if (/\$\s*[.:]/.test(cau)) error('Hình ket-sat: câu ' + (c + 1) + ' có dấu chấm hoặc hai chấm ngay sau công thức (dễ nhầm dấu nhân, phép chia); viết "…, tìm $a$"');
    const ns = tachDanhSach(nhieu).map(boDo);
    if (ns.length < 1 || ns.length > 3) error('Hình ket-sat: câu ' + (c + 1) + ' cần 1–3 số nhiễu');
    if (ns.includes(boDo(dap))) error('Hình ket-sat: câu ' + (c + 1) + ' có số nhiễu trùng đáp số');
    // xếp ô chọn: tăng dần nếu đều là số, để chỗ đáp số không cố định
    const chon = [boDo(dap), ...ns], so = chon.every(x => /^[-−]?\d+([.,]\d+)?$/.test(x));
    if (so) chon.sort((a, b) => parseFloat(a.replace('−', '-').replace(',', '.')) - parseFloat(b.replace('−', '-').replace(',', '.')));
    p.cau.push(cau); p.dap.push(boDo(dap)); p.chon.push(chon);
  });
  if (p.cau.length < 2 || p.cau.length > 4) error('Hình ket-sat cần 2–4 câu (cau=)');
  p.the = p.cau.map((_, c) => String(c + 1));
  return p;
}
HINH_B.set('lat-the', latTheFields).set('noi-y', noiYFields).set('noi-sai', noiSaiFields).set('ket-sat', ketSatFields);
HINH_B.set('luoi', luoiFields).set('doi-xung', doiXungFields).set('chon-chu', chonChuFields); // nhóm G: lưới ô vuông, đối xứng, chọn cụm chữ (lib/luoi.js)
const CHAT_ENVS = new Set(['thu', 'tinh']);
const LESSON_ENVS = new Set(['modau', 'ketbai', 'tikzpicture', 'hinhbuoc', 'giaimau']);
const LESSON_RECAP = new Set(['dinhnghia', 'quytac', 'congthuc', 'dinhly', 'tinhchat']);
const LESSON_REGIONS = new Set(['giua', 'tren', 'duoi']);
const LESSON_COLORS = new Set(['cam', 'lam', 'luc', 'tim', 'do']);
const LESSON_ANGLE = /^\p{L}[\p{L}\p{N}_'′]*[1-4]$/u;

// Chỉ đọc lệnh ở ngoài đối số và môi trường hình. Nội dung LaTeX bên trong được giữ nguyên.
function lessonTokens(body, chat = false) {
  const tokens = [], re = /\\([a-zA-Z]+)\b|\\./g;
  for (const match of body.matchAll(re)) {
    const previous = tokens.at(-1);
    if (previous && match.index < previous.end) continue;
    const start = match.index, name = match[1];
    if (!name) continue;
    let end = start + match[0].length;
    if (name === 'begin') {
      const arg = group(body, end);
      if (arg && (LESSON_ENVS.has(arg[0]) || (chat && CHAT_ENVS.has(arg[0])))) {
        const tag = '\\end{' + arg[0] + '}', close = body.indexOf(tag, arg[1]);
        end = close < 0 ? body.length : close + tag.length;
        tokens.push({ name: arg[0], start, end, args: [], env: true, closed: close >= 0,
          contentStart: arg[1], content: body.slice(arg[1], close < 0 ? end : close), raw: body.slice(start, end) });
        continue;
      }
    }
    let label = '';
    if (chat && (name === 'thaotac' || name === 'sai')) { // \sai[k6-b6:3]{…}{…}: phương án sai kèm nút Ôn lại kĩ năng nền
      const optional = lessonLabel(body.slice(end));
      label = optional.label;
      end += optional.end;
    }
    const args = [];
    let arg;
    while ((arg = group(body, end))) {
      args.push(arg[0].trim());
      end = arg[1];
    }
    tokens.push({ name, start, end, args, label, raw: body.slice(start, end) });
  }
  return tokens.filter(t => t.env || Object.hasOwn(LESSON_ARGS, t.name) || t.name === 'emdahoc' || (chat && (Object.hasOwn(CHAT_ARGS, t.name) || t.name === 'theobuoc')));
}

function lessonArgs(token, error) {
  const { name, args } = token;
  if (token.env) {
    if (!token.closed) error('Khối ' + name + ' chưa đóng \\end{' + name + '}');
    return token.closed;
  }
  if (name === 'theobuoc') {
    if (!args.length) error('\\theobuoc cần ít nhất một trạng thái {…}');
    return args.length > 0;
  }
  const count = LESSON_ARGS[name] ?? CHAT_ARGS[name];
  const filled = args.every((arg, index) => Boolean(arg) || (name === 'hinhmau' && index === 1));
  const valid = filled && (name === 'emdahoc'
    ? args.length >= 2 && args.length <= 5
    : args.length === count);
  if (!valid) error('\\' + name + ' cần ' + (name === 'emdahoc' ? '2–5' : count) + ' cặp {…} có nội dung');
  return valid;
}

function lessonLabel(source) {
  const match = /^\s*\[([^\]\n]*)\]/.exec(source);
  return { label: match?.[1].trim() || '', end: match?.[0].length || 0 };
}

function chatMath(text, warn) {
  // Không dùng regex lookbehind: Safari iOS < 16.4 báo lỗi cú pháp làm cả app không chạy.
  // Cặp "\\x" được nuốt trước nên "\\$" không bao giờ mở một công thức.
  if ([...text.matchAll(/\\[\s\S]|\$(?!\$)((?:\\.|[^$\\])+)\$/g)]
    .some(match => match[1] !== undefined && /[=<>]|\\Rightarrow\b/.test(match[1]))) {
    warn('Viết công thức có dấu so sánh hoặc suy ra trên dòng riêng \\[…\\]');
  }
}

function chatOptions(token, error, warn, locate) {
  const { label, end } = token.name === 'thu' ? lessonLabel(token.content) : { label: '', end: 0 };
  const question = group(token.content, end);
  const q = question?.[0].trim() || '';
  if (!q) error('Khối ' + token.name + ' cần câu hỏi {…}');
  const optionsSource = token.content.slice(question?.[1] ?? end);
  const opts = [];
  let cursor = 0;
  for (const cmd of lessonTokens(optionsSource, true)) {
    locate(token.contentStart + (question?.[1] ?? end) + cmd.start);
    if (optionsSource.slice(cursor, cmd.start).trim() || !['dung', 'sai'].includes(cmd.name)) {
      error('Chỉ đặt \\dung và \\sai sau câu hỏi trong khối ' + token.name);
    }
    cursor = cmd.end;
    if (!['dung', 'sai'].includes(cmd.name) || !lessonArgs(cmd, error)) continue;
    const [text, why] = cmd.args;
    const opt = { text, ok: cmd.name === 'dung', why };
    if (cmd.label) {
      if (cmd.name !== 'sai' || !CANNHO_MA.test(cmd.label)) error('\\sai[…] cần mã trạm kĩ năng nền dạng k6-b6:3 (bài:số trạm), đang là ' + cmd.label);
      else opt.onlai = cmd.label;
    }
    opts.push(opt);
    chatMath(why, warn);
  }
  locate(token.start);
  if (optionsSource.slice(cursor).trim()) error('Khối ' + token.name + ' có nội dung ngoài phương án');
  if (opts.length < 2 || opts.length > 4 || opts.filter(option => option.ok).length !== 1) {
    error('Khối ' + token.name + ' cần 2–4 phương án, đúng một \\dung, mỗi phương án có giải thích');
  }
  if (new Set(opts.map(option => option.text)).size !== opts.length) error('Các phương án phải khác nhau');
  chatMath(q, warn);
  return { label, quiz: { q, opts } };
}

function chatFigureFields(name, source, error, state = false) {
  const result = {};
  for (const field of source.split(';').map(s => s.trim()).filter(Boolean)) {
    const [, key, value] = /^([a-z]+\d*)\s*=\s*(.*)$/.exec(field) || [];
    if (name === 'can') {
      if (key === 'trai' || key === 'phai') {
        const items = value ? value.split(/\s+\+\s+/).map(item => {
          const weight = /^q(?:\*([1-9]\d?))?$/.exec(item);
          const object = /^([ktb]):(.+)$/.exec(item);
          if (weight) return { kind: 'q', count: Number(weight[1] || 1) };
          if (object && object[2].trim()) return { kind: object[1], label: object[2].trim() };
          return null;
        }) : [];
        if (items.every(Boolean)) { result[key] = items; continue; }
      }
      if (key === 'nghieng' && /^(khong|trai|phai)$/.test(value)) { result[key] = value; continue; }
      if (key === 'ghichu') { result[key] = value; continue; }
    } else {
      if (/^dong[1-4]$/.test(key || '')) {
        const row = dangThucDong(value), n = key.slice(4);
        if (row.err) { error('Hình dang-thuc, ' + key + ': ' + row.err); continue; }
        result[key] = row.sides;
        // dấu quan hệ khác "=" (hoặc ba vế): qhN; trạng thái viết lại dòng thì xoá qhN cũ
        if (row.rels.length > 1 || row.rels[0] !== '=') result['qh' + n] = row.rels;
        else if (state) result['qh' + n] = null;
        continue;
      }
      if (/^mui[1-3]$/.test(key || '')) { result[key] = value; continue; }
      if (key === 'muiten' && /^(co|khong)$/.test(value)) { result[key] = value; continue; }
      if (state && key === 'dong' && /^[1-4]$/.test(value)) { result.dong = Number(value); continue; }
      if (state && key === 'to') {
        result.to = {};
        for (const pair of value.split(',').filter(Boolean)) {
          const [, term, color] = /^\s*([1-4][tghp][1-9]\d*)\s*:\s*([a-z]+)\s*$/.exec(pair) || [];
          if (!term || !LESSON_COLORS.has(color)) error('Số hạng hoặc màu không hợp lệ: ' + pair);
          else result.to[term] = color;
        }
        continue;
      }
    }
    error('Tham số hoặc trạng thái hình ' + name + ' không hợp lệ: ' + field);
  }
  return result;
}

function chatTermExists(params, key) {
  const [, row, side, term] = /^([1-4])([tghp])([1-9]\d*)$/.exec(key) || [];
  const sides = params['dong' + row] || [];
  // t: vế đầu, p: vế cuối; dòng ba vế (vd -1 < x ≤ 3) có thêm g (vế giữa), bốn vế (A = B ⇔ C = D) có g, h (vế 2, vế 3)
  const at = side === 't' ? 0 : side === 'p' ? sides.length - 1 : side === 'g' && sides.length > 2 ? 1 : side === 'h' && sides.length > 3 ? 2 : -1;
  return Boolean(sides[at]?.[Number(term) - 1]);
}

/* Một dòng của hình dang-thuc (30/11/2026): các vế nối bằng =, <, >, ≤ (\le, <=), ≥ (\ge, >=), ≠ (\ne, !=), ⇔ (\Leftrightarrow, <=>);
   tối đa bốn vế. Số hạng cách nhau bằng dấu cách; trong {…} và (…) dấu cách không tách, nên viết được
   \frac{x + 1}{x - 2}, (x + 1)/(x - 2), \sqrt{x + 1}. Trả về { sides, rels } hoặc { err }. */
const DT_REL = [[/^(?:\\Leftrightarrow(?![a-zA-Z])|\\iff(?![a-zA-Z])|⇔|<=>)/, '⇔'], [/^(?:\\leq?(?![a-zA-Z])|≤|<=)/, '≤'],
  [/^(?:\\geq?(?![a-zA-Z])|≥|>=)/, '≥'], [/^(?:\\neq?(?![a-zA-Z])|≠|!=)/, '≠'], [/^</, '<'], [/^>/, '>'], [/^=/, '=']];
export function dangThucDong(value) {
  const segs = [''], rels = [];
  let depth = 0;
  for (let i = 0; i < value.length;) {
    const c = value[i];
    if (!depth) {
      const rest = value.slice(i), hit = DT_REL.find(([re]) => re.test(rest));
      if (hit) { rels.push(hit[1]); segs.push(''); i += hit[0].exec(rest)[0].length; continue; }
    }
    if (c === '{' || c === '(') depth++;
    else if (c === '}' || c === ')') depth--;
    if (depth < 0) return { err: 'thừa dấu đóng ngoặc ' + c };
    segs[segs.length - 1] += c; i++;
  }
  if (depth) return { err: 'thiếu dấu đóng ngoặc } hoặc )' };
  if (!rels.length) return { err: 'cần dấu =, <, >, ≤, ≥, ≠ hoặc ⇔ giữa hai vế' };
  if (rels.length > 3) return { err: 'tối đa bốn vế (ba dấu quan hệ) trên một dòng' };
  const sides = segs.map(side => {
    const terms = [];
    let cur = '', d = 0;
    for (const c of side.trim().replace(/(^|\s)([+\-−])\s+(?=\S)/g, '$1$2')) {
      if (c === '{' || c === '(') d++;
      else if (c === '}' || c === ')') d--;
      if (/\s/.test(c) && !d) { if (cur) terms.push(cur); cur = ''; }
      else if (!/\s/.test(c)) cur += c;
    }
    if (cur) terms.push(cur);
    return terms;
  });
  if (sides.some(side => !side.length)) return { err: 'có vế trống' };
  for (const t of sides.flat()) {
    if (/\\d?frac(?!\s*\{[^]*\}\s*\{)/.test(t)) return { err: '\\frac cần hai nhóm {tử}{mẫu}: ' + t };
    if (/\\sqrt(?!\s*(?:\[[^\]{}]*\]\s*)?\{)/.test(t)) return { err: '\\sqrt cần nhóm {…} (căn bậc ba: \\sqrt[3]{…}): ' + t };
  }
  return { sides, rels };
}

function chatApplyState(figure, state, error) {
  if (!state || figure?.mau?.name !== 'dang-thuc') return figure;
  const params = { ...figure.mau.params, ...state };
  for (const key of Object.keys(state.to || {})) {
    if (!chatTermExists(params, key)) error('Khóa số hạng không có trong hình: ' + key);
  }
  if (state.dong && !params['dong' + state.dong]) error('Hình không có dòng ' + state.dong);
  return { ...figure, mau: { ...figure.mau, params } };
}

// Hình đồ vật xếp hàng (02/12/2026, client/hinhmau.js doVat): hang=Tên: 3 hop x, 2 but y (1–4 hàng, mỗi hàng 1–3 nhóm,
// mỗi nhóm "số loại nhãn": số 1–8, loại hop | vo | but, nhãn là công thức ngắn như x, y, 2x).
function doVatFields(source, error) {
  const hang = [];
  for (const field of source.split(';').map(t => t.trim()).filter(Boolean)) {
    const m = /^hang\s*=\s*([^:]+):\s*(.+)$/.exec(field);
    if (!m) { error('Hình do-vat chỉ có tham số hang=Tên: 3 hop x, 2 but y; đang là: ' + field); continue; }
    const nhom = m[2].split(',').map(t => t.trim()).map(t => {
      const g = /^([1-8])\s+(hop|vo|but)\s+(\S+)$/.exec(t);
      if (!g) { error('Hình do-vat, nhóm "' + t + '": cần dạng "3 hop x" (số 1–8, loại hop, vo hoặc but, nhãn)'); return null; }
      return { n: Number(g[1]), loai: g[2], nhan: g[3] };
    });
    if (nhom.every(Boolean) && nhom.length <= 3) hang.push({ ten: m[1].trim(), nhom });
    else if (nhom.length > 3) error('Hình do-vat: mỗi hàng nhiều nhất 3 nhóm');
  }
  if (hang.length < 1 || hang.length > 4) error('Hình do-vat cần 1–4 hàng (hang=…)');
  return { hang };
}
// Hình hộp chữ nhật (02/12/2026, client/hinhmau.js hopCn): dai=3x; rong=x; cao=y (đủ ba nhãn)
function hopCnFields(source, error) {
  const out = {};
  for (const field of source.split(';').map(t => t.trim()).filter(Boolean)) {
    const m = /^(dai|rong|cao)\s*=\s*(\S.*)$/.exec(field);
    if (!m) { error('Hình hop-cn chỉ có tham số dai=, rong=, cao=; đang là: ' + field); continue; }
    out[m[1]] = m[2].trim();
  }
  if (!out.dai || !out.rong || !out.cao) error('Hình hop-cn cần đủ dai=, rong=, cao=');
  return out;
}

function lessonFigureToken(token, error, chat) {
  if (token.name === 'hinhmau' && lessonArgs(token, error)) {
    const [name, source] = token.args;
    if (chat && ['can', 'dang-thuc'].includes(name)) {
      const params = chatFigureFields(name, source, error);
      if (name === 'dang-thuc' && (!params.dong1 || [2, 3, 4].some(i => params['dong' + i] && !params['dong' + (i - 1)]))) {
        error('Hình dang-thuc cần các dòng liên tiếp, bắt đầu bằng dong1');
      }
      return { kind: 'mau', src: token.raw, mau: { name, params } };
    }
    if (chat && name === 'do-vat') return { kind: 'mau', src: token.raw, mau: { name, params: doVatFields(source, error) } };
    if (chat && name === 'hop-cn') return { kind: 'mau', src: token.raw, mau: { name, params: hopCnFields(source, error) } };
    if (chat && name === 'tap-hop') return { kind: 'mau', src: token.raw, mau: { name, params: tapHopFields(source, error) } };
    if (chat && name === 'tia-so') return { kind: 'mau', src: token.raw, mau: { name, params: tiaSoFields(source, error) } };
    if (chat && name === 'tinh-buoc') return { kind: 'mau', src: token.raw, mau: { name, params: tinhBuocFields(source, error) } };
    if (chat && name === 'luy-thua') return { kind: 'mau', src: token.raw, mau: { name, params: luyThuaFields(source, error) } };
    if (chat && HINH_B.has(name)) return { kind: 'mau', src: token.raw, mau: { name, params: HINH_B.get(name)(source, error) } };
    if (name !== 'cat-tuyen') {
      error('Chưa có hình mẫu ' + name);
      return null;
    }
    const params = {};
    for (const field of source.split(';').map(s => s.trim()).filter(Boolean)) {
      const parts = field.match(/^(duong|diem|song-song|c)\s*=\s*(.+)$/);
      if (!parts) {
        error('Tham số hình mẫu không hợp lệ: ' + field);
        continue;
      }
      const [, key, value] = parts;
      const list = value.split(',').map(s => s.trim());
      if ((key === 'duong' && (list.length !== 3 || list.some(s => !s))) ||
          (key === 'diem' && (list.length !== 2 || list.some(s => !s))) ||
          (key === 'song-song' && !/^[01]$/.test(value)) ||
          (key === 'c' && !/^(trai|phai)$/.test(value))) {
        error('Tham số hình mẫu không hợp lệ: ' + field);
        continue;
      }
      params[key] = key === 'duong' || key === 'diem' ? list : value;
    }
    return { kind: 'mau', src: token.raw, mau: { name, params } };
  }
  if (token.name === 'hinhbuoc' || token.name === 'tikzpicture') {
    if (!lessonArgs(token, error)) return null;
    return { kind: token.name === 'hinhbuoc' ? 'hinhbuoc' : 'tikz', src: token.raw };
  }
  return null;
}

function lessonFigure(source, error, chat) {
  const tokens = lessonTokens(source);
  if (tokens.length !== 1 || (tokens[0]?.raw !== source.trim()) ||
      !['tikzpicture', 'hinhbuoc', 'hinhmau'].includes(tokens[0]?.name)) {
    error('Cần một hình TikZ, hinhbuoc hoặc \\hinhmau');
    return null;
  }
  return lessonFigureToken(tokens[0], error, chat);
}

function lessonState(source, error, figure) {
  const name = figure?.mau?.name;
  if (name === 'can' || name === 'dang-thuc') return chatFigureFields(name, source, error, true);
  const state = {};
  for (const field of source.split(';').map(s => s.trim()).filter(Boolean)) {
    const match = field.match(/^([a-z]+)\s*=\s*(.+)$/);
    const [, key, value] = match || [];
    if (key === 'to' || key === 'do') {
      const angles = state[key] ||= {};
      for (const pair of value.split(',')) {
        const entry = pair.trim().match(/^([^:\s]+)\s*:\s*(\S.*)$/);
        const [, angle, label] = entry || [];
        if (!LESSON_ANGLE.test(angle || '')) error('Khóa góc không hợp lệ: ' + (angle || pair.trim()));
        else if (key === 'to' && !LESSON_COLORS.has(label)) error('Màu góc không hợp lệ: ' + label);
        else angles[angle] = label;
      }
    } else if (key === 'so' && (value === 'an' || value === 'hien')) state.so = value;
    else if (key === 'vung' && LESSON_REGIONS.has(value)) state.vung = value;
    else if (key === 'buoc' && /^\d+$/.test(value) && Number(value) >= 1 && Number(value) <= HB_MAX) state.buoc = Number(value);
    else error('Trạng thái hình không hợp lệ: ' + field);
  }
  return state;
}

function lessonQuiz(args, error, chat = false) {
  const [q, correct, wrong, explainCorrect, explainWrong] = args;
  if (correct === wrong) error('Hai phương án phải khác nhau');
  if (chat) return { q, opts: [
    { text: correct, ok: true, why: explainCorrect },
    { text: wrong, ok: false, why: explainWrong },
  ] };
  return { q, correct, wrong, explainCorrect, explainWrong };
}

function lessonBoundary(token, error, warn, chat = false, locate = () => {}) {
  const opening = token.name === 'modau';
  const boundary = opening
    ? { cherry: '', cauhoi: '', nutbuoc: '', fig: null }
    : { cherry: '', fig: null, quiz: null, emdahoc: [] };
  if (!lessonArgs(token, error)) return boundary;
  let after;
  for (const cmd of lessonTokens(token.content, chat)) {
    locate(token.contentStart + cmd.start);
    const [a] = cmd.args;
    const { name } = cmd;
    if (['tikzpicture', 'hinhbuoc', 'hinhmau'].includes(name)) {
      if (boundary.fig) error('Khối ' + token.name + ' chỉ giữ một hình, hình trước bị mất');
      boundary.fig = lessonFigureToken(cmd, error, chat);
      continue;
    }
    if (!lessonArgs(cmd, error)) continue;
    if (chat && !cmd.env) chatLessonMath(cmd, warn);
    if (name === 'cherry' || name === 'loidan') {
      if (boundary.cherry) error('Khối ' + token.name + ' chỉ giữ một \\cherry, lời trước bị mất ("' + boundary.cherry.slice(0, 40) + '")');
      boundary.cherry = a;
      if ([...a].length > 120) warn('\\cherry dài hơn 120 kí tự');
    } else if (opening && (name === 'cauhoi' || name === 'nutbuoc')) boundary[name] = a;
    else if (!opening && (name === 'thungay' || name === 'thu')) {
      if (chat && boundary.quiz) error('Khối ketbai chỉ có một câu hỏi');
      if (name === 'thu') {
        const parsed = chatOptions(cmd, error, warn, offset => locate(token.contentStart + offset));
        boundary.quiz = parsed.quiz;
        if (parsed.label) boundary.label = parsed.label;
      } else boundary.quiz = lessonQuiz(cmd.args, error, chat);
    } else if (chat && !opening && name === 'saukhitra') {
      if (!boundary.quiz) error('\\saukhitra cần theo sau câu hỏi');
      else after = { source: a, at: token.contentStart + cmd.start };
    }
    else if (!opening && name === 'emdahoc') boundary.emdahoc = cmd.args;
    else if (name === 'hinhrieng') boundary.fig = lessonFigure(a, error, chat);
  }
  if (after) {
    locate(after.at);
    boundary.after = lessonState(after.source, error, boundary.fig);
    chatApplyState(boundary.fig, boundary.after, error);
  }
  locate(token.start);
  if (opening && !boundary.fig) error('Khối modau cần có hình');
  if (opening && !boundary.cauhoi) error('Khối modau cần có \\cauhoi');
  if (!opening && !boundary.quiz) error(chat ? 'Khối ketbai cần có thu hoặc \\thungay' : 'Khối ketbai cần có \\thungay');
  return boundary;
}

function lessonPart(title = '', goal = '') {
  return { title, goal, recap: '', fig: null, screens: [] };
}

function legacyLesson(items, lesson) {
  let part = lessonPart(), started = false;
  for (const { k, title, body, sol, correct, wrong, explainCorrect, explainWrong, template, value } of items) {
    if (k === 'loidan') {
      if (started) lesson.parts.push(part);
      part = lessonPart();
      started = true;
      continue;
    }
    started = true;
    if (!part.title && title) part.title = title;
    if (!part.fig && (LESSON_RECAP.has(k) || k === 'luuy')) {
      const staticFigure = lessonTokens(body).find(token => token.name === 'tikzpicture' && token.closed);
      if (staticFigure) part.fig = { kind: 'tikz', src: staticFigure.raw };
    }
    if (k === 'thungay') part.screens.push({ type: 'quiz', quiz: { q: body, correct, wrong, explainCorrect, explainWrong } });
    else if (k === 'vidu') part.screens.push({ type: 'vidu', body, sol });
    else if (k === 'hinhbuoc' || k === 'giaimau') part.screens.push({ type: k === 'hinhbuoc' ? 'steps' : k, body });
    else if (k === 'minhhoa') part.screens.push({ type: 'lab', kind: k, template, value });
    else part.screens.push({ type: 'read', kind: k, title, body });
  }
  if (started) lesson.parts.push(part);
  for (const item of lesson.parts) item.recap = lessonRecap(item);
}

function lessonRecap(part) {
  return part.screens.filter(sc => LESSON_RECAP.has(sc.kind)).map(sc => sc.body).join(' \\\\ ');
}

function chatLessonMath(cmd, warn) {
  const { name, args } = cmd;
  if (['hinhchung', 'hinhrieng', 'hinhmau', 'trangthai', 'saukhitra', 'theobuoc', 'anh'].includes(name)) return;
  if (name === 'thungay' || name === 'emtinh') {
    for (const i of [0, 3, 4]) chatMath(args[i] || '', warn);
  } else if (name === 'thaotac') {
    chatMath(args[2], warn);
  } else args.forEach(text => chatMath(text, warn));
}

// \cherry / \hinhrieng chỉ gắn vào lệnh màn kế tiếp; đứng cuối phần (trước \phan hoặc cuối bài) thì bị bỏ.
function lessonDangling(pending, error) {
  if (pending.cherry !== undefined) error('\\cherry cuối phần không gắn vào màn nào, sẽ không hiện ("' + pending.cherry.slice(0, 40) + '")');
  if (pending.fig) error('\\hinhrieng cuối phần không gắn vào màn nào, sẽ không hiện');
  if (pending.anh) error('\\anh cuối phần không gắn vào màn nào, sẽ không hiện');
}

function parseLesson(body, errors, warnings, chatLine = 0) {
  const chat = Boolean(chatLine);
  const tokens = lessonTokens(body, chat);
  const legacy = !chat && !tokens.some(t => t.name === 'phan');
  const lesson = { modau: null, parts: [], ketbai: null, legacy };
  let at = 0;
  const locate = offset => { at = offset; };
  const diagnostic = msg => chat
    ? { line: chatLine + body.slice(0, at).split('\n').length - 1, msg: 'Bài chat: ' + msg }
    : { msg: 'Bài giảng: ' + msg };
  const error = msg => errors.push(diagnostic(msg));
  const warn = msg => warnings.push(diagnostic(msg));
  const screenLocations = new Map();
  const partLocations = new Map();
  if (legacy) {
    const theory = parseTheory(body, errors);
    for (const cmd of tokens.filter(t => t.name === 'modau' || t.name === 'ketbai')) {
      lesson[cmd.name] = lessonBoundary(cmd, error, warn);
    }
    legacyLesson(theory, lesson);
    return { theory, lesson };
  }

  // Dùng bộ đọc cũ cho các lệnh cũ ở cấp màn. Các khối và đối số mới thuộc riêng lesson.
  const oldNames = new Set([...Object.keys(THEORY_KINDS), 'loidan', 'thungay', 'minhhoa', 'hinhbuoc', 'giaimau']);
  const oldCommands = tokens.filter(t => oldNames.has(t.name));
  const theory = !chat && oldCommands.length ? parseTheory(oldCommands.map(t => t.raw).join('\n'), errors) : [];
  let part, pending = {}, previous, lastName;
  let stepStates, calcCommand;
  const hasQuestion = screen => ['quiz', 'tap', 'region', 'calc', 'mau'].includes(screen?.type);
  const figureFor = (screen = pending) => screen?.fig || part?.fig;
  const stateFor = (source, screen = pending) => lessonState(source, error, chat ? figureFor(screen) : undefined);
  const setAfter = (target, source, screen) => {
    target.after = stateFor(source, screen);
  };
  for (const [index, cmd] of tokens.entries()) {
    const { name, args: [a, b, c, d, e, f] } = cmd;
    locate(cmd.start);
    const preceding = lastName;
    lastName = name;
    if (stepStates && name !== 'vidu') {
      error('\\theobuoc phải đứng ngay trước \\vidu');
      stepStates = undefined;
    }
    if (name === 'modau' || name === 'ketbai') {
      if (lesson[name]) error('Chỉ được có một khối ' + name);
      lesson[name] = lessonBoundary(cmd, error, warn, chat, locate);
      part = undefined;
      continue;
    }
    if (name === 'phan') {
      lessonDangling(pending, error);
      if (!lessonArgs(cmd, error)) continue;
      part = lessonPart(a, b);
      lesson.parts.push(part);
      partLocations.set(part, cmd.start);
      pending = {};
      previous = undefined;
      continue;
    }
    if (!part) {
      error('\\' + name + ' cần nằm trong một phần');
      continue;
    }
    if (!lessonArgs(cmd, error)) continue;
    if (chat && !cmd.env) chatLessonMath(cmd, warn);
    if (name === 'cherry' || name === 'loidan') {
      // mỗi màn giữ một lời Cherry: lời thứ hai trước cùng một lệnh màn sẽ đè mất lời trước
      if (pending.cherry !== undefined) error('Hai \\cherry liền nhau, lời trước bị mất ("' + pending.cherry.slice(0, 40) + '"): gộp lại hoặc đặt một lệnh màn ở giữa');
      pending.cherry = a;
      if ([...a].length > 120) warn('\\cherry dài hơn 120 kí tự');
      continue;
    }
    if (name === 'anh' && chat) {
      if (pending.anh) error('Hai \\anh liền nhau, ảnh trước bị mất: đặt một lệnh màn ở giữa');
      if (!CHAT_ANH.test(a)) error('\\anh cần đường dẫn dạng thu-muc/ten.webp (file trong public/): ' + a);
      pending.anh = { src: a, alt: b };
      continue;
    }
    if (name === 'nhaclai') { part.recap = a; continue; }
    if (name === 'hinhchung') { part.fig = lessonFigure(a, error, chat); continue; }
    if (name === 'hinhrieng') {
      if (pending.fig) error('Hai \\hinhrieng liền nhau, hình trước bị mất: đặt một lệnh màn ở giữa');
      pending.fig = lessonFigure(a, error, chat);
      continue;
    }
    if (name === 'trangthai') { pending.state = stateFor(a); continue; }
    if (name === 'theobuoc') { stepStates = cmd.args; continue; }
    if (name === 'saukhitra' && chat) {
      if (previous?.type === 'calc' && ['tinh', 'emtinh'].includes(preceding)) {
        setAfter(previous.calc.items.at(-1), a, previous);
      } else if (hasQuestion(previous) && ['thu', 'thungay', 'chamhinh', 'chamvung', 'nhac'].includes(preceding)) {
        setAfter(previous, a, previous);
      } else if (tokens[index + 1]?.name === 'thungay') {
        pending.after = stateFor(a);
      } else error('\\saukhitra cần theo sau một câu hỏi hoặc thao tác chạm');
      continue;
    }
    if (name === 'saukhitra') {
      const after = lessonState(a, error);
      // Bài mẫu đặt sau câu hỏi; cú pháp soạn cũng cho phép đặt trước.
      if (previous?.type === 'quiz' && preceding === 'thungay' && tokens[index + 1]?.name !== 'thungay') previous.after = after;
      else pending.after = after;
      continue;
    }
    if (name === 'chuyen') {
      pending.toggle = [{ label: a, state: stateFor(b) }, { label: c, state: stateFor(d) }];
      continue;
    }
    if (name === 'nhac' && previous?.type === 'mau' && ['lamhinh', 'nhac'].includes(preceding)) {
      // lời nhắc riêng cho một thẻ sai (tap-hop, tia-so), một lí do sai (tinh-buoc), một số mũ chọn sai (luy-thua)
      const mau = figureFor(previous)?.mau, keys = mauNhacKeys(mau);
      if (mau?.name === 'hinh-hoc' && keys.includes(hhKhoa(mau.params, a))) { previous.mau.nhac[hhKhoa(mau.params, a)] = b; continue; } // goc:CBA = goc:ABC, B = diem:B
      if (keys.includes(a)) previous.mau.nhac[a] = b;
      else if (mau?.name === 'tinh-buoc') error('\\nhac của hình tinh-buoc nhận lí do ngoac, mu, nhan, trai (không có ' + a + ')');
      else if (mau?.name === 'luy-thua') error(keys.length ? '\\nhac của hình luy-thua nhận số mũ để chọn ' + keys.join(', ') + ' (không có ' + a + ')' : '\\nhac: hình luy-thua thao=bung không có chạm sai');
      else error('\\nhac: thẻ ' + a + ' không có trong hình');
      continue;
    }
    if (name === 'nhac') {
      if (previous?.type !== 'tap' || !['chamhinh', 'nhac'].includes(preceding)) error('\\nhac cần theo sau \\chamhinh hoặc \\lamhinh');
      else if (!(chat && figureFor(previous)?.mau?.name === 'dang-thuc') && !LESSON_ANGLE.test(a)) error('Khóa góc không hợp lệ: ' + a);
      else previous.tap.nhac[a] = b;
      continue;
    }
    if (name === 'ketluan') {
      if (previous?.type !== 'calc' || !(preceding === 'emtinh' || (chat && ['tinh', 'saukhitra'].includes(preceding)))) error('\\ketluan cần theo sau \\emtinh');
      else previous.calc.ketluan = a;
      continue;
    }

    let screen;
    if (LESSON_RECAP.has(name) || name === 'nhanxet') screen = { type: 'read', kind: name, title: a, body: b };
    else if (name === 'luuy') screen = { type: 'read', kind: name, title: 'Cần nhớ', body: a };
    // \tomtat{…}: câu tóm tắt đầy đủ, chỉ hiện ở trang Tóm tắt lý thuyết (không hiện trong chat)
    else if (name === 'tomtat' && chat) screen = { type: 'read', kind: name, title: '', body: a, sum: true };
    else if (name === 'vidu') {
      screen = { type: 'vidu', body: a, sol: b };
      if (stepStates) {
        if (stepStates.length > b.split(/\\\\/).filter(step => step.trim()).length) {
          error('\\theobuoc có nhiều trạng thái hơn số bước của \\vidu');
        }
        screen.stepStates = stepStates.map(source => stateFor(source));
        stepStates = undefined;
      }
    } else if (name === 'thu') {
      const { label, quiz } = chatOptions(cmd, error, warn, locate);
      screen = { type: 'quiz', label: label || 'Thử ngay', quiz };
    } else if (name === 'thungay') screen = { type: 'quiz', quiz: lessonQuiz(cmd.args, error, chat) };
    else if (name === 'thaotac') {
      if (cmd.label && cmd.label !== 'lech') error('Nhãn của \\thaotac chỉ nhận [lech]');
      const act = { label: a, state: stateFor(b, preceding === name ? previous : pending), say: c, warn: cmd.label === 'lech' };
      if (preceding === name && previous?.type === 'act') {
        previous.acts.push(act);
        continue;
      }
      screen = { type: 'act', acts: [act] };
    }
    else if (name === 'chamhinh') {
      if (!(chat && figureFor()?.mau?.name === 'dang-thuc') && !LESSON_ANGLE.test(b)) error('Khóa góc không hợp lệ: ' + b);
      screen = { type: 'tap', tap: { prompt: a, ans: b, ok: c, hint: d, nhac: {} } };
    } else if (name === 'lamhinh' && chat) {
      // thao tác trên hình mẫu tap-hop, tia-so, tinh-buoc, luy-thua, truc-so, hang-lop, toa-do: \lamhinh{lệnh ngắn}{lời khen}{gợi ý chung}
      if (!MAU_LAMHINH.includes(figureFor()?.mau?.name) && !HINH_B.has(figureFor()?.mau?.name)) error('\\lamhinh cần hình \\hinhmau{tap-hop}{…} (hoặc tia-so, tinh-buoc, luy-thua, truc-so, hang-lop, toa-do) ngay trước (trong \\hinhrieng hoặc \\hinhchung)');
      if (figureFor()?.mau?.name === 'hinh-hoc' && figureFor().mau.params.thao !== 'chon') error('\\lamhinh cần hình hinh-hoc có thao=chon (thao=xem chỉ để xem)');
      if (figureFor()?.mau?.name === 'bieu-do' && figureFor().mau.params.thao === 'xem') error('\\lamhinh cần hình bieu-do có thao=chon hoặc thao=ve (thao=xem chỉ để xem)');
      if (figureFor()?.mau?.name === 'luoi' && figureFor().mau.params.thao === 'xem') error('\\lamhinh cần hình luoi có thao=to, chon, truc, anh hoặc tam (thao=xem chỉ để xem)');
      screen = { type: 'mau', mau: { prompt: a, ok: b, hint: c, nhac: {} } };
    } else if (name === 'chamvung') {
      if (!LESSON_REGIONS.has(b)) error('Khóa vùng không hợp lệ: ' + b);
      screen = { type: 'region', region: { prompt: a, key: b, ok: c } };
    } else if (name === 'truot') screen = { type: 'slide', slide: { label: a, after: b } };
    else if (name === 'emtinh' || name === 'tinh') {
      const consecutive = previous?.type === 'calc' &&
        (preceding === name || (chat && preceding === 'saukhitra' && calcCommand === name));
      const item = name === 'tinh'
        ? chatOptions(cmd, error, warn, locate).quiz
        : { ...lessonQuiz([a, b, c, d, e], error, chat), state: stateFor(f, consecutive ? previous : pending) };
      calcCommand = name;
      if (consecutive) {
        previous.calc.items.push(item);
        continue;
      }
      screen = { type: 'calc', calc: { items: [item], ketluan: '' } };
    } else if (name === 'xemtungbuoc') screen = { type: 'steps' };
    else if (name === 'hinhbuoc') screen = { type: 'steps', body: cmd.raw, fig: lessonFigureToken(cmd, error) };
    else if (name === 'minhhoa') screen = { type: 'lab', kind: name, template: a, value: b };
    else if (name === 'giaimau') screen = { type: 'giaimau', body: cmd.raw };
    else {
      error('\\' + name + ' không phải lệnh màn hoặc lệnh gắn');
      continue;
    }
    if (screen.sum && (pending.cherry !== undefined || pending.fig)) {
      error((pending.cherry !== undefined ? '\\cherry' : '\\hinhrieng') + ' đứng ngay trước \\tomtat sẽ không hiện trong chat: chuyển xuống sau \\tomtat');
    }
    previous = { ...pending, ...screen };
    part.screens.push(previous);
    screenLocations.set(previous, cmd.start);
    pending = {};
  }
  if (stepStates) error('\\theobuoc phải đứng ngay trước \\vidu');
  lessonDangling(pending, error);
  locate(0);
  if (chat && !lesson.parts.length) error('Cần ít nhất một \\phan');
  if (chat && !/\\ten\b/.test(body)) warn('Bài chưa dùng \\ten để gọi tên học sinh');
  if (!lesson.modau) warn('Thiếu khối modau');
  if (!lesson.ketbai) warn('Thiếu khối ketbai');
  for (const item of lesson.parts) {
    const { title, screens, fig } = item;
    locate(partLocations.get(item));
    if (!screens.length) error('Phần "' + title + '" chưa có màn');
    if (chat && screens.length && !screens.some(hasQuestion)) warn('Phần "' + title + '" chưa có câu hỏi');
    if (screens.length > 10) warn('Phần "' + title + '" có hơn 10 màn');
    if (!item.recap) item.recap = lessonRecap(item);
    for (const [index, screen] of screens.entries()) {
      locate(screenLocations.get(screen));
      const figure = screen.fig || fig;
      if (chat && figure?.mau?.name === 'dang-thuc') {
        let current = chatApplyState(figure, screen.state, error);
        if (screen.tap) {
          for (const key of [screen.tap.ans, ...Object.keys(screen.tap.nhac)]) {
            if (!chatTermExists(current.mau.params, key)) error('Khóa số hạng không có trong hình: ' + key);
          }
        }
        for (const toggle of screen.toggle || []) chatApplyState(current, toggle.state, error);
        for (const state of screen.stepStates || []) current = chatApplyState(current, state, error);
        for (const act of screen.acts || []) current = chatApplyState(current, act.state, error);
        for (const calc of screen.calc?.items || []) {
          current = chatApplyState(current, calc.state, error);
          current = chatApplyState(current, calc.after, error);
        }
        chatApplyState(current, screen.after, error);
      }
      if (['tap', 'region', 'slide', 'mau'].includes(screen.type) && figure?.kind !== 'mau') {
        error('Phần "' + title + '", màn ' + (index + 1) + ' cần hình mẫu');
      }
      if (screen.type === 'read' && !figure && !lessonTokens(screen.body).some(token =>
        token.closed && (token.name === 'tikzpicture' || token.name === 'hinhbuoc'))) {
        warn('Phần "' + title + '", màn ' + (index + 1) + ' chỉ có chữ');
      }
    }
  }
  return { theory, lesson };
}

export function errorText(e) {
  return (e.line ? 'Dòng ' + e.line + ': ' : '') + (e.level ? `Màn ${e.level}` : '') + (e.q ? `, câu ${e.q}` : '') + (e.level ? ': ' : '') + e.msg;
}

// Trạm luyện chia 3 phần ngắn (thầy chốt 11/12/2026: mỗi câu dưới 10 giây, mỗi phần khoảng 2 phút, 3 phần trong cùng một trạm).
// Phần 1 Dễ = câu \muc{1}; Phần 2 Vừa = câu \muc{2}; Phần 3 Trộn nhanh = câu \muc{3} + câu có tham số của phần 1–2 lấy lại
// (đổi số) cho đủ PHAN_3 câu, trộn thứ tự. Chỉ chia khi mức 1 và mức 2 đều có ≥ PHAN_MIN câu; trạm cũ chạy một lượt như trước.
export const PHAN_MIN = 6, PHAN_3 = 10;
export function chiaPhan(qs, rnd = Math.random) {
  const m = n => (qs || []).filter(q => (q.muc || 1) === n), a = m(1), b = m(2), c = m(3);
  if (a.length < PHAN_MIN || b.length < PHAN_MIN) return null;
  const tron = x => x.map(q => [rnd(), q]).sort((u, v) => u[0] - v[0]).map(u => u[1]);
  const p3 = [...c];
  for (const q of tron([...a, ...b].filter(q => q.params))) { if (p3.length >= PHAN_3) break; p3.push(q); }
  return [a, b, tron(p3)];
}

// Trạm luyện chia màn nhỏ (micro learning, thầy chốt 11/12/2026): mỗi \\mannho{tên} là một màn khoảng 1 phút, một bước kĩ năng.
// Màn chỉ gồm câu \\muc{3} là màn 🏆 (giải trọn); trước màn 🏆 đầu tiên (hoặc cuối trạm nếu không có) app chèn màn ⚡ Trộn nhanh:
// MAN_TRON câu lấy lại từ các màn thường, ưu tiên câu có tham số (đổi số). Trả về [{ten, loai: 'kn'|'tron'|'cup', qs}] hoặc null.
export const MAN_TRON = 6;
export function chiaMan(tr, rnd = Math.random) {
  if (!tr || !tr.mans || !tr.mans.length || tr.ruong) return null;
  const tron = x => x.map(q => [rnd(), q]).sort((u, v) => u[0] - v[0]).map(u => u[1]);
  const out = tr.mans.map((m, k) => { const qs = tr.qs.filter(q => q.man === k);
    return { ten: m.ten, loai: qs.length && qs.every(q => (q.muc || 1) === 3) ? 'cup' : 'kn', qs }; }).filter(m => m.qs.length);
  const thuong = out.filter(m => m.loai === 'kn').flatMap(m => m.qs);
  if (thuong.length >= 4 && !tr.anh) {
    const co = tron(thuong.filter(q => q.params)), khong = tron(thuong.filter(q => !q.params));
    const qs = tron([...co, ...khong].slice(0, MAN_TRON));
    const k = out.findIndex(m => m.loai === 'cup');
    out.splice(k < 0 ? out.length : k, 0, { ten: 'Trộn nhanh', loai: 'tron', qs });
  }
  return out;
}
