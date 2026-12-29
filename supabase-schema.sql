-- NovaKey Digital — Supabase Schema, RLS Policies, Storage Bucket & Seed Data
-- Matches src/lib/db.js and src/lib/seed.js verbatim.

-- ============================================================================
-- 1. TABLES
-- ============================================================================

create table if not exists public.products (
  id text primary key,
  name text,
  category text,
  tagline text,
  description text,
  price numeric,
  compare_at numeric,
  unit text,
  delivery text,
  badge text,
  featured bool,
  best_seller bool,
  image_url text,
  features jsonb,
  stock text,
  sort int,
  track_stock boolean not null default false,
  stock_quantity integer not null default 0,
  plans jsonb not null default '[]'::jsonb
);

alter table public.products add column if not exists track_stock boolean not null default false;
alter table public.products add column if not exists stock_quantity integer not null default 0;
alter table public.products add column if not exists plans jsonb not null default '[]'::jsonb;

create table if not exists public.settings (
  id int primary key,
  store_name text,
  store_suffix text,
  tagline text,
  whatsapp text,
  whatsapp_display text,
  email text,
  instagram text,
  facebook text,
  currency text,
  logo_url text,
  payments jsonb,
  categories jsonb,
  site_content jsonb,
  about_team jsonb
);

-- Ensure legacy admin_password column is removed if upgrading an existing table
alter table public.settings drop column if exists admin_password;
alter table public.settings add column if not exists categories jsonb;
alter table public.settings add column if not exists site_content jsonb;
alter table public.settings add column if not exists about_team jsonb;

create table if not exists public.orders (
  ref text primary key,
  created_at timestamptz,
  status text,
  is_quote bool,
  product_id text,
  product_name text,
  unit text,
  quantity int,
  unit_price numeric,
  total numeric,
  method text,
  method_id text,
  customer_name text,
  customer_whatsapp text,
  customer_email text,
  customer_city text,
  customer_organization text,
  notes text
);

-- ============================================================================
-- 2. GRANTS
-- ============================================================================
-- RLS policies only filter rows; table-level GRANTs are still required for
-- relation access. Supabase only adds these automatically for tables created
-- through the dashboard UI, not raw SQL scripts.

grant usage on schema public to anon, authenticated;
grant select on public.products to anon;
grant select on public.settings to anon;
grant select, insert on public.orders to anon;
grant select, insert, update, delete on public.products to authenticated;
grant select, insert, update, delete on public.settings to authenticated;
grant select, insert, update on public.orders to authenticated;

-- ============================================================================
-- 3. ROW LEVEL SECURITY (RLS) & POLICIES
-- ============================================================================

alter table public.products enable row level security;
alter table public.settings enable row level security;
alter table public.orders enable row level security;

-- products: anon select only; authenticated full access
drop policy if exists "products_anon_select" on public.products;
create policy "products_anon_select"
  on public.products for select
  to anon
  using (true);

drop policy if exists "products_anon_insert" on public.products;
drop policy if exists "products_anon_update" on public.products;
drop policy if exists "products_anon_delete" on public.products;

drop policy if exists "products_auth_select" on public.products;
create policy "products_auth_select"
  on public.products for select
  to authenticated
  using (true);

drop policy if exists "products_auth_insert" on public.products;
create policy "products_auth_insert"
  on public.products for insert
  to authenticated
  with check (true);

drop policy if exists "products_auth_update" on public.products;
create policy "products_auth_update"
  on public.products for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "products_auth_delete" on public.products;
create policy "products_auth_delete"
  on public.products for delete
  to authenticated
  using (true);

-- settings: anon select only; authenticated full access
drop policy if exists "settings_anon_select" on public.settings;
create policy "settings_anon_select"
  on public.settings for select
  to anon
  using (true);

drop policy if exists "settings_anon_insert" on public.settings;
drop policy if exists "settings_anon_update" on public.settings;
drop policy if exists "settings_anon_delete" on public.settings;

drop policy if exists "settings_auth_select" on public.settings;
create policy "settings_auth_select"
  on public.settings for select
  to authenticated
  using (true);

drop policy if exists "settings_auth_insert" on public.settings;
create policy "settings_auth_insert"
  on public.settings for insert
  to authenticated
  with check (true);

drop policy if exists "settings_auth_update" on public.settings;
create policy "settings_auth_update"
  on public.settings for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "settings_auth_delete" on public.settings;
