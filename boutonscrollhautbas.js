var btn = document.createElement('button');
btn.id = 'btnTop';
btn.className = 'btn-top';
btn.title = 'Retour en haut';
btn.innerHTML = '☝';
btn.onclick = function() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
};
document.body.appendChild(btn);

// Affiche/cache le bouton selon le scroll
window.addEventListener('scroll', function() {
  if (window.scrollY > 300) {
    btn.classList.add('visible');
  } else {
    btn.classList.remove('visible');
  }
});

/*

CSS ecriture :

.btn-top {
  position: fixed;
  bottom: 30px;
  right: 25px;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  border: 3px solid #CCE8CC;
  background: #fff;
  font-size: 1.4rem;
  cursor: pointer;
  box-shadow: 0 4px 16px rgba(180,80,180,0.25);
  z-index: 1500;
  opacity: 0;
  transform: translateY(20px);
  transition: opacity 0.3s ease, transform 0.3s ease, background 0.2s;
  pointer-events: none;
}
.btn-top.visible {
  opacity: 1;
  transform: translateY(0);
  pointer-events: auto;
}
.btn-top:hover {
  background: linear-gradient(135deg, #E365C1, #c04ab0);
  border-color: #E365C1;
  transform: translateY(-3px);
  box-shadow: 0 8px 20px rgba(200,80,180,0.35);
}

*/