CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  phone VARCHAR(32) UNIQUE,
  name TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS family_members (
  id SERIAL PRIMARY KEY,
  owner_user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  preferred_name TEXT,
  gender VARCHAR(32),
  birth_date DATE,
  death_date DATE,
  birth_place TEXT,
  biography TEXT,
  photo_url TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_family_members_owner_user_id
  ON family_members(owner_user_id);

CREATE TABLE IF NOT EXISTS family_relationships (
  id SERIAL PRIMARY KEY,
  owner_user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  from_member_id INTEGER NOT NULL REFERENCES family_members(id) ON DELETE CASCADE,
  to_member_id INTEGER NOT NULL REFERENCES family_members(id) ON DELETE CASCADE,
  relationship_type VARCHAR(32) NOT NULL,
  notes TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  CONSTRAINT family_relationships_no_self_link CHECK (from_member_id <> to_member_id),
  CONSTRAINT family_relationships_unique_link UNIQUE (from_member_id, to_member_id, relationship_type)
);

CREATE INDEX IF NOT EXISTS idx_family_relationships_owner_user_id
  ON family_relationships(owner_user_id);
