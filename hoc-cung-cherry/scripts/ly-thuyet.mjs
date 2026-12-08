// Lý thuyết bậc thang (thầy chốt 06/12/2026, PR #134): đọc và soát các file ly-thuyet/<mã bài>.js.
// Dùng cho scripts/build-app.mjs (build dừng nếu file có lỗi), scripts/kiem-ly-thuyet.mjs và tests/ly-thuyet.test.mjs.
// Cú pháp: docs/ly-thuyet-bac-thang/cu-phap.md. Bộ máy chạy: client/bac-thang.js.
import { readdirSync } from 'node:fs';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { hinhHocFields } from '../lib/hinhhoc.js';
import { hinhHoc } from '../client/hinhhoc.js';

export const LY_DIR = fileURLToPath(new URL('../ly-thuyet/', import.meta.url));
export const QUA = ['tao', 'dau', 'cherry', 'chuoi', 'cam', 'nho', 'le', 'dua'];
export const MAT = ['chao', 'khen', 'y-tuong', 'suy-nghi', 'dong-vien', 'vui', 'ngac-nhien', 'buon-tiec', 'co-len', 'an-mung', 'chi-tay', 'thi-tham', 'doc-sach', 'hoi-hop', 'tam-biet'];
export const LOAI = ['the', 'gio', 'lac', 'mau', 'ghep', 'dong', 'chon', 'up', 'bang', 'meo', 'cau', 'xep', 'cap', 'cmxem', 'viet', 'xong'];

// Soát chữ: $ phải chẵn, không dùng lệnh LaTeX (dấu \), biểu tượng :…: phải có thật
function chu(s, noi, loi) {
  if (typeof s !== 'string') { loi.push(`${noi}: phải là chữ`); return; }
  if ((s.match(/\$/g) || []).length % 2) loi.push(`${noi}: số dấu $ lẻ (thiếu dấu đóng chữ toán): ${s}`);
  if (s.includes('\\')) loi.push(`${noi}: có dấu \\ (file lý thuyết không dùng lệnh LaTeX, gõ thẳng kí hiệu ∈ ∉ ℕ …): ${s}`);
  for (const m of s.matchAll(/:([a-z]+):/g)) if (!QUA.includes(m[1]) && !/^\d/.test(m[1])) loi.push(`${noi}: không có biểu tượng :${m[1]}: (có: ${QUA.join(', ')})`);
  if ((s.match(/\[\[/g) || []).length !== (s.match(/\]\]/g) || []).length) loi.push(`${noi}: [[ và ]] không khớp`);
}
const viTri = (k, n) => Number.isInteger(k) && k >= 0 && k < n;
const ptV = p => { const m = /^:(\w+):$/.exec(p); return m ? m[1] : String(p); };

