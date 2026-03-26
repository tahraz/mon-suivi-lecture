const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const db = require('../db');

const router = express.Router();

// POST /auth/register — créer un compte
router.post('/register', async (req, res) => {
  const { email, mot_de_passe } = req.body;

  if (!email || !mot_de_passe) {
    return res.status(400).json({ erreur: 'email et mot_de_passe sont requis' });
  }

  // Vérifie que l'email n'est pas déjà pris
  const existant = db.prepare('SELECT id FROM utilisateurs WHERE email = ?').get(email);
  if (existant) {
    return res.status(409).json({ erreur: 'Cet email est déjà utilisé' });
  }

  // bcrypt.hash(mot_de_passe, 10) : le "10" est le coût (nombre de rounds de hashage)
  // Plus c'est élevé, plus c'est sécurisé mais lent. 10 est une valeur standard.
  const hash = await bcrypt.hash(mot_de_passe, 10);

  const result = db.prepare(
    'INSERT INTO utilisateurs (email, mot_de_passe) VALUES (?, ?)'
  ).run(email, hash);

  const token = jwt.sign(
    { id: result.lastInsertRowid, email },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );

  res.status(201).json({ token });
});

// POST /auth/login — se connecter
router.post('/login', async (req, res) => {
  const { email, mot_de_passe } = req.body;

  if (!email || !mot_de_passe) {
    return res.status(400).json({ erreur: 'email et mot_de_passe sont requis' });
  }

  const utilisateur = db.prepare('SELECT * FROM utilisateurs WHERE email = ?').get(email);

  // On retourne toujours la même erreur (identifiants invalides) que le problème
  // soit l'email ou le mot de passe — pour ne pas révéler si un email existe
  if (!utilisateur) {
    return res.status(401).json({ erreur: 'Identifiants invalides' });
  }

  // bcrypt.compare compare le mot de passe en clair avec le hash stocké
  const motDePasseValide = await bcrypt.compare(mot_de_passe, utilisateur.mot_de_passe);
  if (!motDePasseValide) {
    return res.status(401).json({ erreur: 'Identifiants invalides' });
  }

  const token = jwt.sign(
    { id: utilisateur.id, email: utilisateur.email },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );

  res.json({ token });
});

module.exports = router;
