// machines 

class MachineBeheerder {
  constructor(halNummer, startMengproces) {
    this.halNummer = halNummer;
    this.maakMachineButton = document.getElementById(`machine-maken-hal${halNummer}`);
    this.machineForm = document.getElementById(`machine-form-hal${halNummer}`);
    this.annuleerButton = document.getElementById(`annuleer-button-machine-hal${halNummer}`);
    this.machineLijst = document.getElementById(`mengmachines-lijst-hal${halNummer}`);
    this.startMengproces = startMengproces;
    this.init();
  }

  showForm() {
    this.machineForm.classList.remove('hidden');
    this.machineForm.classList.add('visible');
  }

  hideForm() {
    this.machineForm.classList.add('hidden');
    this.machineForm.classList.remove('visible');
    this.machineForm.reset();
  }

  handleSubmit(e) {
    e.preventDefault();
    const mengtijd = document.getElementById(`machine-mengtijd-hal${this.halNummer}`).value;
    const snelheid = document.getElementById(`machine-mengsnelheid-hal${this.halNummer}`).value;

    const machine = document.createElement('li');
    machine.classList.add('machine-item');
    machine.innerHTML = `
      <div class="machine-info">
        <strong>Mengtijd:</strong> ${mengtijd}ms<br>
        <strong>Snelheid:</strong> ${snelheid}rpm
      </div>
    `;

    machine.addEventListener('dragover', (e) => e.preventDefault());
    machine.addEventListener('drop', (e) => {
      e.preventDefault();
      const potId = e.dataTransfer.getData('text/plain');
      const pot = document.getElementById(potId);
      machine.classList.remove('dragover');
      machine.dataset.potId = pot.id;
      if (machine.querySelector('.pot-item')) {
        alert('Er kan maar 1 pot per mengmachine.');
        return;
      }
      if (!pot) {
        alert('Ongeldige pot');
        return;
      }
      machine.dataset.potId = pot.id;
      machine.appendChild(pot);
      this.startMengproces(machine, pot);
    });

    this.machineLijst.appendChild(machine);
    this.machineForm.reset();
    this.hideForm();
  }

  init() {
    this.maakMachineButton.addEventListener('click', () => this.showForm());
    this.annuleerButton.addEventListener('click', () => this.hideForm());
    this.machineForm.addEventListener('submit', (e) => this.handleSubmit(e));
  }
}
