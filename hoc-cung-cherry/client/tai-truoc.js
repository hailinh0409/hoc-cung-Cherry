/* ---------- Tải trước phần sắp học (thầy Linh chốt 01/12/2026) ----------
   Tận dụng màn giới thiệu (trạm, bài, đề Ôn tập, trận Thi đấu) để tải trước mọi thứ cần cho phần sắp học;
   tải xong mới cho bắt đầu, để hình và công thức hiện ngay, không khựng giữa chừng.
   - gomNguon: gom hình TikZ đã dịch (/hinh/<hash>, cả khung hình từng bước), ảnh đời sống \anh, công thức $…$ \[…\].
   - taiTruoc: tải hình/ảnh (new Image → sw.js nhớ đệm), làm ấm MathJax (typeset ngầm một lần trong phần tử ẩn để
     MathJax tải đủ phần phông cần dùng), chờ phông LM Sans 400/700 và Nunito 600/800 (màn bản đồ). Có hạn giờ (TT_HAN): hết giờ hay lỗi mạng
     vẫn cho bắt đầu, không bao giờ khóa học sinh. Thứ đã tải trong phiên thì bỏ qua, nên vào lần hai gần như tức thì.
   - Bản artifact: hình, ảnh, phông đã nhúng (data:) nên chỉ còn làm ấm MathJax; không fetch gì nên không treo. */
import { HINHBUOC, parseHinhBuoc } from '../lib/latex.js';

export const TT_HAN = 8000;
const TT_TIKZ = /\\begin\{tikzpicture\}[\s\S]*?\\end\{tikzpicture\}/g;
const TT_MATH = /\\\[[\s\S]*?\\\]|\$\$[\s\S]*?\$\$|\\\([\s\S]*?\\\)|\$(?:\\.|[^$\\])+\$/g;
const TT_BO = new Set(['params', 'raw', 'key', 'tid', 'id']); // tham số %@, khuôn gốc của câu đã sinh số, mã
// Câu có tham số chưa sinh số: thay {{a}}, {{2*a+b}}… bằng số mẫu để công thức vẫn đúng cú pháp TeX
const ttKhuon = s => s.replace(/\{\{[^{}]*\}\}/g, '2');
const ttBoChuThich = c => c.replace(/(^|[^\\])%.*$/gm, '$1');

/* Gom nguồn của phần sắp học. nguon: bất kì (mảng trạm, đoạn chat, câu hỏi…); figs: bảng mã TikZ → hash (FIGS).
   Trả về { hinh: [hash], anh: [đường dẫn ảnh], ct: [công thức], chu: [đoạn chữ có công thức] }, không trùng.
   chu: cả đoạn chữ, vì lúc hiện app cắt/đổi công thức theo ngữ cảnh (brOut, mathBreak, noiCT ở client/app.js): công thức
   dài bị cắt thành nhiều mảnh, công thức sau "biểu thức:" thành công thức riêng dòng. Vẽ trước phải vẽ đúng các mảnh đó. */
export function gomNguon(nguon, figs = {}) {
  const hinh = new Set(), anh = new Set(), ct = new Set(), chu = new Set(), seen = new Set();
  const fig = code => { const h = figs[code] || figs[ttBoChuThich(code)]; if (h) hinh.add(h); };
  const str = s => {
    if (!s || typeof s !== 'string') return;
    for (const m of s.matchAll(HINHBUOC)) {
      try { for (const f of parseHinhBuoc(m[1]).frames) fig(f); } catch (e) { /* hình từng bước lỗi: bỏ qua */ }
    }
    for (const m of s.matchAll(TT_TIKZ)) fig(m[0]);
    const bo = s.replace(TT_TIKZ, ' ');
    let co = false;
    for (const m of bo.matchAll(TT_MATH)) { ct.add(ttKhuon(m[0])); co = true; }
    if (co) chu.add(ttKhuon(bo));
  };
  const walk = (x, inMau) => {
    if (typeof x === 'string') return inMau && /[\\^_]/.test(x) && !x.includes('$') ? ct.add('$' + ttKhuon(x) + '$') : str(x);
    if (!x || typeof x !== 'object' || seen.has(x)) return;
    seen.add(x);
    if (Array.isArray(x)) return x.forEach(v => walk(v, inMau));
    if (x.anh && typeof x.anh.src === 'string') anh.add(x.anh.src);
    for (const [k, v] of Object.entries(x)) {
      // hình mẫu (\hinhmau{…}{the=x^2…}): chữ trong tham số được vẽ thành công thức
      if (k === 'mau' && v && v.params && typeof v.params === 'object' && !Array.isArray(v.params)) walk(v.params, true);
      if (!TT_BO.has(k)) walk(v, inMau);
    }
  };
  walk(nguon, false);
  return { hinh: [...hinh], anh: [...anh], ct: [...ct], chu: [...chu] };
}

