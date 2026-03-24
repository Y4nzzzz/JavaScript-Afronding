class GemengdeKleur {
  constructor(element) {
      this.element = element;
      this.color = element.dataset.color;
      this.selected = false;
      this.element.addEventListener('click', () => this.select());
  }

  select() {
      GemengdeKleur.deselectAll();
      this.selected = true;
      this.element.classList.add('selected');
      GemengdeKleur.selectedKleur = this;
  }

  deselect() {
      this.selected = false;
      this.element.classList.remove('selected');
      if (GemengdeKleur.selectedKleur === this) {
          GemengdeKleur.selectedKleur = null;
      }
  }

  static deselectAll() {
      GemengdeKleur.instances.forEach(kleur => kleur.deselect());
  }

  static getSelectedColor() {
      return GemengdeKleur.selectedKleur ? GemengdeKleur.selectedKleur.color : null;
  }

  static initAll() {
      GemengdeKleur.instances = [];
      document.querySelectorAll('.gemengde-kleur').forEach(el => {
          GemengdeKleur.instances.push(new GemengdeKleur(el));
      });
      GemengdeKleur.selectedKleur = null;
  }
}
