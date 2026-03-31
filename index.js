// NAVBAR SCROLL
window.addEventListener("scroll", function () {
  const navbar = document.querySelector(".navbar");
  navbar.classList.toggle("scrolled", window.scrollY > 50);
});

// REVEAL ANIMATION
function revealOnScroll() {
  const elements = document.querySelectorAll(".reveal");

  elements.forEach((el) => {
    const windowHeight = window.innerHeight;
    const elementTop = el.getBoundingClientRect().top;

    if (elementTop < windowHeight - 100) {
      el.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);

// MENU MOBILE
const toggle = document.getElementById("menu-toggle");
const menu = document.getElementById("menu");
const overlay = document.getElementById("menu-overlay");

// ABRIR / FECHAR MENU
toggle.addEventListener("click", () => {
  menu.classList.toggle("active");
  overlay.classList.toggle("active");

  if (menu.classList.contains("active")) {
    toggle.textContent = "✖";
  } else {
    toggle.textContent = "☰";
  }
  if (menu.classList.contains("active")) {
    document.body.style.overflow = "hidden";
  } else {
    document.body.style.overflow = "auto";
  }
});

// FECHAR AO CLICAR NOS LINKS
const menuLinks = document.querySelectorAll(".menu a");

menuLinks.forEach((link) => {
  link.addEventListener("click", () => {
    document.body.style.overflow = "auto";
    menu.classList.remove("active");
    overlay.classList.remove("active");
    toggle.textContent = "☰";
  });
});

// FECHAR AO CLICAR NO OVERLAY
overlay.addEventListener("click", () => {
  document.body.style.overflow = "auto";
  menu.classList.remove("active");
  overlay.classList.remove("active");
  toggle.textContent = "☰";
});

// EFEITO CARD MINI
const cards = document.querySelectorAll(".card-mini");

cards.forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    card.style.setProperty("--x", x + "px");
    card.style.setProperty("--y", y + "px");
  });
});

// FORMULÁRIO
const form = document.getElementById("form-contato");
const btn = form.querySelector(".btn-enviar");
const popup = document.getElementById("popup-sucesso");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  btn.classList.add("loading");
  btn.querySelector(".texto-btn").innerText = "Enviando...";

  const formData = new FormData(form);

  try {
    await fetch(form.action, {
      method: "POST",
      body: formData,
    });

    form.reset();

    btn.classList.remove("loading");
    btn.querySelector(".texto-btn").innerText = "Enviar mensagem";

    popup.classList.add("ativo");
  } catch (error) {
    btn.classList.remove("loading");
    btn.querySelector(".texto-btn").innerText = "Erro ao enviar 😢";
  }
});

// FECHAR POPUP
function fecharPopup() {
  popup.classList.remove("ativo");
}
