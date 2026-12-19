// Le point d'entrée de l'application : il relie les données (api, metier) et l'affichage (ui).
// Chaque membre du groupe complète la partie de sa user story.
// Conseil : faites un « git pull » avant de modifier ce fichier, pour limiter les conflits.

import "./style.css";

// Décommentez les imports au fur et à mesure des user stories :
import { API, obtenirJSON, envoyerJSON, ErreurHttp } from "./api/client.js";
import { listerCategories, filtrerParCategorie, trierPlats } from "./metier/carte.js";
import { creerPanier } from "./metier/panier.js";
import { sauvegarderPanier, chargerPanier } from "./metier/stockage.js";
import * as uiCarte from "./ui/carte.js";
import * as uiPanier from "./ui/panier.js";
import { brancherRecherche } from "./ui/recherche.js";

// ---------------------------------------------------------------------------
// L'état de l'application
// ---------------------------------------------------------------------------
let plats = []; // la carte complète, telle que reçue du serveur
const stocks = new Map(); // id → quantité (US-08)
const panier = creerPanier(chargerPanier()); // US-11 ; US-13 : creerPanier(chargerPanier())
let idsTrouves = null; // US-09 : null = pas de recherche en cours

// ---------------------------------------------------------------------------
// US-04 et US-05 : charger la carte
// ---------------------------------------------------------------------------
async function chargerCarte() {
  uiCarte.afficherChargement();
  try {
    plats = await obtenirJSON(`${API}/plats`);
    uiCarte.effacerEtat();
    uiCarte.remplirCategories(listerCategories(plats));
    uiCarte.afficherPlats(plats, stocks);
    chargerStocks();
  } catch (erreur) {
    uiCarte.afficherErreur(
      erreur.message || "Impossible de charger la carte.",
      chargerCarte,
    );
  }
}

chargerCarte();

// ---------------------------------------------------------------------------
// US-06 et US-07 : réafficher selon le filtre et le tri choisis
// ---------------------------------------------------------------------------
function rafraichirCarte() {
  const categorie = uiCarte.selectCategorie.value;
  const critere = uiCarte.selectTri.value;
  let platsFiltres = filtrerParCategorie(plats, categorie);
  if (idsTrouves !== null) {
    platsFiltres = platsFiltres.filter((plat) => idsTrouves.has(plat.id));
  }
  uiCarte.afficherPlats(trierPlats(platsFiltres, critere), stocks);
}
uiCarte.selectCategorie.addEventListener("change", rafraichirCarte);
uiCarte.selectTri.addEventListener("change", rafraichirCarte);

// ---------------------------------------------------------------------------
// US-08 : charger les stocks de tous les plats en même temps
// ---------------------------------------------------------------------------
async function chargerStocks() {
  const resultats = await Promise.allSettled(
    plats.map((p) => obtenirJSON(`${API}/stock/${p.id}`)),
  );
  resultats.forEach((resultat, index) => {
    if (resultat.status === "fulfilled") {
      stocks.set(plats[index].id, resultat.value.quantite);
    }
  });
  rafraichirCarte();
}

// ---------------------------------------------------------------------------
// US-09 et US-10 : la recherche
// ---------------------------------------------------------------------------
brancherRecherche((ids) => {
  idsTrouves = ids;
  rafraichirCarte();
});

// ---------------------------------------------------------------------------
// US-11 : le bouton « Ajouter » de chaque plat
//   Un seul écouteur sur la liste (délégation) : on retrouve le bouton cliqué avec
//   evenement.target.closest("button[data-id]")
// ---------------------------------------------------------------------------
uiCarte.liste.addEventListener("click", (evenement) => {
  const bouton = evenement.target.closest("button[data-id]");
  if (!bouton) return;
  const plat = plats.find((p) => p.id === bouton.dataset.id);
  if (!plat) return;
  panier.ajouter(plat);
  rafraichirPanier();
});

// ---------------------------------------------------------------------------
// US-12 : les boutons + / − / ✕ du panier (délégation, avec data-action)
// US-13 : sauvegarder après chaque changement
// ---------------------------------------------------------------------------
function rafraichirPanier() {
  const lignes = panier.lignes();
  sauvegarderPanier(lignes);
  uiPanier.afficherPanier(lignes, panier.total(), panier.nombreArticles());
}
rafraichirPanier();
uiPanier.listeLignes.addEventListener("click", (evenement) => {
  const bouton = evenement.target.closest("button[data-action]");
  if (!bouton) return;
  const { action, id } = bouton.dataset;
  if (action === "plus") {
    panier.changerQuantite(id, 1);
  } else if (action === "moins") {
    panier.changerQuantite(id, -1);
  } else if (action === "supprimer") {
    panier.retirer(id);
  }
  rafraichirPanier();
});

// ---------------------------------------------------------------------------
// US-14 et US-15 : envoyer la commande
// ---------------------------------------------------------------------------
uiPanier.formulaire.addEventListener("submit", async (evenement) => {
  evenement.preventDefault();
  uiPanier.boutonCommander.disabled = true;
  try {
    const client = uiPanier.formulaire.client.value.trim();
    const lignes = panier.lignes().map((l) => ({ platId: l.id, quantite: l.quantite }));
    const commande = await envoyerJSON(`${API}/commandes`, { client, lignes });
    uiPanier.afficherMessage(`Commande n° ${commande.id} enregistrée`, "succes");
    panier.vider();
    rafraichirPanier();
    uiPanier.formulaire.reset();
  } catch (erreur) {
    if (erreur instanceof ErreurHttp && erreur.statut === 400) {
      uiPanier.afficherMessage("Commande refusée :", "erreur", erreur.details);
    } else {
      uiPanier.afficherMessage("Le restaurant ne répond pas, réessayez plus tard.", "erreur");
    }
  } finally {
    uiPanier.boutonCommander.disabled = false;
  }
});

// ---------------------------------------------------------------------------
// Démarrage
// ---------------------------------------------------------------------------
// chargerCarte();
// rafraichirPanier();


//US-03 : VERIFICATION PROVISOIRE PROXY
obtenirJSON(`${API}/plats`).then((plats) => console.log(plats))