function soatMan(T, s, noi, loi, laDe = false) {
  if (!s || typeof s !== 'object') { loi.push(`${noi}: không phải màn`); return; }
  if (!s.ten) loi.push(`${noi}: thiếu ten (tên màn, hiện trong bảng chỗ vướng)`);
  if (s.nhip != null && !viTri(s.nhip, (T.nhip || []).length)) loi.push(`${noi}: nhip ${s.nhip} ngoài khoảng 0…${(T.nhip || []).length - 1}`);
  if (s.can && !(T.can && T.can[s.can])) loi.push(`${noi}: căn cứ "${s.can}" chưa có trong can`);
  if (s.luot != null) {
    if (typeof s.luot !== 'string' || !s.luot.trim()) loi.push(`${noi}: luot phải là tên lượt (chữ ngắn)`);
    if (laDe) loi.push(`${noi}: câu dễ hơn không mở lượt mới`);
    if ((s.lam || {}).loai === 'xong') loi.push(`${noi}: màn xong không mở lượt`);
  }
  if (s.soTay && !(T.the && T.the[s.soTay])) loi.push(`${noi}: soTay "${s.soTay}" chưa có trong the`);
  for (const k of ['dai', 'daiSau']) if (s[k]) for (const [kk, v] of Object.entries(s[k])) {
    if (!(T.dai || []).some(d => d[0] === kk)) loi.push(`${noi}: ${k}.${kk} không có trong dai`);
    chu(v, `${noi} ${k}.${kk}`, loi);
  }
  (s.noi || []).forEach(([mat, h], j) => { if (!MAT.includes(mat)) loi.push(`${noi} noi[${j}]: không có nét mặt "${mat}"`); chu(h, `${noi} noi[${j}]`, loi); });
  const B = s.lam || { loai: 'the' }, tap = k => { if (!(T.tap && T.tap[k])) { loi.push(`${noi}: tập "${k}" chưa có trong tap`); return null; } return T.tap[k].pt.map(ptV); };
  if (!LOAI.includes(B.loai)) { loi.push(`${noi}: loại màn "${B.loai}" không có (có: ${LOAI.join(', ')})`); return; }
  if (B.bac != null && ![1, 2, 3].includes(B.bac)) loi.push(`${noi}: bac phải là 1, 2 hoặc 3`);
  for (const k of ['xong', 'hoi', 'giai', 'nut']) if (B[k] != null) chu(B[k], `${noi} ${k}`, loi);
  const L = B.loai;
  if (L === 'the') { if (!(T.the && T.the[B.the])) loi.push(`${noi}: thẻ "${B.the}" chưa có trong the`); if (B.hop) tap(B.hop); }
  if (L === 'gio') {
    for (const k of [...(B.qua || []), ...(B.dung || [])]) if (!QUA.includes(k)) loi.push(`${noi}: "${k}" không phải biểu tượng quả`);
    if (!(B.dung || []).length || (B.dung || []).some(k => !(B.qua || []).includes(k))) loi.push(`${noi}: dung phải là các thứ có trong qua`);
    for (const k of (B.qua || []).filter(k => !(B.dung || []).includes(k))) if (!(B.nhac && B.nhac[k])) loi.push(`${noi}: thiếu nhac cho "${k}" (thứ nhặt nhầm)`);
  }
  if (L === 'lac') (B.nhom || []).forEach((g, j) => {
    if (!viTri(g.la, (g.pt || []).length)) loi.push(`${noi} nhom[${j}]: la ngoài khoảng`);
    chu(g.tieu, `${noi} nhom[${j}].tieu`, loi); chu(g.vi, `${noi} nhom[${j}].vi`, loi); (g.pt || []).forEach(p => chu(String(p), `${noi} nhom[${j}].pt`, loi));
  });
  if (L === 'mau') {
    const pt = B.tap ? tap(B.tap) : null;
    if (!(B.buoc || []).length) loi.push(`${noi}: thiếu buoc`);
    (B.buoc || []).forEach((b, j) => {
      chu(b.loi, `${noi} buoc[${j}].loi`, loi);
      if (b.soi != null) { if (!pt) loi.push(`${noi} buoc[${j}]: soi cần lam.tap`); }
      else chu(b.hien || '', `${noi} buoc[${j}].hien`, loi);
    });
  }
  if (L === 'ghep') {
    if (!(B.can || []).length || B.can.some(x => !(B.kho || []).includes(x))) loi.push(`${noi}: can phải là các thứ có trong kho`);
    for (const x of (B.kho || []).filter(x => !(B.can || []).includes(x))) if (!(B.nhac && B.nhac[x])) loi.push(`${noi}: thiếu nhac cho "${x}"`);
  }
  if (L === 'dong') {
    const pt = B.tap ? tap(B.tap) : null;
    if (!(B.dong || []).length) loi.push(`${noi}: thiếu dong`);
    (B.dong || []).forEach((r, j) => {
      const n = `${noi} dong[${j}]`;
      if (!viTri(r.dung, (r.chon || []).length)) loi.push(`${n}: dung ngoài khoảng`);
      [r.trai, r.vi, ...(r.chon || [])].forEach(x => chu(x, n, loi)); if (r.phai) chu(r.phai, n, loi);
      if (r.soi != null && !pt) loi.push(`${n}: soi cần lam.tap`);
    });
    if (B.mau) { chu(B.mau.hien, `${noi} mau.hien`, loi); chu(B.mau.loi, `${noi} mau.loi`, loi); if (B.mau.nut) chu(B.mau.nut, `${noi} mau.nut`, loi); if (pt && !pt.includes(String(B.mau.v))) loi.push(`${noi}: mau.v "${B.mau.v}" không có trong tập`); }
  }
  if (L === 'chon') {
    const pa = B.pa || [];
    if (pa.length < 2) loi.push(`${noi}: cần ít nhất 2 phương án`);
    if (pa.filter(x => x.dung).length !== 1) loi.push(`${noi}: phải có đúng một phương án dung: true`);
    pa.forEach((x, j) => { chu(x.h, `${noi} pa[${j}].h`, loi); chu(x.vi, `${noi} pa[${j}].vi`, loi); });
    if (!B.giai) loi.push(`${noi}: thiếu giai (lời giải khi em sai 2 lần)`);
    if (B.de) { if (laDe) loi.push(`${noi}: câu dễ hơn không được có câu dễ hơn nữa`); else soatMan(T, B.de, `${noi} (câu dễ hơn)`, loi, true); }
  }
  if (L === 'up') {
    if (B.mat && !(T.the && T.the[B.mat])) loi.push(`${noi}: mat "${B.mat}" chưa có trong the`);
    let n = 0;
    (B.doan || []).forEach((p, j) => { if (typeof p === 'string') chu(p, `${noi} doan[${j}]`, loi); else { n++; if (!viTri(p.dung, (p.chon || []).length)) loi.push(`${noi} doan[${j}]: dung ngoài khoảng`); (p.chon || []).forEach(x => chu(x, `${noi} doan[${j}]`, loi)); } });
    if (!n) loi.push(`${noi}: thẻ úp cần ít nhất một chỗ trống`);
  }
  if (L === 'bang') {
    const so = String(B.so ?? '');
    if (!/^\d{1,12}$/.test(so)) loi.push(`${noi}: so phải là dãy chữ số liền (1–12 chữ số), ví dụ '2036500'`);
    if (!B.xep && !(B.tim || []).length) loi.push(`${noi}: bảng cần xep: true hoặc tim (để em có việc làm)`);
    (B.tim || []).forEach((m, j) => {
      if (!viTri(m.o, so.length)) loi.push(`${noi} tim[${j}]: o phải là vị trí hàng có chữ số (0 là hàng đơn vị, nhỏ hơn ${so.length})`);
      for (const k of ['hoi', 'vi']) if (m[k] != null) chu(m[k], `${noi} tim[${j}].${k}`, loi);
    });
    for (const k of ['nhac', 'xepXong']) if (B[k] != null) chu(B[k], `${noi} ${k}`, loi);
  }
  if (L === 'xong' && laDe) loi.push(`${noi}: câu dễ hơn không là màn xong`);
  // Kiểu gọn (thầy chốt 08/12/2026)
  if (L === 'meo') { chu(B.meo, `${noi} meo`, loi); if (B.vd != null) chu(B.vd, `${noi} vd`, loi); }
  const gonCtx = ['cau', 'xep', 'cmxem', 'viet'].includes(L);
  if (gonCtx && B.bc) { (B.bc.biet || []).forEach(x => chu(x, `${noi} biết`, loi)); if (B.bc.can) chu(B.bc.can, `${noi} cần`, loi); }
  if (L === 'viet') (B.dong || []).forEach((d, j) => { if (!d.k || (d.kn || []).length < 1 || (d.l && (d.ln || []).length < 1)) loi.push(`${noi} dòng ${j + 1}: thiếu khẳng định/lý do nhiễu`); [d.k, d.l, ...(d.kn || []), ...(d.ln || [])].filter(Boolean).forEach(x => chu(x, `${noi} dòng ${j + 1}`, loi)); });
  if (gonCtx && B.hinh != null && !(T.hinh && T.hinh[B.hinh])) loi.push(`${noi}: hình "${B.hinh}" chưa vẽ được`);
  if (gonCtx && B.de != null) chu(B.de, `${noi} đề`, loi);
  if (gonCtx && B.cm != null) (B.cm || []).forEach((d, j) => { if (!Array.isArray(d) || typeof d[0] !== 'string') loi.push(`${noi} dòng ${j + 1}: phải là [khẳng định, lý do]`); else { chu(d[0], `${noi} dòng ${j + 1}`, loi); if (d[1]) chu(d[1], `${noi} dòng ${j + 1} lý do`, loi); } });
  if (L === 'cmxem' && !(B.cm || []).length) loi.push(`${noi}: mẫu chứng minh chưa có dòng nào`);
  if (['cau', 'xep', 'cap'].includes(L)) { if (!B.hoi) loi.push(`${noi}: thiếu câu hỏi`); if (B.vi != null) chu(B.vi, `${noi} lý do`, loi); }
  if (L === 'cau') {
    if (!Array.isArray(B.pa) || B.pa.length < 2 || B.pa.length > 4) loi.push(`${noi}: cần 2–4 đáp án (đáp án đúng ghi đầu tiên)`);
    (B.pa || []).forEach(h => chu(h, `${noi} đáp án`, loi));
    if (new Set(B.pa || []).size !== (B.pa || []).length) loi.push(`${noi}: có hai đáp án giống nhau`);
  }
  if (L === 'xep') {
    const kho = (B.kho || []).map(String), dap = (B.xep || []).map(String);
    if (kho.length < 2) loi.push(`${noi}: kho cần ít nhất 2 thẻ`);
    if (!dap.length) loi.push(`${noi}: thiếu xep (đáp án)`);
    const con = kho.slice(); for (const x of dap) { const j = con.indexOf(x); if (j < 0) loi.push(`${noi}: "${x}" trong đáp án không có (đủ) trong kho`); else con.splice(j, 1); }
    kho.forEach(x => chu(x, `${noi} kho`, loi));
  }
  if (L === 'cap') {
    if (!Array.isArray(B.cap) || B.cap.length < 2 || B.cap.length > 5) loi.push(`${noi}: nối cặp cần 2–5 cặp`);
    (B.cap || []).forEach((c, j) => { if (!Array.isArray(c) || c.length !== 2) loi.push(`${noi} cặp ${j + 1}: phải là [trái, phải]`); else c.forEach(x => chu(String(x), `${noi} cặp ${j + 1}`, loi)); });
  }
}

