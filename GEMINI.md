---
description: Standar utama proyek untuk desain UI/UX bebas AI slop, arsitektur & kualitas kode bersih, serta debugging sistematis dengan verifikasi penuh.
---

# Project Rules & Engineering Standards (`GEMINI.md`)

Aturan ini berlaku wajib (`always_on`) untuk seluruh pengembangan di dalam proyek ini.

## 1. Standar UI/UX & Web Design (Wajib Skill)

- **Aktivasi Skill Desain:** Setiap kali mengerjakan tugas UI/UX, komponen frontend, landing page, atau web design, **WAJIB** terlebih dahulu membaca dan menerapkan instruksi dari:
  - `.agents/skills/frontend-design/SKILL.md` (`/frontend-design`)
  - `.agents/skills/ui-ux-pro-max/SKILL.md` (`/ui-ux-pro-max`)
  - Gunakan juga `.agents/skills/antigravity-design-expert/SKILL.md` (`/antigravity-design-expert`) saat membangun interaksi mikro, tata letak spasial, atau pengalaman visual modern tingkat lanjut.

## 2. Kebijakan Ketat Anti-"AI Slop"

- **DILARANG KERAS membuat desain "AI slop":**
  - Hindari gradasi ungu-biru/neon generik ala template SaaS AI.
  - Hindari penggunaan `box-shadow` atau efek glow yang berlebihan dan kabur.
  - Dilarang menggunakan teks placeholder **Lorem Ipsum** atau data dummy tidak realistis; gunakan copywriting dan sampel data yang kontekstual serta bermakna.
  - Hindari tata letak kartu seragam yang monoton tanpa arah visual yang jelas.
- **Prinsip Visual Wajib:**
  - Terapkan **hierarki tipografi yang tegas** (skala ukuran kontras, pemilihan pasangan font yang disengaja, line-height & letter-spacing proporsional).
  - Gunakan **whitespace yang lega** dan ritme spacing yang konsisten agar antarmuka terasa bersih dan terstruktur.
  - Gunakan **palet warna modern yang kontras**, terukur, dan memenuhi standar aksesibilitas (WCAG AA).

## 3. Arsitektur & Kualitas Kode

- Saat merancang modul, kontrak API, atau batas antarmuka komponen, ikuti panduan `.agents/skills/api-and-interface-design/SKILL.md` (`/api-and-interface-design`).
- Sebelum menyelesaikan perubahan kode, jaga keterbacaan dan kualitas kode menggunakan prinsip dari `.agents/skills/code-review-and-quality/SKILL.md` (`/code-review-and-quality`) dan `.agents/skills/code-simplification/SKILL.md` (`/code-simplification`).

## 4. Debugging Sistematis & Verifikasi Wajib

- **Pendekatan Anti-Tebak (`systematic-debugging`):** Setiap kali menemukan bug, error runtime, atau kegagalan build/test, **WAJIB** menggunakan metodologi dari `.agents/skills/systematic-debugging/SKILL.md` (`/systematic-debugging`)—identifikasi akar masalah (root cause), rumuskan hipotesis, dan isolasi variabel sebelum menulis patch perbaikan.
- **Verifikasi Akhir Berlapis:** Dilarang menyatakan tugas selesai sebelum memverifikasi setiap fitur secara nyata melalui:
  1. **Terminal** (build sukses, linter/typecheck bersih, dan pengujian berjalan tanpa error).
  2. **Browser bawaan** (inspeksi visual UI secara langsung, responsivitas layout, interaksi pengguna, serta memastikan tidak ada error di console/network).
