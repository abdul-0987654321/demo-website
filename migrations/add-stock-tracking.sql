-- Upgrade migration: add stock tracking columns and order stock triggers

alter table public.products add column if not exists track_stock boolean not null default false;
alter table public.products add column if not exists stock_quantity integer not null default 0;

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