/* Kiểu gọn (thầy chốt 08/12/2026, tối giản như Duolingo): trạm viết gọn
   gon: [{ luot: 'Tên lượt', meo: 'một câu mẹo', vd: 'một ví dụ', cau: [[câu hỏi, đáp án, lý do], …] }, …]
   đáp án: mảng 2–4 phương án (đúng ghi đầu, máy tự đảo) | { xep: [đáp án], kho: [các thẻ], ten, thuTu } | { cap: [[trái, phải], …] }.
   Mở rộng thành man (màn Mẹo mở lượt, mỗi câu một màn, màn xong), nhip là tên các lượt, Mẹo vào Sổ tay. */
const ngan = s => { const t = String(s || '').replace(/\$|\*\*|:[a-z]+:/g, ''); return t.length > 42 ? t.slice(0, 40) + '…' : t; };
/* Bài chứng minh (thầy duyệt làm thử 08/12/2026, Toán 7 Bài 14 c.g.c): lượt có hinh (tham số hình mẫu hinh-hoc), de (đề),
   cm: [[khẳng định, lý do, [lý do nhiễu], giải thích khi sai], …] (dòng không có lý do như "AD là cạnh chung" thì để ''), nhieu: [dòng nhiễu].
   Trong cau, chuỗi là câu máy tự sinh từ cm: 'mau' (Cherry giải mẫu từng dòng), 'lydo:k' (vì sao dòng k), 'thieu:k' (dòng k bị che),
   'sai:k' (dòng k bị thay lý do sai, em tìm dòng sai), 'xep' (xếp cả bài, thêm một dòng nhiễu). k đếm từ 1.
   Câu tự soạn [hỏi, đáp án, lý do, { hinh: true, de: true }] thì thêm hình, đề của lượt nếu cần. */
