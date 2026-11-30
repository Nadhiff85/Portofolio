# Portofolio Nadhif Azhar

Website portofolio pribadi **Nadhif Azhar**, mahasiswa semester 5 Program Studi Sistem Informasi di Universitas Islam Negeri Datokarama Palu.

## Fitur Utama
- **Desain Neo-Brutalism Responsif**: optimal untuk layar desktop, tablet, maupun mobile.
- **Karya Pilihan & Filter Kategori**: menampilkan proyek UI/UX, Web Application, dan Sistem Informasi (dengan *Retro OS Lightbox* untuk memperbesar gambar).
- **Retro Audio Player**: dilengkapi kontrol putar/jeda, durasi waktu nyata, dan *progress bar* interaktif.
- **Riwayat Kompetisi Futsal**: tersusun kronologis dari tahun 2021 sampai 2026 dengan filter berdasarkan tahun.
- **Formulir Pesan Anonim**: terhubung dengan Web3Forms serta opsi balasan email secara sukarela.
- **Halaman Sosial Media**: tautan terpusat (`sosial-media.html`) dengan tampilan yang seragam.

## Teknologi yang Digunakan
- HTML5 Semantik
- CSS3 (Custom Properties, Grid, Flexbox, Responsive Media Queries)
- Vanilla JavaScript (IntersectionObserver, Filter Interaktif, Audio API, Fetch API)
- Font Awesome & Google Fonts (`Space Grotesk`, `Plus Jakarta Sans`, `JetBrains Mono`)

## Struktur Proyek
```text
├── index.html            # Halaman utama portofolio
├── style.css             # Stylesheet utama (desktop & mobile)
├── script.js             # Interaktivitas (filter, audio player, lightbox, form)
├── sosial-media.html     # Halaman tautan media sosial
├── sosial-media.css      # Stylesheet halaman sosial media
├── logo.png              # Logo & ikon tab browser
└── *.jpg / *.jpeg / *.png / *.mp4  # Aset gambar & audio
```

## Menjalankan Secara Lokal
```bash
python -m http.server 8000
```
Lalu buka `http://localhost:8000` di browser.

---
&copy; 2026 Nadhif Azhar
