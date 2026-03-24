//ingrediënten Formulier

class IngredientFormulier {
  constructor(kleurkiezer) {
    this.buttonIngredienten = document.getElementById('ingredienten-maken');
    this.form = document.getElementById('ingredient-form');
    this.annuleerButton = document.getElementById('annuleer-button');
    this.kleurkiezer = kleurkiezer;
    this.init();
  }

  showForm() {
    this.form.classList.remove('hidden');
    this.form.classList.add('visible');
  }

  hideForm() {
    this.form.classList.remove('visible');
    this.form.classList.add('hidden');
  }

  handleSubmit(e) {
    e.preventDefault();

    const naam = document.getElementById('ingredient-naam').value;
    const mengtijd = parseInt(document.getElementById('ingredient-mengtijd').value);
    const mengsnelheid = parseInt(document.getElementById('ingredient-mengsnelheid').value);
    const structuur = document.getElementById('ingredient-structuur').value;

    const mode = this.kleurkiezer.mode;
    let kleur;
    if (mode === 'rgb') {
      const { r, g, b } = this.kleurkiezer.rgb;
      kleur = `rgb(${r}, ${g}, ${b})`;
    } else {
      const { h, s, l } = this.kleurkiezer.hsl;
      kleur = `hsl(${h}, ${s}%, ${l}%)`;
    }

    const li = document.createElement('li');
    const structuurClass = structuur.toLowerCase();
    li.classList.add('ingredient-item', structuurClass);
    li.innerHTML = `
      <div class="ingredient-vorm ${structuurClass}" style="background-color: ${kleur};" data-mengsnelheid="${mengsnelheid}" data-kleur="${kleur}"></div>
      <div class="ingredient-info">
        <strong>${naam}</strong><br>
        Tijd: ${mengtijd}ms<br>
        Snelheid: ${mengsnelheid}rpm
      </div>
    `;
    li.setAttribute('draggable', true);
    li.dataset.mengsnelheid = mengsnelheid;
    li.addEventListener('dragstart', (e) => {
      e.dataTransfer.setData('text/plain', JSON.stringify({
        naam, kleur, structuur, mengsnelheid
      }));
    });

    document.querySelector('.ingredienten-lijst-hal1').appendChild(li);

    const clone = li.cloneNode(true);
    clone.addEventListener('dragstart', (e) => {
      e.dataTransfer.setData('text/plain', JSON.stringify({
        naam, kleur, structuur, mengsnelheid
      }));
    });
    document.querySelector('.ingredienten-lijst-hal2').appendChild(clone);

    this.form.reset();
    this.hideForm();
    this.kleurkiezer.updateColor();
  }

  init() {
    this.buttonIngredienten.addEventListener('click', () => this.showForm());
    this.annuleerButton.addEventListener('click', () => this.hideForm());
    this.form.addEventListener('submit', (e) => this.handleSubmit(e));
  }
}
