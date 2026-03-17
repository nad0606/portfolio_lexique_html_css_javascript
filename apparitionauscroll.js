 /*fonction pour faire appraitre  texte ou image au scroll */
  const elements = document.querySelectorAll('.apparition');

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      
      const index = Array.from(elements).indexOf(entry.target);
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, index * 120);
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.15
});
elements.forEach(el => observer.observe(el));

/* 
CSS ecriture :

.apparition { 
  opacity: 0;
  transform: translateY(40px);
  transition: opacity 0.7s ease, transform 0.7s ease;
}

.apparition.visible {
  opacity: 1;
  transform: translateY(0);
} 

HTML ecriture :

 <div class="nom de la class et ajouter nom de la variable apparition">
*/