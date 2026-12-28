
// ==========================================
// SVLT ELECTRONICS - SHOPPING SCRIPT
// ==========================================

// ==========================================
// PRODUCT INFORMATION
// ==========================================

const products = [
    {
        id: 101,
        name: "Realme Narzo 70 Pro 5G",
        category: "Realme",
        price: 18999,
        oldPrice: 21999,
        rating: 4.5,
        reviews: 128,
        badge: "POPULAR",
        image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=700&q=85",
        description: "Realme smartphone with 5G connectivity, AMOLED display and powerful performance."
    },
    {
        id: 102,
        name: "Realme GT 6T 5G",
        category: "Realme",
        price: 29999,
        oldPrice: 33999,
        rating: 4.7,
        reviews: 96,
        badge: "BESTSELLER",
        image: "https://images.unsplash.com/photo-1605236453806-6ff36851218e?w=700&q=85",
        description: "Powerful Realme smartphone designed for gaming, entertainment and multitasking."
    },
    {
        id: 103,
        name: "Redmi Note 12 Pro 5G",
        category: "Redmi",
        price: 24999,
        oldPrice: 27999,
        rating: 4.6,
        reviews: 145,
        badge: "POPULAR",
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=700&q=85",
        description: "Redmi smartphone featuring a premium display, excellent camera and 5G connectivity."
    },
    {
        id: 104,
        name: "Redmi Note 13 Pro 5G",
        category: "Redmi",
        price: 25999,
        oldPrice: 29999,
        rating: 4.7,
        reviews: 112,
        badge: "TOP PICK",
        image: "https://images.unsplash.com/photo-1598327105666-5e4a5f4a4b7d?w=700&q=85",
        description: "Redmi smartphone with a high-resolution camera and smooth everyday performance."
    },
    {
        id: 105,
        name: "Samsung Galaxy S24",
        category: "Samsung",
        price: 59999,
        oldPrice: 74999,
        rating: 4.8,
        reviews: 187,
        badge: "FEATURED",
        image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=700&q=85",
        description: "Samsung flagship smartphone with premium performance and advanced camera features."
    },
    {
        id: 106,
        name: "Samsung Galaxy A55 5G",
        category: "Samsung",
        price: 36999,
        oldPrice: 39999,
        rating: 4.6,
        reviews: 89,
        badge: "POPULAR",
        image: "https://images.unsplash.com/photo-1605236453806-6ff36851218e?w=700&q=85",
        description: "Samsung Galaxy smartphone with a stylish design and reliable performance."
    },
    {
        id: 107,
        name: "Apple iPhone 15 Pro",
        category: "iPhone",
        price: 109900,
        oldPrice: 134900,
        rating: 4.9,
        reviews: 250,
        badge: "PREMIUM",
        image: "https://images.unsplash.com/photo-1696446701796-da61225697cc?w=700&q=85",
        description: "Apple iPhone 15 Pro with titanium design, advanced camera system and powerful performance."
    },
    {
        id: 108,
        name: "Apple iPhone 15",
        category: "iPhone",
        price: 69900,
        oldPrice: 79900,
        rating: 4.8,
        reviews: 195,
        badge: "BESTSELLER",
        image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=700&q=85",
        description: "Apple iPhone featuring a beautiful display, excellent camera and smooth performance."
    },
    {
        id: 109,
        name: "Nokia G42 5G",
        category: "Nokia",
        price: 12999,
        oldPrice: 15999,
        rating: 4.3,
        reviews: 72,
        badge: "VALUE",
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=700&q=85",
        description: "Nokia smartphone with 5G connectivity and dependable everyday performance."
    },
    {
        id: 110,
        name: "Nokia X30 5G",
        category: "Nokia",
        price: 24999,
        oldPrice: 29999,
        rating: 4.5,
        reviews: 65,
        badge: "FEATURED",
        image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=700&q=85",
        description: "Nokia smartphone with a premium design and modern smartphone features."
    }
];


// ==========================================
// GLOBAL VARIABLES
// ==========================================

const $ = selector => document.querySelector(selector);

