import { admin, adminExec } from '@/lib/db/admin';
import { getAccount, json, fail } from '@/lib/session';
import { loadTopics, SPECIAL_TOPIC } from '@/lib/topics';
import { danhSachHs, danhSachGv } from '@/lib/xep-hang';
import { CHAT_SETTING_KEY, chatGrades } from '@/lib/chat-source';
import { touchSeen, seenFor } from '@/lib/online-db';
import { monBai, hocMon } from '@/lib/mon-bai.mjs';

// ?co=dấu1.dấu2…: các bài máy học sinh đã lưu (client/kho-bai.js), máy chủ không gửi lại chữ của các bài đó.
const daCo = s => s ? new Set(s.split('.').filter(x => /^[0-9a-z]{1,8}$/.test(x)).slice(0, 2000)) : null;

export async function GET(request) {
  const a = await getAccount();
  if (!a) return fail('Chưa đăng nhập', 401);
  const T = a.role === 'teacher', db = admin();
  // Khu Chuyên Toán chỉ mở cho tài khoản được đánh dấu môn chuyen-toan (thầy chốt lại 12/12/2026).
  const specialAccess = T || (a.mon || []).includes(SPECIAL_TOPIC);
  const params = new URL(request.url).searchParams;
  // ?players=0: máy đã có danh sách người chơi mới tải gần đây, không gửi lại (giảm lưu lượng máy chủ).
  const withPlayers = params.get('players') !== '0';
  const none = Promise.resolve({ data: null });
  const [catalog, asg, pl, accs, rep, st, seen] = await Promise.all([
    loadTopics(T, params.get('topics'), specialAccess, T ? '' : a.khoi, daCo(params.get('co'))),
    db.from('ltt_assignments').select('id,class,levels,due_at,note,created_at,topic:ltt_topics(slug,phan)'),
    // Người chơi: học sinh nhận top 50, bạn bè (lib/xep-hang.js), không còn cả danh sách; giáo viên nhận thẻ gọn của mọi em
    withPlayers ? (T ? danhSachGv(adminExec()).then(players => ({ players })) : danhSachHs(adminExec(), a)) : none,
    T && withPlayers ? db.from('ltt_accounts').select('id,name,khoi,mon,reset_req,is_default,active').eq('role', 'student') : none,
    T && withPlayers ? db.from('ltt_reports').select('id,account_id,topic_slug,qkey,kind,note,snap,status,created_at,resolved_at') : Promise.resolve({ data: null }),
    db.from('ltt_settings').select('key,value').in('key', ['moc_thi_dau', CHAT_SETTING_KEY]),
    seenFor(db, a),
    // Đồng bộ cũng là một lần báo "còn đây" (lib/online-db.js); máy chỉ đồng bộ khi tab đang hiện.
    touchSeen(db, a)
  ]);
  // Học sinh chỉ nhận bài giao của khối mình và môn mình học (Toán/Anh, lib/bai-giao.js)
  // Bài giao nhóm Chuyên Toán (lớp 'chuyen-toan', 16/12/2026): mọi em được mở khu Chuyên Toán, khối nào cũng nhận; máy em ghi khối của em
  // để các chỗ nhắc bài (hwLeft, Bài thầy giao) tính như bài khối mình.
  const CT = x => String(x.class) === SPECIAL_TOPIC;
  const assignments = (asg.data || []).filter(x => x.topic && (T || (CT(x) ? specialAccess : (!a.khoi || String(x.class) === String(a.khoi)) && hocMon(a, monBai(x.topic.phan))))).map(x => ({ id: x.id, khoi: CT(x) && !T && a.khoi ? a.khoi : x.class, topicId: x.topic.slug, mon: CT(x) ? SPECIAL_TOPIC : monBai(x.topic.phan), levels: x.levels, due: x.due_at, note: x.note || '', created: x.created_at }));
  const players = withPlayers ? pl.players || [] : undefined;
  const tierDem = withPlayers && !T ? pl.tierDem : undefined, khoiTuan = withPlayers && !T ? pl.khoiTuan : undefined;
  const pub = x => ({ id: x.id, name: x.name, khoi: x.khoi, mon: x.mon, reset: x.reset_req, isDefault: x.is_default });
  const accounts = T && withPlayers ? (accs.data || []).filter(x => x.active).map(pub) : undefined;
  const removed = T && withPlayers ? (accs.data || []).filter(x => !x.active).map(pub) : undefined;
  // Báo lỗi câu hỏi (giáo viên): mọi báo lỗi chưa xử lý + 60 báo lỗi đã xử lý gần nhất. Bảng chưa tạo thì bỏ qua.
  let reports;
  if (T && withPlayers) {
    const who = new Map((accs.data || []).map(x => [x.id, x]));
    const all = (rep?.data || []).map(r => ({ id: r.id, tid: r.topic_slug, qkey: r.qkey, kind: r.kind, note: r.note || '', snap: r.snap || {}, done: r.status === 'xong', at: r.created_at, doneAt: r.resolved_at, name: who.get(r.account_id)?.name || '(tài khoản đã xoá)', khoi: who.get(r.account_id)?.khoi || '' }));
    all.sort((a, b) => String(b.at).localeCompare(String(a.at)));
    reports = [...all.filter(r => !r.done), ...all.filter(r => r.done).sort((a, b) => String(b.doneAt).localeCompare(String(a.doneAt))).slice(0, 60)];
  }
  // Mốc Thi đấu theo khối (bảng chưa có thì coi như chưa đặt mốc)
  const moc = (st?.data || []).find(r => r.key === 'moc_thi_dau')?.value || {};
  const chat = chatGrades((st?.data || []).find(r => r.key === CHAT_SETTING_KEY)?.value);
  return json({ ...catalog, specialAccess, assignments, players, tierDem, khoiTuan, accounts, removed, reports, moc, chatGrades: chat, seen });
}
