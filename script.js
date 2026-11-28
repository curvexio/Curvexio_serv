const serverButton = document.getElementById("serverIp");
const copyMessage = document.getElementById("copyMessage");

if (serverButton) {
  serverButton.addEventListener("click", async () => {
    const address = serverButton.dataset.copy;

    try {
      await navigator.clipboard.writeText(address);
      copyMessage.textContent = "Adresse copiée ! Tu peux rejoindre Curvexio.";
    } catch (error) {
      copyMessage.textContent = "La copie automatique n'a pas fonctionné.";
    }
  });
}
