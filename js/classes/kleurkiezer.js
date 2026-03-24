//kleurkiezer

class Kleurkiezer {
  constructor() {
    this.modeRadios = document.querySelectorAll('input[name="color-mode"]');
    this.rgbInputs = document.getElementById('rgb-inputs');
    this.hslInputs = document.getElementById('hsl-inputs');
    this.preview = document.getElementById('color-preview');
    this.init();
  }

  get mode() {
    return document.querySelector('input[name="color-mode"]:checked').value;
  }

  get rgb() {
    return {
      r: document.getElementById('r').value || 0,
      g: document.getElementById('g').value || 0,
      b: document.getElementById('b').value || 0
    };
  }

  get hsl() {
    return {
      h: document.getElementById('h').value || 0,
      s: document.getElementById('s').value || 100,
      l: document.getElementById('l').value || 100
    };
  }

  updateColor() {
    let color;
    if (this.mode === 'rgb') {
      const { r, g, b } = this.rgb;
      color = `rgb(${r}, ${g}, ${b})`;
    } else {
      const { h, s, l } = this.hsl;
      color = `hsl(${h}, ${s}%, ${l}%)`;
    }
    this.preview.style.backgroundColor = color;
  }

  init() {
    document.querySelectorAll('input').forEach(input => {
      input.addEventListener('input', () => this.updateColor());
    });

    this.modeRadios.forEach(radio => {
      radio.addEventListener('change', () => {
        if (radio.value === 'rgb') {
          this.rgbInputs.style.display = 'block';
          this.hslInputs.style.display = 'none';
        } else {
          this.rgbInputs.style.display = 'none';
          this.hslInputs.style.display = 'block';
        }
        this.updateColor();
      });
    });

    this.updateColor();
  }
}
