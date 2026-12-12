/* JS khusus landing page */

(function () {
  function spawnSparkles(x, y) {
    var colors = ['#2CE5FF', '#FFD147', '#E9F29A', '#F0548A'];
    for (var i = 0; i < 10; i++) {
      var p = document.createElement('span');
      p.className = 'sparkle-particle';
      var angle = (Math.PI * 2 * i) / 10 + (Math.random() * 0.4);
      var dist = 36 + Math.random() * 44;
      p.style.left = x + 'px';
      p.style.top = y + 'px';
      p.style.backgroundColor = colors[i % colors.length];
      p.style.setProperty('--tx', Math.cos(angle) * dist + 'px');
      p.style.setProperty('--ty', Math.sin(angle) * dist + 'px');
      document.body.appendChild(p);
      setTimeout((function (el) {
        return function () { if (el.parentNode) el.parentNode.removeChild(el); };
      })(p), 680);
    }
  }

  var scrollBar = document.getElementById('scroll-progress');
  if (scrollBar) {
    window.addEventListener('scroll', function () {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      var pct = h > 0 ? Math.min(100, Math.round((window.scrollY / h) * 100)) : 0;
      scrollBar.style.width = pct + '%';
    }, { passive: true });
  }

  var menuBtn = document.getElementById('mobile-menu-btn');
  var mobileMenu = document.getElementById('mobile-menu');
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', function () {
      var isHidden = mobileMenu.classList.contains('hidden');
      mobileMenu.classList.toggle('hidden', !isHidden);
      menuBtn.setAttribute('aria-expanded', isHidden ? 'true' : 'false');
    });
  }

  // Hero Aru interactive cycler
  var heroPoses = [
    { img: '/assets/img/aru-melambai.png', face: '/assets/img/aru-wajah-melambai.png', text: 'Halo! Klik Aru untuk menyapa' },
    { img: '/assets/img/aru-kupluk.png', face: '/assets/img/aru-wajah-kupluk.png', text: 'Salam dari mahasiswa Samarinda di ITS!' },
    { img: '/assets/img/aru-kacamata.png', face: '/assets/img/aru-wajah-kacamata.png', text: 'Siap menjadi mahasiswa ITS?' },
    { img: '/assets/img/aru-berbinar.png', face: '/assets/img/aru-wajah-berbinar.png', text: 'Sampai jumpa di Visit Januari 2027!' },
    { img: '/assets/img/aru-tertawa.png', face: '/assets/img/aru-wajah-tertawa.png', text: 'Silakan bertanya saat sesi diskusi!' }
  ];
  var heroStage = document.getElementById('hero-aru-stage');
  var heroImg = document.getElementById('hero-aru-img');
  var heroText = document.getElementById('hero-aru-text');
  var heroFace = document.getElementById('hero-aru-face');
  var heroIdx = 0;
  if (heroStage && heroImg && heroText) {
    var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var typeTimer = null, autoTimer = null;
    var typeText = function (str) {
      clearInterval(typeTimer);
      if (reduceMotion) { heroText.textContent = str; return; }
      var i = 0; heroText.textContent = '';
      typeTimer = setInterval(function () {
        i++; heroText.textContent = str.slice(0, i);
        if (i >= str.length) clearInterval(typeTimer);
      }, 38);
    };
    var showPose = function (idx) {
      heroIdx = idx;
      heroImg.src = heroPoses[heroIdx].img;
                heroImg.classList.remove('aru-pop'); void heroImg.offsetWidth; heroImg.classList.add('aru-pop');
      typeText(heroPoses[heroIdx].text);
    };
    var scheduleAuto = function () {
      clearInterval(autoTimer);
      if (reduceMotion) return;
      autoTimer = setInterval(function () { showPose((heroIdx + 1) % heroPoses.length); }, 5200);
    };
    heroStage.addEventListener('click', function (e) {
      showPose((heroIdx + 1) % heroPoses.length);
      scheduleAuto();
      if (e && e.clientX) spawnSparkles(e.clientX, e.clientY);
    });
    typeText(heroPoses[0].text);
    scheduleAuto();
  }

  // Division Filter
  var filterBtns = document.querySelectorAll('.div-filter-btn');
  var divCards = document.querySelectorAll('.div-card');
  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      var filter = btn.getAttribute('data-div-filter');
      filterBtns.forEach(function (b) {
        var active = b === btn;
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
        b.classList.toggle('bg-dark-primary', active);
        b.classList.toggle('text-dark-on-primary', active);
        b.classList.toggle('text-dark-on-surface-variant', !active);
      });
      divCards.forEach(function (card) {
        var match = filter === 'all' || card.getAttribute('data-div-group') === filter;
        card.classList.toggle('hidden', !match);
      });
      if (e && e.clientX) spawnSparkles(e.clientX, e.clientY);
    });
  });

  // Kuis jurusan ada di website terpisah: isi tautannya di sini setelah rilis.
  // Kuis jurusan: saat ini "Coming soon". Ganti elemen #quiz-btn menjadi tautan setelah website kuis rilis.
})();

