// Đề ôn tự luận dạng chat cùng Cherry (thầy chốt 04/12/2026): "thử trước, bí mới dắt".
// scripts/build-app.mjs gói thành public/on-tu-luan.js, chỉ tải khi em mở đề ôn tự luận (client/app.js loadOTL) để app chính nhẹ.
// Chạy trong khung chat của client/tuluan.js: renderTuLuan gọi onTuLuanPlay(A, qs, start) với A = các hàm chat dùng chung.
// Mỗi câu của đề là một extl; \begin{huongdan} của câu là kịch bản (\cau{a)}{…}\dapso{…} rồi các \buocgiai của ý đó).
// Ý có \dapso: học sinh làm vở, nhập kết quả. Đúng lần 1 +10⭐, lần 2 +6⭐, rồi so với trình bày mẫu cả ý.
// Sai 2 lần hoặc bí: Cherry dắt từng bước, ⭐ ít (OTL_BUOC), để tự giải luôn lợi hơn xin dắt.
// Ý không có \dapso (chứng minh): đi thẳng từng bước. ⭐ tối đa (max) dùng để tính tỉ lệ thưởng Quả Cherry vàng ở app.
const OTL_BUOC = { gain: [2, 1], free: 1, hint: 1 }, OTL_OK = [10, 6];

// Các ý của một câu: mỗi \cau mở một nhóm; phần trước \cau đầu tiên là nhóm không tên
function otlGroups(items) {
  const groups = []; let cur = null;
  for (const it of items) { if (it.k === 'cau' || !cur) groups.push(cur = { cau: it.k === 'cau' ? it : null, items: [] }); if (it.k !== 'cau') cur.items.push(it); }
  return groups;
}

