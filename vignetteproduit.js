 
 /* ── Construire une vignette produit ──
   DÉPENDANCES :
   - une fonction initSlideshow(carteEl, imgs, pointsCont) pour le défilement images au survol
 
   Exemple minimal :
   function initSlideshow(carteEl, imgs, pointsCont) {
     var idx = 0;
     var timer = null;
     carteEl.addEventListener('mouseenter', function() {
       timer = setInterval(function() {
         imgs[idx].classList.remove('visible');
         idx = (idx + 1) % imgs.length;
         imgs[idx].classList.add('visible');
       }, 900);
     });
     carteEl.addEventListener('mouseleave', function() {
       clearInterval(timer);
       imgs.forEach(function(img, i) { img.classList.toggle('visible', i === 0); });
       idx = 0;
     });
   }
*/

/* ── Construire une vignette ── */
function creerCarte(produit) {
  var carte = document.createElement('div');
  carte.className = 'produit-carte';
  carte.dataset.categorie = produit.categorie;
  carte.dataset.id = produit.id;
  carte.onclick = function() { window.location = 'ficheproduit.html?id=' + produit.id; };
 
  /* Zone image */
  var wrap = document.createElement('div');
  wrap.className = 'produit-img-wrap';
 
  produit.images.forEach(function(src, i) {
    var img = document.createElement('img');
    img.src = src;
    img.alt = 'photo ' + (i + 1);
    if (i === 0) img.classList.add('visible');
    wrap.appendChild(img);
  });
 
  var points = document.createElement('div');
  points.className = 'produit-points';
  wrap.appendChild(points);
 
  /* Badge bestseller coin haut gauche */
  if (produit.bestseller) {
    var bsBadge = document.createElement('div');
    bsBadge.className = 'produit-bestseller';
    bsBadge.textContent = '🔥 Meilleures ventes';
    wrap.appendChild(bsBadge);
  }
 
  carte.appendChild(wrap);
 
  /* Infos */
  var infos = document.createElement('div');
  infos.className = 'produit-infos';
 
  var cat = document.createElement('div');
  cat.className = 'produit-cat';
  cat.textContent = produit.categorie;
 
  var nom = document.createElement('div');
  nom.className = 'produit-nom';
  nom.textContent = produit.nom;
 
  var badge = document.createElement('span');
  badge.className = 'produit-badge';
  badge.textContent = '⏱ ' + produit.delai;
 
  var prix = document.createElement('div');
  prix.className = 'produit-prix';
  prix.textContent = (produit.prixUnitaire ? 'dès ' : '') + produit.prix + ' €';
 
  infos.appendChild(cat);
  infos.appendChild(nom);
  infos.appendChild(badge);
 
  /* Badge stock faible */
  if (produit.stock !== undefined && produit.stock <= 5) {
    var stockBadge = document.createElement('span');
    stockBadge.className = 'produit-stock-faible';
    stockBadge.textContent = produit.stock === 0
      ? '❌ Rupture de stock'
      : '⚠️ Stock faible — reste ' + produit.stock;
    infos.appendChild(stockBadge);
  }
 
  infos.appendChild(prix);
  carte.appendChild(infos);
 
  /* Lancer le slideshow */
  var imgs = wrap.querySelectorAll('img');
  if (imgs.length > 1) initSlideshow(carte, Array.from(imgs), points);
 
  return carte;
}
 /* 

 HTML ecriture :

 <div class="produits-grille" id="produitsGrille"></div>
 
 CSS ecriture :
 
 vignette produits
     .produits-grille { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 20px; max-width: 800px; margin:auto; margin-bottom: 20px; }

    .produit-carte {
      background: #fff; border-radius: 18px; overflow: hidden;
      box-shadow: 0 4px 16px rgba(180,80,180,0.10);
      transition: transform 0.3s, box-shadow 0.3s;
      cursor: pointer; text-decoration: none; color: inherit;
      display: flex; flex-direction: column; position: relative;
    }
    .produit-carte:hover { transform: translateY(-6px); box-shadow: 0 12px 28px rgba(180,80,180,0.20); }

    .produit-img-wrap { overflow: hidden; position: relative; height: 210px; }
    .produit-img-wrap img {
      position: absolute; top: 0; left: 0;
      width: 100%; height: 100%; object-fit: cover;
      opacity: 0; transition: opacity 0.5s ease;
    }
    .produit-img-wrap img.visible { opacity: 1; }

    .produit-points {
      position: absolute; bottom: 8px; left: 50%; transform: translateX(-50%);
      display: flex; gap: 5px; z-index: 3;
    }
    .produit-point {
      width: 6px; height: 6px; border-radius: 50%;
      background: rgba(255,255,255,0.5); transition: background 0.3s;
    }
    .produit-point.actif { background: #E365C1; }

    .produit-infos { padding: 14px 16px; flex: 1; display: flex; flex-direction: column; gap: 6px; }
    .produit-nom { font-family: "Pacifico", cursive; color: #E365C1; font-size: 16px; line-height: 1.3; }
    .produit-cat { font-size: 13px; color: #8f8e8e; }
    .produit-badge {
      display: inline-block; background: #CCE8CC; color: #555;
      font-size: 13px; border-radius: 10px; padding: 2px 8px; width: fit-content;
    }

    .produit-prix { font-family: "Pacifico", cursive; color: #c04ab0; font-size: 1.05rem; }

     Ligne quantité + bouton 
    .produit-bas {
      display: flex; align-items: center; justify-content: space-between;
      margin-top: auto; padding-top: 10px; gap: 8px;
    }

     +/- quantité 
    .produit-qte {
      display: flex; align-items: center;
      border: 2px solid #e8cce8; border-radius: 20px; overflow: hidden;
      flex-shrink: 0;
    }
    .produit-qte button {
      background: none; border: none; width: 30px; height: 30px;
      font-size: 1.1rem; cursor: pointer; color: #c04ab0; font-weight: bold;
      display: flex; align-items: center; justify-content: center;
      transition: background 0.2s;
    }
    .produit-qte button:hover { background: #fdf0fb; }
    .produit-qte span {
      min-width: 26px; text-align: center;
      font-size: 0.85rem; font-weight: bold; color: #555;
    }

    .fiche-stock-faible {
      display: inline-flex; align-items: center; gap: 6px;
      background: #fff3cd; color: #6e5405; border: 1px solid #ffc107;
      border-radius: 20px; padding: 6px 14px; font-family: Arial, sans-serif;
      font-size: 0.78rem; font-weight: bold; margin-bottom: 12px;
    }

      .produit-stock-faible {
      display: inline-block; background: #fff3cd; color: #6e5405;
      border: 1px solid #ffc107; font-size: 0.68rem; font-family: Arial, sans-serif;
      border-radius: 10px; padding: 3px 10px; width: fit-content; font-weight: bold;
    }

    */