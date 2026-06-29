const statsByRange = {
  day: { total: 8, process: 4, done: 2, label: "Hari ini" },
  week: { total: 41, process: 19, done: 12, label: "Minggu ini" },
  month: { total: 126, process: 48, done: 33, label: "Bulan ini" },
  year: { total: 1240, process: 287, done: 634, label: "Tahun ini" },
  lastYear: { total: 982, process: 0, done: 901, label: "Tahun lalu" }
};

const publicAspirations = [
  {
    title: "Perbaikan AC Ruang Kelas Gedung B Lantai 3",
    code: "SRB-FSL-2026-014",
    category: "Fasilitas",
    categoryClass: "facility",
    status: "Diproses",
    statusClass: "process",
    date: "10 Jun 2026",
    sender: "Mahasiswa FT 2021",
    desc: "AC di ruang B3-201 hingga B3-205 rusak selama 3 minggu dan membuat proses belajar tidak nyaman terutama siang hari.",
    up: 142,
    down: 4
  },
  {
    title: "Penambahan Jadwal Perpustakaan di Akhir Pekan",
    code: "SRB-KRP-2026-009",
    category: "Kurikulum & Pend.",
    categoryClass: "curriculum",
    status: "Diterima",
    statusClass: "accepted",
    date: "8 Jun 2026",
    sender: "Mahasiswa FISIP 2023",
    desc: "Mahasiswa membutuhkan akses perpustakaan pada Sabtu dan Minggu untuk tugas, penelitian, dan persiapan sidang.",
    up: 89,
    down: 12
  },
  {
    title: "Revisi Kurikulum Mata Kuliah Kewirausahaan",
    code: "SRB-KRP-2026-005",
    category: "Kurikulum & Pend.",
    categoryClass: "curriculum",
    status: "Selesai",
    statusClass: "done",
    date: "20 Mei 2026",
    sender: "Mahasiswa FEB 2022",
    desc: "Materi masih terlalu teoritis dan perlu diperkuat praktik lapangan serta kolaborasi dengan UMKM.",
    up: 213,
    down: 7
  },
  {
    title: "Sistem Antrian KRS Online Sering Error",
    code: "SRB-DGT-2026-021",
    category: "Digital & Operasional",
    categoryClass: "digital",
    status: "Diproses",
    statusClass: "process",
    date: "5 Jun 2026",
    sender: "Mahasiswa FIK 2024",
    desc: "Sistem sering crash ketika periode pengisian KRS dan mahasiswa kesulitan mendapatkan slot mata kuliah pilihan.",
    up: 305,
    down: 3
  },
  {
    title: "Kode Privat SRB-ADM-2026-017",
    code: "SRB-ADM-2026-017",
    category: "Pelayanan Administrasi",
    categoryClass: "admin-service",
    status: "Diproses",
    statusClass: "process",
    date: "2 Jun 2026",
    sender: "Identitas disamarkan",
    desc: "Ringkasan sudah disetujui untuk publikasi: kendala layanan administrasi membutuhkan tindak lanjut unit terkait.",
    up: 76,
    down: 5
  }
];

function qs(selector, scope = document) {
  return scope.querySelector(selector);
}

function qsa(selector, scope = document) {
  return Array.from(scope.querySelectorAll(selector));
}

function formatNumber(value) {
  return new Intl.NumberFormat("id-ID").format(value);
}

