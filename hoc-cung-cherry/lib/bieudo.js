/* Hình mẫu "biểu đồ thống kê" (01/12/2026): đọc tham số + báo lỗi tiếng Việt. Vẽ: client/bieudo.js.
   \hinhmau{bieu-do}{loai=cot; ten=Số học sinh thích môn; truc=Môn; nhan=Toán,Văn,Anh,KHTN; so=12,8,10,6; thao=chon; dung=Toán}
   loai= tranh (biểu tượng, mỗi biểu tượng k đơn vị, có nửa biểu tượng), cot (cột đơn), cot-kep (hai dãy, chuthich=),
         doan-thang (đường gấp khúc), quat (hình quạt tròn, phần trăm).
   thao= xem (chỉ hiện), chon (chạm cột/phần quạt/điểm/hàng; dung= nhãn đúng), ve (hoàn thiện: an= các cột còn trống,
         chạm đúng chiều cao cho khớp so=, rồi Kiểm tra).
   Mọi tên hàm/biến ở đây có tiền tố bd (các file được ghép chung một khối mã khi build). */

export const BD_LOAI = ['tranh', 'cot', 'cot-kep', 'doan-thang', 'quat'];
const BD_KEYS = ['loai', 'ten', 'truc', 'trucso', 'nhan', 'so', 'chuthich', 'donvi', 'k', 'bieutuong', 'buoc', 'tu', 'ghiso', 'thao', 'dung', 'an'];
export const BD_ICON = ['tron', 'nguoi', 'sach', 'sao', 'tao', 'xe'];
// Giới hạn để vùng chạm đủ rộng trên điện thoại (khung 340 đơn vị ≈ 360 px)
const BD_MAX = { tranh: 8, cot: 10, 'cot-kep': 6, 'doan-thang': 12, quat: 8 };
const BD_MAX_CHAM = { tranh: 8, cot: 7, 'cot-kep': 6, 'doan-thang': 7, quat: 8 };

const bdSoDoc = s => {
  const t = String(s).trim().replace(/−/g, '-');
  return /^-?\d+(?:\.\d+)?$/.test(t) ? Number(t) : NaN;
};
// Bước chia "đẹp" (1, 2, 5 × 10^k) để trục có khoảng 4–6 vạch
export function bdBuocDep(max, nguyen = true, n = 6) {
  if (!(max > 0)) return 1;
  const raw = max / n, e = Math.pow(10, Math.floor(Math.log10(raw)));
  let s = 10 * e;
  for (const m of [1, 2, 5, 10]) if (m * e >= raw - 1e-9) { s = +(m * e).toPrecision(12); break; }
  return nguyen ? Math.max(1, s) : s;
}
const bdBoi = (v, s) => Math.abs(v / s - Math.round(v / s)) < 1e-6;

