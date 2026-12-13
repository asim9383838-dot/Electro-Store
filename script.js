// Electro Store demo data and interactions
const products = [
    { id: 1, name: "iPhone 15 Pro 256GB", category: "Mobiles", price: 419999, image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=85", badge: "BEST SELLER", rating: "(128)" },
    { id: 2, name: "Samsung Galaxy S24 Ultra", category: "Mobiles", price: 369999, image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=600&q=85", badge: "", rating: "(96)" },
    { id: 3, name: "MacBook Air M2 13-inch", category: "Laptops", price: 329999, image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=600&q=85", badge: "", rating: "(74)" },
    { id: 4, name: "Sony WH-1000XM5", category: "Audio", price: 119999, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=85", badge: "", rating: "(52)" },
    { id: 5, name: "Apple Watch Series 9", category: "Wearables", price: 139999, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=85", badge: "", rating: "(68)" },
    { id: 6, name: "DJI Mini 4 Pro Drone", category: "Cameras", price: 289999, image: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?auto=format&fit=crop&w=600&q=85", badge: "NEW", rating: "(41)" },
    { id: 7, name: "iPad Air Tablet", category: "Tablets", price: 219999, image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=600&q=85", badge: "NEW", rating: "(34)" },
    { id: 8, name: "JBL Portable Speaker", category: "Audio", price: 24999, image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=600&q=85", badge: "", rating: "(87)" },
    { id: 9, name: "Wireless Gaming Controller", category: "Gaming", price: 18999, image: "https://images.unsplash.com/photo-1592840496694-26d035b52b48?auto=format&fit=crop&w=600&q=85", badge: "", rating: "(45)" },
    { id: 10, name: "Canon EOS Camera", category: "Cameras", price: 249999, image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=600&q=85", badge: "NEW", rating: "(29)" },
    { id: 11, name: "Wireless Earbuds", category: "Accessories", price: 14999, image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=600&q=85", badge: "", rating: "(112)" },
    { id: 12, name: "Premium Laptop", category: "Laptops", price: 279999, image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=85", badge: "", rating: "(57)" },
    { id: 13, name: "Fitness Smart Watch", category: "Wearables", price: 18999, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=85", badge: "NEW", rating: "(23)" },
    { id: 14, name: "Wireless Earbuds Case", category: "Accessories", price: 4999, image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=600&q=85", badge: "", rating: "(18)" },
    { id: 15, name: "Home Ink Printer", category: "Printers", price: 32999, image: "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&w=600&q=85", badge: "NEW", rating: "(12)" },
    { id: 16, name: "Wi-Fi Router", category: "Networking", price: 11999, image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=600&q=85", badge: "", rating: "(16)" },
    { id: 17, name: "Google Pixel 8", category: "Mobiles", price: 189999, image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=600&q=85", badge: "NEW", rating: "(32)" },
    { id: 18, name: "Gaming Laptop RTX", category: "Laptops", price: 489999, image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=600&q=85", badge: "HOT", rating: "(44)" },
    { id: 19, name: "Bluetooth Headphones", category: "Audio", price: 8999, image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=600&q=85", badge: "", rating: "(28)" },
    { id: 20, name: "Samsung Galaxy Tab", category: "Tablets", price: 159999, image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=600&q=85", badge: "NEW", rating: "(19)" },
    { id: 21, name: "Wireless Gaming Headset", category: "Gaming", price: 22999, image: "https://images.unsplash.com/photo-1599669454699-248893623440?auto=format&fit=crop&w=600&q=85", badge: "", rating: "(21)" },
    { id: 22, name: "Mirrorless Camera", category: "Cameras", price: 319999, image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=600&q=85", badge: "NEW", rating: "(17)" },
    { id: 23, name: "Smart Watch Pro", category: "Wearables", price: 27999, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=85", badge: "", rating: "(26)" },
    { id: 24, name: "USB-C Fast Charger", category: "Accessories", price: 4999, image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=600&q=85", badge: "", rating: "(39)" },
    { id: 25, name: "Wireless All-in-One Printer", category: "Printers", price: 45999, image: "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&w=600&q=85", badge: "NEW", rating: "(11)" },
    { id: 26, name: "Mesh Wi-Fi System", category: "Networking", price: 24999, image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=600&q=85", badge: "", rating: "(14)" },
    { id: 27, name: "4K Smart Television", category: "TVs", price: 189999, image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=600&q=85", badge: "NEW", rating: "(22)" },
    { id: 28, name: "Smart Home Security Camera", category: "Smart Home", price: 15999, image: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=600&q=85", badge: "", rating: "(13)" },
    { id: 29, name: "Portable SSD 1TB", category: "Storage", price: 22999, image: "assets/storage-drive.svg", badge: "NEW", rating: "(18)" },
    { id: 30, name: "Graphics Card", category: "Components", price: 149999, image: "https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=600&q=85", badge: "HOT", rating: "(31)" }
];

const money = amount => "Rs. " + new Intl.NumberFormat("en-PK").format(amount);
const productGrid = document.getElementById("productGrid");
const latestGrid = document.getElementById("latestGrid");
const searchInput = document.getElementById("searchInput");
const cartCount = document.getElementById("cartCount");
const cartDrawer = document.getElementById("cartDrawer");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const toast = document.getElementById("toast");

let activeCategory = "All";
let searchTerm = "";
let cart = [];

function productCard(product) {
    return `
        <article class="product-card">
            ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ""}
            <button class="favorite-button" aria-label="Add ${product.name} to favorites" data-favorite="${product.id}">♡</button>
            <button class="product-details-trigger" type="button" data-details="${product.id}" aria-label="View details for ${product.name}"><div class="product-image"><img src="${product.image}" alt="${product.name}" loading="lazy"></div><h3>${product.name}</h3></button>
            <div class="product-price">${money(product.price)}</div>
            <div class="product-rating">★★★★★ <span>${product.rating}</span></div>
            <button class="add-cart" data-add="${product.id}">ADD TO CART</button>
        </article>`;
}

function renderProducts() {
    const filtered = products.filter(product => {
        // Search always checks the complete catalogue, not only the selected category.
        const searchableText = [
            product.name,
            product.category,
            product.badge,
            String(product.price)
        ].join(" ").toLowerCase();

        const searchMatch = searchableText.includes(searchTerm);
        const categoryMatch = searchTerm
            ? true
            : (activeCategory === "All" || product.category === activeCategory);

        return categoryMatch && searchMatch;
    });

    productGrid.innerHTML = filtered.length
        ? filtered.map(productCard).join("")
        : '<p class="no-results">No products found. Try another product name or category.</p>';

    const latestProducts = filtered.filter(product => product.badge === "NEW");
    latestGrid.innerHTML = latestProducts.length
        ? latestProducts.map(productCard).join("")
        : '<p class="no-results">No new arrivals found in this selection.</p>';

    const sectionTitle = document.querySelector("#best-sellers .section-heading h2");
    if (sectionTitle) {
        if (searchTerm) {
            sectionTitle.textContent = `Search Results (${filtered.length})`;
        } else {
            sectionTitle.textContent = activeCategory === "All"
                ? "All Products"
                : `${activeCategory} Products`;
        }
    }

    document.querySelectorAll(".category-card").forEach(card => {
        card.classList.toggle(
            "selected",
            !searchTerm && card.dataset.category === activeCategory
        );
    });
}

function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    window.setTimeout(() => toast.classList.remove("show"), 2200);
}

function addToCart(id) {
    const product = products.find(item => item.id === id);
    const existing = cart.find(item => item.id === id);
    if (existing) existing.quantity += 1;
    else cart.push({ ...product, quantity: 1 });
    updateCart();
    showToast(`${product.name} added to cart`);
}

function updateCart() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    cartCount.textContent = count;
    cartTotal.textContent = money(total);
    if (!cart.length) {
        cartItems.innerHTML = '<p class="empty-cart">Your cart is empty.</p>';
        return;
    }
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-line">
            <img src="${item.image}" alt="${item.name}">
            <div><strong>${item.name}</strong><small>${item.quantity} × ${money(item.price)}</small><div class="quantity-controls"><button type="button" data-quantity="${item.id}" data-change="-1" aria-label="Decrease quantity">−</button><span>${item.quantity}</span><button type="button" data-quantity="${item.id}" data-change="1" aria-label="Increase quantity">+</button></div></div>
            <button class="remove-item" data-remove="${item.id}">Remove</button>
        </div>`).join("");
}

function openCart() { document.body.classList.add("cart-open"); }
function closeCart() { document.body.classList.remove("cart-open"); }

const modalBackdrop = document.getElementById("modalBackdrop");
const modalContent = document.getElementById("modalContent");
const modalTitle = () => modalContent.querySelector("h2");
function openModal(html) {
    modalContent.innerHTML = html;
    modalBackdrop.classList.add("open");
    modalBackdrop.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
}
function closeModal() {
    modalBackdrop.classList.remove("open");
    modalBackdrop.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
}
function showProductDetails(id) {
    const product = products.find(item => item.id === id);
    if (!product) return;
    openModal(`<div class="product-detail-modal"><img src="${product.image}" alt="${product.name}"><div><span class="eyebrow">${product.category}</span><h2>${product.name}</h2><p class="product-price">${money(product.price)}</p><p>Explore this product from Electro Store. Product availability and final order confirmation will be verified by the store.</p><button class="primary-button" type="button" data-add="${product.id}">ADD TO CART →</button></div></div>`);
}
function showCheckout() {
    if (!cart.length) { showToast("Your cart is empty."); return; }
    const summary = cart.map(item => `<li>${item.name} × ${item.quantity} — ${money(item.price * item.quantity)}</li>`).join("");
    openModal(`<h2>Checkout</h2><p class="modal-note">Demo checkout only — this form does not charge a payment or save an order to a server.</p><ul class="checkout-summary">${summary}</ul><p class="checkout-total">Order total: <strong>${money(cart.reduce((sum, item) => sum + item.price * item.quantity, 0))}</strong></p><form id="checkoutForm" class="modal-form"><label>Full name<input name="name" required placeholder="Your full name"></label><label>Phone number<input name="phone" type="tel" required placeholder="03XX XXXXXXX"></label><label>Delivery address<textarea name="address" rows="3" required placeholder="House, street, city"></textarea></label><button class="primary-button" type="submit">PLACE DEMO ORDER</button></form>`);
}
const infoContent = {
    shipping: ["Shipping Policy", "Delivery charges, delivery areas and estimated delivery times should be confirmed with the store before an order is placed. Free delivery promotion applies to qualifying orders as displayed on the website."],
    returns: ["Returns & Refunds", "Please contact the store with your order details if an item arrives damaged or incorrect. The store should confirm return eligibility, time limits and refund method before purchase."],
    faqs: ["Frequently Asked Questions", "How do I order? Add products to your cart and continue to the demo checkout. Is online payment available? Not yet; a payment provider and secure backend must be connected. How can I contact the store? Use the contact form or WhatsApp link."],
    privacy: ["Privacy Policy", "This front-end demo does not send form information to a server. Before launching, add a real privacy policy explaining what customer information is collected, why it is used, how it is stored and how customers can contact the store."],
    terms: ["Terms & Conditions", "Product prices, stock, delivery and warranty details must be confirmed by the store. This demo website does not process real payments or create server-side orders. Add your final business terms before publishing." ]
};

document.addEventListener("click", event => {
    const addButton = event.target.closest("[data-add]");
    const removeButton = event.target.closest("[data-remove]");
    const favoriteButton = event.target.closest("[data-favorite]");
    const categoryButton = event.target.closest("[data-category]");
    const categoryLink = event.target.closest("[data-category-link]");
    const detailButton = event.target.closest("[data-details]");
    const quantityButton = event.target.closest("[data-quantity]");
    const infoLink = event.target.closest("[data-info]");
    const shareButton = event.target.closest("[data-share]");

    if (detailButton) showProductDetails(Number(detailButton.dataset.details));
    if (addButton) {
        addToCart(Number(addButton.dataset.add));
        if (modalBackdrop.classList.contains("open")) closeModal();
    }
    if (quantityButton) {
        const item = cart.find(product => product.id === Number(quantityButton.dataset.quantity));
        if (item) {
            item.quantity += Number(quantityButton.dataset.change);
            if (item.quantity <= 0) cart = cart.filter(product => product.id !== item.id);
            updateCart();
        }
    }
    if (infoLink) {
        event.preventDefault();
        const content = infoContent[infoLink.dataset.info];
        if (content) openModal(`<h2>${content[0]}</h2><p>${content[1]}</p>`);
    }
    if (shareButton) {
        const shareText = `Check out Electro Store: ${window.location.href}`;
        if (navigator.share) navigator.share({ title: "Electro Store", text: shareText }).catch(() => {});
        else if (navigator.clipboard) navigator.clipboard.writeText(shareText).then(() => showToast("Store link copied. Share it on " + shareButton.dataset.share));
        else showToast("Copy your website link to share it on " + shareButton.dataset.share);
    }

    if (removeButton) {
        const id = Number(removeButton.dataset.remove);
        cart = cart.filter(item => item.id !== id);
        updateCart();
    }

    if (favoriteButton) {
        favoriteButton.classList.toggle("liked");
        favoriteButton.textContent = favoriteButton.classList.contains("liked") ? "♥" : "♡";
    }

    if (categoryButton) {
        activeCategory = categoryButton.dataset.category;
        searchInput.value = "";
        searchTerm = "";
        renderProducts();
        document.getElementById("best-sellers").scrollIntoView({ behavior: "smooth" });
    }

    if (categoryLink) {
        activeCategory = categoryLink.dataset.categoryLink;
        searchInput.value = "";
        searchTerm = "";
        renderProducts();
        document.getElementById("best-sellers").scrollIntoView({ behavior: "smooth" });
    }
});

searchInput.addEventListener("input", event => {
    searchTerm = event.target.value.trim().toLowerCase();
    // Typing in search clears the selected category so results are global.
    activeCategory = "All";
    renderProducts();
    if (searchTerm) {
        document.getElementById("best-sellers").scrollIntoView({ behavior: "smooth", block: "start" });
    }
});

searchInput.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        searchInput.value = "";
        searchTerm = "";
        activeCategory = "All";
        renderProducts();
    }
});

document.getElementById("cartButton").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
document.getElementById("cartOverlay").addEventListener("click", closeCart);
document.getElementById("checkoutButton").addEventListener("click", showCheckout);
document.getElementById("accountButton").addEventListener("click", () => {
    openModal(`<h2>My Account</h2><p class="modal-note">Account sign-in is a front-end demo. Connect an authentication backend to create real customer accounts.</p><form id="accountForm" class="modal-form"><label>Email address<input type="email" name="email" required placeholder="you@example.com"></label><label>Password<input type="password" name="password" required minlength="6" placeholder="At least 6 characters"></label><button class="primary-button" type="submit">SIGN IN (DEMO)</button></form>`);
});
document.getElementById("modalClose").addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", event => { if (event.target === modalBackdrop) closeModal(); });
document.addEventListener("keydown", event => { if (event.key === "Escape") { closeModal(); closeCart(); } });
document.addEventListener("submit", event => {
    if (event.target.id === "accountForm") {
        event.preventDefault();
        showToast("Demo sign-in checked. Connect a secure account system for real login.");
        closeModal();
    }
    if (event.target.id === "checkoutForm") {
        event.preventDefault();
        const formData = new FormData(event.target);
        const orderNumber = "DEMO-" + Math.floor(10000 + Math.random() * 90000);
        const orderText = `Demo order ${orderNumber}\nName: ${formData.get("name")}\nPhone: ${formData.get("phone")}\nAddress: ${formData.get("address")}\nTotal: ${money(cart.reduce((sum, item) => sum + item.price * item.quantity, 0))}`;
        openModal(`<h2>Demo order prepared!</h2><p>Your reference is <strong>${orderNumber}</strong>.</p><p class="modal-note">This is a local demo only. No order was sent to the store and no payment was taken.</p><button class="primary-button" type="button" id="copyOrderButton">COPY ORDER DETAILS</button>`);
        document.getElementById("copyOrderButton").addEventListener("click", () => { if (navigator.clipboard) navigator.clipboard.writeText(orderText).then(() => showToast("Demo order details copied.")); else showToast("Clipboard is unavailable in this browser."); });
        cart = [];
        updateCart();
    }
});

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
});
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
}));

document.getElementById("contactForm").addEventListener("submit", event => {
    event.preventDefault();
    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const message = document.getElementById("contactMessage").value.trim();
    const subject = encodeURIComponent("Electro Store enquiry from " + name);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    document.getElementById("contactFeedback").textContent = "Your email app will open with the message prepared. Send it there to contact the store.";
    window.location.href = `mailto:info@electrostore.com?subject=${subject}&body=${body}`;
});

document.getElementById("newsletterForm").addEventListener("submit", event => {
    event.preventDefault();
    const email = document.getElementById("newsletterEmail").value.trim();
    if (email) {
        document.getElementById("newsletterMessage").textContent = "Email checked! Connect a newsletter service to save subscribers.";
        event.target.reset();
    }
});

// Gracefully handle any remote image that fails to load.
document.addEventListener("error", event => {
    const image = event.target;
    if (!(image instanceof HTMLImageElement) || image.dataset.fallbackApplied === "true") return;

    image.dataset.fallbackApplied = "true";
    const wrapper = image.parentElement;
    if (wrapper) {
        wrapper.classList.add("image-fallback");
        wrapper.dataset.label = image.alt || "Product image";
    }
    image.remove();
}, true);

renderProducts();
updateCart();
