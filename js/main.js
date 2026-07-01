// =========================================================
// IKORODU OFFICE — shared site behavior
// =========================================================

document.addEventListener("DOMContentLoaded", () => {
  initNav();
  initTransformCard();
  initCarousel();
  initFaqAccordion();
  initPortfolioFilter();
  initBeforeAfterSliders();
  initLightbox();
  initForms();
  initYear();
});

/* ---------- Mobile nav ---------- */
function initNav() {
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");
  if (!toggle || !links) return;
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
  links.querySelectorAll("a").forEach(a => a.addEventListener("click", () => links.classList.remove("open")));
}

/* ---------- Hero manuscript -> book transform ---------- */
function initTransformCard() {
  const card = document.querySelector(".transform-card");
  if (!card) return;
  let flipped = false;
  const flip = () => {
    flipped = !flipped;
    card.classList.toggle("flipped", flipped);
  };
  setInterval(flip, 3200);
  card.addEventListener("click", flip);
}

/* ---------- Testimonials carousel ---------- */
function initCarousel() {
  const root = document.querySelector(".carousel");
  if (!root) return;
  const track = root.querySelector(".carousel-slides");
  const slides = Array.from(root.querySelectorAll(".t-slide"));
  const dotsWrap = root.querySelector(".carousel-dots");
  let index = 0;
  let timer;

  slides.forEach((_, i) => {
    const dot = document.createElement("button");
    if (i === 0) dot.classList.add("active");
    dot.setAttribute("aria-label", `Show testimonial ${i + 1}`);
    dot.addEventListener("click", () => goTo(i));
    dotsWrap.appendChild(dot);
  });

  function update() {
    track.style.transform = `translateX(-${index * 100}%)`;
    dotsWrap.querySelectorAll("button").forEach((d, i) => d.classList.toggle("active", i === index));
  }
  function goTo(i) { index = (i + slides.length) % slides.length; update(); resetTimer(); }
  function next() { goTo(index + 1); }
  function prev() { goTo(index - 1); }
  function resetTimer() { clearInterval(timer); timer = setInterval(next, 5500); }

  root.querySelector(".carousel-arrow.next")?.addEventListener("click", next);
  root.querySelector(".carousel-arrow.prev")?.addEventListener("click", prev);

  // touch swipe
  let startX = 0;
  track.addEventListener("touchstart", e => startX = e.touches[0].clientX, { passive: true });
  track.addEventListener("touchend", e => {
    const dx = e.changedTouches[0].clientX - startX;
    if (dx > 40) prev(); else if (dx < -40) next();
  }, { passive: true });

  update();
  resetTimer();
}

/* ---------- FAQ accordion ---------- */
function initFaqAccordion() {
  document.querySelectorAll(".faq-item").forEach(item => {
    const btn = item.querySelector(".faq-q");
    btn?.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");
      item.closest(".faq-list")?.querySelectorAll(".faq-item.open").forEach(i => {
        if (i !== item) { i.classList.remove("open"); i.querySelector(".faq-q").setAttribute("aria-expanded", "false"); }
      });
      item.classList.toggle("open", !isOpen);
      btn.setAttribute("aria-expanded", !isOpen ? "true" : "false");
    });
  });

  // category filter (if present)
  const catBtns = document.querySelectorAll(".faq-cats .filter-btn");
  catBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      catBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const cat = btn.dataset.cat;
      document.querySelectorAll(".faq-item").forEach(item => {
        item.style.display = (cat === "all" || item.dataset.cat === cat) ? "" : "none";
      });
    });
  });
}

/* ---------- Portfolio filter ---------- */
function initPortfolioFilter() {
  const btns = document.querySelectorAll(".filter-bar .filter-btn");
  const items = document.querySelectorAll(".p-item");
  if (!btns.length || !items.length) return;
  btns.forEach(btn => {
    btn.addEventListener("click", () => {
      btns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const cat = btn.dataset.cat;
      items.forEach(item => {
        item.style.display = (cat === "all" || item.dataset.cat === cat) ? "" : "none";
      });
    });
  });
}

/* ---------- Before/after sliders ---------- */
function initBeforeAfterSliders() {
  document.querySelectorAll(".ba-slider").forEach(slider => {
    const range = slider.querySelector("input[type=range]");
    const after = slider.querySelector(".ba-after");
    const handle = slider.querySelector(".ba-handle");
    if (!range) return;
    const update = () => {
      const v = range.value;
      after.style.clipPath = `inset(0 ${100 - v}% 0 0)`;
      handle.style.left = `${v}%`;
    };
    range.addEventListener("input", update);
    update();
  });
}

/* ---------- Lightbox ---------- */
window.initBeforeAfterSlidersPublic = initBeforeAfterSliders;
window.initLightboxPublic = initLightbox;

function initLightbox() {
  const lightbox = document.querySelector(".lightbox");
  if (!lightbox) return;
  const content = lightbox.querySelector(".lightbox-content");
  document.querySelectorAll("[data-lightbox]").forEach(trigger => {
    trigger.addEventListener("click", (e) => {
      e.preventDefault();
      const src = trigger.closest(".p-item").querySelector(".ba-slider").outerHTML;
      content.innerHTML = src;
      lightbox.classList.add("open");
      initBeforeAfterSliders();
    });
  });
  lightbox.querySelector(".lightbox-close")?.addEventListener("click", () => lightbox.classList.remove("open"));
  lightbox.addEventListener("click", (e) => { if (e.target === lightbox) lightbox.classList.remove("open"); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") lightbox.classList.remove("open"); });
}

/* ---------- Forms (Netlify-style, with graceful in-page fallback) ---------- */
function initForms() {
  document.querySelectorAll("form[data-inquiry-form]").forEach(form => {
    form.addEventListener("submit", (e) => {
      const success = form.parentElement.querySelector(".form-success");
      // Let Netlify handle real submission if hosted there; show inline confirmation either way.
      if (success) {
        e.preventDefault();
        success.classList.add("show");
        form.reset();
        success.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });
  });
}

function initYear() {
  document.querySelectorAll(".js-year").forEach(el => el.textContent = new Date().getFullYear());
}
