const ADMIN_WA = "62895628533344";

const MOTORS = [
  {
    id: "beat-deluxe",
    name: "Honda Beat Deluxe",
    category: ["matic"],
    price: 80000,
    cc: "110cc",
    transmission: "Matic",
    status: "Tersedia",
    image: "assets/foto motor/beatdeluxe.jpeg"
  },
  {
    id: "beat-street",
    name: "Honda Beat Street",
    category: ["matic"],
    price: 80000,
    cc: "110cc",
    transmission: "Matic",
    status: "Tersedia",
    image: "assets/foto motor/beatstreet.jpeg"
  },
  {
    id: "scoopy",
    name: "Honda Scoopy",
    category: ["matic", "terlaris"],
    price: 100000,
    cc: "110cc",
    transmission: "Matic",
    status: "Tersedia",
    image: "assets/foto motor/scoopy.jpeg"
  },
  {
    id: "genio",
    name: "Honda Genio",
    category: ["matic"],
    price: 80000,
    cc: "110cc",
    transmission: "Matic",
    status: "Tersedia",
    image: "assets/foto motor/genio.jpeg"
  },
  {
    id: "vario-125",
    name: "Honda Vario 125",
    category: ["matic", "terlaris"],
    price: 100000,
    cc: "125cc",
    transmission: "Matic",
    status: "Tersedia",
    image: "assets/foto motor/vario125.jpeg"
  },
  {
    id: "vario-160",
    name: "Honda Vario 160",
    category: ["matic", "terlaris"],
    price: 120000,
    cc: "160cc",
    transmission: "Matic",
    status: "Tersedia",
    image: "assets/foto motor/vario160.jpeg"
  },
  {
    id: "nmax-155",
    name: "Yamaha NMAX 155",
    category: ["matic", "terlaris"],
    price: 150000,
    cc: "155cc",
    transmission: "Matic",
    status: "Tersedia",
    image: "assets/foto motor/nmax155.jpeg"
  },
  {
    id: "pcx-160",
    name: "Honda PCX 160",
    category: ["matic", "terlaris"],
    price: 150000,
    cc: "160cc",
    transmission: "Matic",
    status: "Tersedia",
    image: "assets/foto motor/pcx160.jpeg"
  }
];

let activeFilter = "semua";

const motorGrid = document.getElementById("motorGrid");
const filtersEl = document.getElementById("filters");
const searchInput = document.getElementById("searchInput");
const categorySelect = document.getElementById("categorySelect");
const sortSelect = document.getElementById("sortSelect");
const searchBtn = document.getElementById("searchBtn");
const menuBtn = document.getElementById("menuBtn");
const mainNav = document.getElementById("mainNav");

const bookingModal = document.getElementById("bookingModal");
const closeModal = document.getElementById("closeModal");
const bookingForm = document.getElementById("bookingForm");
const customerName = document.getElementById("customerName");
const customerPhone = document.getElementById("customerPhone");
const selectedMotor = document.getElementById("selectedMotor");
const startDate = document.getElementById("startDate");
const durationSelect = document.getElementById("duration");
const totalPriceEl = document.getElementById("totalPrice");

function formatRupiah(num) {
  return "Rp" + Number(num || 0).toLocaleString("id-ID");
}

function hasCategory(motor, cat) {
  if (!cat || cat === "semua") return true;
  if (Array.isArray(motor.category)) return motor.category.includes(cat);
  return motor.category === cat;
}

function calculateRentalCost(dailyPrice, durationVal) {
  const dur = parseFloat(durationVal);
  if (dur === 0.5) {
    return Math.max(0, Number(dailyPrice) - 20000);
  }
  const days = Math.max(1, Math.round(dur || 1));
  return Number(dailyPrice) * days;
}

function getDurationLabel(durationVal) {
  const dur = parseFloat(durationVal);
  if (dur === 0.5) return "12 Jam";
  const days = Math.max(1, Math.round(dur || 1));
  return `${days} Hari`;
}

function updateTotalPrice() {
  if (!selectedMotor || !durationSelect || !totalPriceEl) return;
  const opt = selectedMotor.options[selectedMotor.selectedIndex];
  const dailyPrice = opt ? Number(opt.getAttribute("data-price") || 0) : 0;
  const total = calculateRentalCost(dailyPrice, durationSelect.value);
  totalPriceEl.textContent = formatRupiah(total);
}

