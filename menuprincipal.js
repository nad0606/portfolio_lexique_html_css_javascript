function toggleMenu() {
  var menu = document.getElementById('menuHamburger');
  var nav = document.querySelector('.menuboutons');
  nav.classList.toggle('ouvert');
  menu.classList.toggle('ouvert');
}
// Fermer le menu si on clique ailleurs
document.addEventListener('click', function(e) {
  var nav = document.querySelector('.menuboutons');
  var btn = document.getElementById('menuHamburger');
  if (nav && btn && !nav.contains(e.target) && !btn.contains(e.target)) {
    nav.classList.remove('ouvert');
    btn.classList.remove('ouvert');
  }
});
/*

HTML ecriture :

 <nav class="menuprincipale">
  <button class="menu-hamburger" id="menuHamburger" onclick="toggleMenu()" aria-label="Menu">&#9776;</button>
  <div class="menuhaut">
    <img src="logo_entreprise.webp" alt="Les Créations Emma 06" class="logo-menu">
    <ul class="menuboutons">
    <li><a href="index.html" class="boutononglet">Accueil</a></li>
    <li><a href="meilleuresventes.html" class="boutononglet">Meilleures ventes 👑</a></li>
     <li><a href="catalogueemma.html" class="boutononglet">Catalogue produits</a> </li>
    <li><a href="apropos.html" class="boutononglet">À propos</a></li>
    <li><a href="contactemma.html" class="boutononglet">Contact 📬</a></li>
    <li class="panieritem"> <a href="panieremma.html" class="boutononglet boutonpanier">
    🛒 Panier <span class="badgepanier" id="badgeMenu">0</span> </a></li>
  </ul>
</div>
</nav>

CSS ecriture :

.menu-hamburger {
  display: none;
  background: none; border: none; cursor: pointer;
  font-size: 1.6rem; color: #E365C1; padding: 8px 14px;
  position: absolute; right: 16px; top: 50%; transform: translateY(-50%);
  z-index: 200; transition: transform 0.3s;
}
.menu-hamburger.ouvert { transform: translateY(-50%) rotate(90deg); }

.menuhaut {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  width: 100%;
}


.panier-droite {
  margin-left: auto;    pousse le panier tout à droite 
  flex-shrink: 0;
  background-color: white;
}

.logo-menu {
  width: 80px;
  height: auto;
  border-radius: 50%;
  box-shadow: 0 4px 12px rgba(180,80,180,0.2);
  transition: transform 0.3s ease;
  flex-shrink: 0;
}
.logo-menu:hover {
  transform: scale(1.08) rotate(3deg);
}

  .menuprincipale {  
  width: 100%;
  background-color: #f6efee;
  padding: 15px 20px;
  text-align: center;
  border-top: none;
  border-left: none;
  border-right: none;
  border-bottom: 3px solid #eeeeee; 
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  box-sizing: border-box;
  margin-bottom: 20px;
}


.menuboutons { bouton menu principal 
  list-style: none;
  margin: 0;
  padding: 0 20px;  
  display: flex;
  justify-content: center; 
  gap: 20px; 
   position: relative;
}


.boutononglet {  onglet bouton menu principal 
  display: inline-block;
  text-decoration: none;
  color: #E365C1;
  font-family: "Pacifico", cursive;
  font-weight: 600;
  padding: 10px 20px;
  background-color: #f8f9fa;
  transition: all 0.3s ease; 
  border: 3px solid #CCE8CC;
  border-radius: 25px;
  box-shadow: 0 4px 8px rgba(8, 8, 8, 0.2); 
}


.boutononglet:hover {
  background:linear-gradient(135deg,#CCE8CC,#c04ab0);
  color: #ffffff;
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(7, 7, 7, 0.2); 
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

.menuderoulant {    menu deroulant menu principal 
  position: relative;
  display: inline-block;
}

.menuderoulantcontent {
  display: none;
  position: absolute;
  background-color: #ffffff;
  min-width: 200px;
  box-shadow: 0px 8px 16px rgba(0,0,0,0.1); 
  z-index: 1000;
  list-style: none;
  padding: 10px 0;
  margin: 0;
  border-radius: 12px; 
  border: 3px solid #cce8cc;
  top: 100%; 
  left: 0;
}

.menuderoulantcontent li a {
  color: #E365C1;
  padding: 12px 20px;
  text-decoration: none;
  display: block;
  font-family: "Pacifico", cursive;
  transition: background 0.2s;
  text-align: left;
}


.menuderoulantcontent li a:hover {
  background-color: #ffffff;
  color: #E365C1;
}

.menuderoulant:hover .menuderoulantcontent {
  display: block;
} */
