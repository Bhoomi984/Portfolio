// EDIT YOUR PROJECT DETAILS HERE
// Add, edit, reorder, or remove project objects below.
// Make sure your image files exist inside the `images/` folder.
const PROJECTS = [
  {
    id: 1,
    title: "Sales Performance Dashboard",
    description: "This Excel Sales Performance Dashboard covers the period from January 2023 to December 2023, displaying four top-level KPI cards (Total Revenue, Profit Margin, Units Sold, and Average Order Value) alongside a Monthly Revenue Trend area/line chart and a Sales by Region horizontal bar chart, with interactive slicers on the left for Region, Product Category, and Quarter.  ",
    image: "excel dashboard.jpg",

    tools: ["Excel"],
    insight: "Steady Upward Momentum: Monthly revenue grew by ~40.5% from $210k in January to $295k in December, with only a minor dip in April (from $235k to $225k) before climbing consistently through the rest of the year.",
    githubUrl: "https://github.com/your-username/ecommerce-sales-dashboard",
    demoUrl: "https://app.powerbi.com/view?r=your-demo-link"
  },
  {
    id: 2,
    title: "Budget & Expense Tracker Dashboard",
    
    description: "This Excel Budget & Expense Dashboard – Q3 2023 presents a high-level view of spending against budget across four KPI cards (Total Budget, Actual Spend, Remaining Budget, and Budget Variance), two charts (Monthly Expenses by Category and Budget Variance by Category), a detailed Expense Breakdown table, navigation tabs (Overview, Transactions, Settings), and Month and Category slicers on the right.",
    image: "excel dashboard2.jpg",
    tools: ["Excel"],
    insight: "Overall Favorable Position: Total actual spending ($6,840) came in $660 under the $7,500 budget, resulting in a +8.8% favorable variance overall.",
    githubUrl: "https://github.com/your-username/customer-churn-analysis",
    demoUrl: "https://nbviewer.org/github/your-username/customer-churn-analysis/blob/main/churn.ipynb"
  },
  {
    id: 3,
    title: "Executive Sales & Revenue Dashboard",
    description: "Overall Favorable Position: Total actual spending ($6,840) came in $660 under the $7,500 budget, resulting in a +8.8% favorable variance overall.",
    image: "powerbi dashboard.jpg",
    tools: [ "PowerBi"],
    insight: "Healthy Top-Line & Margin Growth: Headline performance shows $14.8M in Net Revenue (+12.4% vs. PY), a 42.5% Gross Margin (+1.8% vs. PY), and $12.2M in YTD Sales..",
    githubUrl: "https://github.com/your-username/retail-inventory-tracker",
    demoUrl: "https://github.com/your-username/retail-inventory-tracker"
  },
  {
    id: 4,
    title: "Operations & Customer Support Analytics Dashboard",
    description: "This Power BI Operations & Customer Support Analytics dashboard shows the Operations Overview tab (filtered to Last 30 Days, Support Tier: Tier 1, Category: Billing, and Assignee Group: Global), featuring four KPI cards (SLA Compliance, Avg Resolution Time, Total Tickets, and Open Tickets), a Stacked Bar Chart by Priority (Tickets by Priority & Status), a Tickets by Day & Hour heatmap, bottom navigation tabs (Operations Overview, Performance, Demographics), and a right-hand Filters pane.",
    image: "powerbi dashboard2.jpg",
    tools: ["PowerBi"],
    insight: " Improved Speed & SLA Amid Higher Volume: Even as Total Tickets rose +8.5% to 24,850, SLA Compliance improved to 89.4% (+1.2% vs. last month), Avg Resolution Time dropped by 0.5 hrs to 4.2 Hours, and Open Tickets declined -3.2% to 1,240.",
    githubUrl: "https://github.com/your-username/marketing-funnel-roi",
    demoUrl: "https://public.tableau.com/views/your-dashboard"
  },
  {
    id: 5,
    title: "Retail & E-Commerce Analytics Dashboard",
    description: "Automated monthly actual-vs-budget variance workbook with department breakdowns, rolling averages, and alerts.",
    image: "tableau dashboard.jpg",
    tools: [ "Tableau"],
    insight: "Standardized raw cost-center exports with Power Query, cutting monthly report prep time from 6 hours to 25 minutes.",
    githubUrl: "https://github.com/your-username/budget-variance-model",
    demoUrl: "https://github.com/your-username/budget-variance-model"
  },
  {
    id: 6,
    title: "Supply Chain & Inventory Analytics Dashboard",
    description: "User event analysis mapping activation steps, feature adoption, and power-user behavior across customer tiers.",
    image: "tableau dashboard2.jpg",
    tools: [ "Tableau"],
    insight: "Pinpointed a 38% drop-off between workspace setup and first team invite, highlighting a UX friction point.",
    githubUrl: "https://github.com/your-username/saas-product-funnel",
    demoUrl: "https://github.com/your-username/saas-product-funnel"
  },
  
];