const TRUONG_HOP = ['c.g.c', 'c.c.c', 'g.c.g'];
const LY_DO_CHUNG = ['cạnh chung', 'hai góc đối đỉnh', 'hai cạnh tương ứng', 'hai góc tương ứng', 'tia phân giác', 'trung điểm'];
const dongCm = d => d[1] ? `${d[0]} (${d[1]})` : d[0];
const laTH = x => TRUONG_HOP.includes(String(x || '').toLowerCase());
const duyNhat = a => [...new Set(a.filter(Boolean))];
// Lý do nhiễu: ưu tiên lý do của các dòng khác trong cùng bài (cùng ngữ cảnh, em phải nhìn hình mới loại được)
function lyDoNhieu(cm, k) {
  const d = cm[k];
  if (Array.isArray(d[2]) && d[2].length) return d[2].slice(0, 2);
  if (laTH(d[1])) return TRUONG_HOP.filter(x => x !== String(d[1]).toLowerCase()).slice(0, 2);
  const cung = duyNhat(cm.map(x => x[1]).filter(x => x && !laTH(x) && x !== d[1]));
  const chung = LY_DO_CHUNG.filter(x => x !== d[1] && !cung.includes(x) && !String(d[1]).includes(x));
  return [...cung, ...chung.slice(k % 2)].slice(0, 2);
}
// Khẳng định nhiễu cho dòng k khi ghép bài: điều chưa biết (nhieu), điều cần chứng minh, các dòng chưa tới lượt
function khNhieu(l, cm, k, t) {
  const sau = cm.slice(Math.max(k + 1, t)).map(x => x[0]);
  const can = l.can && l.can !== cm[k][0] && k < cm.length - 1 ? [l.can] : [];
  const ds = duyNhat([...(l.nhieu || []), ...can, ...sau]).filter(x => x !== cm[k][0]);
  return [0, 1].map(i => ds[(k + i) % ds.length]).filter((x, i, a) => x && a.indexOf(x) === i);
}
function cauCm(l, spec, ctx, loi) {
  const cm = l.cm || [], [kieu, so] = String(spec).split(':'), k = +so - 1, d = cm[k];
  const t = cm.findIndex(x => laTH(x[1])), cap = t > 0 ? cm.slice(0, t) : [];
  const can = (dk, m) => { if (!dk) loi.push(`lượt "${l.luot}": ${m}`); return dk; };
  if (kieu === 'mau') return can(cm.length, "'mau' cần cm") && { loai: 'cmxem', ...ctx, de: l.de, nghi: l.nghi, cm };
  if (kieu === 'xep') return can(cm.length, "'xep' cần cm") && { loai: 'xep', dong: true, ...ctx, hoi: 'Xếp các dòng chứng minh theo đúng thứ tự', xep: cm.map(dongCm), kho: [...cm.map(dongCm), ...(l.nhieu || []).slice(0, 1)], vi: (l.nhieu || [])[0] ? `Dòng “${l.nhieu[0]}” chưa có lý do, không dùng.` : undefined };
  if (kieu === 'tg') {
    if (!can(l.can && Array.isArray(l.tg) && (l.tgNhieu || []).length, "'tg' cần can, tg [tam giác 1, tam giác 2], tgNhieu")) return null;
    return { loai: 'cau', ...ctx, hoi: `Muốn có ${l.can}, ta xét hai tam giác nào?`, pa: [l.tg.join(' và '), ...l.tgNhieu.slice(0, 2)], vi: l.tgVi || `Hai tam giác chứa hai vế của ${l.can}: ${l.tg.join(' và ')}.` };
  }
  if (kieu === 'cap') {
    if (!can(cap.length >= 2 && (l.nhieu || []).length, "'cap' cần cm có dòng lý do c.g.c (c.c.c, g.c.g) và nhieu")) return null;
    const bay = l.can && l.can !== cm[t][0] ? [l.can] : [];
    const kho = duyNhat([...cap.map(x => x[0]), ...l.nhieu.slice(0, 2), ...bay]);
    return { loai: 'xep', dong: true, tapHop: true, ...ctx, hoi: `Chọn ${cap.length} cặp bằng nhau đã biết`, xep: cap.map(x => x[0]), kho,
      vi: [bay.length ? `${l.can} là điều cần chứng minh, chưa được dùng.` : '', `${l.nhieu.slice(0, 2).join(', ')}: chưa biết.`].filter(Boolean).join(' ') };
  }
  if (kieu === 'th') {
    if (!can(t > 0, "'th' cần dòng lý do c.g.c (c.c.c, g.c.g)")) return null;
    return { loai: 'cau', ...ctx, cm: cap, hoi: `Vậy ${cm[t][0]} theo trường hợp nào?`, pa: [cm[t][1], ...lyDoNhieu(cm, t)], vi: cm[t][3] };
  }
  if (kieu === 'viet') {
    if (!can(cm.length >= 2, "'viet' cần cm")) return null;
    return { loai: 'viet', ...ctx, hoi: 'Tự viết bài chứng minh', dong: cm.map((x, j) => ({ k: x[0], kn: khNhieu(l, cm, j, t), ...(x[1] ? { l: x[1], ln: lyDoNhieu(cm, j) } : {}) })) };
  }
  if (!can(d, `'${spec}': không có dòng ${so}`)) return null;
  if (kieu === 'lydo') return can(d[1], `'${spec}': dòng ${so} không có lý do`) && { loai: 'cau', ...ctx, hoi: `Vì sao ${d[0]}?`, pa: [d[1], ...lyDoNhieu(cm, k)], vi: d[3] };
  if (kieu === 'thieu') return can((l.nhieu || []).length, `'${spec}': cần nhieu (dòng nhiễu)`) && { loai: 'cau', ...ctx, cm: cm.map((x, j) => j === k ? [x[0], x[1], 'thieu'] : x), hoi: `Dòng ${so} là`, pa: [d[0], ...l.nhieu.slice(0, 2)], vi: d[3] || (d[1] ? `${d[0]} (${d[1]}).` : undefined) };
  if (kieu === 'sai') {
    if (!can(d[1], `'${spec}': dòng ${so} không có lý do để thay`)) return null;
    const r = lyDoNhieu(cm, k)[0], khac = cm.map((_, j) => j).filter(j => j !== k).slice(0, 2);
    return { loai: 'cau', ...ctx, cm: cm.map((x, j) => j === k ? [x[0], r] : x), hoi: 'Dòng nào sai?', pa: [`Dòng ${so}`, ...khac.map(j => `Dòng ${j + 1}`)], vi: `${d[0]} vì ${d[1]}, không phải vì ${r}.` };
  }
  loi.push(`lượt "${l.luot}": không hiểu câu '${spec}' (có: mau, tg, cap, lydo:k, th, thieu:k, viet, sai:k, xep)`);
  return null;
}
function veHinh(src, loi, noi) {
  const e = [], p = hinhHocFields(src, m => e.push(m));
  if (e.length) { loi.push(...e.map(m => `${noi}: ${m}`)); return ''; }
  return hinhHoc(p);
}
export function moRongGon(T) {
  if (!T || !Array.isArray(T.gon)) return T;
  const the = { ...(T.the || {}) }, man = [], hinh = {}, loi = [];
  T.gon.forEach((l, k) => {
    const kk = 'meo' + (k + 1), dau = man.length;
    if (l.hinh) { const v = veHinh(l.hinh, loi, `lượt "${l.luot}" hình`); if (v) hinh['h' + (k + 1)] = v; }
    const bc = l.biet || l.can ? { biet: l.biet || [], can: l.can } : undefined;
    const ctx = { hinh: l.hinh ? 'h' + (k + 1) : undefined, ...(bc ? { bc } : { de: l.de }) };
    if (l.meo) {
      the[kk] = { nhan: 'Mẹo', tieu: l.luot, loi: [l.meo, ...(l.vd ? [l.vd] : [])] };
      man.push({ ten: 'Mẹo: ' + l.luot, soTay: kk, lam: { loai: 'meo', meo: l.meo, vd: l.vd } });
    }
    (l.cau || []).forEach((c, j) => {
      if (typeof c === 'string') { const lam = cauCm(l, c, ctx, loi); if (lam) man.push({ ten: `Câu ${k + 1}.${j + 1}: ${c}`, lam }); return; }
      const [hoi, dap, vi, them] = Array.isArray(c) ? c : [], ten = `Câu ${k + 1}.${j + 1}: ${ngan(hoi)}`;
      const lam = Array.isArray(dap) ? { loai: 'cau', hoi, pa: dap, vi }
        : dap && dap.cap ? { loai: 'cap', hoi, cap: dap.cap, vi }
        : dap && dap.xep ? { loai: 'xep', hoi, ...dap, vi } : { loai: 'cau', hoi, pa: [], vi };
      if (them && them.hinh) lam.hinh = ctx.hinh;
      if (them && them.de) { if (ctx.bc) lam.bc = ctx.bc; else lam.de = ctx.de; }
      man.push({ ten, lam });
    });
    if (man.length > dau) man[dau].luot = l.luot; else loi.push(`lượt "${l.luot}": chưa có màn nào`);
  });
  man.push({ ten: 'Xong phần học', noi: [['khen', T.xong || 'Xong phần học rồi! Giờ cậu làm câu lấy sao nhé.']], lam: { loai: 'xong' } });
  const { gon, xong, ...r } = T, ra = { ...r, kieu: 'gon', nhip: T.gon.map(l => l.luot), the, man };
  if (Object.keys(hinh).length) ra.hinh = hinh;
  Object.defineProperty(ra, 'loiGon', { value: loi, enumerable: false });
  return ra;
}

