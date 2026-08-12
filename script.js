// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

menuToggle.addEventListener("click", () => {
  navbar.classList.toggle("show");
  const icon = menuToggle.querySelector("i");
  icon.classList.toggle("fa-bars");
  icon.classList.toggle("fa-xmark");
});

document.querySelectorAll(".navbar a").forEach(link => {
  link.addEventListener("click", () => {
    navbar.classList.remove("show");
    const icon = menuToggle.querySelector("i");
    icon.classList.add("fa-bars");
    icon.classList.remove("fa-xmark");
  });
});

// Typing animation
const typingText = document.querySelector(".typing-text");
const words = ["Biology Student", "Laboratory Assistant", "Freelancer"];
let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
  const word = words[wordIndex];

  if (!deleting) {
    typingText.textContent = word.substring(0, charIndex + 1);
    charIndex++;

    if (charIndex === word.length) {
      deleting = true;
      setTimeout(typeEffect, 1200);
      return;
    }
  } else {
    typingText.textContent = word.substring(0, charIndex - 1);
    charIndex--;

    if (charIndex === 0) {
      deleting = false;
      wordIndex = (wordIndex + 1) % words.length;
    }
  }

  setTimeout(typeEffect, deleting ? 55 : 90);
}
typeEffect();

// Active navbar item while scrolling
const sections = document.querySelectorAll("section[id]");
const links = document.querySelectorAll(".navbar a");

function setActiveLink() {
  const scrollPosition = window.scrollY + 150;

  sections.forEach(section => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute("id");

    if (scrollPosition >= top && scrollPosition < top + height) {
      links.forEach(link => link.classList.remove("active"));
      const active = document.querySelector(`.navbar a[href="#${id}"]`);
      if (active) active.classList.add("active");
    }
  });
}
window.addEventListener("scroll", setActiveLink);

// Scroll reveal
const revealItems = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealItems.forEach(item => observer.observe(item));

// Testimonial slider
const testimonials = [
  {
    quote: "Monica delivered a clean and professional website. The final result was responsive, modern, and exactly what we needed.",
    name: "Sarah Johnson",
    role: "Product Manager"
  },
  {
    quote: "The communication was excellent and every detail was handled carefully. I would definitely work with Monica again.",
    name: "Daniel Carter",
    role: "Startup Founder"
  },
  {
    quote: "A beautiful interface, smooth interactions, and very solid front-end work. Highly recommended.",
    name: "Emily Wilson",
    role: "Creative Director"
  }
];

let testimonialIndex = 0;

function renderTestimonial() {
  const item = testimonials[testimonialIndex];
  document.getElementById("quoteText").textContent = item.quote;
  document.getElementById("quoteName").textContent = item.name;
  document.getElementById("quoteRole").textContent = item.role;
}

document.getElementById("prev").addEventListener("click", () => {
  testimonialIndex = (testimonialIndex - 1 + testimonials.length) % testimonials.length;
  renderTestimonial();
});

document.getElementById("next").addEventListener("click", () => {
  testimonialIndex = (testimonialIndex + 1) % testimonials.length;
  renderTestimonial();
});

// Contact form demo
document.getElementById("contactForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const message = document.getElementById("formMessage");
  message.textContent = "Pesan berhasil disiapkan. Hubungkan form ini ke backend/email service untuk pengiriman nyata.";
  event.target.reset();
});

// Current year
document.getElementById("year").textContent = new Date().getFullYear();
