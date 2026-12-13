-- =====================================================================
--  دفتر الطلبات — Supabase schema
--  Run this whole file once in Supabase → SQL Editor → New query → Run.
--  Safe to re-run: it drops and recreates policies, triggers and functions
--  (tables are created only if missing, so data is kept).
-- =====================================================================

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------
-- 1. Team members (one row per sign-up) and roles
-- ---------------------------------------------------------------------
create table if not exists public.profiles (
  id          uuid primary key references auth.users (id) on delete cascade,
  first_name  text not null check (length(trim(first_name)) between 1 and 40),
  last_name   text not null check (length(trim(last_name)) between 1 and 40),
  phone       text not null unique check (phone ~ '^01[0125][0-9]{8}$'),
  role        text not null default 'staff'   check (role   in ('owner', 'staff')),
  status      text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  created_at  timestamptz not null default now(),
  approved_at timestamptz,
  approved_by uuid references public.profiles (id) on delete set null
);

-- Helpers used by every policy. SECURITY DEFINER so they can read profiles
-- without being blocked by profiles' own policies.
create or replace function public.is_approved() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from profiles where id = auth.uid() and status = 'approved')
$$;

create or replace function public.is_owner() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from profiles where id = auth.uid() and status = 'approved' and role = 'owner')
$$;

-- New sign-up → profile. The very first person to sign up becomes the owner
-- and is approved automatically; everyone after that waits for the owner.
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
declare
  first_user boolean;
  meta jsonb := coalesce(new.raw_user_meta_data, '{}'::jsonb);
begin
  perform pg_advisory_xact_lock(724001);            -- one sign-up at a time decides "first"
  select not exists (select 1 from profiles) into first_user;
  insert into profiles (id, first_name, last_name, phone, role, status, approved_at)
  values (
    new.id,
    trim(coalesce(meta ->> 'first_name', '')),
    trim(coalesce(meta ->> 'last_name', '')),
    coalesce(meta ->> 'phone', ''),
    case when first_user then 'owner'    else 'staff'   end,
    case when first_user then 'approved' else 'pending' end,
    case when first_user then now() end
  );
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Owners can change roles and status, but the shop can never be left without an owner,
-- and nobody can change their own row.
create or replace function public.guard_profile_update() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if new.id = auth.uid() and (new.role <> old.role or new.status <> old.status) then
    raise exception 'لا يمكنك تغيير صلاحياتك بنفسك';
  end if;
  if old.role = 'owner' and old.status = 'approved'
     and (new.role <> 'owner' or new.status <> 'approved')
     and not exists (select 1 from profiles where role = 'owner' and status = 'approved' and id <> old.id) then
    raise exception 'لازم يفضل مالك واحد على الأقل';
  end if;
  new.id := old.id; new.phone := old.phone; new.created_at := old.created_at;
  if new.status = 'approved' and old.status <> 'approved' then
    new.approved_at := now(); new.approved_by := auth.uid();
  end if;
  return new;
end $$;

drop trigger if exists profiles_guard on public.profiles;
create trigger profiles_guard before update on public.profiles
  for each row execute function public.guard_profile_update();

