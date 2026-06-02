const menuItems = [
  {
    id: "classic",
    name: "The Classic Burger",
    category: "burgers",
    price: 12.99,
    old: 15.99,
    rating: 4.9,
    reviews: 247,
    prep: "12m",
    calories: 850,
    desc: "Premium grass-fed beef patty with crisp lettuce, vine-ripened tomatoes, red onion, house pickles, and Hub sauce.",
    tags: ["Popular", "Signature"],
    nutrition: ["Protein 45g", "Carbs 65g", "Fat 38g"],
    save: "Save 19%",
    img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: "bbq-bacon",
    name: "BBQ Bacon Stack",
    category: "burgers",
    price: 15.99,
    old: 18.99,
    rating: 4.9,
    reviews: 301,
    prep: "15m",
    calories: 920,
    desc: "Two Angus beef patties with smoked BBQ sauce, applewood bacon, crispy onion rings, cheddar cheese, and pickles.",
    tags: ["Premium", "Hot"],
    nutrition: ["Protein 62g", "Carbs 73g", "Fat 51g"],
    save: "Save 16%",
    img: "https://images.unsplash.com/photo-1550317138-10000687a72b?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: "mushroom",
    name: "Mushroom Swiss Melt",
    category: "burgers",
    price: 13.99,
    old: 16.99,
    rating: 4.8,
    reviews: 132,
    prep: "14m",
    calories: 790,
    desc: "Juicy beef patty topped with sauteed wild mushrooms, caramelized onions, melted Swiss cheese, and truffle aioli.",
    tags: ["Premium", "Gourmet"],
    nutrition: ["Protein 48g", "Carbs 72g", "Fat 42g"],
    save: "Save 18%",
    img: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: "shake",
    name: "Chocolate Dream Shake",
    category: "drinks",
    price: 5.99,
    old: 7.99,
    rating: 4.8,
    reviews: 178,
    prep: "5m",
    calories: 420,
    desc: "Rich Belgian chocolate ice cream blended with dark chocolate chunks, whipped cream, and cocoa drizzle.",
    tags: ["Dessert", "Sweet"],
    nutrition: ["Protein 8g", "Carbs 58g", "Fat 22g"],
    save: "Save 25%",
    img: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: "fries",
    name: "Truffle Parmesan Fries",
    category: "sides",
    price: 9.99,
    old: 11.99,
    rating: 4.8,
    reviews: 154,
    prep: "8m",
    calories: 530,
    desc: "Crispy fries tossed in truffle oil, grated Parmesan, fresh parsley, cracked pepper, and served with truffle aioli.",
    tags: ["Premium", "Gourmet"],
    nutrition: ["Protein 14g", "Carbs 74g", "Fat 32g"],
    save: "Save 17%",
    img: "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: "chicken",
    name: "Crispy Chicken Deluxe",
    category: "burgers",
    price: 11.99,
    old: 15.99,
    rating: 4.7,
    reviews: 189,
    prep: "15m",
    calories: 720,
    desc: "Hand-breaded buttermilk chicken breast, crisp lettuce, ripe tomatoes, pickles, and chipotle mayo on brioche.",
    tags: ["Spicy", "Crispy"],
    nutrition: ["Protein 38g", "Carbs 58g", "Fat 32g"],
    save: "Save 25%",
    img: "https://images.unsplash.com/photo-1610970878459-a0e464d7592b?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: "veggie",
    name: "Green Garden Burger",
    category: "burgers",
    price: 10.99,
    old: 13.99,
    rating: 4.7,
    reviews: 116,
    prep: "11m",
    calories: 610,
    desc: "Crispy chickpea patty, avocado, tomato, greens, cucumber ribbons, and lemon herb sauce on a toasted bun.",
    tags: ["Veggie", "Fresh"],
    nutrition: ["Protein 24g", "Carbs 69g", "Fat 28g"],
    save: "Save 21%",
    img: "https://images.unsplash.com/photo-1520072959219-c595dc870360?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: "onion",
    name: "Crispy Onion Rings",
    category: "sides",
    price: 6.99,
    old: 8.99,
    rating: 4.6,
    reviews: 98,
    prep: "7m",
    calories: 410,
    desc: "Thick-cut onions in seasoned batter, fried golden, and served with smoky ranch and ketchup.",
    tags: ["Crispy", "Shareable"],
    nutrition: ["Protein 6g", "Carbs 48g", "Fat 21g"],
    save: "Save 22%",
    img: "https://images.unsplash.com/photo-1639024471283-03518883512d?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: "lemonade",
    name: "Sparkling Hub Lemonade",
    category: "drinks",
    price: 4.49,
    old: 5.49,
    rating: 4.7,
    reviews: 143,
    prep: "3m",
    calories: 160,
    desc: "Bright lemon, sparkling water, fresh mint, and a light citrus syrup shaken over ice.",
    tags: ["Fresh", "Cold"],
    nutrition: ["Protein 0g", "Carbs 39g", "Fat 0g"],
    save: "Save 18%",
    img: "https://images.unsplash.com/photo-1621263764928-df1444c5e859?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: "brownie",
    name: "Skillet Brownie Sundae",
    category: "desserts",
    price: 7.99,
    old: 9.99,
    rating: 4.9,
    reviews: 203,
    prep: "8m",
    calories: 640,
    desc: "Warm fudge brownie, vanilla ice cream, chocolate drizzle, and salted caramel crunch.",
    tags: ["Sweet", "Warm"],
    nutrition: ["Protein 9g", "Carbs 76g", "Fat 34g"],
    save: "Save 20%",
    img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: "salad",
    name: "Charred Corn Salad",
    category: "sides",
    price: 8.49,
    old: 10.49,
    rating: 4.6,
    reviews: 88,
    prep: "6m",
    calories: 330,
    desc: "Romaine, charred corn, cotija, cherry tomatoes, avocado, tortilla strips, and lime vinaigrette.",
    tags: ["Fresh", "Light"],
    nutrition: ["Protein 10g", "Carbs 36g", "Fat 18g"],
    save: "Save 19%",
    img: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: "cookie",
    name: "Loaded Cookie Cup",
    category: "desserts",
    price: 6.49,
    old: 7.99,
    rating: 4.8,
    reviews: 121,
    prep: "5m",
    calories: 520,
    desc: "Soft cookie pieces, vanilla cream, fudge ribbons, toasted nuts, and a cherry finish.",
    tags: ["Dessert", "Crunch"],
    nutrition: ["Protein 7g", "Carbs 66g", "Fat 27g"],
    save: "Save 19%",
    img: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=900&q=85"
  }
];

