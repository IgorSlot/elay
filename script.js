// Фотографии пока заменены заглушками.
// Чтобы добавить фото, укажи относительный путь в поле image, например:
// image: 'images/winners/dangerlyoha.jpg'
// votePercent — демонстрационный процент для дизайна. Замени его только на подтверждённую цифру.
const winners = [
  {
    id: 1,
    number: "01",
    category: "SEASON KING",
    filter: "people",
    winner: "Meosha",
    detail: "Меоша Меошевич",
    award: "SEASON KING",
    multi: "3 НАГРАДЫ",
    votePercent: 52,
    image: "image/Meosha.png",
  },
  {
    id: 2,
    number: "02",
    category: "SEASON QUEEN",
    filter: "people",
    winner: "Koll_k",
    detail: "Колк Колковна",
    award: "SEASON QUEEN",
    votePercent: 72,
    image: "image/Koll_k.png",
  },
  {
    id: 3,
    number: "03",
    category: "NEXT GEN",
    filter: "people",
    winner: "1SEM_",
    detail: "Сёма Хрумка",
    award: "NEXT GEN",
    multi: "4 НАГРАДЫ",
    votePercent: 68,
    image: "image/1SEM_.png",
  },
  {
    id: 4,
    number: "04",
    category: "Игрок-Мем Сезона",
    filter: "people",
    winner: "InkiSsS",
    detail: "Данил Николаевич",
    award: "Мем Сезона",
    votePercent: 74,
    image: "image/InkiSsS.png",
  },
  {
    id: 5,
    number: "05",
    category: "Легенда Сезона",
    filter: "people",
    winner: "ProSkream",
    detail: "Ваня Бурмалда",
    award: "Легенда Сезона",
    votePercent: 81,
    image: "image/ProSkream.png",
  },
  {
    id: 6,
    number: "06",
    category: "Лучший Лоровед Сезона",
    filter: "people",
    winner: "Kiril_34552",
    detail: "Кирилл Легендович",
    award: "Лучший Лоровед Сезона",
    votePercent: 63,
    image: "image/Kiril_34552.png",
  },
  {
    id: 7,
    number: "07",
    category: "Харизма Сезона",
    filter: "people",
    winner: "1SEM_",
    detail: "Сёма Омегович",
    award: "Харизма Сезона",
    multi: "4 НАГРАДЫ",
    votePercent: 69,
    image: "image/1SEM_.png",
  },
  {
    id: 8,
    number: "08",
    category: "Лучший Город Сезона",
    filter: "projects",
    winner: "Dublekat",
    detail: "AwooГрад",
    award: "Лучший Город Сезона",
    multi: "2 НАГРАДЫ",
    votePercent: 57,
    image: "image/Dublekat.png",
  },
  {
    id: 9,
    number: "09",
    category: "Лучший Арт-Мейкер Сезона",
    filter: "people",
    winner: "LilGumball56",
    detail: "Лил Гамбат",
    award: "Лучший Арт-Мейкер Сезона",
    votePercent: 76,
    image: "image/Kiril_34552.png",
  },
  {
    id: 10,
    number: "10",
    category: "Завоз Сезона",
    filter: "projects",
    winner: "BAN HUMMER",
    detail: "Бан всех лучших игроков",
    award: "Завоз Сезона",
    votePercent: 64,
    image: "image/Kiril_34552.png",
  },
  {
    id: 11,
    number: "11",
    category: "Лучший Dota-Игрок Сезона",
    filter: "people",
    winner: "dikosia",
    detail: "Дикося Дикосевич",
    award: "Dota CUP",
    votePercent: 71,
    image: "image/dikosia.png",
  },
  {
    id: 12,
    number: "12",
    category: "Лучший CS-Игрок Сезона",
    filter: "people",
    winner: "Dublekat",
    detail: "Хороший мальчик",
    award: "CS:GO CUP",
    multi: "2 НАГРАДЫ",
    votePercent: 58,
    image: "image/Dublekat.png",
  },
  {
    id: 13,
    number: "13",
    category: "Ловелас Сезона",
    filter: "people",
    winner: "1SEM_",
    detail: "Сёма Альфович",
    award: "ЛОВЕЛАСИК",
    multi: "4 НАГРАДЫ",
    votePercent: 67,
    image: "image/1SEM_.png",
  },
  {
    id: 14,
    number: "14",
    category: "Рейджбайтер Сезона",
    filter: "people",
    winner: "Meosha",
    detail: "Меоша ГейМЕР",
    award: "РЕДЖИБАННИ",
    multi: "3 НАГРАДЫ",
    votePercent: 73,
    image: "image/Meosha.png",
  },
  {
    id: 15,
    number: "15",
    category: "Лучший Проект Сезона",
    filter: "projects",
    winner: "ELAY",
    detail: "1SEM_ & Meosha",
    award: "ELAY CUP",
    multi: "3 НАГРАДЫ",
    votePercent: 79,
    image: "image/Meosha.png",
  },
];