const money = value =>
    new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0
    }).format(value);

let activeCategory = "All";
let searchTerm = "";

let cart = JSON.parse(
    localStorage.getItem("svltCart") || "[]"
);

let wishlist = JSON.parse(
    localStorage.getItem("svltWishlist") || "[]"
);

let toastTimer;


// ==========================================
// SAVE DATA
// ==========================================

function saveState() {

    localStorage.setItem(
        "svltCart",
        JSON.stringify(cart)
    );

    localStorage.setItem(
        "svltWishlist",
        JSON.stringify(wishlist)
    );

}


// ==========================================
// TOAST MESSAGE
// ==========================================

function showToast(message) {

    const toast = $("#toast");

    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2200);

}


// ==========================================
// GET VISIBLE PRODUCTS
// ==========================================

function getVisibleProducts() {

    let list = products.filter(product =>

        (
            activeCategory === "All" ||
            product.category === activeCategory
        ) &&

        (
            product.name.toLowerCase().includes(searchTerm) ||
            product.category.toLowerCase().includes(searchTerm)
        )

    );

    const sortSelect = $("#sortSelect");
    const sort = sortSelect ? sortSelect.value : "";

    if (sort === "low") {
        list.sort((a, b) => a.price - b.price);
    }

    if (sort === "high") {
        list.sort((a, b) => b.price - a.price);
    }

    if (sort === "name") {
        list.sort((a, b) =>
            a.name.localeCompare(b.name)
        );
    }

    return list;

}


// ==========================================
// DISPLAY PRODUCTS
// ==========================================

function renderProducts() {

    const productGrid = $("#productGrid");

    if (!productGrid) return;

    const list = getVisibleProducts();

    productGrid.innerHTML = list.map(product => `

        <article class="product-card">

            <div class="product-image" data-view="${product.id}">

                <span class="product-badge">
                    ${product.badge}
                </span>

                <button
                    class="heart-btn ${wishlist.includes(product.id) ? "saved" : ""}"
                    data-wish="${product.id}"
                    aria-label="Toggle wishlist"
                >
                    ${wishlist.includes(product.id) ? "♥" : "♡"}
                </button>

                <img
                    src="${product.image}"
                    alt="${product.name}"
                    loading="lazy"
                    onerror="this.onerror=null;this.src='https://placehold.co/500x400/f1f4fa/52627a?text=Product+Image'"
                >

            </div>

            <div class="product-info">

                <span class="product-category">
                    ${product.category}
                </span>

                <h3 data-view="${product.id}">
                    ${product.name}
                </h3>

                <div class="rating">
                    ★ ${product.rating}
                    <span>(${product.reviews} reviews)</span>
                </div>

                <div class="price-row">

                    <span class="price">
                        ${money(product.price)}
                    </span>

                    <span class="old-price">
                        ${money(product.oldPrice)}
                    </span>

                </div>

                <button
                    class="add-btn"
                    data-add="${product.id}"
                >
                    ＋ Add to cart
                </button>

            </div>

        </article>

    `).join("");

    const resultCount = $("#resultCount");
    const productsTitle = $("#productsTitle");
    const emptyState = $("#emptyState");
    const clearFilter = $("#clearFilter");

    if (resultCount) {
        resultCount.textContent =
            `Showing ${list.length} product${list.length === 1 ? "" : "s"}`;
    }

    if (productsTitle) {
        productsTitle.textContent =
            activeCategory === "All" ? "Popular products" : activeCategory;
    }

    if (emptyState) {
        emptyState.classList.toggle("hidden", list.length !== 0);
    }

    productGrid.classList.toggle("hidden", list.length === 0);

    if (clearFilter) {
        clearFilter.classList.toggle(
            "hidden",
            activeCategory === "All" && !searchTerm
        );
    }

}


// ==========================================
// CATEGORY FILTER
// ==========================================

