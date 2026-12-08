/* Âm thanh màn bản đồ (thầy chốt 08/12/2026, docs/choi-ma-hoc/phuong-an.md; nghe thử: docs/choi-ma-hoc/thu/index.html).
   CHỈ dùng ở màn đi từ bản đồ: lý thuyết trạm (#theory, trừ bài tự luận Bài mẫu .nd-latex) và câu lấy sao (#play.bd-choi).
   Ôn tập, Tự luận, Thi đấu giữ âm cũ của client/fx.js.
   File riêng public/am-ban-do.js (scripts/build-app.mjs), app tải khi bản đồ hiện (client/fx.js loadAM). client/fx.js bọc mọi sfx.*:
   đang ở màn bản đồ và đã tải xong thì gọi AMBD.p(tên, hàm cũ, tham số), không thì kêu âm cũ. Tắt tiếng: fx.js không gọi AMBD.
   Âm sinh bằng mã (Web Audio), không file âm: 2 sóng lệch nhau cho dày tiếng, bật/tắt mềm, lọc bớt tiếng chói, vang ngắn.
   - Đúng: nốt cao dần theo chuỗi đúng liên tiếp (mỗi câu nửa cung, tối đa 8); sai: chuỗi về 0, hai nốt trầm mềm.
   - Cherry "líu lo" (thầy giữ, 08/12/2026): bóng thoại Cherry đổi chữ thì kêu vài âm tiết ngắn theo số chữ (tối đa 10). */
