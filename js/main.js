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
  const ok = await tryImage("assets/photos/profile.jpg");
  if (ok) {
    img.src = "assets/photos/profile.jpg";
    img.hidden = false;
    if (fallback) fallback.hidden = true;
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

function starfield() {
  const canvas = document.getElementById("stars");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let stars = [], shooter = null, mx = 0, my = 0;

  function resize() {
    canvas.width = innerWidth;
    canvas.height = innerHeight;
    stars = Array.from({ length: Math.min(220, Math.floor(innerWidth / 6)) }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.4 + 0.2,
      depth: Math.random() * 0.05 + 0.01,
      phase: Math.random() * 6.28
    }));
  }
  addEventListener("resize", resize);
  addEventListener("mousemove", (e) => {
    mx = e.clientX - innerWidth / 2;
    my = e.clientY - innerHeight / 2;
  });
  resize();

  function frame(t) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#cfe0ff";
    for (const s of stars) {
      ctx.globalAlpha = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t / 900 + s.phase));
      ctx.beginPath();
      ctx.arc(s.x - mx * s.depth, s.y - my * s.depth, s.r, 0, 6.283);
      ctx.fill();
    }
    if (!shooter && Math.random() < 0.002) {
      shooter = { x: Math.random() * canvas.width * 0.8, y: Math.random() * canvas.height * 0.4, life: 0 };
    }
    if (shooter) {
      const g = ctx.createLinearGradient(shooter.x, shooter.y, shooter.x - 120, shooter.y - 60);
      g.addColorStop(0, "rgba(255,255,255,0.9)");
      g.addColorStop(1, "rgba(255,255,255,0)");
      ctx.globalAlpha = 1;
      ctx.strokeStyle = g;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(shooter.x, shooter.y);
      ctx.lineTo(shooter.x - 120, shooter.y - 60);
      ctx.stroke();
      shooter.x += 12;
      shooter.y += 6;
      if (++shooter.life > 60) shooter = null;
    }
    if (!reduce) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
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

function spaceParallax() {
  const objs = document.querySelectorAll(".obj");
  if (!objs.length || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  let ticking = false;
  function update() {
    objs.forEach((o) => {
      o.style.transform = `translate3d(0, ${scrollY * parseFloat(o.dataset.speed)}px, 0)`;
    });
    ticking = false;
  }
  addEventListener("scroll", () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }, { passive: true });
  update();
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

/* ===== Realistic space objects (procedural, drawn on canvas) ===== */
const TAU = Math.PI * 2;
const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
const mixc = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
function seeded(seed) { return () => (seed = (seed * 16807) % 2147483647) / 2147483647; }

function makeNoise(seed) {
  const r = seeded(seed), p = [...Array(256).keys()], P = new Uint8Array(512);
  for (let i = 255; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [p[i], p[j]] = [p[j], p[i]]; }
  for (let i = 0; i < 512; i++) P[i] = p[i & 255];
  const fade = (t) => t * t * t * (t * (t * 6 - 15) + 10), mix = (a, b, t) => a + (b - a) * t;
  function n3(x, y, z) {
    const X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z);
    x -= X; y -= Y; z -= Z;
    const u = fade(x), v = fade(y), w = fade(z);
    const h = (a, b, c) => P[P[P[(X + a) & 255] + ((Y + b) & 255)] + ((Z + c) & 255)] / 255;
    return mix(mix(mix(h(0,0,0), h(1,0,0), u), mix(h(0,1,0), h(1,1,0), u), v),
               mix(mix(h(0,0,1), h(1,0,1), u), mix(h(0,1,1), h(1,1,1), u), v), w);
  }
  return (x, y, z, oct = 5) => {
    let a = 0, n = 0, s = 0.5, f = 1;
    for (let i = 0; i < oct; i++) { a += s * n3(x * f, y * f, z * f); n += s; s *= 0.5; f *= 2.03; }
    return a / n;
  };
}

function craterField(seed, count) {
  const r = seeded(seed), cs = [];
  for (let i = 0; i < count; i++) {
    const a = r() * TAU, z = r() * 2 - 1, q = Math.sqrt(1 - z * z), rad = 0.05 + Math.pow(r(), 3) * 0.28;
    cs.push({ x: q * Math.cos(a), y: z, z: q * Math.sin(a), r: rad, cr: Math.cos(rad * 1.25) });
  }
  return (x, y, z) => {
    let s = 0;
    for (const c of cs) {
      const dp = x * c.x + y * c.y + z * c.z;
      if (dp < c.cr) continue;
      const d = Math.acos(Math.min(1, dp)) / c.r;
      if (d < 1) s -= 0.32 * (1 - d * d);
      else s += 0.16 * (1 - (d - 1) / 0.25);
    }
    return s;
  };
}