function setCategory(category) {

    activeCategory = category;
    searchTerm = "";

    const searchInput = $("#searchInput");

    if (searchInput) {
        searchInput.value = "";
    }

    document.querySelectorAll(".nav-category").forEach(button => {

        button.classList.toggle(
            "active",
            button.dataset.category === category
        );

    });

    renderProducts();

    $("#products")?.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}


// ==========================================
// ADD TO CART
// ==========================================

function addToCart(id) {

    const product = products.find(
        product => product.id === id
    );

    if (!product) return;

    const item = cart.find(
        item => Number(item.id) === id
    );

    if (item) {
        item.qty = Number(item.qty) + 1;
    } else {
        cart.push({
            id: id,
            qty: 1
        });
    }

    saveState();
    renderCart();

    showToast("Added to your cart");

}


// ==========================================
// WISHLIST
// ==========================================

function toggleWishlist(id) {

    wishlist = wishlist.includes(id)

        ? wishlist.filter(item => item !== id)

        : [...wishlist, id];

    saveState();
    renderProducts();

    showToast(
        wishlist.includes(id)
            ? "Added to wishlist"
            : "Removed from wishlist"
    );

}


// ==========================================
// CART DETAILS
// ==========================================

function cartDetails() {

    return cart.map(item => {

        const product = products.find(
            product => product.id === Number(item.id)
        );

        const qty = Number(item.qty);

        if (!product || !Number.isInteger(qty) || qty <= 0) {
            return null;
        }

        return {
            ...product,
            qty: qty
        };

    }).filter(Boolean);

}


// ==========================================
// DISPLAY CART
// ==========================================

function renderCart() {

    const items = cartDetails();

    const count = items.reduce(
        (sum, product) => sum + product.qty,
        0
    );

    const cartCount = $("#cartCount");
    const drawerCount = $("#drawerCount");
    const cartSubtotal = $("#cartSubtotal");
    const cartItems = $("#cartItems");

    if (cartCount) {
        cartCount.textContent = count;
    }

    if (drawerCount) {
        drawerCount.textContent = `(${count})`;
    }

    const subtotal = items.reduce(
        (sum, product) =>
            sum + product.price * product.qty,
        0
    );

    if (cartSubtotal) {
        cartSubtotal.textContent = money(subtotal);
    }

    if (!cartItems) return;

    cartItems.innerHTML = items.length

        ? items.map(product => `

            <div class="cart-row">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                    onerror="this.onerror=null;this.src='https://placehold.co/150x150?text=Product'"
                >

                <div>

                    <h4>${product.name}</h4>

                    <small>${money(product.price)}</small>

                    <div class="quantity-control">

                        <button
                            data-qty="${product.id}"
                            data-change="-1"
                            aria-label="Decrease quantity"
                        >
                            −
                        </button>

                        <span>${product.qty}</span>

                        <button
                            data-qty="${product.id}"
                            data-change="1"
                            aria-label="Increase quantity"
                        >
                            +
                        </button>

                    </div>

                    <button
                        class="remove-item"
                        data-remove="${product.id}"
                    >
                        Remove
                    </button>

                </div>

                <b>
                    ${money(product.price * product.qty)}
                </b>

            </div>

        `).join("")

        : `

            <div class="cart-empty">

                🛍️

                <strong>Your cart is empty</strong>

                Looks like you haven't added anything yet.

            </div>

        `;

}


// ==========================================
// OPEN CART DRAWER
// ==========================================

function openCart() {

    $("#overlay")?.classList.remove("hidden");
    $("#cartDrawer")?.classList.add("open");

    $("#cartDrawer")?.setAttribute(
        "aria-hidden",
        "false"
    );

    document.body.style.overflow = "hidden";

}


// ==========================================
// CLOSE CART DRAWER
// ==========================================

function closeCart() {

    $("#overlay")?.classList.add("hidden");
    $("#cartDrawer")?.classList.remove("open");

    $("#cartDrawer")?.setAttribute(
        "aria-hidden",
        "true"
    );

    document.body.style.overflow = "";

}


// ==========================================
// PRODUCT DETAILS POPUP
// ==========================================

