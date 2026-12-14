# Personal Digital CV — Muhammad Burhanuddin Asyraf

Website **Personal Digital CV** resmi milik **Muhammad Burhanuddin Asyraf** (Mahasiswa D4 Teknik Telekomunikasi, Politeknik Negeri Semarang) yang berfokus pada **AIoT & Edge Computing (TinyML)**, **Infrastruktur Jaringan Telekomunikasi (FTTH & Cisco)**, serta **Keamanan Siber**.

Dikembangkan menggunakan pendekatan **Vibe Coding (AI-Assisted Development)** dengan **Google Antigravity** untuk memenuhi tugas mata kuliah **Manajemen Jaringan Telekomunikasi**.

---

## Fitur & Bagian Utama Website

1. **Personal Profile (Hero & Engineer Credential Card)** — Identitas lengkap, foto profil formal, ringkasan fokus teknis (*ESP32/LoRa 923 MHz, FTTH/Cisco, ISO 27001/Rust*), tautan profil profesional, serta tombol **Simpan CV PDF** berbasis *print stylesheet*.
2. **About Me** — Profil akademik Semester 7 D4 Teknik Telekomunikasi Polines, karakter kerja berbasis *hands-on prototyping*, dan orientasi karier (*IoT Engineer, Network Security Engineer, OT Security Specialist*).
3. **Education** — Riwayat studi di Politeknik Negeri Semarang beserta fokus mata kuliah inti dan capaian IPK.
4. **Skills (Filter Interaktif)** — Pengelompokan kompetensi interaktif pada 4 domain: *Networking & Cybersecurity*, *IoT, Embedded & Hardware*, *Programming & Tools*, serta *Soft Skills*.
5. **Experience** — Pengalaman lapangan pemeliharaan jaringan *Fiber To The Home (FTTH)* termasuk penanganan *FO Cut* dan perbaikan kabel distribusi *multicore*.
6. **Projects (Filter Kategori & Modal Arsitektur)** — Portofolio 5 proyek teknis (*SafeLink AIoT Smart Helmet*, *Real-Time Endpoint Cybersecurity Monitor*, *Lyra Local AI Assistant*, *Smart Monitoring Energy IoT*, dan *Water Management Website*) dilengkapi diagram alur telemetri *Edge-to-Cloud* dan jendela dialog ringkasan arsitektur.
7. **Certificates** — Daftar sertifikasi kompetensi resmi (*TOEIC Skor 575*, *Cisco CCNA*, *Cisco DevNet Associate*, *Cisco Linux Unhatched*).
8. **Contact (Aman untuk Publik & Tanpa Backend)** — Informasi lokasi Semarang, tombol salin email satu klik (`asyrafcomet@gmail.com`), tautan GitHub & LinkedIn, serta formulir kontak interaktif dengan validasi sisi klien dan penyusunan draf email otomatis.

---

## Teknologi yang Digunakan

- **Struktur Halaman:** Semantic HTML5 (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<dialog>` ARIA, Open Graph SEO)
- **Tampilan & Desain:** Modern CSS3 Custom Properties, CSS Grid & Flexbox, sistem tema **Light & Dark Mode** berstandar kontras aksesibilitas WCAG AA, dukungan `prefers-reduced-motion`, responsif hingga layar ponsel `375px`, serta `@media print` untuk ekspor CV ke PDF
- **Interaktivitas:** Vanilla JavaScript (ES6+) tanpa ketergantungan pustaka eksternal — *IntersectionObserver* scroll-spy, filter keahlian & proyek, modal detail arsitektur ramah keyboard (`Escape` & pemulihan fokus), *Clipboard API*, dan validasi formulir
- **Tipografi:** `Space Grotesk`, `Plus Jakarta Sans`, dan `JetBrains Mono`
- **AI Coding Agent & Deployment:** Google Antigravity, Git & GitHub, dan Vercel

---

## Struktur Direktori

```text
.
├── index.html          # Halaman utama Personal Digital CV (8 bagian lengkap)
├── css/
│   └── styles.css      # Sistem desain CSS3 responsif, tema terang/gelap, & gaya cetak PDF
├── js/
│   └── main.js         # Logika filter, tema, scroll-spy, modal proyek, & formulir kontak
├── assets/
│   ├── profile.jpg     # Foto profil formal
│   └── favicon.svg     # Ikon identitas tab browser
├── .vercelignore       # Mengecualikan berkas konfigurasi internal agen saat deploy statis
└── README.md           # Dokumentasi proyek
```

---

## Panduan Penyesuaian Cepat

Beberapa bagian opsional telah diberi penanda komentar `<!-- CATATAN EDIT: ... -->` di dalam `index.html` agar mudah diperbarui kapan saja:
- **Foto Profil:** Ganti berkas `assets/profile.jpg` dengan foto baru bila ingin memperbarui tampilan foto.
- **Nama Instansi Magang:** Sesuaikan baris di bawah komentar `CATATAN EDIT` pada bagian `#experience` (`index.html`) dengan nama resmi perusahaan/ISP tempat magang.
- **Detail Stack Proyek:** Sesuaikan tag teknologi pada proyek *Lyra*, *Smart Monitoring Energy IoT*, atau *Water Management Website* di `index.html` dan objek `PROJECT_DETAILS` pada `js/main.js` bila diperlukan.

---

## Menjalankan Secara Lokal

Cukup buka `index.html` langsung di browser, atau jalankan server statis lokal:

```bash
python -m http.server 8000
```

Lalu buka `http://localhost:8000` di browser.
