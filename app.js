// =============================================
// KONFIGURASI — GANTI SESUAI PUNYA LO
// =============================================

const CONFIG = {
  SHEET_ID: "1LrVQljZlw6LxW1UEYeV8Ope6lO28fwU9mM0JGIZAzb0",
  WA_NUMBER: "628212470424",
  SHOP_NAME: "ARR Shop",
  QRIS_IMAGE: "images/qris.jpg",
};

// =============================================
// FETCH DATA DARI GOOGLE SHEETS
// =============================================

async function fetchProducts() {
  const url = `https://docs.google.com/spreadsheets/d/${CONFIG.SHEET_ID}/gviz/tq?tqx=out:json&sheet=Sheet1`;
  try {
    const res = await fetch(url);
    const text = await res.text();
    const cleaned = text.replace(/^[^(]*\(/, "").replace(/\);?\s*$/, "");
    const json = JSON.parse(cleaned);
    const cols = json.table.cols.map((c) => c.label.toLowerCase().trim());
    const rows = json.table.rows;
    const products = rows.map((row) => {
      const obj = {};
      cols.forEach((col, i) => {
        const cell = row.c ? row.c[i] : null;
        if (!cell) {
          obj[col] = "";
          return;
        }
        obj[col] =
          cell.v !== null && cell.v !== undefined ? cell.v : cell.f || "";
      });
      return obj;
    });
    console.log("Produk berhasil dimuat:", products.length, products);
    return products;
  } catch (err) {
    console.error("Gagal fetch dari Google Sheets:", err);
    return DEMO_PRODUCTS;
  }
}

// =============================================
// DATA DEMO
// =============================================

const DEMO_PRODUCTS = [
  {
    id: 1,
    name: "Kerudung Voal Premium",
    category: "Kerudung",
    price: 85000,
    description:
      "Bahan voal premium, ringan dan adem. Cocok untuk sehari-hari maupun acara formal.",
    image_url: "",
    image_url_2: "",
    image_url_3: "",
    image_url_4: "",
    available: true,
  },
  {
    id: 2,
    name: "Kerudung Segi Empat Motif",
    category: "Kerudung",
    price: 65000,
    description:
      "Motif elegan, bahan katun paris. Mudah dipadupadankan dengan outfit apapun.",
    image_url: "",
    image_url_2: "",
    image_url_3: "",
    image_url_4: "",
    available: true,
  },
  {
    id: 3,
    name: "Parfum Oud Arabia",
    category: "Parfum",
    price: 150000,
    description:
      "Wangi oud timur tengah yang kuat dan tahan lama hingga 8 jam. Elegan dan maskulin.",
    image_url: "",
    image_url_2: "",
    image_url_3: "",
    image_url_4: "",
    available: true,
  },
  {
    id: 4,
    name: "Parfum Floral Rose",
    category: "Parfum",
    price: 120000,
    description:
      "Aroma bunga mawar yang segar dan feminim. Cocok untuk aktivitas sehari-hari.",
    image_url: "",
    image_url_2: "",
    image_url_3: "",
    image_url_4: "",
    available: true,
  },
  {
    id: 5,
    name: "Kemeja Oversize Linen",
    category: "Fashion",
    price: 175000,
    description:
      "Bahan linen premium, cutting oversize yang nyaman. Tersedia berbagai warna.",
    image_url: "",
    image_url_2: "",
    image_url_3: "",
    image_url_4: "",
    available: true,
  },
  {
    id: 6,
    name: "Totebag Kanvas Polos",
    category: "Unik",
    price: 55000,
    description:
      "Totebag kanvas tebal, bisa custom tulisan. Ramah lingkungan dan stylish.",
    image_url: "",
    image_url_2: "",
    image_url_3: "",
    image_url_4: "",
    available: false,
  },
];

// =============================================
// HELPERS
// =============================================

const CATEGORY_EMOJI = {
  Kerudung: "🧕",
  Parfum: "🌸",
  Fashion: "👗",
  Unik: "✨",
  default: "🛍️",
};
function getEmoji(category) {
  return CATEGORY_EMOJI[category] || CATEGORY_EMOJI.default;
}
function formatPrice(price) {
  return "Rp " + Number(price).toLocaleString("id-ID");
}
function openWA(message) {
  window.open(
    `https://wa.me/${CONFIG.WA_NUMBER}?text=${encodeURIComponent(message)}`,
    "_blank",
  );
}

// =============================================
// SLIDER STATE
// =============================================

let sliderImages = [];
let sliderIndex = 0;

function buildSlider(p) {
  const keys = ["image_url", "image_url_2", "image_url_3", "image_url_4"];
  sliderImages = keys.map((k) => p[k] || "").filter((url) => url !== "");

  const track = document.getElementById("sliderTrack");
  const dots = document.getElementById("sliderDots");
  const slider = document.getElementById("modalSlider");
  track.innerHTML = "";
  dots.innerHTML = "";
  sliderIndex = 0;

  if (sliderImages.length === 0) {
    slider.classList.add("slider-single");
    const slide = document.createElement("div");
    slide.className = "slider-slide";
    slide.innerHTML = `<div class="placeholder-emoji">${getEmoji(p.category)}</div>`;
    track.appendChild(slide);
    return;
  }

  slider.classList.toggle("slider-single", sliderImages.length === 1);

  sliderImages.forEach((url, i) => {
    const slide = document.createElement("div");
    slide.className = "slider-slide";
    const img = document.createElement("img");
    img.src = url;
    img.alt = p.name;
    img.loading = i === 0 ? "eager" : "lazy";
    img.onerror = function () {
      this.style.display = "none";
      const ph = document.createElement("div");
      ph.className = "placeholder-emoji";
      ph.textContent = getEmoji(p.category);
      slide.appendChild(ph);
    };
    slide.appendChild(img);
    track.appendChild(slide);

    const dot = document.createElement("button");
    dot.className = "slider-dot" + (i === 0 ? " active" : "");
    dot.onclick = () => goToSlide(i);
    dots.appendChild(dot);
  });

  updateSlider();
}

function updateSlider() {
  const track = document.getElementById("sliderTrack");
  track.style.transform = `translateX(-${sliderIndex * 100}%)`;
  document.querySelectorAll(".slider-dot").forEach((d, i) => {
    d.classList.toggle("active", i === sliderIndex);
  });
  document
    .getElementById("sliderPrev")
    .classList.toggle("hidden", sliderIndex === 0);
  document
    .getElementById("sliderNext")
    .classList.toggle("hidden", sliderIndex >= sliderImages.length - 1);
}

function slideModal(dir) {
  sliderIndex = Math.max(
    0,
    Math.min(sliderImages.length - 1, sliderIndex + dir),
  );
  updateSlider();
}

function goToSlide(i) {
  sliderIndex = i;
  updateSlider();
}

// =============================================
// SWIPE SUPPORT (MOBILE)
// =============================================

let touchStartX = 0;
let touchEndX = 0;

function initSwipe() {
  const slider = document.getElementById("modalSlider");
  slider.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.changedTouches[0].screenX;
    },
    { passive: true },
  );
  slider.addEventListener(
    "touchend",
    (e) => {
      touchEndX = e.changedTouches[0].screenX;
      const diff = touchStartX - touchEndX;
      if (Math.abs(diff) > 50) {
        if (diff > 0) slideModal(1);
        else slideModal(-1);
      }
    },
    { passive: true },
  );
}

