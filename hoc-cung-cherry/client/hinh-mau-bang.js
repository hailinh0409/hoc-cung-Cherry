/* Bảng hình mẫu có thao tác (lượt \lamhinh) của bài kiểu chat / màn theo bước (client/chat.js).
   Học tới đâu tải tới đó (thầy chốt 02/12/2026): bản thật KHÔNG gói các hình này vào app.html.
   scripts/build-app.mjs biến mỗi file hình (taphop.js, trucso.js…) thành /hm/<tên file>.js; bảng KEO_THA lúc đầu rỗng,
   mỗi file tải về tự điền dòng của mình. Bài cần hình nào thì tải hình ấy, ngay lúc màn giới thiệu bài/trạm đang hiện
   (client/chat.js renderChatLesson: nút Bắt đầu chờ tải xong; không có màn giới thiệu thì hiện "Đang tải hình…").
   Kiểm thử, xem thử, artifact: dùng nguyên bảng đầy đủ dưới đây (nhập thẳng mọi file), không tải gì.
   Thêm loại hình mới: thêm một dòng import và một dòng trong KEO_THA (mỗi loại một dòng, đúng một hàm draw). */
import { tapHop, tapHopPick, tapHopReady, tapHopCheck, tapHopFinish } from './taphop.js';
import { tiaSo, tiaSoPick, tiaSoReady, tiaSoCheck, tiaSoFinish } from './tiaso.js';
import { tinhBuoc, tinhBuocPick, tinhBuocCan, tinhBuocCheck, tinhBuocFinish } from './tinhbuoc.js';
import { luyThua, luyThuaPick, luyThuaCan, luyThuaCheck, luyThuaFinish } from './luythua.js';
import { trucSo, trucSoPick, trucSoReady, trucSoCheck, trucSoFinish } from './trucso.js';
import { hangLop, hangLopPick, hangLopReady, hangLopCheck, hangLopFinish } from './hanglop.js';
import { toaDo, toaDoPick, toaDoReady, toaDoCheck, toaDoFinish, toaDoAt, toaDoKey } from './toado.js';
import { hinhHoc, hinhHocPick, hinhHocReady, hinhHocCheck, hinhHocFinish } from './hinhhoc.js';
import { bieuDo, bieuDoPick, bieuDoReady, bieuDoCheck, bieuDoFinish, bieuDoAt, bieuDoKey } from './bieudo.js';
import { tapNghiem, tapNghiemPick, tapNghiemCan, tapNghiemCheck, tapNghiemFinish } from './tapnghiem.js';
import { cotDoc, cotDocPick, cotDocCan, cotDocCheck, cotDocFinish } from './cotdoc.js';
import { phanLoai, phanLoaiPick, phanLoaiReady, phanLoaiCheck, phanLoaiFinish } from './phanloai.js';
import { dienTich, dienTichPick, dienTichReady, dienTichCheck, dienTichFinish } from './dientich.js';
import { luoi, luoiPick, luoiReady, luoiCheck, luoiFinish } from './luoi.js';
import { doiXung, doiXungPick, doiXungReady, doiXungCheck, doiXungFinish } from './doixung.js';
import { chonChu, chonChuPick, chonChuReady, chonChuCheck, chonChuFinish } from './chonchu.js';
import { theGop, theGopPick, theGopReady, theGopCheck, theGopFinish } from './thegop.js';
import { chuyenVe, chuyenVePick, chuyenVeReady, chuyenVeCheck, chuyenVeFinish } from './chuyenve.js';
import { latThe, latThePick, latTheReady, latTheCheck, latTheFinish } from './latthe.js';
import { noiY, noiYPick, noiYReady, noiYCheck, noiYFinish } from './noiy.js';
import { noiSai, noiSaiPick, noiSaiReady, noiSaiCheck, noiSaiFinish } from './noisai.js';
import { ketSat, ketSatPick, ketSatReady, ketSatCheck, ketSatFinish } from './ketsat.js';

