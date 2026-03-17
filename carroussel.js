/* ── Carrousel avis ── */
var avisIdx = 0;

function getAvisVisibles() {
  return window.innerWidth < 600 ? 1 : window.innerWidth < 900 ? 2 : 3;
}

function initAvisDots() {
  var cartes = document.querySelectorAll('#avisCarrousel .avis-carte');
  var dots = document.getElementById('avisDots');
  if (!dots || !cartes.length) return;
  var total = Math.ceil(cartes.length / getAvisVisibles());
  dots.innerHTML = '';
  for (var i = 0; i < total; i++) {
    var d = document.createElement('span');
    d.className = 'avis-dot' + (i === 0 ? ' actif' : '');
    d.setAttribute('data-i', i);
    d.onclick = function() { allerAvis(parseInt(this.getAttribute('data-i'))); };
    dots.appendChild(d);
  }
}

function allerAvis(n) {
  var cartes = document.querySelectorAll('#avisCarrousel .avis-carte');
  if (!cartes.length) return;
  var vis = getAvisVisibles();
  var total = Math.ceil(cartes.length / vis);
  avisIdx = (n + total) % total;
  var carr = document.getElementById('avisCarrousel');
  var largeurCarte = cartes[0].offsetWidth + 20;
  carr.scrollTo({ left: avisIdx * vis * largeurCarte, behavior: 'smooth' });
  document.querySelectorAll('.avis-dot').forEach(function(d, i) {
    d.classList.toggle('actif', i === avisIdx);
  });
}

function deplacerAvis(dir) { allerAvis(avisIdx + dir); }

setInterval(function() { deplacerAvis(1); }, 5000);
initAvisDots();

