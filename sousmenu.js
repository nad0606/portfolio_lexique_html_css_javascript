/* DÉPENDANCES :
   - cartesVisibles, toutesLesCartes, pageActuelle → tableaux/variables de ton catalogue
   - afficherPage() → fonction qui affiche la page courante
   - filtrer(mot, btn) → fonction de filtrage par catégorie
   
   Ces variables et fonctions doivent exister dans ton projet avant d'utiliser ce fichier.
*/
var fermerTimer = null;
 
function ouvrirSousMenu() {
  clearTimeout(fermerTimer);
  var btn = document.querySelector('.cat-btn-has-sub');
  var menu = document.getElementById('insertSousMenu');
  var rect = btn.getBoundingClientRect();
  menu.style.top  = (rect.bottom + 6) + 'px';
  menu.style.left = rect.left + 'px';
  menu.classList.add('ouvert');
}
 
function fermerSousMenuDelai() {
  fermerTimer = setTimeout(function() {
    document.getElementById('insertSousMenu').classList.remove('ouvert');
  }, 200);
}
 
function annulerFermeture() {
  clearTimeout(fermerTimer);
}
 
/* ── Fermer le sous-menu au scroll (1 seul listener) ── */
window.addEventListener('scroll', function() {
  document.getElementById('insertSousMenu').classList.remove('ouvert');
}, { passive: true });
 
var motsThemes = {
  hiver:    ['hiver', 'noël', 'noel', 'banquise', 'bonhomme', 'renne', 'sapin', 'neige'],
  printemps:['printemps', 'fleur', 'oiseau', 'papillon', 'pâques', 'paques', 'lapin', 'jardin', 'saint valentin'],
  ete:      ['été', 'ete', 'garage', 'voiture', 'pompier', 'plage', 'couleur'],
  automne:  ['automne', 'halloween', 'sorcière', 'citrouille', 'écureuil', 'ecureuil', 'gland', 'forêt', 'foret']
};
 
function filtrerInsert(theme, btn) {
  /* Marquer bouton actif dans le sous-menu */
  document.querySelectorAll('.cat-sous-btn').forEach(function(b) { b.classList.remove('actif'); });
  if (btn) btn.classList.add('actif');
 
  /* Marquer le bouton parent comme actif */
  document.querySelectorAll('.cat-btn').forEach(function(b) { b.classList.remove('actif'); });
  document.querySelector('.cat-btn-has-sub').classList.add('actif');
 
  /* Fermer le sous-menu */
  document.getElementById('insertSousMenu').classList.remove('ouvert');
 
  if (theme === 'tous-inserts') {
    filtrer('Insert', null);
    return;
  }
 
  /* ── Filtrer via cartesVisibles + pagination ── */
  var mots = motsThemes[theme] || [];
  cartesVisibles = toutesLesCartes.filter(function(carte) {
    var cat = (carte.dataset.categorie || '').toLowerCase();
    if (!cat.includes('insert')) return false;
    var nomEl = carte.querySelector('.produit-nom');
    var nom = nomEl ? nomEl.textContent.toLowerCase() : '';
    return mots.some(function(m) { return nom.includes(m); });
  });
 
  pageActuelle = 1;
  afficherPage();
}
 
/*
 
HTML ecriture :
 
    <div class="cat-btn-dropdown" id="insertDropdown">
      <button class="cat-btn cat-btn-has-sub" onclick="filtrer('Insert', this)" onmouseenter="ouvrirSousMenu()" onmouseleave="fermerSousMenuDelai()">🧸 Insert bac IKEA ▾</button>
      <div class="cat-sous-menu" id="insertSousMenu" onmouseenter="annulerFermeture()" onmouseleave="fermerSousMenuDelai()">
        <button class="cat-sous-btn" onclick="filtrerInsert('hiver', this)">❄️ Hiver</button>
        <button class="cat-sous-btn" onclick="filtrerInsert('printemps', this)">🌸 Printemps</button>
        <button class="cat-sous-btn" onclick="filtrerInsert('ete', this)">☀️ Été</button>
        <button class="cat-sous-btn" onclick="filtrerInsert('automne', this)">🍂 Automne</button>
        <button class="cat-sous-btn" onclick="filtrerInsert('tous-inserts', this)">✨ Tous les inserts</button>
      </div>
    </div>
 
CSS ecriture :
 
.cat-btn-dropdown {
  position: relative;
  display: inline-flex;
  flex-shrink: 0;
}
.cat-btn-has-sub {
  padding-right: 10px;
}
.cat-sous-menu {
  display: none;
  position: fixed;
  top: calc(100% + 6px);
  left: 0;
  background: #fff;
  border: 2px solid #e8cce8;
  border-radius: 14px;
  padding: 8px;
   z-index: 9999;
  box-shadow: 0 6px 20px rgba(180,80,180,0.15);
  min-width: 180px;
  flex-direction: column;
  gap: 4px;
}
.cat-sous-menu.ouvert {
  display: flex;
}
.cat-sous-btn {
  background: none;
  border: none;
  border-radius: 10px;
  padding: 8px 14px;
  font-size: 0.82rem;
  cursor: pointer;
  text-align: left;
  white-space: nowrap;
  color: #4A2060;
  font-weight: 500;
  transition: background 0.15s;
}
.cat-sous-btn:hover, .cat-sous-btn.actif {
  background: #f3e6ff;
  color: #7b2fa0;
}
 
*/