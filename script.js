// PERSONALISE THESE VALUES BEFORE PUBLISHING
const PROFILE = {
  email: "YOUR_EMAIL@example.com",
  linkedin: "https://www.linkedin.com/in/YOUR-LINKEDIN-USERNAME/"
};

document.getElementById("year").textContent = new Date().getFullYear();

const emailLink = document.getElementById("email-link");
const emailText = document.getElementById("email-text");
if (PROFILE.email && !PROFILE.email.startsWith("YOUR_")) {
  emailLink.href = `mailto:${PROFILE.email}`;
  emailText.textContent = PROFILE.email;
}

const linkedinLink = document.getElementById("linkedin-link");
const linkedinText = document.getElementById("linkedin-text");
if (PROFILE.linkedin && !PROFILE.linkedin.includes("YOUR-LINKEDIN")) {
  linkedinLink.href = PROFILE.linkedin;
  linkedinText.textContent = "View my profile";
}

const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
}));

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

const backTop = document.querySelector(".back-top");
window.addEventListener("scroll", () => {
  backTop.classList.toggle("visible", window.scrollY > 500);
});
backTop.addEventListener("click", () => window.scrollTo({top: 0, behavior: "smooth"}));
