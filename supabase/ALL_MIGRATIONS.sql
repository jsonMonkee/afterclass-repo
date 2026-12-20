-- === 202611140001_initial_afterclass.sql ===
-- Afterclass production persistence. Run this in the Supabase SQL Editor before
-- enabling the server-side database routes.
create extension if not exists pgcrypto;

create table if not exists public.campuses (
  id text primary key,
  name text not null,
  subdomain text unique not null,
  location text,
  primary_color text not null default '#E11D48',
  created_at timestamptz not null default now()
);

create table if not exists public.clubs (
  id text primary key,
  campus_id text not null references public.campuses(id),
  name text not null,
  tagline text,
  category text not null,
  members_count integer not null default 0,
  lead text,
  verified boolean not null default false,
  avatar text,
  active_events integer not null default 0,
  color text,
  open_roles text,
  tags text[] not null default '{}',
  image text,
  instagram text,
  description text,
  recruitment_status text,
  last_updated timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.dhanda_campaigns (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  campus_id text not null references public.campuses(id),
  registration_starts_at timestamptz not null,
  registration_ends_at timestamptz not null,
  reward_starts_at timestamptz not null,
  reward_ends_at timestamptz not null,
  enabled boolean not null default true,
  created_at timestamptz not null default now(),
  constraint dhanda_campaign_dates_valid check (
    registration_starts_at < registration_ends_at and reward_starts_at < reward_ends_at
  )
);

create table if not exists public.dhanda_businesses (
  id uuid primary key default gen_random_uuid(),
  campus_id text not null references public.campuses(id),
  auth_user_id uuid unique,
  business_name text not null,
  owner_name text not null,
  owner_email text not null unique check (owner_email = lower(owner_email)),
  whatsapp text not null,
  tagline text,
  image_url text,
  email_verified_at timestamptz,
  registered_at timestamptz,
  launch_campaign_id uuid references public.dhanda_campaigns(id),
  launch_free_claimed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table if not exists public.dhanda_business_registrations (
  id uuid primary key default gen_random_uuid(),
  campus_id text not null references public.campuses(id),
  business_name text not null,
  owner_name text not null,
  owner_email text not null unique check (owner_email = lower(owner_email)),
  whatsapp text not null,
  tagline text,
  image_url text,
  promotion_tier text not null default 'Homepage Main Banner'
    check (promotion_tier in ('Homepage Main Banner','Category Spotlight')),
  promotion_category text,
  requested_at timestamptz not null default now(),
  expires_at timestamptz not null default (now() + interval '30 minutes')
);
create unique index if not exists dhanda_registrations_expiry_idx
  on public.dhanda_business_registrations (expires_at);

create table if not exists public.dhanda_listings (
  id text primary key,
  campus_id text not null references public.campuses(id),
  business_id uuid references public.dhanda_businesses(id),
  title text not null,
  seller_name text not null,
  seller_email text,
  semester text,
  category text not null,
  price numeric(10,2) not null check (price >= 0),
  price_unit text,
  turnaround text,
  rating numeric(3,2) not null default 5,
  reviews_count integer not null default 0,
  badge text,
  description text,
  tags text[] not null default '{}',
  image_url text,
  verified_student boolean not null default false,
  escrow_shield boolean not null default true,
  instant_digital_download boolean not null default false,
  contact_number text,
  completed_orders integer not null default 0,
  status text not null default 'active' check (status in ('active','paused','removed')),
  created_at timestamptz not null default now()
);
create index if not exists dhanda_listings_campus_status_idx
  on public.dhanda_listings (campus_id, status, created_at desc);

create table if not exists public.dhanda_promotions (
  id uuid primary key default gen_random_uuid(),
  campus_id text not null references public.campuses(id),
  business_id uuid not null references public.dhanda_businesses(id),
  campaign_id uuid references public.dhanda_campaigns(id),
  tier text not null check (tier in ('Homepage Main Banner','Category Spotlight')),
  category text,
  status text not null check (status in ('pending_payment','scheduled','active','expired','cancelled','failed')),
  amount_paise integer not null default 0 check (amount_paise >= 0),
  business_name text not null,
  owner_name text not null,
  whatsapp text not null,
  tagline text,
  image_url text,
  discount_code text,
  is_launch_bonus boolean not null default false,
  razorpay_order_id text unique,
  razorpay_payment_id text unique,
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint dhanda_promotion_dates_valid check (starts_at < ends_at)
);
create index if not exists dhanda_promotions_live_idx
  on public.dhanda_promotions (campus_id, status, starts_at, ends_at);
create unique index if not exists dhanda_promotions_launch_bonus_once
  on public.dhanda_promotions (business_id, campaign_id)
  where is_launch_bonus = true;

create table if not exists public.dhanda_payment_events (
  event_id text primary key,
  event_type text not null,
  razorpay_order_id text,
  razorpay_payment_id text,
  payload jsonb not null,
  received_at timestamptz not null default now()
);

-- Environment-gated API persistence check. Keep RLS enabled and expose no
-- browser policies; only the server-side FastAPI secret key can access it.
create table if not exists public.api_smoke_test_records (
  id uuid primary key default gen_random_uuid(),
  message text not null check (char_length(message) between 1 and 500),
  created_at timestamptz not null default now()
);
create index if not exists api_smoke_test_records_created_at_idx
  on public.api_smoke_test_records (created_at desc);

-- Complete registration and grant the launch offer in one database transaction.
create or replace function public.complete_dhanda_business_registration(
  p_owner_email text,
  p_auth_user_id uuid
) returns table (
  business_id uuid,
  registered_at timestamptz,
  launch_bonus_id uuid,
  reward_starts_at timestamptz,
  reward_ends_at timestamptz
)
language plpgsql
security definer
set search_path = public
as $$
declare
  v_registration public.dhanda_business_registrations;
  v_business public.dhanda_businesses;
  v_campaign public.dhanda_campaigns;
  v_promotion public.dhanda_promotions;
  v_campaign_id uuid;
begin
  select * into v_registration
  from public.dhanda_business_registrations
  where lower(owner_email) = lower(p_owner_email)
    and expires_at > now()
  for update;
  if not found then
    raise exception 'Registration details expired. Please register again.';
  end if;

  select * into v_campaign
  from public.dhanda_campaigns
  where enabled = true
    and now() >= registration_starts_at
    and now() < registration_ends_at
    and campus_id = v_registration.campus_id
  order by registration_starts_at desc
  limit 1;
  if found then
    v_campaign_id := v_campaign.id;
  end if;

  insert into public.dhanda_businesses (
    campus_id, auth_user_id, business_name, owner_name, owner_email, whatsapp,
    tagline, image_url, email_verified_at, registered_at, launch_campaign_id
  ) values (
    v_registration.campus_id, p_auth_user_id, v_registration.business_name,
    v_registration.owner_name, lower(v_registration.owner_email), v_registration.whatsapp,
    v_registration.tagline, v_registration.image_url, now(), now(),
    v_campaign_id
  ) on conflict do nothing;

  select * into v_business
  from public.dhanda_businesses
  where lower(owner_email) = lower(p_owner_email)
  for update;
  if v_business.auth_user_id is distinct from p_auth_user_id then
    raise exception 'This email is already linked to another account.';
  end if;

  if v_business.launch_campaign_id is not null then
    insert into public.dhanda_promotions (
      campus_id, business_id, campaign_id, tier, category, status, amount_paise,
      business_name, owner_name, whatsapp, tagline, image_url, is_launch_bonus,
      starts_at, ends_at
    ) values (
      v_business.campus_id, v_business.id, v_business.launch_campaign_id,
      v_registration.promotion_tier, v_registration.promotion_category,
      'scheduled', 0, v_business.business_name, v_business.owner_name,
      v_business.whatsapp, v_business.tagline, v_business.image_url, true,
      (select reward_starts_at from public.dhanda_campaigns where id = v_business.launch_campaign_id),
      (select reward_ends_at from public.dhanda_campaigns where id = v_business.launch_campaign_id)
    ) on conflict do nothing returning * into v_promotion;

    if v_promotion.id is null then
      select * into v_promotion
      from public.dhanda_promotions
      where business_id = v_business.id
        and campaign_id = v_business.launch_campaign_id
        and is_launch_bonus = true;
    end if;
  end if;

  delete from public.dhanda_business_registrations where id = v_registration.id;

  return query select
    v_business.id,
    v_business.registered_at,
    v_promotion.id,
    (select c.reward_starts_at from public.dhanda_campaigns c where c.id = v_business.launch_campaign_id),
    (select c.reward_ends_at from public.dhanda_campaigns c where c.id = v_business.launch_campaign_id);
end;
$$;

revoke all on function public.complete_dhanda_business_registration(text,uuid) from public, anon, authenticated;
grant execute on function public.complete_dhanda_business_registration(text,uuid) to service_role;

-- RLS is enabled with no public policies. All reads/writes go through server
-- routes that perform authorization before using the server-only secret key.
alter table public.campuses enable row level security;
alter table public.clubs enable row level security;
alter table public.dhanda_campaigns enable row level security;
alter table public.dhanda_businesses enable row level security;
alter table public.dhanda_business_registrations enable row level security;
alter table public.dhanda_listings enable row level security;
alter table public.dhanda_promotions enable row level security;
alter table public.dhanda_payment_events enable row level security;
alter table public.api_smoke_test_records enable row level security;

insert into public.campuses (id, name, subdomain, location, primary_color)
values ('auk','Amity University Kolkata','auk','Newtown, Kolkata, West Bengal','#E11D48')
on conflict (id) do nothing;

-- Launch month and reward month are calendar months. If this migration is run
-- in November, November registrations receive one selected promotion tier in
-- December. Adjust before opening registrations if the launch date changes.
insert into public.dhanda_campaigns (
  slug, campus_id, registration_starts_at, registration_ends_at,
  reward_starts_at, reward_ends_at
)
values (
  'launch-month-free-promotion','auk',
  date_trunc('month', now()), date_trunc('month', now()) + interval '1 month',
  date_trunc('month', now()) + interval '1 month', date_trunc('month', now()) + interval '2 months'
)
on conflict (slug) do nothing;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'afterclass-images', 'afterclass-images', true, 10485760,
  array['image/jpeg','image/png','image/webp']::text[]
)
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;


-- === 202611160001_add_is_authenticated_to_registrations.sql ===
-- Migration: Add is_authenticated and authenticated_at to dhanda_business_registrations
-- Run this in the Supabase SQL Editor

ALTER TABLE public.dhanda_business_registrations 
ADD COLUMN IF NOT EXISTS is_authenticated boolean NOT NULL DEFAULT false;

ALTER TABLE public.dhanda_business_registrations 
ADD COLUMN IF NOT EXISTS authenticated_at timestamptz;

-- Update the complete_dhanda_business_registration function so it marks the row as authenticated
-- instead of deleting it, keeping an audit trail of authenticated vs unauthenticated registrations.
CREATE OR REPLACE FUNCTION public.complete_dhanda_business_registration(
  p_owner_email text,
  p_auth_user_id uuid
)
RETURNS TABLE (
  business_id uuid,
  registered_at timestamptz,
  launch_bonus_id uuid,
  reward_starts_at timestamptz,
  reward_ends_at timestamptz
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_registration public.dhanda_business_registrations;
  v_business public.dhanda_businesses;
  v_campaign public.dhanda_campaigns;
  v_promotion public.dhanda_promotions;
  v_campaign_id uuid;
BEGIN
  SELECT * INTO v_registration
  FROM public.dhanda_business_registrations
  WHERE lower(owner_email) = lower(p_owner_email)
    AND expires_at > now()
  FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Registration details expired. Please register again.';
  END IF;

  SELECT * INTO v_campaign
  FROM public.dhanda_campaigns
  WHERE enabled = true
    AND now() >= registration_starts_at
    AND now() < registration_ends_at
    AND campus_id = v_registration.campus_id
  ORDER BY registration_starts_at DESC
  LIMIT 1;
  IF FOUND THEN
    v_campaign_id := v_campaign.id;
  END IF;

  INSERT INTO public.dhanda_businesses (
    campus_id, auth_user_id, business_name, owner_name, owner_email, whatsapp,
    tagline, image_url, email_verified_at, registered_at, launch_campaign_id
  ) VALUES (
    v_registration.campus_id, p_auth_user_id, v_registration.business_name,
    v_registration.owner_name, lower(v_registration.owner_email), v_registration.whatsapp,
    v_registration.tagline, v_registration.image_url, now(), now(),
    v_campaign_id
  ) ON CONFLICT DO NOTHING;

  SELECT * INTO v_business
  FROM public.dhanda_businesses
  WHERE lower(owner_email) = lower(p_owner_email)
  FOR UPDATE;
  IF v_business.auth_user_id IS DISTINCT FROM p_auth_user_id THEN
    RAISE EXCEPTION 'This email is already linked to another account.';
  END IF;

  IF v_business.launch_campaign_id IS NOT NULL THEN
    INSERT INTO public.dhanda_promotions (
      campus_id, business_id, campaign_id, tier, category, status, amount_paise,
      business_name, owner_name, whatsapp, tagline, image_url, is_launch_bonus,
      starts_at, ends_at
    ) VALUES (
      v_business.campus_id, v_business.id, v_business.launch_campaign_id,
      v_registration.promotion_tier, v_registration.promotion_category,
      'scheduled', 0, v_business.business_name, v_business.owner_name,
      v_business.whatsapp, v_business.tagline, v_business.image_url, true,
      (SELECT c.reward_starts_at FROM public.dhanda_campaigns c WHERE c.id = v_business.launch_campaign_id),
      (SELECT c.reward_ends_at FROM public.dhanda_campaigns c WHERE c.id = v_business.launch_campaign_id)
    ) ON CONFLICT DO NOTHING RETURNING * INTO v_promotion;

    IF v_promotion.id IS NULL THEN
      SELECT * INTO v_promotion
      FROM public.dhanda_promotions
      WHERE business_id = v_business.id
        AND campaign_id = v_business.launch_campaign_id
        AND is_launch_bonus = true;
    END IF;
  END IF;

  -- Mark the registration as authenticated with timestamp instead of deleting
  UPDATE public.dhanda_business_registrations
  SET is_authenticated = true, authenticated_at = now()
  WHERE id = v_registration.id;

  RETURN QUERY SELECT
    v_business.id,
    v_business.registered_at,
    v_promotion.id,
    (SELECT c.reward_starts_at FROM public.dhanda_campaigns c WHERE c.id = v_business.launch_campaign_id),
    (SELECT c.reward_ends_at FROM public.dhanda_campaigns c WHERE c.id = v_business.launch_campaign_id);
END;
$$;


-- === 202611250001_add_club_lead_email.sql ===
alter table public.clubs
  add column if not exists lead_email text;

create index if not exists clubs_lead_email_idx on public.clubs(lower(lead_email));


-- === 202612030001_unified_portal_sync.sql ===
-- Phase 1 Unified Portal Sync Migration
-- Consolidates events, notices, forms, audit logs, admin-provisioned accounts,
-- Google Form onboarding applications, and extended club/Dhanda fields in Supabase Postgres.

create table if not exists public.events (
  id text primary key,
  campus_id text not null default 'auk' references public.campuses(id),
  club_id text,
  title text not null,
  description text not null default '',
  organizer text not null,
  date text not null,
  time text not null,
  location text not null,
  redirect_url text default '',
  image text default '',
  image_aspect text not null default '16:9',
  accent_color text not null default '#E11D48',
  badge text not null default 'CAMPUS EVENT',
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  rejection_reason text,
  featured boolean not null default false,
  created_by text default '',
  reviewed_by text,
  reviewed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists events_campus_status_idx
  on public.events (campus_id, status, created_at desc);

create table if not exists public.notices (
  id text primary key,
  campus_id text not null default 'auk' references public.campuses(id),
  title text not null,
  category text not null,
  badge text not null,
  date text not null,
  time text not null,
  excerpt text not null,
  pinned boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists notices_campus_created_idx
  on public.notices (campus_id, created_at desc);

create table if not exists public.forms (
  id text primary key,
  campus_id text not null default 'auk' references public.campuses(id),
  title text not null,
  category text not null,
  google_form_url text not null,
  responses_count integer not null default 0,
  status text not null default 'Active',
  created_at timestamptz not null default now()
);

create table if not exists public.admin_audit_logs (
  id text primary key,
  campus_id text not null default 'auk',
  actor text not null,
  action text not null,
  category text not null,
  resource_id text,
  created_at timestamptz not null default now()
);
create index if not exists admin_audit_logs_created_idx
  on public.admin_audit_logs (created_at desc);

create table if not exists public.portal_accounts (
  id text primary key,
  campus_id text not null default 'auk' references public.campuses(id),
  username text not null unique check (username = lower(username)),
  email text not null unique check (email = lower(email)),
  password_hash text not null,
  role text not null check (role in ('superadmin', 'club_lead', 'dhanda_vendor')),
  full_name text not null,
  phone text,
  instagram text,
  department text,
  batch text,
  club_id text,
  business_id uuid,
  status text not null default 'active' check (status in ('active', 'paused')),
  clerk_user_id text unique,
  last_login_at timestamptz,
  created_by text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists portal_accounts_role_status_idx
  on public.portal_accounts (campus_id, role, status);

create table if not exists public.onboarding_applications (
  id text primary key,
  campus_id text not null default 'auk' references public.campuses(id),
  applicant_type text not null check (applicant_type in ('club', 'dhanda')),
  name text not null,
  email text not null check (email = lower(email)),
  phone text,
  instagram text,
  department text,
  batch text,
  club_or_business_name text not null,
  category text,
  website text,
  promotion_interest text,
  notes text,
  raw_payload jsonb not null default '{}'::jsonb,
  status text not null default 'pending' check (status in ('pending', 'provisioned', 'rejected')),
  reviewed_by text,
  reviewed_at timestamptz,
  created_at timestamptz not null default now()
);
create index if not exists onboarding_applications_status_idx
  on public.onboarding_applications (campus_id, status, created_at desc);

alter table public.clubs
  add column if not exists accent_color text default '#E11D48',
  add column if not exists avatar text default '⚡';

alter table public.dhanda_businesses
  add column if not exists logo_url text,
  add column if not exists category text default 'Student Venture',
  add column if not exists description text,
  add column if not exists instagram text,
  add column if not exists website text,
  add column if not exists phone text,
  add column if not exists price_range text,
  add column if not exists status text not null default 'active' check (status in ('active', 'paused'));

create table if not exists public.socials (
  platform text primary key,
  handle text not null,
  followers text not null,
  engagement text,
  status text not null,
  updated_at timestamptz not null default now()
);

create table if not exists public.social_publications (
  id text primary key,
  client_request_id text not null unique,
  platform text not null,
  content text not null,
  media_url text,
  subreddit text,
  title text,
  mode text not null,
  status text not null,
  remote_id text,
  permalink text,
  error text,
  created_at timestamptz not null default now()
);
create index if not exists social_publications_created_idx
  on public.social_publications (created_at desc);

alter table public.events enable row level security;
alter table public.notices enable row level security;
alter table public.forms enable row level security;
alter table public.admin_audit_logs enable row level security;
alter table public.portal_accounts enable row level security;
alter table public.onboarding_applications enable row level security;
alter table public.socials enable row level security;
alter table public.social_publications enable row level security;


-- === 202612150001_monitoring_telemetry.sql ===
-- Phase 2 Pilot Monitoring & Telemetry Migration
-- Stores structured portal usage logs, API/upload error telemetry, and pilot feedback.

create table if not exists public.portal_activity_logs (
  id text primary key,
  campus_id text not null default 'auk' references public.campuses(id),
  user_id text,
  username text,
  role text,
  club_id text,
  business_id text,
  method text not null,
  path text not null,
  action text not null,
  status_code integer not null,
  duration_ms integer not null default 0,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
create index if not exists portal_activity_logs_created_idx
  on public.portal_activity_logs (created_at desc);
create index if not exists portal_activity_logs_club_idx
  on public.portal_activity_logs (club_id, created_at desc);

create table if not exists public.portal_error_logs (
  id text primary key,
  campus_id text not null default 'auk' references public.campuses(id),
  user_id text,
  username text,
  role text,
  method text not null,
  path text not null,
  status_code integer not null,
  error_type text not null,
  message text not null,
  created_at timestamptz not null default now()
);
create index if not exists portal_error_logs_created_idx
  on public.portal_error_logs (created_at desc);

create table if not exists public.pilot_feedback (
  id text primary key,
  campus_id text not null default 'auk' references public.campuses(id),
  user_id text,
  username text not null,
  role text not null,
  club_id text,
  business_id text,
  category text not null default 'bug' check (category in ('bug', 'ux', 'feature', 'access')),
  message text not null,
  page_url text,
  status text not null default 'open' check (status in ('open', 'acknowledged', 'resolved')),
  created_at timestamptz not null default now()
);
create index if not exists pilot_feedback_status_idx
  on public.pilot_feedback (status, created_at desc);

alter table public.portal_activity_logs enable row level security;
alter table public.portal_error_logs enable row level security;
alter table public.pilot_feedback enable row level security;