export function bieuDoFields(source, error) {
  const E = msg => error('Hình bieu-do: ' + msg);
  const f = {};
  for (const field of String(source || '').split(';').map(s => s.trim()).filter(Boolean)) {
    const [, key, value] = /^([a-z-]+)\s*=\s*([\s\S]*)$/.exec(field) || [];
    if (!key) { error('Tham số hình bieu-do không hợp lệ: ' + field); continue; }
    if (!BD_KEYS.includes(key)) { error('Hình bieu-do không có tham số ' + key + ' (chỉ có ' + BD_KEYS.join(', ') + ')'); continue; }
    if (f[key] !== undefined) E(key + '= viết hai lần');
    f[key] = value.trim().replace(/\\%/g, '%'); // % là chú thích trong LaTeX: viết \%
  }
  const list = v => String(v || '').split(',').map(s => s.trim()).filter(Boolean);
  const p = { loai: f.loai || '', ten: f.ten || '', truc: f.truc || '', trucso: f.trucso || '', donvi: f.donvi || '', thao: f.thao || 'xem' };
  if (!BD_LOAI.includes(p.loai)) { E('cần loai= ' + BD_LOAI.join(', ') + (p.loai ? ' (không có ' + p.loai + ')' : '')); p.loai = 'cot'; }
  if (!['xem', 'chon', 've'].includes(p.thao)) { E('thao= là xem (chỉ hiện), chon (chạm chọn) hoặc ve (hoàn thiện biểu đồ)'); p.thao = 'xem'; }
  const L = p.loai, kep = L === 'cot-kep';
  if (L === 'quat' && p.thao === 've') { E('loai=quat không có thao=ve (chỉ xem hoặc chon)'); p.thao = 'xem'; }
  for (const [k, ok] of [['truc', L !== 'quat' && L !== 'tranh'], ['trucso', L !== 'quat' && L !== 'tranh'], ['chuthich', kep], ['k', L === 'tranh'], ['bieutuong', L === 'tranh'], ['buoc', L !== 'quat' && L !== 'tranh'], ['tu', L === 'doan-thang'], ['donvi', L === 'quat' || L === 'tranh']]) {
    if (f[k] !== undefined && !ok) E('loai=' + L + ' không dùng ' + k + '=');
  }

  // nhãn
  p.nhan = list(f.nhan);
  if (!p.nhan.length) E('cần nhan= các nhãn, vd nhan=Toán,Văn,Anh');
  if (p.nhan.length === 1) E('cần ít nhất 2 nhãn');
  const dup = p.nhan.find((t, i) => p.nhan.indexOf(t) !== i);
  if (dup) E('nhãn ' + dup + ' viết hai lần');
  for (const t of p.nhan) if ([...t].length > 24) E('nhãn "' + t + '" dài quá (tối đa 24 kí tự)');
  for (const t of p.nhan) if (/[/|:]/.test(t)) E('nhãn "' + t + '" không chứa dấu / | :');
  const toiDa = p.thao === 'xem' ? BD_MAX[L] : BD_MAX_CHAM[L];
  if (p.nhan.length > toiDa) E('loai=' + L + (p.thao === 'xem' ? '' : ' thao=' + p.thao) + ' tối đa ' + toiDa + ' nhãn (có ' + p.nhan.length + ')');

  // số liệu: cot-kep hai dãy ngăn bằng |
  const day = kep ? String(f.so || '').split('|') : [String(f.so || '')];
  if (!f.so) E('cần so= các giá trị' + (kep ? ' của hai dãy, ngăn bằng |, vd so=12,8,10|9,11,7' : ', vd so=12,8,10,6'));
  else if (kep && day.length !== 2) E('loai=cot-kep cần so= đúng hai dãy, ngăn bằng | (vd so=12,8,10|9,11,7)');
  p.so = day.map((d, k) => {
    const raw = list(d), out = raw.map(bdSoDoc);
    raw.forEach((r, i) => { if (Number.isNaN(out[i])) E('so=' + r + ' không phải số (số thập phân dùng dấu chấm: 2.5)'); else if (out[i] < 0) E('so=' + r + ': giá trị phải ≥ 0'); });
    if (f.so && p.nhan.length && raw.length !== p.nhan.length) E((kep ? 'dãy ' + (k + 1) + ' có ' : 'có ') + raw.length + ' giá trị nhưng ' + p.nhan.length + ' nhãn (số giá trị phải bằng số nhãn)');
    return p.nhan.map((_, i) => (out[i] >= 0 ? out[i] : 0));
  });
  if (kep && p.so.length < 2) p.so.push(p.nhan.map(() => 0));
  if (kep) {
    p.chuthich = list(f.chuthich);
    if (p.chuthich.length !== 2) { E('loai=cot-kep cần chuthich= tên hai dãy, vd chuthich=Nam,Nữ'); p.chuthich = ['Dãy 1', 'Dãy 2']; }
    if (p.chuthich[0] === p.chuthich[1]) E('chuthich= hai tên phải khác nhau');
  }
  const all = p.so.flat();

  if (L === 'quat') {
    const tong = all.reduce((a, b) => a + b, 0);
    p.phantram = p.donvi === '%';
    if (p.phantram && f.so && Math.abs(tong - 100) > 0.01) E('tổng phần trăm là ' + +tong.toFixed(2) + ', cần đúng 100');
    if (!(tong > 0)) E('tổng các giá trị phải lớn hơn 0');
    p.pt = p.so[0].map(v => (tong > 0 ? (v / tong) * 100 : 0));
    p.so[0].forEach((v, i) => { if (!(v > 0)) E('phần ' + p.nhan[i] + ' bằng 0: bỏ khỏi hình quạt'); });
  }

  if (L === 'tranh') {
    p.k = f.k === undefined ? 1 : bdSoDoc(f.k);
    if (!(p.k > 0)) { E('k= (mỗi biểu tượng ứng với bao nhiêu) phải là số dương'); p.k = 1; }
    p.bieutuong = f.bieutuong || 'tron';
    if (!BD_ICON.includes(p.bieutuong)) { E('bieutuong= là ' + BD_ICON.join(', ')); p.bieutuong = 'tron'; }
    p.the = p.nhan.slice();
    all.forEach((v, i) => {
      if (!bdBoi(v, p.k / 2)) E('so=' + v + ' (' + p.nhan[i] + ') không vẽ được bằng biểu tượng: cần bội của ' + +(p.k / 2).toFixed(6) + ' (k=' + p.k + ', có nửa biểu tượng)');
      else if (v / p.k > 9) E('so=' + v + ' (' + p.nhan[i] + ') cần ' + v / p.k + ' biểu tượng, tối đa 9 (tăng k=)');
    });
  } else if (L !== 'quat') {
    // trục số: bước chia (buoc= hoặc tự tính), đỉnh trục
    const max = Math.max(0, ...all);
    p.tu = 0;
    if (f.tu !== undefined) {
      p.tu = bdSoDoc(f.tu);
      if (!(p.tu >= 0)) { E('tu= (số ở gốc trục đứng) phải là số ≥ 0'); p.tu = 0; }
      else if (all.length && p.tu > Math.min(...all)) { E('tu=' + p.tu + ' lớn hơn giá trị nhỏ nhất ' + Math.min(...all) + ': điểm đó nằm dưới gốc trục'); p.tu = 0; }
    }
    if (f.buoc !== undefined) {
      p.buoc = bdSoDoc(f.buoc);
      if (!(p.buoc > 0)) { E('buoc= (khoảng cách hai vạch chia) phải là số dương'); p.buoc = bdBuocDep(max - p.tu, all.every(Number.isInteger)); }
    } else p.buoc = bdBuocDep(max - p.tu, all.every(Number.isInteger));
    if (p.tu && !bdBoi(p.tu, p.buoc)) E('tu=' + p.tu + ' cần là bội của bước chia ' + p.buoc + ' (hoặc đổi buoc=)');
    p.dinh = p.tu + Math.max(p.buoc, Math.ceil((max - p.tu) / p.buoc - 1e-9) * p.buoc);
    if ((p.dinh - p.tu) / p.buoc > 12) E('buoc=' + p.buoc + ' quá nhỏ: trục có ' + Math.round((p.dinh - p.tu) / p.buoc) + ' vạch (tối đa 12)');
  }
  p.ghiso = f.ghiso !== 'khong';
  if (f.ghiso !== undefined && !['co', 'khong'].includes(f.ghiso)) E('ghiso= là co hoặc khong');

  // đối tượng chạm được / khóa của \nhac
  const items = kep ? p.nhan.flatMap(t => p.chuthich.map(c => t + '/' + c)) : p.nhan.slice();
  const khoa = raw => {
    const t = String(raw || '').trim();
    if (p.nhan.includes(t) || items.includes(t)) return t;
    const lo = t.toLowerCase();
    return p.nhan.find(x => x.toLowerCase() === lo) || items.find(x => x.toLowerCase() === lo) || '';
  };
  p.the = p.nhan.slice();
  if (p.thao === 'chon') {
    const raw = list(f.dung);
    if (!raw.length) E('thao=chon cần dung= nhãn đúng, vd dung=' + (kep ? p.nhan[0] + ' hoặc dung=' + items[0] : p.nhan[0] || 'Toán'));
    const keys = raw.map(r => { const c = khoa(r); if (!c) E('dung=' + r + ': không có nhãn này (các nhãn: ' + p.nhan.join(', ') + (kep ? '; từng cột viết nhãn/dãy, vd ' + items[0] : '') + ')'); return c; }).filter(Boolean);
    const le = keys.some(k => k.includes('/'));
    if (le && keys.some(k => !k.includes('/'))) E('dung= viết cùng một kiểu: cả nhóm (' + p.nhan[0] + ') hoặc từng cột (' + items[0] + ')');
    if (kep && le) p.the = items;
    if (kep && le && p.nhan.length > 4) E('chạm từng cột (dung=' + items[0] + ') thì tối đa 4 nhóm, để mỗi cột đủ rộng mà chạm');
    p.dung = [...new Set(keys)].filter(k => p.the.includes(k));
    if (p.dung.length && p.dung.length === p.the.length) E('dung= gồm mọi nhãn, như thế không còn gì để chọn');
  } else if (f.dung !== undefined) E('thao=' + p.thao + ' không dùng dung= (' + (p.thao === 've' ? 'đáp án là so=, cột trống viết an=' : 'muốn chấm thì thao=chon') + ')');

  if (p.thao === 've') {
    const raw = list(f.an);
    if (!raw.length) E('thao=ve cần an= các ' + (L === 'tranh' ? 'hàng' : L === 'doan-thang' ? 'điểm' : 'cột') + ' còn trống, vd an=' + (p.nhan[1] || 'Văn'));
    const an = [];
    for (const r of raw) {
      const c = khoa(r);
      if (!c) { E('an=' + r + ': không có nhãn này (các nhãn: ' + p.nhan.join(', ') + ')'); continue; }
      for (const k of kep && !c.includes('/') ? p.chuthich.map(x => c + '/' + x) : [c]) if (!an.includes(k)) an.push(k);
    }
    p.an = an; // khóa của cột trống (cot-kep: nhãn/dãy)
    p.the = an.slice();
    const tong = kep ? items.length : p.nhan.length;
    if (an.length && an.length >= tong) E('an= ẩn mọi ' + (L === 'tranh' ? 'hàng' : 'cột') + ': để lại ít nhất một cái làm mẫu');
    if (an.length > 4) E('an= tối đa 4 ' + (L === 'tranh' ? 'hàng' : 'cột'));
    // đáp án của từng cột trống, tính theo bước chạm
    const val = k => { if (kep) { const [t, c] = k.split('/'); return p.so[p.chuthich.indexOf(c)][p.nhan.indexOf(t)]; } return p.so[0][p.nhan.indexOf(k)]; };
    p.dap = an.map(val);
    if (L === 'tranh') p.nac = p.k / 2;
    else {
      p.nac = [1, 2, 4, 5, 10].map(d => p.buoc / d).find(s => p.dap.every(v => bdBoi(v - p.tu, s)));
      if (!p.nac) { E('giá trị ' + p.dap.join(', ') + ' không rơi vào vạch chia (buoc=' + p.buoc + '): làm tròn số hoặc đổi buoc='); p.nac = p.buoc; }
      else if ((190 * p.nac) / (p.dinh - p.tu) < 5) E('cột chia quá mịn để chạm (mỗi nấc ' + p.nac + ' trên trục ' + p.tu + '–' + p.dinh + '): làm tròn số, đổi buoc=' + (L === 'doan-thang' ? ' hoặc cho trục bắt đầu từ tu=' : ''));
    }
    p.dapNac = p.dap.map(v => Math.round((v - (p.tu || 0)) / p.nac));
  } else if (f.an !== undefined) E('an= chỉ dùng với thao=ve');
  if (p.thao === 'chon' && (L === 'doan-thang' || L === 'cot' || L === 'tranh' || L === 'quat') && !p.the.length) E('chưa có gì để chạm');
  return p;
}
