// GARASI KAMU - script.js
const ADMIN_WA = "62895628533344";

const motors = [
  {id:"scoopy",name:"Honda Scoopy",type:"matic",category:["matic","terlaris"],label:"Matic",price:100000,cc:"110 cc",trans:"Automatic",seat:"2 orang",image:"assets/foto motor/scoopy.jpeg"},
  {id:"beat",name:"Honda Beat Street",type:"matic",category:["matic"],label:"Matic",price:80000,cc:"110 cc",trans:"Automatic",seat:"2 orang",image:"assets/foto motor/beatstreet.jpeg"},
  {id:"vario",name:"Honda Vario 160",type:"matic",category:["matic","terlaris"],label:"Matic",price:120000,cc:"160 cc",trans:"Automatic",seat:"2 orang",image:"assets/foto motor/vario160.jpeg"},
  {id:"nmax",name:"Yamaha NMAX",type:"matic",category:["matic","terlaris"],label:"Matic",price:150000,cc:"155 cc",trans:"Automatic",seat:"2 orang",image:"assets/foto motor/nmax155.jpeg"},
  {id:"pcx",name:"Honda PCX 160",type:"matic",category:["matic","terlaris"],label:"Matic",price:130000,cc:"160 cc",trans:"Automatic",seat:"2 orang",image:"assets/foto motor/pcx160.jpeg"},
  {id:"genio",name:"Honda Genio",type:"matic",category:["matic"],label:"Matic",price:80000,cc:"110 cc",trans:"Automatic",seat:"2 orang",image:"assets/foto motor/genio.jpeg"},
  {id:"vario125",name:"Honda Vario 125",type:"matic",category:["matic","terlaris"],label:"Matic",price:100000,cc:"125 cc",trans:"Automatic",seat:"2 orang",image:"assets/foto motor/vario125.jpeg"},
  {id:"beatdeluxe",name:"Honda Beat Deluxe",type:"matic",category:["matic"],label:"Matic",price:80000,cc:"110 cc",trans:"Automatic",seat:"2 orang",image:"assets/foto motor/beatdeluxe.jpeg"}
];

const rupiah = n => new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(n);
const grid = document.getElementById("motorGrid");
const category = document.getElementById("categorySelect");
const search = document.getElementById("searchInput");
const sort = document.getElementById("sortSelect");
let activeFilter = "semua";

function renderMotors(){
  if (!grid || !category || !search || !sort) {
    console.error("Periksa ID motorGrid, categorySelect, searchInput, dan sortSelect di index.html.");
    return;
  }

  let list = motors.filter(m => {
    const kategoriMotor = m.category || [m.type];
    const cocokFilter = activeFilter === "semua" || kategoriMotor.includes(activeFilter);
    const cocokKategori = category.value === "semua" || kategoriMotor.includes(category.value);
    const cocokCari = m.name.toLowerCase().includes(search.value.toLowerCase().trim());
    return cocokFilter && cocokKategori && cocokCari;
  });

  if(sort.value==="low") list.sort((a,b)=>a.price-b.price);
  if(sort.value==="high") list.sort((a,b)=>b.price-a.price);

  grid.innerHTML = list.length ? list.map(m=>`
    <article class="motor-card">
      <div class="motor-image">
        <img src="${m.image}" alt="${m.name}" loading="lazy" onerror="this.style.display='none'">
      </div>
      <div class="motor-info">
        <div class="motor-type">${m.label || "Matic"}</div>
        <h3>${m.name}</h3>
        <div class="specs"><span>⚙ ${m.cc}</span><span>◉ ${m.trans}</span></div>
        <div class="price-row">
          <div class="price">${rupiah(m.price)}<small> / hari</small></div>
          <button class="book-small" data-book="${m.id}">Booking</button>
        </div>
      </div>
    </article>`).join("") : `<div class="empty">Motor tidak ditemukan. Coba kata kunci atau filter lainnya.</div>`;

  grid.querySelectorAll("[data-book]").forEach(b=>b.addEventListener("click",()=>openBooking(b.dataset.book)));
}

function openBooking(id){
  const select = document.getElementById("selectedMotor");
  const modal = document.getElementById("bookingModal");
  if (!select || !modal) return;
  select.innerHTML = motors.map(m=>`<option value="${m.id}">${m.name} — ${rupiah(m.price)}/hari</option>`).join("");
  if(id) select.value=id;
  addRentalTypeControl();
  modal.classList.add("show");
  updateTotal();
}

function closeBooking(){
  document.getElementById("bookingModal")?.classList.remove("show");
}

function getRentalType(){
  return document.getElementById("rentalType")?.value || "hari";
}

function getRentalCount(){
  return Math.max(1, Number(document.getElementById("duration")?.value) || 1);
}

function getUnitPrice(motor, rentalType = getRentalType()){
  if (!motor) return 0;
  return rentalType === "12jam" ? Math.max(0, motor.price - 20000) : motor.price;
}

function addRentalTypeControl(){
  const duration = document.getElementById("duration");
  if (!duration || document.getElementById("rentalType")) return;

  const wrapper = document.createElement("div");
  wrapper.className = "rental-type-field";
  wrapper.style.marginBottom = "12px";
  wrapper.innerHTML = `
    <label for="rentalType" style="display:block;margin-bottom:6px;">Pilihan Durasi Sewa</label>
    <select id="rentalType" name="rentalType" style="width:100%;padding:10px;border:1px solid #ccc;border-radius:8px;">
      <option value="hari">1 Hari</option>
      <option value="12jam">12 Jam</option>
    </select>
    <small style="display:block;margin-top:5px;">Harga 12 jam = harga 1 hari di kuranngi Rp20.000.</small>
    <small id="durationHelp" style="display:block;margin-top:3px;">Jumlah hari sewa</small>
  `;
  duration.insertAdjacentElement("beforebegin", wrapper);

  document.getElementById("rentalType").addEventListener("change", () => {
    const help = document.getElementById("durationHelp");
    if (help) help.textContent = getRentalType() === "12jam" ? "Jumlah paket 12 jam" : "Jumlah hari sewa";
    updateTotal();
  });
}

