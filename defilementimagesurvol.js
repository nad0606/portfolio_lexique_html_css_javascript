/* ── Slideshow au survol ── */
function initSlideshow(carteEl, imgs, pointsCont) {
  var idx = 0;
  var timer = null;
 
  imgs.forEach(function(_, i) {
    var p = document.createElement('div');
    p.className = 'produit-point' + (i === 0 ? ' actif' : '');
    pointsCont.appendChild(p);
  });
 
  function goTo(n) {
    imgs[idx].classList.remove('visible');
    pointsCont.children[idx].classList.remove('actif');
    idx = (n + imgs.length) % imgs.length;
    imgs[idx].classList.add('visible');
    pointsCont.children[idx].classList.add('actif');
  }
 
  carteEl.addEventListener('mouseenter', function() {
    idx = 0;
    timer = setInterval(function() { goTo(idx + 1); }, 900);
  });
  carteEl.addEventListener('mouseleave', function() {
    clearInterval(timer);
    imgs[idx].classList.remove('visible');
    pointsCont.children[idx].classList.remove('actif');
    idx = 0;
    imgs[0].classList.add('visible');
    pointsCont.children[0].classList.add('actif');
  });
}
 

 

/* 

CSS ecriture :

  .produit-points {
      position: absolute; bottom: 8px; left: 50%; transform: translateX(-50%);
      display: flex; gap: 5px; z-index: 3;
    }
    .produit-point {
      width: 6px; height: 6px; border-radius: 50%;
      background: rgba(255,255,255,0.5); transition: background 0.3s;
    }
    .produit-point.actif { background: #E365C1; }

    */