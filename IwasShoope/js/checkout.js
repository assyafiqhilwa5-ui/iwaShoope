// js/checkout.js - Logika Formulir Checkout & Simulasi Pembayaran

document.addEventListener("DOMContentLoaded", () => {
    if (window.location.pathname.includes("checkout.html")) {
        initCheckout();
    }
});

// Inisialisasi Halaman Checkout
function initCheckout() {
    const checkoutForm = document.getElementById("checkout-form");
    const summaryList = document.getElementById("checkout-summary-items");
    const summaryTotal = document.getElementById("checkout-total");

    let cart = JSON.parse(localStorage.getItem("iwashoope_cart")) || [];

    const promoMulai = new Date("2026-11-18T09:00:00+07:00").getTime();
    const promoSelesai = new Date("2026-11-18T21:00:00+07:00").getTime();

    function promoAktif() {
    const sekarang = Date.now();
    return sekarang >= promoMulai && sekarang < promoSelesai;


    const promoMulai = new Date("2026-11-18T09:00:00+07:00").getTime();
    const promoSelesai = new Date("2026-11-18T21:00:00+07:00").getTime();

    function hitungDiskon(subtotal) {
    const sekarang = Date.now();

    if (sekarang >= promoMulai && sekarang < promoSelesai) {
        return subtotal * 0.50;
    }

    return 0;
}
}

    if (cart.length === 0) {
        showToast("Keranjang kosong, tidak dapat melakukan checkout!", "error");
        setTimeout(() => {
            window.location.href = "card.html";
        }, 1500);
        return;
    }







    // Tampilkan Ringkasan Pesanan
    // Tampilkan Ringkasan Pesanan
if (summaryList && summaryTotal) {
    summaryList.innerHTML = "";

    let subtotal = 0;

    cart.forEach(item => {
        const sub = item.price * item.quantity;
        subtotal += sub;

        const div = document.createElement("div");

        div.style.cssText =
            "display:flex; justify-content:space-between; margin-bottom:8px; font-size:14px;";

        div.innerHTML = `
            <span>${item.name} (x${item.quantity})</span>
            <span>Rp ${sub.toLocaleString("id-ID")}</span>
        `;

        summaryList.appendChild(div);
    });

    const diskon = promoAktif() ? subtotal * 0.5 : 0;
    const totalBayar = total - diskon;
    


    document.getElementById("checkout-discount").textContent =
        "- Rp " + diskon.toLocaleString("id-ID");

    summaryTotal.textContent =
        "Rp " + totalBayar.toLocaleString("id-ID");
}
    // Submit Checkout Form
    if (checkoutForm) {
        checkoutForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const name = document.getElementById("receiver-name").value.trim();
            const phone = document.getElementById("receiver-phone").value.trim();
            const address = document.getElementById("receiver-address").value.trim();
            const paymentMethod = document.getElementById("payment-method").value;

            if (!name || !phone || !address || !paymentMethod) {
                showToast("Semua data penerima wajib diisi!", "error");
                return;
            }

            // Buat Nomor Pesanan Acak
            const orderId = "IWA-" + Math.floor(100000 + Math.random() * 900000);
            let subtotal = cart.reduce(
            (sum, item) => sum + (item.price * item.quantity), 0
            );

            let diskon = promoAktif() ? subtotal * 0.5 : 0;

            let totalAmount = subtotal - diskon;

            const newOrder = {
                orderId: orderId,
                date: new Date().toLocaleString('id-ID'),
                items: cart,
                subtotal: subtotal,
                discount: diskon,
                promo: promoAktif() ? "FLASH SALE 50%" : "Tidak ada",
                total: totalAmount,
                recipient: { name, phone, address },
                payment: paymentMethod,
                status: "Berhasil / Diproses"
            };

            // Simpan ke Riwayat Pesanan LocalStorage
            let orders = JSON.parse(localStorage.getItem("iwashoope_orders")) || [];
            orders.unshift(newOrder);
            localStorage.setItem("iwashoope_orders", JSON.stringify(orders));

            // Kosongkan Keranjang
            localStorage.removeItem("iwashoope_cart");
            updateCartBadge();

            showToast(`Pesanan #${orderId} berhasil diproses!`, "success");

            // Tampilkan Modal Sukses atau Alihkan ke Halaman Utama
            setTimeout(() => {
                alert(`Terima kasih! Pesanan Anda dengan nomor #${orderId} telah berhasil dibuat dan sedang diproses.`);
                window.location.href = "produk.html";
            }, 1000);
        });
    }
}