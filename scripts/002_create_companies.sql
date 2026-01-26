-- AI Startups (Companies) Table
CREATE TABLE IF NOT EXISTS public.companies (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    description TEXT NOT NULL,
    website TEXT NOT NULL,
    location TEXT,
    logo_url TEXT,
    is_active BOOLEAN DEFAULT FALSE, -- Pending approval by default
    user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.companies ENABLE ROW LEVEL SECURITY;

-- Policies
-- 1. Everyone can view active companies
CREATE POLICY "Enable read access for all users on active companies"
ON public.companies
FOR SELECT
USING (is_active = true);

-- 2. Authenticated users can insert their own startup
CREATE POLICY "Enable insert for authenticated users only"
ON public.companies
FOR INSERT
WITH CHECK (auth.role() = 'authenticated');

-- 3. Admins can do everything
CREATE POLICY "Admins have full access on companies"
ON public.companies
FOR ALL
USING (
  auth.jwt() -> 'user_metadata' ->> 'role' = 'admin'
)
WITH CHECK (
  auth.jwt() -> 'user_metadata' ->> 'role' = 'admin'
);

-- Trigger for updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_companies_updated_at
    BEFORE UPDATE ON public.companies
    FOR EACH ROW
    EXECUTE PROCEDURE update_updated_at_column();
