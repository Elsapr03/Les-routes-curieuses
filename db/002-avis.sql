CREATE TABLE IF NOT EXISTS avis_voyageurs (
 id TEXT PRIMARY KEY,
 dossier_id TEXT NOT NULL UNIQUE,
 token_hash TEXT NOT NULL UNIQUE,
 expires_at TEXT NOT NULL,
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
 statut TEXT NOT NULL DEFAULT 'invite' CHECK(statut IN ('invite','attente','publie','refuse')),
 pseudo TEXT,
 destination TEXT,
 note INTEGER CHECK(note BETWEEN 1 AND 5),
 commentaire TEXT,
 experience_date TEXT,
 submitted_at TEXT,
 published_at TEXT,
 motif TEXT
);
CREATE INDEX IF NOT EXISTS avis_publication ON avis_voyageurs(statut,published_at);