async function onTuLuanPlay(A, qs, start) {
  if (A.options.y) return onTuLuanY(A, qs, A.options.y);
  const { $q, cherry, block, me, divider, buttons, askNum, check, setFig, step, sheetSol, setXP, lines, options, topic, name, pin, pinFig, tlText, tlEsc, tlPara, tlSame, TL_PRAISE, parseGiaiMau, sfx } = A;
  async function tryAns(ans) {
    await cherry('Cậu làm vào vở, rồi nhập <b>kết quả</b> nhé.');
    for (let a = 0; a < 2; a++) {
      const r = await askNum(a ? 'Dắt tớ từng bước' : 'Tớ bí rồi');
      if (r.bi) { me(a ? 'Dắt tớ từng bước nhé!' : 'Tớ bí rồi…'); return false; }
      me(tlEsc(r.raw));
      if (tlSame(r.v, ans.ans)) { sfx.ok?.(); setXP(OTL_OK[a]); await cherry(`✔ ${TL_PRAISE[(A.xp >> 1) % 4]} +${OTL_OK[a]}⭐`, 'ok'); return true; }
      sfx.no?.(); const w = ans.wrong.find(x => tlSame(r.v, x.v));
      await cherry('✘ ' + (w ? tlText(w.ex) : 'Chưa đúng.'), 'no');
      if (a === 0) await cherry('Cậu soát lại vở rồi nhập lại nhé.');
    }
    return false;
  }
  const bar = $q('.tl-prog b'), N = qs.length;
  let max = Number(options.max0) || 0;
  if (start > 0) setXP(Number(options.xp0) || 0);
  await cherry(`Chào ${tlEsc(name)}! Đề có <b>${N} câu</b>. Mỗi ý cậu tự làm vào vở rồi nhập kết quả. Sai hay bí thì tớ dắt từng bước.`);
  if (start > 0 && start < N) {
    await cherry(`Lần trước cậu đã làm xong ${start}/${N} câu. Làm tiếp nhé?`);
    if (await buttons([{ t: `Làm tiếp Câu ${start + 1}` }, { t: 'Làm lại từ đầu', alt: 1 }])) { start = 0; max = 0; setXP(-A.xp); }
    me(start ? 'Làm tiếp thôi!' : 'Làm lại từ đầu!');
  } else { start = 0; await buttons([{ t: 'Bắt đầu' }]); me('Bắt đầu thôi!'); }
  for (let i = 0; i < N; i++) {
    const q = qs[i], G = parseGiaiMau(q.guide || '', true), cau = `Câu ${i + 1}`;
    const groups = otlGroups(G.items);
    if (i < start) { for (const it of G.items) if (it.k === 'buocgiai') lines.push({ cau, body: it.body }); continue; }
    bar.style.width = (i / N * 100) + '%';
    const stem = options.stemHTML ? options.stemHTML(q) : `<div>${tlText(q.stem)}</div>`;
    A.deNow = `<h4>${cau}</h4>${stem}`;
    divider(cau); $q('.tl-part').innerHTML = tlEsc(topic.title || '') + ' · ' + cau;
    block(`<div class="tl-card"><span class="tl-kind">${cau}</span>${stem}</div>`);
    A.figOn = !!G.tikz; A.curFig = ''; pin.hidden = true; pinFig.innerHTML = '';
    if (!G.items.length) { // câu chưa có kịch bản: chỉ có \goiy cũ (hoặc không có gì)
      await cherry('Câu này cậu làm vào vở nhé.');
      let h = 0; const hints = q.hints || [];
      for (;;) {
        const k = await buttons(h < hints.length ? [{ t: 'Tớ làm xong ✍️' }, { t: 'Cho tớ gợi ý', alt: 1 }] : [{ t: 'Tớ làm xong ✍️' }]);
        if (k === 0) { me('Tớ làm xong rồi!'); break; }
        me('Cho tớ gợi ý…'); await cherry(`💡 <b>Gợi ý ${h + 1}:</b> ${tlText(hints[h])}`, 'hint'); h++;
      }
      options.onProgress?.(i + 1, N, A.xp, max); continue;
    }
    for (const gr of groups) {
      const steps = gr.items.filter(x => x.k === 'buocgiai'), ten = gr.cau ? `${cau} ${gr.cau.title}` : cau;
      if (gr.cau) await cherry(`<b>${tlText(gr.cau.title)}</b> ${tlText(gr.cau.body)}`);
      if (gr.cau && gr.cau.ans) {
        max += OTL_OK[0];
        if (await tryAns(gr.cau.ans)) {
          steps.forEach(s => lines.push({ cau: ten, body: s.body }));
          await cherry('So vở của cậu với trình bày mẫu nhé:');
          block(`<div class="tl-sol"><span class="tl-lb">✍️ Trình bày trong vở</span>${steps.map(s => tlPara(s.body)).join('')}</div>`);
          await buttons([{ t: 'Tiếp tục' }]); continue;
        }
        await cherry('Không sao, mình đi từng bước nhé.');
      }
      let no = 0;
      for (const it of gr.items) {
        if (it.k === 'buocgiai') { no++; if (!gr.cau?.ans) max += it.check ? OTL_BUOC.gain[0] : OTL_BUOC.free; await step(it, `Bước ${no}/${steps.length}`, ten, OTL_BUOC); }
        else if (it.k === 'doan') { setFig(it.frame); if (!gr.cau?.ans) max += OTL_BUOC.gain[0]; await check({ type: 'mc', q: it.q, opts: it.opts }, OTL_BUOC.gain, '🤔 <b>Đoán thử:</b> '); }
        else if (it.k === 'nhanxet') await cherry(`<b>Nhận xét.</b> ${tlPara(it.body)}`);
      }
    }
    options.onProgress?.(i + 1, N, A.xp, max);
  }
  bar.style.width = '100%'; divider('Hoàn thành'); A.deNow = null;
  const xp = A.xp, firstTime = options.firstTime !== false && !options.teacher, pc = max ? Math.round(Math.min(xp, max) / max * 100) : 100;
  const gold = options.onFinish?.({ xp: firstTime ? xp : 0, max, pc }) || 0;
  await cherry(firstTime ? `Xong cả đề rồi, ${tlEsc(name)}! <b>⭐ ${xp}/${max}</b>${gold ? ` · <b>+${gold} Quả Cherry vàng</b>` : ''}.` : `Xong cả đề rồi, ${tlEsc(name)}! ⭐ ${xp}/${max}. Đề này cậu đã làm trọn trước đây nên lần này không cộng thêm thưởng nhé.`);
  await cherry('Lời giải cả đề đây, cậu so từng dòng với vở nhé:');
  block(`<div class="tl-card"><span class="tl-kind">Lời giải</span>${sheetSol()}</div>`);
  const k = await buttons([{ t: options.doneLabel || 'Về Ôn tập' }, { t: 'Làm lại từ đầu', alt: 1 }]);
  if (k === 0) A.close(); else A.again({ ...options, start: 0, firstTime: false });
}

