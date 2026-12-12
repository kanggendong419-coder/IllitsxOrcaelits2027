# Website ORCAELITS x ILITS 2027

Website statis (HTML + CSS + JavaScript). Di-hosting di Firebase Hosting (`https://orcaelits.web.app`). Setiap push ke `main` **sudah otomatis** di-deploy dan setiap pull request dapat preview URL sendiri.

## Struktur

```text
public/                 ← semua yang di-deploy
├── landingpage/        → https://orcaelits.web.app/
│   ├── index.html
│   ├── style.css       ← gaya khusus halaman ini
│   └── script.js       ← JS khusus halaman ini
├── aru/                → https://orcaelits.web.app/aru (index.html, script.js)
├── kuisjurusan/        → https://orcaelits.web.app/kuisjurusan (pending)
├── assets/             ← hanya yang dipakai ≥ 2 halaman
│   ├── tailwind-config.js  ← token warna, font, spacing
│   ├── base.css        ← navbar, footer, ombak, kartu, stiker Aru
│   ├── nav.js          ← dropdown navbar, Aru melompat, efek muncul saat scroll
│   └── img/
├── robots.txt
└── sitemap.xml
firebase.json           ← routing (root → landingpage, redirect URL lama)
```

Setiap halaman adalah `index.html` di foldernya sendiri. Rujuk aset dengan path absolut (`/assets/base.css`, `/assets/img/logo.png`), jangan relatif.

Urutan tag di setiap halaman: CDN Tailwind → `/assets/tailwind-config.js` → `/assets/base.css` → `style.css` halaman. Di akhir `<body>`: `script.js` halaman → `/assets/nav.js`.

Kode baru masuk folder halamannya sendiri. Kode baru boleh dipindah ke `assets/` hanya kalau sudah dipakai halaman kedua.

## Menjalankan lokal

**Live Server (VS Code):** buka folder repo ini (bukan folder `public/`) lewat **File → Open Folder**, pasang ekstensi **Live Server** (Ritwick Dey), lalu klik **Go Live** di status bar. `.vscode/settings.json` sudah mengatur Live Server supaya routing-nya sama dengan `firebase.json`.

**Emulator Firebase** (paling mirip produksi, termasuk redirect URL lama):

```bash
npx firebase-tools emulators:start --only hosting
```

Buka http://localhost:5000.

Halaman perlu internet untuk memuat Tailwind CSS dan font dari Google Fonts.

## Hal yang sering diubah
- **Link kuis jurusan**: di `public/landingpage/index.html`, cari `id="quiz-btn"`. Ganti elemen `<span ...>Coming soon</span>` itu dengan
  `<a id="quiz-btn" class="quiz-soon" href="/kuisjurusan">Buka kuis jurusan</a>`.
- **Timeline**: di `public/landingpage/index.html`, cari `class="tl-item"`. Status selesai/berlangsung dihitung otomatis dari atribut `data-start` dan `data-end`.
- **Sapaan Aru**: di `public/landingpage/script.js`, cari `heroPoses`.
- **Ubah file CSS/JS**: naikkan versi `?v=...` di tag `<link>`/`<script>` yang memuatnya supaya cache browser ikut terbarui. Kalau filenya di `assets/`, naikkan di semua halaman.
- **Halaman baru**: buat `public/<nama>/index.html`, lalu tambahkan URL-nya ke `public/sitemap.xml`.
