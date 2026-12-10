// Kiểm tự động bài có trạm trước khi thầy thử (bảng kiểm: docs/ban-do-tram/ke-hoach-san-xuat.md mục 4).
//   node scripts/kiem-tram.mjs <file.tex | thư mục> ...
// LỖI (đỏ) phải sửa; CẢNH BÁO nên xem lại. Thoát mã 1 nếu còn lỗi.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, basename } from 'node:path';
import { parseBank, errorText, congThucLoi } from '../lib/latex.js';
import { instantiate } from '../lib/params.js';
import { uocMan } from '../lib/vua-man.js';
import { chatPlan, chatGroups, chatThieuLoi } from '../client/chat.js';

const khungSrc = readFileSync(new URL('../client/khung-tram.js', import.meta.url), 'utf8');
const KHUNG = JSON.parse(khungSrc.slice(khungSrc.indexOf('{'), khungSrc.lastIndexOf('};') + 1));

const files = [];
const walk = p => statSync(p).isDirectory() ? readdirSync(p).sort().forEach(f => walk(join(p, f))) : /\.tex$/.test(p) && files.push(p);
process.argv.slice(2).forEach(walk);
if (!files.length) { console.log('Cách dùng: node scripts/kiem-tram.mjs <file.tex | thư mục> ...'); process.exit(2); }

const norm = s => String(s || '').replace(/\\,|\s+/g, '').replace(/\$/g, '');
const words = s => String(s).replace(/\$[^$]*\$/g, 'X').replace(/\\[a-zA-Z]+/g, ' ').split(/\s+/).filter(Boolean).length;
// phần văn bản ngoài công thức, bỏ dòng chú thích và dòng tham số
const textOnly = s => s.replace(/^\s*%.*$/gm, '').replace(/\\begin\{tram\}\{[^}\n]*\}/g, ' ').replace(/\$\$[\s\S]*?\$\$|\$[^$]*\$|\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\]/g, ' ');
const mathOnly = s => (s.replace(/^\s*%.*$/gm, '').match(/\$[^$]*\$/g) || []).join(' ');
function argOf(src, cmd) { const out = []; const re = new RegExp('\\\\' + cmd + '\\{', 'g'); let m;
  while ((m = re.exec(src))) { let d = 1, i = re.lastIndex; for (; i < src.length && d; i++) { if (src[i] === '{') d++; else if (src[i] === '}') d--; } out.push(src.slice(re.lastIndex, i - 1)); }
  return out; }
/* Dấu ":" ngoài công thức mà đứng sát số/công thức (thầy nêu 01/12/2026): ở Việt Nam ":" là dấu chia, nên
   "$y=3$: \[(-2)^2\cdot 3\]", "$r=0$: $a$ chia hết…", "Chu vi: $2+3$" dễ đọc nhầm. Không bắt: ":" trong công thức
   (đúng là phép chia), ":" ngay trước xuống dòng hoặc công thức hiển thị \[…\] ("Xét … có:" rồi liệt kê),
   tham số dạng khóa=giá trị (\trangthai{to=1p1:lam}) và tham số hình mẫu. */
