// TP3 · Partie B : la liste de tâches
// Votre code ici
// ==========================================
// ÉTAPE 6 : Accueillir l'utilisateur
// ==========================================
const urlParams = new URLSearchParams(window.location.search);
const username = urlParams.get("username");

// Rediriger vers login.html s'il n'y a pas de nom d'utilisateur
if (!username || username.trim() === "") {
    window.location.href = "login.html";
}

const bienvenue = document.querySelector("#bienvenue");
bienvenue.textContent = `Bienvenue, ${username} !`;

// Sélection des éléments du DOM
const formTache = document.querySelector("#form-tache");
const inputNouvelleTache = document.querySelector("#nouvelle-tache");
const message = document.querySelector("#message");
const chargement = document.querySelector("#chargement");
const liste = document.querySelector("#liste");
const compteur = document.querySelector("#compteur");
const boutonsFiltre = document.querySelectorAll(".filtre");

// Variables d'état
let taches = [];
let filtreActuel = "toutes"; // "toutes", "afaire", ou "terminees"

// ==========================================
// ÉTAPE 7 : Charger les tâches avec fetch
// ==========================================
async function chargerTaches() {
    try {
        const reponse = await fetch("data/taches.json");

        // Vérifier si le fichier a bien été trouvé
        if (!reponse.ok) {
            throw new Error("Erreur HTTP");
        }

        taches = await reponse.json();
        afficherTaches();

    } catch (erreur) {
        message.textContent = "Impossible de charger les tâches.";
        message.classList.add("erreur");
    } finally {
        // Cacher le texte "Chargement des tâches..." dans tous les cas
        if (chargement) {
            chargement.hidden = true;
        }
    }
}

// ==========================================
// ÉTAPE 8, 11 & 12 : Afficher, Filtrer et Compter
// ==========================================
function afficherTaches() {
    // Vider la liste actuelle
    liste.innerHTML = "";

    // ÉTAPE 12 : Filtrer les tâches selon le filtre actif
    const tachesFiltrees = taches.filter(tache => {
        if (filtreActuel === "afaire") return !tache.terminee;
        if (filtreActuel === "terminees") return tache.terminee;
        return true; // "toutes"
    });

    // ÉTAPE 8 : Créer les éléments <li> pour chaque tâche filtrée
    tachesFiltrees.forEach(tache => {
        const li = document.createElement("li");
        if (tache.terminee) {
            li.classList.add("terminee");
        }

        const caseACocher = document.createElement("input");
        caseACocher.type = "checkbox";
        caseACocher.checked = tache.terminee;
        // On garde l'index réel dans le tableau principal `taches`
        caseACocher.dataset.index = taches.indexOf(tache);

        const span = document.createElement("span");
        span.textContent = tache.texte;

        li.appendChild(caseACocher);
        li.appendChild(span);
        liste.appendChild(li);
    });

    // ÉTAPE 11 : Compter les tâches terminées avec reduce
    const nbTerminees = taches.reduce((total, t) => (t.terminee ? total + 1 : total), 0);
    compteur.textContent = `${nbTerminees} tâche(s) terminée(s) sur ${taches.length}`;
}

// ==========================================
// ÉTAPE 9 : Ajouter une tâche
// ==========================================
formTache.addEventListener("submit", (e) => {
    e.preventDefault();

    const texte = inputNouvelleTache.value.trim();

    // Si le champ est vide, ne rien faire
    if (texte === "") return;

    // Vérifier si la tâche existe déjà (insensible à la casse)
    const existeDeja = taches.find(t => t.texte.toUpperCase() === texte.toUpperCase());

    if (existeDeja) {
        message.textContent = "Cette tâche existe déjà.";
        message.classList.add("erreur");
        return;
    }

    // Ajouter la nouvelle tâche
    taches.push({ texte: texte, terminee: false });
    inputNouvelleTache.value = "";
    afficherTaches();

    // Afficher le message de confirmation puis l'effacer après 2 secondes
    message.classList.remove("erreur");
    message.textContent = "Tâche ajoutée ✔";
    setTimeout(() => {
        if (message.textContent === "Tâche ajoutée ✔") {
            message.textContent = "";
        }
    }, 2000);
});

// ==========================================
// ÉTAPE 10 : Cocher / Décocher une tâche (Délégation)
// ==========================================
liste.addEventListener("change", (e) => {
    if (e.target.type === "checkbox") {
        const index = Number(e.target.dataset.index);
        taches[index].terminee = e.target.checked;
        afficherTaches();
    }
});

// ==========================================
// ÉTAPE 12 : Écouteurs sur les boutons de filtre
// ==========================================
boutonsFiltre.forEach(bouton => {
    bouton.addEventListener("click", () => {
        // Mémoriser le filtre choisi
        filtreActuel = bouton.dataset.filtre;

        // Déplacer la classe "actif" sur le bouton cliqué
        boutonsFiltre.forEach(btn => btn.classList.remove("actif"));
        bouton.classList.add("actif");

        // Réafficher la liste filtrée
        afficherTaches();
    });
});

// ==========================================
// BONUS : Supprimer les tâches terminées & Déconnexion
// ==========================================
const btnSupprimerTerminees = document.querySelector("#supprimer-terminees");
if (btnSupprimerTerminees) {
    btnSupprimerTerminees.addEventListener("click", () => {
        taches = taches.filter(t => !t.terminee);
        afficherTaches();
    });
}

const btnDeconnexion = document.querySelector("#deconnexion");
if (btnDeconnexion) {
    btnDeconnexion.addEventListener("click", () => {
        bienvenue.textContent = `À bientôt, ${username} !`;
        setTimeout(() => {
            window.location.href = "login.html";
        }, 1000);
    });
}

// Lancer le chargement initial des tâches
chargerTaches();