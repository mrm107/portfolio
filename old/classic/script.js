// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Nav: scrolled state + mobile menu
const nav = document.getElementById("nav");
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
window.addEventListener("scroll", () => nav.classList.toggle("scrolled", window.scrollY > 20), { passive: true });
menuBtn.addEventListener("click", () => {
  menuBtn.classList.toggle("open");
  navLinks.classList.toggle("open");
});
navLinks.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    menuBtn.classList.remove("open");
    navLinks.classList.remove("open");
  })
);

// Reveal on scroll
const revealObserver = new IntersectionObserver(
  (entries) => entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add("visible");
      revealObserver.unobserve(e.target);
    }
  }),
  { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
);
document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

// Active nav link
const sections = document.querySelectorAll("main section[id]");
const sectionObserver = new IntersectionObserver(
  (entries) => entries.forEach((e) => {
    if (e.isIntersecting) {
      navLinks.querySelectorAll("a").forEach((a) =>
        a.classList.toggle("active", a.getAttribute("href") === `#${e.target.id}`)
      );
    }
  }),
  { rootMargin: "-45% 0px -50% 0px" }
);
sections.forEach((s) => sectionObserver.observe(s));

// Timeline progress line
const timeline = document.querySelector(".timeline");
function updateTimeline() {
  const r = timeline.getBoundingClientRect();
  const vh = window.innerHeight;
  const p = Math.min(Math.max((vh * 0.6 - r.top) / r.height, 0), 1);
  timeline.style.setProperty("--progress", `${p * 100}%`);
}
window.addEventListener("scroll", updateTimeline, { passive: true });
updateTimeline();

// Experience tabs
document.querySelectorAll(".exp-tab").forEach((tab) =>
  tab.addEventListener("click", () => {
    document.querySelectorAll(".exp-tab").forEach((t) => t.classList.remove("active"));
    document.querySelectorAll(".exp-panel").forEach((p) => p.classList.remove("active"));
    tab.classList.add("active");
    document.getElementById(`tab-${tab.dataset.tab}`).classList.add("active");
  })
);

// Cursor-following glow (background + project cards)
const glow = document.querySelector(".bg-glow");
window.addEventListener("mousemove", (e) => {
  glow.style.setProperty("--mx", `${e.clientX}px`);
  glow.style.setProperty("--my", `${e.clientY}px`);
}, { passive: true });
document.querySelectorAll(".project-card").forEach((card) =>
  card.addEventListener("mousemove", (e) => {
    const r = card.getBoundingClientRect();
    card.style.setProperty("--cx", `${e.clientX - r.left}px`);
    card.style.setProperty("--cy", `${e.clientY - r.top}px`);
  })
);

// Terminal typing animation
const lines = [
  ['<span class="c-prompt">$</span> ', "git log --oneline --reverse career"],
  ['<span class="c-hl">[2020]</span> ', "init: chose Computer Engineering"],
  ['<span class="c-hl">[2021]</span> ', "feat: first job — frontend intern"],
  ['<span class="c-hl">[2023]</span> ', "refactor: became full-stack"],
  ['<span class="c-hl">[2023]</span> ', "feat: building an edtech product from zero"],
  ['<span class="c-ok">[HEAD]</span> ', "release: CTO"],
];
const typed = document.getElementById("typed");
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (reduced) {
  typed.innerHTML = lines.map(([p, t]) => p + t).join("\n");
} else {
  let li = 0, ci = 0, html = "";
  (function type() {
    if (li >= lines.length) {
      typed.innerHTML = html + '<span class="cursor"></span>';
      return;
    }
    const [prefix, text] = lines[li];
    if (ci === 0) html += prefix;
    html += text[ci++];
    typed.innerHTML = html + '<span class="cursor"></span>';
    if (ci >= text.length) {
      li++; ci = 0; html += "\n";
      setTimeout(type, 380);
    } else {
      setTimeout(type, li === 0 ? 45 : 22);
    }
  })();
}
