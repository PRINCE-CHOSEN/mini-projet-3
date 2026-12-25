let taches = [];
let filtre = "toutes";

function chargerTaches() {
    let donnees = localStorage.getItem("taches");
    if (donnees) {
        taches = JSON.parse(donnees);
    }
}

function sauvegarderTaches() {
    localStorage.setItem("taches", JSON.stringify(taches));
}

function ajouterTache() {
    let champ = document.getElementById("taskInput");
    let texte = champ.value.trim();
    let message = document.getElementById("taskMessage");

    if (texte === "") {
        message.textContent = "Veuillez écrire une tâche.";
        return;
    }

    taches[taches.length] = [texte, false];
    champ.value = "";
    message.textContent = "";
    sauvegarderTaches();
    afficherTaches();
}

function afficherTaches() {
    let liste = document.getElementById("taskList");
    liste.innerHTML = "";

    for (let i = 0; i < taches.length; i++) {
        let visible = filtre === "toutes";

        if (filtre === "actives" && taches[i][1] === false) {
            visible = true;
        } else if (filtre === "terminees" && taches[i][1] === true) {
            visible = true;
        }

        if (visible) {
            liste.innerHTML += '<li><span class="taskText" id="tache' + i +
                '" onclick="terminerTache(' + i + ')"></span><button class="deleteButton" type="button" onclick="supprimerTache(' + i + ')">Supprimer</button></li>';
        }
    }

    for (let i = 0; i < taches.length; i++) {
        let visible = filtre === "toutes";

        if (filtre === "actives" && taches[i][1] === false) {
            visible = true;
        } else if (filtre === "terminees" && taches[i][1] === true) {
            visible = true;
        }

        if (visible) {
            let element = document.getElementById("tache" + i);
            element.textContent = taches[i][0];

            if (taches[i][1] === true) {
                element.classList.add("completed");
            } else {
                element.classList.remove("completed");
            }
        }
    }

    if (liste.innerHTML === "") {
        liste.innerHTML = "<li>Aucune tâche à afficher.</li>";
    }

    mettreAJourCompteur();
}

function terminerTache(i) {
    if (taches[i][1] === false) {
        taches[i][1] = true;
    } else {
        taches[i][1] = false;
    }

    sauvegarderTaches();
    afficherTaches();
}

function supprimerTache(i) {
    let nouvellesTaches = [];

    for (let j = 0; j < taches.length; j++) {
        if (j !== i) {
            nouvellesTaches[nouvellesTaches.length] = taches[j];
        }
    }

    taches = nouvellesTaches;
    sauvegarderTaches();
    afficherTaches();
}

function mettreAJourCompteur() {
    let compteur = 0;

    for (let i = 0; i < taches.length; i++) {
        if (taches[i][1] === false) {
            compteur++;
        }
    }

    if (compteur === 0) {
        document.getElementById("taskCount").textContent = "Aucune tâche restante";
    } else if (compteur === 1) {
        document.getElementById("taskCount").textContent = "1 tâche restante";
    } else {
        document.getElementById("taskCount").textContent = compteur + " tâches restantes";
    }
}

function filtrerTaches(choix) {
    filtre = choix;
    afficherTaches();
}

chargerTaches();
afficherTaches();
