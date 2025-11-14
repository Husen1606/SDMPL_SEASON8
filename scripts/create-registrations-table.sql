create table if not exists registrations (
  id bigint generated always as identity primary key,
  name text not null,
  usn text not null,
  branch text,
  phone text,
  team_name text,
  role text,
  payment_id text,
  order_id text,
  created_at timestamptz default now()
);

-- Create an index on payment_id for faster lookups
create index if not exists idx_registrations_payment_id on registrations(payment_id);