// Số lần em trả lời trong một màn (chọn, ghép, điền một chỗ trống); bấm "Bước tiếp" ở màn mẫu không tính.
// Thầy chốt 07/12/2026: mỗi lượt khoảng 10 lần trả lời. Câu dễ hơn (de) chỉ hiện khi em sai nên không tính.
export function soTraLoi(s) {
  const l = (s && s.lam) || {};
  switch (l.loai) {
    case 'gio': return (l.dung || []).length;
    case 'lac': return (l.nhom || []).length;
    case 'ghep': return (l.can || []).length;
    case 'dong': return (l.dong || []).length;
    case 'chon': return 1;
    case 'up': return (l.doan || []).filter(x => x && typeof x === 'object').length;
    case 'cau': return 1;
    case 'xep': return (l.xep || []).length;
    case 'cap': return (l.cap || []).length;
    case 'viet': return (l.dong || []).reduce((n, d) => n + 1 + (d.l ? 1 : 0), 0);
    case 'bang': return (l.xep ? String(l.so || '').length : 0) + (l.tim || []).length;
    default: return 0;
  }
}

// Các lượt của một trạm: [{ten, n (số màn, không tính màn xong), tl (số lần trả lời)}]
export function cacLuot(man) {
  const ra = [];
  for (const s of man) { if ((s.lam || {}).loai === 'xong') break; if (s.luot) ra.push({ ten: s.luot, n: 0, tl: 0 }); if (ra.length) { ra.at(-1).n++; ra.at(-1).tl += soTraLoi(s); } }
  return ra;
}