document.addEventListener("DOMContentLoaded", initSwipe);

// =============================================
// RENDER
// =============================================

let allProducts = [];
let activeCategory = "Semua";
let searchQuery = "";

function renderCategories(products) {
  const cats = [
    "Semua",
    ...new Set(products.map((p) => p.category).filter(Boolean)),
  ];
  const tabs = document.getElementById("filterTabs");
  tabs.innerHTML = "";
  cats.forEach((cat) => {
    const btn = document.createElement("button");
    btn.className = "tab" + (cat === activeCategory ? " active" : "");
    btn.dataset.cat = cat;
    btn.textContent = cat;
    btn.onclick = () => {
      activeCategory = cat;
      document
        .querySelectorAll(".tab")
        .forEach((t) => t.classList.remove("active"));
      btn.classList.add("active");
      renderProducts();
    };
    tabs.appendChild(btn);
  });
}

function renderProducts() {
  const grid = document.getElementById("productGrid");
  const empty = document.getElementById("emptyState");

  let filtered = allProducts;
  if (activeCategory !== "Semua")
    filtered = filtered.filter((p) => p.category === activeCategory);
  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    filtered = filtered.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.description || "").toLowerCase().includes(q),
    );
  }

  document.getElementById("productCount").textContent =
    `${filtered.length} produk ditemukan`;

  if (filtered.length === 0) {
    grid.innerHTML = "";
    empty.style.display = "block";
    return;
  }

  empty.style.display = "none";
  grid.innerHTML = "";

  filtered.forEach((p, idx) => {
    const available =
      String(p.available).toLowerCase() !== "false" && p.available !== false;
    const card = document.createElement("div");
    card.className = "product-card" + (available ? "" : " card-unavailable");
    card.style.animationDelay = `${idx * 0.05}s`;

    const imgHTML = p.image_url
      ? `<img class="card-img" src="${p.image_url}" alt="${p.name}" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">`
      : "";
    const placeholderHTML = `<div class="card-img-placeholder" style="${p.image_url ? "display:none" : ""}">${getEmoji(p.category)}</div>`;

    card.innerHTML = `
      ${imgHTML}
      ${placeholderHTML}
      <div class="card-body">
        <div class="card-cat">${p.category || "Produk"}</div>
        <div class="card-name">${p.name}</div>
        <div class="card-desc">${p.description || ""}</div>
        <div class="card-footer">
          <div class="card-price">${formatPrice(p.price)}</div>
          ${
            available
              ? `<button class="wa-icon-btn" aria-label="Order via WhatsApp" onclick="event.stopPropagation(); openWA('Halo ${CONFIG.SHOP_NAME}, saya mau order *${p.name}* (${formatPrice(p.price)}). Apakah stok masih tersedia?')">
                <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              </button>`
              : `<span class="sold-out-badge">Habis</span>`
          }
        </div>
      </div>
    `;

    card.onclick = () => openModal(p);
    grid.appendChild(card);
  });
}

