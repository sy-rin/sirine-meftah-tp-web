
/* ==============================
   1. MODE SOMBRE / CLAIR
============================== */

const themeButton = document.getElementById("theme-toggle");

themeButton.addEventListener("click", function() {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeButton.textContent = "☀️";
    } else {
        themeButton.textContent = "🌙";
    }

});

/* ==============================
   2. RETOUR EN HAUT
============================== */

const topButton = document.getElementById("back-to-top");

window.addEventListener("scroll", function() {

    if (window.scrollY > 300) {
        topButton.style.display = "block";
    } else {
        topButton.style.display = "none";
    }

});

topButton.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

/* ==============================
   3. FORMULAIRE DE CONTACT
============================== */

const contactForm = document.getElementById("contact-form");
const formMessage = document.getElementById("form-message");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || message === "") {

        formMessage.textContent = "Veuillez remplir tous les champs.";
        formMessage.style.color = "red";

    } else {

        formMessage.textContent = "Merci " + name + " ! Votre message est validé.";
        formMessage.style.color = "green";

        contactForm.reset();

    }

});

