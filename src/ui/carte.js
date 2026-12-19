// L'affichage de la carte : ce fichier construit le HTML des plats.
import { formaterPrix } from "../metier/carte.js";

// Les éléments de la page (voir index.html). (Fournis.)
export const liste = document.querySelector("#liste-plats");
export const zoneEtat = document.querySelector("#etat-carte");
export const champRecherche = document.querySelector("#recherche");
export const selectCategorie = document.querySelector("#filtre-categorie");
export const selectTri = document.querySelector("#tri");

// ---------------------------------------------------------------------------
// US-04 : afficherPlats(plats, stocks = new Map())
//   Vide la liste, puis ajoute un <li> par plat, sur ce modèle :
//
//     <li class="plat">
//       <h3 class="plat__nom">Garba</h3>
//       <span class="plat__categorie">plat</span>
//       <span class="plat__prix">1 000 FCFA</span>
//       <span class="plat__stock">…</span>                          (US-08)
//       <button data-id="P01">Ajouter</button>                     (US-11)
//     </li>
//
//   - Lisez chaque plat par destructuration : const { id, nom, categorie, prix } = plat;
//   - Utilisez formaterPrix (metier/carte.js).
//   - Si plats est vide : affichez « Aucun plat trouvé » (US-09).
//
//   US-08 : stocks est une Map id → quantite (ou undefined si le stock n'a pas pu être chargé).
//     quantite === 0     → texte « Épuisé », classe "plat--epuise" sur le <li>, bouton disabled
//     quantite inconnue  → texte « Stock inconnu »   (pensez à ??)
//     sinon              → texte « 12 disponibles »
//
export function afficherPlats(plats, stocks = new Map()) {
  liste.innerHTML = "";
  if (plats.length === 0) {
    const li = document.createElement("li");
    li.className = "etat";
    li.textContent = "Aucun plat trouvé";
    liste.append(li);
    return;
  }

  for (const plat of plats) {
    const { id, nom, categorie, prix } = plat;
    const stock = stocks.get(id);

    const li = document.createElement("li");
    li.className = "plat";

    const titre = document.createElement("h3");
    titre.className = "plat__nom";
    titre.textContent = nom;

    const spanCat = document.createElement("span");
    spanCat.className = "plat__categorie";
    spanCat.textContent = categorie;

    const spanPrix = document.createElement("span");
    spanPrix.className = "plat__prix";
    spanPrix.textContent = formaterPrix(prix);

    const spanStock = document.createElement("span");
    spanStock.className = "plat__stock";

    const bouton = document.createElement("button");
    bouton.type = "button";
    bouton.dataset.id = id;
    bouton.textContent = "Ajouter";

    if (stock === 0) {
      spanStock.textContent = "Épuisé";
      li.classList.add("plat--epuise");
      bouton.disabled = true;
    } else if (stock === undefined) {
      spanStock.textContent = "Stock inconnu";
    } else {
      spanStock.textContent = `${stock} disponibles`;
    }

    li.append(titre, spanCat, spanPrix, spanStock, bouton);
    liste.append(li);
  }
}

// ---------------------------------------------------------------------------
// US-05 : afficherChargement() / afficherErreur(message, reessayer) / effacerEtat()
//   - afficherChargement : écrit « Chargement… » dans zoneEtat.
//   - afficherErreur : écrit le message dans zoneEtat (ajoutez la classe "etat--erreur")
//     et un bouton « Réessayer » qui appelle la fonction reessayer au clic.
//   - effacerEtat : vide zoneEtat et retire la classe "etat--erreur".
//
export function afficherChargement() {
  zoneEtat.classList.remove("etat--erreur");
  zoneEtat.textContent = "Chargement…";
}

export function afficherErreur(message, reessayer) {
  zoneEtat.classList.add("etat--erreur");
  zoneEtat.innerHTML = "";

  const texte = document.createElement("span");
  texte.textContent = `${message} `;

  const bouton = document.createElement("button");
  bouton.type = "button";
  bouton.className = "bouton-secondaire";
  bouton.textContent = "Réessayer";
  bouton.addEventListener("click", reessayer);

  zoneEtat.append(texte, bouton);
}

export function effacerEtat() {
  zoneEtat.classList.remove("etat--erreur");
  zoneEtat.innerHTML = "";
}

// ---------------------------------------------------------------------------
// US-06 : remplirCategories(categories)
//   Ajoute une <option value="…"> par catégorie dans selectCategorie
//   (l'option « Toutes les catégories » est déjà dans le HTML).
//
export function remplirCategories(categories) {
  for (const categorie of categories) {
    const option = document.createElement("option");
    option.value = categorie;
    option.textContent = categorie;
    selectCategorie.append(option);
  }
}
