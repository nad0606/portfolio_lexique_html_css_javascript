  /*fonction tableau */

  function afficherTab(id,btn){
    document.querySelectorAll(".tabpanel").forEach(function(p){p.classList.remove("actif")});
    document.querySelectorAll(".tabbtn").forEach(function(b){b.classList.remove("actif")});
    document.getElementById("tab"+id).classList.add("actif");
    btn.classList.add("actif");
    window.scrollTo({top:0,behavior:"smooth"});
  }

   /* 
   
   HTML ecriture :
   
   <div class="tableau-wrap">
      <table class="tableau">
        <tr><th>Zone</th><th>Délai estimé de livraison</th><th>Tarifs livraison</th><th>Livraison gratuite dès</th></tr>
        <tr><td>France métropolitaine</td><td>48h - 72h</td><td>5,50 euros TTC</td><td>50 euros TTC</td></tr>
        <tr><td>Union Européenne</td><td>3 - 5 jours ouvrés</td><td>15 euros TTC</td></tr>
        <tr><td>🌍 Reste de l'Europe</td><td>5 - 10 jours ouvrés</td><td>30 euros TTC</td></tr>
      </table>
    </div>


    CSS ecriture :

    .tableau{
      width:100%;
      border-collapse:collapse;
      font-family:Arial,sans-serif;
      font-size:.85rem;
      margin-top:12px
    }

    .tableau th{
      background:#CCE8CC;
      color:#555;
      padding:10px 14px;
      text-align:left;
      font-weight:bold
    }

    .tableau td{
      padding:10px 14px;
      border-bottom:1px solid #f0f0f0;
      color:#555
    }

    .tableau tr:last-child td{
      border-bottom:none
    }

    .tableau tr:hover td{
      background:#fdf5fd
    }

*/



  /* 

  Tableau avec click interactif 


  HTML ecriture :

  <div class="tabpanel actif apparition" id="tabcgv">
    <div class="sommaire">
      <p class="sommairetitre">📌 Sommaire</p>
      <ol>
        <li><a href="#cgv1">Identification du vendeur</a></li>
        <li><a href="#cgv2">Produits artisanaux</a></li>
        <li><a href="#cgv3">Commande et personnalisation</a></li>
        <li><a href="#cgv4">Prix et paiement</a></li>
        <li><a href="#cgv5">Délais de confection</a></li>
        <li><a href="#cgv6">Responsabilité</a></li>
        <li><a href="#cgv7">Litiges</a></li>
        <li><a href="#cgv8">Données personnelles</a></li>
      </ol>
    </div>
 

   CSS ecriture :

    .tabpanel{
      display:none
    }

    .tabpanel.actif{
      display:block
    }

    .sommaire{
      font-weight : bold; 
      background:#fff;
      border-radius:16px;
      padding:20px 26px;
      box-shadow:0 4px 18px rgba(180,80,180,.09);
      margin-bottom:28px
    }

    .sommairetitre{
      font-weight : bold; 
      font-family:"Pacifico",cursive;
      color:#E365C1;
      font-size:.95rem;
      margin-bottom:10px
    }

    .sommaire ol{
      margin:0;
      padding-left:20px;
      font-family:Arial,sans-serif;
      font-size:.86rem;
      color:#666;
      line-height:2.1
    }

    .sommaire ol li a{
      color:#E365C1;
      text-decoration:none
    }

    .sommaire ol li a:hover{
      text-decoration:underline
    }

    */