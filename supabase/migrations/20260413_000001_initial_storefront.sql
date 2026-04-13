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

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  category text not null,
  short_description text not null,
  description text,
  lead_time text not null default 'Ready in 2 to 5 working days',
  image_url text,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

alter table public.products
  add column if not exists slug text,
  add column if not exists name text,
  add column if not exists category text,
  add column if not exists short_description text,
  add column if not exists description text,
  add column if not exists lead_time text default 'Ready in 2 to 5 working days',
  add column if not exists image_url text,
  add column if not exists sort_order integer default 0,
  add column if not exists is_active boolean default true,
  add column if not exists created_at timestamptz default timezone('utc', now()),
  add column if not exists updated_at timestamptz default timezone('utc', now());

create table if not exists public.product_variants (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  sku text not null unique,
  option_label text not null,
  length text,
  finish text,
  price_cents integer not null check (price_cents >= 0),
  weight_kg numeric(10, 2) not null default 0,
  in_stock boolean not null default true,
  is_active boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

alter table public.product_variants
  add column if not exists product_id uuid references public.products(id) on delete cascade,
  add column if not exists sku text,
  add column if not exists option_label text,
  add column if not exists length text,
  add column if not exists finish text,
  add column if not exists price_cents integer default 0,
  add column if not exists weight_kg numeric(10, 2) default 0,
  add column if not exists in_stock boolean default true,
  add column if not exists is_active boolean default true,
  add column if not exists created_at timestamptz default timezone('utc', now()),
  add column if not exists updated_at timestamptz default timezone('utc', now());

create table if not exists public.shipping_methods (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  name text not null,
  provider text not null,
  method_type text not null check (method_type in ('collection', 'courier')),
  service_level text not null,
  price_cents integer,
  is_active boolean not null default true,
  supports_live_quotes boolean not null default false,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

alter table public.shipping_methods
  add column if not exists code text,
  add column if not exists name text,
  add column if not exists provider text,
  add column if not exists method_type text,
  add column if not exists service_level text,
  add column if not exists price_cents integer,
  add column if not exists is_active boolean default true,
  add column if not exists supports_live_quotes boolean default false,
  add column if not exists metadata jsonb default '{}'::jsonb,
  add column if not exists created_at timestamptz default timezone('utc', now()),
  add column if not exists updated_at timestamptz default timezone('utc', now());

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number text not null unique,
  status text not null default 'draft',
  customer_name text not null,
  customer_email text not null,
  customer_phone text,
  fulfillment_type text not null check (fulfillment_type in ('collection', 'delivery')),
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
  add column if not exists customer_name text,
  add column if not exists customer_email text,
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

alter table public.order_items
  add column if not exists order_id uuid references public.orders(id) on delete cascade,
  add column if not exists product_id uuid references public.products(id) on delete set null,
  add column if not exists variant_id uuid references public.product_variants(id) on delete set null,
  add column if not exists product_name text,
  add column if not exists variant_label text,
  add column if not exists sku text,
  add column if not exists quantity integer,
  add column if not exists unit_price_cents integer default 0,
  add column if not exists line_total_cents integer default 0,
  add column if not exists created_at timestamptz default timezone('utc', now());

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

alter table public.shipping_quotes
  add column if not exists provider text,
  add column if not exists method_code text,
  add column if not exists method_name text,
  add column if not exists destination_city text,
  add column if not exists destination_suburb text,
  add column if not exists postal_code text,
  add column if not exists quote_payload jsonb default '{}'::jsonb,
  add column if not exists amount_cents integer default 0,
  add column if not exists expires_at timestamptz,
  add column if not exists created_at timestamptz default timezone('utc', now());

do $$
begin
  if not exists (
    select 1 from pg_constraint where conname = 'products_slug_key'
  ) and exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'products' and column_name = 'slug'
  ) then
    alter table public.products add constraint products_slug_key unique (slug);
  end if;
exception
  when duplicate_table then null;
  when duplicate_object then null;
end $$;

do $$
begin
  if not exists (
    select 1 from pg_constraint where conname = 'product_variants_sku_key'
  ) and exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'product_variants' and column_name = 'sku'
  ) then
    alter table public.product_variants add constraint product_variants_sku_key unique (sku);
  end if;
exception
  when duplicate_table then null;
  when duplicate_object then null;
end $$;

do $$
begin
  if not exists (
    select 1 from pg_constraint where conname = 'shipping_methods_code_key'
  ) and exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'shipping_methods' and column_name = 'code'
  ) then
    alter table public.shipping_methods add constraint shipping_methods_code_key unique (code);
  end if;
exception
  when duplicate_table then null;
  when duplicate_object then null;
end $$;

do $$
begin
  if not exists (
    select 1 from pg_constraint where conname = 'orders_order_number_key'
  ) and exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'orders' and column_name = 'order_number'
  ) then
    alter table public.orders add constraint orders_order_number_key unique (order_number);
  end if;
exception
  when duplicate_table then null;
  when duplicate_object then null;
end $$;

create index if not exists idx_products_active_sort on public.products(is_active, sort_order, name);
create index if not exists idx_variants_product on public.product_variants(product_id);
create index if not exists idx_orders_created_at on public.orders(created_at desc);
create index if not exists idx_orders_status on public.orders(status);
create index if not exists idx_order_items_order on public.order_items(order_id);

drop trigger if exists trg_products_updated_at on public.products;
create trigger trg_products_updated_at
before update on public.products
for each row
execute function public.set_updated_at();

drop trigger if exists trg_product_variants_updated_at on public.product_variants;
create trigger trg_product_variants_updated_at
before update on public.product_variants
for each row
execute function public.set_updated_at();

drop trigger if exists trg_shipping_methods_updated_at on public.shipping_methods;
create trigger trg_shipping_methods_updated_at
before update on public.shipping_methods
for each row
execute function public.set_updated_at();

drop trigger if exists trg_orders_updated_at on public.orders;
create trigger trg_orders_updated_at
before update on public.orders
for each row
execute function public.set_updated_at();

alter table public.products enable row level security;
alter table public.product_variants enable row level security;
alter table public.shipping_methods enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.shipping_quotes enable row level security;

drop policy if exists "Public can read active products" on public.products;
create policy "Public can read active products"
on public.products
for select
to anon, authenticated
using (is_active = true);

drop policy if exists "Public can read active variants" on public.product_variants;
create policy "Public can read active variants"
on public.product_variants
for select
to anon, authenticated
using (
  is_active = true
  and exists (
    select 1
    from public.products
    where public.products.id = product_variants.product_id
      and public.products.is_active = true
  )
);

insert into public.shipping_methods (code, name, provider, method_type, service_level, price_cents, is_active, supports_live_quotes, metadata)
values
  ('collection', 'Collect from workshop', 'collection', 'collection', 'Collection', 0, true, false, '{"notes":"Free collection option"}'::jsonb),
  ('manual-economy', 'Economy courier', 'manual', 'courier', 'Economy', 9500, true, false, '{"notes":"Fallback delivery option"}'::jsonb),
  ('manual-priority', 'Priority courier', 'manual', 'courier', 'Priority', 16500, true, false, '{"notes":"Faster manual courier option"}'::jsonb)
on conflict (code) do nothing;
