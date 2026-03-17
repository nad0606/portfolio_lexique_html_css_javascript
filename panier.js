

/*fonction du panier */

  function getPanier() {
    return JSON.parse(localStorage.getItem('panier') || '[]');
  }
  function savePanier(p) {
    localStorage.setItem('panier', JSON.stringify(p));
  }
  function fmt(n) {
    return n.toFixed(2).replace('.', ',') + ' €';
  }
  function toast(msg) {
    var t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    setTimeout(function() { t.classList.remove('show'); }, 2800);
  }
  function majBadge() {
    var p = getPanier();
    var total = p.reduce(function(s, a) { return s + a.quantite; }, 0);
    document.getElementById('badgeMenu').textContent = total;
  }
  function rendrePanier() {
    var panier = getPanier();
    var conteneur = document.getElementById('panierContenu');
    var recap = document.getElementById('panierRecap');
    if (panier.length === 0) {
      conteneur.innerHTML = '<div class="paniervide"><span class="videicon">🛒</span>Ton panier est vide...<br><a href="index.html" style="color:#E365C1;font-family:Pacifico,cursive;font-size:0.9rem;margin-top:12px;display:inline-block;">Découvrir nos produits ✨</a></div>';
      recap.style.display = 'none';
      majBadge();
      return;
    }
    var sous = 0;
    var html = '<div class="panierliste">';
    panier.forEach(function(article, i) {
      var prixLigne = article.prix * article.quantite;
      sous += prixLigne;
      html += '<div class="panierarticle">';
      html += '<img src="' + article.image + '" alt="' + article.nom + '">';
      html += '<div class="panierinfo"><div class="paniernom">' + article.nom + '</div><div class="panierprixunit">' + fmt(article.prix) + ' / unité</div></div>';
      html += '<div class="qtecontrole"><button onclick="changerQte(' + i + ',-1)">−</button><span class="qte-val">' + article.quantite + '</span><button onclick="changerQte(' + i + ',1)">+</button></div>';
      html += '<div class="prixligne">' + fmt(prixLigne) + '</div>';
      html += '<button class="btnsupprimer" onclick="supprimer(' + i + ')" title="Supprimer">🗑️</button>';
      html += '</div>';
    });
    html += '</div>';
    conteneur.innerHTML = html;
    var livNum = sous >= 50 ? 0 : 5.50;
    document.getElementById('sousTotal').textContent = fmt(sous);
    document.getElementById('livraison').textContent = livNum === 0 ? 'Livraison gratuite 🎉' : fmt(livNum);
    document.getElementById('totalFinal').textContent = fmt(sous + livNum);
    recap.style.display = 'block';
    majBadge();
  }
  function changerQte(i, delta) {
    var p = getPanier();
    var nouvelleQte = p[i].quantite + delta;

    if (nouvelleQte <= 0) {
      p.splice(i, 1);
      toast('Article retiré du panier 🗑️');
    } else {
      /* Vérification stock */
      var produitData = typeof produits !== 'undefined'
        ? produits.find(function(pr) { return pr.nom === p[i].nom; })
        : null;
      if (produitData && produitData.stock !== undefined && nouvelleQte > produitData.stock) {
        toast('⚠️ Stock insuffisant — maximum ' + produitData.stock + ' disponible' + (produitData.stock > 1 ? 's' : '') + '.');
        return;
      }
      p[i].quantite = nouvelleQte;
    }

    savePanier(p); rendrePanier();
  }
  function supprimer(i) {
    var p = getPanier();
    var nom = p[i].nom;
    p.splice(i, 1);
    savePanier(p); rendrePanier();
    toast('"' + nom + '" retiré du panier 🗑️');
  }
  function commander() {
    toast('Merci pour ta commande ! 🎉 On te contacte bientôt ✨');
    setTimeout(function() { savePanier([]); rendrePanier(); }, 2000);
  }
  rendrePanier();
  
  
  function majBadge() { /*fonction panier pour afficher la quantité d'article*/
    var p = JSON.parse(localStorage.getItem('panier') || '[]');
    var total = p.reduce(function(s, a) { return s + a.quantite; }, 0);
    document.getElementById('badgeMenu').textContent = total;
  }
  majBadge();


 /* 

   HTML ecriture page panier :

<div class="panierpage">
  <h2 class="paniertitre">🛒 Mon Panier</h2>
  <div id="panierContenu"></div>
  <div class="panierrecap" id="panierRecap" style="display:none">
    <div class="recapligne"><span>Sous-total</span><span id="sousTotal">0,00 €</span></div>
    <div class="recapligne"><span>Livraison</span><span id="livraison">—</span></div>
    <div class="recaptotal"><span>Total</span><span id="totalFinal">0,00 €</span></div>
    <div class="panieractions">
      <a href="index.html" class="btncontinuer">← Continuer mes achats</a>
      <button class="btncommander" onclick="commander()">Passer commande ✨</button>
    </div>
  </div>
</div>
 
 CSS ecriture page panier

.boutonpanier {
      background-color: white;
      position: relative;
    }

    .boutonpanier:hover { 
      background-color: #e2b6cf; 
    }

    .badgepanier {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background: #E365C1;
      color: white;
      border-radius: 50%;
      width: 20px;
      height: 20px;
      font-size: 0.7rem;
      font-family: Arial, sans-serif;
      font-weight: bold;
      margin-left: 4px;
      vertical-align: middle;
    }

    

    .panierpage { 
      max-width: 820px; 
      margin: 40px auto; 
      padding: 0 20px 60px; 
    }

    .paniertitre { 
      font-family: "Pacifico", cursive; 
      color: #E365C1; 
      font-size: 1.8rem; 
      text-align: center; 
      margin-bottom: 30px; 
    }

    .paniervide { 
      text-align: center; 
      padding: 60px 20px; 
      color: #4a2060; 
      font-family: "Pacifico", cursive; 
      font-size: 1rem; 
    }

    .paniervide .videicon { 
      font-size: 3.5rem; 
      display: block; 
      margin-bottom: 14px; 
    }

    .panierliste { 
      display: flex; 
      flex-direction: column; 
      gap: 14px; 
    }

    .panierarticle { 
      display: flex; 
      align-items: center; 
      gap: 16px; 
      background: #fff; 
      border-radius: 16px; 
      padding: 14px 18px; 
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1); 
      transition: box-shadow 0.3s; 
    }

    .panierarticle:hover { 
      box-shadow: 0 8px 28px rgba(0, 0, 0, 0.18); 
    }

    .panierarticle img { 
      width: 80px; height: 80px; 
      object-fit: cover; 
      border-radius: 10px; 
      border: 2px solid #CCE8CC; 
      flex-shrink: 0; 
    }

    .panierinfo { 
      flex: 1; 
    }

    .paniernom { 
      font-family: "Pacifico", cursive; 
      color: #E365C1; font-size: 1rem; 
      margin-bottom: 4px; 
    }

    .panierprixunit { 
      font-size: 0.8rem; 
      color: #aaa; 
      font-family: Arial, sans-serif; 
    }

    .qtecontrole { 
      display: flex; 
      align-items: center; 
      gap: 10px; 
      color: #E365C1;
      font-weight: bold;
    }

    .qtecontrole button { 
      width: 30px; 
      height: 30px; 
      border: none; 
      border-radius: 50%; 
      background: #CCE8CC; 
      color: #E365C1; 
      font-size: 1.1rem; 
      cursor: pointer; 
      display: flex; 
      align-items: center; 
      justify-content: center; 
      transition: background 0.2s;
     }

    .qtecontrole button:hover { 
      background: #e2b6cf; 
      color: #fff; 
    }

    .qteval { 
      font-family: "Pacifico", cursive; 
      color: #E365C1; 
      font-size: 1rem; 
      min-width: 24px; 
      text-align: center; 
    }

    .prixligne { 
      font-family: "Pacifico", cursive; 
      color: #E365C1; 
      font-size: 1rem; 
      min-width: 70px; 
      text-align: right; 
    }

    .btnsupprimer { 
      background: none; 
      border: none; 
      cursor: pointer; 
      font-size: 1.3rem; 
      color: #e0b0d0; 
      transition: color 0.2s, transform 0.2s; 
      padding: 4px;
     }

    .btnsupprimer:hover { 
      color: #e04090; 
      transform: scale(1.2);
     }

    .panierrecap { 
      background: #fff; 
      border-radius: 16px; 
      padding: 20px 24px; 
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1); 
      margin-top: 24px; 
    }

    .recapligne { 
      display: flex; 
      justify-content: space-between; 
      font-family: Arial, sans-serif; 
      font-size: 0.9rem; 
      color: #7b7b7b; 
      margin-bottom: 8px; 
    }

    .recaptotal { 
      display: flex; 
      justify-content: space-between; 
      font-family: "Pacifico", cursive; 
      font-size: 1.3rem; 
      color: #E365C1; 
      margin-top: 12px; 
      padding-top: 12px; 
      border-top: 2px solid #CCE8CC; 
    }

    .panieractions { 
      display: flex; 
      gap: 14px; 
      margin-top: 20px; 
      flex-wrap: wrap; 
    }

    .btncontinuer { 
      flex: 1; 
      padding: 14px 20px; 
      border: 3px solid #CCE8CC; 
      background: #fff; 
      color: #E365C1; 
      font-family: "Pacifico", cursive; 
      font-size: 0.85rem; 
      border-radius: 25px; 
      cursor: pointer; 
      transition: all 0.3s; 
      text-align: center; 
      text-decoration: none;
       display: flex; 
       align-items: center; 
       justify-content: center; 
       font-weight: bold;
        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3); 
      }

    .btncontinuer:hover { 
      background: #f0fbf0; 
    }

    .btncommander { 
      flex: 2; 
      padding: 14px 20px; 
      border: none; 
      background: linear-gradient(135deg, #CCE8CC, #c04ab0); 
      color: #fff; 
      font-family: "Pacifico", cursive; 
      font-size: 1rem; 
      border-radius: 25px; 
      cursor: pointer; 
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3); 
      transition: all 0.3s; 
      font-weight: bold;
    }

    .btncommander:hover { 
      transform: translateY(-2px); 
      box-shadow: 0 8px 24px rgba(200,80,180,0.4);
     }

   


     */






  /* Mini panier page ouverture droite */
  function getPanier()      { return JSON.parse(localStorage.getItem('panier') || '[]'); }
