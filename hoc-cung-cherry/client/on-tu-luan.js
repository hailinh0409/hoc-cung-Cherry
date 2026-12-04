// Đề ôn tự luận dạng chat cùng Cherry (thầy chốt 04/12/2026): "thử trước, bí mới dắt".
// scripts/build-app.mjs gói thành public/on-tu-luan.js, chỉ tải khi em mở đề ôn tự luận (client/app.js loadOTL) để app chính nhẹ.
// Chạy trong khung chat của client/tuluan.js: renderTuLuan gọi onTuLuanPlay(A, qs, start) với A = các hàm chat dùng chung.
// Mỗi câu của đề là một extl; \begin{huongdan} của câu là kịch bản (\cau{a)}{…}\dapso{…} rồi các \buocgiai của ý đó).
// Ý có \dapso: học sinh làm vở, nhập kết quả. Đúng lần 1 +10⭐, lần 2 +6⭐, rồi so với trình bày mẫu cả ý.
// Sai 2 lần hoặc bí: Cherry dắt từng bước, ⭐ ít (OTL_BUOC), để tự giải luôn lợi hơn xin dắt.
// Ý không có \dapso (chứng minh): đi thẳng từng bước. ⭐ tối đa (max) dùng để tính tỉ lệ thưởng Quả Cherry vàng ở app.
const OTL_BUOC = { gain: [2, 1], free: 1, hint: 1 }, OTL_OK = [10, 6];

async function onTuLuanPlay(A, qs, start) {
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
    // nhóm theo ý: mỗi \cau mở một nhóm; phần trước \cau đầu tiên là nhóm không tên
    const groups = []; let cur = null;
    for (const it of G.items) { if (it.k === 'cau' || !cur) groups.push(cur = { cau: it.k === 'cau' ? it : null, items: [] }); if (it.k !== 'cau') cur.items.push(it); }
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