/* ---------- Đề Chuyên Toán: xé lẻ từng ý (thầy chốt 05/12/2026) ----------
   Mở đề → màn mục lục (onTuLuanML): các câu, mỗi câu các ý; em bấm ý nào thì mở chat riêng ý đó (onTuLuanY), làm xong quay về mục lục.
   Ý có \dapso: nhập kết quả như đề ôn thường. Ý không có \dapso (chứng minh): em tự làm vở trước rồi bấm "Tớ làm xong";
   nếu ý có \kiemtra thì Cherry hỏi câu chốt (\kiemtra của bước cuối có câu hỏi), đúng thì so trình bày mẫu; không có thì em tự đối chiếu.
   Bí hoặc sai: Cherry dắt từng \buocgiai (⭐ ít hơn, tối đa OTL_Y_DAT). Mỗi ý tối đa OTL_OK[0] ⭐.
   Hình của huongdan chỉ ghim ở ý có bước được tô trên hình (\hien, \sang, \phu trỏ tới bước của ý đó). */
const OTL_Y_DAT = 6;
// Danh sách ý của đề: [{i, g, key, cau, lab}] — key "i.g" là khóa tiến độ P.otl[id].y
function otlYs(qs, parse) {
  const out = [];
  qs.forEach((q, i) => {
    const groups = q.guide ? otlGroups(parse(q.guide, true).items).filter(gr => gr.cau || gr.items.some(x => x.k === 'buocgiai')) : [];
    if (!groups.length) { out.push({ i, g: 0, key: i + '.0', cau: i + 1, lab: String(i + 1) }); return; }
    groups.forEach((gr, g) => out.push({ i, g, key: i + '.' + g, cau: i + 1, lab: gr.cau ? String(gr.cau.title).replace(/[).:\s]+$/, '') : String(i + 1) }));
  });
  return out;
}
// Bước nào của hình được dùng (\hien{k}, \sang{k}, \phu{a}{b})
function otlFigSteps(tikz) {
  const s = new Set();
  for (const m of String(tikz || '').matchAll(/\\(?:hien|sang)\s*\{\s*(\d+)\s*\}/g)) s.add(+m[1]);
  for (const m of String(tikz || '').matchAll(/\\phu\s*\{\s*(\d+)\s*\}\s*\{\s*(\d+)\s*\}/g)) for (let k = +m[1]; k <= +m[2]; k++) s.add(k);
  return s;
}

