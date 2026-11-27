
// ==========================================
// 1. MOBIL MENYU
// ==========================================

const menuToggle = document.querySelector("#menuToggle");
const mainNav = document.querySelector("#mainNav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";

    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    mainNav.classList.toggle("open", !isOpen);

    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Menyuni ochish" : "Menyuni yopish"
    );
  });

  // Menyu havolasini bosganda menyu yopiladi
  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Menyuni ochish");
    });
  });

  // Escape bosilganda menyu yopiladi
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Menyuni ochish");
    }
  });
}


// ==========================================
// 2. LOYIHALARNI FILTRLASH
// ==========================================

const filterButtons = document.querySelectorAll(".filter-button");
const projectCards = document.querySelectorAll(".project-card");
const projectTotal = document.querySelector("#projectTotal");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    let visibleCount = 0;

    // Aktiv tugmani belgilash
    filterButtons.forEach((item) => {
      item.classList.toggle("active", item === button);
    });

    // Loyihalarni filtrlash
    projectCards.forEach((card) => {
      const category = card.dataset.category;

      const isVisible =
        filter === "all" || category === filter;

      card.classList.toggle("is-hidden", !isVisible);

      if (isVisible) {
        visibleCount++;
      }
    });

    // Loyihalar sonini yangilash
    if (projectTotal) {
      projectTotal.textContent =
        `${String(visibleCount).padStart(2, "0")} TA LOYIHA`;
    }
  });
});


// ==========================================
// 3. SCROLL PROGRESS BAR
// ==========================================

const progressBar = document.querySelector("#scrollProgress");

function updateScrollProgress() {
  if (!progressBar) return;

  const scrollHeight =
    document.documentElement.scrollHeight - window.innerHeight;

  const scrollPosition = window.scrollY;

  const progress =
    scrollHeight > 0
      ? (scrollPosition / scrollHeight) * 100
      : 0;

  progressBar.style.width =
    `${Math.min(100, Math.max(0, progress))}%`;
}

window.addEventListener("scroll", updateScrollProgress, {
  passive: true
});

window.addEventListener("resize", updateScrollProgress);

updateScrollProgress();


// ==========================================
// 4. AVTOMATIK YILNI CHIQARISH
// ==========================================

const year = document.querySelector("#year");

if (year) {
  year.textContent = new Date().getFullYear();
}


// ==========================================
// 5. SAHIFA ICHIDAGI HAVOLALAR
// ==========================================

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href");

    if (!targetId || targetId === "#") return;

    const target = document.querySelector(targetId);

    if (target) {
      event.preventDefault();

      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  });
});


// ==========================================
// PORTFOLIO JAVASCRIPT TAYYOR!
// ==========================================

console.log("Portfolio website muvaffaqiyatli ishga tushdi!");