const bundlePrices = {
  "Double Smash Duo": 29.99,
  "Hub Feast Box": 54.99,
  "Crispy Combo": 16.99
};

const state = {
  category: "all",
  search: "",
  sort: "featured",
  cart: [],
  selected: null
};

const money = value => `$${value.toFixed(2)}`;
const menuGrid = document.querySelector("[data-menu-grid]");
const resultCount = document.querySelector("[data-result-count]");
const customizer = document.querySelector("[data-customizer]");

function filteredItems() {
  let items = [...menuItems];
  if (state.category !== "all") items = items.filter(item => item.category === state.category);
  if (state.search) {
    const term = state.search.toLowerCase();
    items = items.filter(item => `${item.name} ${item.desc} ${item.tags.join(" ")}`.toLowerCase().includes(term));
  }
  if (state.sort === "price-low") items.sort((a, b) => a.price - b.price);
  if (state.sort === "price-high") items.sort((a, b) => b.price - a.price);
  if (state.sort === "rating") items.sort((a, b) => b.rating - a.rating);
  return items;
}

function renderMenu() {
  const items = filteredItems();
  resultCount.textContent = items.length;
  menuGrid.innerHTML = items.map(item => `
    <article class="menu-card">
      <div class="photo">
        <img src="${item.img}" alt="${item.name}" loading="lazy">
        <span class="badge">${item.save}</span>
        <span class="rating">★ ${item.rating} (${item.reviews})</span>
        <div class="tags">${item.tags.map(tag => `<span>${tag}</span>`).join("")}</div>
      </div>
      <div class="menu-card-body">
        <div class="menu-title-row">
          <div>
            <h3>${item.name}</h3>
            <div class="menu-meta"><span>${item.prep}</span><span>${item.calories} cal</span></div>
          </div>
          <span class="price">${money(item.price)}</span>
        </div>
        <p>${item.desc}</p>
        <div class="nutrition">${item.nutrition.map(n => `<span>${n}</span>`).join("")}</div>
        <div class="card-actions">
          <button class="primary-btn" type="button" data-customize="${item.id}">Customize +</button>
          <button class="icon-btn" type="button" data-quick-add="${item.id}" aria-label="Quick add ${item.name}">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>
          </button>
        </div>
      </div>
    </article>
  `).join("");
}