function savePanier(p)    { localStorage.setItem('panier', JSON.stringify(p)); }
function fmt(n)           { return n.toFixed(2).replace('.', ',') + ' €'; }

function toastMini(msg) {
  var t = document.getElementById('toastMini');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(function() { t.classList.remove('show'); }, 2800);
}

/* --- Ouvrir / Fermer --- */
function ouvrirMiniPanier() {
  rendreMiniPanier();
  document.getElementById('minipanierDrawer').classList.add('ouvert');
  document.getElementById('minipanierOverlay').classList.add('ouvert');
  document.body.style.overflow = 'hidden';
}
function fermerMiniPanier() {
  document.getElementById('minipanierDrawer').classList.remove('ouvert');
  document.getElementById('minipanierOverlay').classList.remove('ouvert');
  document.body.style.overflow = '';
}

/* --- Rendre le contenu --- */
function rendreMiniPanier() {
  var panier  = getPanier();
  var corps   = document.getElementById('minipanierCorps');
  var footer  = document.getElementById('minipanierFooter');
  var badge   = document.getElementById('miniBadgeQte');
  var totalQte = panier.reduce(function(s, a) { return s + a.quantite; }, 0);

  badge.textContent = totalQte;

  /* Panier vide */
  if (panier.length === 0) {
    corps.innerHTML =
      '<div class="mini-vide">' +
        '<span class="mini-vide-icon">🛒</span>' +
        'Ton panier est vide...<br>' +
        '<a href="index.html" onclick="fermerMiniPanier()">Découvrir nos produits ✨</a>' +
      '</div>';
    footer.style.display = 'none';
    return;
  }

  /* Articles */
  var sous = 0;
  var html = '';
  panier.forEach(function(art, i) {
    var ligne = art.prix * art.quantite;
    sous += ligne;
    html +=
      '<div class="mini-article">' +
        '<img src="' + art.image + '" alt="' + art.nom + '">' +
        '<div class="mini-info">' +
          '<div class="mini-nom">'  + art.nom + '</div>' +
          '<div class="mini-unit">' + fmt(art.prix) + ' / unité</div>' +
          '<div class="mini-qte">' +
            '<button onclick="miniChangerQte(' + i + ',-1)">−</button>' +
            '<span>' + art.quantite + '</span>' +
            '<button onclick="miniChangerQte(' + i + ',1)">+</button>' +
          '</div>' +
        '</div>' +
        '<div class="mini-droite">' +
          '<div class="mini-prix">' + fmt(ligne) + '</div>' +
          '<button class="mini-suppr" onclick="miniSupprimer(' + i + ')" title="Supprimer">🗑️</button>' +
        '</div>' +
      '</div>';
  });
  corps.innerHTML = html;

  /* Récap */
  var liv = sous >= 50 ? 0 : 5.50;
  document.getElementById('miniSousTotal').textContent = fmt(sous);
  document.getElementById('miniLivraison').textContent = liv === 0 ? 'Livraison gratuite 🎉' : fmt(liv);
  document.getElementById('miniTotal').textContent     = fmt(sous + liv);
  footer.style.display = 'block';
}

