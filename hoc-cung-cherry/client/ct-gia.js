/* Công thức dựng sẵn trên máy chủ (02/12/2026, thầy: iPhone 8, Android cũ phải mượt).
   Trước đây mỗi lần mở app, máy học sinh tải và chạy MathJax (874 KB mã; máy cũ phải dùng bản 3 nặng 2 MB), rồi tự vẽ từng
   công thức. Nay app có một "MathJax nhẹ" cùng cách gọi (MathJax.typesetPromise, typesetClear, startup, __mjReady), nên các
   chỗ đang gọi MathJax không phải sửa:
   - tìm công thức $…$, $$…$$, \(…\), \[…\] trong chữ của phần tử (như MathJax: \$ là dấu đô la thường, ngoặc nhọn phải cân);
   - công thức chưa có thì gửi một lần cả lô lên /api/ct (lib/cong-thuc.js dựng bằng đúng MathJax 4 + phông newcm), nhớ lại
     trong phiên; nét chữ dùng chung gom vào một <svg> ẩn;
   - không lấy được (mất mạng, chưa đăng nhập, bản xem thử không có máy chủ) thì tải MathJax thật như trước rồi để nó vẽ.
   File này được chèn vào đầu trang (client/head.html, chỗ @@CT-GIA@@) bởi scripts/build-app.mjs và build-artifact.mjs. */
export const CT_BO_QUA = /^(SCRIPT|STYLE|TEXTAREA|CODE|PRE|NOSCRIPT|MJX-CONTAINER|SVG|MATH)$/i;

// Tách một đoạn chữ thành các mảnh: chữ thường {t} và công thức {tex, d (đứng riêng dòng)}. Không có công thức thì trả null.
export function ctTach(s) {
  if (s.indexOf('$') < 0 && s.indexOf('\\(') < 0 && s.indexOf('\\[') < 0) return null;
  const out = [];
  let chu = '', i = 0, co = false;
  const n = s.length;
  while (i < n) {
    const c = s[i];
    if (c === '\\' && s[i + 1] === '$') { chu += '$'; i += 2; co = true; continue; } // như MathJax: \$ hiện thành $
    let mo = null, dong = null, d = false;
    if (c === '$') { if (s[i + 1] === '$') { mo = '$$'; dong = '$$'; d = true; } else { mo = '$'; dong = '$'; } }
    else if (c === '\\' && s[i + 1] === '(') { mo = '\\('; dong = '\\)'; }
    else if (c === '\\' && s[i + 1] === '[') { mo = '\\['; dong = '\\]'; d = true; }
    if (!mo) { chu += c; i++; continue; }
    // tìm dấu đóng ở mức ngoặc 0; gặp \ thì bỏ qua kí tự sau
    let j = i + mo.length, sau = 0, het = -1;
    while (j < n) {
      const k = s[j];
      if (k === '\\' && !(dong[0] === '\\' && s.startsWith(dong, j))) { j += 2; continue; }
      if (k === '{') sau++;
      else if (k === '}') { if (sau > 0) sau--; }
      else if (sau === 0 && s.startsWith(dong, j)) { het = j; break; }
      j++;
    }
    const tex = het > 0 ? s.slice(i + mo.length, het) : '';
    if (het < 0 || !tex.trim()) { chu += mo; i += mo.length; continue; }
    if (chu) out.push({ t: chu });
    chu = '';
    out.push({ tex: tex.trim(), d });
    co = true;
    i = het + dong.length;
  }
  if (chu) out.push({ t: chu });
  return co ? out : null;
}

const ctKhoa = m => (m.d ? 'D' : 'I') + m.tex;

