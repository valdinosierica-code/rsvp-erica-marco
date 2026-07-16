const weddingDate = new Date('2026-09-27T16:00:00+02:00').getTime();
const questions = [
  { type: 'name', title: 'Cognome e Nome' },
  { type: 'attendance', title: 'Ci sarai?' },
  { type: 'diet', title: 'Hai esigenze alimentari?' },
  { type: 'foods', title: 'Quali esigenze alimentari hai?' }
];
let step = 0;
let answers = { name: '', attendance: '', diet: '', foods: [] };

function updateCountdown() {
  const distance = weddingDate - Date.now();
  const el = document.getElementById('countdown');
  if (distance <= 0) { el.innerHTML = '<div class="time"><strong>È</strong><small>IL NOSTRO GIORNO</small></div>'; return; }
  const d = Math.floor(distance / 86400000);
  const h = Math.floor(distance / 3600000) % 24;
  const m = Math.floor(distance / 60000) % 60;
  const s = Math.floor(distance / 1000) % 60;
  el.innerHTML = [
    [d, 'GIORNI'], [h, 'ORE'], [m, 'MINUTI'], [s, 'SECONDI']
  ].map(([n,l]) => `<div class="time"><strong>${n}</strong><small>${l}</small></div>`).join('');
}
updateCountdown(); setInterval(updateCountdown, 1000);

function startForm() {
  document.getElementById('welcome').classList.remove('active');
  document.getElementById('form').classList.add('active');
  renderQuestion();
}
function renderQuestion() {
  const q = questions[step];
  document.getElementById('stepLabel').textContent = `${step + 1} / ${questions.length}`;
  document.getElementById('progressBar').style.width = `${((step + 1) / questions.length) * 100}%`;
  const area = document.getElementById('questionArea');
  if (q.type === 'name') area.innerHTML = `<h2 class="question-title">${q.title}</h2><input id="nameInput" type="text" placeholder="Scrivi qui" value="${answers.name}">`;
  if (q.type === 'attendance') area.innerHTML = `<h2 class="question-title">${q.title}</h2>
    <label class="option"><input type="radio" name="attendance" value="Sì" ${answers.attendance==='Sì'?'checked':''}> Con immenso piacere, sì! 🤍</label>
    <label class="option"><input type="radio" name="attendance" value="No" ${answers.attendance==='No'?'checked':''}> Purtroppo non potrò essere presente</label>`;
  if (q.type === 'diet') area.innerHTML = `<h2 class="question-title">${q.title}</h2>
    <label class="option"><input type="radio" name="diet" value="No" ${answers.diet==='No'?'checked':''}> No</label>
    <label class="option"><input type="radio" name="diet" value="Sì" ${answers.diet==='Sì'?'checked':''}> Sì</label>`;
  if (q.type === 'foods') area.innerHTML = `<h2 class="question-title">${q.title}</h2><p>Puoi selezionare più opzioni</p>
    ${['Senza glutine','Senza lattosio','Senza pesce','Senza frutta secca','Vegetariano','Vegano','Altro'].map(x => `<label class="option"><input type="checkbox" name="food" value="${x}" ${answers.foods.includes(x)?'checked':''}> ${x}</label>`).join('')}`;
  document.getElementById('backBtn').style.visibility = step === 0 ? 'hidden' : 'visible';
}
function saveCurrent() {
  if (questions[step].type === 'name') answers.name = document.getElementById('nameInput').value.trim();
  if (questions[step].type === 'attendance') answers.attendance = document.querySelector('input[name="attendance"]:checked')?.value || '';
  if (questions[step].type === 'diet') answers.diet = document.querySelector('input[name="diet"]:checked')?.value || '';
  if (questions[step].type === 'foods') answers.foods = [...document.querySelectorAll('input[name="food"]:checked')].map(x => x.value);
}
function nextStep() {
  saveCurrent();
  if (step === 0 && !answers.name) return alert('Inserisci Cognome e Nome.');
  if (step === 1 && !answers.attendance) return alert('Seleziona una risposta.');
  if (step === 2 && !answers.diet) return alert('Seleziona una risposta.');
  if (step === 1 && answers.attendance === 'No') return showSuccess();
  if (step === 2 && answers.diet === 'No') return showSuccess();
  if (step < questions.length - 1) { step++; renderQuestion(); } else showSuccess();
}
function previousStep() { if (step > 0) { saveCurrent(); step--; renderQuestion(); } }
function showSuccess() {
  const endpoint = 'https://script.google.com/macros/s/AKfycbygXibJ0EazhG3wasEamkkCbuT03TsAINr3KIqRJsXgiev8KktDXlNmlWPmAMHKINopWA/exec';

  fetch(endpoint, {
    method: 'POST',
    mode: 'no-cors',
    headers: {
      'Content-Type': 'text/plain;charset=utf-8'
    },
    body: JSON.stringify(answers)
  });

  document.getElementById('form').classList.remove('active');
  document.getElementById('success').classList.add('active');
}
