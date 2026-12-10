import { parseHinhBuoc } from '../lib/latex.js';
import { uocMan } from '../lib/vua-man.js';
import { can, catTuyen, dangThuc, doVat, hopCn } from './hinhmau.js';
import { thIcon, TH_NAME } from './th-icon.js';
// Hình mẫu có thao tác: bảng KEO_THA ở client/hinh-mau-bang.js (bản thật tải từng loại hình khi bài cần)
import { KEO_THA, hmThieu, taiHinhMau } from './hinh-mau-bang.js';

// Cherry là bạn gái (thầy nhắc 29/11): khung tròn lùi ra để thấy tóc dài hai bên
// Ảnh Cherry thầy gửi 30/11 (scripts/cherry-anh.py): khuôn mặt trong ô tròn
// khuôn mặt = cùng ảnh toàn thân (client/art.js), khung SVG cắt vùng mặt: không tải thêm ảnh nào
// (chạy riêng chat.js trong bài kiểm thì không có CHERRY_IMG: ô tròn để trống)
const chatImg=m=>typeof CHERRY_IMG==='undefined'?'':CHERRY_IMG[m]||CHERRY_IMG['dong-vien'];
const chatFace=m=>`<span class="chat-avatar" aria-hidden="true"><svg viewBox="9.6 18.3 71 71"><image href="${chatImg(m)}" width="100" height="100"/></svg></span>`;
const CHAT_AVATAR=chatFace('dong-vien');
// Biểu cảm của Cherry theo tình huống (bộ 7 ảnh thầy gửi 01/12): câu hỏi → chống cằm; đúng → giơ ngón cái; sai → mỉm cười động viên;
// thẻ kiến thức → bóng đèn; Lưu ý → ngạc nhiên; xong trạm → hai tay giơ cao; mở bài → vẫy tay; còn lại → mỉm cười.
const CHAT_ASK=['sao','quiz','tap','region','slide','mau','calc','act'];
/* Nét mặt Cherry ở màn theo bước (thầy chốt 01/12/2026; 8 ảnh mới thầy duyệt 02/12/2026, bộ 15 ảnh client/art.js CHERRY_IMG):
   - đưa câu hỏi → suy-nghi; câu ngay sau một câu vừa sai, hoặc câu lấy sao khó (không \vuasuc) → co-len;
   - đã chọn đáp án câu lấy sao, chờ bấm Kiểm tra → hoi-hop; mở Gợi ý → thi-tham;
   - đúng → khen; đúng ngay liền ≥ 3 câu → an-mung (câu thứ 3, 5…) / vui (câu thứ 4, 6…);
   - sai lần đầu → dong-vien; sai lần 2 trở lên trong cùng câu → buon-tiec;
   - thẻ gọi tên ý mới (định nghĩa) → y-tuong; thẻ quy tắc, tính chất…, ví dụ, chỉ hình → chi-tay; Lưu ý → ngac-nhien;
   - màn giới thiệu, màn đầu chỉ có lời → chao (tổng kết trạm: chatKetMat; Ôn nhanh, Tóm tắt: doc-sach; thoát trạm: về bản đồ ngay, không tạm biệt).
   chuoi: số câu đúng ngay liền nhau tới màn này (chatChuoiDung); o.truocSai: câu trước có lần sai (chatTruocSai). */
const CHAT_CHON = st => st && (st.sel !== undefined || !!st.typed || (Array.isArray(st.tf) && st.tf.some(v => v !== undefined)));
export function chatMood(sc,st,first,chuoi=0,o={}){st=st||{};
  if(sc.type==='closing')return 'vui';
  if(CHAT_ASK.includes(sc.type)||sc.quiz){
    const xong=sc.type==='sao'?st.done&&st.last:sc.type==='calc'?st.steps===sc.calc?.items.length:st.correct||st.ok||st.done;
    if(xong)return chuoi>=3?(chuoi%2?'an-mung':'vui'):'khen';
    if(sc.type==='sao'&&!st.done&&CHAT_CHON(st.alt||st))return 'hoi-hop';
    if((st.sai||0)>=2||(sc.type==='sao'&&st.done))return 'buon-tiec'; // câu lấy sao xong mà lần hai vẫn sai
    if(st.tries||st.bad||st.msg||st.sai||st.waiting)return 'dong-vien';
    if(st.goiy)return 'thi-tham';
    return o.truocSai||(sc.type==='sao'&&!sc.q?.vuasuc)?'co-len':'suy-nghi'}
  if(sc.kind==='luuy')return 'ngac-nhien';
  if(sc.kind==='dinhnghia'||sc.type==='recap')return 'y-tuong';
  if(sc.kind||sc.type==='vidu')return 'chi-tay';
  if(first||sc.type==='opening')return 'chao';
  return sc.figure||sc.fig?'chi-tay':'dong-vien'}
// Câu hỏi gần nhất trước lượt i đã làm xong có lần sai (để câu kế tiếp Cherry cổ vũ "co-len")
export function chatTruocSai(screens,visits,i){for(let k=i-1;k>=0;k--){const r=chatDungNgay(screens[k],visits[k]);if(r!==null)return r===false}return false}
// Một câu đã làm xong: true = đúng ngay lần đầu, false = có lần sai; null = chưa xong hoặc không phải câu hỏi.
// state.sai: số lần chọn/chạm/đặt sai ở câu không tính điểm (đếm khi chấm); câu lấy sao: state.tries.
export function chatDungNgay(sc,st){st=st||{};
  if(sc.type==='sao')return st.done?!st.tries:st.tries?false:null;
  if(sc.type==='calc'){const n=sc.calc?.items.length||0,lan=Array.from({length:n},(_,i)=>(st['q'+i]||[]).length);
    return st.steps===n?lan.every(k=>k<=1):lan.some(k=>k>1)||st.waiting?false:null}
  if(!(sc.quiz||['tap','region','mau'].includes(sc.type)))return null;
  return st.correct?!st.sai:st.sai?false:null}
// Số câu đúng ngay lần đầu liền nhau, từ đầu trạm tới màn upto (gồm cả câu lấy sao); câu có lần sai thì đếm lại từ 0.
export function chatChuoiDung(screens,visits,upto){let n=0;
  for(let i=0;i<=upto&&i<visits.length;i++){const r=chatDungNgay(screens[i],visits[i]);if(r===true)n++;else if(r===false)n=0}
  return n}
/* Lời dự phòng (thầy chốt 01/12/2026: màn nào cũng có một câu ngắn của Cherry). Bài nên tự viết \cherry riêng cho từng màn
   (scripts/kiem-tram.mjs cảnh báo màn thiếu); màn nào vẫn thiếu thì app thêm một câu ngắn theo loại màn, xoay vòng cho đỡ lặp.
   Màn có lời riêng: có \cherry, hoặc lệnh \lamhinh/\chamhinh/\chamvung (lên bong bóng); câu lấy sao, kết trạm có lời riêng. */
const CHAT_DU_PHONG = {
  dinhnghia: ['Thẻ mới đây, đọc kĩ nhé!', 'Nhớ thẻ này nhé, \\ten!', 'Đọc chậm từng ý nhé!'],
  quytac: ['Quy tắc nè, nhớ kĩ nhé!', 'Ghi nhớ cách làm nhé, \\ten!', 'Làm theo quy tắc này nhé!'],
  luuy: ['Chỗ này hay nhầm lắm!', 'Để ý điều này nhé, \\ten!', 'Cẩn thận chỗ này nha!'],
  vidu: ['Xem tớ làm mẫu nhé!', 'Theo dõi từng bước nhé!', 'Ví dụ đây, \\ten!'],
  quiz: ['Cậu thử xem!', 'Đến lượt cậu, \\ten!', 'Chọn thử nhé!'],
  keo: ['Kéo thử xem nào!', 'Đến lượt cậu, \\ten!', 'Làm trên hình nhé!'],
  khac: ['Cùng xem tiếp nhé!', 'Tiếp nào, \\ten!'],
};
const CHAT_DP_LOAI = { dinhnghia: 'dinhnghia', quytac: 'quytac', tinhchat: 'quytac', dinhly: 'quytac', congthuc: 'quytac', nhanxet: 'quytac', luuy: 'luuy' };
export function chatThieuLoi(screens, ids) {
  const g = ids.map(i => screens[i]);
  if (!g.length || g.some(sc => ['sao', 'closing', 'opening', 'contents', 'recap'].includes(sc.type))) return false;
  return !g.some(sc => String(sc.cherry || '').trim() || (sc.type === 'mau' && sc.mau?.prompt) || (sc.tap || sc.region)?.prompt);
}
// loại màn theo lượt đầu (thứ học sinh thấy trước); k: số thứ tự màn trong trạm, để xoay vòng
export function chatLoiDuPhong(screens, ids, k = 0) {
  const sc = screens[ids[0]] || {};
  const loai = sc.type === 'read' ? CHAT_DP_LOAI[sc.kind] || 'khac' : sc.type === 'vidu' ? 'vidu' :
    sc.quiz || ['calc', 'act'].includes(sc.type) ? 'quiz' : ['mau', 'tap', 'region', 'slide'].includes(sc.type) ? 'keo' : 'khac';
  const list = CHAT_DU_PHONG[loai];
  return list[k % list.length];
}

/* ---------- Màn theo bước (thầy duyệt 01/12/2026, docs/man-hoc-mau/khuon.html) ----------
   Mỗi màn: Cherry + bong bóng ở trên, hình trọn bề ngang, thẻ kiến thức nền vàng, nút ở đáy.
   - chatGroups: gộp các lượt chỉ để đọc (thẻ, lưu ý, ví dụ) vào cùng màn với bước làm kế tiếp, miễn là
     không phải hai hình khác nhau (một màn chỉ có một sân khấu hình). Câu lấy sao, Kết trạm: màn riêng.
     Chỉ gộp khi cả màn vừa một màn điện thoại 390×844 không cuộn (thầy chốt 01/12/2026, ước bằng lib/vua-man.js):
     thẻ sát bước làm được ưu tiên ở lại cùng màn; thẻ không vừa thì thành màn đọc riêng, nút Tiếp tục.
   - chatTapNow: câu không tính điểm (Thử ngay, Cậu tính, chạm hình) chạm là chấm luôn; câu lấy sao vẫn bấm Kiểm tra.
   - chatMauAuto: hình mẫu kéo/chạm chấm ngay khi đã đúng hết hoặc vừa đặt/chọn sai; đúng mà chưa đủ thì chờ chạm tiếp. */
const CHAT_READ = ['read', 'vidu'];
const chatFigKey = sc => sc.figure ? sc.figure.src || JSON.stringify(sc.figure) : '';
export const chatFits = (screens, ids) => uocMan(ids.map(i => screens[i])).vua;
export function chatGroups(screens, fits = chatFits) {
  const groups = [];
  let run = [], key = ''; // run: các lượt đọc đang chờ bước làm
  // lượt đọc không đi cùng bước làm: gom liền nhau thành màn đọc riêng, miễn vừa một màn
  const reads = list => {
    let g = [];
    for (const i of list) { if (g.length && !fits(screens, [...g, i])) { groups.push(g); g = []; } g.push(i); }
    if (g.length) groups.push(g);
  };
  screens.forEach((sc, i) => {
    const k = chatFigKey(sc), read = CHAT_READ.includes(sc.type) && !sc.toggle;
    if ((k && key && k !== key) || sc.type === 'closing') { reads(run); run = []; key = ''; }
    key ||= k;
    if (read) { run.push(i); return; }
    let j = run.length; // giữ lại cùng màn các thẻ sát bước làm, chừng nào còn vừa
    while (j > 0 && fits(screens, [...run.slice(j - 1), i])) j--;
    reads(run.slice(0, j));
    groups.push([...run.slice(j), i]);
    run = []; key = '';
  });
  reads(run);
  return groups;
}
/* Màn giới thiệu (thầy chốt 01/12/2026), chỉ ở màn theo bước, thêm đúng một lần chạm "Bắt đầu".
   Màn riêng, không gộp vào màn đầu trạm: Cherry to ở giữa màn, bong bóng ngay dưới, chữ nhỏ bên dưới, nút ở đáy;
   không sân khấu hình, không thẻ.
   - trạm 1 (mở bài): "Chào \ten! Bài này mình cùng học <tên bài> nhé!" + chương, bài + danh sách tên các trạm;
   - trạm 2 trở đi: "Chào \ten! Trạm này ta cùng học <tên trạm> nhé!" + "Trạm k/n" + \muctieu.
   Tên viết thường chữ đầu cho tự nhiên. "Làm lại lấy 3 sao" (mode 'sao') vào thẳng câu lấy sao: không giới thiệu.
   Không có cú pháp mới trong .tex: lấy từ tên bài, tên trạm, \muctieu. */
const chatLower = s => String(s || '').charAt(0).toLowerCase() + String(s || '').slice(1);
export function chatIntro(trams, i, lesson, mode) {
  if (mode === 'sao' || !trams?.[i]) return null;
  const L = lesson || {};
  if (!i) return {
    face: 'chao', say: `Chào \\ten! Bài này mình cùng học ${chatLower(L.title || trams[0].name)} nhé!`,
    kick: [L.ch ? (typeof chLab === 'function' ? chLab(L.ch) : `Chương ${L.ch.n}. ${L.ch.title}`) : '', (typeof soBai === 'function' ? soBai(L) : (L.num ? `Bài ${L.num}` : ''))].filter(Boolean).join(' · '),
    list: trams.map(tr => tr.name), can: trams[0].cannho || [],
  };
  return {
    face: 'chao', say: `Chào \\ten! Trạm này ta cùng học ${chatLower(trams[i].name)} nhé!`,
    kick: `Trạm ${i + 1}/${trams.length}`, goal: trams[i].goal || '', can: trams[i].cannho || [],
  };
}
/* Màn tổng kết trạm (thầy góp 01/12/2026: "kết thúc một trạm chưa có gì để đánh dấu"), chỉ ở màn theo bước.
   Cherry ở giữa như màn giới thiệu: nét mặt theo sao (chatKetMat), "Cậu vừa học được" lấy tiêu đề các thẻ chính
   của trạm (chatKetHoc: định nghĩa, quy tắc, tính chất, định lý, công thức; tối đa 3), không có thẻ chính thì lấy \muctieu.
   Dữ liệu sao, Quả Cherry vàng, rương, nút đi tiếp do client/tram.js (saoDone → result.ket) đưa vào: luật sao không đổi. */
// Chip "Cần nhớ: …" ở màn giới thiệu (thầy chốt 01/12/2026): chỉ hiện kĩ năng nền app đã có nội dung (co(ma) trả về trạm cũ)
export function chatCanNho(can, co, text = s => s) {
  const list = (can || []).filter(c => co?.(c.ma));
  return list.length ? '<div class="mb-cns">' + list.map(c => `<button type="button" class="mb-cn" data-cn="${c.ma}">Cần nhớ: ${text(c.nhan)}</button>`).join('') + '</div>' : '';
}
/* Gợi ý của câu lấy sao: \goiy đầu tiên; câu chưa có \goiy thì câu đầu của \loigiai, miễn là câu ấy không chứa đáp án
   (phương án đúng, đáp số). Không có gì an toàn thì không có nút Gợi ý. */
