// Cơ sở dữ liệu Cloudflare D1 (SQLite) với cách gọi giống phần supabase-js mà app dùng (03/12/2026, chuyển khỏi Supabase).
// Các file app/api, lib/* vẫn viết db.from('ltt_…').select(…).eq(…)… như trước; lớp này dịch sang câu SQL.
// Hỗ trợ đúng những gì app dùng:
//   select('a,b') · select('x:data->khoa') (đọc một khoá trong cột JSON) · select('topic:ltt_topics(slug,title)') (bảng liên kết)
//   select(cols, { count: 'exact', head: true }) · eq (null = IS NULL) · in · like · order (nhiều lần) · limit · maybeSingle
//   insert · update(…).select(cols) (trả dòng đã sửa) · upsert(…, { onConflict }) · delete
// Kết quả như supabase-js: { data, error, count }; không ném lỗi. Trùng khoá → error.code '23505' (như Postgres).
// exec(sql, params) → Promise<dòng[]>: D1 trên Cloudflare (d1Exec), node:sqlite khi kiểm thử/chạy script trên máy (lib/db/may.mjs),
// hay API HTTP của Cloudflare khi script chạy từ xa.

// Bảng: khoá chính, cột JSON (lưu chữ, đọc ra đối tượng), cột đúng/sai (lưu 0/1), giá trị tự sinh khi thêm dòng
import { createHash } from 'node:crypto';
const uuid = () => crypto.randomUUID();
const sha1 = s => createHash('sha1').update(String(s)).digest('hex');
export const BANG = {
  ltt_accounts: { pk: 'id', json: ['mon'], bool: ['is_default', 'reset_req', 'active'], sinh: { id: uuid } },
  ltt_players: { pk: 'account_id', json: ['data', 'the'], bool: ['mau'] },
  ltt_topics: { pk: 'id', json: [], bool: [], sinh: { id: uuid } },
  ltt_assignments: { pk: 'id', json: [], bool: [], sinh: { id: uuid } },
  ltt_figures: { pk: 'hash', json: [], bool: [], sinh: { hash: d => sha1(d.tikz) } }, // như cột sinh tự động trên Supabase
  ltt_reports: { pk: 'id', json: ['snap'], bool: [], sinh: { id: uuid } },
  ltt_settings: { pk: 'key', json: ['value'], bool: [] },
  ltt_push_subs: { pk: 'endpoint', json: ['sub'], bool: [] },
  ltt_tran: { pk: 'id', json: ['qs', 'result'], bool: [], sinh: { id: uuid } },
  ltt_hs_elo: { pk: 'account_id', json: [], bool: [] },
  ltt_kho: { pk: 'slug', json: ['cau'], bool: [] },
  ltt_phong: { pk: 'id', json: ['chu_the', 'khach_the', 'mix', 'qs', 'kq_chu', 'kq_khach', 'moi', 'ghi'], bool: [] },
  ltt_co_vua: { pk: 'id', json: ['chu_the', 'khach_the', 'moi'], bool: [] },
  ltt_phong_lop: { pk: 'id', json: ['mix', 'qs'], bool: [] },
  ltt_phong_lop_hs: { pk: 'phong', json: ['the', 'kq'], bool: [] }, // khoá chính (phong, account_id): chỉ insert/update, không upsert
};
// Bảng liên kết dùng trong select('ten:bang(cot,…)'): bảng chính → bảng liên kết → cột khoá ngoại
const LIEN_KET = { ltt_assignments: { ltt_topics: 'topic_id' } };

const TEN = /^[a-z_][a-z0-9_]*$/;
const ten = s => { if (!TEN.test(s)) throw new Error('Tên cột không hợp lệ: ' + s); return '"' + s + '"'; };
const viet = (bang, cot, v) => {
  if (v === undefined) return null;
  const b = BANG[bang] || {};
  if ((b.json || []).includes(cot)) return v === null ? null : JSON.stringify(v);
  if (typeof v === 'boolean') return v ? 1 : 0;
  if (v !== null && typeof v === 'object') return JSON.stringify(v);
  return v;
};
const loi = e => {
  const m = String(e?.message || e);
  return { message: m, code: /UNIQUE constraint|PRIMARY KEY/i.test(m) ? '23505' : 'D1' };
};

