create extension if not exists pgcrypto;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number text not null unique,
  status text not null default 'draft',
  customer_name text not null default 'Unknown customer',
  customer_email text not null default 'unknown@example.com',
  customer_phone text,
  fulfillment_type text not null default 'collection',
  shipping_method_code text,
  shipping_method_name text,
  shipping_cents integer not null default 0,
  subtotal_cents integer not null default 0,
  total_cents integer not null default 0,
  delivery_address text,
  suburb text,
  city text,
  postal_code text,
  notes text,
  payment_provider text,
  payment_reference text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

alter table public.orders
  add column if not exists order_number text,
  add column if not exists status text default 'draft',
  add column if not exists customer_name text default 'Unknown customer',
  add column if not exists customer_email text default 'unknown@example.com',
  add column if not exists customer_phone text,
  add column if not exists fulfillment_type text default 'collection',
  add column if not exists shipping_method_code text,
  add column if not exists shipping_method_name text,
  add column if not exists shipping_cents integer default 0,
  add column if not exists subtotal_cents integer default 0,
  add column if not exists total_cents integer default 0,
  add column if not exists delivery_address text,
  add column if not exists suburb text,
  add column if not exists city text,
  add column if not exists postal_code text,
  add column if not exists notes text,
  add column if not exists payment_provider text,
  add column if not exists payment_reference text,
  add column if not exists created_at timestamptz default timezone('utc', now()),
  add column if not exists updated_at timestamptz default timezone('utc', now());

do $$
begin
  if not exists (
    select 1
    from pg_constraint
    where conname = 'orders_fulfillment_type_check'
  ) then
    alter table public.orders
      add constraint orders_fulfillment_type_check
      check (fulfillment_type in ('collection', 'delivery'));
  end if;
end $$;

create unique index if not exists idx_orders_order_number_unique on public.orders(order_number);
create index if not exists idx_orders_created_at on public.orders(created_at desc);
create index if not exists idx_orders_status on public.orders(status);

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid references public.products(id) on delete set null,
  variant_id uuid references public.product_variants(id) on delete set null,
  product_name text not null,
  variant_label text not null,
  sku text,
  quantity integer not null check (quantity > 0),
  unit_price_cents integer not null check (unit_price_cents >= 0),
  line_total_cents integer not null check (line_total_cents >= 0),
  created_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_order_items_order on public.order_items(order_id);

create table if not exists public.shipping_quotes (
  id uuid primary key default gen_random_uuid(),
  provider text not null,
  method_code text not null,
  method_name text not null,
  destination_city text,
  destination_suburb text,
  postal_code text,
  quote_payload jsonb not null default '{}'::jsonb,
  amount_cents integer not null check (amount_cents >= 0),
  expires_at timestamptz,
  created_at timestamptz not null default timezone('utc', now())
);

drop trigger if exists trg_orders_updated_at on public.orders;
create trigger trg_orders_updated_at
before update on public.orders
for each row
execute function public.set_updated_at();

alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.shipping_quotes enable row level security;
