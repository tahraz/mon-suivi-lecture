import { useState, useEffect } from 'react';
import BookList from './components/BookList';
import BookForm from './components/BookForm';
import LoginForm from './components/LoginForm';

const API = import.meta.env.VITE_API_URL;

export default function App() {
  // token === null signifie que l'utilisateur n'est pas connecté
  const [token, setToken] = useState(null);
  const [livres, setLivres] = useState([]);

  // Charge les livres dès que le token est disponible
  useEffect(() => {
    if (!token) return; // Pas de token → on ne fait rien

    fetch(`${API}/books`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then(setLivres);
  }, [token]); // Se relance à chaque changement de token

  async function ajouterLivre(livre) {
    const res = await fetch(`${API}/books`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(livre),
    });
    const nouveau = await res.json();
    setLivres([...livres, nouveau]);
  }

  async function supprimerLivre(id) {
    await fetch(`${API}/books/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    setLivres(livres.filter((livre) => livre.id !== id));
  }

  function seDeconnecter() {
    setToken(null);  // Efface le token
    setLivres([]);   // Vide la liste (ne pas laisser les données visibles)
  }

  // Si pas de token : afficher le formulaire de connexion
  if (!token) {
    return <LoginForm onConnexion={setToken} />;
  }

  // Sinon : afficher la bibliothèque
  return (
    <div>
      <div className="entete">
        <h1>Ma bibliothèque</h1>
        <button className="btn-deconnexion" onClick={seDeconnecter}>
          Se déconnecter
        </button>
      </div>
      <BookForm onAjouter={ajouterLivre} />
      <BookList livres={livres} onSupprimer={supprimerLivre} />
    </div>
  );
}