// Soát một file đã nạp. ten: tên file không đuôi (phải trùng mã bài). Trả về danh sách lỗi (rỗng là đạt).
export function soatLy(d, ten) {
  const loi = [];
  if (!d || typeof d !== 'object') return [`${ten}: không có export default`];
  if (d.bai !== ten) loi.push(`${ten}: bai "${d.bai}" phải trùng tên file`);
  if (typeof d.hocsinh !== 'boolean') loi.push(`${ten}: thiếu hocsinh (true: học sinh thấy; false: chỉ thầy thấy)`);
  const ks = Object.keys(d.trams || {});
  if (!ks.length) loi.push(`${ten}: chưa có trạm nào trong trams`);
  for (const k of ks) {
    const T = d.trams[k], noi = `${ten} trạm ${k}`;
    if (!/^[1-9]\d*$/.test(k)) { loi.push(`${noi}: số trạm phải là 1, 2, 3…`); continue; }
    if (!T.ten) loi.push(`${noi}: thiếu ten`);
    if (!Array.isArray(T.nhip) || !T.nhip.length) loi.push(`${noi}: thiếu nhip (tên các nhịp trên thanh trên)`);
    for (const [kk, n] of Object.entries(T.the || {})) { chu(n.tieu, `${noi} the.${kk}.tieu`, loi); (n.loi || []).forEach(p => chu(p, `${noi} the.${kk}.loi`, loi)); if (n.sgk) chu(n.sgk, `${noi} the.${kk}.sgk`, loi); }
    for (const [kk, s] of Object.entries(T.tap || {})) if (!s.ten || !(s.pt || []).length) loi.push(`${noi} tap.${kk}: cần ten và pt`);
    for (const [kk, c] of Object.entries(T.can || {})) chu(c, `${noi} can.${kk}`, loi);
    (T.loiGon || []).forEach(m => loi.push(`${noi} ${m}`));
    const man = T.man || [];
    if (!man.length) loi.push(`${noi}: chưa có màn nào`);
    man.forEach((s, j) => soatMan(T, s, `${noi} màn ${j + 1}`, loi));
    if (man.length && (man.at(-1).lam || {}).loai !== 'xong') loi.push(`${noi}: màn cuối phải là loai: 'xong' (nút vào câu lấy sao)`);
    if (man.slice(0, -1).some(s => (s.lam || {}).loai === 'xong')) loi.push(`${noi}: chỉ màn cuối là loai: 'xong'`);
    // Lượt ngắn (07/12/2026): có lượt thì màn đầu phải mở lượt; mỗi lượt ít nhất 2 màn
    if (man.some(s => s.luot)) {
      if (!man[0].luot) loi.push(`${noi}: trạm có lượt thì màn 1 phải có luot (tên lượt đầu)`);
      cacLuot(man).forEach(l => { if (l.n < 2) loi.push(`${noi}: lượt "${l.ten}" chỉ có ${l.n} màn (cần ít nhất 2)`); });
    }
  }
  return loi;
}

