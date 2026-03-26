const jwt = require('jsonwebtoken');

// Ce middleware vérifie que la requête contient un JWT valide.
// Il est utilisé comme "gardien" devant les routes protégées.
function verifierToken(req, res, next) {
  // Le client doit envoyer : Authorization: Bearer <token>
  const authHeader = req.headers['authorization'];

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ erreur: 'Token manquant' });
  }

  // On extrait le token après "Bearer "
  const token = authHeader.slice(7);

  try {
    // jwt.verify vérifie la signature et la date d'expiration
    const payload = jwt.verify(token, process.env.JWT_SECRET);

    // On attache les infos de l'utilisateur à la requête pour les routes suivantes
    req.utilisateur = { id: payload.id, email: payload.email };

    next(); // Tout est bon, on passe à la route
  } catch (e) {
    return res.status(401).json({ erreur: 'Token invalide ou expiré' });
  }
}

module.exports = verifierToken;
