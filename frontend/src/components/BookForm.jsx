import { useState } from 'react';

export default function BookForm({ onAjouter }) {
  const [titre, setTitre] = useState('');
  const [auteur, setAuteur] = useState('');
  const [statut, setStatut] = useState('a-lire');

  function handleSubmit(e) {
    e.preventDefault();
    onAjouter({ titre, auteur, statut });
    setTitre('');
    setAuteur('');
    setStatut('a-lire');
  }

  return (
    <form id="form-ajout" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Titre"
        value={titre}
        onChange={(e) => setTitre(e.target.value)}
        required
      />
      <input
        type="text"
        placeholder="Auteur"
        value={auteur}
        onChange={(e) => setAuteur(e.target.value)}
        required
      />
      <select value={statut} onChange={(e) => setStatut(e.target.value)}>
        <option value="a-lire">À lire</option>
        <option value="en-cours">En cours</option>
        <option value="lu">Lu</option>
      </select>
      <button type="submit">Ajouter</button>
    </form>
  );
}