/* Phần sắp học của một trạm: mọi màn của trạm, mọi câu lấy sao (và các câu sẽ ra, đã sinh số nếu có);
   ke: trạm kế tiếp (tải ngầm, không chờ). */
export function nguonTram(t, i, sao = []) {
  const tr = t?.trams?.[i];
  if (!tr) return { chinh: [], ke: [] };
  const n = t.trams[i + 1];
  return { chinh: [tr.name, tr.goal, tr.chat, tr.qs, sao], ke: n ? [n.name, n.goal, n.chat, n.qs] : [] };
}

/* Tải trước, trả về Promise không bao giờ lỗi: { du: tải đủ, het: hết giờ, loi: số thứ không tải được }.
   o: { figs, han (ms), tienDo(0..1), tai(url) → Promise, lamAm(công thức[]) → Promise, phong() → Promise, url(loại, khóa) } */
const TT_DA = new Set(); // đã tải / đã làm ấm trong phiên này
export function taiTruoc(nguon, o = {}) {
  const g = gomNguon(nguon, o.figs || (typeof FIGS === 'object' && FIGS) || {});
  const url = o.url || ttUrl, tai = o.tai || ttTaiAnh, lamAm = o.lamAm || ttLamAm, phong = o.phong || ttPhong;
  // 7 nét mặt Cherry (client/art.js CHERRY_IMG, ảnh sẵn có): tải trước để màn theo bước đổi nét mặt không nháy (01/12/2026)
  const cherry = typeof CHERRY_IMG === 'object' && CHERRY_IMG ? Object.values(CHERRY_IMG) : [];
  const urls = [...g.hinh.map(h => url('hinh', h)), ...g.anh.map(s => url('anh', s)), ...cherry]
    .filter(u => u && !u.startsWith('data:') && !TT_DA.has(u));
  // o.chiHinh: chỉ tải hình, ảnh (trạm kế tải ngầm; thầy chốt 01/12/2026: bỏ làm ấm MathJax cho máy yếu đỡ nặng)
  const ct = o.chiHinh ? [] : g.ct.filter(c => !TT_DA.has('ct:' + c));
  const chu = o.chiHinh ? [] : g.chu.filter(c => !TT_DA.has('chu:' + c));
  const viec = [...urls.map(u => () => tai(u).then(() => TT_DA.add(u))),
    ...(ct.length || chu.length ? [() => lamAm(ct, chu).then(() => { ct.forEach(c => TT_DA.add('ct:' + c)); chu.forEach(c => TT_DA.add('chu:' + c)); })] : []),
    ...(o.chiHinh || TT_DA.has('phong') ? [] : [() => phong().then(() => TT_DA.add('phong'))])];
  const tong = viec.length;
  let xong = 0, loi = 0;
  const bao = () => { try { o.tienDo?.(tong ? xong / tong : 1); } catch (e) { /* bỏ qua */ } };
  bao();
  if (!tong) return Promise.resolve({ du: true, het: false, loi: 0 });
  // tối đa 6 việc cùng lúc (như trình duyệt mở tối đa 6 kết nối)
  let k = 0;
  const chay = () => k < viec.length ? Promise.resolve().then(viec[k++]).catch(() => { loi++; }).then(() => { xong++; bao(); return chay(); }) : Promise.resolve();
  const tatCa = Promise.all(Array.from({ length: Math.min(6, tong) }, chay)).then(() => ({ du: !loi, het: false, loi }));
  const han = o.han ?? TT_HAN;
  if (!(han > 0) || han === Infinity) return tatCa;
  let hen;
  const hetGio = new Promise(r => { hen = setTimeout(() => r({ du: false, het: true, loi: tong - xong }), han); });
  return Promise.race([tatCa, hetGio]).then(r => { clearTimeout(hen); return r; });
}

