const $ = (selector) => document.querySelector(selector);
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const system = matchMedia("(prefers-color-scheme: dark)");
const theme = $(".theme");
const root = document.documentElement;

function setTheme(dark) {
  root.dataset.theme = dark ? "dark" : "light";
  theme.setAttribute("aria-pressed", String(dark));
  $('meta[name="theme-color"]').content = dark ? "#151617" : "#f8f8f5";
}
setTheme(root.dataset.theme === "dark");
theme.hidden = false;
theme.onclick = () => {
  setTheme(root.dataset.theme !== "dark");
  try {
    localStorage.setItem("jc-theme", root.dataset.theme);
  } catch {}
};
system.onchange = () => {
  try {
    if (localStorage.getItem("jc-theme")) return;
  } catch {}
  setTheme(system.matches);
};

const menu = $(".menu");
const nav = $("nav");
menu.hidden = false;
function showMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
  nav.classList.toggle("is-open", open);
}
menu.onclick = () => showMenu(!nav.classList.contains("is-open"));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav.classList.contains("is-open")) {
    showMenu(false);
    menu.focus();
  }
});
for (const event of ["click", "focusin"]) {
  document.addEventListener(event, (e) => {
    if (!menu.contains(e.target) && (event === "click" || !nav.contains(e.target))) showMenu(false);
  });
}
matchMedia("(max-width:740px)").onchange = () => showMenu(false);

const copy = $(".email button");
const status = $(".email small");
copy.hidden = false;
let clearFeedback;
copy.onclick = async () => {
  clearTimeout(clearFeedback);
  try {
    await navigator.clipboard.writeText($(".email a").textContent);
    status.textContent = "Email copied";
  } catch {
    const selection = getSelection();
    selection.selectAllChildren($(".email a"));
    status.textContent = "Email selected. Use Copy to save it.";
  }
  clearFeedback = setTimeout(() => (status.textContent = ""), 4000);
};

const portrait = $(".portrait");
if (portrait) {
  const swap = $(".swap");
  swap.hidden = false;
  let show;
  let timer;
  let auto = true;
  let inView = false;
  async function toggle() {
    try {
      show ??= (await import("./sculpture.js")).createSculpture(portrait, reduced);
    } catch {
      auto = false;
      swap.hidden = true; // No WebGL: keep the photograph.
      return;
    }
    const alternate = portrait.classList.toggle("alternate");
    swap.setAttribute("aria-pressed", String(alternate));
    show(alternate);
  }
  // Swap every six seconds while the portrait is on screen. A click hands control to the visitor.
  function schedule() {
    clearTimeout(timer);
    if (!auto || !inView || document.hidden || reduced.matches) return;
    timer = setTimeout(async () => {
      await toggle();
      schedule();
    }, 6000);
  }
  swap.onclick = () => {
    auto = false;
    clearTimeout(timer);
    toggle();
  };
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    schedule();
  }).observe(portrait);
  document.addEventListener("visibilitychange", schedule);
  reduced.addEventListener("change", schedule);
  portrait.onpointermove = (e) => {
    if (reduced.matches || e.pointerType !== "mouse") return;
    const rect = portrait.getBoundingClientRect();
    portrait.style.setProperty("--dx", ((e.clientX - rect.left) / rect.width - 0.5) * 18 + "px");
    portrait.style.setProperty("--dy", ((e.clientY - rect.top) / rect.height - 0.5) * 12 + "px");
  };
  portrait.onpointerleave = () => {
    portrait.style.removeProperty("--dx");
    portrait.style.removeProperty("--dy");
  };
}

// Captions step through each product demo and repeat. Callstrix alternates English and French.
const sequences = {
  callstrix: [
    "Incoming call",
    "“Tuesday at ten?”",
    "Checking the calendar…",
    "10 am is open",
    "Tuesday, 10 am booked",
    "Appel entrant",
    "« Mardi à dix heures ? »",
    "Vérification…",
    "10 h est libre",
    "Réservé pour mardi à 10 h",
  ],
  virovanta: [
    "sample.pdf",
    "Queued sample.pdf",
    "Checking file signatures…",
    "Preparing report…",
    "No threats detected",
  ],
  jostrix: [
    "SET greeting hello",
    "SET greeting hello → OK",
    "GET greeting",
    "GET greeting → “hello”",
  ],
};

function loop(panel) {
  const caption = panel.querySelector(".demo-caption");
  const steps = sequences[panel.dataset.demo];
  let index = 0;
  let timer;
  function next() {
    if (!reduced.matches) {
      index = (index + 1) % steps.length;
      caption.textContent = steps[index];
      caption.animate([{ opacity: 0, translate: "0 6px" }, {}], { duration: 260, easing: "ease-out" });
    }
    timer = setTimeout(next, 1800);
  }
  // Run only while the demo is on screen.
  new IntersectionObserver(([{ isIntersecting }]) => {
    clearTimeout(timer);
    panel.classList.toggle("running", isIntersecting);
    if (isIntersecting) timer = setTimeout(next, 1800);
  }).observe(panel);
}

if ("IntersectionObserver" in window) {
  document.querySelectorAll(".demo").forEach(loop);
  const reveal = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        target.classList.add("active");
        reveal.unobserve(target);
      }
    },
    { threshold: 0.28 },
  );
  document.querySelectorAll(".copy,.flow").forEach((el) => reveal.observe(el));
  const marker = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries) {
        const anchor = nav.querySelector(`a[href="#${target.id}"]`);
        if (isIntersecting) anchor?.setAttribute("aria-current", "location");
        else anchor?.removeAttribute("aria-current");
      }
    },
    { rootMargin: "-90px 0px -40% 0px" },
  );
  document.querySelectorAll("main > section[id]").forEach((el) => marker.observe(el));
}
