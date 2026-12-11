# Website ORCAELITS x ILITS 2027

Website statis (HTML + CSS + JavaScript), tanpa proses build.

## Isi folder
- `index.html`: halaman utama
- `aru.html`: halaman profil maskot Aru
- `theme.css`: gaya tambahan (warna, ombak, animasi)
- `theme.js`: animasi (Aru melompat, timeline ombak, logo interaktif, dll.)
- `img/`: logo, maskot, foto, ikon

## Cara menjalankan di VS Code
1. Ekstrak zip, lalu buka foldernya lewat **File → Open Folder**.
2. Pasang ekstensi **Live Server** (dari Ritwick Dey).
3. Klik kanan `index.html`, lalu pilih **Open with Live Server**.

Halaman perlu internet untuk memuat Tailwind CSS dan font dari Google Fonts.

## Hal yang sering diubah
- **Link kuis jurusan**: di `index.html`, cari `id="quiz-btn"`. Ganti elemen `<span ...>Coming soon</span>` itu dengan
  `<a id="quiz-btn" class="quiz-soon" href="LINK_KUIS" target="_blank" rel="noopener">Buka kuis jurusan</a>`.
- **Timeline**: di `index.html`, cari `class="tl-item"`. Status selesai/berlangsung dihitung otomatis dari atribut `data-start` dan `data-end`.
- **Sapaan Aru**: di `index.html`, cari `heroPoses`.
