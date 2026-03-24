// mengproces utilities

function mengKleuren() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  return `rgb(${r}, ${g}, ${b})`;
}

function startMengproces(machine, pot) {
  const machineSnelheid = parseInt(machine.querySelector('.machine-info').textContent.match(/Snelheid:\s*(\d+)rpm/)[1]);
  const machineMengtijd = parseInt(machine.querySelector('.machine-info').textContent.match(/Mengtijd:\s*(\d+)ms/)[1]);
  const ingrediënten = pot.querySelectorAll('.ingredient-vorm');
  const snelheden = Array.from(ingrediënten).map(i => parseInt(i.dataset.mengsnelheid));
  if (snelheden.some(s => s !== machineSnelheid)) {
    alert('Mengsnelheid van machine en ingrediënten komen niet overeen.');
    return;
  }
  pot.classList.add('draait');
  const statusDiv = pot.querySelector('.pot-status');
  statusDiv.textContent = 'Aan het mengen...';
  setTimeout(() => {
    pot.classList.remove('draait');
    const kleuren = Array.from(ingrediënten).map(i => i.dataset.kleur);
    const namen = Array.from(ingrediënten).map(i => i.dataset.naam);
    const gemengdeKleur = mengKleuren(kleuren);
  
    //toevoegen aan het gemengde kleuren-lijstje
    let halNummer = 1;
    if (machine.closest('#hal2')) halNummer = 2;
    voegGemengdeKleurToe(halNummer, gemengdeKleur, namen);
  
    pot.style.backgroundColor = gemengdeKleur;
    ingrediënten.forEach(i => i.remove());
    statusDiv.textContent = 'Gemengd!';
    pot.classList.add('gemengd');
    alert(`${pot.id} is klaar met mengen!`);
  }, machineMengtijd);
}

function voegGemengdeKleurToe(halNummer, kleur, namen = []) {
  const kleurenLijst = document.querySelector(`#hal${halNummer} .kleuren-lijst`);
  if (!kleurenLijst) return;
  const li = document.createElement('li');
  li.className = 'gemengde-kleur'; // <-- BELANGRIJK
  li.dataset.color = kleur;        // <-- BELANGRIJK
  li.style.backgroundColor = kleur;
  li.textContent = namen.join(' + ');
  kleurenLijst.appendChild(li);

  // Zorg dat de nieuwe kleur direct werkt als 'selecteerbare kleur'
  new GemengdeKleur(li);
}
