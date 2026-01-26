-- Jobs tablosu için aktiflik kontrolü RLS politikaları

-- Mevcut politikaları koruyup, is_active check ekliyoruz.
-- Önceki politikalarınızın adlarını bilmediğim için "Enable" ile başlayan yeni kurallar ekliyorum.
-- Not: Eğer mevcut "Allow users to insert" gibi kurallar varsa onlarla çakışabilir. 
-- En iyisi mevcut kuralları güncellemektir.

-- 1. INSERT: Sadece aktif kullanıcılar iş ilanı ekleyebilir
CREATE POLICY "Only active users can insert jobs"
ON jobs
FOR INSERT
WITH CHECK (
  auth.uid() = employer_id AND 
  EXISTS (
    SELECT 1 FROM profiles 
    WHERE id = auth.uid() AND is_active = true
  )
);

-- 2. UPDATE: Sadece aktif kullanıcılar kendi ilanlarını güncelleyebilir
CREATE POLICY "Only active users can update own jobs"
ON jobs
FOR UPDATE
USING (
  auth.uid() = employer_id AND 
  EXISTS (
    SELECT 1 FROM profiles 
    WHERE id = auth.uid() AND is_active = true
  )
)
WITH CHECK (
  auth.uid() = employer_id AND 
  EXISTS (
    SELECT 1 FROM profiles 
    WHERE id = auth.uid() AND is_active = true
  )
);

-- 3. DELETE: Sadece aktif kullanıcılar ilanlarını silebilir
CREATE POLICY "Only active users can delete own jobs"
ON jobs
FOR DELETE
USING (
  auth.uid() = employer_id AND 
  EXISTS (
    SELECT 1 FROM profiles 
    WHERE id = auth.uid() AND is_active = true
  )
);
