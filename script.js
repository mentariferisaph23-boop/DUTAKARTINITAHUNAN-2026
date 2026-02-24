window.addEventListener("load", function() {
    const loadingScreen = document.getElementById("loading-screen");
    const mainContent = document.getElementById("main-content");

    // Tunggu 3 detik (durasi loading)
    setTimeout(function() {
        // 1. Buat loading screen transparan
        loadingScreen.style.opacity = "0";

        // 2. Munculkan konten utama
        mainContent.style.display = "block";

        // 3. Hapus loading screen dari layar setelah transisi selesai
        setTimeout(() => {
            loadingScreen.style.display = "none";
        }, 800); 
        
    }, 3000); 
});
// Atur tanggal target pendaftaran berakhir
const targetDate = new Date("April 7, 2026 00:00:00").getTime();

const countdown = setInterval(() => {
    const now = new Date().getTime();
    const distance = targetDate - now;

    // Perhitungan waktu untuk hari, jam, menit, dan detik
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Masukkan hasil ke elemen HTML (pastikan ID nya sesuai dengan indeks.html kamu)
    document.getElementById("days").innerText = days;
    document.getElementById("hours").innerText = hours;
    document.getElementById("minutes").innerText = minutes;
    document.getElementById("seconds").innerText = seconds;

    // Jika waktu habis
    if (distance < 0) {
        clearInterval(countdown);
        document.querySelector(".countdown-container").innerHTML = "<h1>PENDAFTARAN DITUTUP</h1>";
    }
}, 1000);