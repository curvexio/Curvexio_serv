
/* =================================
   CURVEXIO - INTERACTIONS
   ================================= */

// ANIMATIONS AU DÉFILEMENT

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

// ANIMATION DU LOGO

const logo = document.querySelector(".logo");

if (logo) {
    logo.addEventListener("mouseenter", () => {
        logo.style.textShadow = "0 0 25px #00E5FF";
    });

    logo.addEventListener("mouseleave", () => {
        logo.style.textShadow = "0 0 15px #A66A3F";
    });
}

// ANNÉE AUTOMATIQUE

const year = document.querySelector("#year");

if (year) {
    year.textContent = new Date().getFullYear();
}

// RETOUR EN HAUT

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

// COPIER L'ADRESSE MINECRAFT

const copyButton = document.querySelector("#copy-ip");
const copyMessage = document.querySelector("#copy-message");

// À MODIFIER AVEC TON IP MINECRAFT
const serverIP = "TON-IP-MINECRAFT";

if (copyButton && copyMessage) {
    copyButton.addEventListener("click", async () => {
        try {
            await navigator.clipboard.writeText(serverIP);

            copyMessage.textContent =
                "✓ Adresse copiée ! À bientôt sur Curvexio !";

            copyMessage.style.color = "#00E5FF";

        } catch (error) {
            copyMessage.textContent =
                "Impossible de copier l'adresse.";

            copyMessage.style.color = "#FFE66D";
        }
    });
}

// CONSOLE

console.log(
    "%c CURVEXIO ",
    "background:#101D35;color:#F4C542;font-size:25px;font-weight:bold;padding:10px"
);

console.log("Bienvenue dans le monde de Curvexio !");
