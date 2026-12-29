alter table public.products
  add column if not exists plans jsonb not null default '[]'::jsonb;
