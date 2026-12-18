// ui.js - Komponen UI (Toast Message & Alert Dialog)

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