// Sticky-nav border on scroll
const nav = document.querySelector(".nav");
const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 8);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Project filters
const buttons = document.querySelectorAll(".filters button");
const cards = document.querySelectorAll(".card[data-kind]");
buttons.forEach((btn) =>
  btn.addEventListener("click", () => {
    const kind = btn.dataset.filter;
    buttons.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
    cards.forEach((card) => {
      card.hidden = kind !== "all" && !card.dataset.kind.split(" ").includes(kind);
    });
  })
);

// Fade sections in as they enter the viewport
const io = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    }),
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

document.getElementById("year").textContent = new Date().getFullYear();
