/* ================================
   Personal Portfolio — script.js
   ================================ */

document.addEventListener("DOMContentLoaded", () => {
  /* ---------- Footer Year ---------- */
  document.getElementById("year").textContent = new Date().getFullYear();

  /* ---------- Theme Toggle (with persistence) ---------- */
  const themeToggle = document.getElementById("themeToggle");
  const savedTheme = localStorage.getItem("theme");

  if (savedTheme === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
    themeToggle.textContent = "☀️";
  }

  themeToggle.addEventListener("click", () => {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    if (isDark) {
      document.documentElement.removeAttribute("data-theme");
      themeToggle.textContent = "🌙";
      localStorage.setItem("theme", "light");
    } else {
      document.documentElement.setAttribute("data-theme", "dark");
      themeToggle.textContent = "☀️";
      localStorage.setItem("theme", "dark");
    }
  });

  /* ---------- Mobile Menu ---------- */
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");

  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("open");
    navLinks.classList.toggle("open");
  });

  // Close menu when a link is clicked
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      hamburger.classList.remove("open");
      navLinks.classList.remove("open");
    });
  });

  /* ---------- Navbar shadow on scroll ---------- */
  const navbar = document.getElementById("navbar");
  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 20);
  });

  /* ---------- Typing effect ---------- */
  const typedEl = document.getElementById("typed");
  const words = ["web experiences.", "clean interfaces.", "fast websites.", "cool ideas."];
  let wordIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function type() {
    const current = words[wordIndex];
    if (deleting) {
      charIndex--;
    } else {
      charIndex++;
    }
    typedEl.textContent = current.substring(0, charIndex);

    let delay = deleting ? 50 : 110;

    if (!deleting && charIndex === current.length) {
      delay = 1600; // pause at full word
      deleting = true;
    } else if (deleting && charIndex === 0) {
      deleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      delay = 400;
    }
    setTimeout(type, delay);
  }
  type();

  /* ---------- Projects data + rendering ---------- */
  const projects = [
    { title: "Nova Dashboard", desc: "Analytics dashboard with real-time charts.", cat: "web", tags: ["React", "Chart.js"], color: "#6c5ce7" },
    { title: "Foodie App", desc: "Recipe discovery mobile app with search.", cat: "app", tags: ["React Native", "API"], color: "#00b894" },
    { title: "Brand Kit", desc: "Complete visual identity for a startup.", cat: "design", tags: ["Figma", "Branding"], color: "#e17055" },
    { title: "ShopEase", desc: "E-commerce storefront with cart & checkout.", cat: "web", tags: ["JavaScript", "CSS"], color: "#0984e3" },
    { title: "Fit Tracker", desc: "Workout tracking app with progress stats.", cat: "app", tags: ["Flutter", "Firebase"], color: "#fdcb6e" },
    { title: "Portfolio UI", desc: "Minimalist portfolio design concept.", cat: "design", tags: ["Figma", "UI/UX"], color: "#a29bfe" },
  ];

  const grid = document.getElementById("projectsGrid");

  function renderProjects(filter = "all") {
    grid.innerHTML = "";
    const filtered = projects.filter((p) => filter === "all" || p.cat === filter);
    filtered.forEach((p) => {
      const card = document.createElement("article");
      card.className = "project-card reveal visible";
      card.innerHTML = `
        <div class="project-thumb" style="background: linear-gradient(135deg, ${p.color}, #a29bfe);">
          ${p.title.charAt(0)}
        </div>
        <div class="project-body">
          <h3>${p.title}</h3>
          <p>${p.desc}</p>
          <div class="project-tags">
            ${p.tags.map((t) => `<span>${t}</span>`).join("")}
          </div>
        </div>`;
      grid.appendChild(card);
    });
  }
  renderProjects();

  /* ---------- Project filters ---------- */
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelector(".filter-btn.active").classList.remove("active");
      btn.classList.add("active");
      renderProjects(btn.dataset.filter);
    });
  });

  /* ---------- Scroll reveal (IntersectionObserver) ---------- */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

  /* ---------- Animated counters ---------- */
  const counters = document.querySelectorAll(".stat h3");
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );
  counters.forEach((c) => counterObserver.observe(c));

  function animateCount(el) {
    const target = +el.dataset.count;
    let current = 0;
    const step = Math.max(1, Math.ceil(target / 40));
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = current + "+";
    }, 30);
  }

  /* ---------- Contact form validation ---------- */
  const form = document.getElementById("contactForm");
  const successMsg = document.getElementById("formSuccess");

  function setError(name, message) {
    const el = form.querySelector(`.error[data-for="${name}"]`);
    if (el) el.textContent = message;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    setError("name", "");
    setError("email", "");
    setError("message", "");

    if (name.length < 2) {
      setError("name", "Please enter your name.");
      valid = false;
    }
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRe.test(email)) {
      setError("email", "Please enter a valid email.");
      valid = false;
    }
    if (message.length < 10) {
      setError("message", "Message should be at least 10 characters.");
      valid = false;
    }

    if (valid) {
      successMsg.classList.add("show");
      form.reset();
      setTimeout(() => successMsg.classList.remove("show"), 4000);
    }
  });
});
