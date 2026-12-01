// Lời chào của Cherry ở trang chủ (thầy yêu cầu 01/12/2026: "lời chào phải thay đổi theo kiểu mới").
// Sinh từ dữ liệu sẵn có trên máy (giờ, chuỗi ngày, bài thầy giao, trạm đang dở), không gọi máy chủ.
// Mỗi lần chỉ một câu ngắn. Cherry xưng "tớ", gọi "cậu" hoặc tên; với thầy thì xưng "em".
// Dùng chung: giao diện (scripts/build-app.mjs ghép vào app) và bài kiểm (tests/loi-chao.test.mjs).

// ===== BỘ CÂU: sửa câu ở đây. {n} = tên, {s} = số ngày chuỗi, {v} = số ngày chưa học, {g} = số giờ còn lại, {k} = số câu =====
// Mỗi loại có vài cách nói; trong một ngày luôn hiện cùng một câu (không đổi qua lại mỗi lần mở trang).
export const LOI_CHAO = {
  quaHan:   ['Bài thầy giao quá hạn rồi, mình làm ngay nhé!'],
  sapHan:   ['Bài thầy giao còn {g} giờ là hết hạn đó!', 'Còn {g} giờ nữa thôi, làm bài thầy giao nhé!'],
  hanMai:   ['Bài thầy giao hạn tới mai, làm sớm cho nhẹ nhé!'],
  moi:      ['Chào {n}! Tớ là Cherry, mình cùng học nhé!'],
  quayLai:  ['{n} quay lại rồi! Tớ nhớ cậu lắm đó.', '{v} ngày rồi chưa học, {n} ơi! Học lại nhé.'],
  giuLua:   ['Chuỗi {s} ngày rồi, giữ lửa nhé!', 'Học một trạm để giữ chuỗi {s} ngày nào!'],
  hocTiep:  ['Học tiếp trạm đang dở với tớ nhé!', 'Trạm hôm trước còn dở, mình học tiếp nha!'],
  xongHom:  ['Hôm nay cậu học rồi, chuỗi {s} ngày! Giỏi quá!', 'Chuỗi {s} ngày, cậu bền bỉ ghê!'],
  sang:     ['Chào buổi sáng, {n}! Học chút cho tỉnh táo nhé.', 'Sáng rồi, {n} ơi! Hôm nay học gì nào?'],
  chieu:    ['Chào {n}! Chiều nay mình học một trạm nhé?', 'Chiều rồi, {n} ơi! Học cùng tớ nha.'],
  toi:      ['Chào buổi tối, {n}! Học nhẹ một trạm nhé.', 'Tối rồi, {n} ơi! Ôn bài cùng tớ nha.'],
  khuya:    ['Khuya rồi, học xong nhớ ngủ sớm nha!'],
  thayBao:  ['Có {k} câu học sinh báo lỗi, thầy xem giúp em nhé!'],
  thaySang: ['Em chào thầy, chúc thầy buổi sáng vui ạ!'],
  thayChieu:['Em chào thầy! Chiều nay thầy soạn bài gì ạ?'],
  thayToi:  ['Em chào thầy, thầy nghỉ ngơi sớm nhé!'],
};
// Nét mặt Cherry theo loại câu (bộ 7 ảnh CHERRY_IMG)
export const MAT_CHAO = {
  quaHan: 'dong-vien', sapHan: 'ngac-nhien', hanMai: 'suy-nghi', moi: 'chao', quayLai: 'vui', giuLua: 'dong-vien',
  hocTiep: 'y-tuong', xongHom: 'khen', sang: 'chao', chieu: 'chao', toi: 'chao', khuya: 'suy-nghi',
  thayBao: 'ngac-nhien', thaySang: 'chao', thayChieu: 'chao', thayToi: 'chao',
};
export const CHAO_VANG = 3; // từ 3 ngày CHƯA HỌC thì chào mừng quay lại

