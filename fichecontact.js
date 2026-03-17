

  
  function envoyer() {  /*fonction de la boite d'envoi de mail contact*/
    var prenom = document.getElementById('prenom').value.trim();
    var nom    = document.getElementById('nom').value.trim();
    var email  = document.getElementById('email').value.trim();
    var msg    = document.getElementById('message').value.trim();

    if (!prenom || !nom || !email || !msg) {
      var t = document.getElementById('toast');
      t.textContent = '⚠️ Merci de remplir tous les champs !';
      t.classList.add('show');
      setTimeout(function() { t.classList.remove('show'); }, 2800);
      return;
    }

   
    var sujet = encodeURIComponent('Demande de ' + prenom + ' ' + nom);
    var corps = encodeURIComponent(
      'Nom : ' + prenom + ' ' + nom + '\n' +
      'Email : ' + email + '\n\n' +
      'Message :\n' + msg
    );
    window.location.href = 'mailto:lescreationsemma06@hotmail.com?subject=' + sujet + '&body=' + corps;

    
    document.getElementById('prenomConfirm').textContent = prenom;
    document.getElementById('formulaire').style.display = 'none';
    document.getElementById('confirmation').style.display = 'block';
  }

  /*

  HTML ecriture :

  <div class="contactpage apparition">
  <h2 class="contacttitre apparition">✉️ Nous contacter ✉️</h2>
  <p class="contactsoustitre apparition">Une question, une commande spéciale ? On vous répond vite !</p>

  <div class="contactcard">

    <div id="formulaire">
      <div class="champgroupe">
        <div class="champ">
          <label for="prenom">Prénom</label>
          <input type="text" id="prenom" placeholder="Votre prénom..." required>
        </div>
        <div class="champ">
          <label for="nom">Nom</label>
          <input type="text" id="nom" placeholder="Votre nom..." required>
        </div>
      </div>

      <div class="champ champplein">
        <label for="email">Adresse e-mail</label>
        <input type="email" id="email" placeholder="votre@email.com" required>
      </div>

      <div class="champ champplein">
        <label for="message">Votre demande</label>
        <textarea id="message" placeholder="Décrivez votre demande, votre idée de personnalisation..."></textarea>
      </div>

      <button class="btnenvoyer" onclick="envoyer()">Envoyer mon message 💌</button>
    </div>

    
    <div class="confirmation" id="confirmation">
      <span class="okicon">💌</span>
      <p>Merci <span id="prenomConfirm"></span> !<br>Ton message a bien été envoyé.<br>On te répond très vite ! ✨</p>
    </div>

  </div>
</div>

CSS ecriture :

.contactpage {
  padding: 0 16px;
  box-sizing: border-box;
  width: 100%;
  max-width: 700px;
  margin: 0 auto;
}

.contactcard {
  box-sizing: border-box;
  width: 100%;
  max-width: 600px;
  overflow: hidden;
}
  
    .contacttitre { texte titre
      font-family: "Pacifico", cursive;
      color: #E365C1;
      font-size: 1.9rem;
      text-align: center;
      margin-bottom: 8px;
      font-weight: bold;
    }

    .contactsoustitre { texte soustitre
      font-family: "Pacifico", cursive;
      color: #b0c8b0;
      font-size: 30px;
      text-align: center;
      margin-bottom: 36px;
      letter-spacing: 0.1m;
      font-weight: bold;
    }


    .champgroupe {
      display: flex;
      gap: 16px;
      margin-bottom: 20px;
    }

    .champ {
      display: flex;
      flex-direction: column;
      flex: 1;
      gap: 6px;
    }

    .champ label { ecriture au dessus des bulles messages
      font-family: "Pacifico", cursive;
      font-size: 20px;
      color: #E365C1 ;
       font-weight: bold;
    }

    .champ input,
    .champ textarea {   bulles message
      padding: 12px 16px;
      border: 3px solid #b0c8b0;
      border-radius: 14px;
      font-family: "Pacifico", cursive;
      font-size: 0.9rem;
      color: #E365C1;
      background: #ffffff;
      outline: none;
      transition: border-color 0.3s, box-shadow 0.3s;
      resize: none;
    
    }

    .champ input:focus,
    .champ textarea:focus { focus de la bulle de message au curseur
      border-color: #E396DF;
      box-shadow: 0 0 0 3px rgba(0, 0, 0, 0.12);
      background: #fff;
    }

    .champ input::placeholder,
    .champ textarea::placeholder { text en opacité
      color: #9a9797;
      font-style: italic;
      font-weight: bold;
    }

    .champplein {
      margin-bottom: 20px;
    }

    .champ textarea {
      min-height: 160px;
      line-height: 1.6;
    }

    .btnenvoyer {
      width: 100%;
      padding: 15px;
      border: none;
      background: linear-gradient(135deg, #CCE8CC, #c04ab0);;
      color: #fff;
      font-family: "Pacifico", cursive;
      font-size: 1rem;
      border-radius: 25px;
      cursor: pointer;
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
      transition: all 0.3s;
      margin-top: 10px;
      margin-bottom: 40px;
      font-weight: bold;
    }
    .btnenvoyer:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 24px rgba(200,80,180,0.4);
    }

     Message de confirmation 
    .confirmation {
      display: none;
      text-align: center;
      padding: 40px 20px;
    }
    .confirmation .okicon { 
      font-size: 3rem; 
      display: block; 
      margin-bottom: 14px; 
    }
    
    .confirmation p {
      font-family: "Pacifico", cursive;
      color: #E365C1;
      font-size: 1.1rem;
      line-height: 1.6;
      font-weight: bold;
    }
 @media (max-width: 600px) {
      .champgroupe { flex-direction: column; }
      .contactcard { padding: 24px 20px; }
    }


*/