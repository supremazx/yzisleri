-- Update the category check constraint to use new Turkish categories
-- Run this in your Supabase SQL editor

-- First, drop the existing constraint
ALTER TABLE jobs DROP CONSTRAINT IF EXISTS jobs_category_check;

-- Add the new constraint with updated categories
ALTER TABLE jobs ADD CONSTRAINT jobs_category_check 
CHECK (category IN ('gorsel', 'teknik', 'metin', 'hesap', 'ses', 'diger'));

-- Optional: Update existing jobs to map old categories to new ones
UPDATE jobs SET category = 'teknik' WHERE category IN ('machine-learning', 'data-science', 'nlp', 'computer-vision', 'robotics', 'engineering');
UPDATE jobs SET category = 'diger' WHERE category IN ('research', 'other');
