class WeerMengtijdManager {
    constructor() {
        this.standaardMengtijd = 60; //ms
        this.standaardMachines = 3;
        this.apiBase = "https://geocoding-api.open-meteo.com/v1/search?name=";
        this.weatherBase = "https://api.open-meteo.com/v1/forecast";
        this.init();
    }

    init() {
        document.getElementById('update-locatie-button').addEventListener('click', () => {
            const locatie = document.getElementById('locatie-input').value.trim();
            if (locatie) {
                this.updateWeerInfo(locatie);
            }
        });
        //automatisch laden bij start
        const startLocatie = document.getElementById('locatie-input').value.trim();
        if (startLocatie) {
            this.updateWeerInfo(startLocatie);
        }
    }

    async updateWeerInfo(locatie) {
        this.setWeerInfo("Laden...");
        try {
            const coords = await this.getCoords(locatie);
            if (!coords) {
                this.setWeerInfo("Locatie niet gevonden.");
                this.setWeerEffecten("");
                return;
            }
            const weer = await this.getWeer(coords);
            this.toonWeerInfo(locatie, weer);
        } catch (e) {
            this.setWeerInfo("Fout bij ophalen weer.");
            this.setWeerEffecten("");
        }
    }

    async getCoords(locatie) {
        const url = `${this.apiBase}${encodeURIComponent(locatie)}&count=1&language=nl`;
        const resp = await fetch(url);
        const data = await resp.json();
        if (data.results && data.results.length > 0) {
            return {
                lat: data.results[0].latitude,
                lon: data.results[0].longitude
            };
        }
        return null;
    }

    async getWeer({lat, lon}) {
        //haalt temperatuur, neerslag en weercode op
        const url = `${this.weatherBase}?latitude=${lat}&longitude=${lon}&current=temperature_2m,precipitation,weather_code`;
        const resp = await fetch(url);
        const data = await resp.json();
        return data.current;
    }

    berekenEffecten(weer) {
        //weercodes voor regen en sneeuw
        const regenCodes = [51, 53, 55, 61, 63, 65, 80, 81, 82];
        const sneeuwCodes = [71, 73, 75, 77, 85, 86];
        let mengtijd = this.standaardMengtijd;
        let machines = this.standaardMachines;
        let condities = [];
    
        //verhogingen als percentages
        let verhoging = 0;
    
        if (regenCodes.includes(weer.weather_code)) {
            verhoging += 0.10;
            condities.push("regen (+10% tijd)");
        }
        if (sneeuwCodes.includes(weer.weather_code)) {
            verhoging += 0.10;
            condities.push("sneeuw (+10% tijd)");
        }
        if (weer.temperature_2m < 10) {
            verhoging += 0.15;
            condities.push("onder 10°C (+15% tijd)");
        }
        if (weer.temperature_2m > 35) {
            machines = 1;
            condities.push("boven 35°C (max 1 machine)");
        }
    
        //past mengtijd aan
        mengtijd = Math.round(mengtijd * (1 + verhoging));
    
        return { mengtijd, machines, condities };
    }
    

    toonWeerInfo(locatie, weer) {
        const effecten = this.berekenEffecten(weer);
        this.setWeerInfo(
            `<strong>Locatie:</strong> ${locatie}<br>
            <strong>Temperatuur:</strong> ${weer.temperature_2m} °C<br>
            <strong>Neerslag:</strong> ${weer.precipitation} mm<br>
            <strong>Weerscode:</strong> ${weer.weather_code}`
        );
        this.setWeerEffecten(
            `<strong>Effecten:</strong><br>
            Weersomstandigheden: ${effecten.condities.length ? effecten.condities.join(', ') : 'normaal'}<br>
            <strong>Aangepaste mengtijd:</strong> ${effecten.mengtijd} milliseconden<br>
            <strong>Operationele machines per hal:</strong> ${effecten.machines}`
        );
    }

    setWeerInfo(html) {
        document.getElementById('weer-info').innerHTML = html;
    }

    setWeerEffecten(html) {
        document.getElementById('weer-effecten').innerHTML = html;
    }
}

// initialiseren 
window.addEventListener('DOMContentLoaded', () => {
    new WeerMengtijdManager();
});
