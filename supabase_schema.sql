-- Create a table for trades
create table public.trades (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  symbol text not null,
  type text check (type in ('LONG', 'SHORT')) not null,
  entry_price numeric,
  stop_loss numeric,
  take_profit numeric,
  timeframe text,
  strategy text,
  psychology text,
  notes text,
  pnl numeric,
  date timestamp with time zone default timezone('utc'::text, now()) not null,
  status text check (status in ('OPEN', 'CLOSED')) default 'OPEN',
  user_id uuid references auth.users(id)
);

-- Create a table for journal entries
create table public.journal_entries (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  date date not null,
  title text,
  mood text,
  content text,
  user_id uuid references auth.users(id)
);

-- Enable Row Level Security
alter table public.trades enable row level security;
alter table public.journal_entries enable row level security;

-- Create policies (Allow all for now for simplicity in dev, ideally restrict to auth.uid())
create policy "Enable all access for authenticated users" on public.trades
  for all using (auth.role() = 'authenticated');

create policy "Enable all access for authenticated users" on public.journal_entries
  for all using (auth.role() = 'authenticated');

-- Or if you want to allow anonymous access (for quick testing without auth):
-- create policy "Enable all access for anon" on public.trades for all using (true);
