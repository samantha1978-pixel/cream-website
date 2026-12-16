/* =====================================================
   CREAM. — Interactive Storefront & Ritual Engine
   ===================================================== */

const PRODUCTS = [
  {
    id: "cloud-whipped-day",
    name: "Cloud Whipped Day Cream",
    category: "day",
    categoryLabel: "Day Cream",
    badge: "Bestseller",
    price: 48,
    sizeLabel: "50 ml",
    rating: 4.9,
    reviews: 1240,
    skinTypes: ["dry", "balanced", "combination"],
    accent: "#b87a56",
    image: "assets/day-cream.jpg",
    shortDesc: "Airy whipped oat-lipid moisturizer that floods skin with 48-hour weightless hydration.",
    fullDesc:
      "A featherlight souffle of olive squalane, colloidal oat lipids, and snow mushroom extract. Absorbs on contact with zero greasiness while creating a breathable cushion under SPF and makeup.",
    keyActives: "Olive Squalane, Colloidal Oat Lipids, Snow Mushroom, Vitamin E",
    howToUse: "Warm a pearl-sized amount between fingertips and press gently onto damp skin every morning.",
    sizes: [
      { label: "30 ml", multiplier: 0.72 },
      { label: "50 ml", multiplier: 1 },
      { label: "100 ml Refill", multiplier: 1.65 }
    ]
  },
  {
    id: "midnight-ceramide-night",
    name: "Midnight Ceramide Recovery",
    category: "night",
    categoryLabel: "Night Repair",
    badge: "Barrier Hero",
    price: 62,
    sizeLabel: "50 ml",
    rating: 5.0,
    reviews: 890,
    skinTypes: ["dry", "sensitive"],
    accent: "#6b5446",
    image: "assets/night-cream.jpg",
    shortDesc: "Rich cocooning night cream infused with 5 bio-identical ceramides and shea esters.",
    fullDesc:
      "Formulated to mimic your skin's natural lipid matrix while you sleep. Repairs compromised barriers, calms overnight redness, and restores plump bounce by morning.",
    keyActives: "5x Bio-Ceramides, Blue Tansy, Shea Butter Esters, Niacinamide 3%",
    howToUse: "Smooth generously over face and neck as the final step in your evening ritual.",
    sizes: [
      { label: "30 ml", multiplier: 0.72 },
      { label: "50 ml", multiplier: 1 },
      { label: "100 ml Refill", multiplier: 1.65 }
    ]
  },
  {
    id: "velvet-rose-eye",
    name: "Velvet Rose Peptide Eye Balm",
    category: "eye",
    categoryLabel: "Eye & Lip",
    badge: "New",
    price: 44,
    sizeLabel: "20 ml",
    rating: 4.8,
    reviews: 412,
    skinTypes: ["dry", "balanced", "sensitive", "combination"],
    accent: "#c1877b",
    image: "assets/eye-balm.jpg",
    shortDesc: "Silky botanical peptide balm that brightens under-eyes and softens fine dehydration lines.",
    fullDesc:
      "Suspended in Damask rose hydrosol and plant peptides, this cooling cream-balm depuffs tired eyes, locks moisture into delicate orbital skin, and doubles as an overnight lip mask.",
    keyActives: "Hibiscus Peptides, Damask Rose Hydrosol, Green Coffee Bean, Shea",
    howToUse: "Tap a grain-of-rice amount gently along the orbital bone using your ring finger AM and PM.",
    sizes: [
      { label: "15 ml", multiplier: 0.8 },
      { label: "20 ml", multiplier: 1 },
      { label: "30 ml", multiplier: 1.35 }
    ]
  },
  {
    id: "golden-oat-barrier",
    name: "Golden Oat Soothing Cream",
    category: "day",
    categoryLabel: "Day Cream",
    badge: "Sensitive Safe",
    price: 54,
    sizeLabel: "50 ml",
    rating: 4.9,
    reviews: 635,
    skinTypes: ["sensitive", "dry"],
    accent: "#c99e67",
    image: "assets/oat-cream.jpg",
    shortDesc: "Fragrance-free calming barrier cream with fermented oat milk, madecassoside, and panthenol.",
    fullDesc:
      "Designed for reactive, easily flushed complexions. Combines cold-pressed oat kernel oil with 5% panthenol to visibly soothe tightness within minutes.",
    keyActives: "Fermented Oat Milk, Panthenol B5, Madecassoside, Calendula",
    howToUse: "Apply morning and evening after mist or serum whenever skin feels stressed or windburned.",
    sizes: [
      { label: "30 ml", multiplier: 0.72 },
      { label: "50 ml", multiplier: 1 },
      { label: "100 ml Refill", multiplier: 1.65 }
    ]
  },
  {
    id: "bakuchiol-elixir-cream",
    name: "Bakuchiol Velvet Night Cream",
    category: "night",
    categoryLabel: "Night Repair",
    badge: "Award Winner",
    price: 68,
    sizeLabel: "50 ml",
    rating: 4.9,
    reviews: 518,
    skinTypes: ["balanced", "combination", "dry"],
    accent: "#8e6d5a",
    image: "assets/bakuchiol-cream.jpg",
    shortDesc: "Gentle plant-retinol smoothing cream that refines texture and boosts radiance overnight.",
    fullDesc:
      "1% cold-pressed bakuchiol paired with triple hyaluronic acid and rosehip seed oil delivers firmer, glass-smooth skin without flaking or sun sensitivity.",
    keyActives: "1% Cold-Pressed Bakuchiol, Triple Hyaluronic Acid, Rosehip Oil",
    howToUse: "Massage 1-2 scoops onto clean skin each night after water-based serums.",
    sizes: [
      { label: "30 ml", multiplier: 0.72 },
      { label: "50 ml", multiplier: 1 },
      { label: "100 ml Refill", multiplier: 1.65 }
    ]
  },
  {
    id: "complete-ritual-trio",
    name: "The Complete Cream Ritual Trio",
    category: "sets",
    categoryLabel: "Ritual Sets",
    badge: "Save 18%",
    price: 135,
    sizeLabel: "3 Full-Size Jars",
    rating: 5.0,
    reviews: 340,
    skinTypes: ["dry", "balanced", "sensitive", "combination"],
    accent: "#5d705c",
    image: "assets/day-cream.jpg",
    trioImages: ["assets/day-cream.jpg", "assets/night-cream.jpg", "assets/eye-balm.jpg"],
    shortDesc: "Our Day Cream, Night Recovery, and Peptide Eye Balm housed in a keepsake linen box.",
    fullDesc:
      "Everything you need for 24-hour barrier care. Includes full-size Cloud Whipped Day Cream (50 ml), Midnight Ceramide Recovery (50 ml), and Velvet Rose Eye Balm (20 ml).",
    keyActives: "Squalane, 5x Bio-Ceramides, Oat Lipids, Damask Rose Peptides",
    howToUse: "Use Cloud Whipped in the morning, Midnight Ceramide at night, and Eye Balm twice daily.",
    sizes: [
      { label: "Travel Trio", multiplier: 0.65 },
      { label: "Full-Size Trio", multiplier: 1 },
      { label: "Trio + 3 Refills", multiplier: 1.75 }
    ]
  }
];

