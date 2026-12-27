/**
 * ============================================================
 *  main.js — Portfolio Rendering & Interaction Engine
 *  Reads from js/data.js (PORTFOLIO_DATA) and builds the DOM.
 * ============================================================
 */

/* ── SVG Icon Sprites ─────────────────────────────────────── */
const ICONS = {
  github: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z"/></svg>`,
  linkedin: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>`,
  twitter: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`,
  dribbble: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 24C5.385 24 0 18.615 0 12S5.385 0 12 0s12 5.385 12 12-5.385 12-12 12zm10.12-10.358c-.35-.11-3.17-.953-6.384-.438 1.34 3.684 1.887 6.684 1.992 7.308 2.3-1.555 3.936-4.02 4.395-6.87zm-6.115 7.808c-.153-.9-.75-4.032-2.19-7.77l-.066.02c-5.79 2.015-7.86 6.017-8.04 6.4 1.73 1.358 3.92 2.166 6.29 2.166 1.42 0 2.77-.29 4.01-.814zm-9.963-2.197c.507-.926 2.61-5.259 7.912-7.375.03-.013.06-.023.09-.033a45.16 45.16 0 00-.955-1.99c-4.765 1.426-9.386 1.367-9.83 1.36-.004.094-.013.188-.013.283 0 2.54.985 4.856 2.596 6.555zm1.44-7.653c.455.006 4.418.017 8.91-1.153-1.597-2.837-3.32-5.232-3.573-5.56a10.14 10.14 0 00-5.338 6.713zm8.282-7.11c.26.336 2.005 2.73 3.58 5.63 3.414-1.279 4.86-3.22 5.032-3.457a10.107 10.107 0 00-8.612-2.173zm9.042 4.87c-.214.303-1.834 2.375-5.395 3.836.225.46.438.928.636 1.4.087.205.17.412.25.62 3.39-.428 6.762.258 7.102.332-.028-2.39-.83-4.593-2.194-6.187z"/></svg>`,
  external: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15,3 21,3 21,9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
  code: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16,18 22,12 16,6"/><polyline points="8,6 2,12 8,18"/></svg>`,
  sun: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`,
  moon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/></svg>`,
  menu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>`,
  close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
  send: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>`,
  work: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2"/></svg>`,
  edu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`,
};

/* ══════════════════════════════════════════════════════════════
   RENDER FUNCTIONS
══════════════════════════════════════════════════════════════ */

/** Renders the sticky navigation bar */
function renderNav() {
  const { personal } = PORTFOLIO_DATA;
  const nav = document.getElementById("navbar");
  nav.innerHTML = `
    <div class="nav-inner container">
      <a class="nav-logo" href="#hero">
        <img src="assets/avatar.jpg" alt="M. Ayan Ahmed" class="logo-img">
        ${personal.name}<span>.</span>
      </a>
      <ul class="nav-links" id="navLinks">
        ${["About", "Skills", "Projects", "Experience", "Contact"]
          .map(
            (s) =>
              `<li><a href="#${s.toLowerCase()}" class="nav-link">${s}</a></li>`,
          )
          .join("")}
      </ul>
      <div class="nav-actions">
        <button class="theme-toggle" id="themeToggle" aria-label="Toggle theme">
          <span class="icon sun-icon">${ICONS.sun}</span>
          <span class="icon moon-icon">${ICONS.moon}</span>
        </button>
        <button class="nav-hamburger" id="hamburger" aria-label="Open menu">${ICONS.menu}</button>
      </div>
    </div>
  `;
}

/** Renders the hero section */
function renderHero() {
  const { personal } = PORTFOLIO_DATA;
  const hero = document.getElementById("hero");
  hero.innerHTML = `
    <div class="hero-bg-grid"></div>
    <div class="container hero-content">
      <div class="hero-eyebrow">
        <span class="eyebrow-dot"></span>
        <span>Available for freelance work</span>
      </div>
      <h1 class="hero-name">${personal.name}</h1>
      <p class="hero-title">${personal.title}</p>
      <p class="hero-tagline">${personal.tagline}</p>
      <div class="hero-actions">
        <a href="#projects" class="btn btn-primary">View My Work</a>
        <a href="#contact" class="btn btn-ghost">Get in Touch</a>
      </div>
      <div class="hero-scroll-hint">
        <span>Scroll</span>
        <div class="scroll-line"></div>
      </div>
    </div>
  `;
}

/** Renders the About section */
function renderAbout() {
  const { personal, about, social } = PORTFOLIO_DATA;
  const section = document.getElementById("about");
  section.innerHTML = `
    <div class="container">
      <div class="section-label">01 — About</div>
      <div class="about-grid">
        <div class="about-text reveal">
          <h2 class="section-title">Building things<br><em>worth using.</em></h2>
          ${about.paragraphs.map((p) => `<p>${p}</p>`).join("")}
          <div class="about-social">
            ${social
              .map(
                (s) => `
              <a href="${s.url}" target="_blank" rel="noopener" class="social-link" aria-label="${s.label}">
                ${ICONS[s.icon]}
              </a>
            `,
              )
              .join("")}
          </div>
        </div>
        <div class="about-right reveal">
          <div class="avatar-wrapper">
            <div class="avatar-frame">
              <!-- <div class="avatar-initials">${personal.name
                .split(" ")
                .map((n) => n[0])
                .join("")}</div> -->
              <img src="${personal.avatar}" alt="${personal.name}" class="avatar-img">
            </div>
            <div class="avatar-decoration"></div>
          </div>
          <div class="highlight-grid">
            ${about.highlights
              .map(
                (h) => `
              <div class="highlight-card">
                <span class="highlight-num">${h.number}</span>
                <span class="highlight-label">${h.label}</span>
              </div>
            `,
              )
              .join("")}
          </div>
        </div>
      </div>
    </div>
  `;
}

/** Renders the Skills section */
function renderSkills() {
  const { skills } = PORTFOLIO_DATA;
  const section = document.getElementById("skills");
  section.innerHTML = `
    <div class="container">
      <div class="section-label">02 — Skills</div>
      <h2 class="section-title reveal">My <em>Toolkit</em></h2>
      <div class="skills-grid">
        ${skills
          .map(
            (group, i) => `
          <div class="skill-group reveal" style="--delay:${i * 80}ms">
            <h3 class="skill-category">${group.category}</h3>
            <ul class="skill-list">
              ${group.items.map((item) => `<li class="skill-item">${item}</li>`).join("")}
            </ul>
          </div>
        `,
          )
          .join("")}
      </div>
    </div>
  `;
}

/** Renders the Projects section with filter buttons */
function renderProjects() {
  const { projects, projectFilters } = PORTFOLIO_DATA;
  const section = document.getElementById("projects");
  section.innerHTML = `
    <div class="container">
      <div class="section-label">03 — Projects</div>
      <h2 class="section-title reveal">Selected <em>Work</em></h2>
      <div class="project-filters reveal">
        ${projectFilters
          .map(
            (f) => `
          <button class="filter-btn ${f.value === "all" ? "active" : ""}" data-filter="${f.value}">
            ${f.label}
          </button>
        `,
          )
          .join("")}
      </div>
      <div class="projects-grid" id="projectsGrid">
        ${projects
          .map(
            (p, i) => `
          <article class="project-card reveal ${p.featured ? "featured" : ""}" data-category="${p.category}" style="--delay:${(i % 3) * 80}ms">
            ${p.featured ? '<span class="featured-badge">Featured</span>' : ""}
            <div class="project-card-body">
              <h3 class="project-title">${p.title}</h3>
              <p class="project-desc">${p.description}</p>
              <div class="project-tags">
                ${p.tags.map((t) => `<span class="tag">${t}</span>`).join("")}
              </div>
            </div>
            <div class="project-links">
              <a href="${p.liveUrl}" target="_blank" rel="noopener" class="project-link" aria-label="Live demo">
                ${ICONS.external} Live
              </a>
              <a href="${p.codeUrl}" target="_blank" rel="noopener" class="project-link" aria-label="Source code">
                ${ICONS.code} Code
              </a>
            </div>
          </article>
        `,
          )
          .join("")}
      </div>
    </div>
  `;
}

/** Renders the Experience & Education timeline */
function renderExperience() {
  const { timeline } = PORTFOLIO_DATA;
  const section = document.getElementById("experience");
  section.innerHTML = `
    <div class="container">
      <div class="section-label">04 — Experience</div>
      <h2 class="section-title reveal">My <em>Journey</em></h2>
      <div class="timeline">
        ${timeline
          .map(
            (item, i) => `
          <div class="timeline-item reveal" style="--delay:${i * 100}ms">
            <div class="timeline-icon">${ICONS[item.type === "work" ? "work" : "edu"]}</div>
            <div class="timeline-body">
              <div class="timeline-header">
                <div>
                  <h3 class="timeline-role">${item.role}</h3>
                  <p class="timeline-org">${item.org}</p>
                </div>
                <span class="timeline-period">${item.period}</span>
              </div>
              <p class="timeline-desc">${item.description}</p>
            </div>
          </div>
        `,
          )
          .join("")}
      </div>
    </div>
  `;
}

/** Renders the Contact section */
function renderContact() {
  const { contact, personal, social } = PORTFOLIO_DATA;
  const section = document.getElementById("contact");
  section.innerHTML = `
    <div class="container">
      <div class="section-label">05 — Contact</div>
      <div class="contact-grid">
        <div class="contact-info reveal">
          <h2 class="section-title">${contact.heading.split(" ").slice(0, 2).join(" ")}<br><em>${contact.heading.split(" ").slice(2).join(" ")}</em></h2>
          <p class="contact-sub">${contact.subheading}</p>
          <a href="mailto:${personal.email}" class="contact-email">${personal.email}</a>
          <div class="contact-social">
            ${social
              .map(
                (s) => `
              <a href="${s.url}" target="_blank" rel="noopener" class="social-link" aria-label="${s.label}">
                ${ICONS[s.icon]}
              </a>
            `,
              )
              .join("")}
          </div>
        </div>
        <form class="contact-form reveal" id="contactForm" netlify>
          <input type="hidden" name="access_key" value="1a6ff509-34c6-41de-9507-56234bca9109">
          <input type="hidden" name="subject" value="New portfolio contact message">
          <input type="hidden" name="from_name" value="Portfolio Contact Form">
          <div class="form-group">
            <label for="name">Name</label>
            <input type="text" id="name" name="name" placeholder="Your name" required autocomplete="name">
          </div>
          <div class="form-group">
            <label for="email">Email</label>
            <input type="email" id="email" name="email" placeholder="your@email.com" required autocomplete="email">
          </div>
          <div class="form-group">
            <label for="message">Message</label>
            <textarea id="message" name="message" rows="5" placeholder="Tell me about your project…" required></textarea>
          </div>
          <button type="submit" class="btn btn-primary btn-full">
            <span class="btn-text">Send Message</span>
            <span class="btn-icon">${ICONS.send}</span>
          </button>
          <p class="form-status" id="formStatus"></p>
        </form>
      </div>
    </div>
  `;
}

/** Renders the footer */
function renderFooter() {
  const { personal } = PORTFOLIO_DATA;
  const footer = document.getElementById("footer");
  footer.innerHTML = `
    <div class="container footer-inner">
      <p class="footer-copy">© ${new Date().getFullYear()} ${personal.name}. Designed &amp; built with care.</p>
      <a href="#hero" class="footer-back">Back to top ↑</a>
    </div>
  `;
}

/* ══════════════════════════════════════════════════════════════
   INTERACTION & BEHAVIOUR
══════════════════════════════════════════════════════════════ */

/** Dark / Light theme toggle */
function initTheme() {
  const btn = document.getElementById("themeToggle");
  const saved = localStorage.getItem("theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const isDark = saved ? saved === "dark" : prefersDark;

  document.documentElement.setAttribute(
    "data-theme",
    isDark ? "dark" : "light",
  );

  btn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
  });
}

/** Sticky navbar scroll behaviour */
function initNavbar() {
  const nav = document.getElementById("navbar");
  window.addEventListener(
    "scroll",
    () => {
      nav.classList.toggle("scrolled", window.scrollY > 40);
    },
    { passive: true },
  );
}

/** Mobile hamburger menu */
function initHamburger() {
  const btn = document.getElementById("hamburger");
  const links = document.getElementById("navLinks");
  btn.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    btn.innerHTML = open ? ICONS.close : ICONS.menu;
    btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  // Close on link click
  document.getElementById("navLinks").addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
      links.classList.remove("open");
      btn.innerHTML = ICONS.menu;
    }
  });
}

/** Active section highlighting in nav */
function initActiveNav() {
  const sections = document.querySelectorAll("section[id]");
  const links = document.querySelectorAll(".nav-link");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          links.forEach((l) => l.classList.remove("active"));
          const active = document.querySelector(
            `.nav-link[href="#${entry.target.id}"]`,
          );
          if (active) active.classList.add("active");
        }
      });
    },
    { rootMargin: "-40% 0px -55% 0px" },
  );

  sections.forEach((s) => observer.observe(s));
}

/** Scroll-reveal animation using IntersectionObserver */
function initScrollReveal() {
  const els = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          // respect custom delay via CSS var
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );
  els.forEach((el) => observer.observe(el));
}

/** Project filter buttons */
function initProjectFilter() {
  const btns = document.querySelectorAll(".filter-btn");
  const grid = document.getElementById("projectsGrid");

  btns.forEach((btn) => {
    btn.addEventListener("click", () => {
      btns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.dataset.filter;
      grid.querySelectorAll(".project-card").forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.style.opacity = match ? "1" : "0.2";
        card.style.transform = match ? "scale(1)" : "scale(0.97)";
        card.style.pointerEvents = match ? "auto" : "none";
      });
    });
  });
}

/** Sends contact form submissions through Web3Forms */
function initContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const status = document.getElementById("formStatus");
    const btn = form.querySelector(".btn-text");
    const submitButton = form.querySelector("button");

    btn.textContent = "Sending…";
    submitButton.disabled = true;
    status.textContent = "";
    status.className = "form-status";

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: new FormData(form),
      });
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to send your message.");
      }

      status.textContent = "✓ Message sent! I'll be in touch soon.";
      status.className = "form-status success";
      form.reset();
    } catch (error) {
      status.textContent =
        "Sorry, your message could not be sent. Please try again or email me directly.";
      status.className = "form-status error";
    } finally {
      btn.textContent = "Send Message";
      submitButton.disabled = false;
    }
  });
}

/** Smooth scroll polyfill for Safari */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href").slice(1);
      const target = document.getElementById(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
}

/* ══════════════════════════════════════════════════════════════
   BOOT
══════════════════════════════════════════════════════════════ */
document.addEventListener("DOMContentLoaded", () => {
  // Render all sections from data
  renderNav();
  renderHero();
  renderAbout();
  renderSkills();
  renderProjects();
  renderExperience();
  renderContact();
  renderFooter();

  // Initialise interactions
  initTheme();
  initNavbar();
  initHamburger();
  initActiveNav();
  initScrollReveal();
  initProjectFilter();
  initContactForm();
  initSmoothScroll();
});
