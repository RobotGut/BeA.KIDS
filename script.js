
const PRODUCTS = [
  {
    id: 1,
    name: "Vestido Infantil Cereja",
    categories: ["Vestidos"],
    tags: ["Mais Vendido", "Novo"],
    price: 41.90,
    sizes: ["4", "6"],
    defaultColorIndex: 0,
    colors: [
      {
        name: "Azul Céu",
        hex: "#7DD3FC",
        accent: "#0284C7",
        image: "img/produtos/vestido-cereja-azul-1.jpg",
        gallery: [
          "img/produtos/vestido-cereja-azul-1.jpg",
          "img/produtos/vestido-cereja-azul-2.jpg",
          "img/produtos/vestido-cereja-dupla.jpg"
        ]
      },
      {
        name: "Rosa",
        hex: "#F9A8D4",
        accent: "#DB2777",
        image: "img/produtos/vestido-cereja-rosa-1.jpg",
        gallery: [
          "img/produtos/vestido-cereja-rosa-1.jpg",
          "img/produtos/vestido-cereja-rosa-2.jpg",
          "img/produtos/vestido-cereja-dupla.jpg"
        ]
      }
    ],
    fabric: "Vestido infantil três marias com babados nos ombros, estampa de cerejinhas e caimento leve para o dia a dia. Disponível nas variações Azul Céu e Rosa.",
    svgType: "vestido"
  },
  {
    id: 2,
    name: "Conjunto Infantil Menina Regata Flores e Short listrado",
    categories: ["Meninas", "Conjuntos"],
    tags: ["Novo", "Mais Vendido"],
    price: 44.90,
    sizes: ["4", "6", "8"],
    defaultColorIndex: 0,
    colors: [
      {
        name: "Vermelho",
        hex: "#EF4444",
        accent: "#B91C1C",
        image: "img/produtos/conjunto-flores-vermelho-1.jpg",
        gallery: [
          "img/produtos/conjunto-flores-vermelho-1.jpg",
          "img/produtos/conjunto-flores-vermelho-2.jpg",
          "img/produtos/conjunto-flores-dupla.jpg"
        ]
      },
      {
        name: "Lilás & Azul",
        hex: "#93C5FD",
        accent: "#6D28D9",
        image: "img/produtos/conjunto-flores-azul-1.jpg",
        gallery: [
          "img/produtos/conjunto-flores-azul-1.jpg",
          "img/produtos/conjunto-flores-azul-2.jpg",
          "img/produtos/conjunto-flores-dupla.jpg"
        ]
      }
    ],
    fabric: "Conjunto infantil composto por regata canelada com aplicação de florzinhas no decote e short listrado de cintura franzida com laço frontal. Fresquinho e confortável para brincar.",
    svgType: "conjunto_dino"
  },
  {
    id: 3,
    name: "Vestido Infantil Menina Estampado — Corações rosa",
    categories: ["Vestidos"],
    tags: ["Novo", "Mais Vendido"],
    price: 44.90,
    sizes: ["6"],
    defaultColorIndex: 0,
    colors: [
      {
        name: "Corações rosa",
        hex: "#F472B6",
        accent: "#DB2777",
        image: "img/produtos/vestido-estampado-coracoes-1.jpg",
        gallery: [
          "img/produtos/vestido-estampado-coracoes-1.jpg",
          "img/produtos/vestido-estampado-coracoes-2.jpg"
        ]
      }
    ],
    fabric: "Vestido infantil três marias com babados delicados nos ombros e estampa de corações rosa em listras coloridas.",
    svgType: "vestido"
  },
  {
    id: 4,
    name: "Vestido Infantil Menina Estampado — Borboletas",
    categories: ["Vestidos"],
    tags: ["Novo", "Mais Vendido"],
    price: 44.90,
    sizes: ["4", "6"],
    defaultColorIndex: 0,
    colors: [
      {
        name: "Borboletas",
        hex: "#93C5FD",
        accent: "#38BDF8",
        image: "img/produtos/vestido-estampado-borboletas-1.jpg",
        gallery: [
          "img/produtos/vestido-estampado-borboletas-1.jpg",
          "img/produtos/vestido-estampado-borboletas-2.jpg"
        ]
      }
    ],
    fabric: "Vestido infantil três marias com babados delicados nos ombros e estampa de borboletas em listras coloridas.",
    svgType: "vestido"
  },
  {
    id: 5,
    name: "Vestido Infantil Menina Estampado — Stitch",
    categories: ["Vestidos"],
    tags: ["Novo", "Mais Vendido"],
    price: 44.90,
    sizes: ["6"],
    defaultColorIndex: 0,
    colors: [
      {
        name: "Stitch",
        hex: "#F472B6",
        accent: "#DB2777",
        image: "img/produtos/vestido-estampado-stitch-1.jpg",
        gallery: [
          "img/produtos/vestido-estampado-stitch-1.jpg"
        ]
      }
    ],
    fabric: "Vestido infantil três marias em tom rosa com alças de amarrar e estampa temática do Stitch.",
    svgType: "vestido"
  },
  {
    id: 6,
    name: "Vestido Infantil Menina Estampado — corações pastéis",
    categories: ["Vestidos"],
    tags: ["Novo", "Mais Vendido"],
    price: 44.90,
    sizes: ["6"],
    defaultColorIndex: 0,
    colors: [
      {
        name: "corações pastéis",
        hex: "#DDD6FE",
        accent: "#8B5CF6",
        image: "img/produtos/vestido-estampado-coracoes-pasteis-1.jpg",
        gallery: [
          "img/produtos/vestido-estampado-coracoes-pasteis-1.jpg"
        ]
      }
    ],
    fabric: "Vestido infantil três marias com babados nos ombros e estampa de corações em tons pastéis sobre listras suaves.",
    svgType: "vestido"
  },
  {
    id: 7,
    name: "Vestido Infantil Ano Novo Branco e Dourado com Flores",
    categories: ["Vestidos", "Ofertas de Fim de Ano"],
    tags: ["Novo", "Mais Vendido"],
    price: 54.90,
    sizes: ["G", "GG"],
    defaultColorIndex: 0,
    colors: [
      {
        name: "Branco & Dourado",
        hex: "#faf6e7",
        accent: "#D97706",
        image: "img/produtos/vestido-ano-novo-dourado-1.jpg",
        gallery: [
          "img/produtos/vestido-ano-novo-dourado-1.jpg",
          "img/produtos/vestido-ano-novo-dourado-2.jpg"
        ]
      }
    ],
    fabric: "Vestido infantil de alcinhas com faixa para amarração na cintura, fundo branco e delicada estampa floral dourada. Ideal para festas e Ano Novo.",
    svgType: "vestido"
  },
  {
    id: 8,
    name: "Vestido Infantil Natalino Vermelo e com Flores Brancas",
    categories: [ "Ofertas de Fim de Ano", "Conjuntos"],
    tags: ["Novo", "Mais Vendido"],
    price: 59.90,
    sizes: ["8", "10"],
    defaultColorIndex: 0,
    colors: [
      {
        name: "Vermelho & Branco",
        hex: "#ff0000",
        accent: "#D97706",
        image: "img/produtos/conjunto-natal-vermelho-1.jpg",
        gallery: [
          "img/produtos/conjunto-natal-vermelho-1.jpg",
          "img/produtos/conjunto-natal-vermelho-2.jpg",
          "img/produtos/conjunto-natal-vermelho-3.jpg",
          "img/produtos/conjunto-natal-vermelho-4.jpg"
        ]
      }
    ],
    fabric: "Vestido infantil de alcinhas com faixa para amarração na cintura, fundo branco e delicada estampa floral dourada. Ideal para festas e Ano Novo.",
    svgType: "vestido"
  },
  {
    id: 9,
    name: "Short Jeans Infantil Menina",
    categories: ["Shorts"],
    tags: ["Novo", "Mais Vendido"],
    price: 69.90,
    sizes: ["4", "6", "8", "10"],
    defaultColorIndex: 0,
    colors: [
      {
        name: "Pedraria",
        hex: "#93C5FD",
        accent: "#2563EB",
        image: "img/produtos/short-jeans-pedraria-1.jpg",
        gallery: [
          "img/produtos/short-jeans-pedraria-1.jpg",
          "img/produtos/short-jeans-pedraria-2.jpg"
        ]
      },
      {
        name: "Coração Bordado",
        hex: "#F9A8D4",
        accent: "#DB2777",
        image: "img/produtos/short-jeans-coracao-1.jpg",
        gallery: [
          "img/produtos/short-jeans-coracao-1.jpg",
          "img/produtos/short-jeans-coracao-2.jpg"
        ]
      }
    ],
    fabric: "Short jeans infantil com cinto rosa de fivela de coração, disponível nas variações Pedraria e Coração Bordado.",
    svgType: "short"
  },

    {
    id: 10,
    name: "Vestido Infantil 3 Laços",
    categories: ["Vestidos"],
    tags: ["Novo", "Mais Vendido"],
    price: 29.99,
    sizes: ["4", "6"],
    defaultColorIndex: 0,
    colors: [
      {
        name: "Pedraria",
        hex: "#93C5FD",
        accent: "#2563EB",
        image: "img/produtos/vestido-3-laços.jpg",
        gallery: [
          "img/produtos/vestido-azul-3-laços-1.jpg",
          "img/produtos/vestido-azul-3-laços-2.jpg"
        ]
      },
      {
        name: "Coração Bordado",
        hex: "#F9A8D4",
        accent: "#DB2777",
        image: "img/produtos/short-jeans-coracao-1.jpg",
        gallery: [
          "img/produtos/vestido-rosa-3-laços-1.jpg",
          "img/produtos/vestido-rosa-3-laços-2.jpg"
        ]
      }
    ],
    fabric: "Short jeans infantil com cinto rosa de fivela de coração, disponível nas variações Pedraria e Coração Bordado.",
    svgType: "short"
  }
];

