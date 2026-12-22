/* =========================================================
   BRIJESH VYAPARI PORTFOLIO
   Frontend interactions — plain JavaScript
   ========================================================= */

// 1. Typing animation: writes and erases each role.
const typingElement = document.getElementById("typingText");
const roles = [
  "Python Developer",
  "Flask Developer",
  "Programmer",
  "Aspiring AI Engineer",
  "Tech Enthusiast"
];

let roleIndex = 0;
let letterIndex = 0;
let isDeleting = false;

function runTypingEffect() {
  if (!typingElement) return;

  const currentRole = roles[roleIndex];

  if (isDeleting) {
    letterIndex--;
  } else {
    letterIndex++;
  }

  typingElement.textContent = currentRole.slice(0, letterIndex);

  let delay = isDeleting ? 45 : 90;

  if (!isDeleting && letterIndex === currentRole.length) {
    isDeleting = true;
    delay = 1250; // pause after a complete phrase
  } else if (isDeleting && letterIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    delay = 350;
  }

  window.setTimeout(runTypingEffect, delay);
}

runTypingEffect();

// 2. Mobile navigation menu.
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// 3. Reveal elements when they enter the screen.
const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("visible"));
}

// 4. Project search and category filters.
const projectCards = document.querySelectorAll(".project-card");
const searchInput = document.getElementById("projectSearch");
const filterButtons = document.querySelectorAll(".filter-btn");
const noResults = document.getElementById("noResults");

let selectedFilter = "all";

function filterProjects() {
  const searchTerm = searchInput ? searchInput.value.trim().toLowerCase() : "";
  let visibleCount = 0;

  projectCards.forEach((card) => {
    const category = card.dataset.category || "";
    const searchableText = (card.dataset.name + " " + card.textContent).toLowerCase();
    const matchesCategory = selectedFilter === "all" || category.split(" ").includes(selectedFilter);
    const matchesSearch = searchableText.includes(searchTerm);
    const shouldShow = matchesCategory && matchesSearch;

    card.classList.toggle("is-hidden", !shouldShow);
    if (shouldShow) visibleCount++;
  });

  if (noResults) noResults.hidden = visibleCount !== 0;
}

if (searchInput) {
  searchInput.addEventListener("input", filterProjects);
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    selectedFilter = button.dataset.filter;
    filterButtons.forEach((item) => item.classList.toggle("active", item === button));
    filterProjects();
  });
});

// 5. Scroll progress, back-to-top and active navigation.
const progressBar = document.getElementById("scrollProgress");
const backToTop = document.getElementById("backToTop");
const sections = document.querySelectorAll("main section[id]");
const navItems = document.querySelectorAll(".nav-link");

function handleScroll() {
  const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0;

  if (progressBar) progressBar.style.width = `${progress}%`;
  if (backToTop) backToTop.classList.toggle("visible", window.scrollY > 500);

  let currentSection = "home";
  sections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - 160) {
      currentSection = section.id;
    }
  });

  navItems.forEach((item) => {
    item.classList.toggle("active", item.getAttribute("href") === `#${currentSection}`);
  });
}

window.addEventListener("scroll", handleScroll, { passive: true });
handleScroll();

if (backToTop) {
  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// 6. Set the current year automatically.
const yearElement = document.getElementById("year");
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}