const AMBD = (() => {
  let ac = null, bus = null, nb = null, chuoi = 0, cuoi = '';
  const A = () => { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); return ac; };
  function out() {
    const c = A(); if (bus) return bus;
    const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 5200;
    const dl = c.createDelay(); dl.delayTime.value = 0.085; const fb = c.createGain(); fb.gain.value = 0.22; const wet = c.createGain(); wet.gain.value = 0.18;
    lp.connect(c.destination); lp.connect(dl); dl.connect(fb).connect(dl); dl.connect(wet).connect(c.destination);
    return (bus = lp);
  }
  function note(f, t0, d = 0.12, v = 0.16, type = 'triangle', glide = 0) {
    const c = A(), t = c.currentTime + t0, g = c.createGain();
    [0, 7].forEach((det, k) => {
      const o = c.createOscillator(); o.type = k ? 'sine' : type; o.frequency.setValueAtTime(f, t);
      if (glide) o.frequency.exponentialRampToValueAtTime(f * glide, t + d);
      o.detune.value = det; o.connect(g); o.start(t); o.stop(t + d + 0.25);
    });
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + 0.008); g.gain.exponentialRampToValueAtTime(0.001, t + d + 0.2); g.connect(out());
  }
  function noise(t0, d, f1, f2, v = 0.12, q = 1.5) {
    const c = A(), t = c.currentTime + t0;
    if (!nb) { nb = c.createBuffer(1, c.sampleRate * 0.5, c.sampleRate); const a = nb.getChannelData(0); for (let i = 0; i < a.length; i++) a[i] = Math.random() * 2 - 1; }
    const s = c.createBufferSource(); s.buffer = nb; const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = q;
    bp.frequency.setValueAtTime(f1, t); bp.frequency.exponentialRampToValueAtTime(f2, t + d);
    const g = c.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + 0.01); g.gain.exponentialRampToValueAtTime(0.001, t + d);
    s.connect(bp).connect(g).connect(out()); s.start(t); s.stop(t + d + 0.05);
  }
  const st = n => Math.pow(2, n / 12);
  const rung = p => { try { navigator.vibrate && navigator.vibrate(p); } catch (e) { /* iPhone không rung */ } };
  const cham = () => note(880, 0, 0.04, 0.1, 'sine', 0.6);
  const khop = () => { noise(0, 0.04, 3000, 2000, 0.2, 4); note(1320, 0.005, 0.05, 0.12, 'triangle'); };
  const dung = () => { const k = st(Math.min(chuoi, 8)); chuoi++; note(659 * k, 0, 0.07, 0.15); note(988 * k, 0.075, 0.12, 0.15); rung(15); };
  const sai = () => { chuoi = 0; note(392, 0, 0.09, 0.07, 'sine'); note(330, 0.1, 0.14, 0.07, 'sine'); rung([20, 60, 20]); };
  const sao = i => note(1568 * st(i * 3), 0, 0.1, 0.12, 'triangle');
  const luot = () => { chuoi = 0; [523, 659, 784].forEach((f, i) => note(f, i * 0.09, 0.1, 0.13)); note(1047, 0.3, 0.35, 0.13); };
  const tram = () => { chuoi = 0; [523, 659, 784, 1047].forEach((f, i) => note(f, i * 0.1, 0.1, 0.13)); [784, 1047, 1319].forEach(f => note(f, 0.45, 0.6, 0.08)); [0, 1, 2].forEach(i => setTimeout(() => sao(i), 1100 + i * 220)); };
  // tên âm cũ (client/fx.js sfx.*) → âm mới; tên không có ở đây thì kêu âm cũ
  const BANG = {
    tap: cham, chon: cham, tiep: () => note(700, 0, 0.035, 0.06, 'sine', 0.7),
    ok: dung, dung, no: sai, sai,
    hien: () => {}, // Cherry hiện: tiếng líu lo (theo dõi bóng thoại bên dưới) thay cho âm này
    win: luot, ket0: () => { chuoi = 0; [392, 523, 659].forEach((f, i) => note(f, i * 0.12, 0.12, 0.1, 'sine')); }, ket: luot, ket3: tram,
  };
  const on = () => !!document.querySelector('#theory.on:not(.nd-latex),#play.on.bd-choi');
  const p = (k, cu, a) => (BANG[k] ? BANG[k](...a) : cu(...a));

  /* Cherry líu lo: mỗi âm tiết một nốt ngắn (cao độ theo độ dài chữ) + chút tiếng hơi; 75 ms một âm tiết, tối đa 10 */
  function lieuLo(chu) {
    const w = chu.trim().split(/\s+/).filter(Boolean).slice(0, 10);
    w.forEach((x, i) => { const f = 620 + ((x.length * 37 + i * 53) % 220), t = i * 0.075; note(f, t, 0.045, 0.05, 'sine', 1 + ((i % 3) - 1) * 0.12); noise(t, 0.04, f * 2.2, f * 1.8, 0.025, 6); });
  }
  const BONG = '.mb-sayin,.bt-bub,.chat-bubble:not(.chat-dots):not(.chat-question)';
  let hen = 0, moiNhat = null;
  function xem(ms) {
    if (!on() || (typeof AMBD.tat === 'function' && AMBD.tat())) return;
    for (const m of ms) {
      const t = m.target.nodeType === 1 ? m.target : m.target.parentElement;
      const b = t && t.closest && t.closest(BONG);
      if (b) moiNhat = b;
      for (const n of m.addedNodes) if (n.nodeType === 1) { const x = n.matches(BONG) ? n : n.querySelector(BONG); if (x) moiNhat = x; }
    }
    if (!moiNhat) return;
    clearTimeout(hen);
    hen = setTimeout(() => {
      const b = moiNhat; moiNhat = null;
      if (!b || !b.isConnected || !b.offsetParent) return;
      const chu = b.textContent || '';
      if (!chu.trim() || chu === cuoi) return;
      cuoi = chu;
      try { lieuLo(chu); } catch (e) { /* trình duyệt chặn âm: bỏ qua */ }
    }, 90);
  }
  try { new MutationObserver(xem).observe(document.body, { childList: true, subtree: true, characterData: true }); } catch (e) { /* bỏ qua */ }
  return { on, p, lieuLo, tat: null };
})();
