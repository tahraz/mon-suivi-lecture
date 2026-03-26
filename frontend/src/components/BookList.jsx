const LABELS_STATUT = {
  'lu': 'Lu',
  'en-cours': 'En cours',
  'a-lire': 'À lire',
};

export default function BookList({ livres, onSupprimer }) {
  if (livres.length === 0) {
    return <p className="vide">Aucun livre dans la bibliothèque.</p>;
  }

  return (
    <ul className="livre-liste">
      {livres.map((livre) => (
        <li key={livre.id} className="livre">
          <div className="livre-info">
            <span className="titre">{livre.titre}</span>
            <span className="auteur">{livre.auteur}</span>
          </div>
          <div className="livre-actions">
            <span className={`statut ${livre.statut}`}>
              {LABELS_STATUT[livre.statut]}
            </span>
            <button className="btn-supprimer" onClick={() => onSupprimer(livre.id)}>
              Supprimer
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
