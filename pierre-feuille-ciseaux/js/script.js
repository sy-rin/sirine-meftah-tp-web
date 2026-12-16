const buttons = document.querySelectorAll(".choice");

const result = document.getElementById("result");

const playerScore = document.getElementById("player-score");

const computerScore = document.getElementById("computer-score");

const resetButton = document.getElementById("reset");

// Initialisation des scores
let playerPoints = 0;
let computerPoints = 0;

// Les choix possibles
const choices = ["pierre", "feuille", "ciseaux"];

// Fonction pour jouer
function playGame(playerChoice) {

    // Choix aléatoire de l'ordinateur
    const computerChoice = choices[
        Math.floor(Math.random() * choices.length)
    ];

    // Comparaison des choix
    if (playerChoice === computerChoice) {

        result.textContent = "Égalité ! 🤝";

    } else if (
        (playerChoice === "pierre" && computerChoice === "ciseaux") ||
        (playerChoice === "feuille" && computerChoice === "pierre") ||
        (playerChoice === "ciseaux" && computerChoice === "feuille")
    ) {

        result.textContent = "Bravo ! Tu as gagné 🎉";
        playerPoints++;

    } else {

        result.textContent = "Tu as perdu ! 😢";
        computerPoints++;

    }

    // Mise à jour des scores
    playerScore.textContent = playerPoints;
    computerScore.textContent = computerPoints;
}

// Événement sur les trois boutons
buttons.forEach(function(button) {

    button.addEventListener("click", function() {

        const playerChoice = button.dataset.choice;

        playGame(playerChoice);

    });

});

// Réinitialisation du jeu
resetButton.addEventListener("click", function() {

    playerPoints = 0;
    computerPoints = 0;

    playerScore.textContent = 0;
    computerScore.textContent = 0;

    result.textContent = "Fais ton premier choix !";

});
