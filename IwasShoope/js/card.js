document.addEventListener("DOMContentLoaded", () => {
    if (window.location.pathname.includes("card.html")) {
        renderCartItems();
    }
});

function renderCartItems() {
    const cartContainer = document.getElementById("cart-items-container");
    const cartSummaryContainer = document.getElementById("cart-summary");
    if (!cartContainer) return;

    let cart = JSON.parse(localStorage.getItem("iwashoope_cart")) || [];

    if (cart.length === 0) {
        cartContainer.innerHTML = `
            <div style="text-align: center; padding: 40px; background: #fff; border-radius: 4px;">
                <i class="fas fa-shopping-basket" style="font-size: 50px; color: #ccc; margin-bottom: 15px;"></i>
                <h3>Keranjang Belanja Kosong</h3>
                <p style="color: #757575; margin-top: 8px;">Yuk, isi keranjangmu dengan produk pilihan!</p>
                <a href="produk.html" class="btn-primary" style="margin-top: 15px; display:inline-block; background:#ee4d2d; color:#fff; padding:10px 15px; text-decoration:none; border-radius:4px;">Belanja Sekarang</a>
            </div>
        `;
        if (cartSummaryContainer) cartSummaryContainer.style.display = "none";
        return;
    }

    if (cartSummaryContainer) cartSummaryContainer.style.display = "block";
    cartContainer.innerHTML = "";
    let subtotal = 0;

    cart.forEach(item => {
        let itemTotal = item.price * item.quantity;
        subtotal += itemTotal;

        const cartItemEl = document.createElement("div");
        cartItemEl.style.cssText = `
            display: flex; align-items: center; justify-content: space-between;
            background: #fff; padding: 15px; border-radius: 4px; margin-bottom: 12px;
            box-shadow: 0 1px 4px rgba(0,0,0,0.05); gap: 15px; flex-wrap: wrap;
        `;
        cartItemEl.innerHTML = `
            <div style="display: flex; align-items: center; gap: 15px; flex: 1; min-width: 200px;">
                <img src="${item.image}" alt="${item.name}" style="width: 75px; height: 75px; object-fit: cover; border-radius: 4px; border: 1px solid #eee;" onerror="this.src='https://via.placeholder.com/75?text=IwaShoope'">
                <div>
                    <h4 style="font-size: 15px; margin-bottom: 5px; color: #222;">${item.name}</h4>
                    <div style="color: #ee4d2d; font-weight: bold;">Rp ${item.price.toLocaleString('id-ID')}</div>
                </div>
            </div>
            <div style="display: flex; align-items: center; border: 1px solid #ddd; border-radius: 2px;">
                <button onclick="updateQuantity(${item.id}, -1)" style="padding: 5px 12px; background: #fff; border: none; border-right: 1px solid #ddd; cursor: pointer;">-</button>
                <span style="font-weight: 600; min-width: 35px; text-align: center; font-size: 14px;">${item.quantity}</span>
                <button onclick="updateQuantity(${item.id}, 1)" style="padding: 5px 12px; background: #fff; border: none; border-left: 1px solid #ddd; cursor: pointer;">+</button>
            </div>
            <div style="font-weight: bold; min-width: 110px; text-align: right; color: #ee4d2d;">
                Rp ${itemTotal.toLocaleString('id-ID')}
            </div>
            <div>
                <button onclick="removeFromCart(${item.id})" style="background: none; border: none; color: #888; cursor: pointer; font-size: 16px;"><i class="fas fa-trash"></i></button>
            </div>
        `;
        cartContainer.appendChild(cartItemEl);
    });

    // Jadwal promo FLASH SALE
const promoMulai = new Date("2026-11-18T09:00:00+07:00").getTime();
const promoSelesai = new Date("2026-11-18T21:00:00+07:00").getTime();

const sekarang = Date.now();

let diskon = 0;

if (sekarang >= promoMulai && sekarang < promoSelesai) {
    diskon = subtotal * 0.50;
}

let total = subtotal - diskon;

// Tampilkan perhitungan harga
document.getElementById("cart-subtotal").textContent =
    `Rp ${subtotal.toLocaleString('id-ID')}`;

document.getElementById("cart-discount").textContent =
    `- Rp ${diskon.toLocaleString('id-ID')}`;

document.getElementById("cart-total").textContent =
    `Rp ${total.toLocaleString('id-ID')}`;
}

function updateQuantity(id, change) {
    let cart = JSON.parse(localStorage.getItem("iwashoope_cart")) || [];
    let item = cart.find(i => i.id === id);
    if (item) {
        let newQty = item.quantity + change;
        if (newQty > 0 && newQty <= item.stock) { item.quantity = newQty; }
        else if (newQty > item.stock) { alert("Stok maksimum tercapai!"); return; }
        else { cart = cart.filter(i => i.id !== id); }
    }
    localStorage.setItem("iwashoope_cart", JSON.stringify(cart));
    renderCartItems();
    updateCartBadge();
}

function removeFromCart(id) {
    let cart = JSON.parse(localStorage.getItem("iwashoope_cart")) || [];
    cart = cart.filter(item => item.id !== id);
    localStorage.setItem("iwashoope_cart", JSON.stringify(cart));
    renderCartItems();
    updateCartBadge();
}

// Fungsi Pengecekan Login Saat Tombol Checkout Ditekan
function handleCheckoutClick() {
    let cart = JSON.parse(localStorage.getItem("iwashoope_cart")) || [];
    if (cart.length === 0) {
        alert("Keranjang belanja masih kosong!");
        return;
    }

    const isLoggedIn = localStorage.getItem("iwashoope_logged_in");

    if (isLoggedIn !== "true") {
        alert("Silakan Log In terlebih dahulu untuk melanjutkan proses pembayaran.");
        localStorage.setItem("redirect_to_checkout", "true");
        window.location.href = "login.html"; // Mengarahkan ke halaman login Shopee
    } else {
        window.location.href = "checkout.html";
    }
}