
/* =================================
   CURVEXIO - INTERACTIONS
   ================================= */

// Animation des éléments au défilement

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }
    });
}, {
    threshold: 0.15
});

document.querySelectorAll(".reveal").forEach(element => {
    observer.observe(element);
});

// Animation du logo

const logo = document.querySelector(".logo");

if (logo) {
    logo.addEventListener("mouseenter", () => {
        logo.style.textShadow = "0 0 25px #00E5FF";
    });

    logo.addEventListener("mouseleave", () => {
        logo.style.textShadow = "0 0 15px #A66A3F";
    });
}

// Année automatique dans le footer

const year = document.querySelector("#year");

if (year) {
    year.textContent = new Date().getFullYear();
}

// Bouton de retour en haut

const topButton = document.querySelector("#back-to-top");

if (topButton) {
    window.addEventListener("scroll", () => {
        topButton.style.display =
            window.scrollY > 400 ? "block" : "none";
    });

    topButton.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

// Message dans la console

console.log(
    "%c CURVEXIO ",
    "background:#101D35;color:#F4C542;font-size:25px;font-weight:bold;padding:10px"
);

console.log("Bienvenue dans le monde de Curvexio !");
