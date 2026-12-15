CREATE TABLE IF NOT EXISTS waffo_subscriptions (
  user_id TEXT PRIMARY KEY,
  order_id TEXT NOT NULL UNIQUE,
  store_id TEXT NOT NULL,
  mode TEXT NOT NULL CHECK (mode IN ('test', 'prod')),
  product_id TEXT,
  billing_period TEXT,
  status TEXT NOT NULL,
  current_period_end TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  FOREIGN KEY (user_id) REFERENCES users(user_id)
);

CREATE INDEX IF NOT EXISTS idx_waffo_subscriptions_order_scope
  ON waffo_subscriptions(order_id, store_id, mode);

CREATE TABLE IF NOT EXISTS waffo_payment_events (
  mode TEXT NOT NULL CHECK (mode IN ('test', 'prod')),
  store_id TEXT NOT NULL,
  event_type TEXT NOT NULL,
  event_id TEXT NOT NULL,
  user_id TEXT,
  order_id TEXT,
  received_at TEXT NOT NULL,
  PRIMARY KEY (mode, store_id, event_type, event_id),
  FOREIGN KEY (user_id) REFERENCES users(user_id)
);

CREATE INDEX IF NOT EXISTS idx_waffo_events_user
  ON waffo_payment_events(user_id, received_at);
