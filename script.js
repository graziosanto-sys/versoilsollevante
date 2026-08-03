
const header = document.getElementById("header");
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
const modal = document.getElementById("contributionModal");
const openModalButton = document.getElementById("openModal");
const closeModalButtons = document.querySelectorAll("[data-close-modal]");
const copyIbanButton = document.getElementById("copyIban");
const ibanText = document.getElementById("ibanText");

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 40);
});

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

function openModal() {
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

openModalButton.addEventListener("click", openModal);
closeModalButtons.forEach(button => button.addEventListener("click", closeModal));

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && modal.classList.contains("open")) closeModal();
});

copyIbanButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(ibanText.textContent.trim());
    copyIbanButton.textContent = "IBAN copiato";
    setTimeout(() => copyIbanButton.textContent = "Copia IBAN", 1600);
  } catch {
    copyIbanButton.textContent = "Seleziona e copia";
  }
});

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(element => revealObserver.observe(element));
