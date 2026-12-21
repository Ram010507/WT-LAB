/* =====================================================================
   TASTY THINDI — Interactive College Canteen Ordering System
   WT Lab Task – 03: Variables, Scope, Functions, Events, Triggers, Popups
   ===================================================================== */

"use strict";

/* ---------------------------------------------------------------------
   1. GLOBAL CONSTANTS & STATE (const, let, var demonstration)
   --------------------------------------------------------------------- */
var legacyCanteenTag = "Campus Favorite Since Day 1"; // var (legacy global/function scope)
const CANTEEN_NAME = "Tasty Thindi";
const GST_RATE = 0.05; // 5% GST
const DISCOUNT_THRESHOLD = 150; // ₹150 unlocks 10% student discount
const DISCOUNT_RATE = 0.10; // 10%
const UPI_ID = "tastythindi@upi";

let cart = [];
let customerName = "";
let orderCounter = 101;
let ordersPlaced = 0;
let activeFilter = "all";
let searchTerm = "";
let keyPressCount = 0;
let listenerActive = true;
let activeModalItemId = null;

/* ---------------------------------------------------------------------
   2. CURATED TASTY THINDI MENU (Strictly Requested Categories Only)
   Categories: South Indian Tiffins, Fast Food Items, Bakery Items,
               Sweets & Desserts, Beverages (Juices, Milkshakes, Tea & Coffee)
   --------------------------------------------------------------------- */
