-- Admin update policy (JWT Metadata kullanarak)
-- Bu politika, auth.users metadata'sında role='admin' olan kullanıcıların
-- 'profiles' tablosunda güncelleme yapmasına izin verir.

CREATE POLICY "Enable update for admins"
ON profiles
FOR UPDATE
USING (
  auth.jwt() -> 'user_metadata' ->> 'role' = 'admin'
)
WITH CHECK (
  auth.jwt() -> 'user_metadata' ->> 'role' = 'admin'
);

-- Not: Eğer "Profiles" tablosunda 'role' kolonu yoksa, SQL Editor'de hata almanız normaldir.
-- Yukarıdaki sürüm tablodaki kolona değil, oturum açmış kullanıcının yetkisine bakar.
