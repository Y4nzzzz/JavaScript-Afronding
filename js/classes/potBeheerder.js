//potten 

class PotBeheerder {
  constructor() {
    this.potMakenHal1 = document.getElementById('pot-maken-hal1');
    this.potMakenHal2 = document.getElementById('pot-maken-hal2');
    this.potTeller = 1;
    this.init();
  }

  maakPot(halElement) {
    const pot = document.createElement('li');
    pot.classList.add('pot-item');
    pot.id = `pot-${this.potTeller}`;
    const kleur = `hsl(${Math.floor(Math.random() * 360)}, 70%, 70%)`;

    pot.innerHTML = `
      <div class="pot" style="background-color: ${kleur};">
        <div class="pot-nummer">Pot ${this.potTeller}</div>
        <div class="pot-status">Leeg</div>
      </div>
    `;

    pot.addEventListener('dragover', (e) => e.preventDefault());
    pot.addEventListener('drop', (e) => this.handleDrop(e, pot));

    const pottenLijst = halElement.querySelector('.potten-lijst');
    pottenLijst.appendChild(pot);
    this.potTeller++;
  }

  handleDrop(e, pot) {
    e.preventDefault();
    const data = JSON.parse(e.dataTransfer.getData('text/plain'));
    const potDiv = pot.querySelector('.pot');
    const statusDiv = pot.querySelector('.pot-status');
    const bestaandeIngrediënten = Array.from(potDiv.querySelectorAll('.ingredient-vorm'));
    if (bestaandeIngrediënten.length >= 3) {
      alert('Een pot mag maximaal 3 ingrediënten bevatten.');
      return;
    }
    const snelheden = bestaandeIngrediënten.map(el => parseInt(el.dataset.mengsnelheid));
    if (snelheden.length > 0 && snelheden.some(s => s !== data.mengsnelheid)) {
      alert('Alle ingrediënten in een pot moeten dezelfde mengsnelheid hebben.');
      return;
    }
    const ingrediëntDiv = document.createElement('div');
    ingrediëntDiv.className = `ingredient-vorm ${data.structuur}`;
    ingrediëntDiv.style.backgroundColor = data.kleur;
    ingrediëntDiv.dataset.mengsnelheid = data.mengsnelheid;
    ingrediëntDiv.dataset.kleur = data.kleur;
    ingrediëntDiv.dataset.naam = data.naam;
    potDiv.insertBefore(ingrediëntDiv, statusDiv);

    potDiv.setAttribute('draggable', 'true');
    potDiv.addEventListener('dragstart', (e) => {
      e.dataTransfer.setData('text/plain', pot.id);
    });
    potDiv.addEventListener('dragend', (e) => {
      potDiv.style.visibility = 'visible';
    });

    statusDiv.textContent = `${bestaandeIngrediënten.length + 1} ingrediënten`;
  }

  init() {
    this.potMakenHal1.addEventListener('click', () => {
      this.maakPot(document.getElementById('hal1'));
    });
    this.potMakenHal2.addEventListener('click', () => {
      this.maakPot(document.getElementById('hal2'));
    });
  }
}
