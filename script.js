
// MENU MOBILE
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");

if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");

    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute(
      "aria-label",
      isOpen ? "Fermer le menu" : "Ouvrir le menu"
    );
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Ouvrir le menu");
    });
  });
}

// ANIMATIONS AU DÉFILEMENT
const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealElements.forEach((element) => {
    revealObserver.observe(element);
  });
} else {
  revealElements.forEach((element) => {
    element.classList.add("visible");
  });
}

// ANNÉE AUTOMATIQUE
const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// COPIE DE L'ADRESSE MINECRAFT
const copyButton = document.getElementById("copy-ip");
const toast = document.getElementById("toast");
const serverIp = document.getElementById("server-ip");

function showToast(message) {
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

if (copyButton) {
  copyButton.addEventListener("click", async () => {
    const address = serverIp?.dataset.address?.trim() || "";

    if (!address || address === "À RENSEIGNER") {
      showToast("L'adresse du serveur sera bientôt disponible.");
      return;
    }

    try {
      await navigator.clipboard.writeText(address);
      showToast("Adresse du serveur copiée !");
    } catch {
      showToast("Copie impossible : sélectionne l'adresse manuellement.");
    }
  });
}