const CATEGORIES = [
  "Todos",
  "Shorts",
  "Vestidos",
  "Conjuntos",
  "Ofertas de Fim de Ano"
];

const SIZES = ["Todos", "2", "4", "6", "8", "10", "G", "GG"];

const state = {
  category: "Todos",
  size: "Todos",
  search: "",
  sort: "relevance",
  selectedColorByProduct: {},
  selectedSizeByProduct: {},
  modalColorIndex: 0,
  modalPhotoIndex: 0,
  cart: JSON.parse(localStorage.getItem("beaKids_cart") || "[]"),
  wishlist: JSON.parse(localStorage.getItem("beaKids_wishlist") || "[]"),
  coupon: null
};

const formatBRL = (val) =>
  Number(val || 0).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });

function getProductCategories(product) {
  if (Array.isArray(product.categories) && product.categories.length > 0) {
    return product.categories;
  }
  return product.category ? [product.category] : [];
}

function saveState() {
  localStorage.setItem("beaKids_cart", JSON.stringify(state.cart));
  localStorage.setItem("beaKids_wishlist", JSON.stringify(state.wishlist));
}

function showToast(message, type = "info") {
  const container = document.getElementById("toastContainer");
  if (!container) return;

  const styles = {
    success: "bg-emerald-600 text-white",
    pink: "bg-pink-500 text-white",
    warning: "bg-amber-500 text-white",
    info: "bg-slate-800 text-white"
  };

  const toast = document.createElement("div");
  toast.className = `pointer-events-auto px-4 py-3 rounded-2xl shadow-lg text-sm font-bold flex items-center gap-2.5 modal-fade-in ${styles[type] || styles.info}`;
  toast.innerHTML = `<i class="ph-fill ph-sparkle text-lg shrink-0"></i><span>${message}</span>`;

  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(8px)";
    toast.style.transition = "all 0.25s ease";
    setTimeout(() => toast.remove(), 260);
  }, 2600);
}

