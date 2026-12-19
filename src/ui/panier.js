// L'affichage du panier et de la commande.
import { formaterPrix } from "../metier/carte.js";

// Les éléments de la page (voir index.html). (Fournis.)
export const listeLignes = document.querySelector("#lignes-panier");
export const zoneTotal = document.querySelector("#total-panier");
export const compteur = document.querySelector("#compteur-panier");
export const formulaire = document.querySelector("#form-commande");
export const boutonCommander = document.querySelector("#bouton-commander");
export const zoneMessage = document.querySelector("#message-commande");

// ---------------------------------------------------------------------------
// US-12 : afficherPanier(lignes, total, nombreArticles)
//   - Vide listeLignes, puis ajoute un <li> par ligne, sur ce modèle :
//
//       <li class="ligne">
//         <span class="ligne__nom">Garba</span>
//         <button class="bouton-secondaire" data-action="moins" data-id="P01">−</button>
//         <span class="ligne__quantite">2</span>
//         <button class="bouton-secondaire" data-action="plus" data-id="P01">+</button>
//         <button class="bouton-secondaire" data-action="supprimer" data-id="P01">✕</button>
//       </li>
//
//   - Écrit le total dans zoneTotal (formaterPrix) et nombreArticles dans compteur.
//
export function afficherPanier(lignes, total, nombreArticles) {
  listeLignes.innerHTML = "";
  for (const ligne of lignes) {
    const li = document.createElement("li");
    li.className = "ligne";

    const nom = document.createElement("span");
    nom.className = "ligne__nom";
    nom.textContent = ligne.nom;

    const btnMoins = document.createElement("button");
    btnMoins.type = "button";
    btnMoins.className = "bouton-secondaire";
    btnMoins.dataset.action = "moins";
    btnMoins.dataset.id = ligne.id;
    btnMoins.textContent = "−";

    const qte = document.createElement("span");
    qte.className = "ligne__quantite";
    qte.textContent = ligne.quantite;

    const btnPlus = document.createElement("button");
    btnPlus.type = "button";
    btnPlus.className = "bouton-secondaire";
    btnPlus.dataset.action = "plus";
    btnPlus.dataset.id = ligne.id;
    btnPlus.textContent = "+";

    const btnSuppr = document.createElement("button");
    btnSuppr.type = "button";
    btnSuppr.className = "bouton-secondaire";
    btnSuppr.dataset.action = "supprimer";
    btnSuppr.dataset.id = ligne.id;
    btnSuppr.textContent = "✕";

    li.append(nom, btnMoins, qte, btnPlus, btnSuppr);
    listeLignes.append(li);
  }

  zoneTotal.textContent = formaterPrix(total);
  compteur.textContent = nombreArticles;
}

// ---------------------------------------------------------------------------
// US-14 et US-15 : afficherMessage(texte, type, details = [])
//   - type vaut "succes" ou "erreur" : ajoutez la classe "message--succes" ou "message--erreur" ;
//   - si details n'est pas vide, affichez-les dans une liste <ul> (US-15).
//
export function afficherMessage(texte, type, details = []) {
  zoneMessage.className = `message message--${type}`;
  zoneMessage.innerHTML = "";

  const p = document.createElement("p");
  p.textContent = texte;
  zoneMessage.append(p);

  if (details.length > 0) {
    const ul = document.createElement("ul");
    for (const detail of details) {
      const li = document.createElement("li");
      li.textContent = detail;
      ul.append(li);
    }
    zoneMessage.append(ul);
  }
}
