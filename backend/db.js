const Database = require('better-sqlite3');

const db = new Database('livres.db');

// Table des utilisateurs
db.exec(`
  CREATE TABLE IF NOT EXISTS utilisateurs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT NOT NULL UNIQUE,
    mot_de_passe TEXT NOT NULL
  )
`);

// Table des livres (sans utilisateur_id au départ)
db.exec(`
  CREATE TABLE IF NOT EXISTS livres (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    titre TEXT NOT NULL,
    auteur TEXT NOT NULL,
    statut TEXT NOT NULL,
    utilisateur_id INTEGER,
    FOREIGN KEY (utilisateur_id) REFERENCES utilisateurs(id)
  )
`);

// Migration : ajoute utilisateur_id si la table livres existait déjà sans cette colonne
try {
  db.exec('ALTER TABLE livres ADD COLUMN utilisateur_id INTEGER REFERENCES utilisateurs(id)');
} catch (e) {
  // La colonne existe déjà, on ignore l'erreur
}

module.exports = db;
