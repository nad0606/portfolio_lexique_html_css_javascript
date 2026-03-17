/* 
   CLASSE PRODUIT — Programmation Orientée Objet
   Remplace le schéma objet {} de mon fichier ficheproduit.js par une vraie classe
   avec constructeur + méthodes
    */
 
class Produit {
 
  /*  Constructeur */
  constructor({
    id, nom, categorie, prix,
    prixUnitaire = null,
    variationPrix = null,
    prixOptions = null,
    description = '',
    images = [],
    variations = [],
    champs = [],
    delai = '',
    materiaux = '',
    stock = null,
    bestseller = false
  }) {
    this.id           = id;
    this.nom          = nom;
    this.categorie    = categorie;
    this.prix         = prix;
    this.prixUnitaire = prixUnitaire;
    this.variationPrix= variationPrix;
    this.prixOptions  = prixOptions;
    this.description  = description;
    this.images       = images;
    this.variations   = variations;
    this.champs       = champs;
    this.delai        = delai;
    this.materiaux    = materiaux;
    this.stock        = stock;
    this.bestseller   = bestseller;
  }
 
  /*  Afficher le prix formaté  */
  afficherPrix() {
    return (this.prixUnitaire ? 'dès ' : '') + this.prix + ' €';
  }
 
  /* Vérifier si en stock  */
  estEnStock() {
    if (this.stock === null) return true;
    return this.stock > 0;
  }
 
  /*  Vérifier si stock faible  */
  stockFaible() {
    return this.stock !== null && this.stock <= 5;
  }
 
  /* ─ Calculer prix selon options choisies  */
  calculerPrix(selections = {}) {
    /* Multi-critères : additionner tous les prixParOption */
    var hasMulti = this.variations.some(function(v) { return v.affectePrix; });
    if (hasMulti) {
      var total = 0;
      var multiplicateur = 1;
      this.variations.forEach(function(v) {
        if (!v.affectePrix) return;
        var valeur = selections[v.nom];
        if (!valeur) return;
        if (v.prixParOption) {
          total += v.prixParOption[valeur] || 0;
        } else {
          multiplicateur = parseInt(valeur) || 1;
        }
      });
      return total * multiplicateur;
    }
    /* Prix par option simple */
    if (this.prixOptions && this.variationPrix) {
      var valeurSelectionnee = selections[this.variationPrix];
      if (valeurSelectionnee) return this.prixOptions[valeurSelectionnee] || parseFloat(this.prix);
    }
    /* Prix unitaire × quantité */
    if (this.prixUnitaire && this.variationPrix) {
      var qte = parseInt(selections[this.variationPrix]) || 1;
      return this.prixUnitaire * qte;
    }
    return parseFloat(this.prix.replace(',', '.'));
  }
 
  /*  Ajouter au panier (localStorage)  */
  ajouterAuPanier(selections = {}, quantite = 1) {
    if (!this.estEnStock()) {
      console.warn('Produit en rupture de stock');
      return false;
    }
    var prixFinal = this.calculerPrix(selections);
    var panier = JSON.parse(localStorage.getItem('panier') || '[]');
    panier.push({
      nom: this.nom,
      prix: prixFinal,
      image: this.images[0] || '',
      quantite: quantite,
      personnalisation: selections
    });
    localStorage.setItem('panier', JSON.stringify(panier));
    return true;
  }
 
  /* Convertir en objet simple (pour compatibilité)  */
  toObject() {
    return {
      id: this.id, nom: this.nom, categorie: this.categorie,
      prix: this.prix, prixUnitaire: this.prixUnitaire,
      variationPrix: this.variationPrix, prixOptions: this.prixOptions,
      description: this.description, images: this.images,
      variations: this.variations, champs: this.champs,
      delai: this.delai, materiaux: this.materiaux,
      stock: this.stock, bestseller: this.bestseller
    };
  }
}
 
 
/* 
   EXEMPLE D'UTILISATION
*/
 
/*
var monProduit = new Produit({
  id: 1,
  nom: "Plaque de naissance",
  categorie: "Naissance",
  prix: "15,00",
  prixUnitaire: null,
  images: ["photo1.webp", "photo2.webp"],
  variations: [
    { nom: "Taille", type: "select", options: ["20cm", "30cm"],
      prixParOption: { "20cm": 15, "30cm": 20 }, affectePrix: true }
  ],
  champs: [
    { label: "Prénom", placeholder: "Ex : Emma", type: "text" }
  ],
  delai: "1 à 5 jours ouvrés",
  materiaux: "Bois de tilleul",
  stock: 10,
  bestseller: true
});
 
monProduit.afficherPrix();           // → "15,00 €"
monProduit.estEnStock();             // → true
monProduit.stockFaible();            // → false
monProduit.calculerPrix({ "Taille": "30cm" }); // → 20
monProduit.ajouterAuPanier({ "Taille": "20cm" }); // → ajoute au localStorage
*/
 