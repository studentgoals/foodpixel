// Brasa 21 — interacciones de la demo FoodPixel
const menuButton = document.querySelector(".toggle");
const nav = document.querySelector("header nav");

if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
    menuButton.textContent = isOpen ? "×" : "☰";
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Abrir menú");
      menuButton.textContent = "☰";
    });
  });
}

// Sustituir por el número real del restaurante antes de publicar.
// Formato internacional: código de país + número, sin +, espacios ni guiones.
const whatsappNumber = "51999999999";
const whatsappLink = document.querySelector("#whatsapp");
if (whatsappLink) {
  const message = encodeURIComponent("Hola, quisiera hacer un pedido en Brasa 21.");
  whatsappLink.href = `https://wa.me/${whatsappNumber}?text=${message}`;
  whatsappLink.target = "_blank";
  whatsappLink.rel = "noopener noreferrer";
}

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();