function populateMotorOptions(chosenId) {
  if (!selectedMotor) return;
  selectedMotor.innerHTML = MOTORS.map(
    (m) => `<option value="${m.id}" data-price="${m.price}">${m.name} (${formatRupiah(m.price)}/hari)</option>`
  ).join("");
  if (chosenId) {
    selectedMotor.value = chosenId;
  }
  updateTotalPrice();
}

function getFilteredMotors() {
  const keyword = (searchInput ? searchInput.value : "").trim().toLowerCase();
  const catVal = categorySelect ? categorySelect.value : "semua";
  const sortVal = sortSelect ? sortSelect.value : "default";

  let list = MOTORS.filter((m) => {
    const matchTab = hasCategory(m, activeFilter);
    const matchCat = hasCategory(m, catVal);
    const matchSearch =
      !keyword ||
      m.name.toLowerCase().includes(keyword) ||
      (m.cc && m.cc.toLowerCase().includes(keyword));
    return matchTab && matchCat && matchSearch;
  });

  if (sortVal === "low") {
    list = [...list].sort((a, b) => a.price - b.price);
  } else if (sortVal === "high") {
    list = [...list].sort((a, b) => b.price - a.price);
  }
  return list;
}

function renderMotors() {
  if (!motorGrid) return;
  const list = getFilteredMotors();

  if (!list.length) {
    motorGrid.innerHTML = '<div class="empty">Motor tidak ditemukan. Coba kata kunci atau kategori lain.</div>';
    return;
  }

  motorGrid.innerHTML = list
    .map(
      (m) => `
      <article class="motor-card">
        <div class="motor-image">
          <img src="${m.image}" alt="${m.name}" loading="lazy" onerror="this.onerror=null;this.src='assets/logo-garasi-kamu.jpg'">
        </div>
        <div class="motor-body">
          <h3>${m.name}</h3>
          <div class="specs"><span>${m.cc || ""}</span> • <span>${m.transmission || "Matic"}</span> • <span>${m.status || "Tersedia"}</span></div>
          <div class="price-row">
            <div class="price-info">
              <div class="price">${formatRupiah(m.price)} <small>/hari</small></div>
              <div class="price-sub">12 Jam: ${formatRupiah(Math.max(0, m.price - 20000))}</div>
            </div>
            <button type="button" class="book-small" data-motor-id="${m.id}">Sewa</button>
          </div>
        </div>
      </article>
    `
    )
    .join("");

  motorGrid.querySelectorAll(".book-small").forEach((btn) => {
    btn.addEventListener("click", () => {
      openBookingModal(btn.getAttribute("data-motor-id"));
    });
  });
}

function setMinStartDate() {
  if (!startDate) return;
  const today = new Date().toISOString().split("T")[0];
  startDate.min = today;
  if (!startDate.value || startDate.value < today) {
    startDate.value = today;
  }
}

function openBookingModal(motorId) {
  if (!bookingModal) return;
  populateMotorOptions(motorId || MOTORS[0].id);
  setMinStartDate();
  if (durationSelect) {
    durationSelect.value = "1";
  }
  updateTotalPrice();
  bookingModal.classList.add("show");
}

function closeBookingModal() {
  if (bookingModal) bookingModal.classList.remove("show");
}

if (selectedMotor) selectedMotor.addEventListener("change", updateTotalPrice);
if (durationSelect) durationSelect.addEventListener("change", updateTotalPrice);

if (filtersEl) {
  filtersEl.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter");
    if (!btn) return;
    activeFilter = btn.getAttribute("data-filter") || "semua";
    if (categorySelect) categorySelect.value = activeFilter;
    filtersEl.querySelectorAll(".filter").forEach((el) => el.classList.remove("active"));
    btn.classList.add("active");
    renderMotors();
  });
}

if (categorySelect) {
  categorySelect.addEventListener("change", () => {
    activeFilter = categorySelect.value || "semua";
    if (filtersEl) {
      filtersEl.querySelectorAll(".filter").forEach((btn) => {
        btn.classList.toggle("active", btn.getAttribute("data-filter") === activeFilter);
      });
    }
    renderMotors();
  });
}

