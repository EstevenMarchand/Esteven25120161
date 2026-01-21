// Año footer
const anio = document.getElementById("anio");
if (anio) anio.textContent = new Date().getFullYear();

// ===== Scroll reveal =====
const revealEls = document.querySelectorAll(".reveal");
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) e.target.classList.add("show");
  });
}, { threshold: 0.12 });

revealEls.forEach(el => io.observe(el));

// ===== Modal de galería =====
const imgModalEl = document.getElementById("imgModal");
const modalImg = document.getElementById("modalImg");
const bsModal = imgModalEl ? new bootstrap.Modal(imgModalEl) : null;

document.querySelectorAll(".gimg").forEach(img => {
  img.addEventListener("click", () => {
    const full = img.getAttribute("data-full") || img.src;
    if (modalImg) modalImg.src = full;
    bsModal?.show();
  });
});

// ===== Theme toggle + moods =====
const toggleTheme = document.getElementById("toggleTheme");
const moodBtns = document.querySelectorAll(".mood-btn");

function setMood(mood){
  document.body.classList.remove("neon","soft","midnight");
  if (mood && mood !== "classic") document.body.classList.add(mood);
  localStorage.setItem("bpMood", mood);
}

toggleTheme?.addEventListener("click", () => {
  // alterna neon
  const isNeon = document.body.classList.contains("neon");
  setMood(isNeon ? "classic" : "neon");
});

moodBtns.forEach(btn => {
  btn.addEventListener("click", () => setMood(btn.dataset.mood));
});

const saved = localStorage.getItem("bpMood");
if (saved) setMood(saved);

// ===== Suaviza scroll al tocar links del nav (extra) =====
document.querySelectorAll('a.nav-link[href^="#"]').forEach(a => {
  a.addEventListener("click", (e) => {
    const id = a.getAttribute("href");
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});
