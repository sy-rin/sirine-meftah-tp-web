
// MENU MOBILE
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");
    menuToggle.textContent = isOpen ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", isOpen);
});

// Fermer le menu après un clic sur un lien
document.querySelectorAll(".nav-links a").forEach(function(link) {
    link.addEventListener("click", function() {
        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

// FORMULAIRE DE RESERVATION
const reservationForm = document.getElementById("reservation-form");
const reservationMessage = document.getElementById("reservation-message");
const dateInput = document.getElementById("client-date");

// Empêcher de choisir une date passée
dateInput.min = new Date().toISOString().split("T")[0];

reservationForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("client-name").value.trim();
    const date = dateInput.value;
    const people = document.getElementById("people").value;

    if (!name || !date || !people) {
        reservationMessage.textContent = "Veuillez remplir tous les champs.";
        reservationMessage.style.color = "red";
        return;
    }

    const selectedDate = new Date(date + "T00:00:00");
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
        reservationMessage.textContent = "Veuillez choisir une date valide.";
        reservationMessage.style.color = "red";
        return;
    }

    reservationMessage.textContent =
        "Merci " + name + " ! Votre demande de réservation pour " +
        people + " personne(s) a été prise en compte.";

    reservationMessage.style.color = "green";
    reservationForm.reset();

    dateInput.min = new Date().toISOString().split("T")[0];
});
