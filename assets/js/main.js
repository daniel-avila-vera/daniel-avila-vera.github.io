(() => {
// Carousels: arrows and one dot per card (filled = on screen); hidden when every card fits.
document.querySelectorAll("section").forEach((section) => {
  const track = section.querySelector(".carousel");
  const controls = section.querySelector(".controls");
  if (!track || !controls) return;

  const cards = [...track.querySelectorAll(".project")];
  const prev = controls.querySelector(".prev");
  const next = controls.querySelector(".next");
  const dots = cards.map(() => controls.querySelector(".dots").appendChild(document.createElement("i")));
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

  // How many cards fit side by side (3 on wide screens, 2 on medium, 1 on phones).
  const visible = () => {
    const w = cards[0].getBoundingClientRect().width + 18;
    return Math.max(1, Math.floor((track.clientWidth + 18) / w));
  };
  const atEnd = () => track.scrollLeft + track.clientWidth >= track.scrollWidth - 8;

  const update = () => {
    const i = current(), v = visible(), end = atEnd();
    const first = end ? cards.length - v + 1 : i + 1;
    const last = Math.min(cards.length, first + v - 1);
    controls.hidden = v >= cards.length;
    dots.forEach((d, j) => d.classList.toggle("on", j >= first - 1 && j < last));
    prev.disabled = track.scrollLeft <= 4;
    next.disabled = end;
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