export function chatGoiY(q) {
  if (q?.hints?.[0]) return q.hints[0];
  const sol = String(q?.sol || '').trim();
  if (!sol) return '';
  const dau = (sol.match(/^[\s\S]*?[.!?](?=\s|$)/) || [sol])[0].trim();
  const bo = v => String(v ?? '').replace(/\$|\s|\\,|\{|\}/g, '');
  const dap = [...(q.opts || []).filter(o => o.ok).map(o => o.t), ...(q.ans || [])].map(bo).filter(v => v.length);
  return dap.some(v => bo(dau).includes(v)) ? '' : dau;
}
export const CHAT_THE_CHINH = ['dinhnghia', 'quytac', 'tinhchat', 'dinhly', 'congthuc'];
export const chatKetMat = st => st >= 3 ? 'an-mung' : st > 0 ? 'khen' : 'dong-vien'; // 3 sao: ăn mừng (ảnh mới 02/12/2026)
export function chatKetHoc(tram, max = 3) {
  const seen = new Set(), list = [];
  for (const sc of tram?.chat?.parts?.[0]?.screens || []) {
    const title = String(sc.title || '').trim();
    if (sc.type !== 'read' || !CHAT_THE_CHINH.includes(sc.kind) || !title || seen.has(title)) continue;
    seen.add(title);
    list.push({ kind: sc.kind, title });
  }
  return list.length ? list.slice(0, max) : tram?.goal ? [{ kind: '', title: tram.goal }] : [];
}
export const chatTapNow = sc => ['quiz', 'calc', 'tap', 'region', 'mau'].includes(sc.type);
export function chatMauAuto(kind, p, state) {
  if (kind.can) return true;
  const trial = JSON.parse(JSON.stringify(state)), said = kind.check(p, trial) || '';
  return !!trial.correct || /^(sai|trung)/.test(said);
}

