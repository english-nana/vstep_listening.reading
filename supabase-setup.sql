-- ============================================================================
-- VSTEP READING — SUPABASE DATABASE SETUP
-- ============================================================================
-- An toàn khi chạy trên cùng dự án Supabase với VSTEP Writing & Speaking:
-- - Giữ nguyên toàn bộ bảng teachers, profiles, speaking_attempts,
--   writing_submissions, writing_ai_reviews hiện có
-- - Bổ sung bảng public.reading_submissions để lưu điểm & lịch sử luyện đề
--   VSTEP Reading của học viên và hiển thị trên Trang Giáo viên (teacher.html)
--
-- Cách chạy:
-- 1. Mở Supabase Dashboard -> SQL Editor -> New query
-- 2. Dán toàn bộ file này và bấm nút RUN
-- 3. Vào Authentication -> URL Configuration -> Redirect URLs và thêm URL deploy
--    (VD: https://<username>.github.io/<repo>/** và .../teacher.html)
-- ============================================================================

-- 1. ĐẢM BẢO BẢNG GIÁO VIÊN & HÀM is_teacher() TỒN TẠI
create table if not exists public.teachers (
  email text primary key,
  full_name text default '',
  created_at timestamptz not null default now()
);

create index if not exists idx_teachers_lower_email
  on public.teachers (lower(email));

alter table public.teachers enable row level security;

insert into public.teachers (email, full_name)
values ('mtung0208@gmail.com', 'admin')
on conflict (email) do update set full_name = excluded.full_name;

create or replace function public.is_teacher()
returns boolean
language sql
security definer
stable
set search_path = public
as $$
  select exists (
    select 1
    from public.teachers
    where lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;

drop policy if exists "Teachers can read own record" on public.teachers;
create policy "Teachers can read own record"
  on public.teachers for select
  using (lower(email) = lower(coalesce(auth.jwt() ->> 'email', '')));

-- 2. ĐẢM BẢO BẢNG HỒ SƠ HỌC VIÊN (PROFILES) TỒN TẠI
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  full_name text not null default '',
  avatar_url text not null default '',
  auth_provider text not null default 'email',
  created_at timestamptz not null default now(),
  last_active_at timestamptz not null default now()
);

create index if not exists idx_profiles_last_active
  on public.profiles (last_active_at desc);

alter table public.profiles enable row level security;

drop policy if exists "Profiles: student read own or teacher read all" on public.profiles;
create policy "Profiles: student read own or teacher read all"
  on public.profiles for select
  using (auth.uid() = id or public.is_teacher());

drop policy if exists "Profiles: student insert own" on public.profiles;
create policy "Profiles: student insert own"
  on public.profiles for insert
  with check (auth.uid() = id);

drop policy if exists "Profiles: student update own or teacher update" on public.profiles;
create policy "Profiles: student update own or teacher update"
  on public.profiles for update
  using (auth.uid() = id or public.is_teacher())
  with check (auth.uid() = id or public.is_teacher());

drop policy if exists "Profiles: teacher delete any" on public.profiles;
create policy "Profiles: teacher delete any"
  on public.profiles for delete
  using (public.is_teacher());

create or replace function public.teacher_delete_student(target_user_id uuid)
returns void
language plpgsql
security definer
set search_path = public, auth
as $$
begin
  if not public.is_teacher() then
    raise exception 'Permission denied: only teachers can delete accounts';
  end if;
  if target_user_id is null then
    raise exception 'Missing target_user_id';
  end if;
  if target_user_id = auth.uid() then
    raise exception 'Cannot delete your own active teacher account';
  end if;

  delete from auth.users where id = target_user_id;
end;
$$;

-- 3. BẢNG KẾT QUẢ LUYỆN ĐỀ VSTEP READING
create table if not exists public.reading_submissions (
  id text primary key,
  user_id uuid not null references public.profiles(id) on delete cascade,
  test_id text not null,
  test_title text not null default '',
  part_id text not null default 'full',
  part_title text not null default '',
  score int not null default 0,
  total int not null default 40,
  score_10 numeric(4,1) not null default 0,
  vstep_band text not null default '',
  target_level text not null default 'B1',
  answers_json jsonb not null default '{}'::jsonb,
  part_scores_json jsonb not null default '{}'::jsonb,
  teacher_feedback text not null default '',
  submitted_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, test_id, part_id)
);

create index if not exists idx_reading_submissions_user
  on public.reading_submissions (user_id, test_id);
create index if not exists idx_reading_submissions_submitted
  on public.reading_submissions (submitted_at desc);

alter table public.reading_submissions enable row level security;

drop policy if exists "Reading: student read own or teacher read all" on public.reading_submissions;
create policy "Reading: student read own or teacher read all"
  on public.reading_submissions for select
  using (auth.uid() = user_id or public.is_teacher());

drop policy if exists "Reading: student insert own" on public.reading_submissions;
create policy "Reading: student insert own"
  on public.reading_submissions for insert
  with check (auth.uid() = user_id);

drop policy if exists "Reading: student update own or teacher update" on public.reading_submissions;
create policy "Reading: student update own or teacher update"
  on public.reading_submissions for update
  using (auth.uid() = user_id or public.is_teacher())
  with check (auth.uid() = user_id or public.is_teacher());

drop policy if exists "Reading: student delete own or teacher delete" on public.reading_submissions;
create policy "Reading: student delete own or teacher delete"
  on public.reading_submissions for delete
  using (auth.uid() = user_id or public.is_teacher());

-- Bảo vệ cột teacher_feedback để học viên không tự sửa nhận xét giáo viên
create or replace function public.protect_reading_teacher_fields()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.is_teacher() and coalesce(auth.role(), '') <> 'service_role' then
    if tg_op = 'INSERT' then
      new.teacher_feedback := '';
    else
      new.teacher_feedback := old.teacher_feedback;
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists trg_protect_reading_teacher_fields on public.reading_submissions;
create trigger trg_protect_reading_teacher_fields
  before insert or update on public.reading_submissions
  for each row execute procedure public.protect_reading_teacher_fields();

-- 4. CẤP QUYỀN TRUY CẬP
grant usage on schema public to anon, authenticated, service_role;
grant select on table public.teachers to authenticated, service_role;
grant select, insert, update, delete on table public.profiles to authenticated, service_role;
grant select, insert, update, delete on table public.reading_submissions to authenticated, service_role;
grant execute on function public.is_teacher() to anon, authenticated, service_role;
grant execute on function public.teacher_delete_student(uuid) to authenticated, service_role;
