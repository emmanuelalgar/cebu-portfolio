const PHOTO_FILES = [
  { src: "assets/photos/mata-01.jpg", caption: "Mata Technologies Inc. — Visit 01" },
  { src: "assets/photos/mata-02.jpg", caption: "Mata Technologies Inc. — Visit 02" },
  { src: "assets/photos/mariosoft-01.jpg", caption: "Mariosoft Solutions — Visit 01" },
  { src: "assets/photos/mariosoft-02.jpg", caption: "Mariosoft Solutions — Visit 02" },
  { src: "assets/photos/cubeworks-01.jpg", caption: "Cubeworks — Visit 01" },
  { src: "assets/photos/cubeworks-02.jpg", caption: "Cubeworks — Visit 02" },
  { src: "assets/photos/sansan-01.jpg", caption: "Sansan Global Development Center — Visit 01" },
  { src: "assets/photos/sansan-02.jpg", caption: "Sansan Global Development Center — Visit 02" },
  { src: "assets/photos/rivan-01.jpg", caption: "Rivan IT Cebu — Visit 01" },
  { src: "assets/photos/rivan-02.jpg", caption: "Rivan IT Cebu — Visit 02" },
  { src: "assets/photos/pagasa-01.jpg", caption: "PAGASA Visayas Planetarium — Visit 01" },
  { src: "assets/photos/pagasa-02.jpg", caption: "PAGASA Visayas Planetarium — Visit 02" },
  { src: "assets/photos/cebu-01.jpg", caption: "Cebu Educational Tour — Travel 01" },
  { src: "assets/photos/cebu-02.jpg", caption: "Cebu Educational Tour — Travel 02" },
  { src: "assets/photos/cebu-03.jpg", caption: "Cebu Educational Tour — Travel 03" },
  { src: "assets/photos/cebu-04.jpg", caption: "Cebu Educational Tour — Travel 04" }
];

function tryImage(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(true);
    img.onerror = () => resolve(false);
    img.src = src;
  });
}

async function renderGallery() {
  const root = document.getElementById("gallery-grid");
  if (!root) return;

  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");

  for (const item of PHOTO_FILES) {
    const exists = await tryImage(item.src);
    const figure = document.createElement("figure");
    figure.className = exists ? "shot" : "shot empty";

    if (exists) {
      const img = document.createElement("img");
      img.src = item.src;
      img.alt = item.caption;
      figure.appendChild(img);
      const cap = document.createElement("figcaption");
      cap.className = "shot-label";
      cap.textContent = item.caption;
      figure.appendChild(cap);
      figure.addEventListener("click", () => {
        lightboxImg.src = item.src;
        lightboxImg.alt = item.caption;
        lightbox.classList.add("open");
      });
    } else {
      const span = document.createElement("span");
      span.textContent = `${item.caption}. Photograph pending — add ${item.src.replace("assets/photos/", "")} to the photos folder.`;
      figure.appendChild(span);
    }
    root.appendChild(figure);
  }

  lightbox.addEventListener("click", () => lightbox.classList.remove("open"));
}

async function renderPortrait() {
  const img = document.getElementById("portrait");
  const fallback = document.getElementById("portrait-fallback");
  if (!img) return;
  for (const file of ["profile.png", "profile.jpg"]) {
    const src = "assets/photos/" + file;
    if (await tryImage(src)) {
      img.src = src;
      img.hidden = false;
      if (fallback) fallback.hidden = true;
      return;
    }
  }
}

function navHighlight() {
  const links = document.querySelectorAll(".nav a");
  const sections = [...links]
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
        });
      });
    },
    { rootMargin: "-40% 0px -50% 0px", threshold: 0.1 }
  );

  sections.forEach((section) => observer.observe(section));
}

function mobileNav() {
  const btn = document.getElementById("menu-btn");
  const nav = document.getElementById("nav");
  if (!btn || !nav) return;
  btn.addEventListener("click", () => nav.classList.toggle("open"));
  nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => nav.classList.remove("open")));
}

function scrollReveal() {
  const targets = document.querySelectorAll(".section-head, .resume, .card, .visit, .skill-row, .cert");
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("visible");
        io.unobserve(entry.target);
      });
    },
    { threshold: 0.12 }
  );
  targets.forEach((el) => {
    el.classList.add("reveal");
    io.observe(el);
  });
}

function certLightbox() {
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  if (!lightbox) return;
  document.querySelectorAll(".cert-frame img").forEach((img) => {
    img.addEventListener("click", () => {
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightbox.classList.add("open");
    });
  });
  lightbox.addEventListener("click", () => lightbox.classList.remove("open"));
}

function countUp() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  setTimeout(() => {
    document.querySelectorAll("[data-count]").forEach((el) => {
      const end = +el.dataset.count, t0 = performance.now();
      const step = (t) => {
        const p = Math.min(1, (t - t0) / 1400);
        el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(step);
      };
      el.textContent = 0;
      requestAnimationFrame(step);
    });
  }, 900);
}

document.addEventListener("DOMContentLoaded", () => {
  renderPortrait();
  renderGallery();
  navHighlight();
  mobileNav();
  scrollReveal();
  countUp();
  certLightbox();
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
});