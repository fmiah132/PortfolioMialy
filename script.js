// ---------------------------
// 1️⃣ Validation du formulaire de contact
// ---------------------------
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const nom = this.nom.value.trim();
  const email = this.email.value.trim();
  const message = this.message.value.trim();
  const formMessage = document.getElementById("formMessage");

  // Vérification des champs vides
  if (nom === "" || email === "" || message === "") {
    formMessage.textContent = "Veuillez remplir tous les champs.";
    formMessage.style.color = "red";
    return;
  }

  // Vérification du format email
  if (!/\S+@\S+\.\S+/.test(email)) {
    formMessage.textContent = "Veuillez entrer un email valide.";
    formMessage.style.color = "red";
    return;
  }

  // Formulaire valide
  formMessage.textContent = "Merci pour votre message, je vous répondrai rapidement !";
  formMessage.style.color = "green";
  this.reset();
});

// ---------------------------
// 2️⃣ Animations compétences et projets (au scroll)
// ---------------------------
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, { threshold: 0.3 });

// Observer compétences et projets
document.querySelectorAll(".card, .projet").forEach(el => observer.observe(el));

// ---------------------------
// 3️⃣ Hover effet sur projets
// ---------------------------
document.querySelectorAll(".projet").forEach(card => {
  card.addEventListener("mouseenter", () => {
    card.style.transform = "translateY(-8px)";
    card.style.transition = "transform 0.3s ease, box-shadow 0.3s ease";
    card.style.boxShadow = "0 12px 24px rgba(0,0,0,0.2)";
  });
  card.addEventListener("mouseleave", () => {
    card.style.transform = "translateY(0)";
    card.style.boxShadow = "0 6px 16px rgba(0,0,0,0.1)";
  });
});

// ---------------------------
// 4️⃣ Modals projets
// ---------------------------
const modalBtns = document.querySelectorAll(".btn-projet");
const modals = document.querySelectorAll(".modal");
const closeBtns = document.querySelectorAll(".close");

modalBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const modal = document.getElementById(btn.dataset.modal);
    modal.style.display = "block";
  });
});

closeBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    btn.closest(".modal").style.display = "none";
  });
});

window.addEventListener("click", e => {
  modals.forEach(modal => {
    if (e.target === modal) modal.style.display = "none";
  });
});

// ---------------------------
// 5️⃣ Smooth scroll navigation
// ---------------------------
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});
