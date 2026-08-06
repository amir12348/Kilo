/* ================================
   DigiStore — script.js
   ================================ */

document.addEventListener("DOMContentLoaded", () => {
  /* ---------- Footer Year ---------- */
  document.getElementById("year").textContent = new Date().getFullYear();

  /* ---------- Navbar shadow on scroll ---------- */
  const navbar = document.getElementById("navbar");
  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 20);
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

  /* ---------- Typing effect ---------- */
  const typedEl = document.getElementById("typed");
  const words = ["creators.", "developers.", "designers.", "startups."];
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
      delay = 1600;
      deleting = true;
    } else if (deleting && charIndex === 0) {
      deleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      delay = 400;
    }
    setTimeout(type, delay);
  }
  type();

  /* ---------- Products data + rendering ---------- */
  const products = [
    { title: "SaaS Dashboard Kit", desc: "Complete dashboard UI kit with 200+ components for your next web app.", cat: "ui-kits", tags: ["Figma", "React"], price: 49, oldPrice: 79, color: "#6366f1", icon: "📊", badge: "Best Seller" },
    { title: "Portfolio Templates", desc: "Minimalist portfolio templates with smooth animations and clean design.", cat: "templates", tags: ["HTML", "CSS"], price: 29, oldPrice: null, color: "#8b5cf6", icon: "💼", badge: "New" },
    { title: "Iconify Pack", desc: "Over 5,000 pixel-perfect icons in multiple formats and styles.", cat: "icons", tags: ["SVG", "PNG"], price: 19, oldPrice: 39, color: "#ec4899", icon: "🎨", badge: "Sale" },
    { title: "E-Commerce Theme", desc: "High-converting e-commerce template with cart, checkout, and product pages.", cat: "templates", tags: ["HTML", "JS"], price: 59, oldPrice: null, color: "#06b6d4", icon: "🛒", badge: null },
    { title: "Design System", desc: "Comprehensive design system with tokens, components, and patterns.", cat: "ui-kits", tags: ["Figma", "Sketch"], price: 79, oldPrice: 99, color: "#f59e0b", icon: "🎯", badge: "Sale" },
    { title: "Workflow Toolkit", desc: "Boost your productivity with our collection of productivity tools and templates.", cat: "tools", tags: ["Notion", "Excel"], price: 24, oldPrice: null, color: "#10b981", icon: "⚡", badge: null },
    { title: "3D Icon Set", desc: "Beautiful 3D icons and illustrations for modern web and mobile apps.", cat: "icons", tags: ["Blender", "PNG"], price: 34, oldPrice: 49, color: "#f43f5e", icon: "✨", badge: "New" },
    { title: "Landing Page Builder", desc: "Drag-and-drop landing page builder with 50+ pre-built sections.", cat: "tools", tags: ["Webflow", "React"], price: 89, oldPrice: 119, color: "#3b82f6", icon: "🚀", badge: "Sale" },
  ];

  const grid = document.getElementById("productsGrid");

  function renderProducts(filter = "all") {
    grid.innerHTML = "";
    const filtered = products.filter((p) => filter === "all" || p.cat === filter);
    filtered.forEach((p) => {
      const card = document.createElement("article");
      card.className = "product-card reveal";
      card.innerHTML = `
        <div class="product-thumb" style="background: linear-gradient(135deg, ${p.color}, ${p.color}88);">
          ${p.icon}
          ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ""}
        </div>
        <div class="product-body">
          <p class="product-category">${p.cat.replace("-", " ").replace(/\b\w/g, l => l.toUpperCase())}</p>
          <h3>${p.title}</h3>
          <p>${p.desc}</p>
          <div class="product-tags">
            ${p.tags.map((t) => `<span>${t}</span>`).join("")}
          </div>
          <div class="product-footer">
            <p class="product-price">$${p.price} ${p.oldPrice ? `<span class="old-price">$${p.oldPrice}</span>` : ""}</p>
            <button class="btn-cart" data-product="${p.title}">Add to Cart</button>
          </div>
        </div>`;
      grid.appendChild(card);
      // Reveal animation
      setTimeout(() => card.classList.add("visible"), 50);
    });
  }
  renderProducts();

  /* ---------- Product filters ---------- */
  const filterBtns = document.querySelectorAll("#productFilters .filter-btn");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderProducts(btn.dataset.filter);
    });
  });

  /* ---------- Cart functionality ---------- */
  const cartCountEl = document.createElement("div");
  cartCountEl.className = "cart-count";
  cartCountEl.style.cssText = "display:none; position:fixed; bottom:2rem; right:2rem; background:var(--primary); color:#fff; padding:0.75rem 1.25rem; border-radius:50px; font-weight:600; box-shadow:0 8px 20px rgba(0,0,0,0.2); z-index:200; font-size:0.9rem;";
  document.body.appendChild(cartCountEl);

  let cartItems = [];

  grid.addEventListener("click", (e) => {
    if (e.target.classList.contains("btn-cart")) {
      const product = e.target.dataset.product;
      cartItems.push(product);
      updateCart();
      e.target.textContent = "✓ Added";
      e.target.style.background = "var(--success)";
      setTimeout(() => {
        e.target.textContent = "Add to Cart";
        e.target.style.background = "";
      }, 2000);
    }
  });

  function updateCart() {
    if (cartItems.length > 0) {
      cartCountEl.style.display = "block";
      cartCountEl.textContent = `🛒 ${cartItems.length} item${cartItems.length > 1 ? "s" : ""} in cart`;
    } else {
      cartCountEl.style.display = "none";
    }
  }

  /* ---------- Testimonials data + rendering ---------- */
  const testimonials = [
    { name: "Sarah Johnson", role: "UI Designer", initials: "SJ", stars: 5, text: "The quality of these products is outstanding. I've used their UI kits for multiple client projects and they always save me hours of work." },
    { name: "Michael Chen", role: "Full-Stack Developer", initials: "MC", stars: 5, text: "DigiStore has become my go-to resource for digital assets. The documentation is excellent and the support team is incredibly responsive." },
    { name: "Emily Davis", role: "Freelance Designer", initials: "ED", stars: 5, text: "I've tried many digital product marketplaces, but DigiStore stands out for its curated selection and attention to design quality. Highly recommended!" },
    { name: "James Wilson", role: "Product Manager", initials: "JW", stars: 5, text: "The templates are not just beautiful, they're also well-organized and easy to customize. Perfect for rapid prototyping and MVPs." },
    { name: "Lisa Anderson", role: "Creative Director", initials: "LA", stars: 5, text: "Finally, a marketplace that understands what designers need. The icon sets and UI kits are pixel-perfect and incredibly versatile." },
    { name: "David Park", role: "Startup Founder", initials: "DP", stars: 5, text: "Using DigiStore products helped us launch our SaaS platform 3 weeks ahead of schedule. The value is incredible for the price." },
  ];

  const testimonialsGrid = document.getElementById("testimonialsGrid");

  testimonials.forEach((t) => {
    const card = document.createElement("div");
    card.className = "testimonial-card reveal";
    card.innerHTML = `
      <div class="testimonial-header">
        <div class="testimonial-avatar">${t.initials}</div>
        <div class="testimonial-info">
          <h4>${t.name}</h4>
          <span>${t.role}</span>
        </div>
      </div>
      <div class="testimonial-stars">${"★".repeat(t.stars)}${"☆".repeat(5 - t.stars)}</div>
      <p>${t.text}</p>`;
    testimonialsGrid.appendChild(card);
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
    { threshold: 0.1 }
  );
  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

  /* ---------- FAQ Accordion ---------- */
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach((item) => {
    const question = item.querySelector(".faq-question");
    question.addEventListener("click", () => {
      const isActive = item.classList.contains("active");
      // Close all
      faqItems.forEach((i) => {
        i.classList.remove("active");
        i.querySelector(".faq-question").setAttribute("aria-expanded", "false");
      });
      // Open clicked if wasn't active
      if (!isActive) {
        item.classList.add("active");
        question.setAttribute("aria-expanded", "true");
      }
    });
  });

  /* ---------- Smooth scroll for anchor links ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
});
