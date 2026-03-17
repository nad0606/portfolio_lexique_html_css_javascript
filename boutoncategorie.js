/* 

HTML ecriture :

<section class="home-categories">
  <div class="home-section-titre apparition"><h3>🌈 Nos univers</h3><p>Trouvez l'objet parfait pour chaque occasion</p></div>
  <div class="categories-grille">
    <a href="catalogueemma.html?filtre=Naissance" class="cat-carte apparition"><div class="cat-carte-img" style="background:linear-gradient(135deg,#fce4ec,#f8bbd0)">🍼</div><div class="cat-carte-nom">Naissance &amp; Bébé</div></a>
    <a href="catalogueemma.html?filtre=Chambre" class="cat-carte apparition"><div class="cat-carte-img" style="background:linear-gradient(135deg,#e8f5e9,#c8e6c9)">🐻</div><div class="cat-carte-nom">Chambre Enfant</div></a>
    <a href="catalogueemma.html?filtre=Décoration Famille" class="cat-carte apparition"><div class="cat-carte-img" style="background:linear-gradient(135deg,#fff3e0,#ffe0b2)">👨‍👩‍👧</div><div class="cat-carte-nom">Décoration Famille</div></a>
    <a href="catalogueemma.html?filtre=Noël" class="cat-carte apparition"><div class="cat-carte-img" style="background:linear-gradient(135deg,#e8eaf6,#c5cae9)">🎄</div><div class="cat-carte-nom">Noël Personnalisé</div></a>
    <a href="catalogueemma.html?filtre=Annonce" class="cat-carte apparition"><div class="cat-carte-img" style="background:linear-gradient(135deg,#fce4ec,#e1bee7)">🐣</div><div class="cat-carte-nom">Annonce &amp; Parrain</div></a>
    <a href="catalogueemma.html?filtre=Bijoux" class="cat-carte apparition"><div class="cat-carte-img" style="background:linear-gradient(135deg,#f3e5f5,#e1bee7)">💍</div><div class="cat-carte-nom">Bijoux &amp; Accessoires</div></a>
    <a href="catalogueemma.html?filtre=Décoration Maison" class="cat-carte apparition"><div class="cat-carte-img" style="background:linear-gradient(135deg,#e0f2f1,#b2dfdb)">🪵</div><div class="cat-carte-nom">Décoration Maison</div></a>
    <a href="catalogueemma.html?filtre=Papeterie" class="cat-carte apparition"><div class="cat-carte-img" style="background:linear-gradient(135deg,#fff8e1,#ffecb3)">📖</div><div class="cat-carte-nom">Papeterie &amp; Jeux</div></a>
   <a href="catalogueemma.html?filtre=Insert" class="cat-carte apparition"><div class="cat-carte-img" style="background:linear-gradient(135deg,#fce4ec,#f8bbd0)">🎠</div><div class="cat-carte-nom">Insert en bois bac IKEA</div></a>
  </div>
</section>


CSS ecriture :

.home-categories { padding: 60px 20px; background:linear-gradient(135deg, #fdf6ff, #ebc6f6) }
.home-section-titre { text-align: center; margin-bottom: 36px;}
.home-section-titre h3 { font-family: "Pacifico", cursive; color: #E365C1; font-size: 1.8rem; margin: 0 0 8px; }
.home-section-titre p { color: #4A2060; font-family: "Pacifico", cursive; font-size: 15px; }
.categories-grille {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 16px;
  max-width: 1000px;
  margin: 0 auto;
}

.cat-carte {
  text-decoration: none; border-radius: 20px; overflow: hidden;
  background: #fff; box-shadow: 0 4px 14px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s, box-shadow 0.3s; display: flex; flex-direction: column;
  width: 160px; flex-shrink: 0;
}
.cat-carte:hover { transform: translateY(-6px); box-shadow: 0 12px 28px rgba(0, 0, 0, 0.2); }
.cat-carte-img { height: 110px; display: flex; align-items: center; justify-content: center; font-size: 2.8rem; transition: transform 0.3s; }
.cat-carte:hover .cat-carte-img { transform: scale(1.1); }
.cat-carte-nom { padding: 12px 10px; text-align: center; font-family: "Pacifico", cursive; font-size: 15px; color: #E365C1; line-height: 1.3; }

*/