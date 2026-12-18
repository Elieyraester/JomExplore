// menu.js - Logik untuk Skrin Menu Utama

// Semak pengguna semasa yang sedang log masuk
const penggunaSemasa = localStorage.getItem("je_current_user");

if (!penggunaSemasa) {
  // Jika belum log masuk, balik ke halaman login
  window.location.href = "index.html";
} else {
  document.getElementById("welcome-text").textContent = "Hai, " + penggunaSemasa + "! 👋";
}

function mulaPermainan() {
  // Pergi ke skrin kuiz di index.html
  window.location.href = "index.html?page=quiz";
}

function caraBermain() {
  paparDialog(
    "Cara Bermain",
    "Teka nama destinasi menarik di Malaysia berdasarkan gambar dan petunjuk yang dipaparkan. Kumpul markah tertinggi!",
    false,
    null
  );
}

function sahkanLogKeluar() {
  paparDialog("Log Keluar", "Anda pasti mahu log keluar?", true, () => {
    localStorage.removeItem("je_current_user");
    paparToast("Log keluar berjaya!");
    setTimeout(() => {
      window.location.href = "index.html";
    }, 600);
  });
}