export function ctCaiDat(w) {
  const doc = w.document;
  const KHO = Object.create(null), DANG = Object.create(null); // khóa → html (null: lỗi cú pháp); khóa → lời hứa đang tải
  let defs = null, that = null, hong = 0;

  // Các nút chữ có công thức trong các phần tử (bỏ qua phần đã vẽ, mã, ô nhập)
  function tim(els) {
    const ds = [];
    for (const el of els) {
      if (!el) continue;
      if (el.nodeType === 3) { const m = ctTach(el.nodeValue); if (m) ds.push({ node: el, m }); continue; }
      const walk = doc.createTreeWalker(el, 4, null);
      let t;
      while ((t = walk.nextNode())) {
        let p = t.parentNode, bo = false;
        while (p && p !== el) { if (CT_BO_QUA.test(p.nodeName) || (p.classList && (p.classList.contains('mathjax_ignore') || p.classList.contains('tex2jax_ignore')))) { bo = true; break; } p = p.parentNode; }
        if (bo || !t.nodeValue) continue;
        const m = ctTach(t.nodeValue);
        if (m) ds.push({ node: t, m });
      }
    }
    return ds;
  }
  // Nét chữ dùng chung: một <svg> ẩn cuối trang, công thức trỏ tới bằng <use href="#…">
  function themNet(map) {
    if (!defs) {
      const box = doc.createElement('div');
      box.innerHTML = '<svg id="MJX-SVG-global-cache" xmlns="http://www.w3.org/2000/svg" style="display:none" aria-hidden="true"><defs></defs></svg>';
      defs = box.firstChild.firstChild;
      doc.body.appendChild(box.firstChild);
    }
    let h = '';
    for (const id in map) if (!doc.getElementById(id)) h += map[id];
    if (!h) return;
    const tam = doc.createElement('div');
    tam.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg"><defs>' + h + '</defs></svg>';
    const nguon = tam.firstChild.firstChild;
    while (nguon.firstChild) defs.appendChild(nguon.firstChild);
  }
  function lay(khoa) {
    const can = khoa.filter(k => !(k in KHO) && !DANG[k]);
    let p = Promise.resolve();
    if (can.length) {
      const hua = [];
      for (let i = 0; i < can.length; i += 300) hua.push(goi(can.slice(i, i + 300)));
      p = Promise.all(hua);
      can.forEach(k => { DANG[k] = p; });
    }
    return Promise.all([p].concat(khoa.filter(k => DANG[k] && DANG[k] !== p).map(k => DANG[k])));
  }
  function goi(ds) {
    const ctl = typeof AbortController === 'function' ? new AbortController() : null;
    const hen = setTimeout(() => ctl && ctl.abort(), 10000);
    return w.fetch('/api/ct', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ ds }), credentials: 'same-origin', signal: ctl ? ctl.signal : undefined })
      .then(r => { if (!r.ok) throw new Error('ct ' + r.status); return r.json(); })
      .then(j => { themNet(j.defs || {}); for (const k of ds) { KHO[k] = j.ct && k in j.ct ? j.ct[k] : null; delete DANG[k]; } })
      .catch(e => { ds.forEach(k => { delete DANG[k]; }); throw e; })
      .then(() => clearTimeout(hen), e => { clearTimeout(hen); throw e; });
  }
  function gan(ds) {
    for (const { node, m } of ds) {
      if (!node.parentNode) continue;
      const frag = doc.createDocumentFragment();
      for (const p of m) {
        if (p.t !== undefined) { frag.appendChild(doc.createTextNode(p.t)); continue; }
        const html = KHO[ctKhoa(p)];
        if (!html) { frag.appendChild(doc.createTextNode(p.d ? '$$' + p.tex + '$$' : '$' + p.tex + '$')); continue; }
        const tam = doc.createElement('div');
        tam.innerHTML = html;
        if (p.d) tam.firstChild.setAttribute('display', 'true');
        frag.appendChild(tam.firstChild);
      }
      node.parentNode.replaceChild(frag, node);
    }
  }
  // Tải MathJax thật (như trước 02/12/2026): v4 nếu máy chạy được cú pháp mới, không thì v3
  function napThat() {
    if (that) return that;
    that = new Promise((ok, no) => {
      const tex = { inlineMath: [['$', '$'], ['\\(', '\\)']], displayMath: [['$$', '$$'], ['\\[', '\\]']] };
      const xong = () => { w.MathJax.startup.defaultReady(); w.MathJax.startup.promise.then(ok, no); };
      let v4 = true;
      try { new Function('var a;return a?.b??1')(); } catch (e) { v4 = false; }
      const nap = (src, cfg) => { w.MathJax = cfg; const s = doc.createElement('script'); s.src = src; s.async = true; return s; };
      const v3 = () => nap('https://cdnjs.cloudflare.com/ajax/libs/mathjax/3.2.2/es5/tex-svg.min.js', { tex, svg: { fontCache: 'global' }, startup: { typeset: false, ready: xong } });
      const s = v4 ? nap('https://cdn.jsdelivr.net/npm/mathjax@4.1.3/tex-svg-nofont.js', { tex,
        output: { font: 'mathjax-newcm', scale: 1.15, displayOverflow: 'linebreak', linebreaks: { inline: true } }, svg: { fontCache: 'global' },
        options: { enableMenu: false, enableEnrichment: false, enableSpeech: false, enableBraille: false, enableExplorer: false,
          menuOptions: { settings: { enrich: false, speech: false, braille: false, collapsible: false, assistiveMml: false } } },
        startup: { typeset: false, ready: xong } }) : v3();
      if (v4) s.onerror = () => doc.head.appendChild(v3());
      doc.head.appendChild(s);
    });
    return that;
  }
  const nhe = {
    version: '4.1.3-may-chu',
    nhe: true,
    startup: { promise: Promise.resolve(), document: {}, defaultReady() {} },
    typesetClear() {},
    typesetPromise(els) {
      els = els || [doc.body];
      if (w.__ctKhongMayChu) return napThat().then(() => w.MathJax.typesetPromise(els)); // bản artifact: không có máy chủ
      const ds = tim(els);
      if (!ds.length) return Promise.resolve();
      const khoa = [];
      ds.forEach(x => x.m.forEach(p => { if (p.tex !== undefined) khoa.push(ctKhoa(p)); }));
      return lay(khoa).then(() => gan(ds), () => {
        hong++;
        // máy chủ không vẽ được: tải MathJax thật, từ đây nó vẽ mọi chỗ (window.MathJax được thay bằng bản thật)
        return napThat().then(() => w.MathJax.typesetPromise(els));
      });
    },
    // cho kiểm thử, công cụ đo
    get soLoi() { return hong; },
  };
  w.MathJax = nhe;
  w.__mjReady = true;
  w.__ctNhe = nhe;
  return nhe;
}
