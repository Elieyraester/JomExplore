// Data soalan kuiz destinasi Malaysia (guna fail gambar anda)
const soalanKuiz = [
  {
    gambar: "images/a_famosa.png",
    petunjuk: "Kubu bersejarah di Melaka",
    pilihan: ["A. Menara KL", "B. A Famosa", "C. Menara Condong", "D. Kota Kayang"],
    jawapan: 1
  },
  {
    gambar: "images/bangunan_bersejarah.png",
    petunjuk: "Bangunan warisan bersejarah terkenal di Malaysia",
    pilihan: ["A. Bangunan Sultan Abdul Samad", "B. Menara Alor Setar", "C. KOMTAR", "D. Kota A Famosa"],
    jawapan: 0
  },
  {
    gambar: "images/background_sunset_kl.png",
    petunjuk: "Latar langit ikonik ibu negara Malaysia waktu senja",
    pilihan: ["A. Johor Bahru", "B. Kuala Lumpur", "C. Kuching", "D. Kota Kinabalu"],
    jawapan: 1
  },
  {
    gambar: "images/background_skyline.png",
    petunjuk: "Bandar raya moden dengan pencakar langit utama negara",
    pilihan: ["A. Pulau Langkawi", "B. Melaka", "C. Kuala Lumpur", "D. Ipoh"],
    jawapan: 2
  },
  {
    gambar: "images/a_famosa.png",
    petunjuk: "Tinggalan kubu Portugis yang dibina pada tahun 1511",
    pilihan: ["A. Kota Cornwallis", "B. A Famosa", "C. Muzium Negara", "D. Istana Lama"],
    jawapan: 1
  }
];

let penggunaSemasa = "";
let indeksSoalan = 0;
let markah = 0;

// Navigasi skrin (Intent)
function tukarSkrin(idSkrin) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  document.getElementById(idSkrin).classList.add("active");
}

// Toast Message
function paparToast(mesej) {
  const toast = document.getElementById("toast");
  toast.textContent = mesej;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2500);
}

// Alert Dialog (Modal)
function paparDialog(tajuk, mesej, tunjukBatal, bilaOk) {
  document.getElementById("modal-title").textContent = tajuk;
  document.getElementById("modal-message").textContent = mesej;

  const btnBatal = document.getElementById("modal-cancel");
  const btnOk = document.getElementById("modal-ok");
  const overlay = document.getElementById("modal-overlay");

  btnBatal.style.display = tunjukBatal ? "block" : "none";
  overlay.classList.add("show");

  btnBatal.onclick = () => overlay.classList.remove("show");
  btnOk.onclick = () => {
    overlay.classList.remove("show");
    if (bilaOk) bilaOk();
  };
}

// Pangkalan data tempatan (users & scores guna localStorage)
function ambilUsers() {
  return JSON.parse(localStorage.getItem("je_users") || "[]");
}

function simpanUser(username, password) {
  const users = ambilUsers();
  users.push({ user_id: users.length + 1, username, password });
  localStorage.setItem("je_users", JSON.stringify(users));
}

function simpanMarkah(username, score, total) {
  const scores = JSON.parse(localStorage.getItem("je_scores") || "[]");
  scores.push({ score_id: scores.length + 1, username, score, total_question: total });
  localStorage.setItem("je_scores", JSON.stringify(scores));
}

// SKRIN 2: Daftar Akaun
function daftarAkaun() {
  const username = document.getElementById("reg-username").value.trim();
  const password = document.getElementById("reg-password").value;
  const confirm = document.getElementById("reg-confirm").value;

  if (!username || password.length < 4) {
    paparToast("Isi nama dan kata laluan (min 4 aksara)");
    return;
  }
  if (password !== confirm) {
    paparToast("Kata laluan tidak sepadan!");
    return;
  }

  const wujud = ambilUsers().some(u => u.username === username);
  if (wujud) {
    paparToast("Nama pengguna sudah wujud!");
    return;
  }

  simpanUser(username, password);
  paparToast("Pendaftaran berjaya!");
  document.getElementById("reg-username").value = "";
  document.getElementById("reg-password").value = "";
  document.getElementById("reg-confirm").value = "";
  tukarSkrin("screen-login");
}

// SKRIN 1: Log Masuk
function logMasuk() {
  const username = document.getElementById("login-username").value.trim();
  const password = document.getElementById("login-password").value;

  if (!username || !password) {
    paparToast("Sila isi semua medan");
    return;
  }

  const sah = ambilUsers().find(u => u.username === username && u.password === password);
  if (sah) {
    penggunaSemasa = username;
    document.getElementById("welcome-text").textContent = "Hai, " + username + "! 👋";
    paparToast("Login berjaya!");
    tukarSkrin("screen-menu");
  } else {
    paparToast("Username atau password salah!");
  }
}

// SKRIN 3: Menu Utama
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
    penggunaSemasa = "";
    document.getElementById("login-password").value = "";
    tukarSkrin("screen-login");
  });
}

// SKRIN 4: Teka Destinasi
function mulaPermainan() {
  indeksSoalan = 0;
  markah = 0;
  paparSoalan();
  tukarSkrin("screen-quiz");
}

function paparSoalan() {
  const s = soalanKuiz[indeksSoalan];
  document.getElementById("question-counter").textContent = (indeksSoalan + 1) + "/" + soalanKuiz.length;
  document.getElementById("quiz-image").innerHTML =
    `<img src="${s.gambar}" alt="Destinasi Malaysia" class="quiz-photo">
     <div style="font-size:14px; color:#555; margin-top:8px;">${s.petunjuk}</div>`;

  const container = document.getElementById("options-container");
  container.innerHTML = "";
  s.pilihan.forEach((teks, i) => {
    const label = document.createElement("label");
    label.className = "option-label";
    label.innerHTML = `<input type="radio" name="jawapan" value="${i}"> <span>${teks}</span>`;
    container.appendChild(label);
  });
}

function semakJawapan() {
  const pilihan = document.querySelector('input[name="jawapan"]:checked');
  if (!pilihan) {
    paparToast("Sila pilih satu jawapan!");
    return;
  }

  const s = soalanKuiz[indeksSoalan];
  if (parseInt(pilihan.value) === s.jawapan) {
    markah++;
    paparToast("Jawapan betul!");
  } else {
    paparToast("Jawapan salah!");
  }

  indeksSoalan++;
  if (indeksSoalan < soalanKuiz.length) {
    setTimeout(paparSoalan, 600);
  } else {
    setTimeout(paparKeputusan, 600);
  }
}

// SKRIN 5: Keputusan
function paparKeputusan() {
  const jumlah = soalanKuiz.length;
  simpanMarkah(penggunaSemasa, markah, jumlah);

  document.getElementById("final-score").textContent = markah + " / " + jumlah;
  document.getElementById("score-detail").textContent =
    `Jawapan Betul: ${markah} | Jawapan Salah: ${jumlah - markah}`;
  tukarSkrin("screen-result");
}

// Daftar Service Worker untuk ciri PWA
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}