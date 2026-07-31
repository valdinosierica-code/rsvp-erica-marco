const screens = document.querySelectorAll(".screen");
let current = 0;
const WEBAPP_URL = "https://script.google.com/macros/s/AKfycbygXibJ0EazhG3wasEamkkCbuT03TsAINr3KIqRJsXgiev8KktDXlNmlWPmAMHKINopWA/exec";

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

async function showFinal() {

    const nome = document.getElementById("nome").value;
    const presenza = document.querySelector('input[name="presenza"]:checked')?.parentNode.innerText || "";

    let esigenze = [];

    document.querySelectorAll('input[type="checkbox"]:checked').forEach(el => {
        esigenze.push(el.parentNode.innerText.trim());
    });

    const altro = document.getElementById("altro").value;

    const note = document.querySelectorAll("textarea")[1].value;

    try{

        await fetch(WEBAPP_URL,{

            method:"POST",

            body:JSON.stringify({

                nome,
                presenza,
                esigenze:esigenze.join(", "),
                altro,
                note

            })

        });

    }catch(e){

        console.log(e);

    }

    showScreen(screens.length-1);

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