function getSelectedColorIndex(product) {
  if (typeof state.selectedColorByProduct[product.id] === "number") {
    return state.selectedColorByProduct[product.id];
  }
  return product.defaultColorIndex || 0;
}

function getSelectedSize(product) {
  return state.selectedSizeByProduct[product.id] || product.sizes[0] || "4";
}

function renderCategoryNav() {
  const nav = document.getElementById("categoryNav");
  if (!nav) return;

  nav.innerHTML = CATEGORIES.map((cat) => {
    const active = state.category === cat;
    const isEndOfYear = cat === "Ofertas de Fim de Ano";
    const label = isEndOfYear ? "ofertas de fim ano" : cat;
    return `
      <button
        onclick="filterByCategory('${cat}')"
        class="px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap transition-all ${
          active
            ? "bg-sky-500 text-white shadow-sm"
            : isEndOfYear
            ? "bg-amber-100 hover:bg-amber-200 text-amber-800"
            : "bg-slate-100 hover:bg-sky-50 text-slate-600 hover:text-sky-600"
        }"
      >
        ${label}
      </button>
    `;
  }).join("");
}

function renderSizeFilters() {
  const container = document.getElementById("sizeFilterContainer");
  if (!container) return;

  container.innerHTML = SIZES.map((sz) => {
    const active = state.size === sz;
    const label = sz === "Todos" ? "Todos" : `Tam. ${sz}`;
    return `
      <button
        onclick="filterBySize('${sz}')"
        class="px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition-all ${
          active
            ? "bg-pink-500 text-white shadow-sm"
            : "bg-slate-100 hover:bg-pink-50 text-slate-600 hover:text-pink-600"
        }"
      >
        ${label}
      </button>
    `;
  }).join("");
}

function getFilteredProducts() {
  let list = [...PRODUCTS];

  if (state.category && state.category !== "Todos") {
    const targetCat = state.category.toLowerCase();
    list = list.filter((p) =>
      getProductCategories(p).some((c) => c.toLowerCase() === targetCat)
    );
  }

  if (state.size && state.size !== "Todos") {
    list = list.filter((p) => p.sizes.includes(state.size));
  }

  if (state.search.trim() !== "") {
    const q = state.search.toLowerCase().trim();
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        getProductCategories(p).some((c) => c.toLowerCase().includes(q)) ||
        p.fabric.toLowerCase().includes(q) ||
        p.colors.some((c) => c.name.toLowerCase().includes(q))
    );
  }

  switch (state.sort) {
    case "price-asc":
      list.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      list.sort((a, b) => b.price - a.price);
      break;
    default:
      break;
  }

  return list;
}