/* Surface generators: each returns [r, g, b, isWater] for a point on the unit sphere */
const TYPES = {
  ocean(N) {
    return { halo: [110, 170, 255], rim: [120, 180, 255], cloud: true, spin: 0.08,
      px(x, y, z) {
        if (Math.abs(y) > 0.87 + 0.07 * N(x * 5, y * 5, z * 5, 3)) return [235, 242, 250, 0];
        const h = N(x * 2.2, y * 2.2, z * 2.2, 6);
        if (h < 0.52) return [...mixc([40, 115, 185], [6, 26, 84], clamp01((0.52 - h) * 4)), 1];
        const t = clamp01((h - 0.52) * 3.2);
        return [...(t < 0.55 ? mixc([52, 112, 52], [128, 108, 66], t / 0.55) : mixc([128, 108, 66], [236, 236, 240], (t - 0.55) / 0.45)), 0];
      } };
  },
  gas(N) {
    return { halo: [255, 215, 160], rim: [255, 225, 180], spin: 0.14,
      px(x, y, z, lat, lon) {
        const w = N(x * 1.6, y * 0.5, z * 1.6, 4), b = 0.5 + 0.5 * Math.sin(lat * 11 + (w - 0.5) * 5), k = N(x * 3, y * 9, z * 3, 4);
        let c = mixc(mixc([142, 92, 58], [238, 208, 160], b), [176, 120, 78], clamp01((k - 0.5) * 3));
        const dl = Math.atan2(Math.sin(lon - 1.1), Math.cos(lon - 1.1)), d = (dl / 0.3) ** 2 + ((lat + 0.32) / 0.11) ** 2;
        if (d < 1) c = mixc(c, [186, 74, 48], (1 - d) * 0.9);
        return [...c, 0];
      } };
  },
  rust(N) {
    const C = craterField(7, 50);
    return { halo: [255, 160, 120], rim: [255, 170, 130], spin: 0.1,
      px(x, y, z) {
        const h = N(x * 2.4, y * 2.4, z * 2.4, 6);
        let c = mixc([196, 108, 66], [112, 52, 36], clamp01((0.55 - h) * 3.2));
        if (Math.abs(y) > 0.92 + 0.04 * N(x * 6, y * 6, z * 6, 2)) c = [240, 236, 232];
        const s = 1 + C(x, y, z);
        return [c[0] * s, c[1] * s, c[2] * s, 0];
      } };
  },
  moon(N) {
    const C = craterField(11, 70);
    return { spin: 0.06,
      px(x, y, z) {
        const h = N(x * 2.6, y * 2.6, z * 2.6, 6), g = 150 + 70 * (N(x * 9, y * 9, z * 9, 3) - 0.5);
        const v = g * (1 - 0.42 * clamp01((0.47 - h) * 6)) * (1 + C(x, y, z));
        return [v, v * 1.01, v * 1.04, 0];
      } };
  },
  rock(N) {
    const C = craterField(5, 45);
    return { spin: 0.5,
      px(x, y, z) {
        const v = (82 + 70 * N(x * 3, y * 3, z * 3, 5)) * (1 + C(x, y, z) * 1.1);
        return [v * 1.06, v, v * 0.92, 0];
      } };
  }
};

function buildTex(type, seed, W, H) {
  const N = makeNoise(seed), t = TYPES[type](N);
  const tex = new Uint8ClampedArray(W * H * 4), cloud = t.cloud ? new Uint8Array(W * H) : null;
  for (let j = 0; j < H; j++) {
    const lat = (0.5 - (j + 0.5) / H) * Math.PI, cl = Math.cos(lat), y = Math.sin(lat);
    for (let i = 0; i < W; i++) {
      const lon = ((i + 0.5) / W) * TAU, x = cl * Math.cos(lon), z = cl * Math.sin(lon);
      const c = t.px(x, y, z, lat, lon), o = (j * W + i) * 4;
      tex[o] = c[0]; tex[o + 1] = c[1]; tex[o + 2] = c[2]; tex[o + 3] = (c[3] || 0) * 255;
      if (cloud) cloud[j * W + i] = clamp01((N(x * 3.2 + 9, y * 5.5 + 3, z * 3.2, 5) - 0.5) * 3.6) * 255;
    }
  }
  return { tex, cloud, t };
}

