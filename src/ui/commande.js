// US-14 : envoyer la commande.
import { API, envoyerJSON } from "../api/client.js";
import { formulaire, boutonCommander, zoneMessage } from "./panier.js";

function afficherMessage(texte, type) {
  zoneMessage.className = `message message--${type}`;
  zoneMessage.textContent = texte;
}

// panier : le panier de l'application ; apresEnvoi : réaffiche le panier.
export function brancherCommande(panier, apresEnvoi) {
  formulaire.addEventListener("submit", async (evenement) => {
    evenement.preventDefault();

    const client = formulaire.elements.client.value.trim();
    const lignes = panier.lignes().map(({ id, quantite }) => ({ platId: id, quantite }));

    boutonCommander.disabled = true;
    try {
      const commande = await envoyerJSON(`${API}/commandes`, { client, lignes });
      panier.vider();
      apresEnvoi();
      formulaire.reset();
      afficherMessage(`Commande n° ${commande.id} envoyée, merci ${commande.client} !`, "succes");
    } finally {
      boutonCommander.disabled = false;
    }
  });
}