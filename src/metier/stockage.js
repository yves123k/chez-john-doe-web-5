// La sauvegarde du panier dans le navigateur (localStorage).

const CLE = "chez-john-doe:panier";

// ---------------------------------------------------------------------------
// US-13 : sauvegarderPanier(lignes)
//   Enregistre le tableau des lignes : localStorage.setItem(CLE, JSON.stringify(lignes)).
//
export function sauvegarderPanier(lignes) {
  localStorage.setItem(CLE, JSON.stringify(lignes));
}

export function chargerPanier() {
  try {
    const brut = localStorage.getItem(CLE);
    return JSON.parse(brut) ?? [];
  } catch {
    return [];
  }
}
