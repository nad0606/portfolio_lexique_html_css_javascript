/*Badge panier*/ 
(function() {
  var panier = JSON.parse(localStorage.getItem('panier') || '[]');
  var total = panier.reduce(function(acc, item) { return acc + (item.quantite || 1); }, 0);
  var badge = document.getElementById('badgeMenu');
  if (badge) badge.textContent = total;
})();



/*

HTML ecritre :

<span class="badgepanier" id="badgeMenu">0</span>

CSS ecriture :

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

    */