function showProduct(id) {

    const product = products.find(
        product => product.id === id
    );

    if (!product) return;

    const modalContent = $("#modalContent");

    if (!modalContent) return;

    modalContent.innerHTML = `

        <div class="modal-product">

            <img
                src="${product.image}"
                alt="${product.name}"
                onerror="this.onerror=null;this.src='https://placehold.co/500x400?text=Product+Image'"
            >

            <div>

                <span class="product-category">
                    ${product.category}
                </span>

                <h2 id="modalTitle">
                    ${product.name}
                </h2>

                <div class="rating">
                    ★ ${product.rating}
                    <span>(${product.reviews} reviews)</span>
                </div>

                <div class="price">
                    ${money(product.price)}

                    <span class="old-price">
                        ${money(product.oldPrice)}
                    </span>
                </div>

                <p>${product.description}</p>

                <p>
                    <b>Availability:</b>
                    In stock (demo)
                </p>

                <button
                    class="primary-btn"
                    data-add="${product.id}"
                >
                    Add to cart
                    <span>→</span>
                </button>

            </div>

        </div>

    `;

    $("#overlay")?.classList.remove("hidden");
    $("#productModal")?.classList.remove("hidden");

    document.body.style.overflow = "hidden";

}


// ==========================================
// CLOSE PRODUCT POPUP
// ==========================================

function closeModal() {

    $("#productModal")?.classList.add("hidden");

    if (!$("#cartDrawer")?.classList.contains("open")) {

        $("#overlay")?.classList.add("hidden");

        document.body.style.overflow = "";

    }

}


// ==========================================
// PRODUCT SEARCH
// ==========================================

function applySearch() {

    const searchInput = $("#searchInput");

    if (!searchInput) return;

    searchTerm = searchInput.value.trim().toLowerCase();

    activeCategory = "All";

    document.querySelectorAll(".nav-category").forEach(button => {

        button.classList.toggle(
            "active",
            button.dataset.category === "All"
        );

    });

    renderProducts();

    $("#products")?.scrollIntoView({
        behavior: "smooth"
    });

}


// ==========================================
// GLOBAL CLICK EVENTS
// ==========================================

document.addEventListener("click", event => {

    const category = event.target.closest("[data-category]");

    if (category) {
        setCategory(category.dataset.category);
        return;
    }

    const add = event.target.closest("[data-add]");

    if (add) {
        addToCart(Number(add.dataset.add));
        return;
    }

    const wish = event.target.closest("[data-wish]");

    if (wish) {
        event.stopPropagation();
        toggleWishlist(Number(wish.dataset.wish));
        return;
    }

    const view = event.target.closest("[data-view]");

    if (view) {
        showProduct(Number(view.dataset.view));
        return;
    }

    const qty = event.target.closest("[data-qty]");

    if (qty) {

        const id = Number(qty.dataset.qty);
        const change = Number(qty.dataset.change);

        const item = cart.find(
            item => Number(item.id) === id
        );

        if (item) {

            item.qty = Number(item.qty) + change;

            if (item.qty <= 0) {
                cart = cart.filter(
                    item => Number(item.id) !== id
                );
            }

        }

        saveState();
        renderCart();

        return;
    }

    const remove = event.target.closest("[data-remove]");

    if (remove) {

        cart = cart.filter(
            item => Number(item.id) !== Number(remove.dataset.remove)
        );

        saveState();
        renderCart();

        showToast("Product removed from cart");

        return;
    }

});


// ==========================================
// SEARCH FORM
// ==========================================

$("#searchForm")?.addEventListener("submit", event => {

    event.preventDefault();
    applySearch();

});


// ==========================================
// SORT PRODUCTS
// ==========================================

$("#sortSelect")?.addEventListener("change", renderProducts);


// ==========================================
// CLEAR FILTER
// ==========================================

$("#clearFilter")?.addEventListener("click", () => {

    setCategory("All");

});


// ==========================================
// RESET SHOP
// ==========================================

$("#resetShop")?.addEventListener("click", () => {

    setCategory("All");

});


// ==========================================
// SHOP NOW BUTTON
// ==========================================

