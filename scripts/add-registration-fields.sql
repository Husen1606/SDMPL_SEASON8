ALTER TABLE registrations
ADD COLUMN IF NOT EXISTS year text,
ADD COLUMN IF NOT EXISTS department text,
ADD COLUMN IF NOT EXISTS previously_played text,
ADD COLUMN IF NOT EXISTS played_for_team text;