create policy "settings_auth_delete"
  on public.settings for delete
  to authenticated
  using (true);

-- orders: anon insert & select for checkout; authenticated select & update for admin
drop policy if exists "orders_anon_insert" on public.orders;
create policy "orders_anon_insert"
  on public.orders for insert
  to anon
  with check (true);

drop policy if exists "orders_anon_select" on public.orders;
create policy "orders_anon_select"
  on public.orders for select
  to anon
  using (true);

drop policy if exists "orders_anon_update" on public.orders;

drop policy if exists "orders_auth_select" on public.orders;
create policy "orders_auth_select"
  on public.orders for select
  to authenticated
  using (true);

drop policy if exists "orders_auth_update" on public.orders;
create policy "orders_auth_update"
  on public.orders for update
  to authenticated
  using (true)
  with check (true);

-- ============================================================================
-- 4. STOCK TRACKING TRIGGERS
-- ============================================================================

create or replace function public.handle_order_insert_stock()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_track boolean;
  v_qty integer;
begin
  if coalesce(new.is_quote, false) or new.product_id is null then
    return new;
  end if;

  select track_stock, stock_quantity
    into v_track, v_qty
  from public.products
  where id = new.product_id
  for update;

  if found and v_track then
    update public.products
    set stock_quantity = greatest(0, v_qty - greatest(0, coalesce(new.quantity, 0)))
    where id = new.product_id;
  end if;

  return new;
end;
$$;

drop trigger if exists trg_orders_insert_stock on public.orders;
create trigger trg_orders_insert_stock
  after insert on public.orders
  for each row execute function public.handle_order_insert_stock();

create or replace function public.handle_order_status_stock()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_track boolean;
  v_qty integer;
begin
  if old.status is not distinct from new.status then
    return new;
  end if;

  if coalesce(new.is_quote, false) or new.product_id is null then
    return new;
  end if;

  if new.status = 'Cancelled' and old.status is distinct from 'Cancelled' then
    select track_stock, stock_quantity
      into v_track, v_qty
    from public.products
    where id = new.product_id
    for update;

    if found and v_track then
      update public.products
      set stock_quantity = v_qty + greatest(0, coalesce(new.quantity, 0))
      where id = new.product_id;
    end if;
  elsif old.status = 'Cancelled' and new.status is distinct from 'Cancelled' then
    select track_stock, stock_quantity
      into v_track, v_qty
    from public.products
    where id = new.product_id
    for update;

    if found and v_track then
      update public.products
      set stock_quantity = greatest(0, v_qty - greatest(0, coalesce(new.quantity, 0)))
      where id = new.product_id;
    end if;
  end if;

  return new;
end;
$$;

drop trigger if exists trg_orders_update_stock on public.orders;
create trigger trg_orders_update_stock
  after update on public.orders
  for each row execute function public.handle_order_status_stock();

-- ============================================================================
-- 5. STORAGE BUCKET (product-images)
-- ============================================================================

insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do update set public = true;

drop policy if exists "product_images_public_read" on storage.objects;
create policy "product_images_public_read"
  on storage.objects for select
  to public
  using (bucket_id = 'product-images');

drop policy if exists "product_images_anon_insert" on storage.objects;
drop policy if exists "product_images_anon_update" on storage.objects;

drop policy if exists "product_images_auth_insert" on storage.objects;
create policy "product_images_auth_insert"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'product-images');

drop policy if exists "product_images_auth_update" on storage.objects;
create policy "product_images_auth_update"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'product-images')
  with check (bucket_id = 'product-images');

-- ============================================================================
-- 6. SEED DATA (VERBATIM FROM src/lib/seed.js)
-- ============================================================================

