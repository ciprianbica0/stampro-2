-- Add password_hash to users and provide an RPC for authenticating by username/password
-- 1) add nullable password_hash column (safe for existing rows)
-- 2) create authenticate_user(username, password) -> returns id, username, type on success
-- 3) seed a TestCoffee user with password 'test' (hashed using crypt)

ALTER TABLE public.users
  ADD COLUMN IF NOT EXISTS password_hash text;

-- RPC to authenticate a user against the password_hash (uses pgcrypto.crypt)
CREATE OR REPLACE FUNCTION public.authenticate_user(username text, password text)
RETURNS TABLE(id uuid, username text, type text)
LANGUAGE sql STABLE SECURITY DEFINER
AS $$
  SELECT u.id, u.username, u.type
  FROM public.users u
  WHERE u.username = $1
    AND u.password_hash IS NOT NULL
    AND u.password_hash = extensions.crypt($2, u.password_hash)
  LIMIT 1;
$$;

-- allow anonymous callers to use the RPC (login needs to be public)
GRANT EXECUTE ON FUNCTION public.authenticate_user(text, text) TO anon;

-- seed a test cafe user (only if not present) with password 'test'
INSERT INTO public.users (id, username, type, password_hash, created_at)
SELECT gen_random_uuid(), 'TestCoffee', 'cafe', extensions.crypt('test', extensions.gen_salt('bf')), now()
WHERE NOT EXISTS (SELECT 1 FROM public.users WHERE username = 'TestCoffee');

-- Note: we keep password_hash nullable to avoid breaking existing rows.
-- After manual verification you can backfill and add NOT NULL + RLS constraints.