// Hình mẫu có thao tác kéo/chạm thẻ (lượt \lamhinh): vẽ, xử lý một lần đặt thẻ, làm hộ khi bỏ qua.
// Mọi hình đều có check: chạm/kéo chỉ để chọn (pick), nút dưới thành "Kiểm tra" khi ready()/can() đúng, bấm mới chấm (check).
export const KEO_THA = {
  'tap-hop': { draw: tapHop, pick: tapHopPick, ready: tapHopReady, check: tapHopCheck, finish: tapHopFinish, keo: 'Kéo vào đúng vòng nhé!' },
  'tia-so': { draw: tiaSo, pick: tiaSoPick, ready: tiaSoReady, check: tiaSoCheck, finish: tiaSoFinish, keo: 'Kéo số đến đúng vạch nhé!' },
  'tinh-buoc': { draw: tinhBuoc, pick: tinhBuocPick, can: tinhBuocCan, check: tinhBuocCheck, finish: tinhBuocFinish, hint: 'Chạm phép làm trước' },
  'luy-thua': { draw: luyThua, pick: luyThuaPick, can: luyThuaCan, check: luyThuaCheck, finish: luyThuaFinish, hint: 'Chạm trên hình' },
  // có check: chạm/kéo chỉ để chọn, nút Kiểm tra ở dock mới chấm (client/chonkiem.js)
  'truc-so': { draw: trucSo, pick: trucSoPick, ready: trucSoReady, check: trucSoCheck, finish: trucSoFinish, keo: 'Kéo thẻ đến đúng vạch nhé!' },
  'hang-lop': { draw: hangLop, pick: hangLopPick, ready: hangLopReady, check: hangLopCheck, finish: hangLopFinish, keo: 'Kéo chữ số vào đúng ô nhé!' },
  // nhóm E (01/12/2026): phân loại thẻ (kéo hoặc chạm thẻ rồi chạm ô), diện tích chia ô (chạm ô, hoặc xem từng bước)
  'phan-loai': { draw: phanLoai, pick: phanLoaiPick, ready: phanLoaiReady, check: phanLoaiCheck, finish: phanLoaiFinish, keo: 'Kéo thẻ vào đúng ô nhé!' },
  'dien-tich': { draw: dienTich, pick: dienTichPick, ready: dienTichReady, check: dienTichCheck, finish: dienTichFinish, keo: '', hint: 'Chạm trên hình' },
  'toa-do': { draw: toaDo, pick: toaDoPick, ready: toaDoReady, check: toaDoCheck, finish: toaDoFinish, at: toaDoAt, key: toaDoKey, keo: '' },
  'hinh-hoc': { draw: hinhHoc, pick: hinhHocPick, ready: hinhHocReady, check: hinhHocCheck, finish: hinhHocFinish, keo: '', hint: 'Chạm chọn trên hình' },
  'bieu-do': { draw: bieuDo, pick: bieuDoPick, ready: bieuDoReady, check: bieuDoCheck, finish: bieuDoFinish, at: bieuDoAt, key: bieuDoKey, keo: '', hint: 'Chạm trên biểu đồ' },
  // nhóm G (01/12/2026): lưới ô vuông (tô ô, cạnh/đỉnh, trục/tâm đối xứng), thẻ hình đối xứng, chọn cụm chữ
  luoi: { draw: luoi, pick: luoiPick, ready: luoiReady, check: luoiCheck, finish: luoiFinish, keo: '', hint: 'Chạm trên hình' },
  'doi-xung': { draw: doiXung, pick: doiXungPick, ready: doiXungReady, check: doiXungCheck, finish: doiXungFinish, keo: '', hint: 'Chạm chọn hình' },
  'chon-chu': { draw: chonChu, pick: chonChuPick, ready: chonChuReady, check: chonChuCheck, finish: chonChuFinish, keo: '', hint: 'Chạm chọn cụm chữ' },
  // trò trong trạm (02/12/2026): Thẻ gộp — kéo thẻ chồng lên thẻ cùng phần biến để gộp
  'the-gop': { draw: theGop, pick: theGopPick, ready: theGopReady, check: theGopCheck, finish: theGopFinish, keo: 'Kéo thẻ chồng lên thẻ khác nhé!' },
  // Chơi mà học (08/12/2026): thẻ chuyển vế — kéo/chạm thẻ qua dấu =, thẻ tự đổi dấu
  'chuyen-ve': { draw: chuyenVe, pick: chuyenVePick, ready: chuyenVeReady, check: chuyenVeCheck, finish: chuyenVeFinish, keo: 'Kéo thẻ sang vế kia nhé!' },
  'lat-the': { draw: latThe, pick: latThePick, ready: latTheReady, check: latTheCheck, finish: latTheFinish, keo: '', hint: 'Chạm để lật thẻ' },
  'noi-y': { draw: noiY, pick: noiYPick, ready: noiYReady, check: noiYCheck, finish: noiYFinish, keo: '', hint: 'Chạm một thẻ trái rồi một thẻ phải' },
  'noi-sai': { draw: noiSai, pick: noiSaiPick, ready: noiSaiReady, check: noiSaiCheck, finish: noiSaiFinish, keo: '', hint: 'Đánh dấu từng bạn' },
  'ket-sat': { draw: ketSat, pick: ketSatPick, ready: ketSatReady, check: ketSatCheck, finish: ketSatFinish, keo: '', hint: 'Chọn số cho từng câu' },
  // nhóm D (30/11/2026): chọn rồi Kiểm tra như tinh-buoc (kiểu can)
  'tap-nghiem': { draw: tapNghiem, pick: tapNghiemPick, can: tapNghiemCan, check: tapNghiemCheck, finish: tapNghiemFinish, hint: 'Chọn trên hình' },
  'cot-doc': { draw: cotDoc, pick: cotDocPick, can: cotDocCan, check: cotDocCheck, finish: cotDocFinish, hint: 'Chọn số để chia' },
};

