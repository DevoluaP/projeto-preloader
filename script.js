let pct = 0;
const fill = document.getElementById("barFill");
const pctEl = document.getElementById("pct");
const preloader = document.getElementById("preloader");
const main = document.getElementById("main");

const interval = setInterval(() => {
  const step = Math.random() * 12 + 3;
  pct = Math.min(pct + step, 100);
  fill.style.width = pct + "%";
  pctEl.textContent = Math.floor(pct) + "%";

  if (pct >= 100) {
    clearInterval(interval);
    setTimeout(() => {
      preloader.classList.add("hidden");
      main.classList.add("visible");
    }, 400);
  }
}, 180);
