// js/product.js - Logika Pencarian, Filter, Sorting, dan Render Produk

document.addEventListener("DOMContentLoaded", () => {
    if (typeof products !== "undefined") {
        displayProducts(products);
        setupFilters();
    }
});

// Fungsi Menampilkan Produk ke Grid HTML
function displayProducts(productsToDisplay) {
    const gridContainer = document.getElementById("product-grid");
    if (!gridContainer) return;

    gridContainer.innerHTML = "";

    if (productsToDisplay.length === 0) {
        gridContainer.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 40px; color: #757575;">
                <h3>Produk tidak ditemukan</h3>
                <p>Coba gunakan kata kunci atau filter kategori yang lain.</p>
            </div>
        `;
        return;
    }

    productsToDisplay.forEach(product => {
        const card = document.createElement("div");
        card.className = "product-card";
        card.innerHTML = `
            <div>
                <img src="${product.image}" alt="${product.name}" class="product-img" onerror="this.src='https://via.placeholder.com/200x180?text=IwaShoope'">
                <div class="product-info">
                    <span style="font-size: 12px; color: #757575; text-transform: uppercase;">${product.category}</span>
                    <h3 class="product-title">${product.name}</h3>
                    <div class="product-price">Rp ${product.price.toLocaleString('id-ID')}</div>
                    <div class="product-rating">★ ${product.rating} <span style="font-size: 12px; color: #757575;">(Stok: ${product.stock})</span></div>
                </div>
            </div>
            <div class="card-actions">
                <button class="btn-primary" onclick="viewDetail(${product.id})" style="flex: 1; padding: 8px; font-size: 13px;">Detail</button>
                <button class="btn-accent" onclick="addToCart(${product.id})" style="padding: 8px 12px; font-size: 13px;"><i class="fas fa-cart-plus"></i></button>
            </div>
        `;
        gridContainer.appendChild(card);
    });
}

// Konfigurasi Filter dan Pencarian Real-Time
function setupFilters() {
    const searchInput = document.getElementById("search-input");
    const categoryFilter = document.getElementById("category-filter");
    const sortFilter = document.getElementById("sort-filter");
    const priceFilter = document.getElementById("price-filter");

    function applyFilters() {
        let result = [...products];

        // Filter Berdasarkan Nama (Search)
        if (searchInput && searchInput.value.trim() !== "") {
            const keyword = searchInput.value.toLowerCase();
            result = result.filter(p => p.name.toLowerCase().includes(keyword));
        }

        // Filter Berdasarkan Kategori
        if (categoryFilter && categoryFilter.value !== "" && categoryFilter.value !== "all") {
            result = result.filter(p => p.category === categoryFilter.value);
        }

        // Filter Berdasarkan Rentang Harga
        if (priceFilter && priceFilter.value !== "") {
            const [min, max] = priceFilter.value.split("-").map(Number);
            if (max) {
                result = result.filter(p => p.price >= min && p.price <= max);
            } else {
                result = result.filter(p => p.price >= min);
            }
        }

        // Sorting Produk
        if (sortFilter) {
            const sortVal = sortFilter.value;
            if (sortVal === "low-high") {
                result.sort((a, b) => a.price - b.price);
            } else if (sortVal === "high-low") {
                result.sort((a, b) => b.price - a.price);
            } else if (sortVal === "rating") {
                result.sort((a, b) => b.rating - a.rating);
            }
        }

        displayProducts(result);
    }

    if (searchInput) searchInput.addEventListener("input", applyFilters);
    if (categoryFilter) categoryFilter.addEventListener("change", applyFilters);
    if (sortFilter) sortFilter.addEventListener("change", applyFilters);
    if (priceFilter) priceFilter.addEventListener("change", applyFilters);
}

// Navigasi ke Halaman Detail
function viewDetail(id) {
    localStorage.setItem("selectedProductId", id);
    window.location.href = "detail.html";
}

// Fungsi Tambah Produk ke Keranjang (LocalStorage)
function addToCart(id) {
    let cart = JSON.parse(localStorage.getItem("iwashoope_cart")) || [];
    let product = products.find(p => p.id === id);

    if (!product) return;

    let existingItem = cart.find(item => item.id === id);
    if (existingItem) {
        if (existingItem.quantity < product.stock) {
            existingItem.quantity += 1;
            showToast(`Jumlah ${product.name} ditambah di keranjang.`);
        } else {
            showToast("Stok produk tidak mencukupi!", "error");
            return;
        }
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1,
            stock: product.stock
        });
        showToast(`${product.name} berhasil ditambahkan ke keranjang!`);
    }

    localStorage.setItem("iwashoope_cart", JSON.stringify(cart));
    updateCartBadge();
}