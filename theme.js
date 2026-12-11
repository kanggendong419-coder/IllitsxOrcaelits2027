{
  const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const items = document.querySelectorAll("main article, main .tl-item, main a.interactive-card, main .logo-philo, main .lore-panel > article");
  if (!reduce && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    items.forEach(el => { el.classList.add("reveal"); io.observe(el); });
  }
}

/* ---------- foto Samarinda: awan asli di foto bergerak saat discroll ---------- */
{
  const scenes = [...document.querySelectorAll("[data-scene]")];
  const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (scenes.length && !reduce) {
    let ticking = false;
    const update = () => {
      ticking = false;
      const vh = window.innerHeight;
      scenes.forEach((sc, i) => {
        const r = sc.getBoundingClientRect();
        if (r.bottom < -50 || r.top > vh + 50) return;
        const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
        const y = ((p - 0.5) * -28).toFixed(1);
        const x = ((p - 0.5) * (i % 2 ? -44 : 44)).toFixed(1);
        const img = sc.querySelector(".sam-photo > .sam-img");
        const sky = sc.querySelector(".sam-sky-wrap");
        if (img) img.style.transform = "translateY(" + y + "px)";
        if (sky) sky.style.transform = "translate(" + x + "px," + y + "px)";
      });
    };
    window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    window.addEventListener("resize", update);
    update();
  }
}

/* ---------- Aru melompat dari ombak saat discroll ---------- */
{
  const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const jumpers = [...document.querySelectorAll(".aru-jump")];
  if (jumpers.length && !reduce) {
    const busy = new WeakMap();
    const splashAt = (j, dx) => {
      const sp = document.createElement("span");
      sp.className = "splash";
      sp.style.left = "calc(" + j.style.left + " + " + dx + "px)";
      j.parentNode.appendChild(sp);
      requestAnimationFrame(() => sp.classList.add("go"));
      setTimeout(() => sp.remove(), 800);
    };
    const leap = j => {
      if (busy.get(j)) return;
      busy.set(j, true);
      j.classList.remove("leap"); void j.offsetWidth; j.classList.add("leap");
      splashAt(j, 0);
      setTimeout(() => splashAt(j, 150), 1180);
      setTimeout(() => { j.classList.remove("leap"); }, 1400);
      setTimeout(() => busy.set(j, false), 2600);
    };
    let last = 0;
    const onScroll = () => {
      const now = Date.now();
      if (now - last < 350) return;
      last = now;
      const vh = window.innerHeight;
      jumpers.forEach(j => {
        const r = j.parentNode.getBoundingClientRect();
        if (r.top > vh * 0.15 && r.bottom < vh * 0.98) leap(j);
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    setTimeout(() => { const h = document.querySelector(".hero-waves .aru-jump"); if (h) leap(h); }, 900);
  }
}

/* ---------- timeline: garis ombak dengan warna progres ---------- */
{
  const ol = document.querySelector("#timeline ol");
  if (ol && ol.querySelector(".tl-item")) {
    ol.classList.add("has-wave");
    const NS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("class", "tl-wave");
    svg.setAttribute("aria-hidden", "true");
    ol.prepend(svg);
    const draw = () => {
      const H = ol.offsetHeight;
      const items = [...ol.querySelectorAll(".tl-item")];
      const yOf = li => li.offsetTop + 36;
      const lastDone = items.filter(li => li.classList.contains("tl-done")).pop();
      const nows = items.filter(li => li.classList.contains("tl-now"));
      const doneY = lastDone ? yOf(lastDone) : 0;
      const nowY = nows.length ? yOf(nows[nows.length - 1]) : doneY;
      const A = 7, P = 64;
      let d = "M15 0";
      for (let y = 0; y < H; y += P / 2) {
        const k = (y / (P / 2)) % 2 ? -1 : 1;
        d += " Q " + (15 + A * k * 2) + " " + (y + P / 4) + " 15 " + Math.min(H, y + P / 2);
      }
      svg.setAttribute("viewBox", "0 0 30 " + H);
      svg.style.height = H + "px";
      const pct = v => (Math.max(0, Math.min(1, v / H)) * 100).toFixed(2) + "%";
      svg.innerHTML =
        '<defs><linearGradient id="tlg" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0" stop-color="#22C55E"/><stop offset="' + pct(doneY) + '" stop-color="#22C55E"/>' +
        '<stop offset="' + pct(doneY) + '" stop-color="#FFD147"/><stop offset="' + pct(nowY) + '" stop-color="#FFD147"/>' +
        '<stop offset="' + pct(nowY) + '" stop-color="#5E8DB8"/><stop offset="1" stop-color="#5E8DB8"/>' +
        '</linearGradient></defs>' +
        '<path d="' + d + '" fill="none" stroke="url(#tlg)" stroke-width="4" stroke-linecap="round"/>';
    };
    requestAnimationFrame(draw);
    if ("ResizeObserver" in window) new ResizeObserver(draw).observe(ol);
    window.addEventListener("load", draw);
  }
}

/* ---------- logo interaktif ---------- */
{
  const stage = document.querySelector(".logo-stage");
  const items = [...document.querySelectorAll(".philo-list li[data-part]")];
  if (stage && items.length) {
    const hint = document.querySelector(".lp-hint");
    const pick = (part) => {
      const same = stage.dataset.part === part;
      stage.dataset.part = same ? "" : part;
      stage.classList.toggle("focus", !same);
      stage.querySelectorAll(".lp").forEach(l => l.classList.toggle("on", !same && l.dataset.part === part));
      items.forEach(li => li.classList.toggle("active", !same && li.dataset.part === part));
      if (hint) hint.style.opacity = same ? ".85" : ".35";
    };
    items.forEach(li => {
      li.addEventListener("click", () => pick(li.dataset.part));
      li.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(li.dataset.part); } });
    });
    // Deteksi bagian logo yang benar-benar diklik berdasarkan piksel gambar (bukan lapisan teratas).
    const layers = ["pesut", "air", "gerigi"].map(part => {
      const img = stage.querySelector('.lp[data-part="' + part + '"]');
      return { part, img, data: null };
    }).filter(l => l.img);
    const readPixels = l => {
      if (l.data || !l.img.complete || !l.img.naturalWidth) return;
      try {
        const c = document.createElement("canvas");
        c.width = l.img.naturalWidth; c.height = l.img.naturalHeight;
        const ctx = c.getContext("2d");
        ctx.drawImage(l.img, 0, 0);
        l.data = ctx.getImageData(0, 0, c.width, c.height);
      } catch (e) { l.data = null; }
    };
    layers.forEach(l => { if (l.img.complete) readPixels(l); else l.img.addEventListener("load", () => readPixels(l)); });
    const hitPart = (clientX, clientY) => {
      for (const l of layers) {
        readPixels(l);
        if (!l.data) continue;
        const r = l.img.getBoundingClientRect();
        const nw = l.data.width, nh = l.data.height;
        const s = Math.min(r.width / nw, r.height / nh);
        const ox = r.left + (r.width - nw * s) / 2, oy = r.top + (r.height - nh * s) / 2;
        const cx = (clientX - ox) / s, cy = (clientY - oy) / s;
        const rad = Math.round(6 / s);
        for (let dy = -rad; dy <= rad; dy += Math.max(1, rad)) {
          for (let dx = -rad; dx <= rad; dx += Math.max(1, rad)) {
            const x = Math.round(cx + dx), y = Math.round(cy + dy);
            if (x < 0 || y < 0 || x >= nw || y >= nh) continue;
            if (l.data.data[(y * nw + x) * 4 + 3] > 60) return l.part;
          }
        }
      }
      return null;
    };
    stage.addEventListener("click", e => {
      const part = hitPart(e.clientX, e.clientY);
      if (part) pick(part);
    });
    stage.addEventListener("mousemove", e => {
      stage.style.cursor = hitPart(e.clientX, e.clientY) ? "pointer" : "default";
    });
  }
}