const royalGrid = document.querySelector("#royals-grid");
const featuredGrid = document.querySelector("#featured-grid");
const carouselTrack = document.querySelector("#more-track");
const previousButton = document.querySelector("#carousel-prev");
const nextButton = document.querySelector("#carousel-next");
const carouselCurrent = document.querySelector("#carousel-current");
const carouselTotal = document.querySelector("#carousel-total");
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

function makePlaceholder(item) {
  const placeholder = document.createElement("div");
  placeholder.className = "photo-placeholder";
  placeholder.setAttribute("role", "img");
  placeholder.setAttribute(
    "aria-label",
    `Заглушка фотографии победителя ${item.winner}`,
  );
  placeholder.innerHTML = `
    <span class="placeholder-id">ELAY / ${item.number}</span>
    <span class="placeholder-orbit orbit-a"></span>
    <span class="placeholder-orbit orbit-b"></span>
    <span class="placeholder-monogram">${getInitials(item.winner)}</span>
    <span class="placeholder-label">ФОТО ПОБЕДИТЕЛЯ</span>
  `;
  return placeholder;
}

function photoTemplate(item) {
  if (!item.image) return makePlaceholder(item);
  const image = document.createElement("img");
  image.className = "card-photo";
  image.src = item.image;
  image.alt = `Фото победителя: ${item.winner}`;
  image.loading = "lazy";
  image.addEventListener(
    "error",
    () => image.replaceWith(makePlaceholder(item)),
    { once: true },
  );
  return image;
}

function getInitials(value) {
  const words = value
    .replace(/[«»×]/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (!words.length) return "E";
  return words.length > 1
    ? `${words[0][0]}${words[1][0]}`.toUpperCase()
    : words[0].slice(0, 2).toUpperCase();
}

function makeVoteBlock(item, compact = false) {
  const wrapper = document.createElement("div");
  wrapper.className = compact ? "card-vote" : "royal-vote";
  wrapper.innerHTML = `
    <div class="vote-meta"><span>ДОЛЯ ГОЛОСОВ</span><strong>${item.votePercent}%</strong></div>
    <div class="vote-track"><i data-vote-width="${item.votePercent}"></i></div>
  `;
  return wrapper;
}

function makeAwardCard(item, index) {
  const article = document.createElement("article");
  article.className = "award-card";
  article.style.setProperty("--card-order", index);

  const topline = document.createElement("div");
  topline.className = "card-topline";
  topline.innerHTML = `<span class="card-number">${item.number} <i>/ 16</i></span>`;

  const media = document.createElement("div");
  media.className = "card-media";
  media.append(photoTemplate(item));
  if (item.multi) {
    const multi = document.createElement("span");
    multi.className = "card-multiple";
    multi.textContent = item.multi;
    media.append(multi);
  }

  const bottom = document.createElement("div");
  bottom.className = "card-bottom";
  const category = document.createElement("p");
  category.className = "card-category";
  category.textContent = item.category;
  const winner = document.createElement("h3");
  winner.className = "card-winner";
  winner.textContent = item.winner;
  const detail = document.createElement("p");
  detail.className = "card-detail";
  detail.textContent = item.detail;
  const award = document.createElement("span");
  award.className = "card-award";
  award.textContent = item.award;
  bottom.append(category, winner, detail, award, makeVoteBlock(item, true));
  article.append(topline, media, bottom);
  return article;
}

function makeRoyalCard(item, index, emblem) {
  const article = document.createElement("article");
  article.className = "royal-card";
  article.style.setProperty("--card-order", index);
  article.innerHTML = `
    <div class="royal-topline"><span>ELAY 2026 / ${item.number}</span><b>THE ROYAL TITLE</b></div>
  `;
  const media = document.createElement("div");
  media.className = "royal-media";
  media.append(photoTemplate(item));
  const symbol = document.createElement("span");
  symbol.className = "royal-emblem";
  symbol.setAttribute("aria-hidden", "true");
  symbol.textContent = emblem;
  media.append(symbol);

  const copy = document.createElement("div");
  copy.className = "royal-copy";
  const title = document.createElement("h3");
  title.className = "royal-title";
  title.textContent = item.category;
  const winnerWrap = document.createElement("div");
  const winner = document.createElement("p");
  winner.className = "royal-winner";
  winner.textContent = item.winner;
  const detail = document.createElement("p");
  detail.className = "royal-detail";
  detail.textContent = item.detail;
  winnerWrap.append(winner, detail);
  const badge = document.createElement("span");
  badge.className = "royal-badge";
  badge.textContent = "ПОБЕДИТЕЛЬ";
  copy.append(title, winnerWrap, badge, makeVoteBlock(item));
  article.append(media, copy);
  return article;
}

function renderAwards() {
  const king = winners.find((item) => item.id === 1);
  const queen = winners.find((item) => item.id === 2);
  royalGrid.replaceChildren(
    makeRoyalCard(king, 0, "♛"),
    makeRoyalCard(queen, 1, "♕"),
  );

  const featured = winners.filter((item) => [3, 4, 5].includes(item.id));
  featuredGrid.replaceChildren(
    ...featured.map((item, index) => makeAwardCard(item, index)),
  );

  const more = winners.filter((item) => ![1, 2, 3, 4, 5].includes(item.id));
  carouselTrack.replaceChildren(
    ...more.map((item, index) => makeAwardCard(item, index)),
  );
  carouselTotal.textContent = String(more.length).padStart(2, "0");
  animateVoteBars();
}

function animateVoteBars() {
  const bars = document.querySelectorAll("[data-vote-width]");
  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const bar = entry.target;
        bar.style.width = `${bar.dataset.voteWidth}%`;
        currentObserver.unobserve(bar);
      });
    },
    { threshold: 0.35 },
  );
  bars.forEach((bar) => observer.observe(bar));
}

