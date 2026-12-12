/* JS khusus halaman Aru */

(function () {
  var poses = {
    utama: {
      img: '/assets/img/aru-melambai.png',
      badge: 'Pose Utama',
      title: 'Aru Melambai — Mode Sambutan',
      quote: '"Halo! Saya Aru, maskot ILITS x Orcaelits 2027. Mari mengenal kehidupan perkuliahan di ITS bersama kakak-kakak dari Samarinda!"',
      lore: 'Pose utama Aru saat menyambut siswa SMA/SMK di Samarinda. Ramah, ceria, dan selalu siap menjawab pertanyaan seputar jurusan ITS.'
    },
    kupluk: {
      img: '/assets/img/aru-kupluk.png',
      badge: 'Topi Kupluk',
      title: 'Aru Topi Kupluk — Mode Santai',
      quote: '"Jangan ragu untuk bertanya mengenai SNBT, UKT, hingga rekomendasi tempat tinggal di sekitar kampus ITS."',
      lore: 'Aru mengenakan kupluk andalannya pada sesi diskusi bersama mahasiswa aktif ORCAELITS.'
    },
    keren: {
      img: '/assets/img/aru-kacamata.png',
      badge: 'Kacamata & Jaket',
      title: 'Aru Kacamata — Mode Rekrutmen & Kuis',
      quote: '"Sudah siap menemukan program studi ITS yang paling sesuai dengan minat Anda? Ikuti kuis jurusannya sekarang!"',
      lore: 'Dengan kacamata hitam dan jaket almamater gelap, Aru tampil penuh percaya diri di poster Open Recruitment.'
    },
    berbinar: {
      img: '/assets/img/aru-berbinar.png',
      badge: 'Mata Berbinar',
      title: 'Aru Berbinar — Mode Semangat',
      quote: '"Pilihan jurusan yang luar biasa! Sampai jumpa di kampus ITS Surabaya!"',
      lore: 'Ekspresi paling antusias Aru saat mendengar rencana kuliah dan cita-cita siswa Samarinda.'
    },
    tertawa: {
      img: '/assets/img/aru-tertawa.png',
      badge: 'Tertawa Ceria',
      title: 'Aru Tertawa — Mode Tanya Jawab',
      quote: '"Cerita mahasiswa perantauan di Surabaya selalu menarik untuk dibagikan saat Visit sekolah!"',
      lore: 'Pose ceria Aru yang mencairkan suasana di setiap kunjungan kelas 11 dan 12.'
    },
    mengintip: {
      img: '/assets/img/aru-mengintip.png',
      badge: 'Mengintip Ombak',
      title: 'Aru Mengintip — Mode Penjaga Halaman',
      quote: '"Jangan lupa mengikuti @orcael.its agar tidak ketinggalan informasi jadwal Visit ke sekolah Anda!"',
      lore: 'Aru muncul dari balik ombak biru untuk mengingatkan Anda agar terus memantau informasi terbaru ILITS 2027.'
    }
  };

  var stageImg = document.getElementById('stage-mascot-img');
  var stageBadge = document.getElementById('stage-pose-badge');
  var stageTitle = document.getElementById('stage-pose-title');
  var stageQuote = document.getElementById('stage-pose-quote');
  var stageLore = document.getElementById('stage-pose-lore');
  var poseBtns = document.querySelectorAll('.pose-btn');

  function selectPose(key) {
    var data = poses[key];
    if (!data) return;
    stageImg.src = data.img;
    stageImg.alt = data.title;
    if (stageBadge) stageBadge.textContent = data.badge;
    stageTitle.textContent = data.title;
    stageQuote.textContent = data.quote;
    stageLore.textContent = data.lore;

    poseBtns.forEach(function (btn) {
      var active = btn.getAttribute('data-pose') === key;
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      btn.classList.toggle('border-2', active);
      btn.classList.toggle('border-dark-primary', active);
      btn.classList.toggle('bg-dark-surface-container', active);
      btn.classList.toggle('border', !active);
      btn.classList.toggle('border-dark-outline-variant', !active);
      btn.classList.toggle('bg-dark-surface-container-low', !active);
    });
  }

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

  poseBtns.forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      selectPose(btn.getAttribute('data-pose'));
      spawnSparkles(e.clientX, e.clientY);
    });
  });

  var greetBtn = document.getElementById('greet-aru-btn');
  var poseKeys = Object.keys(poses);
  var currentIdx = 0;
  function cyclePose(e) {
    currentIdx = (currentIdx + 1) % poseKeys.length;
    selectPose(poseKeys[currentIdx]);
    if (e && e.clientX) spawnSparkles(e.clientX, e.clientY);
  }
  if (stageImg) { stageImg.style.cursor = 'pointer'; stageImg.title = 'Klik Aru untuk ganti ekspresi!'; stageImg.addEventListener('click', cyclePose); }
  if (greetBtn) {
    greetBtn.addEventListener('click', cyclePose);
  }
  if (stageImg) {
    stageImg.addEventListener('click', cyclePose);
  }

  var scrollBar = document.getElementById('scroll-progress');
  if (scrollBar) {
    window.addEventListener('scroll', function () {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      var pct = h > 0 ? Math.min(100, Math.round((window.scrollY / h) * 100)) : 0;
      scrollBar.style.width = pct + '%';
    }, { passive: true });
  }

  var tabBtns = document.querySelectorAll('.lore-tab');
  var panels = {
    asal: document.getElementById('panel-asal'),
    pose: document.getElementById('panel-pose'),
    fakta: document.getElementById('panel-fakta')
  };

  tabBtns.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var target = tab.getAttribute('data-tab');
      tabBtns.forEach(function (t) {
        var active = t === tab;
        t.setAttribute('aria-selected', active ? 'true' : 'false');
        t.classList.toggle('bg-dark-primary', active);
        t.classList.toggle('text-dark-on-primary', active);
        t.classList.toggle('text-dark-on-surface-variant', !active);
      });
      Object.keys(panels).forEach(function (k) {
        if (panels[k]) {
          panels[k].classList.toggle('hidden', k !== target);
        }
      });
    });
  });

  var menuBtn = document.getElementById('mobile-menu-btn');
  var mobileMenu = document.getElementById('mobile-menu');
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', function () {
      var isHidden = mobileMenu.classList.contains('hidden');
      mobileMenu.classList.toggle('hidden', !isHidden);
      menuBtn.setAttribute('aria-expanded', isHidden ? 'true' : 'false');
    });
  }
})();