/* --- Actions --- */
function miniChangerQte(i, delta) {
  var p = getPanier();
  var nouvelleQte = p[i].quantite + delta;

  if (nouvelleQte <= 0) {
    p.splice(i, 1);
    toastMini('Article retiré du panier 🗑️');
  } else {
    /* Vérification stock */
    var produitData = typeof produits !== 'undefined'
      ? produits.find(function(pr) { return pr.nom === p[i].nom; })
      : null;
    if (produitData && produitData.stock !== undefined && nouvelleQte > produitData.stock) {
      toastMini('⚠️ Stock insuffisant — maximum ' + produitData.stock + ' disponible' + (produitData.stock > 1 ? 's' : '') + '.');
      return;
    }
    p[i].quantite = nouvelleQte;
  }

  savePanier(p);
  rendreMiniPanier();
  majBadgeGlobal();
}
function miniSupprimer(i) {
  var p = getPanier();
  var nom = p[i].nom;
  p.splice(i, 1);
  savePanier(p);
  rendreMiniPanier();
  majBadgeGlobal();
  toastMini('"' + nom + '" retiré du panier 🗑️');
}
function miniCommander() {
  toastMini('Merci pour ta commande ! 🎉 On te contacte bientôt ✨');
  setTimeout(function() {
    savePanier([]);
    rendreMiniPanier();
    majBadgeGlobal();
    fermerMiniPanier();
  }, 2000);
}

