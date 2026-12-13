// TP3 · Partie A : la page de connexion
// Votre code ici
// ==========================================
// ÉTAPE 1 : Préparer le script
// ==========================================
const formulaire = document.querySelector("#formulaire");
const inputUsername = document.querySelector("#username");
const inputPassword = document.querySelector("#password");
const erreurPassword = document.querySelector("#erreur-password");
const bouton = document.querySelector("#bouton");
const message = document.querySelector("#message");

const MOT_DE_PASSE = "javascript2026";

// Fonction fléchée pour vérifier la longueur du mot de passe (>= 8 caractères)
const longueurValide = password => password.length >= 8;

// Fonction Bonus : attendre(ms) qui retourne une Promise
const attendre = ms => new Promise(resolve => setTimeout(resolve, ms));

// ==========================================
// ÉTAPE 2 : Valider le mot de passe en direct
// ==========================================
inputPassword.addEventListener("input", () => {
    if (!longueurValide(inputPassword.value)) {
        erreurPassword.textContent = "Le mot de passe doit contenir au moins 8 caractères.";
    } else {
        erreurPassword.textContent = "";
    }
});

// ==========================================
// ÉTAPE 3 : Vérifier la saisie avec throw
// ==========================================
function verifierSaisie(username, password) {
    if (username === "" || password === "") {
        throw new Error("Veuillez remplir tous les champs.");
    }
    if (!longueurValide(password)) {
        throw new Error("Le mot de passe doit contenir au moins 8 caractères.");
    }
}

// ==========================================
// ÉTAPE 4 : Simuler le serveur avec une Promise
// ==========================================
async function verifierConnexion(username, password) {
    // Utilisation de attendre(1500) au lieu de setTimeout (Bonus)
    await attendre(1500);

    if (password === MOT_DE_PASSE) {
        return "Connexion réussie";
    } else {
        throw new Error("Nom d'utilisateur ou mot de passe incorrect.");
    }
}

// ==========================================
// ÉTAPE 5 : Se connecter avec async / await
// ==========================================
formulaire.addEventListener("submit", async (e) => {
    e.preventDefault(); // Bloquer le rechargement de la page

    // Réinitialiser le message d'erreur
    message.textContent = "";
    message.classList.remove("erreur");

    const username = inputUsername.value.trim();
    const password = inputPassword.value;

    try {
        // 1. Vérifier les champs
        verifierSaisie(username, password);

        // 2. Désactiver le bouton pendant l'attente
        bouton.disabled = true;
        bouton.textContent = "Connexion...";

        // 3. Attendre la réponse du faux serveur
        await verifierConnexion(username, password);

        // 4. Redirection vers la page To-Do avec le nom dans l'URL
        window.location.href = `todo.html?username=${encodeURIComponent(username)}`;

    } catch (erreur) {
        // Afficher le message d'erreur en rouge
        message.textContent = erreur.message;
        message.classList.add("erreur");
    } finally {
        // Réactiver le bouton dans tous les cas
        bouton.disabled = false;
        bouton.textContent = "Se connecter";
    }
});