-- ---------------------------------------------------------------------
-- 2. Products: price is visible to the team, cost only to owners
-- ---------------------------------------------------------------------
create table if not exists public.products (
  id         uuid primary key default gen_random_uuid(),
  name       text not null unique check (length(trim(name)) > 0),
  price      numeric(10, 2) not null check (price > 0),
  sort       int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.product_costs (
  product_id uuid primary key references public.products (id) on delete cascade,
  cost       numeric(10, 2) not null default 0 check (cost >= 0)
);

-- ---------------------------------------------------------------------
-- 3. Orders (number and ID are assigned by the database: ORD-1001, ORD-1002, …)
-- ---------------------------------------------------------------------
create sequence if not exists public.order_num_seq start 1001;

create table if not exists public.orders (
  id            text primary key,
  num           bigint not null unique,
  customer      text not null check (length(trim(customer)) > 0),
  phone         text,
  address       text not null check (length(trim(address)) > 0),
  area          text,
  source        text,
  items         jsonb not null default '[]'::jsonb check (jsonb_typeof(items) = 'array' and jsonb_array_length(items) > 0),
  subtotal      numeric(10, 2) not null check (subtotal > 0),
  discount      numeric(10, 2) not null default 0 check (discount >= 0),
  delivery_fee  numeric(10, 2) not null default 0 check (delivery_fee >= 0),
  price         numeric(10, 2) not null check (price > 0),
  order_date    date not null default current_date,
  delivery_date date,
  status        text not null default 'new'    check (status in ('new', 'prep', 'out', 'done', 'cancel')),
  pay           text not null default 'unpaid' check (pay in ('unpaid', 'deposit', 'paid')),
  paid          numeric(10, 2) not null default 0 check (paid >= 0),
  method        text,
  notes         text,
  created_at    timestamptz not null default now(),
  created_by    uuid references public.profiles (id) on delete set null,
  updated_at    timestamptz not null default now(),
  updated_by    uuid references public.profiles (id) on delete set null
);
-- Trash: a deleted order keeps its row with deleted_at set, and can be restored.
alter table public.orders add column if not exists deleted_at timestamptz;
alter table public.orders add column if not exists deleted_by uuid references public.profiles (id) on delete set null;
create index if not exists orders_order_date_idx on public.orders (order_date);
create index if not exists orders_status_idx on public.orders (status);

-- Cost of each order, kept apart so the team never sees costs or profit.
create table if not exists public.order_costs (
  order_id   text primary key references public.orders (id) on delete cascade,
  cost       numeric(10, 2) not null default 0 check (cost >= 0),
  manual     boolean not null default false,   -- true when an owner typed the cost by hand
  updated_at timestamptz not null default now()
);

create or replace function public.orders_before_write() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if tg_op = 'INSERT' then
    new.deleted_at := null; new.deleted_by := null;
    new.num := nextval('order_num_seq');
    new.id := 'ORD-' || new.num;
    new.created_at := now();
    new.created_by := auth.uid();
  else
    new.id := old.id; new.num := old.num;
    new.created_at := old.created_at; new.created_by := old.created_by;
    -- only owners move orders to the trash or bring them back
    if new.deleted_at is distinct from old.deleted_at then
      if auth.uid() is not null and not public.is_owner() then
        raise exception 'only the owner can delete or restore orders';
      end if;
      if new.deleted_at is null then new.deleted_by := null;
      else new.deleted_at := now(); new.deleted_by := auth.uid(); end if;
    else
      new.deleted_by := old.deleted_by;
    end if;
  end if;
  new.updated_at := now();
  new.updated_by := auth.uid();
  return new;
end $$;

drop trigger if exists orders_before_write on public.orders;
create trigger orders_before_write before insert or update on public.orders
  for each row execute function public.orders_before_write();

-- Work out the cost from the price list whenever the products of an order change,
-- unless an owner typed the cost by hand.
create or replace function public.orders_compute_cost() returns trigger
language plpgsql security definer set search_path = public as $$
declare c numeric(10, 2);
begin
  if tg_op = 'UPDATE' and new.items = old.items then return new; end if;
  -- a half-kilo box (unit = 'half') costs half the kilo cost + 20 EGP (box and packing)
  select coalesce(sum((it ->> 'qty')::numeric * case when it ->> 'unit' = 'half'
                         then case when pc.cost is null then 0 else pc.cost * 0.5 + 20 end
                         else coalesce(pc.cost, 0) end), 0)
    into c
    from jsonb_array_elements(new.items) it
    left join products p on p.name = it ->> 'name'
    left join product_costs pc on pc.product_id = p.id;
  insert into order_costs (order_id, cost, manual) values (new.id, round(c, 2), false)
  on conflict (order_id) do update
    set cost = excluded.cost, updated_at = now()
    where order_costs.manual = false;
  return new;
end $$;

drop trigger if exists orders_compute_cost on public.orders;
create trigger orders_compute_cost after insert or update on public.orders
  for each row execute function public.orders_compute_cost();

-- ---------------------------------------------------------------------
-- 4. Expenses (owners only) and customer notes (whole team)
-- ---------------------------------------------------------------------
create table if not exists public.expenses (
  id           uuid primary key default gen_random_uuid(),
  description  text not null check (length(trim(description)) > 0),
  amount       numeric(10, 2) not null check (amount > 0),
  expense_date date not null default current_date,
  created_at   timestamptz not null default now(),
  created_by   uuid default auth.uid() references public.profiles (id) on delete set null
);

create table if not exists public.customer_notes (
  key        text primary key,          -- 'p' + phone digits, or 'n' + hash of the name
  name       text,
  notes      text,
  source     text,
  updated_at timestamptz not null default now(),
  updated_by uuid default auth.uid() references public.profiles (id) on delete set null
);

create or replace function public.touch_customer_note() returns trigger
language plpgsql security definer set search_path = public as $$
begin new.updated_at := now(); new.updated_by := auth.uid(); return new; end $$;

drop trigger if exists customer_notes_touch on public.customer_notes;
create trigger customer_notes_touch before insert or update on public.customer_notes
  for each row execute function public.touch_customer_note();

-- ---------------------------------------------------------------------
-- 5. Row level security: nothing is readable without an approved account
-- ---------------------------------------------------------------------
alter table public.profiles       enable row level security;
alter table public.products       enable row level security;
alter table public.product_costs  enable row level security;
alter table public.orders         enable row level security;
alter table public.order_costs    enable row level security;
alter table public.expenses       enable row level security;
alter table public.customer_notes enable row level security;

do $$
declare r record;
begin
  for r in select policyname, tablename from pg_policies where schemaname = 'public'
           and tablename in ('profiles','products','product_costs','orders','order_costs','expenses','customer_notes')
  loop
    execute format('drop policy %I on public.%I', r.policyname, r.tablename);
  end loop;
end $$;

-- profiles: you see yourself; approved members see approved names (for "registered by");
-- owners see and manage everyone.
create policy profiles_select on public.profiles for select to authenticated
  using (id = auth.uid() or public.is_owner() or (public.is_approved() and status = 'approved'));
create policy profiles_update on public.profiles for update to authenticated
  using (public.is_owner()) with check (public.is_owner());
create policy profiles_delete on public.profiles for delete to authenticated
  using (public.is_owner() and id <> auth.uid());

-- products: team reads, owners edit
create policy products_select on public.products for select to authenticated using (public.is_approved());
create policy products_write  on public.products for all    to authenticated using (public.is_owner()) with check (public.is_owner());
create policy product_costs_all on public.product_costs for all to authenticated using (public.is_owner()) with check (public.is_owner());

-- orders: team reads, adds and updates; only owners delete
create policy orders_select on public.orders for select to authenticated using (public.is_approved());
create policy orders_insert on public.orders for insert to authenticated with check (public.is_approved());
create policy orders_update on public.orders for update to authenticated using (public.is_approved()) with check (public.is_approved());
create policy orders_delete on public.orders for delete to authenticated using (public.is_owner());
create policy order_costs_all on public.order_costs for all to authenticated using (public.is_owner()) with check (public.is_owner());

-- expenses: owners only
create policy expenses_all on public.expenses for all to authenticated using (public.is_owner()) with check (public.is_owner());

-- customer notes: team reads and writes, owners delete
create policy cnotes_select on public.customer_notes for select to authenticated using (public.is_approved());
create policy cnotes_insert on public.customer_notes for insert to authenticated with check (public.is_approved());
create policy cnotes_update on public.customer_notes for update to authenticated using (public.is_approved()) with check (public.is_approved());
create policy cnotes_delete on public.customer_notes for delete to authenticated using (public.is_owner());

-- The anonymous key alone can do nothing.
revoke all on public.profiles, public.products, public.product_costs, public.orders,
              public.order_costs, public.expenses, public.customer_notes from anon;
grant select, insert, update, delete on public.profiles, public.products, public.product_costs, public.orders,
              public.order_costs, public.expenses, public.customer_notes to authenticated;
grant usage, select on sequence public.order_num_seq to authenticated;

-- ---------------------------------------------------------------------
-- 6. Live updates: every open device refreshes when something changes
-- ---------------------------------------------------------------------
do $$
declare t text;
begin
  if exists (select 1 from pg_publication where pubname = 'supabase_realtime') then
    foreach t in array array['profiles','products','product_costs','orders','order_costs','expenses','customer_notes'] loop
      if not exists (select 1 from pg_publication_tables where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = t) then
        execute format('alter publication supabase_realtime add table public.%I', t);
      end if;
    end loop;
  end if;
end $$;