function openCustomizer(item) {
  state.selected = item;
  customizer.querySelector("[data-modal-image]").src = item.img;
  customizer.querySelector("[data-modal-image]").alt = item.name;
  customizer.querySelector("[data-modal-title]").textContent = item.name;
  customizer.querySelector("[data-modal-desc]").textContent = item.desc;
  customizer.querySelectorAll("input").forEach(input => {
    if (input.type === "radio") input.checked = input.value === "single";
    if (input.type === "checkbox") input.checked = false;
  });
  customizer.querySelector("[data-notes]").value = "";
  customizer.showModal();
}

function customizedPrice(base) {
  const size = customizer.querySelector("input[name='size']:checked")?.value;
  const sizePrice = size === "double" ? 3 : size === "triple" ? 5 : 0;
  const addOns = [...customizer.querySelectorAll("input[name='addon']:checked")]
    .reduce((sum, input) => sum + Number(input.dataset.price), 0);
  return base + sizePrice + addOns;
}

function addToCart(item, options = {}) {
  const cartItem = {
    key: `${item.id}-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    id: item.id,
    name: item.name,
    price: options.price ?? item.price,
    qty: 1,
    details: options.details ?? "Standard build"
  };
  state.cart.push(cartItem);
  renderCart();
  openCart();
}

function renderCart() {
  const count = state.cart.reduce((sum, item) => sum + item.qty, 0);
  document.querySelector("[data-cart-count]").textContent = count;
  const container = document.querySelector("[data-cart-items]");
  if (!state.cart.length) {
    container.innerHTML = `<p class="empty-cart">Your cart is waiting for its first burger.</p>`;
  } else {
    container.innerHTML = state.cart.map(item => `
      <article class="cart-row">
        <div>
          <h3>${item.name}</h3>
          <p>${item.details}</p>
          <div class="qty">
            <button type="button" data-dec="${item.key}">−</button>
            <span>${item.qty}</span>
            <button type="button" data-inc="${item.key}">+</button>
          </div>
        </div>
        <b>${money(item.price * item.qty)}</b>
      </article>
    `).join("");
  }
  const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const delivery = subtotal >= 25 || subtotal === 0 ? 0 : 4.99;
  document.querySelector("[data-subtotal]").textContent = money(subtotal);
  document.querySelector("[data-delivery]").textContent = delivery === 0 ? "Free" : money(delivery);
  document.querySelector("[data-total]").textContent = money(subtotal + delivery);
}

function openCart() {
  const drawer = document.querySelector("[data-cart-drawer]");
  drawer.classList.add("open");
  drawer.setAttribute("aria-hidden", "false");
}

function closeCart() {
  const drawer = document.querySelector("[data-cart-drawer]");
  drawer.classList.remove("open");
  drawer.setAttribute("aria-hidden", "true");
}

document.querySelector(".nav-toggle").addEventListener("click", event => {
  const nav = document.querySelector(".main-nav");
  nav.classList.toggle("open");
  event.currentTarget.setAttribute("aria-expanded", nav.classList.contains("open"));
});

document.querySelectorAll(".main-nav a").forEach(link => {
  link.addEventListener("click", () => document.querySelector(".main-nav").classList.remove("open"));
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    document.querySelectorAll("[data-nav]").forEach(link => {
      link.classList.toggle("active", link.dataset.nav === entry.target.id);
    });
  });
}, { rootMargin: "-42% 0px -52% 0px" });
document.querySelectorAll("main > section[id]").forEach(section => observer.observe(section));

document.querySelectorAll("[data-category]").forEach(button => {
  button.addEventListener("click", () => {
    state.category = button.dataset.category;
    document.querySelectorAll("[data-category]").forEach(tab => tab.classList.toggle("active", tab === button));
    renderMenu();
  });
});

document.querySelector("[data-search]").addEventListener("input", event => {
  state.search = event.target.value.trim();
  renderMenu();
});

document.querySelector("[data-sort]").addEventListener("change", event => {
  state.sort = event.target.value;
  renderMenu();
});

document.addEventListener("click", event => {
  const customizeId = event.target.closest("[data-customize]")?.dataset.customize;
  if (customizeId) openCustomizer(menuItems.find(item => item.id === customizeId));

  const quickId = event.target.closest("[data-quick-add]")?.dataset.quickAdd;
  if (quickId) addToCart(menuItems.find(item => item.id === quickId));

  const bundle = event.target.closest("[data-add-bundle]")?.dataset.addBundle;
  if (bundle) addToCart({ id: bundle, name: bundle, price: bundlePrices[bundle] }, { details: "Limited-time bundle" });

  const inc = event.target.closest("[data-inc]")?.dataset.inc;
  if (inc) {
    state.cart.find(item => item.key === inc).qty += 1;
    renderCart();
  }

  const dec = event.target.closest("[data-dec]")?.dataset.dec;
  if (dec) {
    const item = state.cart.find(cartItem => cartItem.key === dec);
    item.qty -= 1;
    state.cart = state.cart.filter(cartItem => cartItem.qty > 0);
    renderCart();
  }
});

document.querySelector("[data-open-builder]").addEventListener("click", () => openCustomizer(menuItems[0]));
document.querySelector(".cart-button").addEventListener("click", openCart);
document.querySelector("[data-close-cart]").addEventListener("click", closeCart);
document.querySelector("[data-cart-drawer]").addEventListener("click", event => {
  if (event.target.matches("[data-cart-drawer]")) closeCart();
});

document.querySelector("[data-modal-add]").addEventListener("click", () => {
  if (!state.selected) return;
  const size = customizer.querySelector("input[name='size']:checked").value;
  const addOns = [...customizer.querySelectorAll("input[name='addon']:checked")].map(input => input.value);
  const notes = customizer.querySelector("[data-notes]").value.trim();
  const details = [
    `${size[0].toUpperCase()}${size.slice(1)} build`,
    addOns.length ? `Add-ons: ${addOns.join(", ")}` : "",
    notes ? `Note: ${notes}` : ""
  ].filter(Boolean).join(" · ");
  addToCart(state.selected, { price: customizedPrice(state.selected.price), details });
  customizer.close();
});

document.querySelector("[data-checkout]").addEventListener("click", () => {
  const status = document.querySelector("[data-checkout-status]");
  if (!state.cart.length) {
    status.textContent = "Add at least one item to start checkout.";
    return;
  }
  status.textContent = "Order received. Your BurgerHub pickup ticket is ready.";
});

document.querySelector("[data-contact-form]").addEventListener("submit", event => {
  event.preventDefault();
  event.currentTarget.reset();
  document.querySelector("[data-contact-status]").textContent = "Thanks. The team will reply shortly.";
});

document.querySelector("[data-newsletter]").addEventListener("submit", event => {
  event.preventDefault();
  event.currentTarget.reset();
  document.querySelector("[data-newsletter-status]").textContent = "Subscribed. Watch your inbox for fresh drops.";
});

renderMenu();
renderCart();
