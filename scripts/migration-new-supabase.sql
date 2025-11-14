-- Create registrations table for new Supabase project
-- Run this script in your new Supabase project's SQL editor

CREATE TABLE IF NOT EXISTS registrations (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name TEXT NOT NULL,
  usn TEXT NOT NULL,
  phone TEXT NOT NULL,
  year TEXT NOT NULL,
  department TEXT NOT NULL,
  previously_played TEXT NOT NULL,
  played_for_team TEXT,
  payment_id TEXT,
  order_id TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create indexes for faster queries
CREATE INDEX IF NOT EXISTS idx_registrations_created_at ON registrations(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_registrations_usn ON registrations(usn);
CREATE INDEX IF NOT EXISTS idx_registrations_phone ON registrations(phone);

-- Enable Row Level Security (RLS)
ALTER TABLE registrations ENABLE ROW LEVEL SECURITY;

-- Create a policy to allow public inserts (for registration form)
CREATE POLICY "Allow public inserts"
  ON registrations
  FOR INSERT
  WITH CHECK (true);

-- Create a policy to allow authenticated admins to read
CREATE POLICY "Allow authenticated reads"
  ON registrations
  FOR SELECT
  USING (auth.role() = 'authenticated');
