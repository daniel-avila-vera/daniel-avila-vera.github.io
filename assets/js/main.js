(() => {
// Carousels: arrows, "n / total" counter, dim the cards that are not in view.
document.querySelectorAll("section").forEach((section) => {
  const track = section.querySelector(".carousel");
  const controls = section.querySelector(".controls");
  if (!track || !controls) return;

  const cards = [...track.querySelectorAll(".project")];
  const prev = controls.querySelector(".prev");
  const next = controls.querySelector(".next");
  const count = controls.querySelector(".count");
  controls.hidden = false;

  const current = () => {
    const left = track.getBoundingClientRect().left;
    let best = 0, bestDist = Infinity;
    cards.forEach((c, i) => {
      const d = Math.abs(c.getBoundingClientRect().left - left);
      if (d < bestDist) { best = i; bestDist = d; }
    });
    return best;
  };

  const update = () => {
    const i = current();
    count.textContent = `${i + 1} / ${cards.length}`;
    prev.disabled = i === 0;
    next.disabled = i === cards.length - 1;
    cards.forEach((c, j) => c.classList.toggle("dim", j !== i));
  };

  const go = (i) => {
    const target = cards[Math.max(0, Math.min(cards.length - 1, i))];
    track.scrollTo({ left: target.offsetLeft - track.offsetLeft - 4 });
  };

  prev.addEventListener("click", () => go(current() - 1));
  next.addEventListener("click", () => go(current() + 1));
  track.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); go(current() + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(current() - 1); }
  });
  cards.forEach((c, i) => c.addEventListener("click", (e) => {
    if (c.classList.contains("dim") && !e.target.closest("a, summary, video")) go(i);
  }));

  let t;
  track.addEventListener("scroll", () => { clearTimeout(t); t = setTimeout(update, 60); }, { passive: true });
  window.addEventListener("resize", update);
  update();
});

// Sidebar: highlight the section currently on screen.
const links = new Map(
  [...document.querySelectorAll(".sidebar nav a")].map((a) => [a.getAttribute("href").slice(1), a])
);
const setActive = (id) => links.forEach((a, key) => a.classList.toggle("active", key === id));

const spy = () => {
  const y = window.innerHeight * 0.3;
  let active = null;
  links.forEach((_, id) => {
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect().top <= y) active = id;
  });
  if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) active = [...links.keys()].pop();
  setActive(active || "about");
};
window.addEventListener("scroll", spy, { passive: true });
spy();
})();
