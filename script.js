// Brasa 21 — interacciones de la demo FoodPixel
const menuButton = document.querySelector(".toggle");
const nav = document.querySelector("#site-nav");

if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
    menuButton.textContent = isOpen ? "×" : "☰";
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Abrir menú");
      menuButton.textContent = "☰";
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("open")) {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Abrir menú");
      menuButton.textContent = "☰";
      menuButton.focus();
    }
  });
}

// No usamos un número inventado: WhatsApp permite elegir el contacto.
// Al entregar la web a un negocio, configurar su número real en formato internacional.
const whatsappLink = document.querySelector("#whatsapp");
if (whatsappLink) {
  const message = encodeURIComponent("Hola, quisiera hacer un pedido en Brasa 21.");
  whatsappLink.href = `https://wa.me/?text=${message}`;
  whatsappLink.target = "_blank";
  whatsappLink.rel = "noopener noreferrer";
}

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();
