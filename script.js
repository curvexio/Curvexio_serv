const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");

if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Fermer le menu" : "Ouvrir le menu");
  });

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });
}

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(element => revealObserver.observe(element));

document.getElementById("year").textContent = new Date().getFullYear();

// Remplace cette valeur dans index.html lorsque l'adresse officielle du serveur sera connue.
const serverAddress = document.getElementById("server-ip")?.textContent.trim();
const copyButton = document.getElementById("copy-ip");
const toast = document.getElementById("toast");

copyButton?.addEventListener("click", async () => {
  if (!serverAddress || serverAddress === "À RENSEIGNER") {
    toast.textContent = "L'adresse du serveur n'a pas encore été renseignée.";
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2600);
    return;
  }
  try {
    await navigator.clipboard.writeText(serverAddress);
    toast.textContent = "Adresse copiée !";
  } catch {
    toast.textContent = "Copie impossible : sélectionne l'adresse manuellement.";
  }
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2600);
});