// Bản thật: build điền tên hình → tên file và mã băm từng file (để máy tải đúng bản mới). Bảng đầy đủ thì để trống.
export const HM_TEP = {}, HM_V = {};

// Các loại hình một bài cần: mọi \hinhmau có thao tác trong bài (tìm khắp các màn, kể cả màn Ôn nhanh, phần tóm tắt).
export function hmCan(nguon) {
  const ten = new Set(), seen = new Set();
  const walk = x => {
    if (!x || typeof x !== 'object' || seen.has(x)) return;
    seen.add(x);
    if (Array.isArray(x)) { x.forEach(walk); return; }
    if (x.mau && typeof x.mau.name === 'string' && HM_TEP[x.mau.name]) ten.add(x.mau.name);
    for (const v of Object.values(x)) walk(v);
  };
  walk(nguon);
  return [...ten];
}
// Hình bài cần mà máy chưa có (bảng đầy đủ thì luôn rỗng)
export const hmThieu = nguon => hmCan(nguon).filter(n => !KEO_THA[n]);

/* Tải các hình còn thiếu. Mỗi file chỉ tải một lần trong phiên; lỗi mạng thì thử lại 3 lần (cách 1 s, 2 s, 4 s).
   Mã hình chạy bằng eval ngay tại đây để dùng chung hàm của app (ckR, ctSvg, soRong…) và tự điền KEO_THA. */
const hmCho = {};
function hmTai1(tep, lan = 0) {
  return fetch('/hm/' + tep + '.js?v=' + (HM_V[tep] || '')).then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.text(); })
    .then(src => { eval(src + '\n//# sourceURL=hm-' + tep + '.js'); })
    .catch(e => {
      if (lan >= 3) { delete hmCho[tep]; throw e; }
      return new Promise(ok => setTimeout(ok, 1000 * 2 ** lan)).then(() => hmTai1(tep, lan + 1));
    });
}
export function taiHinhMau(ten) {
  const tep = [...new Set(ten.filter(n => !KEO_THA[n] && HM_TEP[n]).map(n => HM_TEP[n]))];
  return Promise.all(tep.map(f => hmCho[f] || (hmCho[f] = hmTai1(f))));
}
