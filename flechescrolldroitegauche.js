

/* DÉPENDANCES :
   - une fonction filtrer(mot, btn) doit exister dans ton projet
   
   Exemple minimal :
   function filtrer(mot, btn) {
     // ta logique de filtrage ici
   }
*/

function filtrer(mot, btn) {
  document.querySelectorAll('.cat-btn').forEach(function(b) { b.classList.remove('actif'); });
  if (btn) btn.classList.add('actif');
}

  var filtres = document.getElementById('catFiltres');
var hintR = document.getElementById('catScrollHint');
var hintL = document.getElementById('catScrollLeft');

function majFleches() {
  var atEnd   = filtres.scrollLeft + filtres.clientWidth >= filtres.scrollWidth - 5;
  var atStart = filtres.scrollLeft <= 5;
  hintR.style.opacity = atEnd   ? '0' : '1';
  hintL.style.opacity = atStart ? '0' : '1';
}
majFleches();

hintR.addEventListener('click', function() { filtres.scrollBy({ left: 150, behavior: 'smooth' }); });
hintL.addEventListener('click', function() { filtres.scrollBy({ left: -150, behavior: 'smooth' }); });
filtres.addEventListener('scroll', majFleches);


  (function() {
    var params = new URLSearchParams(window.location.search);
    var filtre = params.get('filtre');
    if (filtre && filtre !== 'tous') {
      var btns = document.querySelectorAll('.cat-btn');
      btns.forEach(function(btn) {
        btn.classList.remove('actif');
        if (btn.textContent.toLowerCase().includes(filtre.toLowerCase())) {
          btn.classList.add('actif');
          filtrer(filtre, btn);
        }
      });
    }
  })();

/*

HTML ecriture :

<div class="cat-scroll-left" id="catScrollLeft">👈</div>
    <div class="cat-scroll-hint" id="catScrollHint">👉</div>

    CSS ecriture :
    
    .cat-scroll-hint,
.cat-scroll-left {
  display: flex;
  align-items: center;
  justify-content: center;
  position: absolute;
  top: 0; bottom: 8px;
  width: 36px;
  color: #E365C1;
  font-size: 1.8rem;
  font-weight: bold;
  pointer-events: auto;
  cursor: pointer;
  transition: opacity 0.3s;
  z-index: 2;
}
.cat-scroll-hint {
  right: 0;
  background: linear-gradient(to right, transparent, #f6efee 60%);
}
.cat-scroll-left {
  left: 0;
  opacity: 0;
  background: linear-gradient(to left, transparent, #f6efee 60%);
}

  */
