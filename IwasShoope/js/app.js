// js/app.js - Pengelolaan Sesi, Navigasi, dan Redirect Checkout

document.addEventListener("DOMContentLoaded", () => {
    updateCartBadge();
    updateNavbarAuth();
    initAuthForms();
});

function showToast(message, type = "success") {
    const existingToast = document.querySelector(".toast");
    if (existingToast) existingToast.remove();

    const toast = document.createElement("div");
    toast.className = "toast";
    toast.style.backgroundColor = type === "error" ? "#d32f2f" : "#222222";
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 3000);
}

function updateCartBadge() {
    const cart = JSON.parse(localStorage.getItem("iwashoope_cart")) || [];
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const badges = document.querySelectorAll(".cart-count");
    badges.forEach(badge => {
        badge.textContent = totalItems;
    });
}

function updateNavbarAuth() {
    const isLoggedIn = localStorage.getItem("iwashoope_logged_in") === "true";
    const logoutBtn = document.getElementById("logout-btn");

    if (logoutBtn) {
        if (isLoggedIn) {
            const currentUser = JSON.parse(localStorage.getItem("iwashoope_current_user"));
            const userName = currentUser ? currentUser.name : "Akun";
            logoutBtn.innerHTML = `<i class="fas fa-sign-out-alt"></i> Logout (${userName})`;
            logoutBtn.style.color = "#ffeb3b";
            logoutBtn.onclick = (e) => {
                e.preventDefault();
                localStorage.removeItem("iwashoope_logged_in");
                localStorage.removeItem("iwashoope_current_user");
                showToast("Berhasil logout!");
                setTimeout(() => {
                    window.location.href = "produk.html";
                }, 800);
            };
        } else {
            logoutBtn.innerHTML = `<i class="fas fa-user"></i> Log In`;
            logoutBtn.style.color = "#ffffff";
            logoutBtn.onclick = (e) => {
                e.preventDefault();
                window.location.href = "login.html";
            };
        }
    }
}

function initAuthForms() {
    const loginForm = document.getElementById("login-form");
    const registerForm = document.getElementById("register-form");
    const demoBtn = document.getElementById("demo-login-btn");

    function handleLoginSuccess(user) {
        localStorage.setItem("iwashoope_logged_in", "true");
        localStorage.setItem("iwashoope_current_user", JSON.stringify(user));
        showToast(`Selamat datang, ${user.name}!`);

        setTimeout(() => {
            if (localStorage.getItem("redirect_to_checkout") === "true") {
                localStorage.removeItem("redirect_to_checkout");
                window.location.href = "checkout.html";
            } else {
                window.location.href = "produk.html";
            }
        }, 800);
    }

    if (loginForm) {
        loginForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const emailInput = document.getElementById("login-email").value.trim();
            const passInput = document.getElementById("login-password").value.trim();

            const users = JSON.parse(localStorage.getItem("iwashoope_users")) || [
                { name: "Demo User", email: "demo@iwashoope.com", password: "password123" }
            ];

            const foundUser = users.find(u => (u.email === emailInput || u.name === emailInput) && u.password === passInput);

            if (foundUser) {
                handleLoginSuccess(foundUser);
            } else {
                showToast("Email/Username atau Password salah!", "error");
            }
        });
    }

    if (demoBtn) {
        demoBtn.addEventListener("click", () => {
            const demoUser = { name: "Demo User", email: "demo@iwashoope.com", password: "password123" };
            handleLoginSuccess(demoUser);
        });
    }

    if (registerForm) {
        registerForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = document.getElementById("reg-name").value.trim();
            const email = document.getElementById("reg-email").value.trim();
            const password = document.getElementById("reg-password").value.trim();

            let users = JSON.parse(localStorage.getItem("iwashoope_users")) || [
                { name: "Demo User", email: "demo@iwashoope.com", password: "password123" }
            ];

            if (users.some(u => u.email === email)) {
                showToast("Email sudah terdaftar!", "error");
                return;
            }

            const newUser = { name, email, password };
            users.push(newUser);
            localStorage.setItem("iwashoope_users", JSON.stringify(users));

            showToast("Pendaftaran berhasil! Silakan Log In.");
            if (typeof toggleAuthMode === "function") toggleAuthMode();
        });
    }
}