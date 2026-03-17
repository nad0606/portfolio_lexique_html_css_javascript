/* Grille meilleures ventes
   DÉPENDANCES :
   - un tableau produits[] avec une propriété bestseller: true sur les produits à afficher
   - un observer (IntersectionObserver) pour les animations d'apparition au scroll
 
   Exemple minimal :
   var produits = [
     { id: 1, nom: "Produit A", categorie: "Bois", prix: "12,00", images: ["photo.webp"], bestseller: true }
   ];
   var observer = new IntersectionObserver(function(entries) {
     entries.forEach(function(e) { if (e.isIntersecting) e.target.classList.add('visible'); });
   });
 
   - HTML : <div class="bestsellers-grille" id="bestsellerGrille"></div>
*/
/* ── Meilleures ventes ── */
(function() {
  var grille = document.getElementById('bestsellerGrille');
  if (!grille || typeof produits === 'undefined') return;
  var bs = produits.filter(function(p) { return p.bestseller; });
  if (bs.length === 0) bs = produits.slice(0, 3);
  bs.forEach(function(p) {
    var a = document.createElement('a');
    a.href = 'ficheproduit.html?id=' + p.id;
    a.className = 'bs-carte apparition';
    a.innerHTML =
      '<div class="bs-img"><img src="' + p.images[0] + '" alt="' + p.nom + '"></div>' +
      '<div class="bs-infos">' +
        '<div class="bs-cat">' + p.categorie + '</div>' +
        '<div class="bs-nom">' + p.nom + '</div>' +
        '<div class="bs-prix">' + (p.prixUnitaire ? 'dès ' : '') + p.prix + ' €</div>' +
      '</div>';
     grille.appendChild(a);
  });
  grille.querySelectorAll('.bs-carte').forEach(function(el) {
    observer.observe(el);
  });
})();
 
/* 
 
CSS ecriture :
 
.home-bestsellers { padding: 60px 20px;  background:linear-gradient(135deg, #fafcf8, #ccedc3)}
.bestsellers-grille { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 24px; max-width: 900px; margin: 0 auto 36px; }
.bs-carte { 
  text-decoration: none; color: inherit; border-radius: 18px; overflow: hidden;
  background: #fdf6ff; box-shadow: 0 4px 16px rgba(180,80,180,0.1);
  transition: transform 0.3s, box-shadow 0.3s; display: flex; flex-direction: column;
}
.bs-carte:hover { transform: translateY(-6px); box-shadow: 0 12px 28px rgba(180,80,180,0.2); }
.bs-img { height: 200px; overflow: hidden; }
.bs-img img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.4s; }
.bs-carte:hover .bs-img img { transform: scale(1.06); }
.bs-infos { padding: 14px 16px; }
.bs-cat { font-size: 0.7rem; color: #bbb; font-family: Arial, sans-serif; margin-bottom: 4px; }
.bs-nom { font-family: "Pacifico", cursive; color: #E365C1; font-size: 0.85rem; line-height: 1.3; margin-bottom: 8px; }
.bs-prix { font-family: "Pacifico", cursive; color: #c04ab0; font-size: 1rem; }
.home-voir-plus { text-align: center; }
 
 
HTML ecriture :
 
<section class="home-bestsellers">
  <div class="home-section-titre apparition"><h3>🔥 Meilleures ventes</h3><p>Les créations que nos clients adorent</p></div>
  <div class="bestsellers-grille " id="bestsellerGrille"></div>
  <div class="home-voir-plus apparition"><a href="catalogueemma.html" class="hero-btn-principal">Voir tout le catalogue ✨</a></div>
</section>
 
*/