function makeRing(S, R) {
  const c = S / 2, r0 = R * 1.34, r1 = R * 1.98;
  const mk = (a0, a1) => {
    const cv = document.createElement("canvas");
    cv.width = cv.height = S;
    const x = cv.getContext("2d");
    x.translate(c, c); x.rotate(-0.28); x.lineWidth = 1.4;
    for (let r = r0; r < r1; r += 0.9) {
      const q = (r - r0) / (r1 - r0);
      let al = 0.5 + 0.22 * Math.sin(q * 71) + 0.18 * Math.sin(q * 29 + 2) + 0.12 * Math.sin(q * 157);
      if (q > 0.52 && q < 0.58) al *= 0.08;
      al *= Math.min(1, q * 9, (1 - q) * 9);
      x.strokeStyle = `rgba(${Math.round(222 - 70 * q)},${Math.round(200 - 75 * q)},${Math.round(165 - 70 * q)},${clamp01(al) * 0.9})`;
      x.beginPath(); x.ellipse(0, 0, r, r * 0.27, 0, a0, a1); x.stroke();
    }
    x.globalCompositeOperation = "source-atop";
    const g = x.createLinearGradient(-r1, 0, r1, 0);
    g.addColorStop(0, "rgba(0,0,12,0)"); g.addColorStop(1, "rgba(0,0,12,0.6)");
    x.fillStyle = g; x.fillRect(-c, -c, S, S);
    return cv;
  };
  return { back: mk(Math.PI, TAU), front: mk(0, Math.PI) };
}

/* A lit, rotating sphere (planet, moon or lumpy asteroid) */
function makeSphere(host, type, seed, size, o = {}) {
  const dpr = Math.min(devicePixelRatio || 1, 1.5), cssS = o.ring ? size * 2.2 : size;
  const S = Math.round(cssS * dpr), R = Math.round((size * dpr) / 2), c = S / 2, D = 2 * R, n = D * D;
  const cv = document.createElement("canvas");
  cv.width = cv.height = S; cv.style.width = cv.style.height = cssS + "px";
  host.appendChild(cv);
  const ctx = cv.getContext("2d"), W = o.res || 384, H = W / 2;
  const { tex, cloud, t } = buildTex(type, seed, W, H);
  const L = [-0.55, -0.45, 0.7], ll = Math.hypot(...L); L.forEach((v, i) => (L[i] = v / ll));
  const hv = [L[0], L[1], L[2] + 1], hl = Math.hypot(...hv), LN = makeNoise(seed + 99);
  const lon0 = new Float32Array(n), lat = new Float32Array(n), shd = new Float32Array(n), spc = new Float32Array(n), rim = new Float32Array(n), cov = new Uint8Array(n);
  for (let py = 0; py < D; py++) for (let px = 0; px < D; px++) {
    const k = py * D + px;
    let x = (px + 0.5 - R) / R, y = -(py + 0.5 - R) / R;
    if (o.lumpy) { const th = Math.atan2(y, x), lr = Math.min(0.98, Math.max(0.55, 0.8 + (LN(Math.cos(th) * 1.3 + 5, Math.sin(th) * 1.3, seed % 7, 3) - 0.5) * 0.8)); x /= lr; y /= lr; }
    const rr = Math.hypot(x, y);
    if (rr > 1.02) continue;
    cov[k] = Math.round(255 * clamp01((1 - rr) * R + 0.5));
    if (!cov[k]) continue;
    const z = Math.sqrt(Math.max(0, 1 - rr * rr)), d = x * L[0] + y * L[1] + z * L[2];
    lon0[k] = Math.atan2(x, z); lat[k] = Math.asin(Math.max(-1, Math.min(1, y)));
    shd[k] = 0.03 + 1.12 * Math.pow(Math.max(0, d), 0.9);
    spc[k] = d > 0 ? Math.pow(Math.max(0, (x * hv[0] + y * hv[1] + z * hv[2]) / hl), 50) : 0;
    rim[k] = Math.pow(1 - z, 3) * (0.1 + 0.9 * Math.min(1, Math.max(0, d) * 2));
  }
  const img = ctx.createImageData(D, D), data = img.data, tmp = document.createElement("canvas");
  tmp.width = tmp.height = D;
  const tctx = tmp.getContext("2d"), rc = t.rim || [0, 0, 0], ring = o.ring && makeRing(S, R);

  function draw(time) {
    const rot = (time / 1000) * t.spin;
    for (let k = 0; k < n; k++) {
      const a = cov[k], q = k * 4;
      if (!a) { data[q + 3] = 0; continue; }
      const u = ((((lon0[k] + rot) / TAU) % 1) + 1) % 1 * W, v = (0.5 - lat[k] / Math.PI) * H;
      const fu = u - 0.5, x0 = Math.floor(fu), tx = fu - x0, xa = ((x0 % W) + W) % W, xb = (xa + 1) % W;
      const fv = v - 0.5, y0 = Math.floor(fv), ty = fv - y0, ya = y0 < 0 ? 0 : y0 >= H ? H - 1 : y0, yb = ya + 1 < H ? ya + 1 : ya;
      const i0 = (ya * W + xa) * 4, i1 = (ya * W + xb) * 4, i2 = (yb * W + xa) * 4, i3 = (yb * W + xb) * 4;
      const w0 = (1 - tx) * (1 - ty), w1 = tx * (1 - ty), w2 = (1 - tx) * ty, w3 = tx * ty;
      let r = tex[i0] * w0 + tex[i1] * w1 + tex[i2] * w2 + tex[i3] * w3,
          g = tex[i0 + 1] * w0 + tex[i1 + 1] * w1 + tex[i2 + 1] * w2 + tex[i3 + 1] * w3,
          b = tex[i0 + 2] * w0 + tex[i1 + 2] * w1 + tex[i2 + 2] * w2 + tex[i3 + 2] * w3,
          wm = (tex[i0 + 3] * w0 + tex[i1 + 3] * w1 + tex[i2 + 3] * w2 + tex[i3 + 3] * w3) / 255;
      if (cloud) {
        const cu = ((((lon0[k] + rot * 1.35) / TAU) % 1 + 1) % 1 * W) | 0, m = (cloud[Math.min(H - 1, Math.max(0, v | 0)) * W + cu] / 255) * 0.93;
        r += (248 - r) * m; g += (250 - g) * m; b += (255 - b) * m; wm *= 1 - m;
      }
      const sh = shd[k], sp = spc[k] * wm * 210, rm = rim[k];
      data[q] = r * sh + sp + rc[0] * rm; data[q + 1] = g * sh + sp + rc[1] * rm; data[q + 2] = b * sh + sp + rc[2] * rm; data[q + 3] = a;
    }
    tctx.putImageData(img, 0, 0);
    ctx.clearRect(0, 0, S, S);
    if (t.halo) {
      const hg = ctx.createRadialGradient(c, c, R * 0.96, c, c, R * 1.2);
      hg.addColorStop(0, `rgba(${t.halo},0.32)`); hg.addColorStop(1, `rgba(${t.halo},0)`);
      ctx.fillStyle = hg; ctx.fillRect(0, 0, S, S);
    }
    if (ring) ctx.drawImage(ring.back, 0, 0);
    ctx.drawImage(tmp, c - R, c - R);
    if (ring) ctx.drawImage(ring.front, 0, 0);
  }
  draw(0);
  return { host, draw, gap: 1000 / (o.fps || 20), last: -1e9, visible: true };
}

