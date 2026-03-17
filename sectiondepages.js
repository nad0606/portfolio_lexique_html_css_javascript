/* ── Barre de pagination ── */
function majPagination() {
  var nbPages = Math.ceil(cartesVisibles.length / prodParPage);
  var ancien = document.getElementById('paginationBar');
  if (ancien) ancien.remove();
  if (nbPages <= 1) return;
 
  var mobile = window.innerWidth < 600;
 
  var bar = document.createElement('div');
  bar.id = 'paginationBar';
  bar.style.cssText = 'display:flex;justify-content:center;align-items:center;gap:8px;margin:32px 0 16px;flex-wrap:wrap;';
 
  /* Bouton précédent */
  var prev = document.createElement('button');
  prev.textContent = '←';
  prev.disabled = pageActuelle === 1;
  prev.style.cssText = 'padding:8px 14px;border-radius:20px;border:2px solid #b56edb;background:' + (pageActuelle === 1 ? '#eee' : '#b56edb') + ';color:' + (pageActuelle === 1 ? '#cc5bbb' : '#fff') + ';cursor:' + (pageActuelle === 1 ? 'default' : 'pointer') + ';font-size:16px;';
  prev.onclick = function() { if (pageActuelle > 1) { pageActuelle--; afficherPage(); } };
  bar.appendChild(prev);
 
  if (mobile) {
    /* Mode mobile : juste "Page 2 / 5" */
    var info = document.createElement('span');
    info.style.cssText = 'font-size:15px;color:#4A2060;font-weight:bold;padding:0 8px;';
    info.textContent = 'Page ' + pageActuelle + ' / ' + nbPages;
    bar.appendChild(info);
  } else {
    /* Mode desktop : tous les numéros */
    for (var i = 1; i <= nbPages; i++) {
      (function(num) {
        var btn = document.createElement('button');
        btn.textContent = num;
        var actif = num === pageActuelle;
        btn.style.cssText = 'width:36px;height:36px;border-radius:50%;border:2px solid #b56edb;background:' + (actif ? '#b56edb' : '#fff') + ';color:' + (actif ? '#fff' : '#4A2060') + ';cursor:' + (actif ? 'default' : 'pointer') + ';font-weight:bold;font-size:14px;';
        btn.onclick = function() { pageActuelle = num; afficherPage(); };
        bar.appendChild(btn);
      })(i);
    }
  }
 
  /* Bouton suivant */
  var next = document.createElement('button');
  next.textContent = '→';
  next.disabled = pageActuelle === nbPages;
  next.style.cssText = 'padding:8px 14px;border-radius:20px;border:2px solid #b56edb;background:' + (pageActuelle === nbPages ? '#eee' : '#b56edb') + ';color:' + (pageActuelle === nbPages ? '#aaa' : '#fff') + ';cursor:' + (pageActuelle === nbPages ? 'default' : 'pointer') + ';font-size:16px;';
  next.onclick = function() { if (pageActuelle < nbPages) { pageActuelle++; afficherPage(); } };
  bar.appendChild(next);
 
  /* Compteur sous la barre */
  var compteur = document.createElement('div');
  compteur.style.cssText = 'width:100%;text-align:center;color:#888;font-size:13px;margin-top:4px;';
  compteur.textContent = cartesVisibles.length + ' produit' + (cartesVisibles.length > 1 ? 's' : '') + ' — page ' + pageActuelle + ' / ' + nbPages;
  bar.appendChild(compteur);
 
  var grille = document.getElementById('produitsGrille');
  grille.parentNode.insertBefore(bar, grille.nextSibling);
}