require('dotenv').config();
const express = require('express');
const cors = require('cors');
const db = require('./db');
const authRoutes = require('./routes/auth');
const verifierToken = require('./middleware/auth');

const app = express();
const PORT = process.env.PORT || 3001;
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:5173';

app.use(cors({ origin: FRONTEND_URL }));
app.use(express.json());

// Routes publiques (pas besoin d'être connecté)
app.use('/auth', authRoutes);

// Routes protégées — verifierToken est appelé avant chaque handler
app.get('/books', verifierToken, (req, res) => {
  // On récupère uniquement les livres de l'utilisateur connecté
  const livres = db.prepare(
    'SELECT * FROM livres WHERE utilisateur_id = ?'
  ).all(req.utilisateur.id);
  res.json(livres);
});

app.post('/books', verifierToken, (req, res) => {
  const { titre, auteur, statut } = req.body;
  if (!titre || !auteur || !statut) {
    return res.status(400).json({ erreur: 'titre, auteur et statut sont requis' });
  }
  const result = db.prepare(
    'INSERT INTO livres (titre, auteur, statut, utilisateur_id) VALUES (?, ?, ?, ?)'
  ).run(titre, auteur, statut, req.utilisateur.id);
  res.status(201).json({ id: result.lastInsertRowid, titre, auteur, statut });
});

app.delete('/books/:id', verifierToken, (req, res) => {
  const id = Number(req.params.id);
  // On vérifie que le livre appartient bien à l'utilisateur connecté
  const livre = db.prepare(
    'SELECT * FROM livres WHERE id = ? AND utilisateur_id = ?'
  ).get(id, req.utilisateur.id);
  if (!livre) {
    return res.status(404).json({ erreur: 'Livre introuvable' });
  }
  db.prepare('DELETE FROM livres WHERE id = ?').run(id);
  res.json(livre);
});

app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});
