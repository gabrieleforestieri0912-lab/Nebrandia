-- Pubblicazione multi-account (Nebrandia 0.5.0)
-- Ogni "gruppo di account" corrisponde a un profilo Ayrshare: dentro un gruppo c'è
-- al massimo un account per piattaforma, quindi più gruppi = più account della stessa piattaforma.

CREATE TABLE IF NOT EXISTS publishing_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  profile_key TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS publishing_profiles_user_idx ON publishing_profiles(user_id);

CREATE TABLE IF NOT EXISTS publications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  text TEXT NOT NULL,
  media_urls TEXT[] NOT NULL DEFAULT '{}',
  targets JSONB NOT NULL DEFAULT '[]',   -- [{ profileId, platform }]
  results JSONB NOT NULL DEFAULT '[]',   -- [{ profileId, platform, status, url?, error? }]
  status TEXT NOT NULL DEFAULT 'pending', -- published | scheduled | partial | failed
  scheduled_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS publications_user_idx ON publications(user_id, created_at DESC);

-- Accesso solo dal server (service role): nessuna policy pubblica.
ALTER TABLE publishing_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE publications ENABLE ROW LEVEL SECURITY;
