// US-09 et US-10 : la recherche d'un plat.
import { API, obtenirJSON } from "../api/client.js";
import { champRecherche } from "./carte.js";

// US-10 : permet d'annuler la recherche précédente.
let controleur = null;

// quandResultats reçoit un Set d'ids, ou null si le champ est vide.
export function brancherRecherche(quandResultats) {
  champRecherche.addEventListener("input", async () => {
    controleur?.abort();
    controleur = new AbortController();

    const q = champRecherche.value.trim();
    if (q === "") {
      quandResultats(null);
      return;
    }

    const parametres = new URLSearchParams({ q });
    try {
      const { resultats } = await obtenirJSON(`${API}/recherche?${parametres}`, {
        signal: controleur.signal,
      });
      quandResultats(new Set(resultats.map((plat) => plat.id)));
    } catch (erreur) {
      // Une requête annulée est normale : on l'ignore.
      if (erreur.name !== "AbortError") throw erreur;
    }
  });
}