const INGREDIENTS = {
  squalane: {
    eyebrow: "Active 01 · Plant Lipid",
    title: "Olive Squalane & Oat Lipids",
    description:
      "Bio-fermented from Mediterranean olives and cold-pressed oat kernels, these weightless lipids mirror your skin's own sebum so moisture sinks in deeply without clogging pores.",
    origin: "Tuscany & Nordic Oats",
    concentration: "12% Lipid Blend",
    benefit: "Replenishes moisture barrier in 15 mins"
  },
  ceramides: {
    eyebrow: "Active 02 · Barrier Matrix",
    title: "Triple Bio-Ceramide Complex",
    description:
      "Skin-identical ceramides NP, AP, and EOP knit together microscopic cracks in the moisture barrier, sealing hydration inside for up to 72 hours.",
    origin: "Botanical Bio-Fermentation",
    concentration: "5% Active Complex",
    benefit: "Reduces transepidermal water loss by 41%"
  },
  bakuchiol: {
    eyebrow: "Active 03 · Gentle Renewal",
    title: "Cold-Pressed Bakuchiol",
    description:
      "Extracted from babchi seeds without harsh solvents, bakuchiol stimulates overnight cell turnover and smooths fine lines with zero redness or peeling.",
    origin: "Sustainable Babchi Harvest",
    concentration: "1.0% Pure Extract",
    benefit: "Retinol-like smoothing for sensitive skin"
  },
  rose: {
    eyebrow: "Active 04 · Soothing Hydration",
    title: "Damask Rose & Triple Hyaluronic",
    description:
      "Steam-distilled organic Damask rose water calms visible redness while three molecular weights of hyaluronic acid plump both surface and deeper skin layers.",
    origin: "Valley of Roses",
    concentration: "2% Multi-Weight HA",
    benefit: "Instant cushiony glow & calm tone"
  }
};

