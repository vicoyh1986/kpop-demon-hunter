-- Aggrieved.sg schema

create extension if not exists "uuid-ossp";

-- Users profile (extends Supabase auth.users)
create table public.profiles (
  id uuid references auth.users(id) on delete cascade primary key,
  email text not null,
  full_name text,
  phone text,
  is_admin boolean not null default false,
  created_at timestamptz default now()
);
alter table public.profiles enable row level security;
create policy "Users can view own profile" on public.profiles for select using (auth.uid() = id);
-- Note: users cannot update is_admin — only service role can
create policy "Users can update own non-admin fields" on public.profiles for update using (auth.uid() = id) with check (is_admin = false);

-- Complaint submissions
create table public.complaints (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) on delete set null,
  -- submitter info (for non-logged-in users)
  submitter_name text not null,
  submitter_email text not null,
  -- complaint details
  target_org text not null,          -- e.g. DBS, Grab, SingTel
  category text not null,            -- bank | telco | food_delivery | airline | government | other
  incident_date date,
  description text not null,
  desired_outcome text not null,     -- refund | apology | compensation | investigation | other
  desired_amount numeric(10,2),      -- if compensation
  tone text default 'firm',          -- firm | formal | escalatory
  -- plan / payment
  plan text not null,                -- basic | pro | premium
  stripe_session_id text,
  stripe_payment_status text default 'pending',
  -- status
  status text default 'received',    -- received | drafting | review | delivered | closed
  letter_url text,
  admin_notes text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
alter table public.complaints enable row level security;
create policy "Users can view own complaints" on public.complaints for select using (auth.uid() = user_id);
create policy "Admins can do everything" on public.complaints for all using (
  exists (select 1 from public.profiles p where p.id = auth.uid() and p.is_admin = true)
);

-- Complaint attachments
create table public.attachments (
  id uuid default uuid_generate_v4() primary key,
  complaint_id uuid references public.complaints(id) on delete cascade,
  file_name text not null,
  storage_path text not null,
  created_at timestamptz default now()
);

-- Letter templates (internal admin tool)
create table public.templates (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  category text not null,
  tone text not null,
  body text not null,
  created_at timestamptz default now()
);

-- Function to auto-update updated_at
create or replace function public.handle_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;
create trigger complaints_updated_at before update on public.complaints
  for each row execute procedure public.handle_updated_at();