const FOOD_MENU = [
  // South Indian Food Tiffins (6)
  {
    id: 101,
    name: "Idli Sambar (2 pcs)",
    category: "tiffins",
    categoryLabel: "South Indian Tiffins",
    price: 35,
    emoji: "🍚",
    thumbClass: "thumb-tiffins",
    tag: "Bestseller",
    prepTime: "5 min",
    serving: "2 Idlis + Chutneys",
    desc: "Soft steamed rice-lentil idlis served hot with aromatic lentil sambar and fresh coconut chutney."
  },
  {
    id: 102,
    name: "Masala Dosa",
    category: "tiffins",
    categoryLabel: "South Indian Tiffins",
    price: 60,
    emoji: "🥞",
    thumbClass: "thumb-tiffins",
    tag: "Signature",
    prepTime: "8–10 min",
    serving: "1 Crisp Dosa",
    desc: "Golden crisp fermented crepe filled with spiced potato masala, served with sambar and dual chutneys."
  },
  {
    id: 103,
    name: "Ghee Roast Dosa",
    category: "tiffins",
    categoryLabel: "South Indian Tiffins",
    price: 75,
    emoji: "🧈",
    thumbClass: "thumb-tiffins",
    tag: "Hot Pick",
    prepTime: "8–10 min",
    serving: "1 Large Dosa",
    desc: "Paper-thin dosa generously roasted in pure desi ghee for a rich caramelized crunch."
  },
  {
    id: 104,
    name: "Medu Vada (2 pcs)",
    category: "tiffins",
    categoryLabel: "South Indian Tiffins",
    price: 40,
    emoji: "🍩",
    thumbClass: "thumb-tiffins",
    tag: "Crispy",
    prepTime: "6 min",
    serving: "2 Vadas + Sambar",
    desc: "Fluffy on the inside, golden-crisp urad dal doughnuts spiced with black pepper and curry leaves."
  },
  {
    id: 105,
    name: "Onion Uttapam",
    category: "tiffins",
    categoryLabel: "South Indian Tiffins",
    price: 65,
    emoji: "🫓",
    thumbClass: "thumb-tiffins",
    tag: "Fresh",
    prepTime: "10 min",
    serving: "1 Thick Uttapam",
    desc: "Soft savory rice pancake topped with finely chopped onions, green chillies, coriander, and ginger."
  },
  {
    id: 106,
    name: "Ven Pongal",
    category: "tiffins",
    categoryLabel: "South Indian Tiffins",
    price: 55,
    emoji: "🍲",
    thumbClass: "thumb-tiffins",
    tag: "Comfort",
    prepTime: "5 min",
    serving: "1 Bowl + Chutney",
    desc: "Creamy rice and moong dal tempered with ghee, roasted cashews, cumin, pepper, and curry leaves."
  },

  // Fast Food Items (6)
  {
    id: 201,
    name: "Veg Fried Rice",
    category: "fastfood",
    categoryLabel: "Fast Food Items",
    price: 80,
    emoji: "🍛",
    thumbClass: "thumb-fastfood",
    tag: "Popular",
    prepTime: "10 min",
    serving: "1 Full Plate",
    desc: "Wok-tossed fragrant rice with crunchy bell peppers, carrots, cabbage, and savory soy seasoning."
  },
  {
    id: 202,
    name: "Veg Hakka Noodles",
    category: "fastfood",
    categoryLabel: "Fast Food Items",
    price: 85,
    emoji: "🍜",
    thumbClass: "thumb-fastfood",
    tag: "Spicy",
    prepTime: "10–12 min",
    serving: "1 Full Plate",
    desc: "Street-style stir-fried noodles loaded with crisp julienned veggies, spring onion, and garlic sauce."
  },
  {
    id: 203,
    name: "Veg Manchurian",
    category: "fastfood",
    categoryLabel: "Fast Food Items",
    price: 90,
    emoji: "🥢",
    thumbClass: "thumb-fastfood",
    tag: "Crunchy",
    prepTime: "12 min",
    serving: "8 Balls (Dry/Semi)",
    desc: "Golden vegetable dumplings tossed in tangy ginger-garlic soy glaze with spring onions."
  },
  {
    id: 204,
    name: "Veg Grilled Sandwich",
    category: "fastfood",
    categoryLabel: "Fast Food Items",
    price: 55,
    emoji: "🥪",
    thumbClass: "thumb-fastfood",
    tag: "Quick Bite",
    prepTime: "6 min",
    serving: "2 Triangle Halves",
    desc: "Toasted bread layered with mint chutney, crisp cucumber, tomato, potato slice, and chaat masala."
  },
  {
    id: 205,
    name: "Classic Veg Burger",
    category: "fastfood",
    categoryLabel: "Fast Food Items",
    price: 75,
    emoji: "🍔",
    thumbClass: "thumb-fastfood",
    tag: "Campus Hit",
    prepTime: "8 min",
    serving: "1 Burger",
    desc: "Crispy herb-potato patty tucked in a toasted bun with lettuce, onion rings, tomato, and house mayo."
  },
  {
    id: 206,
    name: "Masala French Fries",
    category: "fastfood",
    categoryLabel: "Fast Food Items",
    price: 65,
    emoji: "🍟",
    thumbClass: "thumb-fastfood",
    tag: "Shareable",
    prepTime: "6 min",
    serving: "1 Regular Basket",
    desc: "Hot crispy golden fries dusted with zesty peri-peri chaat spice blend and tomato ketchup."
  },

  // Bakery Items (5)
  {
    id: 301,
    name: "Veg Puff",
    category: "bakery",
    categoryLabel: "Bakery Items",
    price: 25,
    emoji: "🥟",
    thumbClass: "thumb-bakery",
    tag: "Baked Fresh",
    prepTime: "2 min",
    serving: "1 Flaky Puff",
    desc: "Oven-baked buttery puff pastry stuffed with spiced mixed vegetable masala filling."
  },
  {
    id: 302,
    name: "Paneer Puff",
    category: "bakery",
    categoryLabel: "Bakery Items",
    price: 35,
    emoji: "🥐",
    thumbClass: "thumb-bakery",
    tag: "Rich Filling",
    prepTime: "2 min",
    serving: "1 Large Puff",
    desc: "Golden flaky pastry packed with flavorful grated paneer, onions, and warm bakery spices."
  },
  {
    id: 303,
    name: "Cream Bun",
    category: "bakery",
    categoryLabel: "Bakery Items",
    price: 25,
    emoji: "🥯",
    thumbClass: "thumb-bakery",
    tag: "Classic",
    prepTime: "1 min",
    serving: "1 Soft Bun",
    desc: "Pillow-soft sweet milk bun generously piped with silky whipped vanilla buttercream."
  },
  {
    id: 304,
    name: "Dilpasand Slice",
    category: "bakery",
    categoryLabel: "Bakery Items",
    price: 30,
    emoji: "🥧",
    thumbClass: "thumb-bakery",
    tag: "Nostalgia",
    prepTime: "1 min",
    serving: "1 Triangle Slice",
    desc: "Beloved South Indian bakery pastry filled with sweet coconut, tutti-frutti, and cashew crumble."
  },
  {
    id: 305,
    name: "Black Forest Pastry",
    category: "bakery",
    categoryLabel: "Bakery Items",
    price: 60,
    emoji: "🍰",
    thumbClass: "thumb-bakery",
    tag: "Dessert Slice",
    prepTime: "1 min",
    serving: "1 Pastry Slice",
    desc: "Moist chocolate sponge layered with whipped cream, cherry compote, and dark chocolate curls."
  },

  // Sweets & Desserts (5)
  {
    id: 401,
    name: "Gulab Jamun (2 pcs)",
    category: "sweets",
    categoryLabel: "Sweets & Desserts",
    price: 45,
    emoji: "🍯",
    thumbClass: "thumb-sweets",
    tag: "Served Warm",
    prepTime: "2 min",
    serving: "2 Pieces",
    desc: "Melt-in-mouth khoya dumplings soaked in fragrant cardamom and rose-water sugar syrup."
  },
  {
    id: 402,
    name: "Mysore Pak (2 pcs)",
    category: "sweets",
    categoryLabel: "Sweets & Desserts",
    price: 50,
    emoji: "🟨",
    thumbClass: "thumb-sweets",
    tag: "Traditional",
    prepTime: "1 min",
    serving: "2 Ghee Squares",
    desc: "Classic Karnataka delicacy crafted with roasted gram flour, sugar, and generous pure ghee."
  },
  {
    id: 403,
    name: "Rava Kesari",
    category: "sweets",
    categoryLabel: "Sweets & Desserts",
    price: 40,
    emoji: "🍮",
    thumbClass: "thumb-sweets",
    tag: "Saffron",
    prepTime: "2 min",
    serving: "1 Warm Cup",
    desc: "Velvety semolina halwa scented with saffron, green cardamom, roasted cashews, and golden raisins."
  },
  {
    id: 404,
    name: "Double Ka Meetha",
    category: "sweets",
    categoryLabel: "Sweets & Desserts",
    price: 55,
    emoji: "🍨",
    thumbClass: "thumb-sweets",
    tag: "Royal Sweet",
    prepTime: "2 min",
    serving: "1 Bowl",
    desc: "Rich Hyderabadi-style bread pudding steeped in saffron milk, rabri, and chopped dry fruits."
  },
  {
    id: 405,
    name: "Chocolate Brownie",
    category: "sweets",
    categoryLabel: "Sweets & Desserts",
    price: 65,
    emoji: "🍫",
    thumbClass: "thumb-sweets",
    tag: "Fudgy",
    prepTime: "2 min",
    serving: "1 Square",
    desc: "Dense, gooey dark chocolate walnut brownie served slightly warm with chocolate drizzle."
  },

  // Beverages — Fresh Juices (3)
  {
    id: 501,
    name: "Fresh Lime Soda",
    category: "beverages",
    subCategory: "juices",
    categoryLabel: "Beverages • Juices",
    price: 30,
    emoji: "🍋",
    thumbClass: "thumb-juices",
    tag: "Chilled",
    prepTime: "3 min",
    serving: "300 ml Glass",
    desc: "Refreshing chilled lime fizz balanced with sweet-salt twist and fresh mint leaves."
  },
  {
    id: 502,
    name: "Watermelon Juice",
    category: "beverages",
    subCategory: "juices",
    categoryLabel: "Beverages • Juices",
    price: 40,
    emoji: "🍉",
    thumbClass: "thumb-juices",
    tag: "100% Fresh",
    prepTime: "3 min",
    serving: "300 ml Glass",
    desc: "Naturally sweet cold-pressed watermelon juice blended fresh with a hint of lime."
  },
  {
    id: 503,
    name: "Mosambi Juice",
    category: "beverages",
    subCategory: "juices",
    categoryLabel: "Beverages • Juices",
    price: 45,
    emoji: "🍊",
    thumbClass: "thumb-juices",
    tag: "No Preservatives",
    prepTime: "4 min",
    serving: "300 ml Glass",
    desc: "Freshly squeezed sweet lime juice bursting with citrus refreshment and natural vitamin C."
  },

  // Beverages — Milkshakes (3)
  {
    id: 504,
    name: "Chocolate Milkshake",
    category: "beverages",
    subCategory: "milkshakes",
    categoryLabel: "Beverages • Milkshakes",
    price: 70,
    emoji: "🥤",
    thumbClass: "thumb-milkshakes",
    tag: "Creamy",
    prepTime: "4 min",
    serving: "300 ml Glass",
    desc: "Thick chilled milk blended with rich cocoa syrup and a scoop of velvety vanilla ice cream."
  },
  {
    id: 505,
    name: "Oreo Milkshake",
    category: "beverages",
    subCategory: "milkshakes",
    categoryLabel: "Beverages • Milkshakes",
    price: 80,
    emoji: "🍪",
    thumbClass: "thumb-milkshakes",
    tag: "Student Fav",
    prepTime: "4 min",
    serving: "300 ml Glass",
    desc: "Crunchy Oreo cookies whipped into a thick, frosty shake topped with cookie crumble."
  },
  {
    id: 506,
    name: "Strawberry Milkshake",
    category: "beverages",
    subCategory: "milkshakes",
    categoryLabel: "Beverages • Milkshakes",
    price: 70,
    emoji: "🍓",
    thumbClass: "thumb-milkshakes",
    tag: "Sweet & Cool",
    prepTime: "4 min",
    serving: "300 ml Glass",
    desc: "Silky pink shake crafted with real strawberry crush, cold milk, and creamy ice cream."
  },

  // Beverages — Tea & Coffee (3)
  {
    id: 507,
    name: "South Indian Filter Coffee",
    category: "beverages",
    subCategory: "tea-coffee",
    categoryLabel: "Beverages • Tea & Coffee",
    price: 25,
    emoji: "☕",
    thumbClass: "thumb-tea-coffee",
    tag: "Signature Brew",
    prepTime: "3 min",
    serving: "Hot Davara Tumbler",
    desc: "Authentic frothy chicory-coffee decoction frothed with farm-fresh hot milk in classic style."
  },
  {
    id: 508,
    name: "Ginger Masala Tea",
    category: "beverages",
    subCategory: "tea-coffee",
    categoryLabel: "Beverages • Tea & Coffee",
    price: 20,
    emoji: "🫖",
    thumbClass: "thumb-tea-coffee",
    tag: "Kadak Chai",
    prepTime: "3 min",
    serving: "1 Hot Cup",
    desc: "Strong Assam tea simmered with crushed fresh ginger, cardamom pods, and creamy milk."
  },
  {
    id: 509,
    name: "Lemon Tea",
    category: "beverages",
    subCategory: "tea-coffee",
    categoryLabel: "Beverages • Tea & Coffee",
    price: 20,
    emoji: "🍵",
    thumbClass: "thumb-tea-coffee",
    tag: "Refreshing",
    prepTime: "3 min",
    serving: "1 Hot Cup",
    desc: "Light, aromatic black tea infused with freshly squeezed lemon juice and a touch of honey."
  }
];

/* ---------------------------------------------------------------------
   3. CORE JAVASCRIPT FUNCTIONS (Module 2 — Used across the live app)
   --------------------------------------------------------------------- */