$("#shopNow")?.addEventListener("click", () => {

    $("#shop")?.scrollIntoView({
        behavior: "smooth"
    });

});


// ==========================================
// CART PAGE NAVIGATION
// ==========================================

// Cart icon opens separate cart page

$("#cartNav")?.addEventListener("click", () => {

    window.location.href = "cart.html";

});


// ==========================================
// CART DRAWER BUTTONS
// ==========================================

$("#closeCart")?.addEventListener("click", closeCart);

$("#continueShopping")?.addEventListener("click", closeCart);


// ==========================================
// OVERLAY
// ==========================================

$("#overlay")?.addEventListener("click", () => {

    closeCart();
    closeModal();

});


// ==========================================
// CLOSE PRODUCT MODAL
// ==========================================

$("#closeModal")?.addEventListener("click", closeModal);


// ==========================================
// WISHLIST NAVIGATION
// ==========================================

$("#wishlistNav")?.addEventListener("click", () => {

    activeCategory = "All";
    searchTerm = "";

    const searchInput = $("#searchInput");

    if (searchInput) {
        searchInput.value = "";
    }

    const saved = products.filter(product =>
        wishlist.includes(product.id)
    );

    const productsTitle = $("#productsTitle");
    const resultCount = $("#resultCount");
    const productGrid = $("#productGrid");
    const emptyState = $("#emptyState");
    const clearFilter = $("#clearFilter");

    if (!productGrid) return;

    if (productsTitle) {
        productsTitle.textContent = "Your wishlist";
    }

    if (resultCount) {
        resultCount.textContent =
            `${saved.length} saved product${saved.length === 1 ? "" : "s"}`;
    }

    productGrid.innerHTML = saved.map(product => `

        <article class="product-card">

            <div class="product-image" data-view="${product.id}">

                <span class="product-badge">
                    SAVED
                </span>

                <button
                    class="heart-btn saved"
                    data-wish="${product.id}"
                    aria-label="Remove from wishlist"
                >
                    ♥
                </button>

                <img
                    src="${product.image}"
                    alt="${product.name}"
                >

            </div>

            <div class="product-info">

                <span class="product-category">
                    ${product.category}
                </span>

                <h3 data-view="${product.id}">
                    ${product.name}
                </h3>

                <div class="price-row">

                    <span class="price">
                        ${money(product.price)}
                    </span>

                </div>

                <button
                    class="add-btn"
                    data-add="${product.id}"
                >
                    ＋ Add to cart
                </button>

            </div>

        </article>

    `).join("");

    if (emptyState) {
        emptyState.classList.toggle("hidden", saved.length !== 0);
    }

    productGrid.classList.toggle("hidden", saved.length === 0);

    if (clearFilter) {
        clearFilter.classList.remove("hidden");
    }

    $("#products")?.scrollIntoView({
        behavior: "smooth"
    });

});


// ==========================================
// PROCEED TO CART PAGE
// ==========================================

$("#checkoutBtn")?.addEventListener("click", () => {

    if (cartDetails().length === 0) {

        showToast("Your cart is empty");

        return;

    }

    // Save cart before navigation

    saveState();

    // Navigate to separate cart page

    window.location.href = "cart.html";

});


// ==========================================
// NEWSLETTER SUBSCRIPTION
// ==========================================

$("#newsletterForm")?.addEventListener("submit", event => {

    event.preventDefault();

    const newsletterMessage = $("#newsletterMessage");
    const newsletterEmail = $("#newsletterEmail");

    if (newsletterMessage) {
        newsletterMessage.textContent =
            "Thanks for subscribing! (Demo only)";
    }

    if (newsletterEmail) {
        newsletterEmail.value = "";
    }

});


// ==========================================
// KEYBOARD ESCAPE
// ==========================================

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        closeCart();
        closeModal();

    }

});


// ==========================================
// FOOTER YEAR
// ==========================================

const year = $("#year");

if (year) {
    year.textContent = new Date().getFullYear();
}


// ==========================================
// INITIAL PAGE LOAD
// ==========================================

renderProducts();

renderCart();
