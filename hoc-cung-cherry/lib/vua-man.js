/* Ước chiều cao một màn theo bước trên điện thoại 390×844 (thầy chốt 01/12/2026 sau khi học thử k8-b1):
   mỗi màn phải đọc hết không cần cuộn; ít chữ hơn quan trọng hơn ít lần chạm.
   Dùng chung cho client/chat.js (chatGroups: chỉ gộp thẻ/ví dụ vào bước làm kế tiếp khi cả màn vừa)
   và scripts/kiem-tram.mjs (cảnh báo thẻ hoặc \luuy quá dài để vừa một màn).
   Đơn vị px, theo thang chữ màn theo bước trong client/chat.css (--mb-chu 20px, phông nội dung Nunito 600 (màn bản đồ), dòng 1,45;
   thầy chốt Nunito 08/12/2026, trước là LM Sans 400 rồi Be Vietnam Pro 18px/1,5).
   Ước rộng tay: chữ thường ~9,9 px (Nunito 600 đo trong trình duyệt 9,17 px, cộng dư 8%; LM Sans trước đo 8,7 px, cộng dư 8% như khi đo Be Vietnam Pro 8,9 → 9,6); công thức theo số kí tự hiện ra (phân số lấy vế dài hơn, số mũ nhỏ hơn). */
export const VUA_MAN = {
  // chiều cao vùng giữa (giữa bong bóng Cherry và nút đáy), trừ lề dưới. Bong bóng cao tối thiểu 3 dòng (thầy góp 01/12/2026:
  // Cherry cùng cỡ, cùng chỗ ở mọi màn): 3 × 29 + 20 lề + 4 viền = 111 px, không lề dưới; trước là 2 dòng + lề 12 = 94 px,
  // vùng giữa 530 px. Nay hàng Cherry cao thêm 17 px nên vùng giữa 513 px khi thoại ≤ 3 dòng; thoại dài hơn mới thấp đi.
  vung: 513,
  bongToiThieu: 3,
  dong: 29,     // một dòng chữ đọc 20px × 1,45
  phanSo: 20,   // công thức hiển thị (dòng riêng) có \dfrac cao thêm (công thức theo cỡ chữ 20px)
  phanSoDong: 12, // \dfrac trong dòng chữ (thẻ, phương án) chỉ làm dòng đó cao thêm ~10–12 px (đo thật học thử k8-b1 01/12/2026:
                  // thẻ Lưu ý 2 dòng có -1/2 cao 112 px, phương án có phân số 57–66 px). Trước tính 20 px × 2 dòng nên ước dư,
                  // thẻ Lưu ý bị tách thành màn gần trống.
  kiTu: 9.9,    // bề rộng trung bình một kí tự (Nunito 600 20px)
  toan: 1.13,   // công thức: một đơn vị của rongCongThuc rộng gấp ngần này một chữ thường (MathJax theo cỡ 20px; hệ số đo khi 18px/9,6)
  rongThe: 330, rongHoi: 330, rongNoi: 242, rongPhanHoi: 360,
  // sân khấu hình: một mình 38vh, có câu hỏi 19vh, có cả thẻ 18vh (+ viền, lề ~32). Trước là 21vh, 20vh; bớt 2vh (17 px)
  // khi bong bóng Cherry cao tối thiểu 3 dòng, để màn câu hỏi có hình TikZ vẫn không cuộn (đo học thử k8-b1 vòng 3).
  hinh: 352, hinhHoi: 192, hinhChat: 184,
  khongNoi: 10,
  hongThe: 26, nhan: 20, tieuDe: 34, congThucRieng: 68, ganh: 12,
};
const V = VUA_MAN;

