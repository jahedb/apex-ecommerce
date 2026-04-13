alter table public.product_variants
  add column if not exists stock_on_hand integer not null default 0,
  add column if not exists out_of_stock_lead_time text not null default 'Ready in 5 to 7 working days',
  add column if not exists stock_updated_at timestamptz;

update public.product_variants
set
  stock_on_hand = coalesce(stock_on_hand, 0),
  out_of_stock_lead_time = coalesce(nullif(out_of_stock_lead_time, ''), 'Ready in 5 to 7 working days')
where true;

create index if not exists idx_product_variants_stock_on_hand on public.product_variants(stock_on_hand);