// A. Function Declaration — calculates item subtotal
function calculateItemSubtotal(price, quantity) {
  return Number(price) * Number(quantity);
}

// B. Function Expression — calculates 5% GST
const calculateGST = function (amount) {
  return Number((amount * GST_RATE).toFixed(2));
};

// C. Arrow Function — calculates discount (10% when amount >= threshold)
const calculateDiscount = (amount, rate = DISCOUNT_RATE, enforceThreshold = true) => {
  if (enforceThreshold && amount < DISCOUNT_THRESHOLD) {
    return 0;
  }
  return Number((amount * rate).toFixed(2));
};

// Function WITHOUT Parameters (Welcome message)
function welcomeToCanteen() {
  return `Welcome to ${CANTEEN_NAME}! Freshly prepared South Indian tiffins, snacks, sweets & beverages.`;
}

// Function WITH Parameters (Logs an item addition)
function logCartSelection(itemName, quantity) {
  const msg = `Added ${quantity} × "${itemName}" to the ${CANTEEN_NAME} cart.`;
  console.log("[Function w/ Params]", msg);
  return msg;
}

// Function WITHOUT Return Value (Displays status toast/console notification)
function showOrderStatusMessage(statusText) {
  console.log("[No Return Fn] Status:", statusText);
  showToast(statusText, "success");
}

/* ---------------------------------------------------------------------
   4. UTILITY HELPERS
   --------------------------------------------------------------------- */
function formatINR(value) {
  return `₹${Number(value).toFixed(2)}`;
}

function escapeHTML(str) {
  const div = document.createElement("div");
  div.textContent = String(str ?? "");
  return div.innerHTML;
}

function timeStamp() {
  return new Date().toLocaleTimeString("en-IN", {
    hour12: false,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });
}

function appendConsoleLog(containerId, message, variant = "") {
  const box = document.getElementById(containerId);
  if (!box) return;
  const placeholder = box.querySelector(".console-placeholder");
  if (placeholder) placeholder.remove();

  const line = document.createElement("div");
  line.className = `log-line ${variant ? "log-" + variant : ""}`;
  line.innerHTML = `<span class="log-time">[${timeStamp()}]</span> ${escapeHTML(message)}`;
  box.appendChild(line);
  box.scrollTop = box.scrollHeight;
}

function showToast(message, variant = "info") {
  const container = document.getElementById("toastContainer");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = `toast toast-${variant}`;
  toast.textContent = message;
  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add("fade-out");
    setTimeout(() => toast.remove(), 260);
  }, 3000);
}

/* ---------------------------------------------------------------------
   5. IIFE — IMMEDIATELY INVOKED FUNCTION EXPRESSION (App Startup)
   --------------------------------------------------------------------- */
(function initTastyThindiApp() {
  const initMessage = `${CANTEEN_NAME} Application Initialized (GST: ${GST_RATE * 100}%, Payments: UPI & Cash)`;
  console.log("====================================================");
  console.log("  " + initMessage);
  console.log("  " + legacyCanteenTag);
  console.log("====================================================");

  const statusText = document.getElementById("iifeStatusText");
  if (statusText) {
    statusText.textContent = `IIFE Executed @ ${timeStamp()} — ${CANTEEN_NAME} ready!`;
  }

  const menuCountEl = document.getElementById("heroMenuCount");
  if (menuCountEl) {
    menuCountEl.textContent = String(FOOD_MENU.length);
  }
})();

/* ---------------------------------------------------------------------
   6. MODULE 4 — GLOBAL INLINE HANDLER (must be globally accessible)
   --------------------------------------------------------------------- */
function showInlineMessage() {
  const msg = `Inline onclick handler executed! Welcome to ${CANTEEN_NAME}.`;
  console.log("[Inline Handler]", msg);
  appendConsoleLog("triggerConsoleOutput", msg, "info");
  showToast("Inline event handler fired!", "info");
}

/* ---------------------------------------------------------------------
   7. MENU RENDERING, FILTERING & CART LOGIC
   --------------------------------------------------------------------- */
function getFilteredMenu() {
  return FOOD_MENU.filter((item) => {
    const matchesSearch =
      !searchTerm ||
      item.name.toLowerCase().includes(searchTerm) ||
      item.categoryLabel.toLowerCase().includes(searchTerm) ||
      item.desc.toLowerCase().includes(searchTerm) ||
      (item.subCategory && item.subCategory.toLowerCase().includes(searchTerm));

    let matchesCategory = true;
    if (activeFilter === "all") {
      matchesCategory = true;
    } else if (["juices", "milkshakes", "tea-coffee"].includes(activeFilter)) {
      matchesCategory = item.subCategory === activeFilter;
    } else {
      matchesCategory = item.category === activeFilter;
    }

    return matchesSearch && matchesCategory;
  });
}

