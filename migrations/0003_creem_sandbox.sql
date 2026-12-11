CREATE TABLE IF NOT EXISTS payment_subscriptions (
  user_id TEXT PRIMARY KEY,
  creem_customer_id TEXT,
  creem_subscription_id TEXT NOT NULL UNIQUE,
  product_id TEXT,
  status TEXT NOT NULL,
  current_period_end TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  FOREIGN KEY (user_id) REFERENCES users(user_id)
);

CREATE TABLE IF NOT EXISTS payment_events (
  event_id TEXT PRIMARY KEY,
  event_type TEXT NOT NULL,
  received_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_payment_subscriptions_creem_customer
  ON payment_subscriptions(creem_customer_id);