/* Black hole: swirling accretion disk, light bent over the top and under the bottom */
function makeBlackHole(host, seed) {
  const size = host.clientWidth, dpr = Math.min(devicePixelRatio || 1, 2), S = Math.round(size * dpr), c = S / 2, u = dpr;
  const cv = document.createElement("canvas");
  cv.width = cv.height = S; cv.style.width = cv.style.height = size + "px";
  host.appendChild(cv);
  const ctx = cv.getContext("2d"), rnd = seeded(seed);
  const rin = 0.17 * S, rout = 0.47 * S, rs = 0.112 * S, tilt = 0.2;
  const P = Array.from({ length: Math.round(size * dpr * 8) }, () => {
    const rho = rin + (rout - rin) * Math.pow(rnd(), 1.7);
    return { rho, a: rnd() * TAU, w: 0.45 * Math.pow(rin / rho, 1.5), s: 0.8 + rnd() * 1.3, k: 0.55 + rnd() * 0.45 };
  });
  const hot = (q, al) => `rgba(255,${Math.round(235 - 150 * q)},${Math.round(205 - 195 * q)},${al.toFixed(3)})`;

  function draw(time) {
    const tt = time / 1000;
    ctx.globalCompositeOperation = "source-over";
    ctx.clearRect(0, 0, S, S);
    const g = ctx.createRadialGradient(c, c, rs, c, c, rout);
    g.addColorStop(0, "rgba(255,150,70,0.20)"); g.addColorStop(0.4, "rgba(255,110,40,0.07)"); g.addColorStop(1, "rgba(255,100,40,0)");
    ctx.fillStyle = g; ctx.fillRect(0, 0, S, S);

    ctx.globalCompositeOperation = "lighter";
    for (const p of P) {                      // far side of the disk, bent up over the shadow
      const f = p.a + p.w * tt, sn = Math.sin(f);
      if (sn >= 0) continue;
      const cs = Math.cos(f), q = (p.rho - rin) / (rout - rin), al = 0.3 * Math.max(0.3, 1 - 0.55 * cs) * (1 - 0.6 * q) * p.k;
      const r1 = rs * 1.28 + (p.rho - rin) * 0.38;
      ctx.fillStyle = hot(q, al);
      ctx.fillRect(c + r1 * cs, c + r1 * sn, p.s * u, p.s * u);
      if (q < 0.35) {                         // faint second image underneath
        const r2 = rs * 1.18 + (p.rho - rin) * 0.12;
        ctx.fillStyle = hot(q, al * 0.4);
        ctx.fillRect(c + r2 * cs, c - r2 * sn, p.s * u, p.s * u);
      }
    }

    ctx.globalCompositeOperation = "source-over";   // event horizon + photon ring
    const sg = ctx.createRadialGradient(c, c, rs * 0.9, c, c, rs * 1.04);
    sg.addColorStop(0, "#000"); sg.addColorStop(0.8, "#000"); sg.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(c, c, rs * 1.04, 0, TAU); ctx.fill();
    ctx.save();
    ctx.shadowColor = "rgba(255,150,60,0.9)"; ctx.shadowBlur = 14 * u;
    ctx.strokeStyle = "rgba(255,226,180,0.85)"; ctx.lineWidth = 1.6 * u;
    ctx.beginPath(); ctx.arc(c, c, rs * 1.07, 0, TAU); ctx.stroke();
    ctx.restore();

    ctx.globalCompositeOperation = "lighter";       // near side crossing in front, brighter on the approaching (left) side
    for (const p of P) {
      const f = p.a + p.w * tt, sn = Math.sin(f);
      if (sn < 0) continue;
      const cs = Math.cos(f), q = (p.rho - rin) / (rout - rin);
      ctx.fillStyle = hot(q, 0.34 * Math.max(0.3, 1 - 0.55 * cs) * (1 - 0.55 * q) * p.k);
      ctx.fillRect(c + p.rho * cs, c + p.rho * sn * tilt, p.s * u, p.s * u * 0.8);
    }
    ctx.globalCompositeOperation = "source-over";
  }
  draw(0);
  return { host, draw, gap: 1000 / 30, last: -1e9, visible: true };
}

