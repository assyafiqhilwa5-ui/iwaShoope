
// JADWAL FLASH SALE IWASHOOPE
const promoMulai = new Date("2026-11-18T09:00:00+07:00").getTime();
const promoSelesai = new Date("2026-11-18T21:00:00+07:00").getTime();

function promoSedangAktif() {
    const sekarang = Date.now();
    return sekarang >= promoMulai && sekarang < promoSelesai;
}

function jalankanPromo() {
    const status = document.getElementById("promoStatus");
    const countdown = document.getElementById("promoCountdown");

    if (!status || !countdown) return;

    const sekarang = Date.now();
    let target;

    if (sekarang < promoMulai) {
        status.textContent = "PROMO AKAN DIMULAI";
        target = promoMulai;
    } else if (sekarang < promoSelesai) {
        status.textContent = "FLASH SALE SEDANG BERLANGSUNG!";
        target = promoSelesai;
    } else {
        status.textContent = "PROMO TELAH BERAKHIR";
        countdown.textContent = "00:00:00";
        return;
    }

    const sisa = target - sekarang;
    const hari = Math.floor(sisa / 86400000);
    const jam = Math.floor((sisa % 86400000) / 3600000);
    const menit = Math.floor((sisa % 3600000) / 60000);
    const detik = Math.floor((sisa % 60000) / 1000);

    countdown.textContent =
        hari + " Hari " +
        String(jam).padStart(2, "0") + ":" +
        String(menit).padStart(2, "0") + ":" +
        String(detik).padStart(2, "0");
}

jalankanPromo();
setInterval(jalankanPromo, 1000);
