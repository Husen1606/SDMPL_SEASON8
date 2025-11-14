-- Adding image field and missing columns to registrations table
ALTER TABLE registrations
ADD COLUMN IF NOT EXISTS player_image TEXT,
ADD COLUMN IF NOT EXISTS year TEXT,
ADD COLUMN IF NOT EXISTS department TEXT,
ADD COLUMN IF NOT EXISTS previously_played TEXT,
ADD COLUMN IF NOT EXISTS played_for_team TEXT;