/* --- Badge menu global --- */
function majBadgeGlobal() {
  var total = getPanier().reduce(function(s, a) { return s + a.quantite; }, 0);
  var b = document.getElementById('badgeMenu');
  if (b) b.textContent = total;
}

/* --- Détournement du lien panier dans le menu --- */
document.addEventListener('DOMContentLoaded', function() {
  majBadgeGlobal();

  /* Ouvre le mini-panier au lieu de naviguer vers panieremma.html */
  var lienPanier = document.querySelector('a.boutonpanier');
  if (lienPanier) {
    lienPanier.addEventListener('click', function(e) {
      e.preventDefault();
      ouvrirMiniPanier();
    });
  }
});

/*

HTML ecriture minipanier :

<div class="minipanier-overlay" id="minipanierOverlay" onclick="fermerMiniPanier()"></div>


<div class="minipanier-drawer" id="minipanierDrawer">

  <div class="minipanier-header">
    <a href="panieremma.html" class="minipanier-titre-lien">🛒 Mon Panier<span class="minipanier-badge" id="miniBadgeQte">0</span></a>
    <button class="minipanier-close" onclick="fermerMiniPanier()">✕</button>
  </div>

  <div class="minipanier-corps" id="minipanierCorps">
   
  </div>

  <div class="minipanier-footer" id="minipanierFooter" style="display:none">
    <div class="minipanier-lignes">
      <div class="minipanier-ligne"><span>Sous-total</span><span id="miniSousTotal">0,00 €</span></div>
      <div class="minipanier-ligne"><span>Livraison</span><span id="miniLivraison">—</span></div>
      <div class="minipanier-total"><span>Total</span><span id="miniTotal">0,00 €</span></div>
    </div>
    <div class="minipanier-actions">
      <a href="panieremma.html" class="mini-btn-voir">Voir le panier</a>
      <button class="mini-btn-commander" onclick="miniCommander()">Passer commande ✨</button>
    </div>
  </div>

  CSS ecriture :

  .minipanier-overlay {
  display: none;
  position: fixed; inset: 0;
  background: rgba(0,0,0,.35);
  z-index: 2000;
  animation: mpFadeIn .25s;
 
}
.minipanier-overlay.ouvert { display: block; }

@keyframes mpFadeIn { from { opacity: 0; } to { opacity: 1; } }

Drawer 
.minipanier-drawer {

 box-sizing: border-box;
  position: fixed;
  top: 0; right: 0;
  height: 100dvh;
  min-height: 0;
  width: 370px;
  max-width: 100vw;
   height: 100vh;
  background: #fff;
  z-index: 2100;
  display: flex;
  flex-direction: column;
  border-radius: 18px 0 0 18px;
  box-shadow: -6px 0 32px rgba(180,80,180,.18);
  transform: translateX(100%);
  transition: transform .32s cubic-bezier(.4,0,.2,1);
   padding-bottom: 5%;
}
.minipanier-drawer.ouvert { transform: translateX(0); }

 Header 
.minipanier-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 22px;
  background: linear-gradient(135deg, #E365C1, #c04ab0);
  border-radius: 18px 0 0 0;
  color: #fff;
  font-family: "Pacifico", cursive;
  font-size: 1rem;
}
.minipanier-titre-lien {
  color: #fff;
  text-decoration: none;
  font-family: "Pacifico", cursive;
  display: flex;
  align-items: center;
  gap: 4px;
  transition: opacity .2s;
}
.minipanier-titre-lien:hover { 
  opacity: .8; 
  text-decoration: underline; 
}

.minipanier-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: #fff;
  color: #E365C1;
  border-radius: 50%;
  width: 22px; height: 22px;
  font-size: .75rem;
  font-family: Arial, sans-serif;
  font-weight: 700;
  margin-left: 6px;
  vertical-align: middle;
}
.minipanier-close {
  background: rgba(255,255,255,.25);
  border: none;
  color: #fff;
  width: 30px; height: 30px;
  border-radius: 50%;
  font-size: 1rem;
  cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  transition: background .2s;
}
.minipanier-close:hover { background: rgba(255,255,255,.45); }

Corps scrollable 
.minipanier-corps {
  flex: 1;
  overflow-y: auto;
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-height: 0;
}
.minipanier-corps::-webkit-scrollbar { width: 5px; }
.minipanier-corps::-webkit-scrollbar-thumb { background: #e2b6cf; border-radius: 10px; }

Panier vide 
.mini-vide {
  flex: 1;
  text-align: center;
  padding: 50px 20px;
  color: #c9a0c4;
  font-family: "Pacifico", cursive;
  font-size: .9rem;
  line-height: 2;
}
.mini-vide-icon { font-size: 3rem; display: block; margin-bottom: 10px; }
.mini-vide a { color: #E365C1; text-decoration: none; }

 Article 
.mini-article {
  display: flex;
  align-items: center;
  gap: 12px;
  background: #fdf5fd;
  border: 2px solid #f0d0ec;
  border-radius: 14px;
  padding: 10px 12px;
  transition: box-shadow .2s;
}
.mini-article:hover { box-shadow: 0 4px 14px rgba(180,80,180,.15); }
.mini-article img {
  width: 60px; height: 60px;
  object-fit: cover;
  border-radius: 10px;
  border: 2px solid #CCE8CC;
  flex-shrink: 0;
}
.mini-info { flex: 1; }
.mini-nom {
  font-family: "Pacifico", cursive;
  color: #E365C1;
  font-size: .82rem;
  margin-bottom: 3px;
}
.mini-unit {
  font-size: .72rem;
  color: #aaa;
  font-family: Arial, sans-serif;
  margin-bottom: 6px;
}
.mini-qte {
  display: flex;
  align-items: center;
  gap: 6px;
}
.mini-qte button {
  width: 24px; height: 24px;
  border: none;
  border-radius: 50%;
  background: #CCE8CC;
  color: #E365C1;
  font-size: 1rem;
  cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  transition: background .2s;
}
.mini-qte button:hover { background: #e2b6cf; color: #fff; }
.mini-qte span {
  font-family: "Pacifico", cursive;
  color: #E365C1;
  font-size: .85rem;
  min-width: 18px;
  text-align: center;
}
.mini-droite {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
}
.mini-prix {
  font-family: "Pacifico", cursive;
  color: #E365C1;
  font-size: .9rem;
  white-space: nowrap;
}
.mini-suppr {
  background: none;
  border: none;
  font-size: 1.1rem;
  cursor: pointer;
  color: #e0b0d0;
  transition: color .2s, transform .2s;
  padding: 2px;
}
.mini-suppr:hover { color: #e04090; transform: scale(1.2); }

 Footer récap 
.minipanier-footer {
  padding: 14px 18px;
  padding-bottom: calc(14px + env(safe-area-inset-bottom, 0px));
  border-top: 2px solid #f0d0ec;
  background: #fff;
  border-radius: 0 0 0 18px;
   flex-shrink: 0;
}
.minipanier-lignes { display: flex; flex-direction: column; gap: 6px; margin-bottom: 14px; }
.minipanier-ligne {
  display: flex;
  justify-content: space-between;
  font-family: Arial, sans-serif;
  font-size: .82rem;
  color: #999;
}
.minipanier-total {
  display: flex;
  justify-content: space-between;
  font-family: "Pacifico", cursive;
  font-size: 1.1rem;
  color: #E365C1;
  padding-top: 10px;
  border-top: 2px solid #CCE8CC;
  margin-top: 6px;
}
.minipanier-actions {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}
.mini-btn-voir {
  flex: 1;
  padding: 11px 14px;
  border: 3px solid #CCE8CC;
  background: #fff;
  color: #E365C1;
  font-family: "Pacifico", cursive;
  font-size: .78rem;
  border-radius: 25px;
  text-align: center;
  text-decoration: none;
  display: flex; align-items: center; justify-content: center;
  transition: background .2s;
}
.mini-btn-voir:hover { background: #f0fbf0; }
.mini-btn-commander {
  flex: 2;
  padding: 11px 14px;
  border: none;
  background: linear-gradient(135deg, #E365C1, #c04ab0);
  color: #fff;
  font-family: "Pacifico", cursive;
  font-size: .78rem;
  border-radius: 25px;
  cursor: pointer;
  box-shadow: 0 4px 14px rgba(200,80,180,.3);
  transition: all .3s;
}
.mini-btn-commander:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 22px rgba(200,80,180,.4);
}
  */