/*

HTML ecriture :


<div class="avis-section">
  <div class="avis-titre">⭐ Avis clients</div>
  <div class="avis-sous-titre">Ce que disent mes clientes et clients</div>
  <div class="avis-compteur">
    <div><div class="avis-note-globale">5,0</div><div class="avis-etoiles-globales">⭐⭐⭐⭐⭐</div><div class="avis-nb">29 avis vérifiés</div></div>
    <a href="https://www.etsy.com/shop/Lescreationsemma06" target="_blank"><div class="avis-etsy-badge">✔ Avis Etsy vérifiés</div></a>
  </div>
  <div class="avis-carrousel-wrap">
    <button class="avis-fleche gauche" onclick="deplacerAvis(-1)">&#8592;</button>
    <div class="avis-carrousel" id="avisCarrousel">
      <div class="avis-carte"><div class="avis-carte-top"><div class="avis-avatar">A</div><div class="avis-auteur-bloc"><div class="avis-auteur">Anthony</div><div class="avis-date">4 février 2026</div></div><div class="avis-etoiles">⭐⭐⭐⭐⭐</div></div><div class="avis-texte">Tout simplement incroyable. Vendeuse au top, article au top, livraison rapide !</div></div>
      <div class="avis-carte"><div class="avis-carte-top"><div class="avis-avatar">H</div><div class="avis-auteur-bloc"><div class="avis-auteur">Harlinx</div><div class="avis-date">4 février 2026</div></div><div class="avis-etoiles">⭐⭐⭐⭐⭐</div></div><div class="avis-texte">Vraiment magnifique, super beau, j'adore !! 😍😍</div></div>
      <div class="avis-carte"><div class="avis-carte-top"><div class="avis-avatar">M</div><div class="avis-auteur-bloc"><div class="avis-auteur">Mairenna</div><div class="avis-date">15 décembre 2025</div></div><div class="avis-etoiles">⭐⭐⭐⭐⭐</div></div><div class="avis-texte">Vraiment au top ! Emma a été très réactive et hyper arrangeante. Je recommande +++, rien à redire sur la qualité.</div></div>
      <div class="avis-carte"><div class="avis-carte-top"><div class="avis-avatar">I</div><div class="avis-auteur-bloc"><div class="avis-auteur">Isabelle</div><div class="avis-date">16 janvier 2026</div></div><div class="avis-etoiles">⭐⭐⭐⭐⭐</div></div><div class="avis-texte">Un régal pour les yeux. Idéal pour ravir les passionnés de lecture.</div></div>
      <div class="avis-carte"><div class="avis-carte-top"><div class="avis-avatar">C</div><div class="avis-auteur-bloc"><div class="avis-auteur">Camêla</div><div class="avis-date">3 décembre 2025</div></div><div class="avis-etoiles">⭐⭐⭐⭐⭐</div></div><div class="avis-texte">Super résultat, avec une livraison rapide et soignée, c'est nickel :)</div></div>
      <div class="avis-carte"><div class="avis-carte-top"><div class="avis-avatar">F</div><div class="avis-auteur-bloc"><div class="avis-auteur">Frédérique</div><div class="avis-date">15 novembre 2024</div></div><div class="avis-etoiles">⭐⭐⭐⭐⭐</div></div><div class="avis-texte">J'adore, magnifique travail, je recommande. Livré assez rapidement, franchement top.</div></div>
      <div class="avis-carte"><div class="avis-carte-top"><div class="avis-avatar">S</div><div class="avis-auteur-bloc"><div class="avis-auteur">Samir</div><div class="avis-date">26 avril 2025</div></div><div class="avis-etoiles">⭐⭐⭐⭐⭐</div></div><div class="avis-texte">Parfait !! Article conforme, super travail, très bien emballé et vite reçu !!</div></div>
      <div class="avis-carte"><div class="avis-carte-top"><div class="avis-avatar">O</div><div class="avis-auteur-bloc"><div class="avis-auteur">Olivia</div><div class="avis-date">5 décembre 2024</div></div><div class="avis-etoiles">⭐⭐⭐⭐⭐</div></div><div class="avis-texte">Livraison rapide, de plus la créatrice a pris le temps de confirmer mes souhaits !</div></div>
      <div class="avis-carte"><div class="avis-carte-top"><div class="avis-avatar">K</div><div class="avis-auteur-bloc"><div class="avis-auteur">Kezia</div><div class="avis-date">13 novembre 2025</div></div><div class="avis-etoiles">⭐⭐⭐⭐⭐</div></div><div class="avis-texte">Jolis petits cubes pour décorer la table d'anniversaire de ma fille.</div></div>
    </div>
    <button class="avis-fleche droite" onclick="deplacerAvis(1)">&#8594;</button>
  </div>
  <div class="avis-dots" id="avisDots"></div>

  CSS ecriture :

.avis-carrousel-wrap { position: relative; display: flex; align-items: center; gap: 12px; max-width: 1000px; margin: 0 auto 20px; padding: 0 4px; gap: 6px; width: 100%; box-sizing: border-box;  }
.avis-carrousel {  display: flex; flex-wrap: nowrap; gap: 20px; overflow-x: auto; scroll-behavior: smooth; scrollbar-width: none; flex: 1; min-width: 0; width: 0; }
.avis-carrousel::-webkit-scrollbar { display: none; }
.avis-carrousel .avis-carte { min-width: calc(33.33% - 14px); flex-shrink: 0; }
.avis-fleche {
  background: linear-gradient(135deg, #CCE8CC, #c04ab0); color: #fff;
  border: none; border-radius: 50%;  width: 28px; height: 28px; font-size: 0.75rem; flex-shrink: 0; 
  font-size: 1rem; cursor: pointer; flex-shrink: 0;
  box-shadow: 0 3px 10px rgba(192,74,176,0.3); transition: transform 0.2s;
}
.avis-fleche:hover { transform: scale(1.1); }
.avis-dots { display: flex; justify-content: center; gap: 8px; margin-bottom: 24px; }
.avis-dot { width: 8px; height: 8px; border-radius: 50%; background: #e8cce8; cursor: pointer; transition: background 0.3s, transform 0.3s; }
.avis-dot.actif { background: #E365C1; transform: scale(1.3); }



    .avis-section {
      max-width:  100%;
      overflow:hidden;
      margin: 0 auto 60px;
      padding: 0 20px;
    }

    .avis-titre {
      font-family: "Pacifico", cursive;
      color: #E365C1;
      font-size: 30px;
      text-align: center;
      margin-bottom: 6px;
      font-weight: bold;
    }
    .avis-sous-titre {
      text-align: center;
      font-family: "Pacifico", cursive;
      color: #b0c8b0;
      font-size: 20px;
      margin-bottom: 30px;
      font-weight: bold;
    }

     Compteur global 
    .avis-compteur {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 16px;
      background: #fff;
      border-radius: 18px;
      padding: 18px 30px;
      box-shadow: 0 4px 18px rgba(180,80,180,0.1);
      margin-bottom: 30px;
      flex-wrap: wrap;
    }
    .avis-note-globale {
      font-family: "Pacifico", cursive;
      color: #E365C1;
      font-size: 2.8rem;
      line-height: 1;
    }
    .avis-etoiles-globales { font-size: 1.5rem; letter-spacing: 2px; }
    .avis-nb {
      font-family: Arial, sans-serif;
      color: #aaa;
      font-size: 0.85rem;
      margin-top: 4px;
    }
    .avis-etsy-badge {
      background: #F1641E;
      color: #fff;
      font-family: "Pacifico", cursive;
      font-size: 0.8rem;
      padding: 6px 16px;
      border-radius: 20px;
      
    }


    .avis-carte {
      box-sizing: border-box;
      max-width: 100%;
      overflow: hidden;
      background: #fff;
      border-radius: 16px;
      padding: 18px 20px;
      box-shadow: 0 4px 14px rgba(180,80,180,0.09);
      border: 2px solid #f9eef9;
      transition: transform 0.2s, box-shadow 0.2s;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .avis-carte:hover {
      transform: translateY(-3px);
      box-shadow: 0 8px 22px rgba(180,80,180,0.16);
    }

    .avis-carte-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .avis-avatar {
      width: 38px; height: 38px;
      border-radius: 50%;
      background: linear-gradient(135deg, #E365C1, #CCE8CC);
      display: flex; align-items: center; justify-content: center;
      font-family: "Pacifico", cursive;
      color: #fff;
      font-size: 1rem;
      flex-shrink: 0;
    }
    .avis-auteur-bloc { flex: 1; margin-left: 10px; }
    .avis-auteur {
      font-family: "Pacifico", cursive;
      color: #E365C1;
      font-size: 0.85rem;
    }
    .avis-date {
      font-size: 0.72rem;
      color: #bbb;
      font-family: Arial, sans-serif;
    }
    .avis-etoiles { font-size: 0.9rem; letter-spacing: 1px; }

    .avis-texte {
      font-family: Arial, sans-serif;
      font-size: 0.85rem;
      color: #666;
      line-height: 1.7;
      flex: 1;
    }

      */