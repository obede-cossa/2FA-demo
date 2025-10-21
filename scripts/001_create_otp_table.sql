-- Create OTP codes table
create table if not exists public.otp_codes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  code text not null,
  expires_at timestamptz not null,
  verified boolean default false,
  created_at timestamptz default now()
);

-- Enable RLS
alter table public.otp_codes enable row level security;

-- RLS Policies
create policy "Users can view their own OTP codes"
  on public.otp_codes for select
  using (auth.uid() = user_id);

create policy "Users can insert their own OTP codes"
  on public.otp_codes for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own OTP codes"
  on public.otp_codes for update
  using (auth.uid() = user_id);

create policy "Users can delete their own OTP codes"
  on public.otp_codes for delete
  using (auth.uid() = user_id);

-- Create index for faster lookups
create index if not exists otp_codes_user_id_idx on public.otp_codes(user_id);
create index if not exists otp_codes_expires_at_idx on public.otp_codes(expires_at);