// EDIT TYPING EFFECT ROLES HERE
const TYPING_PHRASES = [
  "SQL • Python • Power BI • Excel",
  "Turning Raw Data Into Insights",
  "Dashboards, Cohorts & EDA"
];

// EDIT CONTACT EMAIL FOR QUICK FORM HERE
const CONTACT_EMAIL = "aarav.sharma.analytics@example.com";

document.addEventListener("DOMContentLoaded", () => {
  initTypingEffect();
  initNavbarAndMobileMenu();
  renderProjects("All");
  initProjectFilters();
  initProjectModal();
  initScrollReveal();
  initContactForm();
  setCurrentYear();
});

/* Typing Effect */
function initTypingEffect() {
  const target = document.getElementById("typedText");
  if (!target || !TYPING_PHRASES.length) return;

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function tick() {
    const currentPhrase = TYPING_PHRASES[phraseIndex];

    if (isDeleting) {
      charIndex--;
      target.textContent = currentPhrase.slice(0, charIndex);
    } else {
      charIndex++;
      target.textContent = currentPhrase.slice(0, charIndex);
    }

    let delay = isDeleting ? 45 : 85;

    if (!isDeleting && charIndex === currentPhrase.length) {
      isDeleting = true;
      delay = 1700;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % TYPING_PHRASES.length;
      delay = 400;
    }

    setTimeout(tick, delay);
  }

  tick();
}

