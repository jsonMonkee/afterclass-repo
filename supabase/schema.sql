-- Afterclass Supabase Schema
-- Run this in: Supabase Dashboard -> SQL Editor -> New query

-- 1. Leader & Dhanda Owner profile submissions
create table if not exists public.profile_submissions (
  id uuid default gen_random_uuid() primary key,
  profile_type text not null check (profile_type in ('club', 'dhanda')),
  name text not null,
  role text not null,
  organization text not null,
  whatsapp text,
  instagram text,
  category text,
  description text,
  passcode_used text,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz default now()
);

-- 2. Events
create table if not exists public.events (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  category text,
  club text,
  date text,
  time text,
  venue text,
  badge text,
  description text,
  image_url text,
  approved boolean default false,
  created_at timestamptz default now()
);

-- 3. Dhanda listings
create table if not exists public.dhanda_listings (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  founder text,
  business_type text,
  category text,
  badge text,
  tagline text,
  price_range text,
  instagram text,
  phone text,
  image_url text,
  logo_url text,
  approved boolean default false,
  created_at timestamptz default now()
);

-- 4. Community Notices / Updates
create table if not exists public.notices (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  content text not null,
  badge text default 'COMMUNITY UPDATE',
  source text default 'Afterclass Team',
  pinned boolean default false,
  created_at timestamptz default now()
);

-- Enable Row Level Security (RLS)
alter table public.profile_submissions enable row level security;
alter table public.events enable row level security;
alter table public.dhanda_listings enable row level security;
alter table public.notices enable row level security;

-- Public submit policy for profile submissions (starts as 'pending')
create policy "Anyone can submit a profile"
  on public.profile_submissions for insert
  with check (status = 'pending');

-- Public read policies for approved content
create policy "Anyone can read approved events"
  on public.events for select
  using (approved = true);

create policy "Anyone can read approved dhanda listings"
  on public.dhanda_listings for select
  using (approved = true);

create policy "Anyone can read notices"
  on public.notices for select
  using (true);