insert into public.products (
  id, name, category, tagline, description, price, compare_at, unit,
  delivery, badge, featured, best_seller, image_url, features, stock, sort
) values
  (
    'designsuite-pro',
    'DesignSuite Pro',
    'creative',
    'Full creative suite — 20+ apps for photo, vector, video and layout.',
    'A complete creative toolkit covering photo editing, vector illustration, page layout, video editing and motion graphics. Activation is linked to your own email address so the licence stays with you.',
    7500,
    14000,
    '/year',
    'Own Email activation',
    'Best seller',
    true,
    true,
    'brand/products/design-suite.svg',
    '["20+ desktop apps","Windows & Mac","1 to 12 months","WhatsApp support"]'::jsonb,
    'In stock',
    1
  ),
  (
    'cloudoffice-365',
    'CloudOffice 365',
    'office',
    'Ready-to-use account with docs, sheets, slides, mail and 1TB cloud.',
    'A ready account with the full desktop and web office apps plus a terabyte of cloud storage. Credentials are sent on WhatsApp as soon as payment is confirmed.',
    3000,
    5200,
    '/year',
    'Ready account',
    'Featured deal',
    true,
    true,
    'brand/products/cloud-office.svg',
    '["Docs, Sheets, Slides, Mail","1TB cloud storage","PC, Mac, phone & tablet","Login provided instantly"]'::jsonb,
    'In stock',
    2
  ),
  (
    'os-pro-workstation',
    'OS Pro Workstation',
    'os',
    'Lifetime workstation licence key with genuine activation.',
    'A retail-grade workstation licence that activates permanently on one machine. Clean-install help over WhatsApp is included.',
    2200,
    4500,
    'lifetime',
    'Licence key',
    null,
    true,
    true,
    'brand/products/os-pro.svg',
    '["Lifetime activation","Retail-grade key","Clean install support","Warranty included"]'::jsonb,
    'In stock',
    3
  ),
  (
    'os-home-edition',
    'OS Home Edition',
    'os',
    'Lifetime desktop licence for home and study machines.',
    'The home edition licence, ideal for a family or study machine. Same genuine activation, lower price than the workstation edition.',
    1600,
    3200,
    'lifetime',
    'Licence key',
    null,
    false,
    false,
    'brand/products/os-home.svg',
    '["Lifetime activation","One device","Install support","Warranty included"]'::jsonb,
    'In stock',
    4
  ),
  (
    'canvasmagic-pro',
    'CanvasMagic Pro',
    'creative',
    'Templates, brand kits and AI editing for everyday design work.',
    'Drag-and-drop design with thousands of templates, a brand kit for consistent colours and fonts, and AI background removal.',
    1800,
    3600,
    '/year',
    'Own Email activation',
    null,
    false,
    false,
    'brand/products/canvas-magic.svg',
    '["Unlimited templates","Brand kit","AI background tools","Team invite"]'::jsonb,
    'In stock',
    5
  ),
  (
    'videocut-studio',
    'VideoCut Studio',
    'creative',
    'Timeline editing, motion titles and colour grading in one app.',
    'A full video editing suite with 4K timeline support, animated title packs, colour grading tools and ready export presets for social platforms.',
    4200,
    7800,
    '/year',
    'Ready account',
    null,
    false,
    false,
    'brand/products/videocut.svg',
    '["4K timeline editing","Motion title packs","Colour grading","Export presets"]'::jsonb,
    'In stock',
    6
  ),
  (
    'office-desktop-plus',
    'Office Desktop Plus',
    'office',
    'One-time desktop licence — no subscription, no renewals.',
    'The desktop office suite as a one-time purchase. Installs offline and never asks for a renewal.',
    2600,
    5000,
    'lifetime',
    'Licence key',
    null,
    false,
    false,
    'brand/products/office-desktop.svg',
    '["One-time payment","Word, Sheet, Slide, Mail apps","Offline install","Warranty included"]'::jsonb,
    'In stock',
    7
  ),
  (
    'writerai-plus',
    'WriterAI Plus',
    'ai',
    'AI writing and research assistant with a full yearly account.',
    'A full-tier AI assistant account for writing, research and document work, with file uploads and priority response speed.',
    3500,
    6500,
    '/year',
    'Ready account',
    null,
    false,
    false,
    'brand/products/writer-ai.svg',
    '["Unlimited prompts","Long-document mode","File uploads","Priority speed"]'::jsonb,
    'In stock',
    8
  ),
  (
    'imagegen-studio',
    'ImageGen Studio',
    'ai',
    'AI image generation with commercial usage rights.',
    'Generate images and product mockups with commercial usage rights, built-in upscaling and a private generation mode.',
    2800,
    5400,
    '/year',
    'Ready account',
    null,
    false,
    false,
    'brand/products/imagegen.svg',
    '["Unlimited generations","Commercial rights","Upscaling","Private mode"]'::jsonb,
    'In stock',
    9
  ),
  (
    'shieldguard-total',
    'ShieldGuard Total',
    'security',
    'Antivirus, firewall and VPN for up to 5 devices.',
    'Complete protection across five devices with real-time scanning, a managed firewall and an unlimited built-in VPN.',
    1500,
    3200,
    '/year',
    'Licence key',
    null,
    false,
    false,
    'brand/products/shieldguard.svg',
    '["5 devices","Real-time protection","Built-in VPN","Auto updates"]'::jsonb,
    'In stock',
    10
  ),
  (
    'vaultvpn-premium',
    'VaultVPN Premium',
    'security',
    'Private browsing across 60+ countries, 10 devices.',
    'A premium VPN account covering more than sixty countries with no activity logging and servers tuned for streaming.',
    1200,
    2600,
    '/year',
    'Ready account',
    null,
    false,
    false,
    'brand/products/vaultvpn.svg',
    '["60+ countries","10 devices","No activity logs","Fast streaming servers"]'::jsonb,
    'In stock',
    11
  ),
  (
    'stockvault-library',
    'StockVault Library',
    'assets',
    'Stock photos, vectors and templates with commercial licence.',
    'Unlimited downloads across a huge stock library of photos, vectors, templates and video clips, all under a commercial licence.',
    2400,
    4800,
    '/year',
    'Ready account',
    null,
    false,
    false,
    'brand/products/stockvault.svg',
    '["Millions of assets","Commercial licence","Photos, vectors, video","Unlimited downloads"]'::jsonb,
    'In stock',
    12
  ),
  (
    'fontforge-collection',
    'FontForge Collection',
    'assets',
    'Premium font families and mockup packs for brand work.',
    'A curated collection of premium font families and product mockup packs, licensed for commercial client work.',
    1400,
    3000,
    'lifetime',
    'Licence key',
    null,
    false,
    false,
    'brand/products/fontforge.svg',
    '["300+ font families","Mockup packs","Commercial use","Lifetime access"]'::jsonb,
    'In stock',
    13
  ),
  (
    'studio-mega-bundle',
    'Studio Mega Bundle',
    'bundle',
    'DesignSuite + VideoCut + CanvasMagic together at one price.',
    'Our three most popular creative products bundled together on a single invoice, with priority support across all of them.',
    11000,
    23000,
    '/year',
    'Mixed delivery',
    'Save 52%',
    true,
    false,
    'brand/products/mega-bundle.svg',
    '["3 products in one","Single invoice","Priority support","Best value per app"]'::jsonb,
    'In stock',
    14
  ),
  (
    'office-security-bundle',
    'Office + Security Bundle',
    'bundle',
    'CloudOffice 365 and ShieldGuard Total in one package.',
    'Everyday office work plus full device protection, bundled on one invoice and covering up to five devices.',
    3900,
    8200,
    '/year',
    'Mixed delivery',
    'Save 52%',
    false,
    false,
    'brand/products/office-security.svg',
    '["2 products in one","Single invoice","Covers 5 devices","Priority support"]'::jsonb,
    'In stock',
    15
  )
