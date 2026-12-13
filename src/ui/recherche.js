// US-09 : la recherche d'un plat.
import { API, obtenirJSON } from "../api/client.js";
import { champRecherche } from "./carte.js";

// quandResultats reçoit un Set d'ids, ou null si le champ est vide.
export function brancherRecherche(quandResultats) {
  champRecherche.addEventListener("input", async () => {
    const q = champRecherche.value.trim();
    if (q === "") {
      quandResultats(null);
      return;
    }
    const parametres = new URLSearchParams({ q });
    const { resultats } = await obtenirJSON(`${API}/recherche?${parametres}`);
    quandResultats(new Set(resultats.map((plat) => plat.id)));
  });
}