// Nạp mọi file ly-thuyet/*.js; có lỗi thì ném lỗi (build dừng). Trả về [{bai, hocsinh, trams}]
export async function docLyThuyet({ nem = true } = {}) {
  let tep = [];
  try { tep = readdirSync(LY_DIR).filter(f => /^[\w-]+\.js$/.test(f)).sort(); } catch { return []; }
  const ra = [], loi = [];
  for (const f of tep) {
    const ten = f.slice(0, -3), d = (await import(pathToFileURL(LY_DIR + f).href)).default;
    if (d && d.trams) for (const k of Object.keys(d.trams)) d.trams[k] = moRongGon(d.trams[k]);
    const l = soatLy(d, ten);
    loi.push(...l);
    if (!l.length) ra.push(d);
  }
  if (loi.length && nem) throw new Error('File lý thuyết có lỗi:\n- ' + loi.join('\n- '));
  return nem ? ra : { ra, loi };
}

// Cảnh báo (không chặn build): các chỗ hay sót khi soạn, rút từ Bài 1 Toán 6 (06/12/2026).
// Dùng trong scripts/kiem-ly-thuyet.mjs để soát bài Gemini soạn (docs/ly-thuyet-bac-thang/ke-hoach-gemini.md).
const tron = s => String(s || '').replace(/\$|\*\*|\[\[|\]\]|:[a-z]+:/g, '').replace(/@ten/g, 'Bình');
export const LOI_DAI = 110; // lời Cherry dài hơn: dễ quá 2 dòng trên điện thoại
export function canhBaoLy(d, ten, texTram = null) {
  const cb = [];
  if (!d || !d.trams) return cb;
  for (const [k, T] of Object.entries(d.trams)) {
    const noi = `${ten} trạm ${k}`, man = T.man || [], cuoi = (T.nhip || []).length - 1;
    if (texTram && texTram[k - 1] && T.ten !== texTram[k - 1]) cb.push(`${noi}: tên "${T.ten}" khác tên trạm trong .tex "${texTram[k - 1]}"`);
    const lu = cacLuot(man);
    if (lu.length) {
      for (const l of lu) {
        if (l.n > 5 && T.kieu !== 'gon') cb.push(`${noi}: lượt "${l.ten}" có ${l.n} màn, dài quá (lượt 2–3 phút: nên 3–5 màn)`);
        if (l.tl < 8) cb.push(`${noi}: lượt "${l.ten}" em chỉ trả lời ${l.tl} lần, ngắn quá (thầy chốt khoảng 10 lần mỗi lượt)`);
        if (l.tl > 14) cb.push(`${noi}: lượt "${l.ten}" em trả lời ${l.tl} lần, dài quá (thầy chốt khoảng 10 lần mỗi lượt)`);
        if (l.ten.length > 14) cb.push(`${noi}: tên lượt "${l.ten}" dài, thanh trên cùng có thể bị cắt (nên ≤ 14 kí tự)`);
      }
    } else {
      if (man.length > 16) cb.push(`${noi}: ${man.length} màn, dài quá (nên 10–15)`);
      if (man.length && man.length < 8) cb.push(`${noi}: ${man.length} màn, có thể thiếu bậc (nên 10–15)`);
    }
    const tuLam = man.filter(s => s.nhip === cuoi && (s.lam || {}).loai === 'chon');
    if (tuLam.length > 1) cb.push(`${noi}: nhịp cuối có ${tuLam.length} câu tự làm, thầy chốt chỉ 1 câu (câu lấy sao làm phần còn lại)`);
    if (T.kieu !== 'gon' && !man.some(s => (s.lam || {}).loai === 'up')) cb.push(`${noi}: chưa có thẻ úp cuối trạm (loai: 'up')`);
    man.forEach((s, j) => {
      const m = `${noi} màn ${j + 1} (${s.ten || '?'})`, L = s.lam || {};
      for (const [, h] of s.noi || []) if (tron(h).length > LOI_DAI) cb.push(`${m}: lời Cherry ${tron(h).length} kí tự, nên ≤ ${LOI_DAI} (≤ 2 dòng)`);
      if (L.loai === 'chon' && L.chac) {
        if (!L.nhan) cb.push(`${m}: câu tự làm thiếu nhan (tên ý, để màn cuối nhắc ôn)`);
        if (!L.de) cb.push(`${m}: câu tự làm chưa có de (câu dễ hơn khi em sai)`);
      }
    });
  }
  return cb;
}
// Tên các trạm trong file .tex của bài (theo thứ tự), để đối chiếu với file lý thuyết
export function tenTramTex(texSrc) {
  return [...String(texSrc).matchAll(/\\begin\{tram\}\{([^}]*)\}/g)].map(m => m[1].trim());
}
