// Tên file âm của câu nghe Tiếng Anh (\nghe{…}, 14/12/2026): băm câu đọc + bộ giọng; đổi một chữ là ra file mới,
// nên máy học sinh lưu đệm mãi được. client/anh.js có bản sao y hệt (ngheMa), tests/nghe.test.mjs kiểm hai bản khớp nhau.
// Dùng ở scripts/sinh-nghe.mjs (sinh file public/nghe/<mã>.mp3).
export const NGHE_GIONG = 'k1:af_heart,am_michael';
export function ngheMa(s) {
  const str = NGHE_GIONG + '|' + String(s).trim().replace(/\s+/g, ' ');
  let h1 = 0x811c9dc5, h2 = 0x01000193;
  for (let i = 0; i < str.length; i++) { const c = str.charCodeAt(i); h1 = Math.imul(h1 ^ c, 16777619); h2 = Math.imul(h2 ^ c, 2246822519); }
  return (h1 >>> 0).toString(16).padStart(8, '0') + (h2 >>> 0).toString(16).padStart(8, '0');
}