const RITUALS = {
  am: [
    {
      step: "Step 01 · Prep",
      title: "Mist & Dampen Skin",
      text: "Leave skin slightly dewy after cleansing. Moisture-rich creams glide smoother and lock in extra water when applied to damp skin."
    },
    {
      step: "Step 02 · Seal",
      title: "Press Cloud Whipped Cream",
      text: "Warm a pearl-sized scoop of Cloud Whipped Day Cream or Golden Oat Cream between your palms and press across cheeks, forehead, and neck."
    },
    {
      step: "Step 03 · Brighten",
      title: "Tap Velvet Rose Eye Balm",
      text: "Finish with a light tap of Velvet Rose Peptide Eye Balm around the orbital bone before applying your daily mineral SPF."
    }
  ],
  pm: [
    {
      step: "Step 01 · Unwind",
      title: "Cleanse & Slow Down",
      text: "Gently remove the day's sunscreen and impurities with lukewarm water, patting skin dry with a soft cotton towel."
    },
    {
      step: "Step 02 · Restore",
      title: "Layer Night Recovery Cream",
      text: "Apply Midnight Ceramide Recovery or Bakuchiol Velvet Cream in upward sweeping strokes to cocoon your barrier overnight."
    },
    {
      step: "Step 03 · Lock",
      title: "Eye & Lip Balm Seal",
      text: "Dot Velvet Rose Peptide Balm under your eyes and onto dry lips so you wake up cushioned, calm, and luminous."
    }
  ]
};

// App State
const state = {
  category: "all",
  sort: "featured",
  search: "",
  cart: JSON.parse(localStorage.getItem("cream_cart") || "[]"),
  promoApplied: localStorage.getItem("cream_promo") === "CREAM15",
  quiz: {
    skinType: "dry",
    goal: "barrier",
    texture: "whipped"
  },
  quickViewProductId: null,
  quickViewSizeIndex: 1
};

// DOM Elements
const productGrid = document.getElementById("productGrid");
const emptyState = document.getElementById("emptyState");
const filterPills = document.getElementById("filterPills");
const sortSelect = document.getElementById("sortSelect");
const searchToggleBtn = document.getElementById("searchToggleBtn");
const searchDrawer = document.getElementById("searchDrawer");
const searchInput = document.getElementById("searchInput");
const clearSearchBtn = document.getElementById("clearSearchBtn");
const resetFiltersBtn = document.getElementById("resetFiltersBtn");

const cartToggleBtn = document.getElementById("cartToggleBtn");
const cartBackdrop = document.getElementById("cartBackdrop");
const cartDrawer = document.getElementById("cartDrawer");
const closeCartBtn = document.getElementById("closeCartBtn");
const cartItemsEl = document.getElementById("cartItems");
const cartCountEl = document.getElementById("cartCount");
const drawerCartCountEl = document.getElementById("drawerCartCount");
const cartSubtotalEl = document.getElementById("cartSubtotal");
const cartDiscountEl = document.getElementById("cartDiscount");
const discountRowEl = document.getElementById("discountRow");
const cartTotalEl = document.getElementById("cartTotal");
const cartFooterEl = document.getElementById("cartFooter");
const shippingMessageEl = document.getElementById("shippingMessage");
const shippingFillEl = document.getElementById("shippingFill");
const promoInput = document.getElementById("promoInput");
const applyPromoBtn = document.getElementById("applyPromoBtn");
const promoStatusEl = document.getElementById("promoStatus");
const checkoutBtn = document.getElementById("checkoutBtn");

const quickViewBackdrop = document.getElementById("quickViewBackdrop");
const closeModalBtn = document.getElementById("closeModalBtn");
const modalBody = document.getElementById("modalBody");
const toastEl = document.getElementById("toast");

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("yearSpan").textContent = new Date().getFullYear();
  renderProducts();
  renderFinderRecommendation();
  renderIngredientDetail("squalane");
  renderRitual("am");
  renderCart();
  setupScrollReveal();
  setupEventListeners();
});