function colonRisks(src) {
  const hits = [];
  src.split(/\r?\n/).forEach((raw, i) => {
    let line = raw.replace(/(^|[^\\])%.*$/, '$1');
    if (!line.includes(':')) return;
    line = line.replace(/\\hinhmau\s*\{[^{}]*\}\s*\{(?:[^{}]|\{[^{}]*\})*\}/g, s => ' '.repeat(s.length))
      .replace(/\{\s*[a-z][a-z0-9]*\s*=[^{}]*\}/g, s => ' '.repeat(s.length))
      // mã trạm k6-b6:3 của \cannho{…} và \sai[…] không phải chữ hiện ra
      .replace(/\\cannho\s*\{[^{}]*\}|\\sai\[[^\]]*\]/g, s => ' '.repeat(s.length))
      // tên thẻ trong \nhac{thẻ}{…} (vd -6x^3y:2x) là khóa, không hiện ra
      .replace(/^\\nhac\s*\{(?:[^{}]|\{[^{}]*\})*\}/, s => ' '.repeat(s.length));
    // công thức che bằng $…$ (trong dòng) và #…# (hiển thị), giữ nguyên độ dài
    const masked = line.replace(/\\\[[\s\S]*?\\\]/g, s => '#' + 'x'.repeat(s.length - 2) + '#')
      .replace(/\$(?:\\.|[^$\\])*\$/g, s => '$' + 'x'.repeat(s.length - 2) + '$');
    for (let p = masked.indexOf(':'); p >= 0; p = masked.indexOf(':', p + 1)) {
      const before = masked.slice(0, p), after = masked.slice(p + 1);
      if (/^\/\//.test(after) || /^\s*(\\\\|$)/.test(after)) continue; // ":" rồi xuống dòng: được giữ
      if (/[$#\d]\s*$/.test(before) || /^\s*[$\d]/.test(after)) {
        hits.push({ line: i + 1, ctx: line.slice(Math.max(0, p - 25), p + 26).replace(/\s+/g, ' ').trim() });
      }
    }
  });
  return hits;
}
const blocks = src => { const out = []; const re = /\\begin\{tram\}([\s\S]*?)\\end\{tram\}/g; let m; while ((m = re.exec(src))) out.push(m[1]); return out; };

function checkQs(qs, at, thuQ, E, W) {
    qs.forEach((q, j) => {
    const cq = `${at} câu ${j + 1}`;
    if (thuQ.has(norm(q.stem))) W.push(`${cq}: trùng câu Thử ngay trong chat`);
    if (q.type === 'extf' && (q.items || []).length !== 4) W.push(`${cq}: câu Đúng/Sai nên có đúng 4 ý`);
    if (!q.sol) W.push(`${cq}: thiếu \\loigiai`);
    if (q.type === 'exfb' && !(q.traps || []).length) W.push(`${cq}: câu điền đáp số nên có \\saithuong`);
    for (let k = 0; k < (q.params ? 50 : 1); k++) {
      let x; try { x = instantiate(q); } catch (e) { E.push(`${cq}: tham số lỗi (${e.message})`); break; }
      if (x.type === 'ex') {
        const ok = (x.opts || []).filter(o => o.ok), bad = (x.opts || []).filter(o => !o.ok);
        if (ok.length !== 1) { E.push(`${cq}: cần đúng 1 phương án \\True`); break; }
        bad.forEach(o => { if (!o.why) { E.push(`${cq}: phương án "${o.t}" thiếu \\sai{…}`); } });
        if (bad.some(o => norm(o.t) === norm(ok[0].t)) || new Set(x.opts.map(o => norm(o.t))).size < x.opts.length) { E.push(`${cq}: ${q.params ? 'với một bộ tham số, ' : ''}có hai phương án trùng nhau`); break; }
        const ans = norm(ok[0].t);
        // đáp án đứng riêng trong lời nhắc (không tính khi chỉ là một phần của số khác: "80°" trong "180°")
        const hit = w => { const s = norm(w); let i = s.indexOf(ans); while (i >= 0) { if (!/\d/.test(s[i - 1] || '') && !/\d/.test(s[i + ans.length] || '')) return true; i = s.indexOf(ans, i + 1); } return false; };
        if (ans.length >= 2 && bad.some(o => hit(o.why))) { W.push(`${cq}: lời nhắc \\sai có chứa đáp án đúng "${ok[0].t}"`); break; }
      }
      if (x.type === 'exfb') {
        if (!(x.ans || []).length) { E.push(`${cq}: thiếu \\shortans`); break; }
        const a = (x.ans || []).map(norm);
        // chỉ bắt câu nói thẳng đáp số: "= 5", "là 5", "có 5 phần tử"… (số trùng ngẫu nhiên với tham số thì bỏ qua)
        const esc = v => v.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        if ((x.traps || []).some(tr => a.some(v => v.length && new RegExp('(=|là|bằng|có|được)' + esc(v) + '(?![\\d,])').test(norm(tr.why))))) { W.push(`${cq}: lời nhắc \\saithuong có chứa đáp số`); break; }
      }
    }
  });
}

let nErr = 0, nWarn = 0;
for (const f of files) {
  const src = readFileSync(f, 'utf8').replace(/\r\n/g, '\n');
  // mã bài: k8-b3; Luyện tập chung k8-c1-lt1 (không có khung trạm, không có thẻ lý thuyết)
  const ma = (src.match(/Mã bài:\s*(k\d+-(?:b\d+|c\d+-(?:lt\d+|cc)))/) || basename(f).match(/(k\d+-(?:b\d+|c\d+-(?:lt\d+|cc)))/) || [])[1];
  const E = [], W = [];
  const P = parseBank(src);
  P.errors.forEach(e => E.push(errorText(e)));
  congThucLoi(src).forEach(e => E.push(errorText(e))); // $ lệch: học sinh thấy nguyên mã LaTeX
  const trams = P.trams || [];
  if (!trams.length) E.push('Bài chưa có \\begin{tram}');
  if (/\\man\b/.test(src.replace(/^\s*%.*$/gm, '')) && trams.length) E.push('Bài có trạm không dùng \\man');
  const kh = ma && KHUNG[ma];
  if (!ma) W.push('Không thấy mã bài (dòng "% Mã bài: k6-b3" hoặc tên file)');
  else if (!kh && !/-c\d+-/.test(ma)) W.push(`Mã ${ma} không có trong khung trạm`); // bài Luyện tập chung: không có khung trạm
  // Rương trộn (\ruong, thầy chốt 10/12/2026) không có trong khung: so khung với các trạm kĩ năng
  const nKN = trams.filter(t => !t.ruong).length;
  if (kh && kh.length !== nKN) W.push(`Khung có ${kh.length} trạm, bài có ${nKN} trạm kĩ năng`);
  const raws = blocks(src);
  trams.forEach((t, i) => {
    const at = `Trạm ${i + 1} "${t.name}"`, raw = raws[i] || '';
    if (kh && kh[i] && !t.ruong && norm(kh[i][0]) !== norm(t.name)) W.push(`${at}: tên khác khung ("${kh[i][0]}")`);
    const qs = t.qs || [];
    // Trạm luyện (chỉ câu hỏi, thầy chốt 09/12/2026): không có chat nên bỏ các luật của phần chat (\vuasuc, Thử ngay, thẻ, lời Cherry).
    // Luật chia trạm (thầy chốt 10/12/2026): docs/ban-do-tram/khung-tram/README.md
    if (t.luyen) {
      if (!t.goal && !t.ruong) E.push(`${at}: thiếu \\muctieu`);
      if (!t.yc && !t.ruong) W.push(`${at}: thiếu \\yccd`);
      if (!t.ruong && !t.kinang) W.push(`${at}: thiếu \\kinang{${ma || 'kN-bM'}:${i + 1}}`);
      if (t.ruong && qs.some(q => !(q.kn || []).length)) W.push(`${at}: câu rương nên mang \\kn{…} của trạm gốc`);
      if (qs.filter(q => q.params).length * 2 < qs.length) W.push(`${at}: ${qs.filter(q => q.params).length}/${qs.length} câu có tham số (nên ≥ một nửa)`);
      if (/hinh-hoc/.test(src.match(/phan:\s*([a-z-]+)/)?.[1] || '') && !t.ruong && (raw.match(/\\begin\{tikzpicture\}/g) || []).length < 2)
        W.push(`${at}: bài hình học nên có ≥ 2 câu có hình vẽ`);
      if (!t.ruong && !qs.some(q => q.muc === 1)) W.push(`${at}: chưa có câu \\muc{1} (câu nhận biết nằm ở đầu trạm dùng nó)`);
      checkQs(qs, at, new Set(), E, W);
      return;
    }
    if (!t.goal) E.push(`${at}: thiếu \\muctieu`);
    if (!t.yc) W.push(`${at}: thiếu \\yccd`);
    // chuẩn chống bấm bừa (thầy chốt 02/12/2026): lượt 4 câu, mỗi trạm 8 câu để lượt sau gần như toàn câu mới,
    // ít nhất 2 câu điền số có tham số (docs/ban-do-tram/bai-mau-k8-b1.md)
    if (qs.length < 4) E.push(`${at}: có ${qs.length} câu lấy sao, cần 8 (tối thiểu 4)`);
    else if (qs.length < 8) W.push(`${at}: có ${qs.length} câu lấy sao (nên 8: lượt 4 câu, làm lại thì gặp câu mới)`);
    const fbTS = qs.filter(q => q.type === 'exfb' && q.params && Object.keys(q.params).length).length;
    if (fbTS < 2) W.push(`${at}: có ${fbTS} câu điền số có tham số (nên ≥ 2)`);
    const vs = qs.filter(q => q.vuasuc);
    if (!vs.length) E.push(`${at}: chưa có câu \\vuasuc`);
    if (vs.length > 2) W.push(`${at}: ${vs.length} câu \\vuasuc (nên 1–2)`);
    if (vs.some(q => q.type === 'extf')) W.push(`${at}: câu Đúng/Sai không nên làm câu vừa sức`);
    if (qs.length >= 4 && qs.filter(q => q.params).length * 2 < qs.length) W.push(`${at}: ${qs.filter(q => q.params).length}/${qs.length} câu có tham số (nên ≥ một nửa)`);
    const screens = (t.chat?.parts || []).flatMap(p => p.screens || []);
    const thu = screens.filter(s => s.type === 'quiz');
    if (!thu.length && !/\\lamhinh\{/.test(raw)) W.push(`${at}: chưa có Thử ngay`);
    // Chuẩn sư phạm (docs/ban-do-tram/chuan-su-pham.md, thầy chốt 01/12/2026): khám phá → thẻ chính → đọc hiểu
    const LAM = ['quiz', 'tap', 'region', 'slide', 'mau', 'calc', 'act'];
    const iThe = screens.findIndex(s => s.type === 'read' && ['dinhnghia', 'quytac', 'tinhchat', 'dinhly', 'congthuc'].includes(s.kind));
    if (iThe >= 0) {
      const the = screens[iThe], truoc = screens.slice(0, iThe), sau = screens.slice(iThe + 1);
      // Định nghĩa được đưa sớm (lối c) nhưng phải có ví dụ hoặc bước thử trước; quy tắc, tính chất phải có bước thử trước
      if (the.kind === 'dinhnghia' ? !truoc.some(s => LAM.includes(s.type) || s.type === 'vidu') : !truoc.some(s => LAM.includes(s.type)))
        W.push(`${at}: thẻ "${the.title || the.kind}" hiện trước mọi bước học sinh tự làm (chuẩn: khám phá trước thẻ)`);
      if (!sau.some(s => LAM.includes(s.type))) W.push(`${at}: sau thẻ "${the.title || the.kind}" chưa có câu đọc hiểu`);
    }
    // Mỗi màn đọc hết trên điện thoại 390×844 không cuộn (thầy chốt 01/12/2026), cùng ngưỡng với màn theo bước (lib/vua-man.js):
    // thẻ, \luuy, ví dụ dài hơn một màn khi đứng một mình thì báo để cắt chữ hoặc tách ý
    screens.forEach(s => {
      if (!['read', 'vidu'].includes(s.type) || s.sum) return;
      const u = uocMan([s]);
      if (!u.vua) W.push(`${at}: ${s.type === 'vidu' ? 'ví dụ' : `thẻ "${s.kind === 'luuy' ? 'Lưu ý' : s.title || s.kind}"`} dài quá một màn điện thoại (ước ${u.cao}/${u.vung} px): "${String(s.body).slice(0, 40)}…" (mỗi thẻ một ý, ví dụ tách khỏi thẻ)`);
    });
    // Màn nào cũng có một câu ngắn của Cherry (thầy chốt 01/12/2026): chia màn như màn theo bước (client/chat.js chatGroups),
    // màn không có \cherry riêng (cũng không có lệnh \lamhinh, \chamhinh lên bong bóng) thì app phải dùng lời dự phòng: báo để viết câu riêng
    const plan = chatPlan(t.chat, []).screens;
    chatGroups(plan).filter(g => chatThieuLoi(plan, g)).forEach(g => {
      const s = plan[g[0]], ten = s.type === 'read' ? (s.kind === 'luuy' ? 'thẻ Lưu ý' : `thẻ "${s.title || s.kind}"`) : s.type === 'vidu' ? 'ví dụ' : s.quiz ? `câu "${String(s.quiz.q).slice(0, 30)}…"` : s.type;
      W.push(`${at}: màn bắt đầu bằng ${ten} chưa có lời Cherry riêng (app sẽ thêm câu dự phòng): viết \\cherry{…} ngắn trước lệnh đó`);
    });
    // "Cần nhớ" \cannho{k6-b6:3}{…}: trạm cũ phải có trong kho ngan-hang/tram và có câu Thử ngay để Ôn nhanh
    for (const c of t.cannho || []) {
      const [bai, so] = c.ma.split(':'), f2 = new URL(`../ngan-hang/tram/lop${bai.match(/^k(\d+)/)[1]}/${bai}.tex`, import.meta.url);
      let cu = null;
      try { cu = parseBank(readFileSync(f2, 'utf8')).trams?.[+so - 1]; } catch (e) { /* không có file */ }
      if (!cu) E.push(`${at}: \\cannho{${c.ma}} không tìm thấy trạm ${so} của ${bai} trong kho ngan-hang/tram`);
      else if (!(cu.chat?.parts?.[0]?.screens || []).some(s => s.type === 'quiz')) W.push(`${at}: \\cannho{${c.ma}} (${cu.name}) không có câu Thử ngay để Ôn nhanh`);
    }
    // Nhịp tương tác (thầy chốt 01/12/2026, bài mẫu k8-b1): không quá 2 câu chọn phương án liền nhau; xen kéo thả, chạm hình…
    // (thẻ, ví dụ đứng giữa không ngắt chuỗi)
    let lien = 0, maxLien = 0;
    screens.filter(s => LAM.includes(s.type)).forEach(s => { lien = s.type === 'quiz' ? lien + 1 : 0; maxLien = Math.max(maxLien, lien); });
    if (maxLien > 2) W.push(`${at}: có ${maxLien} câu chọn phương án liền nhau (nên ≤ 2): thay một câu bằng kéo thả, chạm hình… (\\lamhinh)`);
    // Hình minh họa (thầy chốt 03/12/2026: trạm toàn chữ và công thức): mỗi trạm ít nhất 2 hình trong phần chat.
    // Tính hình mẫu (tia số, lưới, tập hợp, hình học…), ảnh \anh, TikZ; KHÔNG tính trò thẻ chữ (lat-the, noi-sai, ket-sat, the-gop).
    const chatRaw = raw.split(/\\begin\{ex(?:fb|tf)?\}/)[0];
    const nHinh = [...chatRaw.matchAll(/\\hinhmau\{([a-z-]+)\}/g)].filter(m => !['lat-the', 'noi-y', 'noi-sai', 'ket-sat', 'the-gop'].includes(m[1])).length
      + (chatRaw.match(/\\anh\{/g) || []).length + (chatRaw.match(/\\begin\{tikzpicture\}/g) || []).length;
    if (nHinh < 2) W.push(`${at}: chỉ có ${nHinh} hình minh họa (nên ≥ 2, không tính Lật thẻ, Ai nói sai, Két sắt): thêm hình mẫu ở bước khám phá hoặc ảnh \\anh`);
    // Câu thử ngay sau thẻ mà đáp án đúng chép nguyên văn từ thẻ (thầy chỉ ra 03/12/2026, k6-b2 trạm 3): học sinh chép lại, không phải nghĩ
    {
      const khoi = (str, i) => { let d = 0, j = i; for (; j < str.length; j++) { if (str[j] === '{') d++; else if (str[j] === '}' && --d === 0) break; } return str.slice(i + 1, j); };
      const gon = x => String(x).replace(/\$|\\,|\s/g, '');
      // chữ: so theo từ (k6-b10: Lưu ý "0 và 1 không là số nguyên tố và cũng không là hợp số" rồi hỏi ngay "Số 1 là")
      const tu = x => String(x).toLowerCase().replace(/\$[^$]*\$/g, ' ').match(/\p{L}+/gu) || [];
      for (const m of chatRaw.matchAll(/\\(quytac|tinhchat|dinhnghia)\{(?:[^{}]|\{[^{}]*\})*\}\{|\\luuy\{/g)) {
        const raw0 = khoi(chatRaw, m.index + m[0].length - 1), body = gon(raw0), sau = chatRaw.slice(m.index + m[0].length);
        const d = sau.search(/\\(quytac|tinhchat|dinhnghia|luuy)\{|\\hinhrieng/), t = sau.search(/\\dung\{/);
        if (t < 0 || (d >= 0 && d < t)) continue;
        const ansRaw = khoi(sau, t + 5), ans = gon(ansRaw), tA = tu(ansRaw), tB = new Set(tu(raw0));
        const congThuc = ans.length >= 8 && /[+=<>-]|\\(times|cdot|le|ge)/.test(ans) && body.includes(ans);
        const chu = tA.length >= 5 && tA.filter(w => tB.has(w)).length / tA.length >= .85;
        if (congThuc || chu) W.push(`${at}: câu thử ngay sau thẻ có đáp án chép gần nguyên từ thẻ ("${String(ansRaw).slice(0, 30)}"): đưa câu ấy lên trước thẻ để học sinh tự suy ra, sau thẻ hỏi một ý mới`);
      }
    }
    // Màn khép vòng ("Nhớ …", "Quay lại …") ở trạm cuối hiện lại ảnh mở bài (thầy đề xuất 03/12/2026; cùng tệp nên không tải lại)
    if (i > 0 && i === raws.length - 1 && /\\anh\{/.test((raws[0] || '').split(/\\begin\{ex(?:fb|tf)?\}/)[0])
      && /^\\cherry\{(Nhớ|Quay lại|Còn nhớ)/m.test(chatRaw) && !/\\anh\{/.test(chatRaw))
      W.push(`${at}: màn khép vòng chưa hiện lại ảnh mở bài: đặt lại \\anh của trạm 1 ngay trước lời "Nhớ …"`);
    if (i === 0 && !/Mã bài:\s*k\d+-c\d+-/.test(src) && !/\\anh\{/.test(chatRaw)) W.push(`${at}: chưa có ảnh tình huống \\anh ở trạm 1`);
    const thuQ = new Set(thu.map(s => norm(s.quiz?.q)));
    argOf(raw, 'cherry').forEach(c => { if (words(c) > 15) W.push(`${at}: lời Cherry dài ${words(c)} chữ: "${c.slice(0, 50)}…"`); });
    checkQs(qs, at, thuQ, E, W);
  });
  const txt = textOnly(src);
  const uni = txt.match(/[≤≥∈∉≠×÷⊂∅]/g);
  if (uni) W.push(`Kí hiệu toán ngoài $…$: ${[...new Set(uni)].join(' ')} (đặt vào công thức)`);
  // chỉ phần nguyên: chữ số sau dấu phẩy thập phân ({,} hoặc ,) không cần tách nhóm
  const big = mathOnly(src).match(/(?<![\d.,]|\{,\}|\\,)\d{4,}(?![\d])/g);
  if (big) W.push(`Số từ 4 chữ số chưa tách nhóm bằng \\,: ${[...new Set(big)].slice(0, 6).join(', ')}`);
  const colon = colonRisks(src.replace(/\\(kinang|kn)\{[^{}]*\}/g, ''));
  if (colon.length) W.push(`Dấu ":" sát số/công thức (học sinh dễ đọc thành phép chia) ${colon.length} chỗ, dòng ` +
    `${colon.slice(0, 8).map(c => c.line).join(', ')}${colon.length > 8 ? '…' : ''}: "${colon[0].ctx}" ` +
    '(thay bằng dấu phẩy, "là", "thì", "bằng" hoặc xuống dòng; xem docs/tien-do/trinh-bay-chat.md)');
  // Bỏ hai cảnh báo của bộ đọc không khớp chuẩn trạm: màn thẻ vốn chỉ có chữ; bước ngắn "46+54=100" được để trong câu
  P.warnings.map(errorText).filter(w => !/chỉ có chữ|trên dòng riêng/.test(w)).forEach(w => W.push(w));
  nErr += E.length; nWarn += W.length;
  const nq = trams.reduce((s, t) => s + (t.qs || []).length, 0);
  console.log(`\n${E.length ? '✗' : '✓'} ${f}  (${ma || '?'} · ${trams.length} trạm · ${nq} câu lấy sao)`);
  E.forEach(e => console.log('  LỖI      ' + e));
  W.forEach(w => console.log('  CẢNH BÁO ' + w));
}
console.log(`\n${files.length} file · ${nErr} lỗi · ${nWarn} cảnh báo`);
process.exit(nErr ? 1 : 0);