/* Navbar Scroll & Mobile Menu */
function initNavbarAndMobileMenu() {
  const navbar = document.getElementById("navbar");
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");
  const links = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 24) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }

    let currentSectionId = "";
    sections.forEach((section) => {
      const top = section.offsetTop - 130;
      const height = section.offsetHeight;
      if (window.scrollY >= top && window.scrollY < top + height) {
        currentSectionId = section.getAttribute("id");
      }
    });

    links.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${currentSectionId}`);
    });
  });

  if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      hamburger.setAttribute("aria-expanded", String(isOpen));
    });

    links.forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        hamburger.setAttribute("aria-expanded", "false");
      });
    });
  }
}

/* Render Project Cards */
function renderProjects(filterTool) {
  const grid = document.getElementById("projectsGrid");
  if (!grid) return;

  const filtered = filterTool === "All"
    ? PROJECTS
    : PROJECTS.filter((project) =>
        project.tools.some((tool) => tool.toLowerCase() === filterTool.toLowerCase())
      );

  if (!filtered.length) {
    grid.innerHTML = `<p class="section-subtitle">No projects match "${escapeHtml(filterTool)}" yet.</p>`;
    return;
  }

  grid.innerHTML = filtered.map((project) => {
    const toolBadges = project.tools
      .map((tool) => `<span class="tool-tag">${escapeHtml(tool)}</span>`)
      .join("");

    const demoLinkHtml = project.demoUrl
      ? `<a href="${escapeAttribute(project.demoUrl)}" target="_blank" rel="noopener noreferrer" class="project-link demo-link">
           <i class="fa-solid fa-arrow-up-right-from-square"></i> Live Demo
         </a>`
      : "";

    const githubLinkHtml = project.githubUrl
      ? `<a href="${escapeAttribute(project.githubUrl)}" target="_blank" rel="noopener noreferrer" class="project-link">
           <i class="fa-brands fa-github"></i> GitHub
         </a>`
      : "";

    return `
      <article class="glass-card project-card reveal visible" data-project-id="${project.id}">
        <div class="project-thumb-wrap" data-open-modal="${project.id}">
          <img
            src="${escapeAttribute(project.image)}"
            alt="${escapeAttribute(project.title)}"
            class="project-thumb"
            loading="lazy"
          />
          <button
            type="button"
            class="project-expand-btn"
            aria-label="Preview screenshot for ${escapeAttribute(project.title)}"
            data-open-modal="${project.id}"
          >
            <i class="fa-solid fa-expand"></i>
          </button>
        </div>

        <div class="project-body">
          <h3 class="project-title">${escapeHtml(project.title)}</h3>
          <p class="project-desc">${escapeHtml(project.description)}</p>

          <div class="project-tools" aria-label="Tools used">
            ${toolBadges}
          </div>

          <div class="project-insight">
            <strong>Key Insight:</strong> ${escapeHtml(project.insight)}
          </div>

          <div class="project-links">
            ${githubLinkHtml}
            ${demoLinkHtml}
          </div>
        </div>
      </article>
    `;
  }).join("");
}

/* Filter Buttons */
function initProjectFilters() {
  const filterBar = document.getElementById("filterBar");
  if (!filterBar) return;

  filterBar.addEventListener("click", (event) => {
    const btn = event.target.closest(".filter-btn");
    if (!btn) return;

    filterBar.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const selectedTool = btn.getAttribute("data-filter") || "All";
    renderProjects(selectedTool);
  });
}

/* Screenshot Lightbox Modal */
function initProjectModal() {
  const modal = document.getElementById("projectModal");
  const backdrop = document.getElementById("modalBackdrop");
  const closeBtn = document.getElementById("modalClose");
  const modalImg = document.getElementById("modalImg");
  const modalTitle = document.getElementById("modalTitle");
  const modalDescription = document.getElementById("modalDescription");
  const modalInsight = document.getElementById("modalInsight");
  const projectsGrid = document.getElementById("projectsGrid");

  if (!modal || !projectsGrid) return;

  function openModalById(id) {
    const project = PROJECTS.find((p) => String(p.id) === String(id));
    if (!project) return;

    modalImg.src = project.image;
    modalImg.alt = project.title;
    modalTitle.textContent = project.title;
    modalDescription.textContent = project.description;
    modalInsight.textContent = project.insight;
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modal.classList.remove("open");
    document.body.style.overflow = "";
  }

  projectsGrid.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-open-modal]");
    if (!trigger) return;
    openModalById(trigger.getAttribute("data-open-modal"));
  });

  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  if (backdrop) backdrop.addEventListener("click", closeModal);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("open")) {
      closeModal();
    }
  });
}

/* Scroll Reveal & Skill Bars */
function initScrollReveal() {
  const revealElements = document.querySelectorAll(".reveal");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");

          // Animate skill progress bars when skills section/card becomes visible
          const fills = entry.target.querySelectorAll(".progress-fill");
          fills.forEach((fill) => {
            const targetWidth = fill.getAttribute("data-width");
            if (targetWidth) fill.style.width = targetWidth;
          });

          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealElements.forEach((el) => observer.observe(el));
}

/* Contact Form (Opens Mail Client with Pre-Filled Subject & Body) */
function initContactForm() {
  const form = document.getElementById("contactForm");
  const statusEl = document.getElementById("formStatus");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("senderName").value.trim();
    const email = document.getElementById("senderEmail").value.trim();
    const message = document.getElementById("senderMessage").value.trim();

    if (!name || !email || !message) return;

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;

    if (statusEl) {
      statusEl.textContent = `Opening your email client to ${CONTACT_EMAIL}...`;
    }
    form.reset();
  });
}

/* Footer Year */
function setCurrentYear() {
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

/* Safe Escaping Helpers */
function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function escapeAttribute(str) {
  return String(str).replaceAll('"', "&quot;");
}