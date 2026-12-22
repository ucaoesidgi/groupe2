const copyBtn = document.getElementById("copyBtn");
const statusMsg = document.getElementById("statusMsg");
const email = "contact@ucao-uut.tg";

let resetTimer = null;

async function copyEmail(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return true;
  }

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();

  try {
    return document.execCommand("copy");
  } finally {
    document.body.removeChild(textarea);
  }
}

copyBtn.addEventListener("click", async () => {
  clearTimeout(resetTimer);

  try {
    const ok = await copyEmail(email);
    if (!ok) throw new Error("Copy failed");

    copyBtn.textContent = "Copié !";
    copyBtn.classList.add("is-copied");
    statusMsg.textContent = "Adresse e-mail copiée dans le presse-papiers.";
  } catch {
    copyBtn.textContent = "Échec copie";
    statusMsg.textContent = "Impossible de copier automatiquement l'adresse e-mail.";
  }

  resetTimer = setTimeout(() => {
    copyBtn.textContent = "Copier mail";
    copyBtn.classList.remove("is-copied");
  }, 1800);
});