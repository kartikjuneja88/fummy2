// Fummy — shared site behaviour
const WHATSAPP_NUMBER = "917599980757";

function waLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

document.addEventListener("DOMContentLoaded", () => {
  // Mobile navigation
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");

  if (toggle && links) {
    toggle.addEventListener("click", () => {
      const open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });

    links.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => links.classList.remove("open"));
    });
  }

  // General WhatsApp buttons
  document.querySelectorAll("[data-wa-general]").forEach(button => {
    button.href = waLink(
      "Hi Fummy! I'd like to know more about your cookies and rusks range."
    );
    button.target = "_blank";
    button.rel = "noopener";
  });

  // Product-specific WhatsApp buttons
  document.querySelectorAll("[data-wa-product]").forEach(button => {
    const product = button.dataset.waProduct;
    button.href = waLink(
      `Hi Fummy! I'd like to enquire about ${product}. Please share availability and current pricing.`
    );
    button.target = "_blank";
    button.rel = "noopener";
  });

  // Floating WhatsApp button
  const floatButton = document.querySelector("[data-wa-float]");
  if (floatButton) {
    floatButton.href = waLink(
      "Hi Fummy! I have a question about your products."
    );
    floatButton.target = "_blank";
    floatButton.rel = "noopener";
  }

  // Product filtering
  const filterButtons = document.querySelectorAll(".filter-btn");
  const productCards = document.querySelectorAll(".product-card");

  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;

      filterButtons.forEach(btn => btn.classList.remove("active"));
      button.classList.add("active");

      productCards.forEach(card => {
        const show = filter === "all" || card.dataset.category === filter;
        card.style.display = show ? "" : "none";
      });
    });
  });

  // Contact form -> WhatsApp
  const form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", event => {
      event.preventDefault();

      const name = form.elements.name.value.trim();
      const phone = form.elements.phone.value.trim();
      const need = form.elements.need.value;
      const message = form.elements.message.value.trim();

      if (!name || !need || !message) {
        alert("Please fill in the required fields.");
        return;
      }

      const text =
        `Hi Fummy! I'm ${name}.` +
        `\nEnquiry type: ${need}` +
        (phone ? `\nPhone: ${phone}` : "") +
        `\nMessage: ${message}`;

      window.open(waLink(text), "_blank", "noopener");
      form.reset();
    });
  }

  // FAQ accordion
  document.querySelectorAll(".faq-item").forEach(item => {
    const question = item.querySelector(".faq-q");
    if (!question) return;

    question.addEventListener("click", () => {
      const wasOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item.open")
        .forEach(openItem => openItem.classList.remove("open"));

      if (!wasOpen) item.classList.add("open");
    });
  });

  // Scroll reveal
  const revealItems = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("in"));
  }

  // Current year
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
});
