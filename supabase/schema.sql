-- Run in the Supabase SQL editor.
create extension if not exists pgcrypto;

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  phone text not null,
  email text,
  location text not null,
  interest text not null,
  message text,
  consent boolean not null default false,
  consent_text text not null,
  source text not null default 'website'
);

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.leads enable row level security;
alter table public.admin_users enable row level security;

-- No public read, update, or delete access. Server inserts use service-role key.
create policy "Admins can read leads"
on public.leads for select to authenticated
using (exists (select 1 from public.admin_users a where a.user_id = auth.uid()));

create policy "Users can read their own admin record"
on public.admin_users for select to authenticated
using (user_id = auth.uid());

revoke all on public.leads from anon, authenticated;
grant select on public.leads to authenticated;
revoke all on public.admin_users from anon, authenticated;
grant select on public.admin_users to authenticated;

-- After creating your owner account in Supabase Authentication, add its UUID:
-- insert into public.admin_users (user_id) values ('YOUR_AUTH_USER_UUID');