// bề rộng (đơn vị kí tự) của phần trong $…$
function rongCongThuc(m) {
  let s = String(m)
    .replace(/\\(left|right|displaystyle|limits|,|;|!|:|quad|qquad|text|mathrm|mathbf|operatorname)\b/g, '')
    .replace(/\\[dt]?frac\s*\{((?:[^{}]|\{[^{}]*\})*)\}\s*\{((?:[^{}]|\{[^{}]*\})*)\}/g, (_, a, b) => 'x'.repeat(Math.ceil(Math.max(rongCongThuc(a), rongCongThuc(b)))))
    .replace(/[\^_]\{([^{}]*)\}/g, (_, a) => 'e'.repeat(Math.ceil(rongCongThuc(a) * 0.7)))
    .replace(/[\^_]\\?[a-zA-Z0-9]/g, 'e')
    .replace(/\\(ldots|cdots|dots)/g, 'xxx')
    .replace(/\\[a-zA-Z]+/g, 'x')
    .replace(/[{}\s]/g, '');
  const op = (s.match(/[=+<>−-]/g) || []).length; // dấu quan hệ, cộng trừ có khoảng hai bên
  return s.length * 1.12 + op * 0.6;
}
// bề rộng một đoạn chữ có công thức trong dòng
export function rongChu(tex) {
  let w = 0;
  const s = String(tex || '').replace(/\\ten\b/g, 'Minh').replace(/\\textbf\s*\{([^{}]*)\}/g, '$1').replace(/\\bt\s*\{[a-z]+\}/g, 'xx');
  const rest = s.replace(/\$((?:\\.|[^$\\])*)\$/g, (_, m) => { w += rongCongThuc(m) * V.toan; return ''; });
  return w + rest.replace(/\\[a-zA-Z]+/g, '').replace(/[{}]/g, '').length;
}
// chiều cao (px) một đoạn chữ ở bề rộng rong: tách dòng theo \\, công thức hiển thị \[…\] riêng dòng
export function caoChu(tex, rong = V.rongThe) {
  let h = 0;
  const src = String(tex || '').replace(/\\begin\{tikzpicture\}[\s\S]*?\\end\{tikzpicture\}/g, '');
  const doan = src.split(/(\\\[[\s\S]*?\\\]|\$\$[\s\S]*?\$\$)/);
  for (const d of doan) {
    if (!d.trim()) continue;
    if (/^(\\\[|\$\$)/.test(d)) { h += V.congThucRieng + (/\\[dt]?frac/.test(d) ? V.phanSo : 0); continue; }
    for (const dong of d.split(/\\\\/)) {
      if (!dong.trim()) continue;
      const n = Math.max(1, Math.ceil(rongChu(dong) * V.kiTu * 1.06 / rong));
      // mỗi \dfrac làm cao thêm dòng hiện ra chứa nó; nhiều phân số có thể cùng một dòng nên tính tối đa n dòng, không quá 2
      const soPS = (dong.match(/\\[dt]?frac/g) || []).length;
      h += n * V.dong + V.phanSoDong * Math.min(n, soPS, 2);
    }
  }
  return h;
}
// chiều cao một thẻ (đọc) trong khung thẻ vàng; \luuy không hiện tiêu đề "Cần nhớ" ở màn theo bước
export function caoThe(sc) {
  // ví dụ: các bước lời giải là hàng lưới cách nhau 8 px, khối bước có lề trên dưới ~10 px
  if (sc.type === 'vidu') return V.nhan + caoChu(sc.body) + caoChu(sc.sol) + String(sc.sol || '').split(/\\\\/).length * 8 + 10;
  return V.nhan + (sc.title && sc.kind !== 'luuy' ? V.tieuDe : 0) + caoChu(sc.body);
}
// lời Cherry của cả màn (bong bóng): quá 3 dòng (cỡ tối thiểu) thì vùng giữa thấp đi
function dongNoi(screens) {
  const t = screens.map(sc => [sc.cherry, sc.type === 'mau' ? sc.mau?.prompt : '', (sc.tap || sc.region)?.prompt].filter(Boolean).join(' ')).join(' ');
  return t.trim() ? Math.ceil(rongChu(t) * V.kiTu * 1.06 / V.rongNoi) : 0;
}
// phần làm (câu Thử ngay, hình mẫu…) dưới thẻ + dải phản hồi ở đáy khi đã trả lời
function caoLam(sc) {
  if (sc.quiz) {
    const q = sc.quiz, phan = Math.max(0, ...q.opts.map(o => caoChu(o.why + (o.ok ? '' : ' Cậu thử lại nhé.'), V.rongPhanHoi)));
    // màn theo bước không hiện nhãn "Thử ngay": phần làm bắt đầu ngay bằng câu hỏi (đo k8-b1: 1 dòng hỏi + 3 phương án = 249 px)
    return caoChu(q.q, V.rongHoi) + q.opts.reduce((h, o) => h + 10 + Math.max(56, caoChu(o.text) + 24), 0) + phan;
  }
  if (sc.type === 'sao') {
    const q = sc.q || {}, de = V.nhan + 32 + caoChu(q.stem, V.rongHoi);
    if (q.type === 'ex') return de + (q.opts || []).reduce((h, o) => h + 10 + Math.max(60, caoChu(o.t) + 26), 0) + V.dong * 2;
    if (q.type === 'extf') return de + (q.items || []).length * 70 + V.dong * 2;
    return de + 300; // bàn phím số
  }
  if (sc.type === 'calc') return 260;
  return V.dong * 2; // lệnh chạm/kéo đã lên bong bóng; còn dải phản hồi
}
/* Chiều cao ước của một màn gồm các lượt screens (thẻ, ví dụ… rồi một bước làm). Trả về {cao, the, vua}. */
export function uocMan(screens) {
  const doc = screens.filter(sc => ['read', 'vidu'].includes(sc.type) && !sc.toggle);
  const lam = screens.filter(sc => !doc.includes(sc));
  const coHinh = screens.some(sc => sc.figure || sc.fig);
  const the = doc.length ? V.hongThe + doc.reduce((h, sc) => h + caoThe(sc), 0) + (doc.length - 1) * 21 : 0;
  const coHoi = lam.some(sc => sc.quiz || sc.type === 'calc' || sc.type === 'sao');
  const hinh = !coHinh ? 0 : coHoi ? (the ? V.hinhChat : V.hinhHoi) : V.hinh;
  const phan = [hinh, the, ...lam.map(caoLam)].filter(Boolean);
  const cao = phan.reduce((a, b) => a + b, 0) + (phan.length - 1) * V.ganh;
  // Màn nào cũng có lời Cherry (thầy chốt 01/12/2026): bài không viết \cherry thì app thêm một câu dự phòng ngắn
  // (client/chat.js chatLoiDuPhong), nên bong bóng luôn hiện, ít nhất một dòng. Trước đó màn không lời ẩn bong bóng,
  // vùng giữa cao hơn ~10 px (V.khongNoi, đo k8-b1: 564 so với 554); nay không còn trường hợp ấy.
  const noi = Math.max(1, dongNoi(screens));
  const vung = V.vung - Math.max(0, noi - V.bongToiThieu) * V.dong;
  return { cao: Math.round(cao), the: Math.round(the), vung, vua: cao <= vung };
}
