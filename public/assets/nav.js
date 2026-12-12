/* JS bersama semua halaman. Ubah hanya dengan persetujuan staff ahli. */

/* ---------- muncul saat discroll ---------- */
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
