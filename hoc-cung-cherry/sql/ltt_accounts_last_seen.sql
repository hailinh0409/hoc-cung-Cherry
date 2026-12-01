-- Ai đang online trong danh sách bạn bè (thầy dặn 01/12/2026): lần cuối hoạt động của mỗi tài khoản.
-- Máy học sinh đang mở app (tab đang hiện) báo "còn đây" khoảng 2 phút một lần qua /api/sync và /api/me/seen
-- (lib/online-db.js touchSeen); hoạt động trong 5 phút gần nhất = Đang online (lib/online.js).
-- Riêng tư: cột này chỉ máy chủ đọc (bảng bật RLS, không có policy); /api/sync, /api/me/seen chỉ trả giờ
-- hoạt động của bạn bè hai chiều (em theo dõi bạn và bạn theo dõi em), giáo viên xem được mọi học sinh.
-- Chưa chạy file này thì app vẫn chạy như cũ (không ai hiện online).
-- CHƯA CHẠY trên Supabase: thầy duyệt rồi chạy trong SQL Editor (hoặc nhờ Claude chạy).

alter table public.ltt_accounts add column if not exists last_seen timestamptz;
