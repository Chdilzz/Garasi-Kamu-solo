const WA_NUMBER = "62895628533344";

const MOTORS = [
  {
    id: "beat-deluxe",
    name: "Honda Beat Deluxe",
    category: ["matic"],
    price: 65000,
    cc: "110cc",
    transmission: "Matic",
    status: "Tersedia",
    image: "assets/foto motor/beatdeluxe.jpeg"
  },
  {
    id: "beat-street",
    name: "Honda Beat Street",
    category: ["matic"],
    price: 65000,
    cc: "110cc",
    transmission: "Matic",
    status: "Tersedia",
    image: "assets/foto motor/beatstreet.jpeg"
  },
  {
    id: "scoopy",
    name: "Honda Scoopy ",
    category: ["matic", "terlaris"],
    price: 75000,
    cc: "110cc",
    transmission: "Matic",
    status: "Tersedia",
    image: "assets/foto motor/scoopy.jpeg"
  },
  {
    id: "genio",
    name: "Honda Genio",
    category: ["matic"],
    price: 65000,
    cc: "110cc",
    transmission: "Matic",
    status: "Tersedia",
    image: "assets/foto motor/genio.jpeg"
  },
  {
    id: "vario-125",
    name: "Honda Vario 125",
    category: ["matic", "terlaris"],
    price: 80000,
    cc: "125cc",
    transmission: "Matic",
    status: "Tersedia",
    image: "assets/vario-125.jpeg"
  },
  {
    id: "vario-150",
    name: "Honda Vario 150",
    category: ["matic", "terlaris"],
    price: 90000,
    cc: "150cc",
    transmission: "Matic",
    status: "Tersedia",
    image: "assets/vario-150.jpeg"
  },
  {
    id: "vario-160",
    name: "Honda Vario 160",
    category: ["matic", "terlaris"],
    price: 100000,
    cc: "160cc",
    transmission: "Matic",
    status: "Tersedia",
    image: "assets/foto motor/vario160.jpeg"
  },
  {
    id: "pcx-160",
    name: "Honda PCX 160",
    category: ["matic", "terlaris"],
    price: 120000,
    cc: "160cc",
    transmission: "Matic",
    status: "Tersedia",
    image: "assets/pcx.jpeg"
  },
  {
    id: "nmax",
    name: "Yamaha NMAX",
    category: ["matic", "terlaris"],
    price: 115000,
    cc: "155cc",
    transmission: "Matic",
    status: "Tersedia",
    image: "assets/foto motor/nmax.jpeg"
  },
  {
    id: "nmax-155",
    name: "NMAX 155",
    category: ["matic", "terlaris"],
    price: 110000,
    cc: "155cc",
    transmission: "Matic",
    status: "Tersedia",
    image: "assets/nmax155.jpeg"
  },
  {
    id: "fazzio",
    name: "Yamaha Fazzio",
    category: ["matic"],
    price: 75000,
    cc: "125cc",
    transmission: "Matic",
    status: "Tersedia",
    image: "assets/fazzio.jpg"
  },
  {
    id: "lexi",
    name: "Yamaha Lexi",
    category: ["matic"],
    price: 85000,
    cc: "125cc",
    transmission: "Matic",
    status: "Tersedia",
    image: "assets/lexi.jpg"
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
const selectedMotor = document.getElementById("selectedMotor");
const customerName = document.getElementById("customerName");
const customerPhone = document.getElementById("customerPhone");
const startDate = document.getElementById("startDate");
const duration = document.getElementById("duration");
const totalPrice = document.getElementById("totalPrice");

const waDisplay = document.getElementById("waDisplay");
const footerWa = document.getElementById("footerWa");
const yearEl = document.getElementById("year");

const igToggleBtn = document.getElementById("igToggleBtn");
const igMenu = document.getElementById("igMenu");
const floatIgToggleBtn = document.getElementById("floatIgToggleBtn");
const floatIgMenu = document.getElementById("floatIgMenu");

function formatRupiah(num) {
  return "Rp" + Number(num || 0).toLocaleString("id-ID");
}

function getFilteredMotors() {
  const keyword = (searchInput ? searchInput.value : "").trim().toLowerCase();
  const catDropdown = categorySelect ? categorySelect.value : "semua";
  const sortVal = sortSelect ? sortSelect.value : "default";

  let list = MOTORS.filter((item) => {
    const matchFilter = activeFilter === "semua" || item.category.includes(activeFilter);
    const matchCat = catDropdown === "semua" || item.category.includes(catDropdown);
    const matchSearch =
      !keyword ||
      item.name.toLowerCase().includes(keyword) ||
      item.cc.toLowerCase().includes(keyword) ||
      item.transmission.toLowerCase().includes(keyword);
    return matchFilter && matchCat && matchSearch;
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
    motorGrid.innerHTML = '<div class="empty">Motor tidak ditemukan. Coba kata kunci atau filter lain.</div>';
    return;
  }

  motorGrid.innerHTML = list
    .map(
      (motor) => `
      <article class="motor-card">
        <div class="motor-image">
          <span class="availability">${motor.status}</span>
          <img src="${motor.image}" alt="${motor.name}" onerror="this.style.display='none'">
        </div>
        <div class="motor-info">
          <div class="motor-type">${motor.category.join(" • ")}</div>
          <h3>${motor.name}</h3>
          <div class="specs">
            <span>${motor.cc}</span>
            <span>•</span>
            <span>${motor.transmission}</span>
          </div>
          <div class="price-row">
            <div class="price">${formatRupiah(motor.price)}<small>/hari</small></div>
            <button type="button" class="book-small" data-motor-id="${motor.id}">Booking</button>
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

function populateMotorSelect() {
  if (!selectedMotor) return;
  selectedMotor.innerHTML = MOTORS.map(
    (m) => `<option value="${m.id}" data-price="${m.price}">${m.name} (${formatRupiah(m.price)}/hari)</option>`
  ).join("");
}

function updateTotalPrice() {
  if (!selectedMotor || !duration || !totalPrice) return;
  const opt = selectedMotor.options[selectedMotor.selectedIndex];
  const unitPrice = opt ? Number(opt.getAttribute("data-price") || 0) : 0;
  const days = Math.max(1, Number(duration.value || 1));
  totalPrice.textContent = formatRupiah(unitPrice * days);
}

function openBookingModal(motorId) {
  if (!bookingModal) return;
  populateMotorSelect();
  if (motorId && selectedMotor) {
    selectedMotor.value = motorId;
  }
  if (startDate && !startDate.value) {
    const today = new Date().toISOString().split("T")[0];
    startDate.value = today;
  }
  if (duration && (!duration.value || Number(duration.value) < 1)) {
    duration.value = 1;
  }
  updateTotalPrice();
  bookingModal.classList.add("show");
}

function closeBookingModal() {
  if (!bookingModal) return;
  bookingModal.classList.remove("show");
}

if (filtersEl) {
  filtersEl.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter");
    if (!btn) return;
    activeFilter = btn.getAttribute("data-filter") || "semua";
    if (categorySelect) {
      categorySelect.value = activeFilter;
    }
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

if (sortSelect) {
  sortSelect.addEventListener("change", renderMotors);
}

if (searchInput) {
  searchInput.addEventListener("input", renderMotors);
  searchInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      renderMotors();
      const target = document.getElementById("motor");
      if (target) target.scrollIntoView({ behavior: "smooth" });
    }
  });
}

if (searchBtn) {
  searchBtn.addEventListener("click", () => {
    renderMotors();
    const target = document.getElementById("motor");
    if (target) target.scrollIntoView({ behavior: "smooth" });
  });
}

if (menuBtn && mainNav) {
  menuBtn.addEventListener("click", () => {
    mainNav.classList.toggle("open");
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
    });
  });
}

if (closeModal) {
  closeModal.addEventListener("click", closeBookingModal);
}

if (bookingModal) {
  bookingModal.addEventListener("click", (e) => {
    if (e.target === bookingModal) {
      closeBookingModal();
    }
  });
}

if (selectedMotor) {
  selectedMotor.addEventListener("change", updateTotalPrice);
}

if (duration) {
  duration.addEventListener("input", updateTotalPrice);
}

if (bookingForm) {
  bookingForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const opt = selectedMotor ? selectedMotor.options[selectedMotor.selectedIndex] : null;
    const motorLabel = opt ? opt.textContent : "-";
    const days = Math.max(1, Number(duration ? duration.value : 1));
    const pesan = [
      "Halo GARASI KAMU, saya ingin booking motor:",
      `• Nama: ${customerName ? customerName.value.trim() : "-"}`,
      `• No. WA: ${customerPhone ? customerPhone.value.trim() : "-"}`,
      `• Motor: ${motorLabel}`,
      `• Tanggal Mulai: ${startDate ? startDate.value : "-"}`,
      `• Durasi: ${days} hari`,
      `• Estimasi Biaya: ${totalPrice ? totalPrice.textContent : "Rp0"}`
    ].join("\n");

    const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(pesan)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  });
}

if (igToggleBtn && igMenu) {
  igToggleBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (floatIgMenu && floatIgToggleBtn) {
      floatIgMenu.classList.remove("open");
      floatIgToggleBtn.setAttribute("aria-expanded", "false");
    }
    const isOpen = igMenu.classList.toggle("open");
    igToggleBtn.setAttribute("aria-expanded", String(isOpen));
  });
}

if (floatIgToggleBtn && floatIgMenu) {
  floatIgToggleBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (igMenu && igToggleBtn) {
      igMenu.classList.remove("open");
      igToggleBtn.setAttribute("aria-expanded", "false");
    }
    const isOpen = floatIgMenu.classList.toggle("open");
    floatIgToggleBtn.setAttribute("aria-expanded", String(isOpen));
  });
}

document.addEventListener("click", (e) => {
  if (igMenu && igToggleBtn && !igMenu.contains(e.target) && !igToggleBtn.contains(e.target)) {
    igMenu.classList.remove("open");
    igToggleBtn.setAttribute("aria-expanded", "false");
  }
  if (floatIgMenu && floatIgToggleBtn && !floatIgMenu.contains(e.target) && !floatIgToggleBtn.contains(e.target)) {
    floatIgMenu.classList.remove("open");
    floatIgToggleBtn.setAttribute("aria-expanded", "false");
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeBookingModal();
    if (igMenu && igToggleBtn) {
      igMenu.classList.remove("open");
      igToggleBtn.setAttribute("aria-expanded", "false");
    }
    if (floatIgMenu && floatIgToggleBtn) {
      floatIgMenu.classList.remove("open");
      floatIgToggleBtn.setAttribute("aria-expanded", "false");
    }
  }
});

if (waDisplay) {
  waDisplay.textContent = "+62 895-6285-33344";
}

if (footerWa) {
  footerWa.href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent("Halo GARASI KAMU, saya ingin bertanya sewa motor.")}`;
}

if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

populateMotorSelect();
renderMotors();
updateTotalPrice();