async function onTuLuanY(A, qs, y) {
  const { $q, cherry, block, me, divider, buttons, askNum, check, setFig, step, setXP, lines, options, topic, name, pin, pinFig, tlText, tlEsc, tlPara, tlSame, TL_PRAISE, parseGiaiMau, sfx } = A;
  const q = qs[y.i], G = parseGiaiMau(q.guide || '', true), cau = `Câu ${y.i + 1}`;
  const groups = otlGroups(G.items).filter(gr => gr.cau || gr.items.some(x => x.k === 'buocgiai')), gr = groups[y.g] || { cau: null, items: [] };
  const lab = gr.cau ? `${cau} · ý ${tlText(String(gr.cau.title).replace(/[).:\s]+$/, ''))}` : cau, max = OTL_OK[0];
  const stem = options.stemHTML ? options.stemHTML(q) : `<div>${tlText(q.stem)}</div>`;
  A.deNow = `<h4>${cau}</h4>${stem}`;
  $q('.tl-part').innerHTML = tlEsc(topic.title || '') + ' · ' + lab;
  const bar = $q('.tl-prog b'), steps = gr.items.filter(x => x.k === 'buocgiai');
  bar.style.width = '0%';
  // hình chỉ ghim khi bước của ý này được tô trên hình
  const used = otlFigSteps(G.tikz), figY = !!G.tikz && steps.some(s => used.has(s.n));
  A.figOn = figY; A.curFig = ''; pin.hidden = true; pinFig.innerHTML = '';
  const showFig = () => { if (figY && pin.hidden) { setFig(gr.cau ? gr.cau.frame : steps[0].frame); pin.hidden = false; } };
  const mau = () => { steps.forEach(s => lines.push({ cau: lab, body: s.body })); block(`<div class="tl-sol"><span class="tl-lb">✍️ Trình bày mẫu</span>${steps.map(s => tlPara(s.body)).join('')}</div>`); };
  // Cherry dắt từng bước; ⭐ của cả lượt dắt không quá OTL_Y_DAT
  async function dat() {
    const x0 = A.xp; let no = 0;
    for (const it of gr.items) {
      bar.style.width = (no / Math.max(1, steps.length) * 100) + '%';
      if (it.k === 'buocgiai') { no++; await step(it, `Bước ${no}/${steps.length}`, lab, OTL_BUOC); }
      else if (it.k === 'doan') { setFig(it.frame); await check({ type: 'mc', q: it.q, opts: it.opts }, OTL_BUOC.gain, '🤔 <b>Đoán thử:</b> '); }
      else if (it.k === 'nhanxet') await cherry(`<b>Nhận xét.</b> ${tlPara(it.body)}`);
    }
    if (A.xp - x0 > OTL_Y_DAT) setXP(OTL_Y_DAT - (A.xp - x0));
  }
  block(`<div class="tl-card"><span class="tl-kind">${lab}</span>${gr.cau ? `<div>${tlPara(gr.cau.body)}</div>` : stem}</div>`);
  if (!G.items.length) { // câu chưa có kịch bản: chỉ có \goiy cũ
    await cherry('Câu này cậu làm vào vở nhé.');
    let h = 0; const hints = q.hints || [];
    for (;;) {
      const k = await buttons(h < hints.length ? [{ t: 'Tớ làm xong ✍️' }, { t: 'Cho tớ gợi ý', alt: 1 }] : [{ t: 'Tớ làm xong ✍️' }]);
      if (k === 0) { me('Tớ làm xong rồi!'); break; }
      me('Cho tớ gợi ý…'); await cherry(`💡 <b>Gợi ý ${h + 1}:</b> ${tlText(hints[h])}`, 'hint'); h++;
    }
  } else if (gr.cau && gr.cau.ans) {
    await cherry('Cần xem lại giả thiết thì bấm nút <b>Đề</b> ở trên nhé.');
    if (await tryY(gr.cau.ans)) { await cherry('So vở của cậu với trình bày mẫu nhé:'); mau(); await buttons([{ t: 'Tiếp tục' }]); }
    else { await cherry('Không sao, mình đi từng bước nhé.'); showFig(); await dat(); }
  } else {
    const chot = [...steps].reverse().find(s => s.check);
    await cherry(`Ý này cậu <b>tự làm vào vở</b> trước. Xong thì bấm <b>Tớ làm xong</b>${chot ? ', tớ hỏi một câu chốt để chắc cậu đi đúng đường' : ''}. Bí thì tớ dắt từng bước.`);
    if (await buttons([{ t: 'Tớ làm xong ✍️' }, { t: 'Tớ bí rồi', alt: 1 }])) { me('Tớ bí rồi…'); showFig(); await dat(); }
    else {
      me('Tớ làm xong rồi!');
      let ok;
      if (chot) { const x0 = A.xp; await check(chot.check, OTL_OK, '🎯 <b>Câu chốt:</b> '); ok = A.xp > x0; }
      else {
        await cherry('Cậu đối chiếu vở với trình bày mẫu nhé. Ý chính có khớp không?'); mau();
        ok = !(await buttons([{ t: 'Vở tớ khớp ý chính' }, { t: 'Tớ còn thiếu, dắt tớ', alt: 1 }]));
        if (ok) { setXP(OTL_OK[1]); await cherry(`Tuyệt! +${OTL_OK[1]}⭐`, 'ok'); }
        else { me('Tớ còn thiếu, dắt tớ nhé.'); lines.length = 0; showFig(); await dat(); }
        ok = null;
      }
      if (ok === true) { await cherry('So vở của cậu với trình bày mẫu nhé:'); mau(); await buttons([{ t: 'Tiếp tục' }]); }
      else if (ok === false) { await cherry('Chưa khớp rồi. Mình đi lại từng bước để tìm chỗ lệch nhé.'); showFig(); await dat(); }
    }
  }
  async function tryY(ans) {
    await cherry('Cậu làm vào vở, rồi nhập <b>kết quả</b> nhé.');
    for (let a = 0; a < 2; a++) {
      const r = await askNum(a ? 'Dắt tớ từng bước' : 'Tớ bí rồi');
      if (r.bi) { me(a ? 'Dắt tớ từng bước nhé!' : 'Tớ bí rồi…'); return false; }
      me(tlEsc(r.raw));
      if (tlSame(r.v, ans.ans)) { sfx.ok?.(); setXP(OTL_OK[a]); await cherry(`✔ ${TL_PRAISE[(A.xp >> 1) % 4]} +${OTL_OK[a]}⭐`, 'ok'); return true; }
      sfx.no?.(); const w = ans.wrong.find(x => tlSame(r.v, x.v));
      await cherry('✘ ' + (w ? tlText(w.ex) : 'Chưa đúng.'), 'no');
      if (a === 0) await cherry('Cậu soát lại vở rồi nhập lại nhé.');
    }
    return false;
  }
  bar.style.width = '100%'; divider('Xong ' + lab);
  const xp = Math.min(A.xp, max), r = options.onY?.({ key: y.key, xp, max }) || {};
  await cherry(r.again ? `Xong ${lab}! ⭐ ${xp}/${max}. Ý này cậu đã làm trước đây nên lần này không cộng thêm nhé.` : `Xong ${lab}! <b>⭐ ${xp}/${max}</b>.`);
  if (r.all) await cherry(`🎉 Cậu đã làm trọn cả đề, ${tlEsc(name)}! <b>⭐ ${r.all.xp}/${r.all.max}</b>${r.all.gold ? ` · <b>+${r.all.gold} Quả Cherry vàng</b>` : ''}.`, 'ok');
  const next = r.next, k = await buttons(next ? [{ t: `Làm tiếp ý ${tlEsc(next.lab)}` }, { t: 'Về mục lục', alt: 1 }] : [{ t: 'Về mục lục' }]);
  if (next && k === 0) A.again({ ...options, y: next }); else A.close();
}