function updateTotal(){
  const select = document.getElementById("selectedMotor");
  const totalPrice = document.getElementById("totalPrice");
  if (!select || !totalPrice) return;

  const motor = motors.find(m => m.id === select.value);
  const count = getRentalCount();
  totalPrice.textContent = rupiah(getUnitPrice(motor) * count);
}

document.getElementById("filters")?.addEventListener("click",e=>{
  const b=e.target.closest("[data-filter]");
  if(!b) return;
  activeFilter=b.dataset.filter;
  document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));
  if(category) category.value="semua";
  renderMotors();
});

document.getElementById("searchBtn")?.addEventListener("click",renderMotors);
search?.addEventListener("input",renderMotors);
category?.addEventListener("change",renderMotors);
sort?.addEventListener("change",renderMotors);

document.getElementById("closeModal")?.addEventListener("click",closeBooking);
document.getElementById("bookingModal")?.addEventListener("click",e=>{
  if(e.target.id==="bookingModal") closeBooking();
});
document.getElementById("selectedMotor")?.addEventListener("change",updateTotal);
document.getElementById("duration")?.addEventListener("input",updateTotal);

document.getElementById("bookingForm")?.addEventListener("submit",e=>{
  e.preventDefault();
  const name=document.getElementById("customerName")?.value.trim()||"";
  const phone=document.getElementById("customerPhone")?.value.trim()||"";
  const id=document.getElementById("selectedMotor")?.value;
  const motor=motors.find(m=>m.id===id);
  const date=document.getElementById("startDate")?.value||"";
  const rentalType=getRentalType();
  const count=getRentalCount();
  if(!motor) return;

  const unitPrice=getUnitPrice(motor,rentalType);
  const total=unitPrice*count;
  const rentalLabel=rentalType==="12jam" ? "12 Jam" : "1 Hari";
  const countLabel=rentalType==="12jam" ? "Jumlah paket 12 jam" : "Jumlah hari";

  // Bagian ini yang diperbaiki agar tidak muncul \n dan tersusun rapi per baris
  const message = [
    "Halo GARASI KAMU, saya ingin bertanya/memesan rental motor.",
    "",
    `Nama: ${name}`,
    `Nomor WhatsApp: ${phone}`,
    `Motor: ${motor.name}`,
    `Tanggal mulai: ${date}`,
    `Pilihan durasi: ${rentalLabel}`,
    `${countLabel}: ${count}`,
    `Harga per paket: ${rupiah(unitPrice)}`,
    `Estimasi biaya: ${rupiah(total)}`,
    "",
    "Mohon info ketersediaan dan persyaratan sewanya. Terima kasih."
  ].join("\n");

  window.open(`https://wa.me/${ADMIN_WA}?text=${encodeURIComponent(message)}`,"_blank","noopener");
});

document.getElementById("menuBtn")?.addEventListener("click",()=>document.getElementById("mainNav")?.classList.toggle("open"));
document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("mainNav")?.classList.remove("open")));

const year = document.getElementById("year");
if(year) year.textContent=new Date().getFullYear();

const waDisplay = document.getElementById("waDisplay");
if(waDisplay) waDisplay.textContent=ADMIN_WA;

const footerWa = document.getElementById("footerWa");
if(footerWa) footerWa.href=`https://wa.me/${ADMIN_WA}`;

const startDate = document.getElementById("startDate");
if(startDate){
  const now=new Date();
  startDate.min=new Date(now.getTime()-now.getTimezoneOffset()*60000).toISOString().split("T")[0];
}

renderMotors();

// ===== DROPDOWN 2 AKUN INSTAGRAM =====
const igToggleBtn = document.getElementById("igToggleBtn");
const igMenu = document.getElementById("igMenu");

igToggleBtn?.addEventListener("click", (e) => {
  e.stopPropagation();
  const isOpen = igMenu?.classList.toggle("open");
  igToggleBtn.setAttribute("aria-expanded", String(Boolean(isOpen)));
});
document.addEventListener("DOMContentLoaded", () => {
  const searchBtn = document.getElementById("searchBtn");
  const searchInput = document.getElementById("searchInput");
  const categorySelect = document.getElementById("categorySelect");
  const sortSelect = document.getElementById("sortSelect");
  const motorSection = document.getElementById("motor");

  function jalankanFilterDanScroll() {
    // Jika di script.js sudah ada fungsi render/filter (misalnya renderMotor()), panggil di sini:
    // if (typeof renderMotor === "function") renderMotor();

    if (motorSection) {
      motorSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  if (searchBtn) {
    searchBtn.addEventListener("click", (e) => {
      e.preventDefault();
      jalankanFilterDanScroll();
    });
  }

  if (searchInput) {
    searchInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        jalankanFilterDanScroll();
      }
    });
  }

  // Opsional: jika jenis motor atau urutan harga diubah, langsung perbarui tampilan motor
  if (categorySelect && typeof renderMotor === "function") {
    categorySelect.addEventListener("change", renderMotor);
  }
  if (sortSelect && typeof renderMotor === "function") {
    sortSelect.addEventListener("change", renderMotor);
  }
});
document.addEventListener("click", () => {
  igMenu?.classList.remove("open");
  igToggleBtn?.setAttribute("aria-expanded", "false");
});