// =============================================
// MODAL PRODUK
// =============================================

function openModal(p) {
  const available =
    String(p.available).toLowerCase() !== "false" && p.available !== false;

  buildSlider(p);

  document.getElementById("modalCat").textContent = p.category || "Produk";
  document.getElementById("modalName").textContent = p.name;
  document.getElementById("modalDesc").textContent = p.description || "";
  document.getElementById("modalPrice").textContent = formatPrice(p.price);

  const stockBadge = document.getElementById("modalStock");
  stockBadge.textContent = available ? "Stok Tersedia" : "Stok Habis";
  stockBadge.className = available ? "badge badge-stock" : "badge badge-habis";

  const waBtn = document.getElementById("modalWABtn");
  waBtn.disabled = !available;
  if (available) {
    waBtn.onclick = () =>
      openWA(
        `Halo ${CONFIG.SHOP_NAME}, saya mau order *${p.name}* (${formatPrice(p.price)}). Apakah stok masih tersedia?`,
      );
  }

  document.getElementById("modalOverlay").classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  document.getElementById("modalOverlay").classList.remove("open");
  document.body.style.overflow = "";
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeModal();
    closeQRIS();
  }
});

// =============================================
// MODAL QRIS
// =============================================

function openQRIS() {
  const overlay = document.getElementById("qrisOverlay");
  const img = document.getElementById("qrisImg");
  const placeholder = document.getElementById("qrisPlaceholder");

  if (CONFIG.QRIS_IMAGE) {
    img.src = CONFIG.QRIS_IMAGE;
    img.style.display = "block";
    img.style.cursor = "zoom-in";
    img.onclick = (e) => {
      e.stopPropagation();
      window.open(CONFIG.QRIS_IMAGE, "_blank");
    };
    placeholder.style.display = "none";
  } else {
    img.style.display = "none";
    placeholder.style.display = "flex";
  }

  overlay.classList.add("open");
}

function closeQRIS() {
  document.getElementById("qrisOverlay").classList.remove("open");
}

// =============================================
// SEARCH
// =============================================

document.getElementById("searchInput").addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderProducts();
});

// =============================================
// INIT
// =============================================

async function init() {
  allProducts = await fetchProducts();
  document.getElementById("loadingIndicator").classList.add("hidden");
  renderCategories(allProducts);
  renderProducts();
}

init();
