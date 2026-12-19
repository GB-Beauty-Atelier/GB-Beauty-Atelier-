-- GB Beauty Atelier: eseguire in Supabase > SQL Editor > Run
create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  service_id text not null,
  service_name text not null,
  duration int not null,
  price numeric not null default 0,
  date date not null,
  start_min int not null,
  customer_name text not null,
  customer_phone text not null,
  status text not null default 'pending_whatsapp' check (status in ('pending_whatsapp','confirmed')),
  created_at timestamptz not null default now()
);
create index if not exists bookings_date_idx on public.bookings(date);
create table if not exists public.day_overrides (
  date date primary key,
  windows jsonb not null default '[]'::jsonb
);
-- Sicurezza: nessuna lettura/scrittura pubblica; l'app usa la service role key lato server.
alter table public.bookings enable row level security;
alter table public.day_overrides enable row level security;