{
const ICON = n => '<span class="material-symbols-outlined" aria-hidden="true">' + n + '</span>';
const TAG = {
  done: ICON("check_circle") + "Selesai",
  now: ICON("radio_button_checked") + "Berlangsung",
  next: "Akan datang",
  peak: ICON("star") + "Puncak acara"
};
const d = new Date();
const today = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
const items = [...document.querySelectorAll(".tl-item")];
let done = 0;
const nowNames = [];
items.forEach(li => {
  let k = li.dataset.end < today ? "done" : (li.dataset.start <= today ? "now" : "next");
  if (k === "done") done++;
  if (k === "now") nowNames.push(li.querySelector("h3").textContent.trim());
  if (k === "next" && li.dataset.peak) k = "peak";
  li.className = "tl-item tl-" + k + " relative p-gutter-lg rounded-lg";
  const dot = li.querySelector(".tl-dot");
  dot.className = "tl-dot";
  dot.innerHTML = k === "done" ? ICON("check") : "";
  li.querySelector(".tl-date").className = "tl-date";
  const t = li.querySelector(".tl-tag");
  t.className = "tl-tag";
  t.innerHTML = TAG[k];
});
const total = items.length;
document.getElementById("tlCount").textContent = done + "/" + total;
document.getElementById("tlBar").style.width = Math.round((done + nowNames.length * 0.5) / total * 100) + "%";
const next = items.find(li => li.dataset.start > today);
document.getElementById("tlNow").textContent = nowNames.length
  ? "Sekarang: " + nowNames.join(", ")
  : (next ? "Berikutnya: " + next.querySelector("h3").textContent.trim() : "Semua tahap sudah selesai. Terima kasih!");
  }

(function(){
  var dlg=document.getElementById('prodi-modal'), raw=document.getElementById('prodi-data');
  if(!dlg||!raw) return;
  var DATA=JSON.parse(raw.textContent);
  function $(id){return document.getElementById(id)}
  function fill(ul,arr){ul.innerHTML='';arr.forEach(function(t){var li=document.createElement('li');li.textContent=t;ul.appendChild(li);});}
  function open(fi,pi){
var f=DATA[fi],p=f.prodi[pi];
$('pm-fac').textContent=f.nick+' \u00b7 '+f.abbr;
$('pm-title').textContent=p.n;
var dp=$('pm-dept'); if(p.dept){dp.hidden=false;dp.textContent='Di bawah Departemen '+p.dept;} else dp.hidden=true;
$('pm-desc').textContent=p.d;
fill($('pm-mapel'),p.m); fill($('pm-prospek'),p.p);
$('pm-akr').textContent='Akreditasi: '+p.a;
var ig=$('pm-ig'); ig.href='https://www.instagram.com/'+p.ig+'/'; ig.textContent='@'+p.ig;
if(dlg.showModal) dlg.showModal(); else dlg.setAttribute('open','');
document.documentElement.classList.add('pm-lock');
  }
  function close(){ if(dlg.close) dlg.close(); else dlg.removeAttribute('open'); }
  dlg.addEventListener('close',function(){document.documentElement.classList.remove('pm-lock');});
  document.querySelectorAll('.prodi-btn').forEach(function(b){
b.addEventListener('click',function(){open(+b.dataset.f,+b.dataset.p);});
  });
  $('pm-close').addEventListener('click',close);
  var cards=document.querySelectorAll('#fakultas .fac-card');
  cards.forEach(function(c){c.addEventListener('toggle',function(){ if(c.open) cards.forEach(function(o){ if(o!==c) o.open=false; }); });});
  document.addEventListener('click',function(ev){ if(dlg.open) return; if(!ev.target.closest('#fakultas .fac-card')) cards.forEach(function(o){o.open=false;}); });
  dlg.addEventListener('click',function(ev){ if(ev.target===dlg) close(); });
})();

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
