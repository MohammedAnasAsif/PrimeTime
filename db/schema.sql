PRAGMA foreign_keys = ON;
CREATE TABLE IF NOT EXISTS accounts (
 id TEXT PRIMARY KEY,
 identity_subject TEXT NOT NULL UNIQUE,
 created_at INTEGER NOT NULL DEFAULT (unixepoch())
);
CREATE TABLE IF NOT EXISTS profiles (
 id TEXT PRIMARY KEY,
 account_id TEXT NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
 name TEXT NOT NULL CHECK(length(name) BETWEEN 1 AND 30)
);
CREATE TABLE IF NOT EXISTS watchlist (
 profile_id TEXT NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
 title_key TEXT NOT NULL,
 created_at INTEGER NOT NULL DEFAULT (unixepoch()),
 PRIMARY KEY(profile_id,title_key)
);
CREATE TABLE IF NOT EXISTS viewing_progress (
 profile_id TEXT NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
 video_key TEXT NOT NULL,
 seconds REAL NOT NULL CHECK(seconds >= 0),
 duration REAL NOT NULL CHECK(duration > 0 AND seconds <= duration),
 updated_at INTEGER NOT NULL DEFAULT (unixepoch()),
 PRIMARY KEY(profile_id,video_key)
);
