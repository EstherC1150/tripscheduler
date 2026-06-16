-- ==========================================
-- PawTrip 🐾 데이터베이스 스키마
-- Supabase SQL Editor에서 실행하세요
-- ==========================================

-- 확장 활성화
create extension if not exists "uuid-ossp";

-- ── 프로필 테이블 ──────────────────────────
create table if not exists public.profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  username    text unique not null,
  display_name text,
  avatar_url  text,
  bio         text,
  created_at  timestamptz default now(),
  updated_at  timestamptz default now()
);

-- 회원가입 시 프로필 자동 생성 트리거
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, username, display_name, avatar_url)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'username', split_part(new.email, '@', 1)),
    coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)),
    new.raw_user_meta_data->>'avatar_url'
  );
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ── 여행 테이블 ──────────────────────────
create table if not exists public.trips (
  id           uuid primary key default uuid_generate_v4(),
  user_id      uuid not null references public.profiles(id) on delete cascade,
  title        text not null,
  destination  text,
  description  text,
  start_date   date,
  end_date     date,
  cover_emoji  text default '✈️',
  cover_color  text default '#FFB347',
  is_shared    boolean default false,
  created_at   timestamptz default now(),
  updated_at   timestamptz default now()
);

-- ── 여행 일정 테이블 ──────────────────────────
create table if not exists public.trip_schedules (
  id          uuid primary key default uuid_generate_v4(),
  trip_id     uuid not null references public.trips(id) on delete cascade,
  day_number  integer not null default 1,
  time        text,
  title       text not null,
  location    text,
  notes       text,
  order_index integer default 0,
  created_at  timestamptz default now()
);

-- ── 위시리스트 테이블 ──────────────────────────
create table if not exists public.wishlists (
  id        uuid primary key default uuid_generate_v4(),
  user_id   uuid not null references public.profiles(id) on delete cascade,
  title     text not null,
  category  text default 'other' check (category in ('place','food','shopping','activity','other')),
  is_shared boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- ── 위시리스트 아이템 ──────────────────────────
create table if not exists public.wishlist_items (
  id           uuid primary key default uuid_generate_v4(),
  wishlist_id  uuid not null references public.wishlists(id) on delete cascade,
  title        text not null,
  description  text,
  url          text,
  image_url    text,
  is_bookmarked boolean default false,
  is_completed  boolean default false,
  order_index   integer default 0,
  created_at    timestamptz default now()
);

-- ── 체크리스트 테이블 ──────────────────────────
create table if not exists public.checklists (
  id        uuid primary key default uuid_generate_v4(),
  user_id   uuid not null references public.profiles(id) on delete cascade,
  trip_id   uuid references public.trips(id) on delete set null,
  title     text not null,
  is_shared boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- ── 체크리스트 아이템 ──────────────────────────
create table if not exists public.checklist_items (
  id           uuid primary key default uuid_generate_v4(),
  checklist_id uuid not null references public.checklists(id) on delete cascade,
  content      text not null,
  is_checked   boolean default false,
  order_index  integer default 0,
  created_at   timestamptz default now()
);

-- ── 친구 관계 테이블 ──────────────────────────
create table if not exists public.friendships (
  id           uuid primary key default uuid_generate_v4(),
  requester_id uuid not null references public.profiles(id) on delete cascade,
  addressee_id uuid not null references public.profiles(id) on delete cascade,
  status       text default 'pending' check (status in ('pending','accepted','blocked')),
  created_at   timestamptz default now(),
  unique(requester_id, addressee_id)
);

-- ── 공유 테이블 ──────────────────────────
create table if not exists public.shared_items (
  id         uuid primary key default uuid_generate_v4(),
  owner_id   uuid not null references public.profiles(id) on delete cascade,
  friend_id  uuid not null references public.profiles(id) on delete cascade,
  item_type  text not null check (item_type in ('trip','wishlist','checklist')),
  item_id    uuid not null,
  permission text default 'view' check (permission in ('view','edit')),
  created_at timestamptz default now()
);

-- ==========================================
-- RLS (Row Level Security) 정책
-- ==========================================

alter table public.profiles enable row level security;
alter table public.trips enable row level security;
alter table public.trip_schedules enable row level security;
alter table public.wishlists enable row level security;
alter table public.wishlist_items enable row level security;
alter table public.checklists enable row level security;
alter table public.checklist_items enable row level security;
alter table public.friendships enable row level security;
alter table public.shared_items enable row level security;

-- profiles: 누구나 조회, 본인만 수정
create policy "프로필 조회 허용" on public.profiles for select using (true);
create policy "본인 프로필 수정" on public.profiles for update using (auth.uid() = id);

-- trips: 본인 또는 공유된 항목 조회
create policy "내 여행 조회" on public.trips for select
  using (auth.uid() = user_id or is_shared = true);
create policy "내 여행 관리" on public.trips for all
  using (auth.uid() = user_id);

-- wishlists: 본인 또는 공유된 항목 조회
create policy "내 위시리스트 조회" on public.wishlists for select
  using (auth.uid() = user_id or is_shared = true);
create policy "내 위시리스트 관리" on public.wishlists for all
  using (auth.uid() = user_id);

-- wishlist_items
create policy "위시리스트 아이템 조회" on public.wishlist_items for select
  using (exists (
    select 1 from public.wishlists w
    where w.id = wishlist_id and (w.user_id = auth.uid() or w.is_shared = true)
  ));
create policy "위시리스트 아이템 관리" on public.wishlist_items for all
  using (exists (
    select 1 from public.wishlists w
    where w.id = wishlist_id and w.user_id = auth.uid()
  ));

-- checklists
create policy "내 체크리스트 조회" on public.checklists for select
  using (auth.uid() = user_id or is_shared = true);
create policy "내 체크리스트 관리" on public.checklists for all
  using (auth.uid() = user_id);

-- checklist_items
create policy "체크리스트 아이템 조회" on public.checklist_items for select
  using (exists (
    select 1 from public.checklists c
    where c.id = checklist_id and (c.user_id = auth.uid() or c.is_shared = true)
  ));
create policy "체크리스트 아이템 관리" on public.checklist_items for all
  using (exists (
    select 1 from public.checklists c
    where c.id = checklist_id and c.user_id = auth.uid()
  ));

-- friendships
create policy "친구 관계 조회" on public.friendships for select
  using (auth.uid() = requester_id or auth.uid() = addressee_id);
create policy "친구 요청 보내기" on public.friendships for insert
  with check (auth.uid() = requester_id);
create policy "친구 상태 변경" on public.friendships for update
  using (auth.uid() = addressee_id);

-- trip_schedules
create policy "여행 일정 조회" on public.trip_schedules for select
  using (exists (
    select 1 from public.trips t
    where t.id = trip_id and (t.user_id = auth.uid() or t.is_shared = true)
  ));
create policy "여행 일정 관리" on public.trip_schedules for all
  using (exists (
    select 1 from public.trips t
    where t.id = trip_id and t.user_id = auth.uid()
  ));