function showToast(message) {
  let toast = qs(".toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2600);
}

function initMobileNav() {
  const toggle = qs("[data-menu-toggle]");
  const topbar = qs(".topbar");
  if (!toggle || !topbar) return;
  toggle.addEventListener("click", () => topbar.classList.toggle("open"));
}

function initRangeStats() {
  const select = qs("[data-range-select]");
  if (!select) return;
  const total = qs("[data-stat-total]");
  const process = qs("[data-stat-process]");
  const done = qs("[data-stat-done]");
  const caption = qs("[data-range-caption]");

  function render() {
    const data = statsByRange[select.value] || statsByRange.month;
    total.textContent = formatNumber(data.total);
    process.textContent = formatNumber(data.process);
    done.textContent = formatNumber(data.done);
    if (caption) caption.textContent = data.label;
  }

  select.addEventListener("change", render);
  render();
}

function initLoadMore() {
  const button = qs("[data-load-more]");
  if (!button) return;
  button.addEventListener("click", () => {
    const hidden = qsa(".card[data-extra].is-hidden");
    hidden.slice(0, 2).forEach((item) => item.classList.remove("is-hidden"));
    if (qsa(".card[data-extra].is-hidden").length === 0) {
      button.classList.add("is-hidden");
    }
  });
}

function aspirationCard(item) {
  return `
    <article class="card">
      <div class="vote-box" aria-label="Jumlah dukungan">
        <span class="up">^</span>
        <span>${item.up}</span>
        <span class="down">v</span>
        <span>${item.down}</span>
      </div>
      <div>
        <div class="pill-row">
          <span class="pill ${item.categoryClass}">${item.category}</span>
          <span class="pill ${item.statusClass}">${item.status}</span>
        </div>
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
        <div class="meta">
          <span>${item.date}</span>
          <span>${item.sender}</span>
          <span>${item.code}</span>
        </div>
        <a class="btn linky small" href="mahasiswa-aspirasi_tracking.html">Lihat Detail -&gt;</a>
      </div>
    </article>
  `;
}

function initSearchPage() {
  const form = qs("[data-search-form]");
  const results = qs("[data-search-results]");
  const empty = qs("[data-search-empty]");
  if (!form || !results || !empty) return;

  const input = qs("[data-search-input]", form);
  const category = qs("[data-search-category]", form);
  const status = qs("[data-search-status]", form);

  function render() {
    const term = input.value.trim().toLowerCase();
    const cat = category.value;
    const stat = status.value;
    const hasFilter = term || cat !== "all" || stat !== "all";

    if (!hasFilter) {
      results.innerHTML = "";
      empty.innerHTML = "<div><strong>Mulai cari aspirasi</strong><span>Masukkan kata kunci, kategori, atau status. Halaman ini tidak menampilkan seluruh aspirasi sebelum ada pencarian.</span></div>";
      return;
    }

    const filtered = publicAspirations.filter((item) => {
      const haystack = `${item.title} ${item.code} ${item.desc}`.toLowerCase();
      return (!term || haystack.includes(term)) &&
        (cat === "all" || item.categoryClass === cat) &&
        (stat === "all" || item.statusClass === stat);
    });

    if (filtered.length === 0) {
      results.innerHTML = "";
      empty.innerHTML = "<div><strong>Tidak ada hasil</strong><span>Coba kata kunci atau filter lain.</span></div>";
      return;
    }

    empty.innerHTML = "";
    results.innerHTML = filtered.map(aspirationCard).join("");
  }

  form.addEventListener("input", render);
  form.addEventListener("change", render);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    render();
  });
  render();
}

function initProofModal() {
  const modal = qs("[data-proof-modal]");
  if (!modal) return;
  const title = qs("[data-proof-title]", modal);
  const body = qs("[data-proof-body]", modal);
  const closeButtons = qsa("[data-modal-close]", modal);

  qsa("[data-proof-button]").forEach((button) => {
    button.addEventListener("click", () => {
      title.textContent = button.dataset.proofTitle || "Bukti Proses";
      body.textContent = button.dataset.proofBody || "Dokumentasi proses advokasi SRB.";
      modal.classList.add("show");
    });
  });

  closeButtons.forEach((button) => {
    button.addEventListener("click", () => modal.classList.remove("show"));
  });

  modal.addEventListener("click", (event) => {
    if (event.target === modal) modal.classList.remove("show");
  });
}

function initAdminDashboard() {
  const categoryButtons = qsa("[data-admin-filter]");
  const cards = qsa("[data-admin-card]");
  if (categoryButtons.length) {
    categoryButtons.forEach((button) => {
      button.addEventListener("click", () => {
        categoryButtons.forEach((item) => item.classList.remove("active"));
        button.classList.add("active");
        const filter = button.dataset.adminFilter;
        cards.forEach((card) => {
          card.classList.toggle("is-hidden", filter !== "all" && card.dataset.category !== filter);
        });
      });
    });
  }

  qsa("[data-progress-toggle]").forEach((button) => {
    button.addEventListener("click", () => {
      const card = button.closest("[data-admin-card]");
      const form = qs(".progress-form", card);
      form.classList.toggle("is-hidden");
    });
  });

  qsa("[data-cancel-progress]").forEach((button) => {
    button.addEventListener("click", () => {
      button.closest(".progress-form").classList.add("is-hidden");
    });
  });

  qsa("[data-save-progress]").forEach((button) => {
    button.addEventListener("click", () => {
      button.closest(".progress-form").classList.add("is-hidden");
      showToast("Update progress tersimpan di prototype.");
    });
  });

  qsa("[data-publish]").forEach((button) => {
    button.addEventListener("click", () => {
      const card = button.closest("[data-admin-card]");
      const badge = qs("[data-publish-state]", card);
      badge.textContent = "Published";
      badge.className = "pill published";
      button.remove();
      showToast("Aspirasi ditandai published setelah persetujuan pengirim.");
    });
  });
}

function initForms() {
  qsa("[data-demo-submit]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      showToast(form.dataset.demoSubmit || "Data prototype berhasil diproses.");
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  initRangeStats();
  initLoadMore();
  initSearchPage();
  initProofModal();
  initAdminDashboard();
  initForms();
});
