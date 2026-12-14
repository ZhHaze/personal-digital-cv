/* ==========================================================================
   Personal Digital CV — Muhammad Burhanuddin Asyraf
   Interactive Behaviors (ES6+ Vanilla JavaScript, Zero External Dependencies)
   ========================================================================== */

(() => {
  "use strict";

  const CONTACT_EMAIL = "asyrafcomet@gmail.com";
  const THEME_STORAGE_KEY = "asyraf_cv_theme";

  const PROJECT_DETAILS = {
    safelink: {
      category: "Tugas Akhir • AIoT & Edge Computing (On-Going)",
      title: "SafeLink — Smart Helmet Berbasis AIoT",
      summary:
        "Sistem pemantauan keselamatan pekerja konstruksi end-to-end yang menggabungkan komputasi tepi (TinyML) pada ESP32 dengan transmisi radio LoRa 923 MHz untuk area kerja minim sinyal seluler.",
      highlights: [
        "Mengakuisisi data inersia 6-axis dari sensor MPU6050, deteksi pemakaian helm dengan sensor jarak Time-of-Flight VL53L0X, serta titik koordinat luar ruang dari GPS u-blox NEO-6M.",
        "Menjalankan pipeline deteksi dua tahap pada Heltec WiFi LoRa 32 V3: penyaringan ambang batas cepat (rule-based) diikuti klasifikasi aktivitas dan insiden jatuh menggunakan model TinyML Random Forest.",
        "Mengirimkan paket telemetri berdaya rendah melalui frekuensi LoRa 923 MHz menuju gateway sebelum disinkronkan ke Firebase untuk pemantauan waktu nyata.",
        "Merancang papan sirkuit cetak (PCB) khusus di EasyEDA serta dudukan modul mekanik helm menggunakan Autodesk Fusion 360."
      ],
      stack: [
        "ESP32 Heltec V3",
        "LoRa 923 MHz",
        "TinyML Random Forest",
        "MPU6050",
        "VL53L0X",
        "GPS u-blox NEO-6M",
        "Firebase",
        "EasyEDA",
        "Autodesk Fusion 360"
      ]
    },
    "endpoint-monitor": {
      category: "Cybersecurity • System Prototyping",
      title: "Real-Time Endpoint Cybersecurity Monitor",
      summary:
        "Prototipe agen pemantauan keamanan endpoint ringan yang dibangun menggunakan Rust untuk mengamati aktivitas proses dan sistem secara efisien.",
      highlights: [
        "Memanfaatkan keamanan memori (memory safety) dan efisiensi eksekusi Rust agar pemantauan berjalan dengan jejak sumber daya CPU dan RAM minimal.",
        "Mengumpulkan telemetri aktivitas sistem secara real-time guna mendeteksi anomali perilaku pada perangkat endpoint.",
        "Dirancang selaras dengan prinsip visibilitas aset dan pemantauan berkelanjutan pada standar kontrol keamanan modern."
      ],
      stack: ["Rust", "Endpoint Telemetry", "System Security", "Concurrent Processing"]
    },
    lyra: {
      category: "Local AI • Productivity & Automation",
      title: "Lyra — Local Personal AI Assistant",
      summary:
        "Asisten AI personal yang dijalankan secara lokal di perangkat pengguna sehingga seluruh konteks kerja dan otomasi harian tetap privat tanpa ketergantungan penuh pada cloud.",
      highlights: [
        "Menjalankan inferensi model bahasa secara lokal untuk membantu pencarian referensi teknis, perangkuman catatan, dan otomasi skrip harian.",
        "Menjaga kerahasiaan data lokal karena pemrosesan dilakukan langsung di mesin pengguna.",
        "Arsitektur modular yang mudah dihubungkan dengan alur kerja pengembangan perangkat lunak sehari-hari."
      ],
      stack: ["Python", "Local LLM Runtime", "CLI & Task Automation"]
    },
    "energy-iot": {
      category: "IoT Telemetry • Power Monitoring",
      title: "Smart Monitoring Energy IoT",
      summary:
        "Sistem telemetri pemantauan konsumsi daya listrik berbasis perangkat IoT untuk memberikan visibilitas pemakaian energi secara langsung.",
      highlights: [
        "Membaca parameter konsumsi daya listrik secara berkala melalui mikrokontroler dan modul sensor arus/tegangan.",
        "Mengirimkan data pembacaan ke antarmuka pemantauan agar lonjakan beban daya dapat segera dianalisis.",
        "Membantu evaluasi efisiensi pemakaian energi listrik pada perangkat rumah tangga maupun laboratorium."
      ],
      stack: ["ESP32 / C++", "Power & Current Sensor", "Realtime IoT Telemetry"]
    },
    "water-web": {
      category: "Web Engineering • Resource Monitoring",
      title: "Water Management Website",
      summary:
        "Platform berbasis web untuk pencatatan, visualisasi, dan pemantauan data pengelolaan air secara terpusat dan mudah dibaca.",
      highlights: [
        "Menyajikan ringkasan indikator distribusi serta penggunaan air dalam tata letak antarmuka yang bersih dan responsif.",
        "Memudahkan operator atau pengguna dalam meninjau riwayat data pemakaian air secara terstruktur.",
        "Dibangun menggunakan standar web modern agar ringan diakses baik dari komputer meja maupun ponsel."
      ],
      stack: ["HTML5", "CSS3", "JavaScript", "Responsive Dashboard"]
    }
  };

  // --- Toast Notification Helper ---
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.hidden = true;
    }, 2800);
  }

  // --- Clipboard Helper with Fallback ---
  async function copyToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(area);
    return ok;
  }

  // --- 1. Theme Toggle (Light / Dark Console Mode) ---
  const rootEl = document.documentElement;
  const themeToggleBtn = document.getElementById("theme-toggle");
  const metaThemeColor = document.querySelector('meta[name="theme-color"]');

  function applyTheme(theme) {
    rootEl.setAttribute("data-theme", theme);
    if (metaThemeColor) {
      metaThemeColor.setAttribute("content", theme === "dark" ? "#0D1015" : "#F4F5F6");
    }
  }

  const savedTheme = (() => {
    try {
      return window.localStorage.getItem(THEME_STORAGE_KEY);
    } catch {
      return null;
    }
  })();

  if (savedTheme === "dark" || savedTheme === "light") {
    applyTheme(savedTheme);
  } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
    applyTheme("dark");
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      const nextTheme = rootEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(nextTheme);
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
      } catch {
        // Abaikan jika penyimpanan lokal dibatasi browser
      }
      showToast(nextTheme === "dark" ? "Mode gelap diaktifkan" : "Mode terang diaktifkan");
    });
  }

  // --- 2. Mobile Navigation Drawer ---
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const primaryNav = document.getElementById("primary-nav");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));

  function closeMobileMenu() {
    if (!mobileMenuBtn || !primaryNav) return;
    mobileMenuBtn.setAttribute("aria-expanded", "false");
    primaryNav.classList.remove("is-open");
  }

  if (mobileMenuBtn && primaryNav) {
    mobileMenuBtn.addEventListener("click", () => {
      const expanded = mobileMenuBtn.getAttribute("aria-expanded") === "true";
      mobileMenuBtn.setAttribute("aria-expanded", String(!expanded));
      primaryNav.classList.toggle("is-open", !expanded);
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", closeMobileMenu);
    });
  }

  // --- 3. Active Section Scroll-Spy ---
  const profileSection = document.getElementById("profile");
  const observedSections = [
    ...(profileSection ? [profileSection] : []),
    ...navLinks
      .map((link) => {
        const id = link.getAttribute("href");
        return id && id.startsWith("#") ? document.querySelector(id) : null;
      })
      .filter(Boolean)
  ];

  if ("IntersectionObserver" in window && observedSections.length > 0) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const activeHash = entry.target.id === "profile" ? "" : `#${entry.target.id}`;
            navLinks.forEach((link) => {
              link.classList.toggle("is-active", link.getAttribute("href") === activeHash);
            });
          }
        });
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: 0 }
    );

    observedSections.forEach((sec) => sectionObserver.observe(sec));
  }

  // --- 4. Skills Filter ---
  const skillFilterBtns = Array.from(document.querySelectorAll("[data-skill-filter]"));
  const skillPanels = Array.from(document.querySelectorAll("[data-skill-category]"));

  function filterSkills(category) {
    skillFilterBtns.forEach((btn) => {
      const active = btn.dataset.skillFilter === category;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    skillPanels.forEach((panel) => {
      const match = category === "all" || panel.dataset.skillCategory === category;
      panel.hidden = !match;
    });
  }

  skillFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => filterSkills(btn.dataset.skillFilter || "all"));
  });

  // --- 5. Projects Filter ---
  const projectFilterBtns = Array.from(document.querySelectorAll("[data-project-filter]"));
  const projectCards = Array.from(document.querySelectorAll("[data-project-category]"));

  function filterProjects(category) {
    projectFilterBtns.forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.projectFilter === category);
    });

    projectCards.forEach((card) => {
      const match = category === "all" || card.dataset.projectCategory === category;
      card.hidden = !match;
    });
  }

  projectFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => filterProjects(btn.dataset.projectFilter || "all"));
  });

  // --- 6. Print / Save CV as PDF ---
  const printCvBtn = document.getElementById("print-cv-btn");
  if (printCvBtn) {
    printCvBtn.addEventListener("click", () => {
      filterSkills("all");
      filterProjects("all");
      window.print();
    });
  }

  // --- 7. Project Architecture & Technical Detail Modal ---
  const modalEl = document.getElementById("project-modal");
  const modalCloseBtn = document.getElementById("modal-close-btn");
  const modalCategoryEl = document.getElementById("modal-category");
  const modalTitleEl = document.getElementById("modal-title");
  const modalSummaryEl = document.getElementById("modal-summary");
  const modalHighlightsEl = document.getElementById("modal-highlights");
  const modalStackEl = document.getElementById("modal-stack");
  let lastFocusedTrigger = null;

  function openProjectModal(projectId, triggerEl) {
    const data = PROJECT_DETAILS[projectId];
    if (!data || !modalEl) return;

    lastFocusedTrigger = triggerEl || document.activeElement;
    modalCategoryEl.textContent = data.category;
    modalTitleEl.textContent = data.title;
    modalSummaryEl.textContent = data.summary;

    modalHighlightsEl.innerHTML = "";
    data.highlights.forEach((point) => {
      const li = document.createElement("li");
      li.textContent = point;
      modalHighlightsEl.appendChild(li);
    });

    modalStackEl.innerHTML = "";
    data.stack.forEach((tech) => {
      const li = document.createElement("li");
      li.textContent = tech;
      modalStackEl.appendChild(li);
    });

    modalEl.hidden = false;
    document.body.style.overflow = "hidden";
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeProjectModal() {
    if (!modalEl || modalEl.hidden) return;
    modalEl.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === "function") {
      lastFocusedTrigger.focus();
    }
  }

  document.querySelectorAll(".project-detail-trigger").forEach((btn) => {
    btn.addEventListener("click", () => {
      openProjectModal(btn.dataset.projectId, btn);
    });
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", closeProjectModal);
  }

  if (modalEl) {
    modalEl.addEventListener("click", (event) => {
      if (event.target === modalEl) {
        closeProjectModal();
      }
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeProjectModal();
      closeMobileMenu();
    }
  });

  // --- 8. Copy Email & Serverless Contact Form ---
  const copyEmailBtn = document.getElementById("copy-email-btn");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      try {
        await copyToClipboard(CONTACT_EMAIL);
        showToast("Alamat email disalin ke papan klip");
      } catch {
        showToast("Gagal menyalin otomatis, silakan salin manual: " + CONTACT_EMAIL);
      }
    });
  }

  const contactForm = document.getElementById("contact-form");
  const copyMessageBtn = document.getElementById("copy-message-btn");
  const feedbackEl = document.getElementById("form-feedback");

  function validateContactFields() {
    const nameInput = document.getElementById("sender-name");
    const subjectInput = document.getElementById("sender-subject");
    const messageInput = document.getElementById("sender-message");

    const errorName = document.getElementById("error-name");
    const errorSubject = document.getElementById("error-subject");
    const errorMessage = document.getElementById("error-message");

    let valid = true;

    const nameVal = nameInput.value.trim();
    if (!nameVal) {
      errorName.textContent = "Masukkan nama Anda terlebih dahulu.";
      nameInput.setAttribute("aria-invalid", "true");
      valid = false;
    } else {
      errorName.textContent = "";
      nameInput.removeAttribute("aria-invalid");
    }

    const subjectVal = subjectInput.value.trim();
    if (!subjectVal) {
      errorSubject.textContent = "Masukkan subjek keperluan Anda.";
      subjectInput.setAttribute("aria-invalid", "true");
      valid = false;
    } else {
      errorSubject.textContent = "";
      subjectInput.removeAttribute("aria-invalid");
    }

    const messageVal = messageInput.value.trim();
    if (!messageVal) {
      errorMessage.textContent = "Tuliskan isi pesan singkat Anda.";
      messageInput.setAttribute("aria-invalid", "true");
      valid = false;
    } else {
      errorMessage.textContent = "";
      messageInput.removeAttribute("aria-invalid");
    }

    return { valid, nameVal, subjectVal, messageVal };
  }

  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const { valid, nameVal, subjectVal, messageVal } = validateContactFields();
      if (!valid) return;

      const fullSubject = `[Digital CV] ${subjectVal} — dari ${nameVal}`;
      const fullBody = `Halo Asyraf,\n\nPerkenalkan saya ${nameVal}.\n\n${messageVal}\n\nSalam,\n${nameVal}`;
      const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(fullSubject)}&body=${encodeURIComponent(fullBody)}`;

      if (feedbackEl) {
        feedbackEl.textContent = "Membuka aplikasi email dengan draf pesan Anda...";
      }
      window.location.href = mailtoUrl;
    });
  }

  if (copyMessageBtn) {
    copyMessageBtn.addEventListener("click", async () => {
      const { valid, nameVal, subjectVal, messageVal } = validateContactFields();
      if (!valid) return;

      const draft = `Kepada: ${CONTACT_EMAIL}\nSubjek: [Digital CV] ${subjectVal} — dari ${nameVal}\n\nHalo Asyraf,\n\nPerkenalkan saya ${nameVal}.\n\n${messageVal}\n\nSalam,\n${nameVal}`;
      try {
        await copyToClipboard(draft);
        if (feedbackEl) {
          feedbackEl.textContent = `Draf pesan disalin. Anda dapat langsung menempelkannya ke email ${CONTACT_EMAIL}.`;
        }
        showToast("Draf pesan disalin ke papan klip");
      } catch {
        showToast("Tidak dapat menyalin draf secara otomatis");
      }
    });
  }
})();
