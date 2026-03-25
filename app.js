const LIVRES_DEFAUT = [
  { titre: 'Le Comte de Monte-Cristo', auteur: 'Alexandre Dumas', statut: 'lu' },
  { titre: 'Dune', auteur: 'Frank Herbert', statut: 'en-cours' },
  { titre: "L'Étranger", auteur: 'Albert Camus', statut: 'a-lire' },
  { titre: '1984', auteur: 'George Orwell', statut: 'a-lire' },
];

const LABELS_STATUT = {
  'lu': 'Lu',
  'en-cours': 'En cours',
  'a-lire': 'À lire',
};

function chargerLivres() {
  const donnees = localStorage.getItem('livres');
  return donnees ? JSON.parse(donnees) : LIVRES_DEFAUT;
}

function sauvegarderLivres(livres) {
  localStorage.setItem('livres', JSON.stringify(livres));
}

function afficherLivres(livres) {
  const liste = document.getElementById('livre-liste');
  liste.innerHTML = '';

  livres.forEach((livre, index) => {
    const li = document.createElement('li');
    li.className = 'livre';
    li.innerHTML = `
      <div class="livre-info">
        <span class="titre">${livre.titre}</span>
        <span class="auteur">${livre.auteur}</span>
      </div>
      <div class="livre-actions">
        <span class="statut ${livre.statut}">${LABELS_STATUT[livre.statut]}</span>
        <button class="btn-supprimer" data-index="${index}">Supprimer</button>
      </div>
    `;
    liste.appendChild(li);
  });
}

function supprimerLivre(index) {
  const livres = chargerLivres();
  livres.splice(index, 1);
  sauvegarderLivres(livres);
  afficherLivres(livres);
}

document.getElementById('livre-liste').addEventListener('click', (e) => {
  if (e.target.classList.contains('btn-supprimer')) {
    supprimerLivre(Number(e.target.dataset.index));
  }
});

document.getElementById('form-ajout').addEventListener('submit', (e) => {
  e.preventDefault();
  const titre = document.getElementById('input-titre').value.trim();
  const auteur = document.getElementById('input-auteur').value.trim();
  const statut = document.getElementById('input-statut').value;

  const livres = chargerLivres();
  livres.push({ titre, auteur, statut });
  sauvegarderLivres(livres);
  afficherLivres(livres);

  e.target.reset();
});

afficherLivres(chargerLivres());
