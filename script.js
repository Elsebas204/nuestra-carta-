const openButton = document.getElementById("openLetter");
const envelopeWrap = document.getElementById("envelopeWrap");
const letterContent = document.getElementById("letterContent");
const hint = document.getElementById("hint");

openButton.addEventListener("click", () => {
  const isOpen = openButton.dataset.open === "true";

  if (!isOpen) {
    envelopeWrap.classList.add("opened");
    letterContent.classList.add("visible");
    letterContent.setAttribute("aria-hidden", "false");
    openButton.dataset.open = "true";
    openButton.innerHTML = '<span>Volver a leer</span><span class="button-arrow">♡</span>';
    hint.textContent = "Cada palabra está aquí para ti.";
    window.setTimeout(() => {
      letterContent.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 450);
  } else {
    letterContent.scrollIntoView({ behavior: "smooth", block: "start" });
  }
});