function renderProducts() {
  const grid = document.getElementById("productsGrid");
  const emptyState = document.getElementById("emptyState");
  const countText = document.getElementById("productCountText");
  const titleEl = document.getElementById("catalogTitle");

  if (!grid) return;

  const items = getFilteredProducts();

  if (titleEl) {
    const displayCat =
      state.category === "Ofertas de Fim de Ano" ? "ofertas de fim ano" : state.category;
    titleEl.textContent =
      state.category === "Todos" ? "Nossa Coleção Encantada" : `Coleção • ${displayCat}`;
  }

  if (countText) {
    countText.textContent =
      items.length === 1
        ? "Mostrando 1 roupinha encantadora"
        : `Mostrando ${items.length} roupinhas encantadoras`;
  }

  if (items.length === 0) {
    grid.innerHTML = "";
    emptyState?.classList.remove("hidden");
    return;
  }

  emptyState?.classList.add("hidden");

  grid.innerHTML = items
    .map((product) => {
      const colorIdx = getSelectedColorIndex(product);
      const activeColor = product.colors[colorIdx] || product.colors[0];
      const activeSize = getSelectedSize(product);
      const isWishlisted = state.wishlist.includes(product.id);
      const prodCats = getProductCategories(product);

      return `
        <article class="product-card bg-white rounded-3xl border border-slate-100 shadow-card overflow-hidden flex flex-col justify-between">
          <div>
            <div class="relative aspect-[4/5] bg-pastel-cream overflow-hidden group">
              <img
                src="${activeColor.image}"
                alt="${product.name} - ${activeColor.name}"
                onclick="openProductModal(${product.id}, ${colorIdx})"
                class="w-full h-full object-cover object-top cursor-pointer group-hover:scale-105 transition-transform duration-300"
                onerror="this.src='https://placehold.co/600x750/FCE7F3/BE185D?text=B%26A+Kids'"
              />

              <div class="absolute top-3 left-3 flex flex-wrap gap-1.5">
                ${(product.tags || [])
                  .slice(0, 1)
                  .map(
                    (tag) =>
                      `<span class="px-2.5 py-1 rounded-full bg-white/95 text-slate-700 text-[11px] font-extrabold shadow-xs">${tag}</span>`
                  )
                  .join("")}
              </div>

              <button
                onclick="toggleWishlist(${product.id})"
                aria-label="Favoritar ${product.name}"
                class="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/95 hover:bg-pink-50 shadow-sm flex items-center justify-center transition-all"
              >
                <i class="${isWishlisted ? "ph-fill ph-heart text-pink-500" : "ph ph-heart text-slate-400 hover:text-pink-500"} text-lg"></i>
              </button>
            </div>

            <div class="p-4 space-y-3">
              <div class="flex flex-wrap gap-1 text-[11px] font-bold">
                ${prodCats
                  .map(
                    (cat) =>
                      `<span class="px-2 py-0.5 rounded-full bg-sky-50 text-sky-700">${cat === "Ofertas de Fim de Ano" ? "ofertas de fim ano" : cat}</span>`
                  )
                  .join("")}
              </div>

              <h3
                onclick="openProductModal(${product.id}, ${colorIdx})"
                class="font-display font-bold text-base text-slate-800 hover:text-sky-600 cursor-pointer transition-colors"
              >
                ${product.name}
              </h3>

              <!-- Seletor de Cor -->
              <div>
                <div class="flex items-center justify-between text-xs mb-1.5">
                  <span class="text-slate-500 font-semibold">Cor:</span>
                  <span class="font-bold text-slate-700">${activeColor.name}</span>
                </div>
                <div class="flex items-center gap-2">
                  ${product.colors
                    .map(
                      (col, idx) => `
                    <button
                      type="button"
                      onclick="selectProductColor(${product.id}, ${idx})"
                      title="${col.name}"
                      style="background-color: ${col.hex};"
                      class="color-swatch w-7 h-7 rounded-full border-2 ${
                        idx === colorIdx
                          ? "border-slate-800 ring-2 ring-sky-200"
                          : "border-white shadow-xs"
                      }"
                    ></button>
                  `
                    )
                    .join("")}
                </div>
              </div>

              <!-- Seletor Rápido de Tamanho -->
              <div>
                <span class="block text-xs text-slate-500 font-semibold mb-1.5">Tamanho:</span>
                <div class="flex flex-wrap gap-1.5">
                  ${product.sizes
                    .map(
                      (sz) => `
                    <button
                      type="button"
                      onclick="selectProductSize(${product.id}, '${sz}')"
                      class="px-2.5 py-1 rounded-lg text-xs font-extrabold transition-all ${
                        sz === activeSize
                          ? "bg-sky-500 text-white"
                          : "bg-slate-100 hover:bg-sky-50 text-slate-600"
                      }"
                    >
                      ${sz}
                    </button>
                  `
                    )
                    .join("")}
                </div>
              </div>
            </div>
          </div>

          <div class="px-4 pb-4 pt-2 border-t border-slate-50 space-y-3">
            <div class="flex items-center justify-between gap-2">
              <span class="font-display font-bold text-xl text-sky-600">${formatBRL(product.price)}</span>
              <span class="text-[11px] font-extrabold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">Frete Grátis</span>
            </div>

            <div class="grid grid-cols-5 gap-2">
              <button
                onclick="addToCart(${product.id}, ${colorIdx}, '${activeSize}')"
                class="col-span-4 py-2.5 px-3 rounded-2xl bg-sky-500 hover:bg-sky-600 text-white font-display font-semibold text-sm shadow-sm transition-all flex items-center justify-center gap-1.5"
              >
                <i class="ph-bold ph-bag-plus text-base"></i>
                <span>Adicionar</span>
              </button>
              <button
                onclick="openProductModal(${product.id}, ${colorIdx})"
                aria-label="Ver detalhes"
                class="col-span-1 py-2.5 rounded-2xl bg-pastel-pink/70 hover:bg-pastel-pink text-pink-600 font-bold flex items-center justify-center transition-all"
              >
                <i class="ph-bold ph-eye text-lg"></i>
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function selectProductColor(productId, colorIndex) {
  state.selectedColorByProduct[productId] = colorIndex;
  renderProducts();
}

function selectProductSize(productId, size) {
  state.selectedSizeByProduct[productId] = size;
  renderProducts();
}

function filterByCategory(category) {
  state.category = category;
  renderCategoryNav();
  renderProducts();
}

function filterBySize(size) {
  state.size = size;
  renderSizeFilters();
  renderProducts();
}

function handleSearch(value) {
  state.search = value;
  const desktopInput = document.getElementById("searchInput");
  const mobileInput = document.getElementById("searchInputMobile");
  const clearBtn = document.getElementById("clearSearchBtn");

  if (desktopInput && desktopInput.value !== value) desktopInput.value = value;
  if (mobileInput && mobileInput.value !== value) mobileInput.value = value;
  if (clearBtn) clearBtn.classList.toggle("hidden", value.trim() === "");

  renderProducts();
}

function clearSearch() {
  handleSearch("");
}

function toggleSortMenu(forceState) {
  const menu = document.getElementById("sortMenu");
  const button = document.getElementById("sortMenuButton");
  if (!menu || !button) return;

  const shouldOpen = typeof forceState === "boolean"
    ? forceState
    : menu.classList.contains("hidden");

  menu.classList.toggle("hidden", !shouldOpen);
  button.setAttribute("aria-expanded", String(shouldOpen));
}

function updateSortButton(sortValue) {
  const content = document.getElementById("sortButtonContent");
  if (!content) return;

  const options = {
    relevance: `
      <svg viewBox="0 0 36 36" class="w-6 h-6 shrink-0" aria-hidden="true" focusable="false">
        <path d="M18 2.8l3.1 9.1 9.1 3.1-9.1 3.1-3.1 9.1-3.1-9.1-9.1-3.1 9.1-3.1L18 2.8Z" fill="#FBBF24" stroke="#F59E0B" stroke-width="1.3" stroke-linejoin="round"/>
        <path d="M28.1 22.4l1.4 4.1 4.1 1.4-4.1 1.4-1.4 4.1-1.4-4.1-4.1-1.4 4.1-1.4 1.4-4.1Z" fill="#FDBA74" stroke="#F97316" stroke-width=".9" stroke-linejoin="round"/>
        <path d="M7.1 2.5l1.1 3.2 3.2 1.1-3.2 1.1-1.1 3.2L6 7.9 2.8 6.8 6 5.7l1.1-3.2Z" fill="#FDE68A" stroke="#F59E0B" stroke-width=".8" stroke-linejoin="round"/>
      </svg>
      <span>Relevância</span>`,
    "price-asc": `
      <svg viewBox="0 0 24 24" class="w-5 h-5 shrink-0" fill="none" aria-hidden="true" focusable="false">
        <path d="M12 19V5m0 0L6.5 10.5M12 5l5.5 5.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      <span>Menor preço</span>`,
    "price-desc": `
      <svg viewBox="0 0 24 24" class="w-5 h-5 shrink-0 rotate-180" fill="none" aria-hidden="true" focusable="false">
        <path d="M12 19V5m0 0L6.5 10.5M12 5l5.5 5.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      <span>Maior preço</span>`
  };

  content.innerHTML = options[sortValue] || options.relevance;
}