// Màn mục lục ý. ctx: { t, title, qs, parse, stem(q)→{pts, html}, done (P.otl[id].y), teacher, open(y), back(), typeset(node) }
function onTuLuanML(body, ctx) {
  if (!document.getElementById('oy-css')) {
    const s = document.createElement('style'); s.id = 'oy-css';
    s.textContent = `.oy{max-width:640px;margin:0 auto;padding:max(10px,env(safe-area-inset-top)) 14px 28px;color:#14323a;font:16px/1.5 "Be Vietnam Pro",system-ui,sans-serif;text-align:left}
.oy-top{display:flex;align-items:center;gap:6px}.oy-top button{border:0;background:none;font-size:26px;color:#8aa;width:38px;height:42px;cursor:pointer}
.oy h1{font:800 19px/1.3 "Baloo 2",sans-serif;margin:0;flex:1}
.oy-sum{margin:8px 0 4px;font-weight:700;color:#0b6e63}.oy-bar{height:10px;border-radius:9px;background:#ece4d4;overflow:hidden}.oy-bar b{display:block;height:100%;background:linear-gradient(90deg,#14a08f,#2bc48a)}
.oy-tip{color:#5d747a;font-size:14px;margin:8px 0 12px}
.oy-cau{background:#fff;border:2px solid #ece3d1;border-radius:16px;padding:10px 12px;margin:0 0 12px}
.oy-cau h2{font:800 17px "Baloo 2",sans-serif;margin:0;display:flex;justify-content:space-between;align-items:baseline}.oy-cau h2 span{font:600 13px "Be Vietnam Pro",sans-serif;color:#b06a00}
.oy-cau details{margin:4px 0 8px;font-size:15px}.oy-cau summary{color:#0b6e63;font-weight:600;cursor:pointer;padding:6px 0;min-height:36px}
.oy-ys{display:flex;flex-wrap:wrap;gap:8px}
.oy-y{min-width:76px;min-height:56px;border:2px solid #d9cdb4;border-bottom-width:4px;background:#fffaf2;border-radius:14px;padding:6px 10px;display:flex;flex-direction:column;align-items:center;cursor:pointer;font:inherit;color:inherit}
.oy-y b{font:800 18px "Baloo 2",sans-serif}.oy-y small{font-size:12px;color:#5d747a}
.oy-y.ok{border-color:#2bc48a;background:#eafaf2}.oy-y.ok small{color:#1f8a57;font-weight:700}
.oy-y:active{transform:translateY(2px);border-bottom-width:2px}`;
    document.head.appendChild(s);
  }
  const ys = otlYs(ctx.qs, ctx.parse), done = ctx.done || {}, esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const nDone = ys.filter(y => done[y.key]).length, xp = ys.reduce((s, y) => s + (done[y.key]?.xp || 0), 0), max = ys.length * OTL_OK[0];
  body.innerHTML = `<div class="oy"><div class="oy-top"><button type="button" class="oy-x" aria-label="Về Ôn tập">‹</button><h1>${esc(ctx.title)}</h1></div>
    <div class="oy-sum">${ctx.teacher ? `${ys.length} ý · thầy cô bấm ý nào để xem thử` : `Đã xong ${nDone}/${ys.length} ý · ⭐ ${xp}/${max}`}</div><div class="oy-bar"><b style="width:${nDone / Math.max(1, ys.length) * 100}%"></b></div>
    <p class="oy-tip">Chọn ý nào làm trước cũng được. Mỗi ý là một đoạn chat ngắn với Cherry: cậu tự làm vào vở, bí thì Cherry dắt.</p>
    ${ctx.qs.map((q, i) => { const st = ctx.stem(q); return `<section class="oy-cau"><h2>Câu ${i + 1}${st.pts ? `<span>${esc(st.pts)}</span>` : ''}</h2>
      <details><summary>Xem đề câu ${i + 1}</summary>${st.html}</details>
      <div class="oy-ys">${ys.filter(y => y.i === i).map(y => { const d = done[y.key]; return `<button type="button" class="oy-y${d ? ' ok' : ''}" data-y="${y.key}"><b>${esc(y.lab)}</b><small>${d ? `✓ ⭐${d.xp}` : 'Chưa làm'}</small></button>`; }).join('')}</div></section>`; }).join('')}</div>`;
  body.querySelector('.oy-x').onclick = () => ctx.back();
  body.querySelectorAll('[data-y]').forEach(b => b.onclick = () => ctx.open(ys.find(y => y.key === b.dataset.y)));
  body.querySelectorAll('details').forEach(d => d.addEventListener('toggle', () => d.open && ctx.typeset?.(d), { once: true }));
  return ys;
}