function ttUrl(loai, khoa) {
  if (loai === 'hinh') return typeof FIGDATA === 'object' && FIGDATA[khoa] ? '' : '/hinh/' + khoa; // artifact: hình đã nhúng
  return typeof chatPhotoSrc === 'function' ? chatPhotoSrc(khoa) : '/' + khoa;
}
function ttTaiAnh(u) {
  return new Promise((ok, no) => {
    const im = new Image();
    im.onload = () => (im.decode ? im.decode().catch(() => {}) : Promise.resolve()).then(ok);
    im.onerror = no;
    im.src = u;
  });
}
// Chờ MathJax nạp xong (CDN có thể chậm): hạn giờ chung của taiTruoc lo phần chờ quá lâu.
function ttChoMathJax() {
  const t0 = Date.now();
  return new Promise(ok => {
    const thu = () => window.__mjReady && window.MathJax && MathJax.typesetPromise ? ok(true) : Date.now() - t0 > 30000 ? ok(false) : setTimeout(thu, 100);
    thu();
  });
}
/* Đoạn chữ qua đúng các bước app làm lúc hiện (tex: cắt công thức dài, \\ thành xuống dòng; noiCT: đưa công thức
   lớn trong đề xuống dòng riêng), để mỗi mảnh công thức đã có sẵn khi câu hiện ra (12/12/2026: trước đây vẽ trước
   nguyên công thức, lúc hiện lại là các mảnh khác nên phải xin máy chủ, học sinh thấy mã LaTeX thô khoảng 0,5 giây). */
export function ttBanHien(s, f = typeof tex === 'function' ? tex : null, n = typeof noiCT === 'function' ? noiCT : null) {
  if (!f) return [];
  const o = [f(s)];
  if (n) { const d = n(s); if (d !== s) o.push(f(d)); }
  return o;
}
function ttLamAm(ct, chu = []) {
  if (typeof document === 'undefined') return Promise.resolve();
  return ttChoMathJax().then(san => {
    if (!san) throw new Error('MathJax chưa nạp');
    const box = document.createElement('div');
    box.setAttribute('aria-hidden', 'true');
    box.style.cssText = 'visibility:hidden;position:absolute;left:-9999px;top:0;width:360px;pointer-events:none';
    for (const c of ct) { const p = document.createElement('p'); p.textContent = c; box.appendChild(p); }
    for (const s of chu) for (const h of ttBanHien(s)) { const p = document.createElement('p'); p.innerHTML = h; box.appendChild(p); }
    document.body.appendChild(box);
    const bo = () => { try { MathJax.typesetClear && MathJax.typesetClear([box]); } catch (e) { /* bỏ qua */ } box.remove(); };
    return MathJax.typesetPromise([box]).then(bo, e => { bo(); throw e; });
  });
}
function ttPhong() {
  if (typeof document === 'undefined' || !document.fonts || !document.fonts.load) return Promise.resolve();
  // + phông chữ toán của hình mẫu (NewCM Toan, client/head.html): đứng và nghiêng
  return Promise.all(['400', '700'].map(w => document.fonts.load(w + ' 16px "LM Sans"', 'Aă'))
    .concat(['600', '800'].map(w => document.fonts.load(w + ' 16px "Nunito"', 'Aă')))
    .concat(['16px', 'italic 16px'].map(f => document.fonts.load(f + ' "NewCM Toan"', 'x2='))));
}

/* Nút bắt đầu ở trạng thái chờ cho tới khi tải xong (hoặc hết giờ). Đã có trong bộ nhớ đệm thì gần như tức thì:
   chỉ hiện "Đang chuẩn bị…" khi chờ quá 150 ms, để không nháy chữ. Trả về Promise kết quả của taiTruoc. */
export function choNut(btn, nguon, o = {}) {
  if (!btn) return taiTruoc(nguon, o);
  const goc = btn.innerHTML;
  btn.disabled = true;
  btn.setAttribute('aria-busy', 'true');
  let bar = null;
  const hien = setTimeout(() => {
    if (!btn.disabled || !btn.isConnected) return;
    btn.innerHTML = '<span class="tt-cho">Đang chuẩn bị…</span><i class="tt-bar"><b></b></i>';
    bar = btn.querySelector('.tt-bar b');
    bar.style.width = Math.round(pc * 100) + '%';
  }, 150);
  let pc = 0;
  return taiTruoc(nguon, { ...o, tienDo: p => { pc = p; if (bar) bar.style.width = Math.round(p * 100) + '%'; o.tienDo?.(p); } }).then(r => {
    clearTimeout(hien);
    btn.innerHTML = goc;
    btn.disabled = false;
    btn.removeAttribute('aria-busy');
    if (!r.du && btn.isConnected) {
      const note = document.createElement('p');
      note.className = 'tt-cham';
      note.textContent = 'Mạng chậm, một số hình có thể hiện sau';
      const row = btn.closest('.mb-row') || btn;
      row.parentNode.insertBefore(note, row);
    }
    return r;
  });
}

/* Tải ngầm, không chặn (trạm kế tiếp, chat kiểu cũ chưa có màn giới thiệu). cho: ms chờ trước khi bắt đầu,
   để không giành mạng / MathJax với phần đang hiện. */
export function taiNgam(nguon, cho = 0, chiHinh = false) {
  setTimeout(() => { taiTruoc(nguon, { han: 0, chiHinh }).catch(() => {}); }, cho);
}