function selectSort(sortValue) {
  state.sort = sortValue;
  updateSortButton(sortValue);
  toggleSortMenu(false);
  renderProducts();
}

function handleSort(sortValue) {
  selectSort(sortValue);
}

function resetFilters() {
  state.category = "Todos";
  state.size = "Todos";
  state.search = "";
  state.sort = "relevance";

  updateSortButton("relevance");
  toggleSortMenu(false);

  handleSearch("");
  renderCategoryNav();
  renderSizeFilters();
  renderProducts();
}

/* ================= MODAL DE DETALHES ================= */
function openProductModal(productId, colorIndex = null) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  state.modalColorIndex =
    typeof colorIndex === "number" ? colorIndex : getSelectedColorIndex(product);
  state.modalPhotoIndex = 0;

  renderProductModalContent(product);

  const modal = document.getElementById("productModal");
  modal.classList.remove("hidden");
  modal.classList.add("flex");
}

function renderProductModalContent(product) {
  const colorObj = product.colors[state.modalColorIndex] || product.colors[0];
  const gallery = colorObj.gallery && colorObj.gallery.length ? colorObj.gallery : [colorObj.image];
  const activePhoto = gallery[state.modalPhotoIndex] || colorObj.image;
  const selectedSize = getSelectedSize(product);
  const gridColsClass = gallery.length >= 3 ? "grid-cols-3" : "grid-cols-2";
  const prodCats = getProductCategories(product);

  const content = document.getElementById("productModalContent");
  content.innerHTML = `
    <div class="md:col-span-6 bg-pastel-cream p-5 flex flex-col gap-3">
      <div class="aspect-[4/5] rounded-2xl overflow-hidden bg-white border border-sky-100">
        <img
          src="${activePhoto}"
          alt="${product.name} - ${colorObj.name}"
          class="w-full h-full object-cover object-top"
          onerror="this.src='https://placehold.co/600x750/FCE7F3/BE185D?text=B%26A+Kids'"
        />
      </div>
      <div class="grid ${gridColsClass} gap-2.5">
        ${gallery
          .map(
            (imgSrc, idx) => `
          <button
            type="button"
            onclick="setModalPhoto(${product.id}, ${idx})"
            class="product-thumb aspect-square rounded-xl overflow-hidden border-2 ${
              idx === state.modalPhotoIndex ? "border-sky-500 shadow-sm" : "border-white opacity-80 hover:opacity-100"
            }"
          >
            <img src="${imgSrc}" alt="Foto ${idx + 1}" class="w-full h-full object-cover object-top" />
          </button>
        `
          )
          .join("")}
      </div>
    </div>

    <div class="md:col-span-6 p-6 sm:p-7 flex flex-col justify-between space-y-5">
      <div class="space-y-4">
        <div class="flex flex-wrap gap-1.5">
          ${prodCats
            .map(
              (cat) => `
            <span class="text-xs font-extrabold text-pink-600 bg-pastel-pink px-3 py-1 rounded-full">
              ${cat === "Ofertas de Fim de Ano" ? "ofertas de fim ano" : cat}
            </span>
          `
            )
            .join("")}
        </div>

        <h2 class="font-display font-bold text-2xl text-slate-800">${product.name}</h2>

        <div class="flex items-center gap-3">
          <span class="font-display font-bold text-3xl text-sky-600">${formatBRL(product.price)}</span>
          <span class="text-xs font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full">🚚 Frete Grátis Brasil</span>
        </div>

        <p class="text-sm text-slate-600 leading-relaxed">${product.fabric}</p>

        <div>
          <span class="block text-xs font-bold text-slate-500 mb-2">
            Cor selecionada: <strong class="text-slate-800">${colorObj.name}</strong>
          </span>
          <div class="flex items-center gap-2.5">
            ${product.colors
              .map(
                (col, idx) => `
              <button
                type="button"
                onclick="setModalColor(${product.id}, ${idx})"
                class="px-3.5 py-2 rounded-xl border-2 text-xs font-extrabold flex items-center gap-2 transition-all ${
                  idx === state.modalColorIndex
                    ? "border-sky-500 bg-pastel-sky/40 text-slate-800"
                    : "border-slate-200 text-slate-600 hover:border-slate-300"
                }"
              >
                <span class="w-4 h-4 rounded-full border border-slate-300" style="background:${col.hex}"></span>
                <span>${col.name}</span>
              </button>
            `
              )
              .join("")}
          </div>
        </div>

        <div>
          <span class="block text-xs font-bold text-slate-500 mb-2">Tamanho:</span>
          <div class="flex flex-wrap gap-2">
            ${product.sizes
              .map(
                (sz) => `
              <button
                type="button"
                onclick="setModalSize(${product.id}, '${sz}')"
                class="px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition-all ${
                  sz === selectedSize
                    ? "bg-pink-500 text-white"
                    : "bg-slate-100 hover:bg-pink-50 text-slate-700"
                }"
              >
                Tam. ${sz}
              </button>
            `
              )
              .join("")}
          </div>
        </div>
      </div>

      <button
        onclick="addToCart(${product.id}, ${state.modalColorIndex}, '${selectedSize}'); closeProductModal();"
        class="w-full py-3.5 rounded-2xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white font-display font-bold text-base shadow-md transition-all flex items-center justify-center gap-2"
      >
        <i class="ph-bold ph-bag-plus text-xl"></i>
        <span>Adicionar à Sacola • ${formatBRL(product.price)}</span>
      </button>
    </div>
  `;
}

