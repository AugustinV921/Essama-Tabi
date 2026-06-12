let plateau = [
    5, 5, 5, 5, 5, 5, 5,
    5, 5, 5, 5, 5, 5, 5
];

let joueur = 1;

let score1 = 0;
let score2 = 0;

let partieTerminee = false;

/* ==========================================
   AFFICHAGE DU PLATEAU
========================================== */

function afficherPlateau() {

    const ligneJ1 =
        document.getElementById("ligne-joueur1");

    const ligneJ2 =
        document.getElementById("ligne-joueur2");

    ligneJ1.innerHTML = "";
    ligneJ2.innerHTML = "";

    /* Ligne supérieure (joueur 2)
       affichée de droite à gauche */
    for (let i = 13; i >= 7; i--) {

        const caseJeu =
            document.createElement("div");

        caseJeu.className = "case joueur2";

        if (plateau[i] === 0)
            caseJeu.classList.add("vide");

        caseJeu.textContent = plateau[i];

        caseJeu.onclick = () => jouer(i);

        ligneJ2.appendChild(caseJeu);
    }

    /* Ligne inférieure (joueur 1) */
    for (let i = 0; i <= 6; i++) {

        const caseJeu =
            document.createElement("div");

        caseJeu.className = "case joueur1";

        if (plateau[i] === 0)
            caseJeu.classList.add("vide");

        caseJeu.textContent = plateau[i];

        caseJeu.onclick = () => jouer(i);

        ligneJ1.appendChild(caseJeu);
    }

    majScores();
}

/* ==========================================
   VERIFICATION DU CAMP
========================================== */

function caseAutorisee(index) {

    if (joueur === 1)
        return index >= 0 && index <= 6;

    return index >= 7 && index <= 13;
}

/* ==========================================
   JOUER UN COUP
========================================== */

function jouer(index) {

    if (partieTerminee)
        return;

    if (!caseAutorisee(index))
        return;

    if (plateau[index] === 0)
        return;

    let graines = plateau[index];

    plateau[index] = 0;

    let position = index;

    while (graines > 0) {

        position = (position + 1) % 14;

        plateau[position]++;

        graines--;
    }

    capturer(position);

    afficherPlateau();

    verifierFin();

    if (!partieTerminee)
        changerJoueur();
}

/* ==========================================
   CAPTURE
========================================== */

function capturer(position) {

    let estDansCampAdverse = false;

    if (joueur === 1)
        estDansCampAdverse = position >= 7;

    else
        estDansCampAdverse = position <= 6;

    if (!estDansCampAdverse)
        return;

    if (
        plateau[position] === 2 ||
        plateau[position] === 3
    ) {

        let gain = plateau[position];

        plateau[position] = 0;

        if (joueur === 1)
            score1 += gain;
        else
            score2 += gain;

        majScores();
    }
}

/* ==========================================
   CHANGEMENT DE JOUEUR
========================================== */

function changerJoueur() {

    joueur = (joueur === 1) ? 2 : 1;

    document.getElementById("tour")
        .textContent =
        "Tour du Joueur " + joueur;
}

/* ==========================================
   MISE A JOUR DES SCORES
========================================== */

function majScores() {

    document.getElementById("score1")
        .textContent = score1;

    document.getElementById("score2")
        .textContent = score2;
}

/* ==========================================
   VERIFICATION FIN DE PARTIE
========================================== */

function verifierFin() {

    let grainesJ1 =
        plateau.slice(0, 7)
        .reduce((a, b) => a + b, 0);

    let grainesJ2 =
        plateau.slice(7, 14)
        .reduce((a, b) => a + b, 0);

    if (
        grainesJ1 === 0 ||
        grainesJ2 === 0 ||
        score1 >= 35 ||
        score2 >= 35
    ) {

        partieTerminee = true;

        let message = "";

        if (score1 > score2)
            message = "🏆 Joueur 1 gagne !";

        else if (score2 > score1)
            message = "🏆 Joueur 2 gagne !";

        else
            message = "🤝 Match nul !";

        document.getElementById("gagnant")
            .textContent = message;

        setTimeout(() => {
            alert(message);
        }, 200);
    }
}

/* ==========================================
   NOUVELLE PARTIE
========================================== */

function nouvellePartie() {

    plateau = [
        5, 5, 5, 5, 5, 5, 5,
        5, 5, 5, 5, 5, 5, 5
    ];

    score1 = 0;
    score2 = 0;

    joueur = 1;

    partieTerminee = false;

    document.getElementById("tour")
        .textContent =
        "Tour du Joueur 1";

    document.getElementById("gagnant")
        .textContent = "";

    afficherPlateau();
}

/* ==========================================
   INITIALISATION
========================================== */

afficherPlateau();