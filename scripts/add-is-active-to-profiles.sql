-- Add is_active column to profiles table
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS is_active BOOLEAN DEFAULT true;

-- Update RLS policies if necessary to allow admins to read/write this column
-- (Usually admins already have full access to profiles)
