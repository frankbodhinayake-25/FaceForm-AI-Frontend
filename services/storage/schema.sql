CREATE TABLE IF NOT EXISTS analyses (
  id TEXT PRIMARY KEY,
  created_at TEXT NOT NULL,
  image_uri TEXT NOT NULL,
  face_shape TEXT NOT NULL,
  confidence REAL NOT NULL,
  low_confidence INTEGER NOT NULL,
  response_json TEXT NOT NULL
);
