// Hiba KS Portfolio — simple vanilla JavaScript interactions

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navItems = document.querySelectorAll(".nav-link");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

navItems.forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Typing animation in the hero section
const typedText = document.getElementById("typedText");
const phrases = ["BCA student", "curious learner", "future developer"];
let phraseIndex = 0;
let letterIndex = 0;
let deleting = false;

function typeWords() {
  const currentPhrase = phrases[phraseIndex];
  typedText.textContent = currentPhrase.substring(0, letterIndex);
  if (!deleting && letterIndex < currentPhrase.length) {
    letterIndex++;
    setTimeout(typeWords, 95);
  } else if (deleting && letterIndex > 0) {
    letterIndex--;
    setTimeout(typeWords, 45);
  } else {
    deleting = !deleting;
    if (!deleting) phraseIndex = (phraseIndex + 1) % phrases.length;
    setTimeout(typeWords, 850);
  }
}
typeWords();

// Reveal elements as they enter the screen
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(item => revealObserver.observe(item));

// Highlight the navigation link for the section currently in view
const pageSections = document.querySelectorAll("main section[id]");
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navItems.forEach(link => {
        link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
      });
    }
  });
}, { rootMargin: "-35% 0px -55% 0px" });
pageSections.forEach(section => sectionObserver.observe(section));

// Dark / light theme toggle. Dark is the default theme.
const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");
  const lightIsOn = document.body.classList.contains("light-mode");
  themeToggle.textContent = lightIsOn ? "☾" : "☼";
  themeToggle.setAttribute("aria-label", lightIsOn ? "Switch to dark theme" : "Switch to light theme");
});

// Back-to-top button
const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
  backToTop.classList.toggle("show", window.scrollY > 450);
});
backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// Project links are placeholders until you add your own repository/demo URLs.
document.querySelectorAll(".project-action").forEach(link => {
  link.addEventListener("click", event => {
    if (link.getAttribute("href") === "#") {
      event.preventDefault();
      alert(link.dataset.placeholder || "Add your project link here.");
    }
  });
});

// Certificate preview modal
const certificateModal = document.getElementById("certificateModal");
const modalTitle = document.getElementById("modalTitle");
const modalDetail = document.getElementById("modalDetail");
document.querySelectorAll(".certificate-view").forEach(button => {
  button.addEventListener("click", () => {
    modalTitle.textContent = button.dataset.title;
    modalDetail.textContent = button.dataset.detail;
    certificateModal.classList.add("open");
  });
});
function closeCertificateModal() {
  certificateModal.classList.remove("open");
}
document.getElementById("modalClose").addEventListener("click", closeCertificateModal);
certificateModal.addEventListener("click", event => {
  if (event.target === certificateModal) closeCertificateModal();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeCertificateModal();
});

// Front-end-only contact form validation. No message is sent or stored.
const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");
contactForm.addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const subject = document.getElementById("subject").value.trim();
  const message = document.getElementById("message").value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!name || !email || !subject || !message) {
    formFeedback.textContent = "Please complete all fields.";
    formFeedback.classList.add("error");
  } else if (!emailPattern.test(email)) {
    formFeedback.textContent = "Please enter a valid email address.";
    formFeedback.classList.add("error");
  } else {
    formFeedback.textContent = "Looks good! This demo has validated your message, but it has not been sent.";
    formFeedback.classList.remove("error");
    contactForm.reset();
  }
});

// Automatically display the current year in the footer.
document.getElementById("year").textContent = new Date().getFullYear();
