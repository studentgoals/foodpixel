const toggle = document.querySelector(".toggle");
const nav = document.querySelector("#nav");
if (toggle && nav) {
  const closeMenu = () => {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Abrir menú");
  };
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeMenu();
  });
}
const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();
const contact = document.querySelector("#contact-link");
if (contact) {
  contact.addEventListener("click", event => {
    event.preventDefault();
    alert("Esta es una demostración de FoodPixel. Para activar reservas, configura el WhatsApp real del restaurante.");
  });
}