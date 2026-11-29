// ============================================================================
// CẤU HÌNH SUPABASE — DÙNG CHUNG HỆ THỐNG TÀI KHOẢN VỚI VSTEP WRITING & SPEAKING
// ============================================================================
// Kết nối cùng dự án Supabase với VSTEP Writing để đồng bộ tài khoản học viên,
// danh sách lớp (ONB204, CB221, CB212, ONB102, ONB104, B210, C1) và tài khoản
// Giáo viên (mtung0208@gmail.com).
// Khóa Publishable (anonKey) là khóa công khai dành cho trình duyệt, an toàn
// khi đưa lên GitHub Pages nhờ Row Level Security (RLS) trong supabase-setup.sql.
// ============================================================================

window.SUPABASE_CONFIG = {
  url: "https://isnwdcqglswkdtgtwiat.supabase.co",
  anonKey: "sb_publishable_dSoyq_B8Nb6UmzReaiFvgQ_bGDkQEbW"
};
