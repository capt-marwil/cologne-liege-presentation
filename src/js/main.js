import { loadDeck } from "./load-deck.js";
import { renderSlideInto } from "./render-slide.js";

const slideRoot = document.querySelector("#slideRoot");
const template = document.querySelector("#slideTemplate");
const prevBtn = document.querySelector("#prevBtn");
const nextBtn = document.querySelector("#nextBtn");
const slideCounter = document.querySelector("#slideCounter");

let slides = [];
let currentIndex = 0;
let touchStartX = 0;
let touchStartY = 0;
let touchActive = false;

function renderSlide(index) {
  const slide = slides[index];
  renderSlideInto(slideRoot, template, slide);
  slideCounter.textContent = `${index + 1} / ${slides.length}`;
  prevBtn.disabled = index === 0;
  nextBtn.disabled = index === slides.length - 1;
}

function move(delta) {
  const nextIndex = currentIndex + delta;
  if (nextIndex < 0 || nextIndex >= slides.length) {
    return;
  }

  currentIndex = nextIndex;
  renderSlide(currentIndex);
}

prevBtn.addEventListener("click", () => move(-1));
nextBtn.addEventListener("click", () => move(1));

slideRoot.addEventListener(
  "touchstart",
  (event) => {
    const touch = event.changedTouches[0];
    touchStartX = touch.clientX;
    touchStartY = touch.clientY;
    touchActive = true;
  },
  { passive: true }
);

slideRoot.addEventListener(
  "touchend",
  (event) => {
    if (!touchActive) {
      return;
    }

    const touch = event.changedTouches[0];
    const deltaX = touch.clientX - touchStartX;
    const deltaY = touch.clientY - touchStartY;

    touchActive = false;

    if (Math.abs(deltaX) < 56 || Math.abs(deltaX) < Math.abs(deltaY) * 1.3) {
      return;
    }

    move(deltaX > 0 ? -1 : 1);
  },
  { passive: true }
);

slideRoot.addEventListener(
  "touchcancel",
  () => {
    touchActive = false;
  },
  { passive: true }
);

window.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") {
    move(-1);
  }

  if (event.key === "ArrowRight") {
    move(1);
  }
});

async function init() {
  try {
    const deck = await loadDeck();
    slides = deck.slides;
    renderSlide(currentIndex);
  } catch (error) {
    slideRoot.innerHTML =
      "<article class=\"slide\"><div class=\"slide-copy\"><p class=\"slide-kicker\">Erreur</p><h2 class=\"slide-title\">Contenu introuvable</h2><p class=\"slide-lead\">Le deck n'a pas pu etre charge.</p><div class=\"slide-body\"><p>Verifie le fichier de contenu du deck actif et le serveur local.</p></div></div></article>";
    prevBtn.disabled = true;
    nextBtn.disabled = true;
    slideCounter.textContent = "0 / 0";
    console.error(error);
  }
}

init();
