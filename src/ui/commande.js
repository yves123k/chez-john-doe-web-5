// US-14 et US-15 : envoyer la commande et afficher les erreurs.
import { API, envoyerJSON } from "../api/client.js";
import { formulaire, boutonCommander, zoneMessage } from "./panier.js";

function afficherMessage(texte, type, details = []) {
  zoneMessage.className = `message message--${type}`;
  zoneMessage.textContent = texte;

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
    } catch (erreur) {
      // Le panier est conservé : on peut corriger et réessayer.
      afficherMessage(erreur.message, "erreur", erreur.details);
    } finally {
      boutonCommander.disabled = false;
    }
  });
}