import { useState } from 'react';

const API = import.meta.env.VITE_API_URL;

// onConnexion(token) est appelé par App.jsx pour stocker le token
export default function LoginForm({ onConnexion }) {
  const [onglet, setOnglet] = useState('connexion'); // 'connexion' ou 'inscription'
  const [email, setEmail] = useState('');
  const [motDePasse, setMotDePasse] = useState('');
  const [erreur, setErreur] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setErreur(''); // Réinitialise l'erreur précédente

    // On choisit l'endpoint selon l'onglet actif
    const url = onglet === 'connexion' ? `${API}/auth/login` : `${API}/auth/register`;

    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, mot_de_passe: motDePasse }),
    });

    const data = await res.json();

    if (!res.ok) {
      // Le backend renvoie { erreur: "..." } en cas d'échec
      setErreur(data.erreur || 'Une erreur est survenue');
      return;
    }

    // Succès : on remonte le token à App.jsx
    onConnexion(data.token);
  }

  return (
    <div className="login-container">
      <h1>Mon suivi de lecture</h1>

      {/* Onglets */}
      <div className="onglets">
        <button
          className={`onglet ${onglet === 'connexion' ? 'actif' : ''}`}
          onClick={() => { setOnglet('connexion'); setErreur(''); }}
          type="button"
        >
          Connexion
        </button>
        <button
          className={`onglet ${onglet === 'inscription' ? 'actif' : ''}`}
          onClick={() => { setOnglet('inscription'); setErreur(''); }}
          type="button"
        >
          Inscription
        </button>
      </div>

      {/* Formulaire */}
      <form id="form-login" onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Mot de passe"
          value={motDePasse}
          onChange={(e) => setMotDePasse(e.target.value)}
          required
        />
        {erreur && <p className="erreur">{erreur}</p>}
        <button type="submit">
          {onglet === 'connexion' ? 'Se connecter' : "S'inscrire"}
        </button>
      </form>
    </div>
  );
}