function setModalColor(productId, colorIdx) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;
  state.modalColorIndex = colorIdx;
  state.modalPhotoIndex = 0;
  state.selectedColorByProduct[productId] = colorIdx;
  renderProductModalContent(product);
  renderProducts();
}

function setModalPhoto(productId, photoIdx) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;
  state.modalPhotoIndex = photoIdx;
  renderProductModalContent(product);
}

function setModalSize(productId, size) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;
  state.selectedSizeByProduct[productId] = size;
  renderProductModalContent(product);
  renderProducts();
}

function closeProductModal() {
  const modal = document.getElementById("productModal");
  modal?.classList.add("hidden");
  modal?.classList.remove("flex");
}

/* ================= FAVORITOS ================= */
function toggleWishlist(productId) {
  const idx = state.wishlist.indexOf(productId);
  if (idx > -1) {
    state.wishlist.splice(idx, 1);
    showToast("Removido dos favoritos.", "info");
  } else {
    state.wishlist.push(productId);
    showToast("Adicionado aos favoritos! 💖", "pink");
  }
  saveState();
  updateBadges();
  renderProducts();
  renderWishlistItems();
}

function toggleWishlistDrawer() {
  const drawer = document.getElementById("wishlistDrawer");
  const overlay = document.getElementById("wishlistOverlay");
  const isClosed = drawer.classList.contains("translate-x-full");

  renderWishlistItems();
  if (isClosed) {
    overlay.classList.remove("hidden");
    requestAnimationFrame(() => drawer.classList.remove("translate-x-full"));
  } else {
    drawer.classList.add("translate-x-full");
    setTimeout(() => overlay.classList.add("hidden"), 250);
  }
}

