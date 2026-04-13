create table if not exists public.quote_requests (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  phone text not null,
  company_name text,
  project_name text,
  project_location text,
  preferred_contact text not null default 'email',
  request_details text not null,
  status text not null default 'new',
  created_at timestamptz not null default timezone('utc', now())
);

alter table public.quote_requests
  add column if not exists full_name text,
  add column if not exists email text,
  add column if not exists phone text,
  add column if not exists company_name text,
  add column if not exists project_name text,
  add column if not exists project_location text,
  add column if not exists preferred_contact text default 'email',
  add column if not exists request_details text,
  add column if not exists status text default 'new',
  add column if not exists created_at timestamptz default timezone('utc', now());

create index if not exists idx_quote_requests_created_at on public.quote_requests(created_at desc);
create index if not exists idx_quote_requests_status on public.quote_requests(status);

alter table public.quote_requests enable row level security;