function formatPrice(value) {
  return `$${value.toFixed(2)}`;
}

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toastEl.classList.remove("show");
  }, 2800);
}

// Render Products
function renderProducts() {
  let list = PRODUCTS.filter((product) => {
    const matchesCategory = state.category === "all" || product.category === state.category;
    const q = state.search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      product.name.toLowerCase().includes(q) ||
      product.shortDesc.toLowerCase().includes(q) ||
      product.keyActives.toLowerCase().includes(q) ||
      product.categoryLabel.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  if (state.sort === "price-asc") {
    list = [...list].sort((a, b) => a.price - b.price);
  } else if (state.sort === "price-desc") {
    list = [...list].sort((a, b) => b.price - a.price);
  } else if (state.sort === "rating") {
    list = [...list].sort((a, b) => b.rating - a.rating);
  }

  if (list.length === 0) {
    productGrid.innerHTML = "";
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;
  productGrid.innerHTML = list
    .map(
      (product) => `
      <article class="product-card">
        <div class="product-media">
          ${
            product.trioImages
              ? `<div class="trio-collage">
                  ${product.trioImages.map((src) => `<img src="${src}" alt="${product.name}" loading="lazy" />`).join("")}
                </div>`
              : `<img src="${product.image}" alt="${product.name}" loading="lazy"
                   onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
                 <div class="product-swatch-art" style="display:none; --jar-accent: ${product.accent};">
                   <div class="mini-jar">
                     <span>CREAM.</span>
                     <small>${product.categoryLabel}</small>
                   </div>
                 </div>`
          }
          <span class="product-badge">${product.badge}</span>
          <button class="quick-view-btn" data-quick-view="${product.id}">Quick View</button>
        </div>
        <div class="product-info">
          <div class="product-meta-row">
            <span>${product.categoryLabel} &middot; ${product.sizeLabel}</span>
            <span>&starf; ${product.rating.toFixed(1)} (${product.reviews})</span>
          </div>
          <h3 class="product-title">${product.name}</h3>
          <p class="product-desc">${product.shortDesc}</p>
          <div class="product-footer">
            <span class="product-price">${formatPrice(product.price)}</span>
            <button class="btn btn-primary btn-sm" data-add-cart="${product.id}">Add to Bag</button>
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

// Cart Management
function saveCart() {
  localStorage.setItem("cream_cart", JSON.stringify(state.cart));
}

function addToCart(productId, sizeIndex = 1) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const sizeObj = product.sizes[sizeIndex] || product.sizes[1];
  const unitPrice = Math.round(product.price * sizeObj.multiplier);
  const key = `${product.id}__${sizeObj.label}`;

  const existing = state.cart.find((item) => item.key === key);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({
      key,
      id: product.id,
      name: product.name,
      size: sizeObj.label,
      price: unitPrice,
      image: product.image,
      qty: 1
    });
  }

  saveCart();
  renderCart();
  openCart();
  showToast(`Added ${product.name} (${sizeObj.label}) to your bag`);
}

function updateCartQty(key, delta) {
  const item = state.cart.find((i) => i.key === key);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    state.cart = state.cart.filter((i) => i.key !== key);
  }
  saveCart();
  renderCart();
}

function removeFromCart(key) {
  state.cart = state.cart.filter((i) => i.key !== key);
  saveCart();
  renderCart();
}

function renderCart() {
  const totalCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
  cartCountEl.textContent = totalCount;
  drawerCartCountEl.textContent = totalCount;

  const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const freeShippingThreshold = 60;
  const remaining = Math.max(0, freeShippingThreshold - subtotal);
  const progress = Math.min(100, (subtotal / freeShippingThreshold) * 100);

  shippingFillEl.style.width = `${progress}%`;
  shippingMessageEl.textContent =
    remaining === 0 && subtotal > 0
      ? "You unlocked complimentary shipping!"
      : `Add ${formatPrice(remaining)} more for complimentary shipping`;

  if (state.cart.length === 0) {
    cartItemsEl.innerHTML = `
      <div class="cart-empty">
        <p>Your ritual bag is currently empty.</p>
        <p style="font-size:0.85rem; margin-top:0.4rem;">Explore our whipped day creams and barrier balms to begin.</p>
      </div>
    `;
    cartFooterEl.style.display = "none";
    return;
  }

  cartFooterEl.style.display = "block";
  cartItemsEl.innerHTML = state.cart
    .map(
      (item) => `
      <div class="cart-item">
        <div class="cart-thumb">
          <img src="${item.image}" alt="${item.name}" onerror="this.style.display='none'; this.parentElement.textContent='CREAM.';" />
        </div>
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <small>${item.size} &middot; ${formatPrice(item.price)}</small>
          <div class="qty-controls">
            <button class="qty-btn" data-qty-minus="${item.key}" aria-label="Decrease quantity">-</button>
            <span>${item.qty}</span>
            <button class="qty-btn" data-qty-plus="${item.key}" aria-label="Increase quantity">+</button>
          </div>
        </div>
        <div style="text-align:right;">
          <div style="font-weight:700; font-size:0.92rem; margin-bottom:0.35rem;">${formatPrice(item.price * item.qty)}</div>
          <button class="remove-item-btn" data-remove-key="${item.key}">Remove</button>
        </div>
      </div>
    `
    )
    .join("");

  const discount = state.promoApplied ? subtotal * 0.15 : 0;
  const total = subtotal - discount;

  cartSubtotalEl.textContent = formatPrice(subtotal);
  if (state.promoApplied) {
    discountRowEl.hidden = false;
    cartDiscountEl.textContent = `-${formatPrice(discount)}`;
    promoStatusEl.textContent = "Code CREAM15 applied (15% off)";
  } else {
    discountRowEl.hidden = true;
    promoStatusEl.textContent = "";
  }
  cartTotalEl.textContent = formatPrice(total);
}

function openCart() {
  cartDrawer.classList.add("open");
  cartBackdrop.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartBackdrop.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
}

// Quick View Modal
function openQuickView(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  state.quickViewProductId = productId;
  state.quickViewSizeIndex = 1;
  renderQuickViewModal(product);
  quickViewBackdrop.classList.add("open");
  quickViewBackdrop.setAttribute("aria-hidden", "false");
}

function renderQuickViewModal(product) {
  const selectedSize = product.sizes[state.quickViewSizeIndex];
  const computedPrice = Math.round(product.price * selectedSize.multiplier);

  modalBody.innerHTML = `
    <div class="modal-grid">
      <div class="modal-visual">
        ${
          product.trioImages
            ? `<div class="trio-collage">
                ${product.trioImages.map((src) => `<img src="${src}" alt="${product.name}" />`).join("")}
              </div>`
            : `<img src="${product.image}" alt="${product.name}"
                 onerror="this.style.display='none'; this.parentElement.innerHTML='<div class=mini-jar><span>CREAM.</span><small>${product.categoryLabel}</small></div>';" />`
        }
      </div>
      <div>
        <span class="eyebrow">${product.categoryLabel} &middot; &starf; ${product.rating.toFixed(1)}</span>
        <h2 id="modalTitle" style="font-size:2rem; margin-bottom:0.6rem;">${product.name}</h2>
        <p style="font-weight:700; font-size:1.25rem; margin-bottom:0.9rem;">${formatPrice(computedPrice)}</p>
        <p style="color:var(--text-secondary); font-size:0.94rem; margin-bottom:1rem;">${product.fullDesc}</p>
        <p style="font-size:0.84rem; margin-bottom:0.4rem;"><strong>Key Actives:</strong> ${product.keyActives}</p>
        <p style="font-size:0.84rem; color:var(--text-secondary);"><strong>Ritual Tip:</strong> ${product.howToUse}</p>

        <div class="size-pills">
          ${product.sizes
            .map(
              (s, idx) => `
              <button type="button" class="size-pill ${idx === state.quickViewSizeIndex ? "active" : ""}" data-modal-size="${idx}">
                ${s.label}
              </button>
            `
            )
            .join("")}
        </div>

        <button class="btn btn-primary btn-full" id="modalAddBtn">Add to Bag &mdash; ${formatPrice(computedPrice)}</button>
      </div>
    </div>
  `;
}

function closeQuickView() {
  quickViewBackdrop.classList.remove("open");
  quickViewBackdrop.setAttribute("aria-hidden", "true");
}

// Cream Finder Recommendation Engine
function getFinderMatch() {
  const { skinType, goal, texture } = state.quiz;

  if (goal === "brightening" || texture === "velvet") {
    return {
      product: PRODUCTS.find((p) => p.id === "velvet-rose-eye"),
      reason: "Silky botanical peptides and Damask rose calm and brighten delicate skin."
    };
  }
  if (skinType === "sensitive") {
    return {
      product: PRODUCTS.find((p) => p.id === "golden-oat-barrier"),
      reason: "Fragrance-free fermented oat milk and 5% panthenol soothe reactive skin on contact."
    };
  }
  if (goal === "firming") {
    return {
      product: PRODUCTS.find((p) => p.id === "bakuchiol-elixir-cream"),
      reason: "1% cold-pressed bakuchiol renews texture overnight without irritation."
    };
  }
  if (texture === "rich" || (skinType === "dry" && goal === "barrier")) {
    return {
      product: PRODUCTS.find((p) => p.id === "midnight-ceramide-night"),
      reason: "Five bio-identical ceramides deeply rebuild dry, tight skin barriers."
    };
  }
  return {
    product: PRODUCTS.find((p) => p.id === "cloud-whipped-day"),
    reason: "Weightless whipped oat lipids deliver 48-hour hydration with a breathable satin finish."
  };
}

function renderFinderRecommendation() {
  const { product, reason } = getFinderMatch();
  const container = document.getElementById("finderResult");
  container.innerHTML = `
    <div class="finder-match-text">
      <small>Your Recommended Match</small>
      <h3>${product.name} &mdash; ${formatPrice(product.price)}</h3>
      <p>${reason}</p>
    </div>
    <div style="display:flex; gap:0.65rem; flex-wrap:wrap;">
      <button type="button" class="btn btn-secondary btn-sm" data-quick-view="${product.id}">Details</button>
      <button type="button" class="btn btn-primary btn-sm" data-add-cart="${product.id}">Add Match to Bag</button>
    </div>
  `;
}

// Ingredients Spotlight
function renderIngredientDetail(key) {
  const item = INGREDIENTS[key];
  if (!item) return;

  const card = document.getElementById("ingredientDetailCard");
  card.innerHTML = `
    <div>
      <span class="eyebrow">${item.eyebrow}</span>
      <h3>${item.title}</h3>
      <p>${item.description}</p>
    </div>
    <div class="ingredient-stats">
      <div>
        <strong>${item.origin}</strong>
        <span>Traceable Origin</span>
      </div>
      <div>
        <strong>${item.concentration}</strong>
        <span>${item.benefit}</span>
      </div>
    </div>
  `;
}

// Daily Ritual AM/PM
function renderRitual(time) {
  const steps = RITUALS[time] || RITUALS.am;
  const grid = document.getElementById("ritualGrid");
  grid.innerHTML = steps
    .map(
      (item) => `
      <article class="ritual-step">
        <span class="step-tag">${item.step}</span>
        <h3>${item.title}</h3>
        <p>${item.text}</p>
      </article>
    `
    )
    .join("");
}

// Scroll Reveal & Sticky Header
function setupScrollReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}

// Event Listeners
function setupEventListeners() {
  window.addEventListener("scroll", () => {
    document.getElementById("siteHeader").classList.toggle("scrolled", window.scrollY > 12);
  });

  // Mobile Menu
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const navLinks = document.getElementById("navLinks");
  mobileMenuBtn.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => navLinks.classList.remove("open"));
  });

  // Search Toggle
  searchToggleBtn.addEventListener("click", () => {
    const isOpen = searchDrawer.classList.toggle("open");
    searchDrawer.setAttribute("aria-hidden", String(!isOpen));
    if (isOpen) searchInput.focus();
  });

  searchInput.addEventListener("input", (e) => {
    state.search = e.target.value;
    renderProducts();
  });

  clearSearchBtn.addEventListener("click", () => {
    searchInput.value = "";
    state.search = "";
    renderProducts();
  });

  resetFiltersBtn.addEventListener("click", () => {
    state.category = "all";
    state.search = "";
    searchInput.value = "";
    filterPills.querySelectorAll(".filter-pill").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.category === "all");
    });
    renderProducts();
  });

  // Category Filters & Sort
  filterPills.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-pill");
    if (!btn) return;
    state.category = btn.dataset.category;
    filterPills.querySelectorAll(".filter-pill").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderProducts();
  });

  sortSelect.addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderProducts();
  });

  // Delegated clicks for Add to Bag & Quick View
  document.addEventListener("click", (e) => {
    const addBtn = e.target.closest("[data-add-cart]");
    if (addBtn) {
      addToCart(addBtn.dataset.addCart, 1);
      return;
    }

    const qvBtn = e.target.closest("[data-quick-view]");
    if (qvBtn) {
      openQuickView(qvBtn.dataset.quickView);
      return;
    }

    const sizeBtn = e.target.closest("[data-modal-size]");
    if (sizeBtn) {
      state.quickViewSizeIndex = Number(sizeBtn.dataset.modalSize);
      const product = PRODUCTS.find((p) => p.id === state.quickViewProductId);
      if (product) renderQuickViewModal(product);
      return;
    }

    if (e.target.id === "modalAddBtn" && state.quickViewProductId) {
      addToCart(state.quickViewProductId, state.quickViewSizeIndex);
      closeQuickView();
      return;
    }

    const plusBtn = e.target.closest("[data-qty-plus]");
    if (plusBtn) {
      updateCartQty(plusBtn.dataset.qtyPlus, 1);
      return;
    }

    const minusBtn = e.target.closest("[data-qty-minus]");
    if (minusBtn) {
      updateCartQty(minusBtn.dataset.qtyMinus, -1);
      return;
    }

    const removeBtn = e.target.closest("[data-remove-key]");
    if (removeBtn) {
      removeFromCart(removeBtn.dataset.removeKey);
    }
  });

  // Cart Drawer Controls
  cartToggleBtn.addEventListener("click", openCart);
  closeCartBtn.addEventListener("click", closeCart);
  cartBackdrop.addEventListener("click", closeCart);

  // Quick View Close
  closeModalBtn.addEventListener("click", closeQuickView);
  quickViewBackdrop.addEventListener("click", (e) => {
    if (e.target === quickViewBackdrop) closeQuickView();
  });

  // Promo Code
  applyPromoBtn.addEventListener("click", () => {
    const code = promoInput.value.trim().toUpperCase();
    if (code === "CREAM15") {
      state.promoApplied = true;
      localStorage.setItem("cream_promo", "CREAM15");
      renderCart();
      showToast("Promo code CREAM15 applied (15% off)!");
    } else {
      promoStatusEl.textContent = "Invalid code. Try CREAM15 for 15% off.";
    }
  });

  // Checkout Simulation
  checkoutBtn.addEventListener("click", () => {
    if (state.cart.length === 0) return;
    state.cart = [];
    saveCart();
    renderCart();
    closeCart();
    showToast("Thank you! Your CREAM. ritual order has been placed.");
  });

  // Cream Finder Quiz
  document.getElementById("creamFinderForm").addEventListener("click", (e) => {
    const btn = e.target.closest(".choice-btn");
    if (!btn) return;
    const groupEl = btn.closest(".choice-grid");
    const groupName = groupEl.dataset.group;

    groupEl.querySelectorAll(".choice-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.quiz[groupName] = btn.dataset.value;
    renderFinderRecommendation();
  });

  // Ingredients Tabs
  document.getElementById("ingredientTabs").addEventListener("click", (e) => {
    const tab = e.target.closest(".ingredient-tab");
    if (!tab) return;
    document.querySelectorAll(".ingredient-tab").forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    renderIngredientDetail(tab.dataset.ingredient);
  });

  // Ritual AM/PM Toggle
  document.querySelector(".ritual-toggle").addEventListener("click", (e) => {
    const btn = e.target.closest(".ritual-btn");
    if (!btn) return;
    document.querySelectorAll(".ritual-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderRitual(btn.dataset.time);
  });

  // Newsletter Form
  document.getElementById("newsletterForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("newsletterEmail").value.trim();
    if (!email) return;
    document.getElementById("newsletterFeedback").textContent =
      `Welcome, ${email}! Use code CREAM15 at checkout for 15% off.`;
    e.target.reset();
    showToast("Welcome to CREAM. — Code CREAM15 unlocked!");
  });

  // Escape key to close modals/drawers
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeCart();
      closeQuickView();
    }
  });
}
