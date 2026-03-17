 function ouvrirLightbox(src) {
  var lb = document.getElementById('lightbox');
  document.getElementById('lightboxImg').src = src;
  lb.classList.add('active');
}
function fermerLightbox() {
  document.getElementById('lightbox').classList.remove('active');
}

/*

HTML ecriture :

<div class="lightbox" id="lightbox" onclick="fermerLightbox()">
  <img id="lightboxImg" src="" alt="zoom">
</div>

CSS ecriture :

 .lightbox {
  display: none; position: fixed; top: 0; left: 0;
  width: 100%; height: 100%; background: rgba(0,0,0,0.85);
  z-index: 9999; justify-content: center; align-items: center;
  cursor: zoom-out;
}
.lightbox.active { display: flex; }
.lightbox img {
  max-width: 90%; max-height: 90vh;
  border-radius: 12px; object-fit: contain;
  box-shadow: 0 8px 40px rgba(0,0,0,0.5);
}

*/