/* ---------- foto Visit 2026: parallax pelan ---------- */
{
  const fig = document.querySelector("[data-visit]");
  const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (fig && !reduce) {
    const img = fig.querySelector("img");
    let ticking = false;
    const upd = () => {
      ticking = false;
      const r = fig.getBoundingClientRect(), vh = window.innerHeight;
      if (r.bottom < 0 || r.top > vh) return;
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
      img.style.transform = "translateY(" + ((p - 0.5) * -6) + "%)";
    };
    window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(upd); } }, { passive: true });
    upd();
  }
}

/* ---------- intro sebelum masuk website ---------- */
{
  const intro = document.getElementById("intro");
  if (intro) {
    document.body.classList.add("intro-open");
    let closed = false;
    const close = () => {
      if (closed) return; closed = true;
      intro.classList.add("hide");
      document.body.classList.remove("intro-open");
      setTimeout(() => intro.remove(), 700);
    };
    const btn = document.getElementById("intro-btn");
    if (btn) btn.addEventListener("click", close);
    intro.addEventListener("click", e => { if (e.target === intro) close(); });
    document.addEventListener("keydown", e => { if (e.key === "Escape" || e.key === "Enter") close(); });
    setTimeout(close, 4200);
  }
}

/* ---------- navigasi dropdown ---------- */
{
  const btn = document.getElementById("nav-drop-btn");
  const panel = document.getElementById("nav-drop-panel");
  if (btn && panel) {
    const place = () => {
      const r = btn.getBoundingClientRect();
      panel.style.top = (r.bottom + 12) + "px";
      panel.style.right = Math.max(8, window.innerWidth - r.right) + "px";
    };
    const open = () => { place(); panel.hidden = false; btn.setAttribute("aria-expanded", "true"); };
    const close = () => { panel.hidden = true; btn.setAttribute("aria-expanded", "false"); };
    btn.addEventListener("click", e => { e.stopPropagation(); panel.hidden ? open() : close(); });
    panel.addEventListener("click", e => { if (e.target.closest("a")) close(); });
    document.addEventListener("click", e => { if (!panel.hidden && !panel.contains(e.target)) close(); });
    document.addEventListener("keydown", e => { if (e.key === "Escape" && !panel.hidden) { close(); btn.focus(); } });
    window.addEventListener("resize", () => { if (!panel.hidden) place(); });
    window.addEventListener("scroll", () => { if (!panel.hidden) place(); }, { passive: true });
  }
}