const CHAT_LABELS = {
  dinhnghia: 'Định nghĩa', quytac: 'Quy tắc', congthuc: 'Công thức', dinhly: 'Định lý',
  tinhchat: 'Tính chất', nhanxet: 'Nhận xét', luuy: 'Lưu ý', vidu: 'Ví dụ', tomtat: 'Tóm tắt',
};
const CHAT_ECHO = ['Tớ hiểu rồi', 'Tiếp đi Cherry', 'Tớ sẵn sàng rồi', 'Được, tiếp nào'];
const CHAT_FIGURES = { can, 'dang-thuc': dangThuc, 'cat-tuyen': catTuyen, 'do-vat': doVat, 'hop-cn': hopCn };
// Ảnh đời sống \anh: file riêng public/<thư mục>/<tên>.webp, tải khi tới lượt (loading=lazy), không nhúng vào app.
// Bản artifact một trang thay dòng dưới bằng bảng ảnh nhúng (scripts/build-artifact.mjs).
const CHAT_ANH_DATA = null;
const chatPhotoSrc = src => CHAT_ANH_DATA?.[src] || '/' + src;
const CHAT_TIKZ = /\\begin\{tikzpicture\}[\s\S]*?\\end\{tikzpicture\}/g;
const chatEscape = value => String(value ?? '').replace(/[&<>"']/g, c => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[c]);

/* ---------- Cập nhật lượt nhắn mà không làm nhảy chữ (thầy yêu cầu 28/11/2026) ----------
   Trước đây mỗi lần học sinh bấm, cả lượt nhắn bị xoá rồi vẽ lại: công thức hiện chữ thô cho tới khi MathJax
   vẽ xong, hình bị gỡ ra gắn lại, nên chữ co giãn, màn giật. Nay chỉ thay phần thật sự đổi:
   - phần tử có mã nguồn giống hệt thì giữ nguyên (kể cả công thức đã vẽ);
   - cùng loại phần tử, chỉ đổi thuộc tính (nút bị khóa, nút sai tô đỏ) thì sửa thuộc tính tại chỗ;
   - khung chỉ chứa phần tử con (khung kiến thức, danh sách bước) thì so tiếp từng con;
   - khung hình giữ nguyên, chỉ thay nội dung bên trong, giữ chiều cao cho tới khi ảnh mới tải xong;
   - phần mới thêm được ẩn tới khi MathJax vẽ xong rồi mới hiện. */
function chatMark(node) {
  for (const el of [node, ...node.querySelectorAll('*')]) {
    el.chatSrc = el.outerHTML;
    el.chatInner = el.innerHTML;
  }
}

function chatElementOnly(node) {
  return [...node.childNodes].every(child => child.nodeType === 1 || (child.nodeType === 3 && !child.textContent.trim()));
}

function chatSyncAttrs(node, fresh) {
  for (const { name } of [...node.attributes]) if (!fresh.hasAttribute(name)) node.removeAttribute(name);
  for (const { name, value } of [...fresh.attributes]) if (node.getAttribute(name) !== value) node.setAttribute(name, value);
}

function chatSwapFigure(node, fresh, onSwap) {
  const children = [...fresh.childNodes];
  const token = node.chatSwap = {};
  const swap = () => {
    if (node.chatSwap !== token) return;
    const height = node.offsetHeight;
    if (height) node.style.minHeight = height + 'px';
    node.replaceChildren(...children);
    const release = () => { if (node.chatSwap === token) node.style.minHeight = ''; };
    const images = [...node.querySelectorAll('img')].filter(img => !img.complete);
    if (!images.length) release();
    else {
      let left = images.length;
      for (const img of images) {
        const done = () => { if (--left <= 0) release(); };
        img.addEventListener('load', done, { once: true });
        img.addEventListener('error', done, { once: true });
      }
      setTimeout(release, 3000);
    }
    onSwap?.();
  };
  // Ảnh mới (bước tiếp của hình từng bước) được tải trước, ảnh cũ ở lại trên màn cho tới lúc đó.
  const sources = [...fresh.querySelectorAll('img')].map(img => img.getAttribute('src')).filter(Boolean);
  if (!sources.length || typeof Image !== 'function') return swap();
  let left = sources.length;
  const done = () => { if (--left <= 0) swap(); };
  for (const src of sources) {
    const probe = new Image();
    probe.onload = probe.onerror = done;
    probe.src = src;
  }
  setTimeout(swap, 1500);
}

export function chatMorph(parent, fresh, added = [], removed = [], onSwap) {
  const olds = [...parent.children];
  let k = 0;
  for (const item of [...fresh.children]) {
    const source = item.outerHTML, inner = item.innerHTML;
    let m = -1, node = null;
    for (let i = k; i < olds.length; i++) {
      if (olds[i].chatSrc === source) { m = i; node = olds[i]; break; }
    }
    if (!node) {
      const old = olds[k];
      if (old && old.tagName === item.tagName && old.getAttribute('class') === item.getAttribute('class')) {
        let kept = true;
        chatSyncAttrs(old, item);
        if (old.chatInner !== inner) {
          if (old.classList.contains('chat-figure')) chatSwapFigure(old, item, onSwap);
          else if (chatElementOnly(item) && chatElementOnly(old)) chatMorph(old, item, added, removed, onSwap);
          else kept = false;
        }
        if (kept) {
          old.chatSrc = source;
          old.chatInner = inner;
          m = k;
          node = old;
        }
      }
    }
    if (!node) {
      parent.insertBefore(item, olds[k] || null);
      chatMark(item);
      added.push(item);
      continue;
    }
    for (let i = k; i < m; i++) {
      removed.push(olds[i]);
      olds[i].remove();
    }
    k = m + 1;
  }
  for (let i = k; i < olds.length; i++) {
    removed.push(olds[i]);
    olds[i].remove();
  }
  return { added, removed };
}

function chatHinhBuoc(figure) {
  return figure?.kind === 'hinhbuoc' ? parseHinhBuoc(figure.src) : null;
}

function chatExampleSteps(value) {
  const tokens = String(value || '').match(/\\\[[\s\S]*?\\\]|\$(?:\\.|[^$\\])*\$|\\\\|\\.|[^\\$]+|[$\\]/g) || [];
  const lines = [''];
  for (const token of tokens) {
    if (token === '\\\\') lines.push('');
    else lines[lines.length - 1] += token;
  }
  return lines.map(line => line.trim()).filter(Boolean);
}

/* ---------- Lời giải ví dụ viết như giáo viên (thầy chốt 01/12/2026) ----------
   Không đánh số 1. 2. 3. Mỗi bước (dòng \\ của \vidu) thành một hàng của lưới hai cột, thẳng hàng ở dấu quan hệ:
   - bước chỉ là một biểu thức ($…$, không có =): nối chuỗi "= …" vào hàng trên; bước đầu thì viết lại
     biểu thức của đề trước ("Tính $A$." → A = bước 1, rồi = bước 2 …);
   - bước bắt đầu bằng "=": nối tiếp hàng trên;
   - bước có vế trái riêng (phương trình, bất phương trình, A = B): hàng mới, thẳng hàng ở dấu quan hệ, không thêm "=";
     riêng khi đang nối chuỗi tính mà bước chỉ có dấu "=" thì nối tiếp: = A = B;
   - bước có chữ ("Quy đồng mẫu: …", "Do đó …"): dòng chữ trọn hàng, cắt chuỗi.
   Hàng chỉ phụ thuộc các bước trước nó, nên bấm "Bước tiếp ›" chỉ thêm hàng, không vẽ lại hàng cũ. */
const CHAT_REL = /^(?:=|<|>|\\(?:leq?|geq?|neq?|approx|Leftrightarrow|Rightarrow|iff)(?![a-zA-Z]))/;
function chatRelation(tex) {
  let depth = 0;
  for (let i = 0; i < tex.length; i++) {
    const c = tex[i];
    if (c === '\\') {
      if (!depth && CHAT_REL.test(tex.slice(i))) return i;
      i += /^\\(?:[a-zA-Z]+|[\s\S])/.exec(tex.slice(i))[0].length - 1;
    } else if ('{(['.includes(c)) depth++;
    else if ('})]'.includes(c)) depth--;
    else if (!depth && '=<>'.includes(c)) return i;
  }
  return -1;
}
function chatOnlyEquals(tex) {
  for (let s = tex, r; (r = chatRelation(s)) >= 0; s = s.slice(r + 1)) if (s[r] !== '=') return false;
  return true;
}
function chatPureMath(line) {
  const m = /^\$((?:\\.|[^$\\])*)\$([\s\S]*)$/.exec(line.trim());
  // sau công thức chỉ được có đơn vị/ghi chú trong ngoặc và dấu câu: "$(-5)-3=-8$ (m)."
  if (!m || /\\begin/.test(m[1]) || !/^\s*(\((?:[^()$]|\$(?:\\.|[^$\\])*\$)*\))?\s*[.;,]?\s*$/.test(m[2])) return null;
  return { tex: m[1].trim(), tail: m[2].trim() };
}
function chatOrigin(body) {
  const m = /^(?:Tính|Rút gọn|Thu gọn|Bỏ ngoặc|Viết|Đưa|Khai triển|Biến đổi)(?=[\s:])[^$]*\$((?:\\.|[^$\\])*)\$/u
    .exec(String(body || '').trim());
  return m && chatRelation(m[1]) < 0 ? m[1].trim() : '';
}
export function chatSolutionRows(body, steps) {
  const origin = chatOrigin(body), rows = [];
  let mode = ''; // 'calc': đang nối chuỗi "= …"; 'eq': hàng có vế trái riêng; '': sau dòng chữ
  for (const line of steps) {
    const math = chatPureMath(line);
    if (!math) { rows.push({ line }); mode = ''; continue; }
    const { tex, tail } = math, at = chatRelation(tex);
    if (at === 0) { rows.push({ lhs: '', rhs: tex, tail }); mode ||= 'calc'; continue; }
    if (at < 0) {
      if (mode) rows.push({ lhs: '', rhs: '= ' + tex, tail });
      else if (origin && !rows.length) rows.push({ lhs: origin, rhs: '= ' + tex, tail });
      else rows.push({ lhs: tex, rhs: '', tail });
      mode = 'calc';
      continue;
    }
    if (mode === 'calc' && chatOnlyEquals(tex)) { rows.push({ lhs: '', rhs: '= ' + tex, tail }); continue; }
    const lhs = tex.slice(0, at).trim();
    mode = !rows.length && lhs.replace(/\s+/g, '') === origin.replace(/\s+/g, '') ? 'calc' : 'eq';
    rows.push({ lhs, rhs: tex.slice(at).trim(), tail });
  }
  return rows;
}

// Câu lấy sao trong chat của trạm (thầy chốt 30/11/2026): chấm đáp số như màn câu hỏi (client/app.js same()).
const saoNorm = s => String(s).replace(/\s/g, '').replace(/−/g, '-').replace(/,/g, '.');
function saoVal(s) {
  s = saoNorm(s);
  if (/^-?\d+(\.\d+)?\/-?\d+(\.\d+)?$/.test(s)) { const [a, b] = s.split('/').map(Number); return b ? a / b : NaN; }
  return /^-?\d*\.?\d+$/.test(s) ? Number(s) : NaN;
}
// dấu vân của một câu lấy sao: đề + phương án / các ý Đ-S (để biết câu tương tự có thật sự khác câu cũ không)
export const saoKey = q => JSON.stringify([q?.stem, (q?.opts || []).map(o => o.t).sort(), (q?.items || []).map(o => o.t).sort(), q?.ans]);
export function saoSame(a, b) {
  const x = saoVal(a), y = saoVal(b);
  return !isNaN(x) && !isNaN(y) ? Math.abs(x - y) < 1e-9 : saoNorm(a) === saoNorm(b);
}
// Bấm Kiểm tra câu lấy sao sớm hơn mốc này (tính từ lúc câu hiện ra) thì chưa chấm (02/12/2026)
export const SAO_NHANH_MS = 3000;
// Thang sao một lượt trạm (thầy chốt 02/12/2026): chỉ tính câu đúng ngay lần đầu. 4 câu: 4 → ★★★, 3 → ★★, 2 → ★ (qua trạm),
// dưới 2 → chưa qua. Bấm bừa (câu 4 phương án) qua trạm chỉ khoảng 15–25%; câu điền số gần như không đoán được.
export function saoThang(nOk, n) {
  if (!n) return 0;
  if (nOk >= n) return 3;
  if (n >= 3 && nOk >= n - 1) return 2;
  return nOk >= Math.ceil(n / 2) ? 1 : 0;
}
// Chấm một câu lấy sao. state: pick (ex) · tf[] (extf) · typed (exfb). Trả về {ok, ans, why}.
export function saoGrade(q, state) {
  if (q.type === 'ex') {
    const o = q.opts[state.pick];
    return { ok: !!o.ok, ans: o.t, why: o.ok ? '' : o.why || '' };
  }
  if (q.type === 'extf') {
    // Câu 4 ý trở lên: sai 1 ý vẫn tính đúng (đoán bừa được ≥ 3/4 chỉ khoảng 31%); ít ý hơn thì phải đúng hết (thầy chốt 30/11/2026)
    const n = q.items.length, bad = q.items.findIndex((it, i) => state.tf[i] !== it.ok);
    const right = q.items.filter((it, i) => state.tf[i] === it.ok).length;
    return { ok: n - right <= (n >= 4 ? 1 : 0), right, n,
      ans: q.items.map((it, i) => 'abcdef'[i] + ') ' + (state.tf[i] ? 'Đúng' : 'Sai')).join('; '),
      why: bad < 0 ? '' : q.items[bad].why || '' };
  }
  const ok = q.ans.some(a => saoSame(state.typed, a));
  const trap = !ok && (q.traps || []).find(x => saoSame(state.typed, x.a));
  return { ok, ans: state.typed, why: trap ? trap.why : '' };
}

export function chatPlan(chat, sao) {
  const lastPart = chat.parts.length + 1;
  const parts = [{ title: 'Mở đầu' }, ...chat.parts, { title: 'Kết bài' }];
  const screens = [];
  if (chat.modau) screens.push({ ...chat.modau, p: 0, type: 'opening', figure: chat.modau.fig });
  if (!chat.tram) screens.push({ p: 0, type: 'contents' });
  for (const [index, part] of chat.parts.entries()) {
    part.screens.forEach((screen, i) => {
      const { type, fig, state, after, toggle, stepStates, calc } = screen;
      if (screen.sum && !chat.summary) return; // \tomtat: chỉ hiện ở trang Tóm tắt
      const useShared = !i || state || after || toggle || stepStates ||
        ['tap', 'region', 'act', 'slide', 'steps'].includes(type) || calc?.items.some(item => item.state || item.after);
      const figure = fig || (useShared ? part.fig : null);
      screens.push({ ...screen, p: index + 1, figure,
        steps: type === 'vidu' ? chatExampleSteps(screen.sol) : null,
        frames: chatHinhBuoc(figure),
      });
    });
    if (!chat.tram) screens.push({ p: index + 1, type: 'recap' });
  }
  if (chat.tram && sao?.length) {
    // Trạm: câu lấy sao ngay trong chat, rồi lượt cuối hiện sao (app chấm, options.saoDone)
    sao.forEach((q, k) => screens.push({ p: chat.parts.length, type: 'sao', q, k, n: sao.length,
      cherry: k ? undefined : sao.length + ' câu lấy sao nhé!' }));
    screens.push({ p: lastPart, type: 'closing', sao: true });
  } else if (chat.ketbai) {
    const { fig, ...closing } = chat.ketbai;
    screens.push({ ...closing, p: lastPart, type: 'closing', figure: fig });
  } else {
    screens.push({ p: lastPart, type: 'closing',
      cherry: chat.onLai ? 'Cậu ôn xong trạm này rồi, \\ten! Quay lại học tiếp nhé.' : chat.tram ? 'Cậu học xong trạm này rồi, \\ten! Giờ tự làm vài câu để lấy sao nhé.' : undefined });
  }
  for (const sc of screens) {
    if (sc.type === 'opening') sc.frames = chatHinhBuoc(sc.figure);
  }
  return { parts, screens };
}

function chatMerge(base, change) {
  if (!change) return base;
  return { ...base, ...change, to: { ...base.to, ...change.to }, do: { ...base.do, ...change.do } };
}

function chatFigureState(sc, state) {
  let result = { ...sc.state };
  if (sc.toggle && Number.isInteger(state.toggle)) result = chatMerge(result, sc.toggle[state.toggle]?.state);
  if (sc.type === 'vidu') {
    for (const step of (sc.stepStates || []).slice(0, state.steps || 1)) result = chatMerge(result, step);
  }
  if (sc.type === 'act') {
    for (const act of sc.acts.slice(0, state.steps || 0)) result = chatMerge(result, act.state);
  }
  if (sc.type === 'calc') {
    for (const item of sc.calc.items.slice(0, state.steps || 0)) result = chatMerge(chatMerge(result, item.state), item.after);
  }
  if (state.hit) {
    const color = state.correct ? 'luc' : 'do';
    result = sc.type === 'tap' ? chatMerge(result, { to: { [state.hit]: color } }) :
      { ...result, vung: state.hit };
  }
  if (state.correct) result = chatMerge(result, sc.after);
  if (sc.type === 'steps' || sc.type === 'opening' && sc.nutbuoc) result.buoc = state.steps || 1;
  return result;
}

function chatOrder(length) {
  const items = Array.from({ length }, (_, i) => i);
  for (let i = length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
}

function chatStorage(topic, options) {
  const key = topic.id && options.persist !== false && !options.teacher ? 'ltt-chat:' + topic.id : '';
  const scope = 'account:' + (options.progressScope || '');
  let fingerprint = 0;
  for (const c of JSON.stringify(topic.chat)) fingerprint = (Math.imul(fingerprint, 31) + c.codePointAt(0)) | 0;
  function readAll() {
    return JSON.parse(localStorage.getItem(key) || '{}') || {};
  }
  return {
    read() {
      if (!key) return null;
      try {
        const saved = readAll()[scope];
        return saved?.fingerprint === fingerprint && Array.isArray(saved.visits) ? saved : null;
      } catch { return null; }
    },
    write(data) {
      if (!key) return;
      try {
        const saved = readAll();
        if (data) saved[scope] = { ...data, fingerprint };
        else delete saved[scope];
        if (Object.keys(saved).length) localStorage.setItem(key, JSON.stringify(saved));
        else localStorage.removeItem(key);
      } catch { /* Việc học vẫn hoạt động khi trình duyệt chặn bộ nhớ. */ }
    },
  };
}

export function renderChatLesson(root, topic, options = {}) {
  if (!topic.chat) return;
  const { parts, screens } = chatPlan(topic.chat, options.sao);
  const lastPart = parts.length - 1;
  const name = String(options.studentName || '').trim().split(/\s+/).at(-1);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Âm thanh bước không tính điểm (thầy góp 01/12/2026): options.sfx là sfx của app (client/fx.js, đã theo nút tắt âm).
  // Câu lấy sao lần đầu đã có âm ở onSaoAnswer (client/tram.js), ở đây không kêu lại.
  const am = (k, x) => { try { options.sfx?.[k]?.(x); } catch (e) { /* không có âm thì thôi */ } };
  const storage = chatStorage(topic, options);
  const buoc = !!options.buoc; // màn theo bước thay cho chat cuộn
  const saved = storage.read();
  let visits = saved?.visits.slice(0, screens.length) || [];
  // Câu lấy sao: mở lại trạm thì làm lại từ câu đầu (phần học vẫn giữ), trừ khi đúng lượt câu đang làm dở
  // (options.saoId: client/tram.js giữ nguyên bộ câu của lượt; sửa 08/12/2026, Back/tắt app giữa lúc làm câu lấy sao không mất bài)
  const firstSao = screens.findIndex(sc => sc.type === 'sao');
  const cungLuot = !!options.saoId && saved?.saoId === options.saoId;
  if (firstSao >= 0 && visits.length > firstSao && !cungLuot) visits = visits.slice(0, firstSao);
  if (options.fresh) { visits = []; storage.write(null); } // học lại từ đầu (sai hết câu lấy sao)
  let complete = Boolean(saved?.complete && visits.length === screens.length);
  // màn giới thiệu: chỉ khi vào trạm từ đầu (đang học dở thì vào thẳng màn đang học)
  const intro = buoc && options.intro && !options.startAtSao && !visits.length ? options.intro : null;
  // Học tới đâu tải tới đó (thầy chốt 02/12/2026, client/hinh-mau-bang.js): hình mẫu bài cần mà máy chưa có thì tải ngay.
  // Có màn giới thiệu: màn hiện liền, nút Bắt đầu chờ tải hình xong (rồi mới tải trước ảnh, công thức như cũ).
  // Không có màn giới thiệu (đang học dở, Ôn nhanh, xem tóm tắt): hiện "Đang tải hình…" tới khi xong rồi mới vẽ bài.
  const thieuHinh = hmThieu(topic.chat);
  if (thieuHinh.length && !intro) {
    const out = { restart() {}, showSummary() {} };
    const cho = (lan = 0) => {
      root.innerHTML = `<div class="hm-cho"><p>${lan ? 'Mạng yếu, Cherry đang thử tải lại hình…' : 'Đang tải hình…'}</p></div>`;
      taiHinhMau(thieuHinh).then(() => { if (root.isConnected) Object.assign(out, renderChatLesson(root, topic, options)); },
        () => { if (root.isConnected) setTimeout(() => root.isConnected && cho(lan + 1), 3000); });
    };
    cho();
    return out;
  }
  if (thieuHinh.length) {
    const goc = options.chuanBi;
    // Màn đầu được vẽ sẵn sau màn giới thiệu từ trước khi hình tải xong (hiện "Hình đang chờ dịch"): tải xong thì vẽ lại
    // màn đang hiện (sửa 02/12/2026, k8-b4 trạm 1 mở bằng hình dien-tich: lần đầu trong phiên hình kẹt ở chữ chờ).
    const veLai = () => { if (root.isConnected && visits.length) refresh(); };
    options = { ...options, chuanBi: btn => {
      if (!btn) return taiHinhMau(thieuHinh).then(() => { veLai(); return goc?.(btn); });
      const nhan = btn.innerHTML;
      btn.disabled = true;
      btn.innerHTML = '<span class="tt-cho">Đang chuẩn bị…</span>';
      const doi = () => taiHinhMau(thieuHinh).catch(() => new Promise(ok => setTimeout(ok, 3000)).then(doi));
      return doi().then(() => { veLai(); btn.innerHTML = nhan; btn.disabled = false; return goc?.(btn); });
    } };
  }
  let busy = false, focusedPart = 0, seenOptions = 0, toastTimer;
  const anchors = new Map(), rows = [];
  const title = options.title || topic.title || 'Chat với Cherry';
  const praise = ['Giỏi quá, \\ten!', 'Chuẩn luôn!', 'Cậu nhanh thật!', 'Chính xác!'];
  // Trạm kỹ năng: một phần duy nhất, thanh trên ghi "Bài N · Trạm i/n" (options.title)
  const partLabel = p => topic.chat.tram ? (options.title || parts[1]?.title || '') : p === 0 || p === lastPart ? parts[p].title :
    topic.chat.summary ? 'Trạm ' + p + '. ' + parts[p].title : 'Phần ' + p + '/' + (lastPart - 1) + ' · ' + parts[p].title;
  const typeset = node => {
    if (options.typeset) return Promise.resolve(options.typeset(node)).catch(() => {});
    const math = globalThis.MathJax;
    return Promise.resolve(math?.startup?.promise?.then(() => node.isConnected && math.typesetPromise([node])).catch(() => {}));
  };
  const clearMath = node => globalThis.MathJax?.typesetClear?.([node]);
  const placeholder = () => '<div class="chat-placeholder">' +
    chatEscape(options.figurePlaceholder || 'Hình TikZ, sẽ hiện sau khi nạp lên app') + '</div>';
  const staticFigure = source => options.renderTikz?.(source) || placeholder();

  function text(value) {
    const source = String(value ?? '').replace(/\\ten\b/g, () => name || 'cậu');
    const tokens = /\\begin\{tikzpicture\}[\s\S]*?\\end\{tikzpicture\}|\\\[[\s\S]*?\\\]|\$\$[\s\S]*?\$\$|\\\([\s\S]*?\\\)|\$(?:\\.|[^$\\])*\$|\\textbf\s*\{([^{}]*)\}|\\bt\s*\{([a-z]+)\}|\\\\/g;
    let result = '', from = 0;
    for (const match of source.matchAll(tokens)) {
      const token = match[0];
      result += chatEscape(source.slice(from, match.index));
      if (token.startsWith('\\begin{tikzpicture}')) result += '<div class="chat-figure">' + staticFigure(token) + '</div>';
      else if (token.startsWith('\\[') || token.startsWith('$$')) result += '<div class="chat-math">' + chatEscape(token) + '</div>';
      else if (match[1] !== undefined) result += '<strong>' + text(match[1]) + '</strong>';
      else if (match[2] !== undefined) result += thIcon(match[2]) || chatEscape(token); // \bt{tao}: biểu tượng
      else if (token === '\\\\') result += '<br>';
      else result += chatEscape(token);
      from = match.index + token.length;
    }
    return result + chatEscape(source.slice(from));
  }

  const bubble = (value, question = false) => `<div class="chat-bubble${question ? ' chat-question' : ''}">${text(value)}</div>`;
  const answer = value => `<div class="chat-answer">${text(value)}</div>`;
  const tag = (label, kind = '') => `<span class="chat-label" data-kind="${kind}">${chatEscape(label)}</span>`;
  const feedback = (value, style = '') => `<div class="chat-feedback"${style ? ' data-' + style : ''} role="status">${text(value)}</div>`;
  const action = (id, label, disabled = false) => `<button type="button" class="chat-action" data-${id}${disabled ? ' disabled' : ''}>${text(label)}</button>`;
  // Nút đi tiếp và nút quay lại cùng một hàng: quay lại nhỏ, bên trái; đi tiếp chính, bên phải.
  const stepRow = (back, forward) => back || forward ? `<div class="chat-step-row">${back}${forward}</div>` : '';
  const backAction = (id, label) => `<button type="button" class="chat-action chat-back" data-${id}>‹ ${text(label)}</button>`;
  const activeScreen = () => screens[visits.length - 1];
  const setTitle = p => { focusedPart = p; if (!buoc) current.textContent = partLabel(p); };
  const save = () => storage.write({ visits, complete, saoId: options.saoId || '' });
  const scrollNow = (node, animation = true) => {
    // vạch chia phần bị ẩn trong trạm (display:none, không có vị trí): cuộn tới lượt ngay sau nó
    while (node && node !== 'end' && !node.getClientRects().length) node = node.nextElementSibling || 'end';
    if (!node) return;
    const top = node === 'end' ? feed.scrollHeight :
      node.getBoundingClientRect().top - feed.getBoundingClientRect().top + feed.scrollTop - 9;
    feed.scrollTo({ top: Math.max(0, top), behavior: animation && !reduced ? 'smooth' : 'instant' });
  };
  /* Tự trôi xuống lượt mới (sửa lỗi 01/12/2026): lúc vừa thêm, công thức còn ẩn chờ MathJax và ảnh chưa tải nên
     lượt mới chưa có chiều cao, cuộn bị chặn ở đáy cũ; vẽ xong thì không ai cuộn lại, học sinh phải tự vuốt.
     Nay ghi nhớ đích cuộn và cuộn lại mỗi khi luồng chat đổi chiều cao (ResizeObserver) trong 3 giây,
     trừ khi học sinh tự vuốt/lăn. */
  let follow = null;
  const scroll = (node, animation = true) => {
    if (!node) return;
    follow = { node, until: Date.now() + 3000 };
    scrollNow(node, animation);
  };
  const unfollow = () => { follow = null; };

  function figureHTML(sc, state, live = false) {
    const figure = sc.figure;
    if (!figure) return '';
    const view = chatFigureState(sc, state);
    const renderer = CHAT_FIGURES[figure.mau?.name];
    let html;
    if (KEO_THA[figure.mau?.name]) {
      html = KEO_THA[figure.mau.name].draw(figure.mau.params, sc.type === 'mau' ? state : {}, { live: live && sc.type === 'mau' && !state.correct });
    } else if (renderer) {
      html = renderer(figure.mau.params, view, {
        tap: live && sc.type === 'tap' && !state.correct,
        region: live && sc.type === 'region' && !state.correct,
        slide: sc.type === 'slide' && (state.correct ? 'to' : true),
      });
    } else if (sc.frames) {
      const frame = sc.frames.frames[Math.max(0, Math.min(sc.frames.frames.length, view.buoc || 1) - 1)];
      html = frame ? staticFigure(frame) : placeholder();
    } else html = staticFigure(figure.src);
    return html ? `<div class="chat-figure">${html}</div>` : '';
  }

  function quizHTML(quiz, state, live, index, isCalc = false) {
    if (!quiz) return '';
    const id = 'q' + index;
    const attempts = state[id] || [];
    const order = state['order' + index] || (state['order' + index] = chatOrder(quiz.opts.length));
    const last = quiz.opts[attempts.at(-1)];
    const locked = attempts.includes(order.find(i => quiz.opts[i]?.ok));
    const sel = state['sel' + index];
    let content = bubble(quiz.q, true);
    // Chạm chỉ để chọn (đổi được), bấm Kiểm tra mới chấm (thầy chốt 30/11/2026). Đáp án luôn hiện đủ:
    // đang làm thì nút chọn; xong thì đúng xanh, đã chọn sai đỏ, còn lại mờ.
    for (const i of order) {
      const wrong = attempts.includes(i) && !quiz.opts[i].ok;
      if (live && !locked) {
        const disabled = state.waiting || (wrong && !isCalc);
        content += `<button class="chat-choice" type="button" data-option="${index},${i}" aria-pressed="${sel === i}"${wrong ? ' data-wrong' : ''}${disabled ? ' disabled' : ''}><span>${text(quiz.opts[i].text)}</span></button>`;
      } else if (attempts.length) {
        content += `<div class="chat-choice" data-mark="${quiz.opts[i].ok ? 'right' : wrong ? 'wrong' : 'dim'}"><span>${text(quiz.opts[i].text)}</span></div>`;
      }
    }
    if (last) {
      const intro = last.ok && state['praise' + index] ? state['praise' + index] + ' ' : '';
      const why = last.why.replace(/^(Đúng rồi|Đúng hướng|Chính xác|Chuẩn|Đúng)[!.:]?\s+/u, '');
      // \sai[k6-b6:3]: lỗi do hổng kĩ năng nền thì kèm nút "Ôn lại: …" mở Ôn nhanh (thầy chốt 01/12/2026)
      const cn = !last.ok && last.onlai && cnOf(last.onlai) && options.cannhoTram?.(last.onlai) ? cnOf(last.onlai) : null;
      content += cn ? `<div class="chat-feedback" data-wrong role="status">${text(last.why + ' Cậu thử lại nhé.')} <button type="button" class="chat-cn" data-cn="${chatEscape(cn.ma)}">Ôn lại: ${text(cn.nhan)} ›</button></div>`
        : feedback(last.ok ? intro + why : last.why + ' Cậu thử lại nhé.', last.ok ? '' : 'wrong');
    }
    return content; // nút Kiểm tra là nút dưới cùng (dock), không đặt trong chat

  }

  function knowledgeHTML(sc, count) {
    const label = tag(CHAT_LABELS[sc.kind || sc.type] || 'Kiến thức', sc.kind || sc.type);
    let body = sc.body || '';
    if (sc.steps?.length) body = body.replace(CHAT_TIKZ, '');
    const title = sc.title ? '<h2>' + text(sc.title) + '</h2>' : '';
    const math = tex => tex ? text('$' + tex + '$') : '';
    const steps = sc.steps?.length ? '<div class="chat-steps">' + chatSolutionRows(sc.body, sc.steps.slice(0, count)).map(row =>
      row.line !== undefined ? '<div class="chat-line">' + text(row.line) + '</div>' :
        `<div class="chat-eq"><span>${math(row.lhs)}</span><span>${math(row.rhs)}${row.tail ? (/^[.;,]/.test(row.tail) ? '' : ' ') + text(row.tail) : ''}</span></div>`,
    ).join('') + '</div>' : '';
    return `<div class="chat-knowledge">${label}${title}<div>${text(body)}</div>${steps}</div>`;
  }

  /* Câu lấy sao trong chat (thầy chốt 30/11/2026): sao chỉ tính lần trả lời đầu.
     Sai lần đầu: Cherry chỉ nhắc (KHÔNG lộ đáp án), học sinh tự làm lại một lần: cùng câu (đáp án đã chọn sai bị gạch)
     hoặc câu tương tự nếu câu có tham số. Làm xong lần hai mới hiện đáp án và lời giải. */
  const SAO_KEYS = ['7', '8', '9', '⌫', '4', '5', '6', '−', '1', '2', '3', '/', '0', ','];
  // st: trạng thái một câu {sel, pick, bad[], tf[], tfOrder, typed, done, last, why}. open: đang làm. reveal: hiện đáp án.
  // p: tiền tố data-sao ('' cho câu chính, 'p.' cho câu tương tự).
  function saoQuestionHTML(q, st, open, reveal, p) {
    const bad = st.bad || [];
    if (open && !st.t0) st.t0 = Date.now(); // lúc câu hiện ra: bấm Kiểm tra quá nhanh thì chưa chấm (SAO_NHANH_MS)
    let h = bubble(q.stem, true);
    if (q.type === 'ex') {
      const order = st.order || (st.order = chatOrder(q.opts.length));
      for (const i of order) {
        if (open) {
          const crossed = bad.includes(i);
          h += `<button class="chat-choice" type="button" data-sao="${p}sel:${i}" aria-pressed="${st.sel === i}"${crossed ? ' data-wrong disabled' : ''}><span>${text(q.opts[i].t)}</span></button>`;
        } else {
          const mark = reveal && q.opts[i].ok ? 'right' : bad.includes(i) ? 'wrong' : 'dim';
          if (buoc && reveal && mark === 'dim') continue; // màn theo bước: xong câu chỉ giữ đáp án đúng và đáp án đã chọn sai, đủ chỗ cho lời giải
          h += `<div class="chat-choice" data-mark="${mark}"><span>${text(q.opts[i].t)}</span></div>`;
        }
      }
    }
    if (q.type === 'extf') {
      // thứ tự các ý xáo mỗi lần làm; a), b)… theo vị trí hiện ra; chỉ tô đúng/sai từng ý khi đã hiện đáp án
      const tf = st.tf || [], order = st.tfOrder || (st.tfOrder = chatOrder(q.items.length));
      h += '<div class="sao-tf">' + order.map((i, k) => {
        const it = q.items[i], mark = reveal ? (tf[i] === it.ok ? ' ok' : ' no') : '';
        const btn = (v, label) => `<button type="button" data-sao="${p}tf:${i}:${v}" aria-pressed="${tf[i] === !!v}"${open ? '' : ' disabled'}>${label}</button>`;
        return `<div class="sao-row${mark}"><span>${'abcdef'[k]}) ${text(it.t)}</span><span class="sao-tfb">${btn(1, 'Đ')}${btn(0, 'S')}</span></div>`;
      }).join('') + '</div>';
    }
    if (q.type === 'exfb') {
      const shown = open ? st.typed : st.typed || st.prevTyped;
      h += `<div class="sao-box${reveal ? (st.last ? ' ok' : ' no') : ''}" aria-live="polite">${shown ? chatEscape(shown) : '<i>Nhập đáp số</i>'}</div>`;
      if (open) h += '<div class="sao-pad">' + SAO_KEYS.map(k => `<button type="button" data-sao="${p}key:${k}">${k}</button>`).join('') + '</div>';
    }
    if (open && st.nhanh) h += feedback('Đọc kĩ đề đã nhé!', 'warn');
    if (reveal && !st.last) {
      // câu chọn đáp án: đáp án đúng đã tô xanh ngay trên, không nhắc lại bằng chữ
      const right = q.type === 'ex' ? '' : 'Đáp án: ' + (q.type === 'extf'
        ? st.tfOrder.map((i, k) => 'abcdef'[k] + ') ' + (q.items[i].ok ? 'Đ' : 'S')).join(' · ') : q.ans[0]);
      h += feedback([st.why, right].filter(Boolean).join(' ') || 'Chưa đúng.', 'wrong');
    }
    return h;
  }
  // Lời nhắc sau lần sai đầu: không chứa đáp án
  function saoHint(q, state) {
    if (q.type === 'extf') {
      const right = q.items.filter((it, i) => state.firstTf?.[i] === it.ok).length;
      return 'Đúng ' + right + '/' + q.items.length + ' ý. Cậu xem lại từng ý nhé!';
    }
    return (state.firstWhy ? state.firstWhy + ' ' : 'Chưa đúng. ') + 'Cậu thử lại nhé!';
  }
  function saoHTML(sc, state, live) {
    const q = sc.q, done = !!state.done, alt = state.alt;
    // Gợi ý miễn phí (thầy chốt 01/12/2026: không mất Quả Cherry vàng): nút trong bong bóng, chỉ hiện khi em bấm; Cherry nói một dòng hướng đi
    const cq = alt ? alt.q : q, goiy = !done && buoc ? chatGoiY(cq) : '';
    let h = `<span class="chat-label" data-kind="sao">${chatEscape('Câu ' + (sc.k + 1) + '/' + sc.n + ' · lấy sao')}${goiy && !state.goiy && live ? ' <button type="button" class="chat-goiy-btn" data-goiy>Gợi ý</button>' : ''}</span>`;
    if (goiy && state.goiy) h += `<span class="chat-label chat-goiy" data-kind="sao">${text(goiy)}</span>`;
    if (!alt) {
      // cùng một câu: lần 1, (nhắc), lần 2 trên chính câu đó
      h += saoQuestionHTML(q, state, live && !done, done, '');
      if (state.tries === 1 && !done) h += feedback(saoHint(q, state), 'wrong');
    } else {
      // có câu tương tự: câu gốc giữ dấu đã chọn (chưa lộ đáp án cho tới khi xong), rồi câu tương tự
      // màn theo bước: bỏ câu gốc, chỉ còn lời nhắc rồi câu tương tự, để cả màn không phải cuộn (thầy chốt 01/12/2026)
      if (!buoc) h += saoQuestionHTML(q, state, false, false, ''); // câu gốc không lộ đáp án; lời giải là của câu tương tự
      if (!buoc || !alt.done) h += feedback(saoHint(q, state), 'wrong');
      // màn theo bước: làm xong câu tương tự thì bỏ nhãn "Câu tương tự" để còn chỗ cho lời giải (học thử 02/12/2026: Đ/S + lời giải cuộn 6 px)
      h += (buoc && alt.done ? '' : tag('Câu tương tự', 'again')) + saoQuestionHTML(alt.q, alt, live && !alt.done, alt.done, 'p.');
    }
    if (done) {
      const last = alt || state;
      if (state.ok && state.partial) h += feedback('Đúng ' + state.partial + ' ý! ' + (state.why || '')); // câu Đ/S đúng 3/4 ý
      else if (state.ok) h += feedback(state.praise || 'Chính xác!');
      else if (last.last) h += feedback('Đúng rồi! Lần này cậu tự làm được.');
      const solQ = alt ? alt.q : q;
      if (!state.ok && solQ.sol) h += `<div class="chat-knowledge">${tag('Lời giải', 'vidu')}<div>${text(solQ.sol)}</div></div>`;
    }
    return h;
  }

  function blockHTML(sc, state, live) {
    let html = sc.cherry ? bubble(sc.cherry) : '';
    if (sc.anh) html += `<div class="chat-photo"><img src="${chatEscape(chatPhotoSrc(sc.anh.src))}" alt="${chatEscape(sc.anh.alt)}" width="600" height="400" loading="lazy" decoding="async"></div>`;
    if (sc.type === 'mau') html += bubble(sc.mau.prompt, true); // hình mẫu tập hợp: lệnh đứng trên hình
    html += figureHTML(sc, state, live);
    if (sc.type === 'opening') {
      html += bubble(sc.cauhoi, true) + bubble('Học xong bài này, cậu sẽ tự trả lời được.');
      if (sc.nutbuoc && sc.frames?.caps.length) {
        if (state.steps > 1) html += bubble(sc.frames.caps[state.steps - 1]);
        if (live && state.steps !== sc.frames.caps.length) html += stepRow('', action('frame', sc.nutbuoc));
      }
    }
    if (sc.type === 'contents') {
      html += bubble('Bài học hôm nay', true) + '<div class="chat-knowledge"><ol>' +
        parts.slice(1, -1).map(part => '<li>' + text(part.title) + '</li>').join('') + '</ol></div>';
    }
    if (['read', 'vidu'].includes(sc.type)) {
      const count = state.steps || 1;
      html += knowledgeHTML(sc, count);
      if (live && count < (sc.steps?.length || 0)) html += stepRow('', action('step', 'Bước tiếp ›'));
    }
    if (sc.type === 'mau') {
      // hình mẫu tập hợp: lệnh ngắn, khen khi xong, nhắc ngắn khi sai (một dòng, thay chỗ dòng cũ)
      if (state.correct) html += feedback(sc.mau.ok);
      else if (state.msg) html += feedback(state.msg, 'wrong');
    }
    if (sc.type === 'tap' || sc.type === 'region') {
      const prompt = sc.tap || sc.region;
      html += bubble(prompt.prompt, true);
      if (state.correct) html += feedback(prompt.ok);
      else if (state.hit) html += feedback(prompt.nhac?.[state.hit] || prompt.hint || 'Nhìn lại hình rồi chạm lần nữa nhé.', 'wrong');
    }
    if (sc.type === 'quiz' || sc.type === 'closing') {
      if (sc.quiz) html += tag(sc.label || 'Thử ngay') + quizHTML(sc.quiz, state, live, 0);
      if (sc.emdahoc?.length && (!sc.quiz || state.correct)) {
        html += '<div class="chat-knowledge"><h2>Cậu đã học</h2><ul>' +
          sc.emdahoc.map(item => '<li>' + text(item) + '</li>').join('') + '</ul></div>';
      }
    }
    if (sc.type === 'calc') {
      html += tag('Cậu tính');
      const count = state.steps || 0;
      for (const [index, quiz] of sc.calc.items.entries()) {
        if (index > count) break;
        html += quizHTML(quiz, state, live && index === count, index, true);
      }
      if (count === sc.calc.items.length && sc.calc.ketluan) html += feedback(sc.calc.ketluan);
    }
    if (sc.type === 'act') {
      const count = state.steps || 0;
      for (const act of sc.acts.slice(0, count)) html += answer(act.label) + feedback(act.say, act.warn ? 'warn' : '');
      if (live && sc.acts[count]) html += action('step', sc.acts[count].label);
    }
    if (sc.type === 'steps' && sc.frames) {
      const index = (state.steps || 1) - 1;
      html += tag('Hình từng bước') + bubble('Bước ' + (index + 1) + '/' + sc.frames.caps.length + '. ' + sc.frames.caps[index]);
      if (live) html += stepRow(index ? backAction('back-frame', 'Bước trước') : '',
        index + 1 < sc.frames.caps.length ? action('frame', 'Bước sau ›') : '');
    }
    if (sc.type === 'slide') {
      html += state.correct ? feedback(sc.slide.after) : live ? action('slide', sc.slide.label, state.waiting) : '';
    }
    if (sc.toggle) {
      sc.toggle.forEach((choice, i) => {
        if (live) html += `<button class="chat-action" type="button" data-toggle="${i}" aria-pressed="${state.toggle === i}">${text(choice.label)}</button>`;
      });
    }
    if (sc.type === 'recap') {
      html += bubble('Xong phần ' + sc.p + ' rồi, ' + (name || 'cậu') + '! Cậu thấy phần này thế nào?', true);
      if (state.recap) html += answer('Hơi rối, nhắc lại giúp tớ') + bubble(parts[sc.p].recap || 'Mở Tóm tắt để xem các ý chính nhé.');
    }
    if (sc.type === 'sao') html += saoHTML(sc, state, live);
    if (sc.type === 'closing' && sc.sao && state.result) {
      html += bubble(state.result.say) + (state.result.html ? `<div class="chat-stars">${state.result.html}</div>` : '') + (state.result.after || '');
      if (live && state.result.retry) html += action('sao="retry"', state.result.retry);
    }
    if (sc.type === 'lab') html += options.renderLab?.(sc) || '';
    if (sc.type === 'giaimau') {
      const clean = sc.body.replace(/\\(?:begin|end)\{giaimau\}/g, '').replace(CHAT_TIKZ, '');
      const prompt = clean.match(/\\de\s*\{([^{}]*)\}/)?.[1];
      if (prompt) html += bubble(prompt);
    }
    if (state.echo) html += answer(state.echo);
    return html;
  }

  // Chỉ trang Tóm tắt (phần Lý thuyết riêng, bảng chọn trên bản đồ): không chat, không đụng tiến độ học.
  if (options.summaryOnly) {
    const acts = options.summaryActions || [];
    root.innerHTML = `<div class="cherry-chat chat-summary-page" role="region" aria-label="${chatEscape('Tóm tắt · ' + title)}">
      <div class="chat-top">${options.onClose ? '<button class="chat-close" type="button" data-close aria-label="Đóng tóm tắt">×</button>' : ''}
        ${chatImg('doc-sach') ? `<img class="chat-sumface" alt="" width="44" height="44" src="${chatImg('doc-sach')}">` : ''}<div class="chat-sumtitle"><small>${chatEscape(options.summaryKick || 'Tóm tắt lý thuyết')}</small><b>${chatEscape(title)}</b></div></div>
      <div class="chat-feed"><div class="chat-summary-inner">${summaryHTML()}</div></div>
      ${acts.length ? `<div class="chat-dock">${acts.map((x, i) => `<button type="button" data-act="${i}"${x.alt ? ' class="chat-recap-button"' : ''}>${chatEscape(x.label)}</button>`).join('')}</div>` : ''}
    </div>`;
    const page = root.firstElementChild;
    page.querySelector('[data-close]')?.addEventListener('click', () => options.onClose?.());
    page.querySelectorAll('[data-act]').forEach(b => b.addEventListener('click', () => acts[+b.dataset.act].onClick?.()));
    typeset(page);
    return {};
  }
  const turn = html => `<div class="chat-turn">${CHAT_AVATAR}<div class="chat-col">${html}</div></div>`;
  if (buoc) root.innerHTML = `<div class="cherry-chat is-tram is-buoc${intro ? ' mb-intro-on' : ''}" role="region" aria-label="${chatEscape(title)}">
    <div class="mb-top">${options.onClose ? '<button class="chat-close" type="button" data-close aria-label="Đóng">×</button>' : ''}
      <div class="chat-progress" role="progressbar" aria-label="Tiến độ" aria-valuemin="0" aria-valuemax="100"><b></b></div><span class="mb-star"></span></div>
    <div class="chat-current"><small>${chatEscape(options.title || '')}</small>${text(topic.title || '')}</div>
    <div class="mb-talk"><img class="mb-face" alt="Cherry" width="84" height="84"><div class="mb-say"><div class="mb-sayin" aria-live="polite"></div></div></div>
    <div class="chat-feed"><div class="chat-stream"><div class="mb-stage"></div><div class="mb-cards"></div><div class="mb-body"></div></div></div>
    <div class="chat-dock mb-foot"><div class="mb-fb" role="status"></div><div class="mb-row">
      <button type="button" class="mb-side" data-back aria-label="Quay lại bước trước">‹</button><button type="button" class="mb-side" data-cards>Xem thẻ</button><button type="button" data-next>Tiếp tục</button></div></div>
    ${intro ? `<div class="mb-intro"><div class="mb-ihero"><img class="mb-iface" alt="Cherry" width="150" height="150" src="${chatImg(intro.face)}">
      <div class="mb-ibub">${text(intro.say)}</div>
      <div class="mb-imeta">${intro.kick ? `<small>${text(intro.kick)}</small>` : ''}${intro.goal ? `<p>${text(intro.goal)}</p>` : ''}${intro.list ? `<ol>${intro.list.map(s => `<li>${text(s)}</li>`).join('')}</ol>` : ''}${chatCanNho(intro.can, options.cannhoTram, text)}</div></div>
      <div class="mb-row"><button type="button" data-start>Bắt đầu</button></div></div>` : ''}
    <dialog class="chat-pane mb-sheet" aria-label="Thẻ kiến thức"></dialog>
    <div class="chat-toast" role="status" hidden></div>
  </div>`;
  else root.innerHTML = `<div class="cherry-chat${topic.chat.tram ? ' is-tram' : ''}" role="region" aria-label="${chatEscape(title)}">
    <div class="chat-top">
      ${options.onClose ? '<button class="chat-close" type="button" data-close aria-label="Đóng lý thuyết">×</button>' : ''}
      <div class="chat-progress" role="progressbar" aria-label="Tiến độ bài học" aria-valuemin="0" aria-valuemax="100"><b></b></div>
      <button type="button" data-summary>Tóm tắt</button>
      <button type="button" data-toc>Mục lục</button>
      ${options.teacherEdit ? '<button type="button" data-edit>Sửa</button>' : ''}
      ${options.onOldVersion ? '<button type="button" data-old-version>Bản cũ</button>' : ''}
    </div>
    <div class="chat-current"></div>
    <div class="chat-finished" hidden>Cậu đã học xong <button type="button" data-summary>Xem tóm tắt</button><button type="button" data-reset>Học lại từ đầu</button></div>
    <div class="chat-feed"><div class="chat-stream" role="log" aria-label="Trò chuyện với Cherry"></div></div>
    <button type="button" class="chat-pip" aria-label="Cuộn về hình" hidden></button>
    <div class="chat-dock"><button class="chat-recap-button" type="button" data-recap hidden>Hơi rối, nhắc lại</button><button type="button" data-next>Tiếp tục</button></div>
    <dialog class="chat-pane chat-toc-pane" aria-label="Mục lục"></dialog>
    <dialog class="chat-pane chat-summary-pane" aria-label="Tóm tắt"></dialog>
    <div class="chat-toast" role="status" hidden></div>
  </div>`;
  const shell = root.firstElementChild;
  const $ = selector => shell.querySelector(selector);
  const feed = $('.chat-feed'), stream = $('.chat-stream'), current = $('.chat-current');
  const next = $('[data-next]'), recap = $('[data-recap]'), pip = $('.chat-pip');
  const toc = $('.chat-toc-pane'), summary = $('.chat-summary-pane'), toast = $('.chat-toast');
  const finished = $('.chat-finished'), progress = $('.chat-progress');
  let pipFigure = null, pipInner = null;
  const [sayIn, stage, cardsBox, bodyBox, fbBox] = ['.mb-sayin', '.mb-stage', '.mb-cards', '.mb-body', '.mb-fb'].map($);
  const foot = $('.mb-foot'), sheet = $('.mb-sheet'), face = $('.mb-face'), starBox = $('.mb-star');
  const backBtn = $('[data-back]'), cardsBtn = $('[data-cards]');
  if (intro) { typeset($('.mb-intro')); setTimeout(() => shell.isConnected && am('hien'), 250); } // Cherry xuất hiện (sau tiếng chạm trạm): âm thật nhẹ
  // Tải trước phần sắp học (client/tai-truoc.js qua client/tram.js): có màn giới thiệu thì nút Bắt đầu chờ tải xong
  // (có hạn giờ, không khóa học sinh); không có thì tải ngầm.
  Promise.resolve(options.chuanBi?.(intro ? $('[data-start]') : null)).catch(() => {});
  if (buoc) rows.push(stream); // thao tác chạm/kéo chỉ nhận trong màn đang hiện
  if (typeof ResizeObserver === 'function') new ResizeObserver(() => {
    if (!follow) return;
    if (Date.now() > follow.until || (follow.node !== 'end' && !follow.node.isConnected)) return unfollow();
    scrollNow(follow.node);
  }).observe(stream);
  for (const type of ['wheel', 'touchmove']) feed.addEventListener(type, unfollow, { passive: true });

  function ready(sc, state) {
    if (sc.type === 'sao') return !!state.done;
    if (sc.quiz || ['tap', 'region', 'slide', 'mau'].includes(sc.type)) return !!state.correct;
    if (sc.type === 'calc') return state.steps === sc.calc.items.length;
    if (sc.type === 'act') return state.steps === sc.acts.length;
    if (sc.type === 'vidu') return (state.steps || 1) >= sc.steps.length;
    if (sc.type === 'steps' && sc.frames) return (state.steps || 1) === sc.frames.caps.length || state.viewedFrames;
    if (sc.type === 'opening' && sc.nutbuoc && sc.frames) return state.steps === sc.frames.caps.length;
    if (sc.toggle) return state.toggles?.length === sc.toggle.length;
    return true;
  }

  function dock() {
    const sc = activeScreen(), state = visits.at(-1);
    if (!sc) return;
    const enabled = ready(sc, state), check = pendingCheck(sc, state);
    next.disabled = busy || !(enabled || check);
    next.classList.toggle('is-check', !!check);
    if (recap) recap.hidden = busy || sc.type !== 'recap' || Boolean(state.recap);
    if (buoc) {
      const at = view ?? curGroup();
      backBtn.disabled = !at;
      cardsBtn.hidden = !seenCards().length;
      starBox.textContent = screens.some(s => s.type === 'sao') ? '★ ' + visits.filter((v, i) => screens[i].type === 'sao' && v.ok).length : '';
      if (view !== null) { next.disabled = false; next.classList.remove('is-check'); next.textContent = 'Tiếp ›'; return; }
    }
    const hints = {
      quiz: 'Chọn một đáp án', closing: 'Chọn một đáp án', tap: 'Chạm vào hình',
      region: 'Chạm vào hình', calc: 'Trả lời để tiếp tục', steps: 'Xem hết các bước',
      vidu: 'Xem hết lời giải', act: 'Làm từng thao tác', slide: 'Thử di chuyển hình',
      opening: 'Khám phá hình', mau: 'Kéo hoặc chạm trên hình', sao: 'Trả lời để lấy sao',
    };
    const endsPart = screens[visits.length]?.type === 'recap';
    const saoHint = { ex: 'Chọn một đáp án', extf: 'Chọn Đ hoặc S mỗi ý', exfb: 'Nhập đáp số' };
    next.textContent = busy ? 'Cherry đang soạn…' : check ? 'Kiểm tra' :
      !enabled ? (sc.type === 'sao' ? saoHint[sc.q.type] : (sc.type === 'mau' && KEO_THA[sc.figure?.mau?.name]?.hint) || hints[sc.type] || 'Khám phá hình') :
      sc.type === 'closing' ? (state.result?.label || options.finishLabel || (options.finish ? 'Vào làm bài' : 'Xong bài')) :
      sc.type === 'recap' && !state.recap ? 'Tớ hiểu rồi' : endsPart ? 'Xong phần ' + sc.p : 'Tiếp tục';
    const completion = complete ? 100 : Math.round((visits.length - 1 + Number(enabled)) / screens.length * 100);
    progress.setAttribute('aria-valuenow', String(completion));
    progress.firstElementChild.style.width = completion + '%';
    if (finished) finished.hidden = !complete;
  }

  function updatePip() {
    if (buoc) return;
    const figure = rows.at(-1)?.querySelector('.chat-figure');
    const above = figure && figure.getBoundingClientRect().bottom < feed.getBoundingClientRect().top + 5;
    pip.hidden = !above;
    if (!above || (figure === pipFigure && figure.chatInner === pipInner)) return;
    pipFigure = figure;
    pipInner = figure.chatInner;
    const graphic = figure.querySelector('svg,img')?.cloneNode(true);
    pip.replaceChildren(document.createTextNode('Hình · chạm để xem'));
    if (!graphic) return;
    for (const node of graphic.querySelectorAll('.cat-hit')) node.remove();
    for (const node of [graphic, ...graphic.querySelectorAll('[id]')]) node.removeAttribute('id');
    graphic.setAttribute('aria-hidden', 'true');
    pip.appendChild(graphic);
  }

  // ---------- Màn theo bước: vẽ cả nhóm lượt đang học vào các ô cố định ----------
  const groups = buoc ? chatGroups(screens) : [], groupOf = [];
  groups.forEach((g, k) => g.forEach(i => { groupOf[i] = k; }));
  let view = null, shownGroup = -1; // view: số nhóm đang xem lại (nút quay lại), null = nhóm đang học
  const curGroup = () => groupOf[visits.length - 1];
  const buocState = i => screens[i].type === 'vidu' ? { steps: screens[i].steps.length } : {}; // ví dụ hiện đủ các bước
  const seenCards = () => screens.slice(0, visits.length).filter(sc => CHAT_READ.includes(sc.type));
  function fillGroup() {
    const end = groups[curGroup()].at(-1);
    while (visits.length - 1 < end) { visits.push(buocState(visits.length)); closingResult(visits.length - 1); }
  }
  const INTERACT = 'button,.chat-choice,.cat-hit,.th-tok.live,.hs-grid.live';
  /* Chữ trong hình mẫu (thầy góp 01/12/2026): hình SVG co theo bề ngang màn nên chữ 28 trong hình có thể thành ~26px,
     lệch hẳn chữ đọc 18px. Lấy cỡ chữ chính của hình (cỡ có nhiều chữ nhất), quá ~1,15 lần chữ đọc thì thu hẹp hình
     cho chữ về đúng cỡ đó (1,15: chữ có chân trong hình cần to hơn chút mới cao bằng chữ x của chữ đọc). Hình TikZ dịch sẵn
     (chữ đã thành nét vẽ) không có <text>, giữ nguyên. */
  function chuHinh(box) {
    const doc = parseFloat(getComputedStyle(shell).getPropertyValue('--mb-chu')) || 18, dich = doc * 1.15;
    for (const svg of box.querySelectorAll('.chat-figure svg[viewBox]')) {
      if (svg.closest('mjx-container')) continue;
      const vb = svg.viewBox.baseVal, dem = new Map();
      for (const t of svg.querySelectorAll('text')) {
        const c = parseFloat(getComputedStyle(t).fontSize);
        if (c) dem.set(c, (dem.get(c) || 0) + (t.textContent || '').length);
      }
      if (!dem.size || !vb?.width) continue;
      const chinh = [...dem].sort((a, b) => b[1] - a[1])[0][0];
      svg.style.maxWidth = '';
      // màn giới thiệu đang che (chưa có bề ngang): lấy bề ngang màn
      const rong = svg.getBoundingClientRect().width || Math.min(innerWidth, 620) - 8;
      if (chinh * rong / vb.width > dich * 1.08) svg.style.maxWidth = Math.round(vb.width * dich / chinh) + 'px';
    }
  }
  /* Đổi nét mặt Cherry mượt (crossfade ~220 ms): ảnh cũ phủ lên trên rồi mờ dần, ảnh mới hiện dần bên dưới.
     7 ảnh đã tải trước ở màn giới thiệu (client/tai-truoc.js) nên đổi src là có ngay, không nháy trắng. */
  function doiMat(img, src) {
    const cu = img.getAttribute('src');
    shell.querySelectorAll('.mb-face-cu').forEach(n => n.remove());
    if (!cu || reduced || !img.offsetWidth || typeof img.animate !== 'function') { img.setAttribute('src', src); return; }
    const ghost = img.cloneNode();
    ghost.className = 'mb-face mb-face-cu';
    ghost.alt = '';
    ghost.setAttribute('aria-hidden', 'true');
    Object.assign(ghost.style, { left: img.offsetLeft + 'px', top: img.offsetTop + 'px' });
    img.after(ghost);
    img.setAttribute('src', src);
    const t = { duration: 220, easing: 'ease-out' };
    ghost.animate([{ opacity: 1 }, { opacity: 0 }], t).onfinish = () => ghost.remove();
    img.animate([{ opacity: 0 }, { opacity: 1 }], t);
  }
  function buocShow(focus) {
    fillGroup();
    const g = view ?? curGroup(), last = visits.length - 1, ids = groups[g];
    const say = [], cards = [], body = [];
    let fig = '', fb = null, photo = '';
    for (const i of ids) {
      const sc = screens[i], state = visits[i];
      const t = document.createElement('template');
      t.innerHTML = blockHTML(sc, state, view === null && i === last && !state.final);
      const ask = ['tap', 'region', 'mau'].includes(sc.type); // lệnh chạm hình: Cherry nói trong bong bóng
      for (const el of [...t.content.children]) {
        if (el.matches('.chat-figure')) fig ||= el.outerHTML;
        // ảnh tình huống đứng trên hình toán, cùng ở sân khấu (03/12/2026: trước đây ảnh rơi xuống dưới bảng hàng – lớp)
        else if (el.matches('.chat-photo')) photo ||= el.outerHTML;
        else if (el.matches('.chat-bubble') && (ask || !el.matches('.chat-question'))) say.push(el.innerHTML);
        else if (el.matches('.chat-label[data-kind="sao"]')) say.push(el.innerHTML);
        else if (el.matches('.chat-knowledge') && CHAT_READ.includes(sc.type)) cards.push(el.outerHTML);
        else if (!el.matches('.chat-answer')) body.push(el);
      }
    }
    const sc = screens[ids.at(-1)], state = visits[ids.at(-1)];
    // màn nào cũng có một câu ngắn của Cherry (thầy chốt 01/12/2026): bài chưa viết \cherry cho màn này thì thêm lời dự phòng
    if (!say.length && chatThieuLoi(screens, ids)) say.push(text(chatLoiDuPhong(screens, ids, g)));
    // vẫn chưa có lời Cherry: câu hỏi Thử ngay lên bong bóng (có thẻ/ví dụ đứng trước thì câu hỏi ở lại dưới thẻ)
    const stem = sc.type === 'quiz' && !say.length && !cards.length ? body.findIndex(el => el.matches('.chat-question')) : -1;
    if (stem >= 0) say.push(body.splice(stem, 1)[0].innerHTML);
    // lời phản hồi cuối (không còn gì để chạm phía sau) xuống dải đáy
    let k = body.length - 1;
    while (k >= 0 && !body[k].matches('.chat-feedback')) k--;
    if (k >= 0 && !body.slice(k + 1).some(el => el.matches(INTERACT) || el.querySelector(INTERACT))) fb = body.splice(k, 1)[0];
    const put = (box, html) => {
      const t = document.createElement('template');
      t.innerHTML = html;
      const { added, removed } = chatMorph(box, t.content);
      for (const node of removed) clearMath(node);
      return added;
    };
    const loi = put(sayIn, say.map(s => `<p>${s}</p>`).join(''));
    if (loi.length && say.length) am('noi', sayIn.textContent); // Cherry "líu lo" khi bóng thoại đổi lời (client/fx.js)
    const added = [loi, put(stage, photo && fig ? photo.replace('class="chat-photo"', 'class="chat-photo nho"') + fig : photo + fig), put(cardsBox, cards.join('')),
      put(bodyBox, body.map(el => el.outerHTML).join('')), put(fbBox, fb ? fb.outerHTML : '')].flat();
    sayIn.parentNode.toggleAttribute('data-trong', !say.length); // không lời: giữ chỗ bong bóng để Cherry không xê dịch
    chuHinh(stage);
    // có câu hỏi dưới hình: thu nhỏ hình để thấy đáp án; thêm thẻ nữa thì thu nhỏ cả khung thẻ
    stream.classList.toggle('mb-ask', !!body.length);
    stream.classList.toggle('mb-tight', !!(cards.length && body.length));
    foot.classList.toggle('ok', !!fb && !fb.matches('[data-wrong],[data-warn]'));
    foot.classList.toggle('bad', !!fb && fb.matches('[data-wrong],[data-warn]'));
    const mood = chatImg(chatMood(sc, state, !g, chatChuoiDung(screens, visits, ids.at(-1)), { truocSai: chatTruocSai(screens, visits, ids[0]) }));
    if (mood && face.getAttribute('src') !== mood) doiMat(face, mood);
    // công thức mới: ẩn tới khi MathJax vẽ xong (không nháy chữ thô)
    const waiting = added.filter(node => /\$|\\\(|\\\[/.test(node.chatInner || ''));
    for (const node of waiting) node.style.visibility = 'hidden';
    const reveal = () => { for (const node of waiting) node.style.visibility = ''; };
    Promise.all(added.map(typeset)).then(reveal, reveal);
    if (waiting.length) setTimeout(reveal, 1200);
    if (g !== shownGroup) { shownGroup = g; feed.scrollTop = 0; cardsBox.scrollTop = 0; }
    if (focus) (focus.split('|').map(s => stream.querySelector(s)).find(Boolean) || next).focus({ preventScroll: true });
  }
  // Màn tổng kết trạm (màn theo bước): phủ cả trạm như màn giới thiệu; nút đi tiếp làm đúng việc của nút Tiếp tục ở màn kết.
  function showKet(result) {
    const k = result.ket;
    shell.querySelector('.mb-ket')?.remove();
    const st = k.st || 0, hoc = k.hoc || [];
    const btn = (id, label, main) => `<button type="button" class="${main ? 'mb-kgo' : 'mb-side'}" data-${id}>${chatEscape(label)}</button>`;
    const home = result.label !== k.homeLabel; // nút chính đã là "Về bản đồ" thì không lặp
    shell.insertAdjacentHTML('beforeend', `<div class="mb-ket mb-ket${Math.min(st, 3)}" role="region" aria-label="Tổng kết trạm">
      <div class="mb-ihero">
        ${st >= 3 && !reduced ? '<div class="mb-kfx" aria-hidden="true">' + '<i></i>'.repeat(14) + '</div>' : ''}
        <img class="mb-iface mb-kface" alt="Cherry" width="150" height="150" src="${chatImg(chatKetMat(st))}">
        <div class="mb-ibub">${text(result.say)}</div>
        <p class="mb-kkick">${chatEscape(k.kick || '')}</p>
        ${k.sao ? `<div class="mb-kstars" aria-label="${st} sao">${k.sao}</div>` : ''}
        ${k.qua ? `<div class="mb-kqua">${k.qua}</div>` : ''}
        ${hoc.length ? `<div class="mb-khoc"><div class="mb-khead"><b>${st ? 'Cậu vừa học được' : 'Cậu ôn lại nhé'}</b>${seenCards().length ? '<button type="button" data-cards>Xem thẻ ›</button>' : ''}</div>
          <ul>${hoc.map(h => `<li>${h.kind ? `<small>${chatEscape(CHAT_LABELS[h.kind] || '')}</small> ` : ''}${text(h.title)}</li>`).join('')}</ul></div>` : ''}
        ${k.mini ? k.mini : k.dots?.length ? `<div class="mb-kdots" aria-label="${chatEscape(k.dotsLabel || '')}">${k.dots.map((d, j) => `<i class="${d}${j === k.cur ? ' cur' : ''}"></i>`).join('')}<span>${chatEscape(k.dotsLabel || '')}</span></div>` : ''}
      </div>
      <div class="mb-kbtns"><div class="mb-row">${btn('ket-go', result.label || 'Tiếp tục', true)}</div>
        ${result.retry || home ? `<div class="mb-row">${result.retry ? btn('ket-retry', result.retry) : ''}${home ? btn('ket-home', k.homeLabel || 'Về bản đồ') : ''}</div>` : ''}</div>
    </div>`);
    shell.classList.add('mb-ket-on');
    const box = shell.querySelector('.mb-ket');
    typeset(box);
    am(st >= 3 ? 'ket3' : st ? 'ket' : 'ket0', st);
    box.querySelector('[data-ket-go]').focus({ preventScroll: true });
  }
  function showCards() {
    clearMath(sheet);
    sheet.innerHTML = '<header><h2>Thẻ đã học</h2><button type="button" data-dismiss>Đóng</button></header><div class="chat-pane-scroll"><div class="mb-cards">' +
      seenCards().map(sc => knowledgeHTML(sc, sc.steps?.length || 0)).join('') + '</div></div>';
    sheet.showModal();
    typeset(sheet);
  }

  function render(index, focus) {
    if (buoc) return buocShow(focus);
    const sc = screens[index], state = visits[index], row = rows[index];
    const column = row.querySelector('.chat-col');
    const html = blockHTML(sc, state, index === visits.length - 1 && !state.final);
    if (sc.type === 'lab') {
      // Mẫu minh họa tự gắn sự kiện; giữ cách vẽ lại toàn bộ như cũ.
      clearMath(column);
      column.innerHTML = html;
      options.bindLab?.(column);
      typeset(column);
    } else {
      const fresh = document.createElement('template');
      fresh.innerHTML = html;
      const { added, removed } = chatMorph(column, fresh.content, [], [], updatePip);
      for (const node of removed) clearMath(node);
      const waiting = added.filter(node => /\$|\\\(|\\\[/.test(node.chatInner || ''));
      // Phần mới có công thức được vẽ ngoài dòng chảy (không chiếm chỗ, không đẩy nút bên dưới),
      // vẽ xong mới vào chỗ của nó một lần, đúng kích thước cuối.
      const width = column.clientWidth;
      for (const node of waiting) Object.assign(node.style, { position: 'absolute', visibility: 'hidden', width: width + 'px' });
      const show = () => {
        for (const node of waiting) Object.assign(node.style, { position: '', visibility: '', width: '' });
      };
      Promise.all(added.map(typeset)).then(show, show);
      if (waiting.length) setTimeout(show, 1200);
    }
    // đổi biểu cảm Cherry ở lượt này theo tình huống (hỏi, đúng, sai, thẻ, lưu ý, xong trạm)
    const face = row.querySelector('.chat-avatar image'), mood = chatImg(chatMood(sc, state, index === 0));
    if (face && mood && face.getAttribute('href') !== mood) face.setAttribute('href', mood);
    if (focus) {
      const replacement = focus.split('|').map(selector => column.querySelector(selector)).find(Boolean);
      (replacement || next).focus({ preventScroll: true });
    }
    updatePip();
  }

  // Hết câu lấy sao: app chấm sao, lưu tiến độ, trả về lời Cherry + hình sao + nhãn nút đi tiếp
  function closingResult(index) {
    const sc = screens[index];
    if (sc.type === 'closing' && sc.sao && !visits[index].result) {
      // mỗi câu: ok = đúng ngay lần đầu (tính sao); fixed = sai lần đầu nhưng tự sửa đúng sau lời nhắc
      const results = screens.map((s, i) => s.type === 'sao'
        ? { ok: !!visits[i]?.ok, fixed: !visits[i]?.ok && !!visits[i]?.last } : null).filter(Boolean);
      visits[index].result = options.saoDone?.(results) || { say: 'Xong trạm!', html: '' };
    }
  }

  function append(index) {
    const sc = screens[index];
    if (buoc) {
      closingResult(index);
      buocShow();
      dock();
      save();
      if (sc.type === 'closing' && visits[index].result?.ket) showKet(visits[index].result);
      return;
    }
    if (!anchors.has(sc.p)) {
      const separator = document.createElement('div');
      separator.className = 'chat-separator';
      separator.innerHTML = '<span>' + text(partLabel(sc.p)) +
        (parts[sc.p].goal ? '<small>Cậu sẽ: ' + text(parts[sc.p].goal) + '</small>' : '') + '</span>';
      anchors.set(sc.p, separator);
      stream.appendChild(separator);
    }
    stream.insertAdjacentHTML('beforeend', turn(''));
    rows.push(stream.lastElementChild);
    closingResult(index);
    render(index);
    setTitle(sc.p);
    dock();
    save();
  }

  function addNext() {
    const index = visits.length;
    if (index >= screens.length) return;
    const add = () => {
      busy = false;
      visits.push({});
      append(index);
      if (screens[index].sao) return scroll('end'); // hiện hết sao và nút
      scroll(anchors.get(screens[index].p) === rows[index].previousElementSibling
        ? rows[index].previousElementSibling : rows[index]);
    };
    if (reduced) return add();
    busy = true;
    dock();
    stream.insertAdjacentHTML('beforeend', turn('<div class="chat-bubble chat-dots" role="status" aria-label="Cherry đang soạn"><i></i><i></i><i></i></div>'));
    const typing = stream.lastElementChild;
    scroll(typing);
    setTimeout(() => {
      typing.remove();
      if (shell.isConnected) add();
    }, 650);
  }

  function refresh({ scrollToEnd = false, focus } = {}) {
    render(visits.length - 1, focus);
    dock();
    save();
    if (buoc) { if (scrollToEnd) bodyBox.lastElementChild?.scrollIntoView({ block: 'nearest', behavior: reduced ? 'auto' : 'smooth' }); }
    else if (scrollToEnd) scroll(rows.at(-1).querySelector('.chat-col').lastElementChild);
  }

  function notify(message) {
    clearTimeout(toastTimer);
    toast.textContent = message;
    toast.hidden = false;
    toastTimer = setTimeout(() => { toast.hidden = true; }, 1800);
  }

  // Hình mẫu tập hợp: chạm (click/phím) hoặc kéo thả một thẻ. where: 0/1 = vùng, -1 = ngoài tập; tap = chạm.
  let lastDrag = 0;
  function pickToken(index, where, tap) {
    const sc = activeScreen(), state = visits.at(-1);
    if (sc.type !== 'mau' || state.final) return;
    const p = sc.figure.mau.params, kind0 = KEO_THA[sc.figure.mau.name];
    if (kind0.check && kind0.can) {
      // tinh-buoc, luy-thua: chỉ chọn (đổi được); nút dưới thành "Kiểm tra" (mauCheck). Bung lũy thừa thì xong luôn, không chấm.
      // (truc-so, hang-lop, toa-do có check + ready: đi tiếp nhánh dưới vì cần vị trí thả where)
      kind0.pick(p, state, index);
      if (state.correct) delete state.msg;
      refresh({ scrollToEnd: !!state.correct, focus: state.correct ? '[data-none]' : `.th-tok[data-tok="${index}"]|.th-tok.live` });
      if (!mauAuto(sc, state)) am(state.correct ? 'dung' : 'chon'); // chấm rồi thì mauCheck đã kêu
      return;
    }
    const before = state.th?.placed.length || 0;
    const said = kind0.pick(p, state, index, where, tap);
    if ((state.th?.placed.length || 0) > before) delete state.msg; // đặt đúng thì bỏ lời nhắc cũ
    const [kind, key] = said.split(':');
    const label = key && (TH_NAME[key] ? TH_NAME[key][0].toUpperCase() + TH_NAME[key].slice(1) : key);
    state.msg = kind === 'keo' ? kind0.keo : kind === 'trung' ? label + ' có rồi!' :
      kind === 'sai' ? (sc.mau.nhac[key] || sc.mau.hint) : state.msg;
    if (state.correct) delete state.msg;
    refresh({ scrollToEnd: !!state.correct, focus: state.correct ? '[data-none]' : kind0.check ? `.th-tok.live[data-tok="${index}"]|.hs-grid.live|.th-tok.live` : '.th-tok.live' });
    if (kind === 'sai' || kind === 'trung') {
      const node = rows.at(-1)?.querySelector(`.th-tok[data-tok="${index}"]`);
      if (node && !reduced) { node.classList.remove('shake'); void (node.getBBox ? node.getBBox() : node.offsetWidth); node.classList.add('shake'); }
    }
    // kéo thả, chạm thẻ: đặt sai nhắc nhẹ, đặt đúng một thẻ kêu khẽ, đủ hết kêu đúng (chấm rồi thì mauCheck đã kêu)
    if (!mauAuto(sc, state)) am(state.correct ? 'dung' : kind === 'sai' || kind === 'trung' ? 'sai' : kind === 'keo' ? '' : 'chon');
  }
  // Màn theo bước: hình mẫu không có nút Kiểm tra, chạm/đặt xong là chấm (chatMauAuto)
  function mauAuto(sc, state) {
    const kind = KEO_THA[sc.figure.mau.name], p = sc.figure.mau.params;
    if (buoc && kind.check && !state.correct && (kind.ready || kind.can)(p, state) && chatMauAuto(kind, p, state)) { mauCheck(sc, state); return true; }
    return false;
  }
  // Bấm Kiểm tra trên hình mẫu có check: chấm những gì đã chọn/đặt, sai thì nhắc theo \nhac hoặc gợi ý chung.
  // tinh-buoc, luy-thua (có can): đúng một bước mà chưa xong thì không nhắc; truc-so, hang-lop, toa-do (có ready): chưa đúng là nhắc.
  function mauCheck(sc, state) {
    const p = sc.figure.mau.params, kind0 = KEO_THA[sc.figure.mau.name];
    const said = kind0.check(p, state), [kind, key] = said.split(':');
    if (state.correct || (kind0.can && kind !== 'sai')) delete state.msg;
    else if (kind === 'trung') state.msg = (TH_NAME[key] ? TH_NAME[key][0].toUpperCase() + TH_NAME[key].slice(1) : key) + ' có rồi!'; // liệt kê: chữ ghi hai lần
    else state.msg = (kind === 'sai' && sc.mau.nhac[key]) || sc.mau.hint;
    if (!state.correct && state.msg) state.sai = (state.sai || 0) + 1;
    am(state.correct ? 'dung' : state.msg ? 'sai' : 'chon'); // can: đúng một bước mà chưa xong thì chỉ kêu khẽ
    refresh({ scrollToEnd: true, focus: state.correct || kind === 'sai' ? '[data-none]' : '.th-tok.live|.hs-grid.live' });
    if (kind === 'sai' || kind === 'trung') {
      const node = rows.at(-1)?.querySelector(`.th-tok[data-tok="${state.th?.bad}"]`);
      if (node && !reduced) { node.classList.remove('shake'); void (node.getBBox ? node.getBBox() : node.offsetWidth); node.classList.add('shake'); }
    }
  }
  let drag = null;
  stream.addEventListener('pointerdown', event => {
    const g = event.target.closest('.th-tok.live');
    if (!g || busy || !rows.at(-1)?.contains(g)) return;
    // thẻ HTML của trò trong trạm (02/12/2026): kéo bằng toạ độ màn hình, thả xuống thẻ nào thì đó là chỗ thả
    if (!g.ownerSVGElement) {
      if (!g.dataset.keo) return;
      event.preventDefault();
      g.setPointerCapture?.(event.pointerId);
      drag = { html: true, g, sx: event.clientX, sy: event.clientY, moved: false };
      return;
    }
    const svg = g.ownerSVGElement, [, x0, y0] = /translate\(([-\d.]+)px,\s*([-\d.]+)px\)/.exec(g.style.transform) || [];
    if (x0 === undefined) return;
    event.preventDefault();
    svg.setPointerCapture?.(event.pointerId);
    const at = svgPoint(svg, event);
    drag = { g, svg, x0: +x0, y0: +y0, sx: at.x, sy: at.y, moved: false, origin: g.style.transform };
  });
  stream.addEventListener('pointermove', event => {
    if (!drag) return;
    if (drag.html) {
      const dx = event.clientX - drag.sx, dy = event.clientY - drag.sy;
      if (Math.hypot(dx, dy) > 8) drag.moved = true;
      if (drag.moved) { drag.g.classList.add('drag'); drag.g.style.transform = `translate(${dx}px,${dy}px)`; drag.cx = event.clientX; drag.cy = event.clientY; }
      return;
    }
    const at = svgPoint(drag.svg, event), dx = at.x - drag.sx, dy = at.y - drag.sy;
    if (Math.hypot(dx, dy) > 8) drag.moved = true;
    if (drag.moved) { drag.g.classList.add('drag'); drag.g.style.transform = `translate(${drag.x0 + dx}px,${drag.y0 + dy}px)`; drag.x = drag.x0 + dx; drag.y = drag.y0 + dy; }
  });
  const drop = () => {
    if (!drag) return;
    if (drag.html) {
      const { g, moved, cx, cy } = drag;
      drag = null;
      g.classList.remove('drag');
      g.style.transform = '';
      lastDrag = Date.now();
      if (!moved) return pickToken(Number(g.dataset.tok), 0, true);
      g.style.pointerEvents = 'none';
      const dich = document.elementFromPoint(cx, cy)?.closest('[data-tok]');
      g.style.pointerEvents = '';
      return pickToken(Number(g.dataset.tok), dich && dich !== g && g.parentNode.contains(dich) ? Number(dich.dataset.tok) : -1, false);
    }
    const { g, svg, moved, x, y, origin } = drag;
    drag = null;
    g.classList.remove('drag');
    lastDrag = Date.now(); // click đi kèm (rơi vào hình do pointer capture) sẽ bị bỏ qua
    if (!moved) return pickToken(Number(g.dataset.tok), 0, true); // chạm nhẹ = cho vào tập
    let where = -1;
    if (svg.dataset.ticks) {
      // tia số: vạch gần nhất, nếu thả trong dải quanh tia
      const t = JSON.parse(svg.dataset.ticks), k = Math.round((x - t.x0) / t.step);
      if (y >= t.y[0] && y <= t.y[1] && k >= 0 && k <= t.n && Math.abs(x - t.x0 - k * t.step) <= Math.max(14, t.step / 2)) where = k;
    } else {
      const sets = JSON.parse(svg.dataset.sets || '[]');
      const inside = ([cx, cy, rx, ry]) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 < 1;
      sets.forEach((s, i) => { if (inside(s)) where = i; });
      if (svg.dataset.giao && sets.length === 2 && sets.every(inside)) where = 2; // hai vòng giao nhau: phần chung là vùng 2
    }
    // bảng hàng – lớp: ô (cột) chứa điểm thả
    if (svg.dataset.slots) JSON.parse(svg.dataset.slots).forEach(([sx, sy, w, h], i) => { if (x >= sx && x <= sx + w && y >= sy && y <= sy + h) where = i; });
    g.style.transform = origin; // về chỗ cũ; vẽ lại theo trạng thái sẽ đưa vào tập nếu đúng
    pickToken(Number(g.dataset.tok), where, false);
  };
  stream.addEventListener('pointerup', drop);
  stream.addEventListener('pointercancel', drop);
  function svgPoint(svg, event) {
    const point = svg.createSVGPoint();
    point.x = event.clientX; point.y = event.clientY;
    return point.matrixTransform(svg.getScreenCTM().inverse());
  }

  // Nút dưới cùng làm cả hai việc (thầy chốt 30/11/2026): đã chọn đáp án mà chưa chấm thì là "Kiểm tra", chấm xong là "Tiếp tục".
  // Trả về việc cần chấm của lượt hiện tại, hoặc null.
  function pendingCheck(sc, state) {
    if (busy || state.final || !sc) return null;
    if (sc.type === 'sao') {
      // câu lấy sao đang làm (lần 1 hoặc lần 2), hoặc câu tương tự (lần 2)
      if (state.done) return null;
      const practice = !!state.alt;
      const st = practice ? state.alt : state, q = practice ? st.q : sc.q, tf = st.tf || [], p = practice ? 'p.' : '';
      const ok = q.type === 'ex' ? st.sel !== undefined :
        q.type === 'extf' ? q.items.every((_, i) => tf[i] !== undefined) : !!st.typed;
      return ok ? () => saoAct(sc, state, q.type === 'exfb' ? [p + 'key', 'OK'] : [p + 'check']) : null;
    }
    if (sc.type === 'mau') {
      const kind0 = KEO_THA[sc.figure?.mau?.name];
      return !buoc && kind0?.check && !state.correct && (kind0.ready || kind0.can)(sc.figure.mau.params, state) ? () => mauCheck(sc, state) : null;
    }
    const index = sc.calc ? state.steps || 0 : 0;
    const quiz = sc.calc ? sc.calc.items[index] : sc.quiz;
    if (!quiz || state.waiting || (!sc.calc && state.correct) || state['sel' + index] === undefined) return null;
    return () => quizCheck(sc, state, index);
  }
  function quizCheck(sc, state, index) {
    const choice = state['sel' + index];
    if (choice === undefined) return;
    delete state['sel' + index];
    const quiz = sc.calc?.items[index] || sc.quiz;
    const picked = quiz.opts[choice];
    (state['q' + index] ||= []).push(choice);
    am(picked.ok ? 'dung' : 'sai'); // Thử ngay, Cậu tính
    if (!picked.ok) state.sai = (state.sai || 0) + 1; // nét mặt: sai thì động viên, chuỗi đúng ngay đếm lại
    if (picked.ok) {
      state['praise' + index] = praise[seenOptions++ % praise.length];
      if (sc.calc) state.steps = index + 1;
      else state.correct = true;
    } else if (sc.calc) {
      state.waiting = true;
      setTimeout(() => {
        delete state.waiting;
        if (shell.isConnected && state === visits.at(-1)) refresh({ focus: '[data-none]' });
      }, 1800);
    }
    refresh({ scrollToEnd: true, focus: '[data-none]' }); // không đặt con trỏ vào đáp án còn lại (trông như gợi ý)
  }

  // Hình mẫu chạm điểm lưới (toa-do): chạm đâu thì chọn điểm lưới gần nhất; bàn phím: mũi tên dời con trỏ, Enter/Space chọn
  function gridPick(event, grid, keyboard) {
    const sc = activeScreen(), state = visits.at(-1), kind0 = KEO_THA[sc?.figure?.mau?.name];
    if (busy || sc.type !== 'mau' || state.final || !kind0?.at || !rows.at(-1)?.contains(grid)) return;
    const p = sc.figure.mau.params;
    if (keyboard) {
      const i = kind0.key(p, state, event.key);
      if (i === null) return;
      event.preventDefault();
      return i >= 0 ? pickToken(i, i, true) : refresh({ focus: '.hs-grid.live' });
    }
    const at = svgPoint(grid.ownerSVGElement, event), i = kind0.at(p, at.x, at.y, state);
    if (i >= 0) pickToken(i, i, true);
  }
  function change(event, keyboard = false) {
    const grid = event.target.closest && event.target.closest('.hs-grid.live');
    if (grid) return gridPick(event, grid, keyboard);
    const target = event.target.closest('[data-option],[data-step],[data-toggle],[data-frame],[data-back-frame],[data-slide],[data-sao],.cat-hit,.th-tok.live');
    if (!target || busy || view !== null || !rows.at(-1)?.contains(target) || target.disabled || visits.at(-1).final) return;
    if (keyboard) event.preventDefault();
    const sc = activeScreen(), state = visits.at(-1);
    if (target.dataset.sao !== undefined) return saoAct(sc, state, target.dataset.sao.split(':'));
    if (target.matches('.th-tok')) {
      if (Date.now() - lastDrag > 400) pickToken(Number(target.dataset.tok), 0, true);
      return;
    }
    if (target.dataset.option !== undefined) {
      // chỉ chọn (đổi ý được), chưa chấm
      const [index, choice] = target.dataset.option.split(',').map(Number);
      state['sel' + index] = choice;
      if (buoc && chatTapNow(sc)) return quizCheck(sc, state, index); // câu không tính điểm: chạm là chấm
      refresh({ focus: `[data-option="${index},${choice}"]` });
    } else if (target.matches('.cat-hit')) {
      const key = target.dataset.angle || target.dataset.region;
      state.hit = key;
      state.correct = key === (sc.tap?.ans || sc.region?.key);
      if (!state.correct) state.sai = (state.sai || 0) + 1;
      am(state.correct ? 'dung' : 'sai'); // chạm hình
      refresh({ scrollToEnd: state.correct, focus: state.correct ? '[data-none]' : '.cat-hit[data-' +
        (sc.tap ? 'angle' : 'region') + '="' + CSS.escape(key) + '"]' });
    } else if (target.dataset.toggle !== undefined) {
      state.toggle = Number(target.dataset.toggle);
      state.toggles = [...new Set([...(state.toggles || []), state.toggle])];
      refresh({ focus: `[data-toggle="${state.toggle}"]` });
    } else if (target.hasAttribute('data-slide')) {
      const moving = rows.at(-1).querySelector('.cat-slide');
      state.waiting = true;
      target.disabled = true;
      if (moving && !reduced) moving.style.transform = `translate(${moving.dataset.dx}px,${moving.dataset.dy}px)`;
      setTimeout(() => {
        delete state.waiting;
        state.correct = true;
        if (shell.isConnected && state === visits.at(-1)) { am('dung'); refresh({ scrollToEnd: true, focus: '[data-none]' }); }
      }, reduced || !moving ? 0 : 1400);
    } else {
      const back = target.hasAttribute('data-back-frame');
      state.steps = (state.steps || (sc.type === 'act' ? 0 : 1)) + (back ? -1 : 1);
      if (sc.frames?.caps.length === state.steps) state.viewedFrames = true;
      refresh({ scrollToEnd: true, focus: back ? '[data-back-frame]|[data-frame]|[data-step]' : '[data-frame]|[data-step]|[data-back-frame]' });
    }
  }

  // data-sao="loại:a:b" (không dùng "|": render() tách các lựa chọn focus bằng "|")
  function saoAct(sc, state, [kind, a, b]) {
    if (kind === 'retry') return options.retry?.();
    if (sc.type !== 'sao' || state.done) return;
    // 'p.…' là thao tác trên câu tương tự (lần hai); còn lại là câu chính
    const onAlt = kind.startsWith('p.');
    const st = onAlt ? state.alt : state, p = onAlt ? 'p.' : '';
    if (onAlt) kind = kind.slice(2);
    if (!st || st.done || (!onAlt && state.alt)) return;
    const q = onAlt ? st.q : sc.q;
    if (kind === 'tf') {
      (st.tf ||= [])[+a] = b === '1';
      return refresh({ focus: `[data-sao="${p}tf:${a}:${b}"]` });
    }
    if (kind === 'key' && a !== 'OK') {
      const typed = st.typed || '';
      st.typed = a === '⌫' ? typed.slice(0, -1) : typed.length < 12 ? typed + a : typed;
      return refresh({ focus: `[data-sao="${p}key:${a}"]` });
    }
    if (kind === 'sel') { // chạm đáp án: chỉ chọn, đổi ý được
      st.sel = +a;
      return refresh({ focus: `[data-sao="${p}sel:${a}"]` });
    }
    if (q.type === 'ex' && st.sel === undefined) return;
    // Bấm Kiểm tra chưa tới SAO_NHANH_MS sau khi câu hiện ra: chưa chấm, nhắc đọc đề (chống bấm bừa, thầy chốt 02/12/2026)
    if (st.t0 && Date.now() - st.t0 < SAO_NHANH_MS) {
      st.nhanh = true;
      options.onNhanh?.();
      return refresh({ focus: '[data-none]' });
    }
    st.nhanh = false;
    if (q.type === 'ex') st.pick = st.sel;
    const graded = saoGrade(q, st);
    if (!onAlt && !state.tries) {
      // Lần đầu: tính sao
      state.ok = graded.ok;
      options.onSaoAnswer?.(q, graded.ok, graded.ans);
      if (graded.ok) {
        Object.assign(state, { done: true, last: true, praise: praise[seenOptions++ % praise.length] });
        if (graded.right < graded.n) Object.assign(state, { partial: graded.right + '/' + graded.n, why: graded.why });
        return refresh({ scrollToEnd: true, focus: '[data-none]' });
      }
      // Sai: chỉ nhắc, chưa lộ đáp án; làm lại một lần (câu tương tự nếu câu có tham số)
      Object.assign(state, { tries: 1, firstWhy: graded.why, firstTf: state.tf && [...state.tf] });
      if (q.type === 'ex') state.bad = [state.pick];
      // câu tương tự phải khác câu cũ ở cả đề lẫn phương án (tham số có thể chỉ nằm ở phương án); thử vài lần
      let twin = null;
      for (let k = 0; k < 8 && !twin; k++) {
        const t = options.variant?.(sc.q);
        if (!t) break;
        if (saoKey(t) !== saoKey(sc.q)) twin = t;
      }
      if (twin) state.alt = { q: twin };
      else {
        delete state.sel;
        if (q.type === 'extf') state.tf = [];
        if (q.type === 'exfb') { state.prevTyped = state.typed; state.typed = ''; }
      }
      // không đặt con trỏ vào một đáp án: viền con trỏ trông như gợi ý đáp án đúng
      return refresh({ scrollToEnd: true, focus: '[data-none]' });
    }
    // Lần hai (không tính sao): xong câu, hiện đáp án và lời giải
    if (q.type === 'ex' && !graded.ok) (st.bad ||= []).push(st.pick);
    Object.assign(st, { done: true, last: graded.ok, why: graded.why });
    if (onAlt) Object.assign(state, { done: true, last: graded.ok });
    am(graded.ok ? 'dung' : 'sai'); // lần hai không tính sao: âm nhẹ
    refresh({ scrollToEnd: true, focus: '[data-none]' });
  }

  function finishState(sc, state) {
    const completeQuiz = (quiz, index) => {
      const correct = quiz.opts.findIndex(option => option.ok);
      const attempts = state['q' + index] ||= [];
      if (attempts.at(-1) !== correct) attempts.push(correct);
    };
    if (sc.quiz) {
      completeQuiz(sc.quiz, 0);
      state.correct = true;
    }
    if (sc.type === 'tap' || sc.type === 'region') {
      state.hit = sc.tap?.ans || sc.region?.key;
      state.correct = true;
    }
    if (sc.type === 'calc') {
      sc.calc.items.forEach(completeQuiz);
      state.steps = sc.calc.items.length;
    }
    if (sc.type === 'vidu') state.steps = sc.steps.length;
    if (sc.type === 'act') state.steps = sc.acts.length;
    if (sc.frames) state.steps = sc.frames.caps.length;
    if (sc.type === 'slide') state.correct = true;
    if (sc.type === 'mau') { KEO_THA[sc.figure.mau.name].finish(sc.figure.mau.params, state); delete state.msg; }
    if (sc.type === 'sao' && !state.done) Object.assign(state, { done: true, ok: true, last: true, skipped: true }); // giáo viên nhảy phần
    state.final = true;
  }

  function showToc() {
    toc.innerHTML = '<header><h2>Mục lục</h2><button type="button" data-dismiss>Đóng</button></header>' +
      '<div class="chat-pane-scroll"><div class="chat-summary-inner">' + parts.map((part, p) => {
        const reached = anchors.has(p), done = activeScreen().p > p || complete;
        return `<button type="button" class="chat-toc-item" data-part="${p}" ${focusedPart === p ? 'aria-current="step"' : ''}
          aria-disabled="${!reached && !options.teacher}"><b>${done ? '✓' : (p || '★')}</b><span>${text(partLabel(p))}
          <small>${done ? 'Đã xong' : reached ? 'Đang học' : 'Chưa tới'}</small></span></button>`;
      }).join('') + '</div></div>';
    toc.showModal();
  }

  function summaryHTML() {
    const correct = topic.chat.ketbai?.quiz?.opts.find(option => option.ok);
    const section = (p, body) => `<section data-section="${p}"><h3>${text(partLabel(p))}</h3>${body}</section>`;
    const opening = screens.find(sc => sc.type === 'opening');
    const start = opening ? figureHTML(opening, {}) + bubble(opening.cauhoi, true) +
      (correct ? feedback(correct.text + ' ' + correct.why) : '') : '';
    // Tóm tắt từ bản đồ trạm (chat.summary): mỗi trạm một mục; thêm mục tiêu, hình mẫu ở trạng thái đã làm xong (hình tĩnh), \tomtat
    const sum = !!topic.chat.summary;
    const content = parts.slice(1, -1).map((part, i) => {
      const p = i + 1;
      const included = screens.filter(sc => sc.p === p && (['read', 'vidu'].includes(sc.type) || (sum && sc.type === 'mau' && KEO_THA[sc.figure?.mau?.name])));
      const material = included.map(sc => {
        if (sc.type === 'mau') { const st = {}; KEO_THA[sc.figure.mau.name].finish(sc.figure.mau.params, st); delete st.msg; return figureHTML(sc, st); }
        const state = { steps: sc.steps?.length || 0 };
        return figureHTML(sc, state) + knowledgeHTML(sc, state.steps);
      }).join('');
      const goal = sum && part.goal ? `<p class="chat-sumgoal">${text(part.goal)}</p>` : '';
      return section(p, goal + (material || (part.recap ? bubble(part.recap) : '')));
    }).join('');
    const closing = topic.chat.ketbai?.emdahoc;
    const end = closing?.length ? section(lastPart, '<ul>' + closing.map(item => '<li>' + text(item) + '</li>').join('') + '</ul>') : '';
    return (start ? section(0, start) : '') + content + end;
  }

  function showSummary() {
    clearMath(summary);
    summary.innerHTML = '<header><h2>Tóm tắt</h2><button type="button" data-dismiss>Đóng</button></header>' +
      '<div class="chat-pane-scroll"><div class="chat-summary-inner">' + summaryHTML() + '</div></div>';
    summary.showModal();
    typeset(summary);
    summary.querySelector(`[data-section="${focusedPart}"]`)?.scrollIntoView({ block: 'start' });
  }

  function restart() {
    for (const box of buoc ? [sayIn, stage, cardsBox, bodyBox, fbBox] : [stream]) { clearMath(box); box.replaceChildren(); }
    visits = [buoc ? buocState(0) : {}];
    view = null;
    complete = false;
    seenOptions = 0;
    rows.length = 0;
    if (buoc) rows.push(stream);
    anchors.clear();
    storage.write(null);
    append(0);
    unfollow();
    feed.scrollTop = 0;
  }

  /* ---------- Ôn nhanh "Cần nhớ" (thầy chốt 01/12/2026) ----------
     Mở từ chip "Cần nhớ" ở màn giới thiệu hoặc nút "Ôn lại: …" trong phản hồi sai (\sai[k6-b6:3]). Phủ trên màn đang học, đóng là
     về đúng chỗ cũ. Bước 1: thẻ của trạm cũ, vẽ như trang Tóm tắt lý thuyết (renderChatLesson summaryOnly). Bước 2: 1–2 câu thử
     cuối của trạm cũ, chạm là chấm. Đúng ngay ít nhất một câu: quay lại học tiếp. Sai hết: Cherry đưa kĩ năng vào danh sách cần
     học lại (options.canHocLai, lưu trong P) và cho chọn "Học lại cả trạm" (options.onHocLai). */
  function cnOf(ma) { return (options.cannho || []).find(c => c.ma === ma); }
  // Thoát trạm (nút ×, "Về bản đồ" ở màn tổng kết): về bản đồ ngay. Thầy bỏ lời "Hẹn gặp lại" (02/12/2026): em về bản đồ
  // để học bài khác, không phải thoát hẳn app. Giữ hàm (và ảnh tam-biet) để dùng khi em thoát hẳn nếu sau này cần.
  function tamBiet(then) {
    if (!options.tamBiet || !buoc || !chatImg('tam-biet') || shell.querySelector('.mb-bye')) return then();
    shell.insertAdjacentHTML('beforeend', `<div class="mb-bye" role="status"><img alt="Cherry" width="150" height="150" src="${chatImg('tam-biet')}"><p>${text('Hẹn gặp lại, \\ten!')}</p></div>`);
    setTimeout(then, reduced ? 250 : 700);
  }
  function onNhanh(ma) {
    const cn = cnOf(ma), old = cn && options.cannhoTram?.(ma);
    if (!old) return notify('Phần ôn này chưa mở được, cậu học tiếp nhé.');
    am('tiep');
    shell.querySelector('.mb-on')?.remove();
    const box = document.createElement('div');
    box.className = 'mb-on';
    box.setAttribute('role', 'region');
    box.setAttribute('aria-label', 'Ôn nhanh: ' + cn.nhan);
    shell.append(box);
    shell.classList.add('mb-on-open');
    const close = () => { clearMath(box); box.remove(); shell.classList.remove('mb-on-open'); (shell.querySelector('[data-start]') || next).focus({ preventScroll: true }); };
    const ds = old.chat.parts[0]?.screens || [];
    const qs = ds.filter(sc => sc.type === 'quiz' && sc.quiz).slice(-2), dung = [];
    const khung = (mat, say, body, nut) => `<div class="cherry-chat is-tram is-buoc mb-onq"><div class="mb-top"><button class="chat-close" type="button" data-onx aria-label="Đóng">×</button>
      <span class="mb-onkick">Ôn nhanh · ${chatEscape(cn.nhan)}</span></div>
      <div class="mb-talk"><img class="mb-face" alt="Cherry" width="84" height="84" src="${chatImg(mat)}"><div class="mb-say"><div class="mb-sayin"><p>${say}</p></div></div></div>
      <div class="chat-feed"><div class="chat-stream">${body}</div></div><div class="chat-dock mb-foot">${nut}</div></div>`;
    const ve = html => { clearMath(box); box.innerHTML = html; typeset(box); };
    function the() {
      clearMath(box);
      // chỉ thẻ (định nghĩa, quy tắc, lưu ý…), không hình, không ví dụ: đọc hết một màn điện thoại
      renderChatLesson(box, { id: 'cannho~' + ma, title: old.name, chat: { parts: [{ title: old.name, goal: old.goal, screens: ds.filter(sc => sc.type === 'read' && !sc.sum) }], tram: true } }, {
        summaryOnly: true, summaryKick: 'Ôn nhanh · ' + (old.bai || ''), onClose: close, figurePlaceholder: options.figurePlaceholder,
        summaryActions: qs.length ? [{ label: `Thử ${qs.length} câu ›`, onClick: () => cau(0) }] : [{ label: 'Học tiếp ›', onClick: close }],
      });
    }
    function cau(k) {
      const sc = qs[k], q = sc.quiz, order = chatOrder(q.opts.length);
      ve(khung('doc-sach', text(q.q), (sc.fig ? `<div class="mb-stage">${figureHTML({ ...sc, figure: sc.fig }, {})}</div>` : '') +
        `<div class="mb-body">${order.map(i => `<button class="chat-choice" type="button" data-oq="${i}"><span>${text(q.opts[i].text)}</span></button>`).join('')}</div>`,
        `<div class="mb-fb" role="status"></div><div class="mb-row"><button type="button" data-onnext disabled>Câu ${k + 1}/${qs.length} · chọn một đáp án</button></div>`));
      box.onclick = e => {
        const b = e.target.closest('button');
        if (!b) return;
        if (b.hasAttribute('data-onx')) return close();
        if (b.hasAttribute('data-onnext')) return k + 1 < qs.length ? cau(k + 1) : ket();
        if (b.dataset.oq === undefined || dung[k] !== undefined) return;
        const o = q.opts[+b.dataset.oq];
        dung[k] = o.ok;
        am(o.ok ? 'dung' : 'sai');
        box.querySelectorAll('[data-oq]').forEach(x => { const p = q.opts[+x.dataset.oq]; x.disabled = true; if (p.ok) x.dataset.mark = 'right'; else if (x === b) x.setAttribute('data-wrong', ''); });
        box.querySelector('.mb-face').src = chatImg(o.ok ? 'khen' : 'dong-vien');
        const fb = box.querySelector('.mb-fb');
        fb.innerHTML = feedback(o.why, o.ok ? '' : 'wrong');
        box.querySelector('.mb-foot').classList.add(o.ok ? 'ok' : 'bad');
        typeset(fb);
        const n = box.querySelector('[data-onnext]');
        n.disabled = false;
        n.textContent = k + 1 < qs.length ? 'Câu tiếp ›' : 'Xong ›';
      };
    }
    function ket() {
      const nho = dung.some(Boolean);
      if (nho) options.daOn?.(ma); else options.canHocLai?.(ma, cn.nhan);
      ve(khung(nho ? 'vui' : 'buon-tiec', text(nho ? 'Cậu vẫn nhớ, giỏi lắm! Quay lại học tiếp nhé.' : 'Kĩ năng này cậu cần học lại, tớ để vào danh sách Ôn tập nhé!'), '',
        `<div class="mb-row">${nho ? '' : '<button type="button" class="mb-side" data-onlai>Học lại cả trạm</button>'}<button type="button" data-onx>Học tiếp ›</button></div>`));
      box.onclick = e => {
        const b = e.target.closest('button');
        if (b?.hasAttribute('data-onx')) close();
        else if (b?.hasAttribute('data-onlai')) options.onHocLai?.(ma);
      };
    }
    the();
  }

  shell.addEventListener('click', event => {
    const target = event.target.closest('button');
    if (!target || target.closest('.mb-on')) return; // Ôn nhanh tự xử lí nút của nó
    if (target.hasAttribute('data-cn')) return onNhanh(target.dataset.cn);
    if (target.hasAttribute('data-goiy')) { // gợi ý câu lấy sao: miễn phí, không ảnh hưởng sao
      if (activeScreen()?.type === 'sao' && view === null) { visits.at(-1).goiy = true; am('chon'); refresh({}); }
      return;
    }
    if (target.hasAttribute('data-close')) tamBiet(() => options.onClose?.());
    else if (target.hasAttribute('data-edit')) options.teacherEdit?.();
    else if (target.hasAttribute('data-old-version')) options.onOldVersion?.();
    else if (target.hasAttribute('data-summary')) showSummary();
    else if (target.hasAttribute('data-toc')) showToc();
    else if (target.hasAttribute('data-dismiss')) target.closest('dialog').close();
    else if (target.hasAttribute('data-reset')) restart();
    else if (target === pip) scroll(rows.at(-1)?.querySelector('.chat-figure'));
    else if (target.hasAttribute('data-back')) { view = Math.max(0, (view ?? curGroup()) - 1); buocShow(); dock(); }
    else if (target.hasAttribute('data-cards')) showCards();
    else if (target.hasAttribute('data-ket-go')) target.textContent.trim() === 'Về bản đồ' ? tamBiet(() => next.onclick()) : next.onclick(); // kết thúc buổi: tạm biệt
    else if (target.hasAttribute('data-ket-retry')) options.retry?.(); // retry, finish, onClose đã có âm chạm (client/tram.js)
    else if (target.hasAttribute('data-ket-home')) tamBiet(() => options.onClose?.());
    else if (target.hasAttribute('data-start')) { am('tiep'); clearMath(target.closest('.mb-intro')); target.closest('.mb-intro').remove(); shell.classList.remove('mb-intro-on'); next.focus({ preventScroll: true }); }
    else if (target.dataset.part !== undefined) {
      const p = Number(target.dataset.part);
      toc.close();
      if (!anchors.has(p) && !options.teacher) return notify('Học tới phần đó thì mở nhé');
      if (busy) return;
      if (!anchors.has(p)) {
        while (activeScreen().p < p) {
          finishState(activeScreen(), visits.at(-1));
          render(visits.length - 1);
          visits.push({});
          append(visits.length - 1);
        }
      }
      setTitle(p);
      scroll(anchors.get(p));
    }
  });
  stream.addEventListener('click', change);
  stream.addEventListener('keydown', event => {
    if ((event.key === 'Enter' || event.key === ' ') && event.target.closest('.cat-hit,.th-tok.live')) change(event, true);
    if (/^(Enter| |Arrow(Up|Down|Left|Right))$/.test(event.key) && event.target.closest('.hs-grid.live')) change(event, true);
  });
  next.onclick = () => {
    if (busy) return;
    if (buoc && view !== null) { // đang xem lại: tiến lên tới màn đang học
      view = view + 1 < curGroup() ? view + 1 : null;
      buocShow();
      return dock();
    }
    const sc = activeScreen(), state = visits.at(-1);
    const check = pendingCheck(sc, state);
    if (check) return check(); // nút đang là "Kiểm tra"
    if (!ready(sc, state)) return;
    if (sc.type === 'closing') {
      complete = true;
      state.final = true;
      refresh();
      options.finish?.();
      return;
    }
    if (buoc) { // màn theo bước: sang nhóm lượt kế tiếp, không có lời đáp "Tớ hiểu rồi"
      am('tiep');
      for (const i of groups[curGroup()]) visits[i].final = true;
      visits.push(buocState(visits.length));
      return append(visits.length - 1);
    }
    if (sc.type === 'recap' && !state.recap) state.echo = 'Tớ hiểu rồi';
    else if (!sc.quiz && !['act', 'calc', 'tap', 'region', 'recap', 'mau', 'sao'].includes(sc.type)) state.echo = CHAT_ECHO[(visits.length - 1) % CHAT_ECHO.length];
    state.final = true;
    refresh();
    addNext();
  };
  if (recap) recap.onclick = () => {
    if (busy || activeScreen().type !== 'recap') return;
    visits.at(-1).recap = true;
    refresh({ scrollToEnd: true });
  };
  if(options.onSummaryClose&&summary)summary.addEventListener('close',options.onSummaryClose);
  sheet?.addEventListener('click', event => { if (event.target === sheet) sheet.close(); }); // chạm nền mờ: đóng tấm thẻ
  feed.addEventListener('scroll', () => {
    updatePip();
    const cutoff = feed.getBoundingClientRect().top + feed.clientHeight * .32;
    let p = 0;
    for (const [part, anchor] of anchors) {
      if (anchor.getBoundingClientRect().top > cutoff) break;
      p = part;
    }
    if (feed.scrollTop + feed.clientHeight >= feed.scrollHeight - 4) p = activeScreen().p;
    setTitle(p);
  }, { passive: true });
  if (!visits.length) restart();
  else if (buoc) {
    for (const [i, state] of visits.entries()) {
      delete state.waiting;
      if (i < visits.length - 1 || complete) state.final = true;
    }
    append(visits.length - 1);
  } else {
    for (const [i, state] of visits.entries()) {
      delete state.waiting;
      if (i < visits.length - 1 || complete) state.final = true;
      append(i);
    }
    scroll(rows.at(-1), false);
    updatePip();
  }
  // "Làm lại lấy 3 sao": phần học coi như đã xong, vào thẳng câu lấy sao đầu tiên
  if (options.startAtSao && firstSao > 0 && visits.length - 1 < firstSao) {
    while (visits.length - 1 < firstSao) {
      finishState(activeScreen(), visits.at(-1));
      render(visits.length - 1);
      visits.push(buoc ? buocState(visits.length) : {});
      append(visits.length - 1);
    }
    scroll(rows.at(-1), false); // công thức vẽ xong thì tự cuộn lại (follow)
  }
  if (options.openSummary) showSummary();
  return { restart, showSummary };
}