// Số ngày chưa học (thầy chốt 01/12/2026): tính từ NGÀY HỌC GẦN NHẤT (P.st.last_day, chỉ đổi khi em học), không theo lần mở app.
// last: 'YYYY-MM-DD…' hoặc rỗng; hom: hôm nay; daHoc: đã có XP (học từ trước khi có chuỗi ngày) → coi như 0.
// Trả về null nếu chưa học lần nào.
export function ngayChuaHoc(last, hom, daHoc) {
  const l = last ? String(last).slice(0, 10) : '';
  if (!l) return daHoc ? 0 : null;
  const d = Math.round((Date.parse(String(hom).slice(0, 10) + 'T00:00:00Z') - Date.parse(l + 'T00:00:00Z')) / 864e5);
  return Number.isFinite(d) ? Math.max(0, d) : 0;
}
export const CHAO_HAN = 48; // bài thầy giao còn không quá 48 giờ thì nhắc
export const CHAO_QUA = 72; // quá hạn trong vòng 72 giờ thì nhắc làm ngay (quá lâu rồi thì thôi, khỏi nhắc mãi)

// Buổi theo giờ Việt Nam: 5–10 sáng, 11–17 chiều, 18–21 tối, 22–4 khuya
export const chaoBuoi = gio => (gio >= 5 && gio < 11 ? 'sang' : gio >= 11 && gio < 18 ? 'chieu' : gio >= 18 && gio < 22 ? 'toi' : 'khuya');

// Chọn câu chào. c = {
//   ten: tên gọi; gio: giờ VN 0..23; hom: 'YYYY-MM-DD' (chọn cách nói theo ngày);
//   gv: tài khoản thầy; bao: số câu báo lỗi chưa xem (thầy);
//   chuoi: chuỗi ngày đang có; hocHom: hôm nay đã học (đã tính chuỗi);
//   vang: số ngày chưa học, từ ngày học gần nhất (ngayChuaHoc; null = chưa học lần nào);
//   han: số giờ tới hạn của bài thầy giao gần hạn nhất chưa xong (âm = quá hạn, null = không có);
//   doDang: có trạm đang học dở }
// Thứ tự ưu tiên: bài thầy giao sắp/quá hạn > mới vào lần đầu / lâu chưa học > giữ chuỗi chưa học hôm nay
//   > trạm đang dở > đã học hôm nay (chuỗi) > chào theo buổi.
// Trả về { loai, mat, cau }.
export function chonLoiChao(c = {}) {
  const buoi = chaoBuoi(Number.isFinite(c.gio) ? c.gio : 9);
  let loai;
  if (c.gv) loai = c.bao > 0 ? 'thayBao' : buoi === 'sang' ? 'thaySang' : buoi === 'chieu' ? 'thayChieu' : 'thayToi';
  else if (c.han != null && c.han < 0 && c.han >= -CHAO_QUA) loai = 'quaHan';
  else if (c.han != null && c.han >= 0 && c.han <= 24) loai = 'sapHan';
  else if (c.han != null && c.han >= 0 && c.han <= CHAO_HAN) loai = 'hanMai';
  else if (c.vang == null) loai = 'moi';
  else if (c.vang >= CHAO_VANG) loai = 'quayLai';
  else if (c.chuoi >= 2 && !c.hocHom) loai = 'giuLua';
  else if (c.doDang) loai = 'hocTiep';
  else if (c.chuoi >= 2) loai = 'xongHom';
  else loai = buoi;
  const ds = LOI_CHAO[loai], h = String(c.hom || '');
  let x = 0;
  for (let i = 0; i < h.length; i++) x = (x * 31 + h.charCodeAt(i)) % 9973;
  const cau = ds[(x + loai.length) % ds.length]
    .replace(/\{n\}/g, c.ten || 'cậu')
    .replace(/\{s\}/g, c.chuoi || 0)
    .replace(/\{v\}/g, c.vang || 0)
    .replace(/\{g\}/g, Math.max(1, Math.round(c.han || 0)))
    .replace(/\{k\}/g, c.bao || 0);
  return { loai, mat: MAT_CHAO[loai], cau };
}