function updateCarouselCounter() {
  const firstCard = carouselTrack.querySelector(".award-card");
  if (!firstCard) return;
  const step = firstCard.getBoundingClientRect().width + 17;
  const index = Math.min(
    11,
    Math.max(1, Math.round(carouselTrack.scrollLeft / step) + 1),
  );
  carouselCurrent.textContent = String(index).padStart(2, "0");
}

previousButton.addEventListener("click", () => {
  carouselTrack.scrollBy({
    left: -(carouselTrack.clientWidth * 0.82),
    behavior: "smooth",
  });
});
nextButton.addEventListener("click", () => {
  carouselTrack.scrollBy({
    left: carouselTrack.clientWidth * 0.82,
    behavior: "smooth",
  });
});
carouselTrack.addEventListener(
  "scroll",
  () => window.requestAnimationFrame(updateCarouselCounter),
  { passive: true },
);

// Drag-to-scroll support for desktop; touch devices use native swipe scrolling.
let dragStartX = 0;
let dragScrollStart = 0;
let isDragging = false;
carouselTrack.addEventListener("pointerdown", (event) => {
  if (event.pointerType === "touch") return;
  isDragging = true;
  dragStartX = event.clientX;
  dragScrollStart = carouselTrack.scrollLeft;
  carouselTrack.classList.add("is-dragging");
  carouselTrack.setPointerCapture(event.pointerId);
});
carouselTrack.addEventListener("pointermove", (event) => {
  if (!isDragging) return;
  carouselTrack.scrollLeft = dragScrollStart - (event.clientX - dragStartX);
});
function stopDragging() {
  isDragging = false;
  carouselTrack.classList.remove("is-dragging");
}
carouselTrack.addEventListener("pointerup", stopDragging);
carouselTrack.addEventListener("pointercancel", stopDragging);
carouselTrack.addEventListener("lostpointercapture", stopDragging);

menuToggle?.addEventListener("click", () => {
  const expanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!expanded));
  mainNav.classList.toggle("is-open", !expanded);
});
mainNav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("is-open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

function initScrollReveal() {
  const revealItems = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
    return;
  }
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );
  revealItems.forEach((item) => revealObserver.observe(item));
}

function startIntro() {
  const loader = document.querySelector("#site-loader");
  const progress = document.querySelector("#loader-progress");
  const percentage = document.querySelector("#loader-percent");
  const start = performance.now();
  const duration = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? 180
    : 1850;

  function tick(now) {
    const ratio = Math.min(1, (now - start) / duration);
    // Ease-out progress is visual only; there are no external resources to download.
    const value = Math.round((1 - Math.pow(1 - ratio, 2.2)) * 100);
    progress.style.width = `${value}%`;
    percentage.textContent = `${String(value).padStart(2, "0")}%`;
    if (ratio < 1) {
      requestAnimationFrame(tick);
      return;
    }
    window.setTimeout(() => {
      document.body.classList.remove("is-loading");
      document.body.classList.add("site-ready");
      document
        .querySelector("#site-shell")
        .setAttribute("aria-hidden", "false");
      loader.classList.add("is-done");
      initScrollReveal();
      setTimeout(() => loader.remove(), 900);
    }, 160);
  }
  requestAnimationFrame(tick);
}

renderAwards();
startIntro();
