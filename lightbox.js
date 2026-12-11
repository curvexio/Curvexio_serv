// Agrandissement des images au clic (comme sur la page Tutoriel)
(function () {
  var modal = document.createElement("div");
  modal.className = "image-modal";
  modal.id = "imageModal";
  modal.innerHTML = '<button class="close-modal" aria-label="Fermer">\u00d7</button><img id="modalImage" src="" alt="Image agrandie">';
  document.body.appendChild(modal);

  var modalImage = modal.querySelector("img");

  function closeImage() {
    modal.classList.remove("active");
    modalImage.src = "";
  }

  modal.addEventListener("click", closeImage);

  document.querySelectorAll("main img").forEach(function (image) {
    if (image.closest("a")) return;
    image.addEventListener("click", function (event) {
      event.stopPropagation();
      modalImage.src = this.src;
      modalImage.alt = this.alt;
      modal.classList.add("active");
    });
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeImage();
    }
  });
})();