if (sortSelect) sortSelect.addEventListener("change", renderMotors);
if (searchInput) searchInput.addEventListener("input", renderMotors);

if (searchBtn) {
  searchBtn.addEventListener("click", () => {
    renderMotors();
    const target = document.getElementById("motor");
    if (target) target.scrollIntoView({ behavior: "smooth" });
  });
}

if (menuBtn && mainNav) {
  menuBtn.addEventListener("click", () => mainNav.classList.toggle("open"));
  mainNav.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => mainNav.classList.remove("open"))
  );
}

if (closeModal) closeModal.addEventListener("click", closeBookingModal);
if (bookingModal) {
  bookingModal.addEventListener("click", (e) => {
    if (e.target === bookingModal) closeBookingModal();
  });
}

if (bookingForm) {
  bookingForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const motorObj = MOTORS.find((m) => m.id === selectedMotor.value) || MOTORS[0];
    const motorName = motorObj ? motorObj.name : "-";
    const durVal = durationSelect ? durationSelect.value : "1";
    const durLabel = getDurationLabel(durVal);
    const totalCost = formatRupiah(calculateRentalCost(motorObj.price, durVal));

    let tanggalFormatted = startDate ? startDate.value : "-";
    if (startDate && startDate.value) {
      const dateObj = new Date(startDate.value + "T00:00:00");
      tanggalFormatted = dateObj.toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric"
      });
    }

    const pesan = [
      "Halo GARASI KAMU - Rental Motor Solo, saya ingin booking motor:",
      "",
      `Nama: ${customerName ? customerName.value.trim() : "-"}`,
      `No. WhatsApp: ${customerPhone ? customerPhone.value.trim() : "-"}`,
      `Pilihan Motor: ${motorName}`,
      `Tanggal Mulai Sewa: ${tanggalFormatted}`,
      `Durasi Sewa: ${durLabel}`,
      `Estimasi Biaya: ${totalCost}`,
      "",
      "Mohon info ketersediaan unit dan syarat sewanya ya min. Terima kasih."
    ].join("\n");

    const waUrl = `https://wa.me/${ADMIN_WA}?text=${encodeURIComponent(pesan)}`;
    const popup = window.open(waUrl, "_blank", "noopener,noreferrer");
    if (!popup) {
      window.location.href = waUrl;
    }
  });
}

const igToggleBtn = document.getElementById("igToggleBtn");
const igMenu = document.getElementById("igMenu");
if (igToggleBtn && igMenu) {
  igToggleBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const open = igMenu.classList.toggle("open");
    igToggleBtn.setAttribute("aria-expanded", String(open));
  });
}

const floatIgToggleBtn = document.getElementById("floatIgToggleBtn");
const floatIgMenu = document.getElementById("floatIgMenu");
if (floatIgToggleBtn && floatIgMenu) {
  floatIgToggleBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const open = floatIgMenu.classList.toggle("open");
    floatIgToggleBtn.setAttribute("aria-expanded", String(open));
  });
}

document.addEventListener("click", () => {
  if (igMenu) {
    igMenu.classList.remove("open");
    if (igToggleBtn) igToggleBtn.setAttribute("aria-expanded", "false");
  }
  if (floatIgMenu) {
    floatIgMenu.classList.remove("open");
    if (floatIgToggleBtn) floatIgToggleBtn.setAttribute("aria-expanded", "false");
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeBookingModal();
    if (igMenu) {
      igMenu.classList.remove("open");
      if (igToggleBtn) igToggleBtn.setAttribute("aria-expanded", "false");
    }
    if (floatIgMenu) {
      floatIgMenu.classList.remove("open");
      if (floatIgToggleBtn) floatIgToggleBtn.setAttribute("aria-expanded", "false");
    }
  }
});

const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

const waDisplay = document.getElementById("waDisplay");
if (waDisplay) waDisplay.textContent = "+62 895-6285-33344";

const footerWa = document.getElementById("footerWa");
if (footerWa) {
  footerWa.href = `https://wa.me/${ADMIN_WA}?text=${encodeURIComponent("Halo GARASI KAMU, saya ingin bertanya sewa motor.")}`;
}

setMinStartDate();
renderMotors();
populateMotorOptions(MOTORS[0].id);
