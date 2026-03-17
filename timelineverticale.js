 
 
 
 /*
 HTML ecriture :

 <div class="apropos-section apparition">
    <div class="apropos-section-titre">🛠️ Mon processus de création</div>
    <div class="etapes">
      <div class="etape">
        <div class="etape-num">1</div>
        <div class="etape-texte">
          <strong>Votre commande & vos envies</strong>
          <span>Vous passez commande en précisant vos souhaits : prénom, couleurs, message… Je prends en compte chaque détail pour que la création vous ressemble vraiment.</span>
        </div>
      </div>
      <div class="etape">
        <div class="etape-num">2</div>
        <div class="etape-texte">
          <strong>La conception sur mesure</strong>
          <span>Je dessine et prépare votre modèle unique. Selon les produits, j'utilise ma machine de découpe, mon matériel de gravure ou je travaille le bois à la main dans mon atelier.</span>
        </div>
      </div>
      <div class="etape">
        <div class="etape-num">3</div>
        <div class="etape-texte">
          <strong>La fabrication artisanale</strong>
          <span>Chaque pièce est fabriquée à la main, avec soin et précision. Je contrôle la qualité à chaque étape pour vous garantir un résultat irréprochable.</span>
        </div>
      </div>
      <div class="etape">
        <div class="etape-num">4</div>
        <div class="etape-texte">
          <strong>L'emballage & l'envoi</strong>
          <span>Votre création est soigneusement emballée pour voyager en toute sécurité jusqu'à vous. Une petite attention est parfois glissée dans le colis… 🎀</span>
        </div>
      </div>
    </div>
  </div>
 
 CSS ecriture :
 
 .etapes { display: flex; flex-direction: column; gap: 16px; }
    .etape {
      display: flex;
      align-items: flex-start;
      gap: 16px;
      background: #fdf5fd;
      border-radius: 14px;
      padding: 16px 20px;
    }
    .etape-num {
      font-family: "Pacifico", cursive;
      color: #fff;
      background: linear-gradient(135deg, #E365C1, #c04ab0);
      border-radius: 50%;
      width: 36px; height: 36px;
      display: flex; align-items: center; justify-content: center;
      font-size: 0.9rem;
      flex-shrink: 0;
      box-shadow: 0 3px 10px rgba(200,80,180,0.3);
    }
    .etape-texte strong {
      font-family: "Pacifico", cursive;
      color: #E365C1;
      font-size: 0.88rem;
      display: block;
      margin-bottom: 4px;
    }
    .etape-texte span {
      font-family: "Pacifico", cursive;
      color: #777;
      font-size: 0.85rem;
      line-height: 1.7;
    }

    */