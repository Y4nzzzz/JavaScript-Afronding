//hal Navigatie 
class HalNavigator {
  constructor() {
    this.navHal1 = document.getElementById('nav-hal1');
    this.navHal2 = document.getElementById('nav-hal2');
    this.hal1 = document.getElementById('hal1');
    this.hal2 = document.getElementById('hal2');
    this.ingredientForm = document.getElementById('ingredient-form');
    this.ingredientNieuwButton = document.getElementById('ingredienten-maken');
    this.form = document.getElementById('ingredient-form');
    this.init();
  }

  switchToHal(halNummer) {
    if (halNummer === 1) {
      this.hal1.classList.remove('hidden');
      this.hal2.classList.add('hidden');
      this.navHal1.classList.add('active');
      this.navHal2.classList.remove('active');
      this.ingredientNieuwButton.disabled = false;
    } else {
      this.hal1.classList.add('hidden');
      this.hal2.classList.remove('hidden');
      this.navHal1.classList.remove('active');
      this.navHal2.classList.add('active');
      this.ingredientNieuwButton.disabled = true;
      this.form.classList.remove('visible');
      this.form.classList.add('hidden');
    }
  }

  init() {
    this.navHal1.addEventListener('click', (e) => {
      e.preventDefault();
      this.switchToHal(1);
    });
    this.navHal2.addEventListener('click', (e) => {
      e.preventDefault();
      this.switchToHal(2);
    });
  }
}
