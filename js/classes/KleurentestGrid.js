class KleurentestGrid {
  constructor(containerId, rows = 4, cols = 6) {
      this.container = document.getElementById(containerId);
      this.rows = rows;
      this.cols = cols;
      this.vakjes = [];
      this.renderGrid();
  }

  renderGrid() {
      this.container.innerHTML = '';
      this.vakjes = [];
      for (let y = 0; y < this.rows; y++) {
          for (let x = 0; x < this.cols; x++) {
              const vak = document.createElement('div');
              vak.className = 'kleurentest-vak';
              vak.dataset.index = y * this.cols + x;
              vak.addEventListener('click', () => this.kleurVakje(vak));
              this.container.appendChild(vak);
              this.vakjes.push(vak);
          }
      }
  }

  kleurVakje(vak) {
      const geselecteerdeKleur = GemengdeKleur.getSelectedColor();
      if (geselecteerdeKleur) {
          vak.style.background = geselecteerdeKleur;
          GemengdeKleur.deselectAll();
      }
  }
}