function spaceObjects() {
  if (!document.querySelector(".space")) return;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const SEEDS = { ocean: 3, gas: 5, rust: 9, moon: 12 };
  let items = [], io = null, started = false, lastW = innerWidth;

  function build() {
    if (io) io.disconnect();
    document.querySelectorAll(".space canvas").forEach((cv) => cv.remove());
    items = [];
    document.querySelectorAll(".planet").forEach((el) => {
      const k = Object.keys(SEEDS).find((n) => el.classList.contains(n));
      if (k) items.push(makeSphere(el, k, SEEDS[k], el.clientWidth, { ring: k === "gas" }));
    });
    document.querySelectorAll(".blackhole").forEach((el, i) => items.push(makeBlackHole(el, 41 + i * 13)));
    document.querySelectorAll(".asteroid").forEach((el, i) => {
      el.dataset.s = el.dataset.s || el.offsetWidth;
      const s = Math.max(28, Math.round(el.dataset.s * 2));
      el.style.width = el.style.height = s + "px";
      items.push(makeSphere(el, "rock", 20 + i * 7, s, { lumpy: true, res: 128, fps: 10 }));
    });
    io = new IntersectionObserver((es) => es.forEach((e) => {
      const it = items.find((x) => x.host === e.target);
      if (it) it.visible = e.isIntersecting;
    }));
    items.forEach((it) => io.observe(it.host));
  }

  function loop(t) {
    for (const it of items) if (it.visible && t - it.last >= it.gap) { it.last = t; it.draw(t); }
    requestAnimationFrame(loop);
  }

  build();
  if (!reduce) { started = true; requestAnimationFrame(loop); }
  let timer;
  addEventListener("resize", () => {
    clearTimeout(timer);
    timer = setTimeout(() => { if (innerWidth !== lastW) { lastW = innerWidth; build(); } }, 250);
  });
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
  starfield();
  scrollReveal();
  spaceParallax();
  countUp();
  spaceObjects();
  certLightbox();
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
});