function renderWishlistItems() {
  const list = document.getElementById("wishlistItemsList");
  if (!list) return;

  if (state.wishlist.length === 0) {
    list.innerHTML = `<p class="text-center text-slate-400 text-sm py-10">Nenhuma peça favoritada ainda.</p>`;
    return;
  }

  list.innerHTML = state.wishlist
    .map((id) => {
      const p = PRODUCTS.find((item) => item.id === id);
      if (!p) return "";
      const col = p.colors[getSelectedColorIndex(p)] || p.colors[0];
      return `

        <div class="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-100">
          <img src="${col.image}" alt="${p.name}" class="w-16 h-20 object-cover object-top rounded-xl" />
          <div class="flex-1 min-w-0">
            <h4 class="font-display font-bold text-sm text-slate-800 truncate">${p.name}</h4>
            <p class="text-xs text-sky-600 font-bold">${formatBRL(p.price)}</p>
            <button
              onclick="addToCart(${p.id}, 0, '${p.sizes[0]}'); toggleWishlistDrawer();"
              class="mt-1.5 text-xs font-extrabold text-pink-600 hover:underline"
            >
              Mover para a sacola
            </button>
          </div>
          <button onclick="toggleWishlist(${p.id})" class="text-slate-400 hover:text-rose-500 p-1">
            <i class="ph-bold ph-trash text-lg"></i>
          </button>
        </div>
      `;
    })
    .join("");
}

/* ================= CARRINHO ================= */
function addToCart(productId, colorIndex = 0, size = "4") {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const colorObj = product.colors[colorIndex] || product.colors[0];
  const key = `${product.id}-${colorObj.name}-${size}`;
  const existing = state.cart.find((item) => item.key === key);

  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({
      key,
      id: product.id,
      name: product.name,
      colorName: colorObj.name,
      image: colorObj.image,
      size,
      price: product.price,
      qty: 1
    });
  }

  saveState();
  updateBadges();
  renderCart();
  showToast(`${product.name} (${colorObj.name}, Tam. ${size}) adicionado!`, "success");
}

function updateCartQty(key, delta) {
  const item = state.cart.find((i) => i.key === key);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    state.cart = state.cart.filter((i) => i.key !== key);
  }
  saveState();
  updateBadges();
  renderCart();
}

function toggleCartDrawer() {
  const drawer = document.getElementById("cartDrawer");
  const overlay = document.getElementById("cartOverlay");
  const isClosed = drawer.classList.contains("translate-x-full");

  renderCart();
  if (isClosed) {
    overlay.classList.remove("hidden");
    requestAnimationFrame(() => drawer.classList.remove("translate-x-full"));
  } else {
    drawer.classList.add("translate-x-full");
    setTimeout(() => overlay.classList.add("hidden"), 250);
  }
}

function applyCoupon() {
  const input = document.getElementById("couponInput");
  const msg = document.getElementById("couponMessage");
  const code = (input?.value || "").trim().toUpperCase();

  if (code === "BEMVINDO10") {
    state.coupon = { code: "BEMVINDO10", percent: 10 };
    if (msg) {
      msg.textContent = "Cupom BEMVINDO10 aplicado (10% OFF)!";
      msg.className = "text-xs font-bold mt-1 text-emerald-600";
    }
  } else {
    state.coupon = null;
    if (msg) {
      msg.textContent = "Cupom inválido. Tente BEMVINDO10.";
      msg.className = "text-xs font-bold mt-1 text-rose-500";
    }
  }
  renderCart();
}

