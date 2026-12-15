-- Page events: the smallest funnel record for /pricing and the homepage.
-- Never store source_text, emails, or any free-form user text here.
CREATE TABLE IF NOT EXISTS page_events (
  name TEXT NOT NULL,
  path TEXT NOT NULL,
  plan_id TEXT CHECK (plan_id IS NULL OR plan_id IN ('guest_free', 'free', 'pro')),
  surface TEXT,
  anon_session_id TEXT,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_page_events_name_created
  ON page_events(name, created_at);

CREATE INDEX IF NOT EXISTS idx_page_events_session_created
  ON page_events(anon_session_id, created_at);
