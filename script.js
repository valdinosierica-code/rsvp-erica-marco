const screens = document.querySelectorAll(".screen");
let current = 0;

function showScreen(index) {
    screens.forEach((screen, i) => {
        screen.classList.toggle("active", i === index);
    });
    current = index;
}

function nextScreen() {
    if (current < screens.length - 1) {
        showScreen(current + 1);
    }
}

function showFinal() {
    // Qui più avanti aggiungeremo l'invio al Google Apps Script
    showScreen(screens.length - 1);
}

// Campo "Altro"
const altroCheck = document.getElementById("altroCheck");
const altro = document.getElementById("altro");

if (altroCheck && altro) {
    altroCheck.addEventListener("change", () => {
        altro.style.display = altroCheck.checked ? "block" : "none";
    });
}

// Countdown al matrimonio
const weddingDate = new Date("2026-09-27T00:00:00");

function updateCountdown() {
    const countdown = document.getElementById("countdown");
    if (!countdown) return;

    const now = new Date();
    const diff = weddingDate - now;

    if (diff <= 0) {
        countdown.innerHTML = "È arrivato il grande giorno! ❤️";
        return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);

    countdown.innerHTML = `${days} giorni • ${hours} ore • ${minutes} minuti`;
}

updateCountdown();
setInterval(updateCountdown, 60000);
