// --- 1. INITIALIZE EMAILJS ---
// IMPORTANT: Replace these with your actual keys from EmailJS dashboard
const PUBLIC_KEY = "AwPKy4wCucrEqrBzc";
const SERVICE_ID = "service_5s5lu5p";
const TEMPLATE_ID = "template_izdakfd";

(function () {
  // Check if EmailJS is loaded before initializing
  if (typeof emailjs !== "undefined") {
    emailjs.init(PUBLIC_KEY);
  } else {
    console.error("EmailJS SDK not loaded.");
  }
})();

// --- 2. NAVIGATION & UI LOGIC ---
const navbar = document.getElementById("navbar");
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");
const themeToggle = document.getElementById("themeToggle");
const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

// Sticky Nav
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
  highlightNav();
});

// Active Section Highlight
function highlightNav() {
  let current = "";
  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    if (window.scrollY >= sectionTop - 150) {
      current = section.getAttribute("id");
    }
  });
  navItems.forEach((a) => {
    a.classList.remove("active");
    if (a.getAttribute("href").includes(current)) {
      a.classList.add("active");
    }
  });
}

// Mobile Menu
hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
  hamburger.textContent = navLinks.classList.contains("active") ? "✕" : "☰";
});

// Theme Toggle
themeToggle.addEventListener("click", () => {
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  document.documentElement.setAttribute(
    "data-theme",
    isDark ? "light" : "dark",
  );
  themeToggle.textContent = isDark ? "🌙" : "☀️";
  localStorage.setItem("theme", isDark ? "light" : "dark");
});

// Load Saved Theme
if (localStorage.getItem("theme") === "dark") {
  document.documentElement.setAttribute("data-theme", "dark");
  themeToggle.textContent = "☀️";
}

// --- 3. ANIMATED COUNTERS ---
const stats = document.querySelectorAll(".stat-number");
let statsAnimated = false;

const animateStats = () => {
  const triggerBottom = (window.innerHeight / 5) * 4;
  const statsSection = document.getElementById("about");

  // Safety check if section exists
  if (!statsSection) return;

  if (
    !statsAnimated &&
    statsSection.getBoundingClientRect().top < triggerBottom
  ) {
    stats.forEach((stat) => {
      const target = +stat.getAttribute("data-target");
      const increment = target / 50;

      const updateCount = () => {
        const count = +stat.innerText;
        if (count < target) {
          stat.innerText = Math.ceil(count + increment);
          setTimeout(updateCount, 40);
        } else {
          stat.innerText = target;
        }
      };
      updateCount();
    });
    statsAnimated = true;
  }
};
window.addEventListener("scroll", animateStats);

// --- 4. FORM VALIDATION & SUBMISSION ---
const form = document.getElementById("contactForm");
const inputs = form ? form.querySelectorAll("input, textarea") : [];

const patterns = {
  name: /^[a-zA-Z\s]{3,}$/,
  email: /^[^ ]+@[^ ]+\.[a-z]{2,3}$/,
  phone: /^[\d\+\-\(\)\s]{10,}$/,
  message: /^[\s\S]{10,500}$/, // 10-500 chars
};

function validate(field, regex) {
  const group = field.parentElement;
  if (regex.test(field.value)) {
    group.className = "form-group success";
    return true;
  } else {
    group.className = "form-group error";
    return false;
  }
}

if (form) {
  inputs.forEach((input) => {
    input.addEventListener("keyup", (e) => {
      if (patterns[e.target.name]) {
        validate(e.target, patterns[e.target.name]);
      }
    });
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    let isValid = true;
    inputs.forEach((input) => {
      if (patterns[input.name]) {
        if (!validate(input, patterns[input.name])) isValid = false;
      }
    });

    if (isValid) {
      const spinner = document.getElementById("loadingSpinner");
      spinner.style.display = "inline-block";

      // Send via EmailJS
      emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, this).then(
        function () {
          spinner.style.display = "none";
          document.getElementById("successModal").classList.add("active");
          form.reset();
          document
            .querySelectorAll(".form-group")
            .forEach((g) => (g.className = "form-group"));
        },
        function (error) {
          spinner.style.display = "none";
          console.error("FAILED...", error);
          document.getElementById("errorModal").classList.add("active");
        },
      );
    }
  });
}

function closeModal(id) {
  document.getElementById(id).classList.remove("active");
}

// --- 5. PARTICLE BACKGROUND ANIMATION ---
const canvas = document.getElementById("particleCanvas");
if (canvas) {
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  let particlesArray;

  class Particle {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 5 + 1;
      this.speedX = Math.random() * 1 - 0.5;
      this.speedY = Math.random() * 1 - 0.5;
    }
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      if (this.size > 0.2) this.size -= 0.01; // Shrink slowly
      if (
        this.size <= 0.3 ||
        this.x < 0 ||
        this.x > canvas.width ||
        this.y < 0 ||
        this.y > canvas.height
      ) {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 5 + 1;
      }
    }
    draw() {
      ctx.fillStyle = "rgba(0, 51, 102, 0.1)"; // Primary color weak alpha
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function initParticles() {
    particlesArray = [];
    for (let i = 0; i < 50; i++) {
      particlesArray.push(new Particle());
    }
  }

  function handleParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < particlesArray.length; i++) {
      particlesArray[i].update();
      particlesArray[i].draw();
    }
    requestAnimationFrame(handleParticles);
  }

  window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });

  initParticles();
  handleParticles();
}
