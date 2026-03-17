  /*
  
  HTML ecriture :
  
  <div class="cat-tri">
    <label for="triSelect">Trier par :</label>
    <select id="triSelect" onchange="trierCatalogue(this.value)">
      <option value="">— Choisir —</option>
      <option value="az">🔤 A → Z</option>
      <option value="za">🔤 Z → A</option>
      <option value="prix-asc">💰 Prix croissant</option>
      <option value="prix-desc">💰 Prix décroissant</option>
      <option value="stock">⚡ Disponibilité</option>
      <option value="bestseller">🔥 Meilleures ventes</option>
    </select>
  </div>

  CSS ecriture :

   .cat-filtres { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; margin-bottom: 16px; }

.cat-tri {
  display: flex; align-items: center; justify-content: flex-end;
  gap: 10px; margin-bottom: 20px; padding: 0 4px;
}
.cat-tri label { font-family: "Pacifico", cursive; font-size: 13px; color: #4a2060; }
.cat-tri select {
  border: 2px solid #E396DF; border-radius: 20px;
  padding: 6px 14px; font-size: 13px; color: #E365C1;
  background: #fff; cursor: pointer; outline: none;
  font-family: "Pacifico", cursive; transition: border-color 0.2s;
}
.cat-tri select:hover, .cat-tri select:focus { border-color: #E365C1; }

.produit-bestseller {
  position: absolute; top: 10px; left: 10px; z-index: 4;
  background: linear-gradient(135deg, #CCE8CC, #c04ab0);
  color: #fff; font-size: 15px; font-weight: bold;
  font-family: "Pacifico", cursive; padding: 4px 10px;
  border-radius: 20px; box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
}

  */