on conflict (id) do nothing;

insert into public.settings (
  id, store_name, store_suffix, tagline, whatsapp, whatsapp_display,
  email, instagram, facebook, currency, logo_url, payments
) values (
  1,
  'NovaKey Digital',
  '(Demo)',
  'Pakistan''s Trusted Digital Solutions Partner.',
  '923000000000',
  '+92 300 0000000',
  'support@novakey-demo.example',
  '@novakey.demo',
  '@novakey.demo',
  'Rs.',
  '',
  '[{"id":"wallet","label":"Mobile Wallet","note":"Instant — wallet to wallet","bank":"Demo Wallet","title":"NovaKey Digital","number":"0300-0000000","extra":"Account title must match exactly"},{"id":"bank","label":"Bank Transfer","note":"IBFT / online transfer","bank":"Demo Bank Limited","title":"NovaKey Digital","number":"PK00DEMO0000000000000000","extra":"Branch code 0000"}]'::jsonb
)
on conflict (id) do nothing;

-- ============================================================================
-- 7. ADMIN USER SETUP (SUPABASE AUTH)
-- ============================================================================
-- Create the admin user once in the Supabase Dashboard:
--   Authentication -> Users -> Add user -> Create new user
-- Turn ON "Auto Confirm User" (email confirmation enabled) so the account can
-- sign in immediately without waiting for a confirmation email.
-- Use that user's email and password to sign in to the Admin dashboard.
