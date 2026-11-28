const serverButton = document.getElementById("serverIp");
const copyMessage = document.getElementById("copyMessage");
const ipText = document.getElementById("ipText");

if (serverButton) {
  serverButton.addEventListener("click", async () => {
    const address = serverButton.dataset.copy;

    if (!address || address === "À RENSEIGNER") {
      copyMessage.textContent = "L'adresse du serveur n'a pas encore été configurée.";
      return;
    }

    try {
      await navigator.clipboard.writeText(address);
      copyMessage.textContent = "Adresse copiée ! Tu peux rejoindre Curvexio.";
    } catch (error) {
      copyMessage.textContent = "La copie automatique n'a pas fonctionné.";
    }
  });
}
