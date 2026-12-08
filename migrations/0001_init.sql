-- Vibe Motion's backend tables: the approved backend contract's data stores,
-- plus the visitor key the plan's rate limits are counted per. Every row the
-- contract names is here; the extra columns hold what owner-accounts.md says
-- the Studio inbox reads (path + payload) alongside the contract's fields.

CREATE TABLE IF NOT EXISTS shipsite_sessions (
  session_id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  created_at TEXT NOT NULL,
  expires_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_sessions_expires ON shipsite_sessions (expires_at);

CREATE TABLE IF NOT EXISTS shipsite_contact_messages (
  id TEXT PRIMARY KEY,
  path TEXT NOT NULL,
  payload TEXT NOT NULL,
  created_at TEXT NOT NULL,
  name TEXT NOT NULL DEFAULT '',
  email TEXT NOT NULL DEFAULT '',
  message TEXT NOT NULL DEFAULT '',
  subject TEXT NOT NULL DEFAULT '',
  visitor TEXT NOT NULL DEFAULT ''
);
CREATE INDEX IF NOT EXISTS idx_contact_created ON shipsite_contact_messages (created_at);

CREATE TABLE IF NOT EXISTS shipsite_events (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  path TEXT NOT NULL,
  props TEXT NOT NULL,
  occurred_at TEXT NOT NULL,
  sid TEXT NOT NULL DEFAULT '',
  visitor TEXT NOT NULL DEFAULT ''
);
CREATE INDEX IF NOT EXISTS idx_events_occurred ON shipsite_events (occurred_at);
CREATE INDEX IF NOT EXISTS idx_events_name ON shipsite_events (name);
CREATE INDEX IF NOT EXISTS idx_events_visitor ON shipsite_events (visitor, occurred_at);

CREATE TABLE IF NOT EXISTS shipsite_usage (
  user_id TEXT NOT NULL,
  tier_id TEXT NOT NULL,
  period_start TEXT NOT NULL,
  period_end TEXT,
  used INTEGER NOT NULL DEFAULT 0,
  remaining INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (user_id, tier_id, period_start)
);

-- The plans table is authoritative per tier; the pricing page renders it.
-- The free tier has no cloud renders: its clips are made in the visitor's
-- browser, so its cloud allowance is zero until payments connect a paid row.
CREATE TABLE IF NOT EXISTS shipsite_plans (
  tier_id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  allowance INTEGER NOT NULL,
  period TEXT NOT NULL,
  prices TEXT
);

INSERT OR IGNORE INTO shipsite_plans (tier_id, name, allowance, period, prices)
VALUES ('free', 'Free', 0, 'month', NULL);
