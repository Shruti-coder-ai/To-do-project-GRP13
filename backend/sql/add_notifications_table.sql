-- Run this in pgAdmin > todo_db > Query Tool
-- Adds the notifications table (safe to run multiple times due to IF NOT EXISTS).
-- Do NOT drop existing users or tasks tables.

CREATE TABLE IF NOT EXISTS notifications (
  id               SERIAL PRIMARY KEY,
  user_id          INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  type             VARCHAR(50) NOT NULL DEFAULT 'TASK_REMINDER',
  title            VARCHAR(200) NOT NULL,
  message          TEXT NOT NULL,
  pending_count    INTEGER DEFAULT 0,
  overdue_count    INTEGER DEFAULT 0,
  is_read          BOOLEAN NOT NULL DEFAULT false,
  sent_by_admin_id INTEGER REFERENCES users(id),
  created_at       TIMESTAMP DEFAULT NOW(),
  updated_at       TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_notifications_user_id ON notifications(user_id);
