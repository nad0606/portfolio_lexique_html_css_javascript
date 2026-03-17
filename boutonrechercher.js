 /*  Recherche produits 
   DÉPENDANCES 
   - JS produits    → produits/* JS ecriture :*/

/* Fonction appelée depuis le formulaire sur toutes les pages */
function rechercherProduits(event, form) {
  event.preventDefault();
  var q = form.querySelector('input[name="q"]').value.trim();
  if (!q) return;
  window.location = 'catalogueemma.html?q=' + encodeURIComponent(q);
}

/* ── Sur la page catalogue : lire le paramètre q et filtrer ── */
document.addEventListener('DOMContentLoaded', function() {
  var params = new URLSearchParams(window.location.search);
  var q = params.get('q');
  if (!q || typeof toutesLesCartes === 'undefined' || typeof produits === 'undefined') return;

  q = q.toLowerCase().trim();

  /* Afficher le mot recherché */
  var titreEl = document.querySelector('.catalogue-titre');
  if (titreEl) titreEl.textContent = '🔍 Résultats pour "' + params.get('q') + '"';
  var sousEl = document.querySelector('.catalogue-sous');
  if (sousEl) sousEl.textContent = '';

  /* Désactiver les boutons filtres */
  document.querySelectorAll('.cat-btn').forEach(function(b) { b.classList.remove('actif'); });

  var nbResultats = 0;

  toutesLesCartes.forEach(function(carte) {
    var produit = produits.find(function(p) { return p.id === parseInt(carte.dataset.id); });
    if (!produit) { carte.style.display = 'none'; return; }

    var texte = [
      produit.nom || '',
      produit.categorie || '',
      produit.description || '',
      produit.materiaux || '',
      (produit.variations || []).map(function(v) {
        return v.nom + ' ' + (v.options || []).join(' ');
      }).join(' ')
    ].join(' ').toLowerCase().replace(/<[^>]*>/g, ' ');

    if (texte.includes(q)) {
      carte.style.display = '';
      nbResultats++;
    } else {
      carte.style.display = 'none';
    }
  });

  if (nbResultats === 0) {
    var grille = document.getElementById('produitsGrille');
    if (grille) {
      grille.innerHTML = '<div style="padding:20px;font-family:Pacifico,cursive;color:#c9a0c4;font-size:1.6rem;">' +
        '😔 Aucun produit trouvé pour "' + params.get('q') + '"<br>' +
        '<a href="catalogueemma.html" style="color:#E365C1;font-size:1.2rem;margin-top:12px;display:inline-block;">← Voir tous les produits</a>' +
        '</div>';
    }
  }
});

/*  
 HTML ecriture :
 <form class="boutonrecherche" onsubmit="rechercherProduits(event, this)">
  <input type="text" name="q" placeholder="Rechercher..." required>
  <button type="submit">🔍</button>
</form>

CSS ecriture :

.boutonrecherche {   
  display:flex;
  margin: 20px auto;
  justify-content: center;
  align-items: center;
   width: auto;
}

.boutonrecherche input {

  padding: 10px;
  width: 250px;
  border: 3px solid #CCE8CC;
  border-radius: 25px 0 0 25px;
  outline: none;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2); 
  font-family: "Pacifico", cursive;
  color: #E365C1;
  font-weight: bold;
}

.boutonrecherche button {
  padding: 10px 15px;
  border: none;
  background-color: #CCE8CC;
  color: white;
  border-radius: 0 25px 25px 0;
  cursor: pointer;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2); 
  font-family: "Pacifico", cursive;
}

.boutonrecherche button:hover {
  background-color: #e2b6cf;
}


*/