function renderCart() {
  const list = document.getElementById("cartItemsList");
  const subtitle = document.getElementById("cartDrawerSubtitle");
  const subtotalEl = document.getElementById("cartSubtotal");
  const discountRow = document.getElementById("discountRow");
  const discountEl = document.getElementById("cartDiscount");
  const shippingEl = document.getElementById("cartShipping");
  const totalEl = document.getElementById("cartTotal");
  const freeShippingText = document.getElementById("freeShippingText");
  const freeShippingPercent = document.getElementById("freeShippingPercent");
  const freeShippingBar = document.getElementById("freeShippingBar");

  const totalQty = state.cart.reduce((acc, item) => acc + item.qty, 0);
  const subtotal = state.cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  const discount = state.coupon ? subtotal * (state.coupon.percent / 100) : 0;
  const afterDiscount = Math.max(0, subtotal - discount);
  const shipping = 0;
  const total = afterDiscount + shipping;

  if (subtitle) subtitle.textContent = `${totalQty} ${totalQty === 1 ? "item selecionado" : "itens selecionados"}`;

  if (list) {
    if (state.cart.length === 0) {
      list.innerHTML = `<div class="text-center py-12 text-slate-400 text-sm">Sua sacola está vazia. Que tal escolher uma roupinha encantadora?</div>`;
    } else {
      list.innerHTML = state.cart
        .map(
          (item) => `
        <div class="flex gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-100 items-center">
          <img src="${item.image}" alt="${item.name}" class="w-16 h-20 object-cover object-top rounded-xl" />
          <div class="flex-1 min-w-0">
            <h4 class="font-display font-bold text-sm text-slate-800 truncate">${item.name}</h4>
            <p class="text-xs text-slate-500 font-semibold">${item.colorName} • Tam. ${item.size}</p>
            <p class="text-sm font-extrabold text-sky-600 mt-0.5">${formatBRL(item.price * item.qty)}</p>
          </div>
          <div class="flex items-center gap-1.5">
            <button onclick="updateCartQty('${item.key}', -1)" class="w-7 h-7 rounded-lg bg-white border border-slate-200 font-bold text-slate-700">-</button>
            <span class="text-xs font-extrabold w-5 text-center">${item.qty}</span>
            <button onclick="updateCartQty('${item.key}', 1)" class="w-7 h-7 rounded-lg bg-white border border-slate-200 font-bold text-slate-700">+</button>
          </div>
        </div>
      `
        )
        .join("");
    }
  }

  const hasFreeShipping = subtotal > 0;
  if (freeShippingPercent) freeShippingPercent.textContent = hasFreeShipping ? "100%" : "Grátis";
  if (freeShippingBar) freeShippingBar.style.width = hasFreeShipping ? "100%" : "0%";
  if (freeShippingText) {
    freeShippingText.textContent = hasFreeShipping
      ? "Frete Grátis Brasil garantido no seu pedido!"
      : "Frete Grátis Brasil sem valor mínimo!";
  }

  if (subtotalEl) subtotalEl.textContent = formatBRL(subtotal);
  if (discountRow && discountEl) {
    if (discount > 0) {
      discountRow.classList.remove("hidden");
      discountRow.classList.add("flex");
      discountEl.textContent = `- ${formatBRL(discount)}`;
    } else {
      discountRow.classList.add("hidden");
      discountRow.classList.remove("flex");
    }
  }
  if (shippingEl) shippingEl.textContent = "Grátis";
  if (totalEl) totalEl.textContent = formatBRL(total);
}

function updateBadges() {
  const cartBadge = document.getElementById("cartBadge");
  const wishBadge = document.getElementById("wishlistBadge");
  const totalQty = state.cart.reduce((acc, item) => acc + item.qty, 0);

  if (cartBadge) cartBadge.textContent = totalQty;
  if (wishBadge) wishBadge.textContent = state.wishlist.length;
}

/* ================= CHECKOUT & EXTRAS ================= */
function openCheckoutModal() {
  if (state.cart.length === 0) {
    showToast("Adicione um produto à sacola primeiro!", "warning");
    return;
  }

  const modal = document.getElementById("checkoutModal");
  const body = document.getElementById("checkoutBody");
  const subtotal = state.cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  const discount = state.coupon ? subtotal * (state.coupon.percent / 100) : 0;
  const total = Math.max(0, subtotal - discount);

  body.innerHTML = `
    <form onsubmit="finishOrder(event)" class="space-y-4">
      <div class="flex items-center justify-between">
        <h4 class="font-display font-bold text-lg text-slate-800">Resumo do Pedido (${formatBRL(total)})</h4>
        <span class="text-xs font-extrabold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">Frete Grátis</span>
      </div>
      <input type="text" required placeholder="Nome completo" class="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm" />
      <input type="email" required placeholder="E-mail para confirmação" class="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm" />
      <input type="text" required placeholder="Endereço de entrega (Rua, número, bairro, cidade)" class="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm" />
      <button type="submit" class="w-full py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-display font-bold">
        Confirmar Pedido
      </button>
    </form>
  `;

  modal.classList.remove("hidden");
  modal.classList.add("flex");
}

function closeCheckoutModal() {
  const modal = document.getElementById("checkoutModal");
  modal?.classList.add("hidden");
  modal?.classList.remove("flex");
}

function finishOrder(event) {
  event.preventDefault();
  state.cart = [];
  state.coupon = null;
  saveState();
  updateBadges();
  renderCart();
  closeCheckoutModal();
  if (typeof confetti === "function") {
    confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
  }
  showToast("Pedido confirmado com sucesso! Obrigado por comprar na B&A Kids! 🎉", "success");
}

function handleNewsletter(event) {
  event.preventDefault();
  const input = document.getElementById("newsletterEmail");
  if (input) input.value = "";
  showToast("Cadastro realizado! Você receberá nossas novidades ✨", "success");
}

function openSizeGuideStandalone() {
  showToast("Tamanhos disponíveis: 2, 4, 6, 8, 10, G e GG.", "info");
}

document.addEventListener("DOMContentLoaded", () => {
  renderCategoryNav();
  renderSizeFilters();
  updateSortButton(state.sort);
  renderProducts();
  updateBadges();
  renderCart();

  document.addEventListener("click", (event) => {
    const wrapper = document.getElementById("sortDropdown");
    if (wrapper && !wrapper.contains(event.target)) {
      toggleSortMenu(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") toggleSortMenu(false);
  });
});
