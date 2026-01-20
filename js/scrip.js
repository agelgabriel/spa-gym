document.addEventListener("DOMContentLoaded", () => {

  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      navLinks.classList.toggle("show");
    });
  }

  const links = document.querySelectorAll(".nav-links a");
  const current = window.location.pathname.split("/").pop() || "index.html";

  links.forEach(link => {
    const href = link.getAttribute("href");
    if (href === current || (href === "index.html" && current === "")) {
      link.classList.add("active");
    }
  });

  const bookingForm = document.getElementById("bookingForm");
  if (bookingForm) {
    bookingForm.addEventListener("submit", e => {
      e.preventDefault();
      alert("Solicitud recibida. Te confirmaremos vía correo o teléfono.");
      bookingForm.reset();
    });
  }

  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", e => {
      e.preventDefault();
      alert("Mensaje enviado. Gracias por contactarnos.");
      contactForm.reset();
    });
  }

});
[12:14 p.m., 20/1/2026] Angel: /* …
[12:19 p.m., 20/1/2026] Angel: document.querySelectorAll(".promo-card, .treat-card").forEach(card => {
  card.addEventListener("click", () => {
    card.classList.toggle("active");
  });
});