// Tách danh sách cột của select: dấu phẩy trong ngoặc (bảng liên kết) không tách
function tachCot(s) {
  const out = []; let cur = '', sau = 0;
  for (const c of String(s || '*')) {
    if (c === '(') sau++; else if (c === ')') sau--;
    if (c === ',' && !sau) { out.push(cur.trim()); cur = ''; } else cur += c;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}

class Hoi {
  constructor(exec, bang) {
    if (!BANG[bang]) throw new Error('Bảng chưa khai báo: ' + bang);
    this.exec = exec; this.bang = bang; this.op = 'select'; this.loc = []; this.thamLoc = []; this.thuTu = [];
  }
  // ---- chọn cột / lọc ----
  select(cols = '*', opt = {}) {
    if (this.op === 'select') { this.cols = cols; this.dem = opt.count; this.chiDem = opt.head; }
    else this.traVe = cols || '*'; // update/insert …select(): trả dòng
    return this;
  }
  eq(c, v) { if (v === null) this.loc.push(ten(c) + ' IS NULL'); else { this.loc.push(ten(c) + ' = ?'); this.thamLoc.push(viet(this.bang, c, v)); } return this; }
  in(c, a) {
    const ds = [...(a || [])];
    if (!ds.length) { this.loc.push('0'); return this; }
    // D1 cho tối đa 100 tham số một câu: danh sách dài gửi thành một mảng JSON
    if (ds.length > 20) { this.loc.push(ten(c) + ' IN (SELECT value FROM json_each(?))'); this.thamLoc.push(JSON.stringify(ds.map(v => viet(this.bang, c, v)))); return this; }
    this.loc.push(ten(c) + ' IN (' + ds.map(() => '?').join(',') + ')'); ds.forEach(v => this.thamLoc.push(viet(this.bang, c, v)));
    return this;
  }
  like(c, p) { this.loc.push(ten(c) + " LIKE ? ESCAPE '\\'"); this.thamLoc.push(String(p).replace(/[\\_]/g, m => '\\' + m)); return this; }
  order(c, o = {}) { const tang = o.ascending !== false; this.thuTu.push(ten(c) + (tang ? ' ASC' : ' DESC') + ((o.nullsFirst ?? !tang) ? ' NULLS FIRST' : ' NULLS LAST')); return this; }
  limit(n) { this.gioiHan = Math.max(0, Math.floor(Number(n) || 0)); return this; }
  maybeSingle() { this.mot = true; return this; }
  single() { this.mot = true; return this; }
  // ---- ghi ----
  insert(x) { this.op = 'insert'; this.dong = [].concat(x); return this; }
  upsert(x, opt = {}) { this.op = 'upsert'; this.dong = [].concat(x); this.trung = opt.onConflict || BANG[this.bang].pk; return this; }
  update(x) { this.op = 'update'; this.sua = x || {}; return this; }
  delete() { this.op = 'delete'; return this; }

  where() { return this.loc.length ? ' WHERE ' + this.loc.join(' AND ') : ''; }
  // Biểu thức SELECT cho từng cột + cách đọc lại
  cotChon(spec) {
    const ra = [];
    for (const c of tachCot(spec)) {
      if (c === '*') { ra.push({ sql: '*', tat: true }); continue; }
      let m = c.match(/^([a-z_][a-z0-9_]*):([a-z_][a-z0-9_]*)\(([^)]*)\)$/);
      if (m) {
        const [, bi, bang2, cs] = m, fk = LIEN_KET[this.bang]?.[bang2];
        if (!fk) throw new Error('Chưa khai báo liên kết ' + this.bang + ' → ' + bang2);
        const cot2 = cs.split(',').map(s => s.trim()).filter(Boolean);
        ra.push({ sql: `(SELECT json_object(${cot2.map(k => `'${k}', l.${ten(k)}`).join(', ')}) FROM ${ten(bang2)} l WHERE l."id" = ${ten(this.bang)}.${ten(fk)}) AS ${ten(bi)}`, ten: bi, kieu: 'json' });
        continue;
      }
      m = c.match(/^([a-z_][a-z0-9_]*):([a-z_][a-z0-9_]*)->([a-z_][a-z0-9_]*)$/);
      if (m) { ra.push({ sql: `${ten(m[2])} -> '$.${m[3]}' AS ${ten(m[1])}`, ten: m[1], kieu: 'json' }); continue; }
      ra.push({ sql: ten(c), ten: c });
    }
    return ra;
  }
  doc(rows, cot) {
    const b = BANG[this.bang], tat = !cot || cot.some(x => x.tat);
    return rows.map(r => {
      const o = {};
      for (const k in r) {
        let v = r[k];
        const c = cot && cot.find(x => x.ten === k);
        if ((c && c.kieu === 'json') || (tat || c) && b.json.includes(k)) { v = v == null ? null : JSON.parse(v); }
        else if (b.bool.includes(k) && v != null) v = !!v;
        o[k] = v;
      }
      return o;
    });
  }
  async chay() {
    const B = this.bang, b = BANG[B], T = ten(B);
    if (this.op === 'select') {
      if (this.chiDem || this.dem) {
        const [d] = await this.exec(`SELECT count(*) AS n FROM ${T}${this.where()}`, this.thamLoc);
        if (this.chiDem) return { data: null, count: Number(d?.n || 0), error: null };
        this.soDem = Number(d?.n || 0);
      }
      const cot = this.cotChon(this.cols);
      let sql = `SELECT ${cot.map(x => x.sql).join(', ')} FROM ${T}${this.where()}`;
      if (this.thuTu.length) sql += ' ORDER BY ' + this.thuTu.join(', ');
      if (this.gioiHan != null) sql += ' LIMIT ' + this.gioiHan;
      else if (this.mot) sql += ' LIMIT 2';
      const rows = this.doc(await this.exec(sql, this.thamLoc), cot);
      if (this.mot && rows.length > 1) return { data: null, error: { message: 'Nhiều hơn một dòng', code: 'PGRST116' } };
      return { data: this.mot ? rows[0] || null : rows, count: this.soDem ?? null, error: null };
    }
    const traVe = this.traVe ? this.cotChon(this.traVe) : null, ret = traVe ? ' RETURNING ' + traVe.map(x => x.sql).join(', ') : '';
    if (this.op === 'insert' || this.op === 'upsert') {
      if (!this.dong.length) return { data: [], error: null };
      const out = [];
      for (const d0 of this.dong) { // từng dòng: mỗi dòng có thể có các cột khác nhau
        const d = { ...d0 };
        for (const [k, f] of Object.entries(b.sinh || {})) if (d[k] == null && this.op === 'insert') d[k] = f(d);
        const ks = Object.keys(d).filter(k => d[k] !== undefined);
        let sql = `INSERT INTO ${T} (${ks.map(ten).join(', ')}) VALUES (${ks.map(() => '?').join(', ')})`;
        if (this.op === 'upsert') {
          const set = ks.filter(k => k !== this.trung);
          sql += ` ON CONFLICT(${ten(this.trung)}) DO ` + (set.length ? 'UPDATE SET ' + set.map(k => `${ten(k)} = excluded.${ten(k)}`).join(', ') : 'NOTHING');
        }
        out.push(...await this.exec(sql + ret, ks.map(k => viet(B, k, d[k]))));
      }
      return { data: traVe ? this.doc(out, traVe) : null, error: null };
    }
    if (this.op === 'update') {
      const ks = Object.keys(this.sua).filter(k => this.sua[k] !== undefined);
      if (!ks.length) return { data: traVe ? [] : null, error: null };
      const rows = await this.exec(`UPDATE ${T} SET ${ks.map(k => ten(k) + ' = ?').join(', ')}${this.where()}${ret}`, [...ks.map(k => viet(B, k, this.sua[k])), ...this.thamLoc]);
      return { data: traVe ? this.doc(rows, traVe) : null, error: null };
    }
    if (this.op === 'delete') {
      const rows = await this.exec(`DELETE FROM ${T}${this.where()}${ret}`, this.thamLoc);
      return { data: traVe ? this.doc(rows, traVe) : null, error: null };
    }
    throw new Error('Thao tác lạ: ' + this.op);
  }
  then(ok, no) { return this.chay().catch(e => ({ data: null, count: null, error: loi(e) })).then(ok, no); }
}

// Tạo "client" giống supabase-js: db.from('bang')
export function taoDb(exec) { return { from: bang => new Hoi(exec, bang) }; }

// Bộ chạy cho D1 (binding Cloudflare): undefined → null; câu có RETURNING / SELECT lấy dòng
export const d1Exec = d1 => async (sql, params = []) => {
  const r = await d1.prepare(sql).bind(...params.map(v => (v === undefined ? null : v))).all();
  return r.results || [];
};