function renderMenu() {
  const grid = document.getElementById("foodMenuGrid");
  const emptyState = document.getElementById("emptyMenuState");
  const countEl = document.getElementById("menuResultsCount");
  if (!grid) return;

  const items = getFilteredMenu();
  countEl.textContent = `Showing ${items.length} of ${FOOD_MENU.length} items`;

  if (items.length === 0) {
    grid.innerHTML = "";
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");
  grid.innerHTML = items
    .map((item) => {
      const cartItem = cart.find((c) => c.id === item.id);
      const qtyInCart = cartItem ? cartItem.qty : 0;
      const btnText = qtyInCart > 0 ? `Added (${qtyInCart}) +` : "Add to Cart";
      const btnClass = qtyInCart > 0 ? "btn-add-cart in-cart" : "btn-add-cart";

      return `
        <article class="food-card" data-item-id="${item.id}" tabindex="0" aria-label="${escapeHTML(item.name)} — ₹${item.price}">
          <div class="food-visual ${item.thumbClass}">
            <span class="veg-square card-veg-pos" title="Pure Vegetarian"></span>
            <span class="card-tag-pos">${escapeHTML(item.tag)}</span>
            <span class="card-emoji" aria-hidden="true">${item.emoji}</span>
          </div>
          <div class="food-body">
            <span class="food-cat-label">${escapeHTML(item.categoryLabel)}</span>
            <h4 class="food-title">${escapeHTML(item.name)}</h4>
            <p class="food-desc">${escapeHTML(item.desc)}</p>
            <div class="food-footer">
              <div class="food-price">
                ₹${item.price}
                <small>${escapeHTML(item.prepTime)}</small>
              </div>
              <button
                type="button"
                class="${btnClass}"
                id="add-btn-${item.id}"
                data-add-id="${item.id}"
              >${btnText}</button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  // Attach hover, dblclick, and add-to-cart listeners to each rendered card
  grid.querySelectorAll(".food-card").forEach((card) => {
    const id = Number(card.dataset.itemId);

    card.addEventListener("mouseover", function () {
      card.classList.add("card-highlight");
    });

    card.addEventListener("mouseout", function () {
      card.classList.remove("card-highlight");
    });

    card.addEventListener("dblclick", function (event) {
      if (event.target.closest(".btn-add-cart")) return;
      openItemDetailModal(id);
    });
  });

  grid.querySelectorAll("[data-add-id]").forEach((btn) => {
    btn.addEventListener("click", function (event) {
      event.stopPropagation();
      const id = Number(this.dataset.addId);
      addToCart(id, 1);
    });
  });
}

function addToCart(itemId, qtyToAdd = 1) {
  const item = FOOD_MENU.find((entry) => entry.id === itemId);
  if (!item) return;

  const existing = cart.find((c) => c.id === itemId);
  if (existing) {
    existing.qty += qtyToAdd;
  } else {
    cart.push({
      id: item.id,
      name: item.name,
      price: item.price,
      emoji: item.emoji,
      qty: qtyToAdd
    });
  }

  logCartSelection(item.name, qtyToAdd);
  updateCartUI();
  renderMenu();

  // Animate header cart badge
  const badge = document.getElementById("headerCartCount");
  if (badge) {
    badge.classList.remove("bump");
    void badge.offsetWidth;
    badge.classList.add("bump");
  }

  // Dispatch custom "itemAdded" event on the cart element (Module 4)
  const cartEl = document.getElementById("cart");
  if (cartEl) {
    cartEl.dispatchEvent(
      new CustomEvent("itemAdded", {
        detail: { item: item.name, price: item.price, qty: qtyToAdd }
      })
    );
  }

  showToast(`Added ${item.name} to cart`, "success");
}

function updateCartQuantity(itemId, newQty) {
  const qty = parseInt(newQty, 10);
  if (Number.isNaN(qty) || qty <= 0) {
    removeFromCart(itemId);
    return;
  }
  const target = cart.find((c) => c.id === itemId);
  if (!target) return;
  target.qty = Math.min(qty, 50);
  console.log(`[Change Event] Updated "${target.name}" quantity to ${target.qty}`);
  updateCartUI();
  renderMenu();
}

function removeFromCart(itemId) {
  const item = cart.find((c) => c.id === itemId);
  cart = cart.filter((c) => c.id !== itemId);
  if (item) {
    console.log(`[Cart] Removed "${item.name}"`);
    showToast(`Removed ${item.name}`, "warn");
  }
  updateCartUI();
  renderMenu();
}

function clearCart() {
  if (cart.length === 0) return;
  cart = [];
  updateCartUI();
  renderMenu();
  showToast("Cart cleared", "warn");
}

function computeTotals() {
  let subtotal = 0;
  let totalCount = 0;

  for (const item of cart) {
    subtotal += calculateItemSubtotal(item.price, item.qty);
    totalCount += item.qty;
  }

  const discount = calculateDiscount(subtotal, DISCOUNT_RATE, true);
  const taxableAmount = Math.max(0, subtotal - discount);
  const gst = calculateGST(taxableAmount);
  const finalTotal = Number((taxableAmount + gst).toFixed(2));

  return { subtotal, discount, taxableAmount, gst, finalTotal, totalCount };
}

function updateCartUI() {
  const listEl = document.getElementById("cartItemsList");
  const subEl = document.getElementById("cartSummarySub");
  const headerBadge = document.getElementById("headerCartCount");

  const { subtotal, discount, gst, finalTotal, totalCount } = computeTotals();

  if (headerBadge) headerBadge.textContent = String(totalCount);
  if (subEl) subEl.textContent = `${totalCount} ${totalCount === 1 ? "item" : "items"} selected`;

  if (cart.length === 0) {
    listEl.innerHTML = `
      <div class="cart-empty" id="cartEmptyState">
        <div class="cart-empty-icon">🛒</div>
        <p>Your Tasty Thindi tray is empty.</p>
        <span>Add your favorite tiffins, snacks, sweets or drinks to begin!</span>
      </div>
    `;
  } else {
    listEl.innerHTML = cart
      .map((item) => {
        const lineSubtotal = calculateItemSubtotal(item.price, item.qty);
        return `
          <div class="cart-item-row" data-cart-id="${item.id}">
            <div class="cart-item-top">
              <div>
                <div class="cart-item-title">
                  <span class="veg-square"></span>
                  <span>${escapeHTML(item.name)}</span>
                </div>
                <div class="cart-item-unit">₹${item.price} each</div>
              </div>
              <button type="button" class="btn-remove-item" data-remove-id="${item.id}" aria-label="Remove ${escapeHTML(item.name)}">&times;</button>
            </div>
            <div class="cart-item-bottom">
              <div class="qty-control">
                <button type="button" class="qty-btn" data-dec-id="${item.id}" aria-label="Decrease quantity">−</button>
                <input
                  type="number"
                  class="qty-input"
                  min="1"
                  max="50"
                  value="${item.qty}"
                  data-qty-id="${item.id}"
                  aria-label="Quantity for ${escapeHTML(item.name)}"
                />
                <button type="button" class="qty-btn" data-inc-id="${item.id}" aria-label="Increase quantity">+</button>
              </div>
              <strong class="cart-item-subtotal">${formatINR(lineSubtotal)}</strong>
            </div>
          </div>
        `;
      })
      .join("");

    // Bind cart row controls
    listEl.querySelectorAll("[data-remove-id]").forEach((btn) => {
      btn.addEventListener("click", () => removeFromCart(Number(btn.dataset.removeId)));
    });
    listEl.querySelectorAll("[data-dec-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = Number(btn.dataset.decId);
        const target = cart.find((c) => c.id === id);
        if (target) updateCartQuantity(id, target.qty - 1);
      });
    });
    listEl.querySelectorAll("[data-inc-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = Number(btn.dataset.incId);
        const target = cart.find((c) => c.id === id);
        if (target) updateCartQuantity(id, target.qty + 1);
      });
    });
    // Form change event for direct quantity edits
    listEl.querySelectorAll("[data-qty-id]").forEach((input) => {
      input.addEventListener("change", function () {
        updateCartQuantity(Number(this.dataset.qtyId), this.value);
      });
    });
  }

  // Discount progress banner
  const banner = document.getElementById("discountBanner");
  const bannerText = document.getElementById("discountBannerText");
  const fill = document.getElementById("discountProgressFill");
  const pct = Math.min(100, (subtotal / DISCOUNT_THRESHOLD) * 100);
  if (fill) fill.style.width = `${pct}%`;

  if (subtotal >= DISCOUNT_THRESHOLD) {
    banner.classList.add("unlocked");
    bannerText.innerHTML = `🎉 <strong>10% Student Discount unlocked!</strong> You saved ${formatINR(discount)}.`;
  } else {
    banner.classList.remove("unlocked");
    const needed = DISCOUNT_THRESHOLD - subtotal;
    bannerText.innerHTML = `Add <strong>${formatINR(needed)}</strong> more to unlock <strong>10% Student Discount</strong>!`;
  }

  // Bill summary & payment amount sync
  document.getElementById("billSubtotal").textContent = formatINR(subtotal);
  document.getElementById("billDiscount").textContent = `-${formatINR(discount)}`;
  document.getElementById("billGst").textContent = formatINR(gst);
  document.getElementById("billFinalTotal").textContent = formatINR(finalTotal);
  document.getElementById("placeOrderAmount").textContent = formatINR(finalTotal);
  document.getElementById("upiAmountText").textContent = formatINR(finalTotal);
  document.getElementById("cashAmountText").textContent = formatINR(finalTotal);
}

/* ---------------------------------------------------------------------
   8. FILTERING & SEARCH CONTROLS
   --------------------------------------------------------------------- */
function setCategoryFilter(filterKey) {
  activeFilter = filterKey;

  // Update main filter tabs
  const mainKey = ["juices", "milkshakes", "tea-coffee"].includes(filterKey)
    ? "beverages"
    : filterKey;

  document.querySelectorAll("#filterTabs .filter-tab").forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.filter === mainKey);
  });

  // Show/hide beverage sub-tabs
  const subBar = document.getElementById("beverageSubTabs");
  if (mainKey === "beverages") {
    subBar.classList.remove("hidden");
    document.querySelectorAll("#beverageSubTabs .sub-tab").forEach((sub) => {
      sub.classList.toggle("active", sub.dataset.sub === filterKey);
    });
  } else {
    subBar.classList.add("hidden");
  }

  // Sync dropdown
  const selectEl = document.getElementById("categorySelect");
  if (selectEl && selectEl.value !== filterKey) {
    selectEl.value = filterKey;
  }

  renderMenu();
}

/* ---------------------------------------------------------------------
   9. MODALS (Item Detail via dblclick + Order Receipt)
   --------------------------------------------------------------------- */
function openItemDetailModal(itemId) {
  const item = FOOD_MENU.find((entry) => entry.id === itemId);
  if (!item) return;

  activeModalItemId = itemId;
  const visual = document.getElementById("modalItemVisual");
  visual.className = `modal-visual ${item.thumbClass}`;
  visual.innerHTML = `<span class="card-emoji">${item.emoji}</span>`;

  document.getElementById("modalItemCategory").textContent = item.categoryLabel;
  document.getElementById("modalItemTitle").textContent = item.name;
  document.getElementById("modalItemDesc").textContent = item.desc;
  document.getElementById("modalItemPrice").textContent = `₹${item.price}`;
  document.getElementById("modalItemPrep").textContent = item.prepTime;
  document.getElementById("modalItemServing").textContent = item.serving;

  document.getElementById("itemDetailModal").classList.remove("hidden");
  console.log(`[dblclick Event] Opened details for "${item.name}"`);
}

function closeItemDetailModal() {
  document.getElementById("itemDetailModal").classList.add("hidden");
  activeModalItemId = null;
}

function openReceiptModal(orderData) {
  document.getElementById("receiptToken").textContent = `#TT-${orderData.orderId}`;
  document.getElementById("receiptSubtitle").textContent =
    orderData.paymentMethod === "UPI"
      ? "UPI payment selected — your order is queued at Tasty Thindi!"
      : "Please pay cash at the counter when collecting your token order.";

  document.getElementById("receiptDetails").innerHTML = `
    <div class="receipt-line"><span>Canteen</span><strong>${escapeHTML(CANTEEN_NAME)}</strong></div>
    <div class="receipt-line"><span>Customer</span><strong>${escapeHTML(orderData.customerName)}</strong></div>
    ${orderData.note ? `<div class="receipt-line"><span>Table / Roll No</span><strong>${escapeHTML(orderData.note)}</strong></div>` : ""}
    <div class="receipt-line"><span>Payment Method</span><strong>${escapeHTML(orderData.paymentMethod)}</strong></div>
    ${orderData.upiRef ? `<div class="receipt-line"><span>UPI Ref ID</span><strong>${escapeHTML(orderData.upiRef)}</strong></div>` : ""}
    <div class="receipt-line"><span>Time</span><strong>${escapeHTML(orderData.timestamp)}</strong></div>
  `;

  const itemsHtml = orderData.items
    .map(
      (i) =>
        `<div class="receipt-line"><span>${escapeHTML(i.name)} × ${i.qty}</span><span>${formatINR(i.price * i.qty)}</span></div>`
    )
    .join("");

  document.getElementById("receiptItems").innerHTML = `
    ${itemsHtml}
    <div class="receipt-line"><span>Subtotal</span><span>${formatINR(orderData.subtotal)}</span></div>
    <div class="receipt-line"><span>Student Discount (10%)</span><span>-${formatINR(orderData.discount)}</span></div>
    <div class="receipt-line"><span>GST (5%)</span><span>${formatINR(orderData.gst)}</span></div>
    <div class="receipt-line bold"><span>Total Payable</span><span>${formatINR(orderData.finalTotal)}</span></div>
  `;

  document.getElementById("receiptModal").classList.remove("hidden");
}

function closeReceiptModal() {
  document.getElementById("receiptModal").classList.add("hidden");
}

/* ---------------------------------------------------------------------
   10. CUSTOMER NAME SYNC (used by Module 5 prompt() & Checkout)
   --------------------------------------------------------------------- */
function setCustomerNameEverywhere(name) {
  customerName = name.trim();
  const displayEl = document.getElementById("displayCustomerName");
  const orderInput = document.getElementById("orderCustomerName");
  const lastPopup = document.getElementById("displayLastPopup");

  if (displayEl) {
    displayEl.textContent = customerName || "Not provided yet";
  }
  if (orderInput && customerName) {
    orderInput.value = customerName;
    orderInput.classList.remove("input-invalid");
    orderInput.classList.add("input-valid");
  }
  if (lastPopup) {
    lastPopup.textContent = customerName ? `prompt() → "${customerName}"` : "prompt() cancelled";
  }
}

/* ---------------------------------------------------------------------
   11. DOM READY — BIND ALL MODULES & INTERACTIONS
   --------------------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", function () {
  // Update Window/Document telemetry
  const domReadyEl = document.getElementById("domReadyStatus");
  if (domReadyEl) domReadyEl.textContent = `Ready (${timeStamp()})`;

  const updateViewport = () => {
    const vp = document.getElementById("viewportSizeText");
    if (vp) vp.textContent = `${window.innerWidth} × ${window.innerHeight} px`;
  };
  updateViewport();

  // Render initial menu & cart
  renderMenu();
  updateCartUI();

  // Mobile Nav Drawer
  const navToggle = document.getElementById("navToggle");
  const mainNav = document.getElementById("mainNav");
  navToggle.addEventListener("click", function () {
    const isOpen = mainNav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
  mainNav.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Active Nav Highlight + Sticky Header + Back to Top (scroll event)
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".main-nav .nav-link");
  const siteHeader = document.getElementById("siteHeader");
  const backToTopBtn = document.getElementById("backToTopBtn");
  const scrollYEl = document.getElementById("scrollYText");

  window.addEventListener("scroll", function () {
    const y = Math.round(window.scrollY);
    if (scrollYEl) scrollYEl.textContent = `${y} px`;
    siteHeader.classList.toggle("scrolled", y > 16);
    backToTopBtn.classList.toggle("visible", y > 400);

    let currentId = "home";
    sections.forEach((sec) => {
      const top = sec.offsetTop - 130;
      if (y >= top) currentId = sec.id;
    });
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
    });
  });

  window.addEventListener("resize", updateViewport);

  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* -------------------------------------------------------------------
     MODULE 1: VARIABLES & SCOPE
     ------------------------------------------------------------------- */
  document.getElementById("exploreScopeBtn").addEventListener("click", function () {
    const itemName = document.getElementById("varFoodInput").value.trim() || "Masala Dosa";
    const price = Number(document.getElementById("varPriceInput").value) || 60;
    const qty = Number(document.getElementById("varQtyInput").value) || 2;

    console.group("Module 1 — Variables & Scope Exploration");

    // Global scope
    appendConsoleLog("varConsoleOutput", `[Global Scope] const CANTEEN_NAME = "${CANTEEN_NAME}", const GST_RATE = ${GST_RATE * 100}%`, "info");
    console.log("Global:", { CANTEEN_NAME, GST_RATE });

    // Function scope
    function calculateTempBill() {
      let tempBill = price * qty;
      return `[Function Scope] let tempBill = ${qty} × ₹${price} (${itemName}) = ₹${tempBill}`;
    }
    const fnMsg = calculateTempBill();
    appendConsoleLog("varConsoleOutput", fnMsg, "success");
    console.log(fnMsg);

    // Block scope
    if (true) {
      let blockDiscount = 20;
      const blockGst = 5;
      const blockMsg = `[Block Scope] Inside if{} → let discount = ₹${blockDiscount}, const gst = ${blockGst}% (not accessible outside {})`;
      appendConsoleLog("varConsoleOutput", blockMsg, "warn");
      console.log(blockMsg);
    }

    // Lexical scope (nested functions)
    function outerCart() {
      let cartTotal = price * qty;
      function innerDisplayTotal() {
        return `[Lexical Scope] Inner function accessed outer cartTotal = ₹${cartTotal}`;
      }
      return innerDisplayTotal();
    }
    const lexMsg = outerCart();
    appendConsoleLog("varConsoleOutput", lexMsg, "event");
    console.log(lexMsg);

    console.groupEnd();
    showToast("Variable scope executed! Check Console too.", "success");
  });

  document.getElementById("demoVarLetConstBtn").addEventListener("click", function () {
    var v = "Idli";
    var v = "Dosa"; // Redeclaration allowed with var
    let count = 1;
    count = 3; // Reassignment allowed with let
    const fixedTax = 5;

    let constError = "";
    try {
      // Simulate const immutability safely
      const locked = { canteen: CANTEEN_NAME };
      Object.freeze(locked);
      constError = "const cannot be reassigned (throws TypeError in strict mode)";
    } catch (err) {
      constError = err.message;
    }

    appendConsoleLog("varConsoleOutput", `var: redeclared & reassigned → "${v}" (function-scoped)`, "info");
    appendConsoleLog("varConsoleOutput", `let: reassigned 1 → ${count} (block-scoped, no same-scope redeclare)`, "success");
    appendConsoleLog("varConsoleOutput", `const: fixedTax = ${fixedTax}% — ${constError}`, "warn");
    console.log("[var/let/const Demo]", { v, count, fixedTax });
  });

  document.getElementById("clearVarConsoleBtn").addEventListener("click", function () {
    document.getElementById("varConsoleOutput").innerHTML =
      '<div class="console-placeholder">Console cleared. Run a demo above...</div>';
  });

  /* -------------------------------------------------------------------
     MODULE 2: FUNCTIONS
     ------------------------------------------------------------------- */
  const getFnInputs = () => ({
    price: Number(document.getElementById("fnPriceInput").value) || 60,
    qty: Number(document.getElementById("fnQtyInput").value) || 3,
    pct: (Number(document.getElementById("fnDiscountPct").value) || 10) / 100
  });

  document.getElementById("btnFnDeclaration").addEventListener("click", function () {
    const { price, qty } = getFnInputs();
    const total = calculateItemSubtotal(price, qty);
    const msg = `[Function Declaration] calculateItemSubtotal(${price}, ${qty}) → ${formatINR(total)}`;
    console.log(msg);
    appendConsoleLog("fnConsoleOutput", msg, "success");
  });

  document.getElementById("btnFnExpression").addEventListener("click", function () {
    const { price, qty } = getFnInputs();
    const subtotal = calculateItemSubtotal(price, qty);
    const gst = calculateGST(subtotal);
    const msg = `[Function Expression] calculateGST(${formatINR(subtotal)}) → ${formatINR(gst)} (at 5%)`;
    console.log(msg);
    appendConsoleLog("fnConsoleOutput", msg, "info");
  });

  document.getElementById("btnFnArrow").addEventListener("click", function () {
    const { price, qty, pct } = getFnInputs();
    const subtotal = calculateItemSubtotal(price, qty);
    const disc = calculateDiscount(subtotal, pct, false);
    const msg = `[Arrow Function] calculateDiscount(${formatINR(subtotal)}, ${(pct * 100).toFixed(0)}%) → ${formatINR(disc)}`;
    console.log(msg);
    appendConsoleLog("fnConsoleOutput", msg, "warn");
  });

  // Anonymous Function callback demo
  document.getElementById("btnFnAnonymous").addEventListener("click", function () {
    const runAnon = function (callback) {
      return callback("Order button callback executed via Anonymous Function!");
    };
    const result = runAnon(function (text) {
      return `[Anonymous Function] ${text}`;
    });
    console.log(result);
    appendConsoleLog("fnConsoleOutput", result, "event");
  });

  // IIFE demo (executes immediately when button triggers a fresh IIFE)
  document.getElementById("btnFnIIFE").addEventListener("click", function () {
    const output = (function (name) {
      return `[IIFE] Executed immediately for "${name}" at ${timeStamp()}`;
    })(CANTEEN_NAME);
    console.log(output);
    appendConsoleLog("fnConsoleOutput", output, "success");
  });

  document.getElementById("btnWithParams").addEventListener("click", function () {
    const { qty } = getFnInputs();
    const msg = logCartSelection("Ghee Roast Dosa", qty);
    appendConsoleLog("fnConsoleOutput", `[With Parameters] ${msg}`, "info");
  });

  document.getElementById("btnWithoutParams").addEventListener("click", function () {
    const msg = welcomeToCanteen();
    console.log("[Without Parameters]", msg);
    appendConsoleLog("fnConsoleOutput", `[Without Parameters] ${msg}`, "info");
  });

  document.getElementById("btnWithReturn").addEventListener("click", function () {
    const { price, qty } = getFnInputs();
    const bill = calculateItemSubtotal(price, qty);
    const msg = `[With Return Value] Returned ₹${bill.toFixed(2)} to caller.`;
    console.log(msg);
    appendConsoleLog("fnConsoleOutput", msg, "success");
  });

  document.getElementById("btnWithoutReturn").addEventListener("click", function () {
    showOrderStatusMessage("Void function executed — toast displayed (returns undefined).");
    appendConsoleLog("fnConsoleOutput", "[Without Return Value] Return value === undefined", "warn");
  });

  /* -------------------------------------------------------------------
     MODULE 3: EVENTS (Mouse, Keyboard, Form, Window/Document)
     ------------------------------------------------------------------- */
  const mousePad = document.getElementById("mouseEventPad");
  const mouseStateEl = document.getElementById("mouseStateText");
  const mouseCoordsEl = document.getElementById("mouseCoordsText");

  const setMouseState = (label) => {
    mouseStateEl.textContent = label;
    console.log(`[Mouse Event] ${label}`);
  };

  mousePad.addEventListener("click", () => setMouseState("click"));
  mousePad.addEventListener("dblclick", () => {
    setMouseState("dblclick");
    showToast("Double-click detected on Mouse Pad!", "info");
  });
  mousePad.addEventListener("mouseover", () => {
    mousePad.classList.add("hovered");
    setMouseState("mouseover");
  });
  mousePad.addEventListener("mouseout", () => {
    mousePad.classList.remove("hovered", "pressed");
    setMouseState("mouseout");
  });
  mousePad.addEventListener("mousedown", () => {
    mousePad.classList.add("pressed");
    setMouseState("mousedown");
  });
  mousePad.addEventListener("mouseup", () => {
    mousePad.classList.remove("pressed");
    setMouseState("mouseup");
  });
  mousePad.addEventListener("mousemove", (e) => {
    const rect = mousePad.getBoundingClientRect();
    const x = Math.round(e.clientX - rect.left);
    const y = Math.round(e.clientY - rect.top);
    mouseCoordsEl.textContent = `x: ${x}, y: ${y}`;
  });

  // Keyboard Events
  const keyInput = document.getElementById("keyboardTestInput");
  const keyCap = document.getElementById("lastKeyCap");
  const keyEventEl = document.getElementById("lastKeyEvent");
  const keyCodeEl = document.getElementById("lastKeyCode");
  const keyCountEl = document.getElementById("keyPressCount");

  const updateKeyDisplay = (eventName, e) => {
    const label = e.key === " " ? "Space" : e.key;
    keyCap.textContent = label.length > 5 ? label.slice(0, 5) : label;
    keyEventEl.textContent = eventName;
    keyCodeEl.textContent = e.code;
    if (eventName === "keydown") {
      keyPressCount += 1;
      keyCountEl.textContent = String(keyPressCount);
      keyCap.classList.add("active");
    } else {
      keyCap.classList.remove("active");
    }
  };

  keyInput.addEventListener("keydown", (e) => {
    updateKeyDisplay("keydown", e);
    console.log(`[Keyboard] keydown → "${e.key}"`);
  });
  keyInput.addEventListener("keyup", (e) => updateKeyDisplay("keyup", e));

  document.addEventListener("keydown", (e) => {
    const tag = document.activeElement?.tagName;
    if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA") return;
    updateKeyDisplay("keydown", e);
  });

  // Form Events Demo
  const demoForm = document.getElementById("demoOrderForm");
  const demoCustomer = document.getElementById("demoCustomerInput");
  const demoHint = document.getElementById("demoNameHint");
  const demoSelect = document.getElementById("demoCategorySelect");
  const formStatus = document.getElementById("formEventStatus");

  demoCustomer.addEventListener("focus", function () {
    this.classList.add("input-focused");
    demoHint.textContent = "Field focused! Type your name.";
    demoHint.className = "field-hint";
    formStatus.textContent = "Latest form event: focus";
  });

  demoCustomer.addEventListener("input", function () {
    formStatus.textContent = `Latest form event: input ("${this.value}")`;
  });

  demoCustomer.addEventListener("blur", function () {
    this.classList.remove("input-focused");
    if (this.value.trim().length < 2) {
      this.classList.add("input-invalid");
      this.classList.remove("input-valid");
      demoHint.textContent = "Please enter at least 2 characters.";
      demoHint.className = "field-hint error";
    } else {
      this.classList.remove("input-invalid");
      this.classList.add("input-valid");
      demoHint.textContent = "Looks good!";
      demoHint.className = "field-hint success";
    }
    formStatus.textContent = "Latest form event: blur (validated)";
  });

  demoSelect.addEventListener("change", function () {
    formStatus.textContent = `Latest form event: change → ${this.value}`;
    console.log(`[Form change] Category selected: ${this.value}`);
  });

  demoForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const name = demoCustomer.value.trim() || "Student";
    formStatus.textContent = `Latest form event: submit (${name} likes ${demoSelect.value})`;
    showToast(`Preference saved for ${name}: ${demoSelect.value}`, "success");
  });

  // Module 3 Quick Test Buttons
  document.getElementById("testMouseEventsBtn").addEventListener("click", () => {
    mousePad.scrollIntoView({ behavior: "smooth", block: "center" });
    mousePad.classList.add("hovered");
    setMouseState("click (button test)");
    setTimeout(() => mousePad.classList.remove("hovered"), 900);
    showToast("Hover, click & double-click the Mouse Pad!", "info");
  });

  document.getElementById("testKeyboardEventsBtn").addEventListener("click", () => {
    keyInput.focus();
    keyInput.scrollIntoView({ behavior: "smooth", block: "center" });
    showToast("Start typing to inspect keydown / keyup events!", "info");
  });

  document.getElementById("testFormEventsBtn").addEventListener("click", () => {
    demoCustomer.focus();
    demoCustomer.scrollIntoView({ behavior: "smooth", block: "center" });
    showToast("Test focus, input, change, blur & submit events!", "info");
  });

  /* -------------------------------------------------------------------
     MODULE 4: EVENT TRIGGERS & HANDLING
     ------------------------------------------------------------------- */
  // B. DOM Event Property
  document.getElementById("domPropBtn").onclick = function () {
    const msg = "[DOM Event Property] Assigned via element.onclick = function() {}";
    console.log(msg);
    appendConsoleLog("triggerConsoleOutput", msg, "info");
    showToast("DOM .onclick property triggered!", "info");
  };

  // C & D. addEventListener() / removeEventListener()
  const listenerTargetBtn = document.getElementById("listenerTargetBtn");
  const removeListenerBtn = document.getElementById("removeListenerBtn");
  const listenerStateBadge = document.getElementById("listenerStateBadge");

  function handleReusableClick() {
    const msg = `[addEventListener] Active handler fired on #listenerTargetBtn @ ${timeStamp()}`;
    console.log(msg);
    appendConsoleLog("triggerConsoleOutput", msg, "success");
    showToast("Attached listener executed!", "success");
  }

  listenerTargetBtn.addEventListener("click", handleReusableClick);

  removeListenerBtn.addEventListener("click", function () {
    if (listenerActive) {
      listenerTargetBtn.removeEventListener("click", handleReusableClick);
      listenerActive = false;
      listenerStateBadge.textContent = "Removed";
      listenerStateBadge.className = "badge-no";
      removeListenerBtn.textContent = "Re-attach Listener";
      appendConsoleLog("triggerConsoleOutput", "[removeEventListener] Handler detached from Test Listener.", "warn");
      showToast("Event listener removed!", "warn");
    } else {
      listenerTargetBtn.addEventListener("click", handleReusableClick);
      listenerActive = true;
      listenerStateBadge.textContent = "Active";
      listenerStateBadge.className = "badge-yes";
      removeListenerBtn.textContent = "Remove Event Listener";
      appendConsoleLog("triggerConsoleOutput", "[addEventListener] Handler re-attached to Test Listener.", "success");
      showToast("Event listener re-attached!", "success");
    }
  });

  // Listen for custom "itemAdded" on cart element
  const cartEl = document.getElementById("cart");
  cartEl.addEventListener("itemAdded", function (event) {
    const detail = event.detail || { item: "Cart Item", qty: 1 };
    const msg = `[dispatchEvent: itemAdded] Cart notified → ${detail.item} (qty: ${detail.qty})`;
    console.log(msg);
    appendConsoleLog("triggerConsoleOutput", msg, "event");
  });

  // Listen for document-level CustomEvent "orderPlaced"
  document.addEventListener("orderPlaced", function (event) {
    const d = event.detail || {};
    const msg = `[CustomEvent: orderPlaced] Order #TT-${d.orderId} | ${d.customerName || "Guest"} | ${d.paymentMethod || "UPI"} | Status: ${d.status}`;
    console.log(msg, d);
    appendConsoleLog("triggerConsoleOutput", msg, "event");
  });

  // Programmatic .click() — clicks the real Masala Dosa "Add to Cart" button
  document.getElementById("autoAddCartBtn").addEventListener("click", function () {
    const dosaBtn = document.getElementById("add-btn-102");
    if (dosaBtn) {
      appendConsoleLog("triggerConsoleOutput", "[click()] Programmatically invoking add-btn-102.click() (Masala Dosa)", "info");
      dosaBtn.click();
    } else {
      // If filtered out, directly reset filter briefly so button exists, then click
      setCategoryFilter("all");
      const freshBtn = document.getElementById("add-btn-102");
      if (freshBtn) {
        appendConsoleLog("triggerConsoleOutput", "[click()] Reset filter & invoked add-btn-102.click() (Masala Dosa)", "info");
        freshBtn.click();
      }
    }
  });

  // dispatchEvent() button
  document.getElementById("triggerEventBtn").addEventListener("click", function () {
    const evt = new CustomEvent("itemAdded", {
      detail: { item: "Filter Coffee (Simulated)", qty: 1 }
    });
    cartEl.dispatchEvent(evt);
    showToast("Dispatched 'itemAdded' event on #cart!", "event");
  });

  // Generate CustomEvent("orderPlaced") button
  document.getElementById("customEventBtn").addEventListener("click", function () {
    const sampleOrder = new CustomEvent("orderPlaced", {
      detail: {
        orderId: orderCounter,
        customerName: customerName || "Campus Student",
        paymentMethod: "UPI",
        status: "Demo Dispatched"
      }
    });
    document.dispatchEvent(sampleOrder);
    showToast("Generated CustomEvent('orderPlaced')!", "event");
  });

  /* -------------------------------------------------------------------
     MODULE 5: POPUP BOXES (alert, confirm, prompt)
     ------------------------------------------------------------------- */
  document.getElementById("btnAlertBox").addEventListener("click", function () {
    const msg = `Welcome to ${CANTEEN_NAME}! Order placed successfully!`;
    alert(msg);
    document.getElementById("displayLastPopup").textContent = "alert() displayed";
    console.log("[alert()]", msg);
  });

  document.getElementById("btnConfirmOrder").addEventListener("click", function () {
    const confirmed = confirm(`Do you want to confirm your order at ${CANTEEN_NAME}?`);
    document.getElementById("displayConfirmResult").textContent = confirmed ? "true (Confirmed)" : "false (Cancelled)";
    document.getElementById("displayLastPopup").textContent = `confirm() → ${confirmed}`;
    console.log("[confirm()]", confirmed);
    showToast(confirmed ? "Order confirmed!" : "Order cancelled.", confirmed ? "success" : "warn");
  });

  const handlePromptCustomerName = () => {
    const entered = prompt("Enter your name for Tasty Thindi order:", customerName || "");
    if (entered !== null && entered.trim() !== "") {
      setCustomerNameEverywhere(entered);
      showToast(`Hello, ${entered.trim()}!`, "success");
      console.log("[prompt()]", entered.trim());
    } else {
      document.getElementById("displayLastPopup").textContent = "prompt() cancelled / empty";
      console.log("[prompt()] Cancelled or empty");
    }
  };

  document.getElementById("btnPromptName").addEventListener("click", handlePromptCustomerName);
  document.getElementById("syncPromptNameBtn").addEventListener("click", handlePromptCustomerName);

  /* -------------------------------------------------------------------
     MENU SEARCH, FILTER & CATEGORY EVENTS
     ------------------------------------------------------------------- */
  const searchInput = document.getElementById("menuSearchInput");
  searchInput.addEventListener("input", function () {
    searchTerm = this.value.trim().toLowerCase();
    renderMenu();
  });
  searchInput.addEventListener("keyup", function () {
    searchTerm = this.value.trim().toLowerCase();
    console.log(`[keyup Search] Query: "${searchTerm}"`);
  });

  document.getElementById("categorySelect").addEventListener("change", function () {
    setCategoryFilter(this.value);
  });

  document.querySelectorAll("#filterTabs .filter-tab").forEach((tab) => {
    tab.addEventListener("click", function () {
      setCategoryFilter(this.dataset.filter);
    });
  });

  document.querySelectorAll("#beverageSubTabs .sub-tab").forEach((sub) => {
    sub.addEventListener("click", function () {
      setCategoryFilter(this.dataset.sub);
    });
  });

  document.getElementById("resetMenuFilterBtn").addEventListener("click", function () {
    searchInput.value = "";
    searchTerm = "";
    setCategoryFilter("all");
  });

  document.getElementById("clearCartBtn").addEventListener("click", clearCart);

  /* -------------------------------------------------------------------
     PAYMENT OPTIONS (ONLY UPI & CASH)
     ------------------------------------------------------------------- */
  const payCards = document.querySelectorAll(".payment-card");
  const upiDetailsBox = document.getElementById("upiDetailsBox");
  const cashDetailsBox = document.getElementById("cashDetailsBox");

  document.querySelectorAll('input[name="paymentMethod"]').forEach((radio) => {
    radio.addEventListener("change", function () {
      const method = this.value;
      payCards.forEach((card) => card.classList.remove("active"));
      this.closest(".payment-card").classList.add("active");

      if (method === "UPI") {
        upiDetailsBox.classList.remove("hidden");
        cashDetailsBox.classList.add("hidden");
      } else {
        upiDetailsBox.classList.add("hidden");
        cashDetailsBox.classList.remove("hidden");
      }
      console.log(`[Payment] Selected: ${method}`);
    });
  });

  document.getElementById("copyUpiBtn").addEventListener("click", function () {
    const btn = this;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(UPI_ID).catch(() => {});
    }
    btn.textContent = "Copied!";
    showToast(`Copied UPI ID: ${UPI_ID}`, "success");
    setTimeout(() => {
      btn.textContent = "Copy";
    }, 1500);
  });

  /* -------------------------------------------------------------------
     CHECKOUT FORM (focus, blur, submit + prompt/confirm/alert)
     ------------------------------------------------------------------- */
  const orderNameInput = document.getElementById("orderCustomerName");
  const orderNameHint = document.getElementById("orderNameHint");

  orderNameInput.addEventListener("focus", function () {
    this.classList.add("input-focused");
  });
  orderNameInput.addEventListener("blur", function () {
    this.classList.remove("input-focused");
    if (this.value.trim().length > 0) {
      setCustomerNameEverywhere(this.value);
      orderNameHint.textContent = "";
    }
  });

  document.getElementById("checkoutForm").addEventListener("submit", function (e) {
    e.preventDefault();

    if (cart.length === 0) {
      alert("Your Tasty Thindi cart is empty! Please add at least one item before placing an order.");
      return;
    }

    // Collect customer name via input or prompt()
    let nameVal = orderNameInput.value.trim();
    if (!nameVal) {
      const prompted = prompt("Please enter your name to place the Tasty Thindi order:", customerName || "");
      if (!prompted || !prompted.trim()) {
        orderNameInput.classList.add("input-invalid");
        orderNameHint.textContent = "Customer name is required to place an order.";
        orderNameHint.className = "field-hint error";
        orderNameInput.focus();
        return;
      }
      nameVal = prompted.trim();
      setCustomerNameEverywhere(nameVal);
    }

    const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked')?.value || "UPI";
    const note = document.getElementById("orderNoteInput").value.trim();
    const upiRef = paymentMethod === "UPI" ? document.getElementById("upiRefInput").value.trim() : "";
    const totals = computeTotals();

    // Confirm popup before processing order
    const confirmed = confirm(
      `Confirm your ${CANTEEN_NAME} Order?\n\n` +
      `Customer: ${nameVal}\n` +
      `Items: ${totals.totalCount}\n` +
      `Payment Method: ${paymentMethod}\n` +
      `Final Payable: ${formatINR(totals.finalTotal)}`
    );

    document.getElementById("displayConfirmResult").textContent = confirmed ? "true (Confirmed)" : "false (Cancelled)";
    if (!confirmed) {
      showToast("Order cancelled by user.", "warn");
      return;
    }

    // Build order record
    const orderData = {
      orderId: orderCounter,
      customerName: nameVal,
      note,
      paymentMethod,
      upiRef,
      timestamp: new Date().toLocaleString("en-IN"),
      items: cart.map((i) => ({ ...i })),
      ...totals
    };

    orderCounter += 1;
    ordersPlaced += 1;
    document.getElementById("ordersPlacedCount").textContent = String(ordersPlaced);

    // Dispatch CustomEvent("orderPlaced")
    document.dispatchEvent(
      new CustomEvent("orderPlaced", {
        detail: {
          orderId: orderData.orderId,
          customerName: orderData.customerName,
          paymentMethod: orderData.paymentMethod,
          total: orderData.finalTotal,
          status: "Success"
        }
      })
    );

    // Alert success popup
    alert(
      `Order #TT-${orderData.orderId} placed successfully!\n` +
      `Thank you, ${orderData.customerName}.\n` +
      `Payment: ${orderData.paymentMethod} | Total: ${formatINR(orderData.finalTotal)}`
    );

    showOrderStatusMessage(`Order #TT-${orderData.orderId} confirmed (${orderData.paymentMethod})!`);
    openReceiptModal(orderData);

    // Reset cart & UPI ref for next order
    cart = [];
    document.getElementById("upiRefInput").value = "";
    updateCartUI();
    renderMenu();
  });

  /* -------------------------------------------------------------------
     MODALS CLOSE & ACTION HANDLERS
     ------------------------------------------------------------------- */
  document.getElementById("closeItemModalBtn").addEventListener("click", closeItemDetailModal);
  document.getElementById("itemDetailModal").addEventListener("click", function (e) {
    if (e.target === this) closeItemDetailModal();
  });
  document.getElementById("modalAddToCartBtn").addEventListener("click", function () {
    if (activeModalItemId !== null) {
      addToCart(activeModalItemId, 1);
      closeItemDetailModal();
    }
  });

  document.getElementById("closeReceiptModalBtn").addEventListener("click", closeReceiptModal);
  document.getElementById("doneReceiptBtn").addEventListener("click", closeReceiptModal);
  document.getElementById("receiptModal").addEventListener("click", function (e) {
    if (e.target === this) closeReceiptModal();
  });
  document.getElementById("printReceiptBtn").addEventListener("click", () => window.print());

  // Close modals on Escape key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeItemDetailModal();
      closeReceiptModal();
    }
  });
});

/* Window load event (Module 3 — Window Events) */
window.addEventListener("load", function () {
  const winLoadEl = document.getElementById("winLoadStatus");
  if (winLoadEl) winLoadEl.textContent = `Loaded (${timeStamp()})`;
  console.log(`[Window Event] load completed for ${CANTEEN_NAME}`);
});
