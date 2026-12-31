-- FORMA Living — Production-Ready PostgreSQL Schema (Supabase)
-- Run in Supabase SQL Editor after creating a project.

create extension if not exists pgcrypto;

create type public.app_role as enum ('customer', 'trade', 'seller', 'admin');
create type public.order_status as enum ('confirmed', 'crafted', 'quality_check', 'shipped', 'delivered', 'cancelled');

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  email text,
  phone text,
  role public.app_role not null default 'customer',
  company_name text,
  created_at timestamptz default now()
);

create table if not exists public.addresses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  label text not null default 'Home',
  recipient text not null,
  phone text not null,
  line1 text not null,
  line2 text,
  city text not null,
  state text not null,
  pincode text not null,
  is_default boolean not null default false,
  created_at timestamptz default now()
);

create table if not exists public.products (
  id text primary key,
  sku_prefix text not null,
  name text not null,
  category text not null,
  collection text not null,
  description text,
  story text,
  base_price numeric(12,2) not null check (base_price >= 0),
  old_price numeric(12,2),
  material text not null,
  designer text,
  origin text,
  stock integer not null default 0,
  made_to_order boolean not null default false,
  depth_cm integer not null,
  height_cm integer not null,
  widths_cm integer[] not null default '{}',
  width_price_deltas numeric(12,2)[] not null default '{}',
  active boolean not null default true,
  created_at timestamptz default now()
);

create table if not exists public.product_finishes (
  id uuid primary key default gen_random_uuid(),
  product_id text not null references public.products(id) on delete cascade,
  kind text not null check (kind in ('primary', 'frame')),
  name text not null,
  hex_color text not null,
  material_type text not null default 'fabric',
  price_delta numeric(12,2) not null default 0
);

create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  product_id text not null references public.products(id) on delete cascade,
  user_id uuid references auth.users(id) on delete set null,
  author_name text not null,
  city text,
  rating integer not null check (rating between 1 and 5),
  title text not null,
  body text not null,
  verified boolean not null default false,
  helpful_count integer not null default 0,
  created_at timestamptz default now()
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number text unique not null,
  user_id uuid references auth.users(id) on delete set null,
  status public.order_status not null default 'confirmed',
  subtotal numeric(12,2) not null,
  discount numeric(12,2) not null default 0,
  delivery_fee numeric(12,2) not null default 0,
  white_glove boolean not null default false,
  total numeric(12,2) not null,
  promo_code text,
  gift_note text,
  delivery_method text not null default 'white_glove',
  delivery_window text,
  delivery_address jsonb not null,
  payment_method text not null default 'demo',
  payment_status text not null default 'demo_paid',
  payment_reference text,
  created_at timestamptz default now()
);

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id text not null references public.products(id),
  sku text not null,
  finish_name text not null,
  frame_name text,
  width_cm integer not null,
  quantity integer not null check (quantity > 0),
  unit_price numeric(12,2) not null
);

create table if not exists public.swatch_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  email text not null,
  full_name text not null,
  address text not null,
  pincode text not null,
  swatches jsonb not null,
  status text not null default 'queued',
  created_at timestamptz default now()
);

create table if not exists public.showroom_appointments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  showroom_city text not null,
  full_name text not null,
  email text not null,
  phone text not null,
  preferred_date date not null,
  preferred_slot text not null,
  notes text,
  status text not null default 'requested',
  created_at timestamptz default now()
);

create table if not exists public.restock_alerts (
  id uuid primary key default gen_random_uuid(),
  product_id text not null references public.products(id) on delete cascade,
  email text not null,
  created_at timestamptz default now(),
  unique(product_id, email)
);

create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  created_at timestamptz default now()
);

alter table public.profiles enable row level security;
alter table public.addresses enable row level security;
alter table public.products enable row level security;
alter table public.product_finishes enable row level security;
alter table public.reviews enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.swatch_requests enable row level security;
alter table public.showroom_appointments enable row level security;
alter table public.restock_alerts enable row level security;
alter table public.newsletter_subscribers enable row level security;

create policy "profiles read own" on public.profiles for select using (auth.uid() = id);
create policy "profiles update own" on public.profiles for update using (auth.uid() = id);
create policy "addresses own" on public.addresses for all using (auth.uid() = user_id);
create policy "active products public read" on public.products for select using (active = true);
create policy "product finishes public read" on public.product_finishes for select using (true);
create policy "reviews public read" on public.reviews for select using (true);
create policy "customers read own orders" on public.orders for select using (auth.uid() = user_id);
create policy "customers read own order items" on public.order_items for select using (
  exists (select 1 from public.orders o where o.id = order_id and o.user_id = auth.uid())
);
create policy "swatch insert public" on public.swatch_requests for insert with check (true);
create policy "appointments insert public" on public.showroom_appointments for insert with check (true);
create policy "restock insert public" on public.restock_alerts for insert with check (true);
create policy "newsletter insert public" on public.newsletter_subscribers for insert with check (true);
