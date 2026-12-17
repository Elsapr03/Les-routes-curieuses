CREATE TABLE IF NOT EXISTS demandes (
 id TEXT PRIMARY KEY,
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
 offre TEXT NOT NULL CHECK(offre IN ('adaptation','sur-mesure')),
 prenom TEXT NOT NULL,
 email TEXT NOT NULL,
 destination TEXT NOT NULL DEFAULT '',
 reponses TEXT NOT NULL,
 statut TEXT NOT NULL DEFAULT 'nouvelle' CHECK(statut IN ('nouvelle','contactee','devis','acceptee','en-cours','livree','cloturee')),
 montant_centimes INTEGER CHECK(montant_centimes >= 0),
 paiement TEXT NOT NULL DEFAULT 'non-regle' CHECK(paiement IN ('non-regle','acompte','regle')),
 notes TEXT NOT NULL DEFAULT ''
);
CREATE INDEX IF NOT EXISTS demandes_statut ON demandes(statut,created_at);
