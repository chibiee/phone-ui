/**
 * TerraSystem Engine v1.0
 * Handles state transitions and data modeling
 */

const EarthData = {
    geosphere: {
        title: "Geosphere Analysis",
        icon: "🌋",
        color: "#ff9f43",
        description: "The Geosphere includes the rocks and minerals on Earth—from the molten magma and pressurized rock in the mantle to the solid sand on a beach.",
        telemetry: [
            { label: "Tectonic Stability", value: 82 },
            { label: "Mantle Heat Flux", value: 45 },
            { label: "Crustal Density", value: 91 }
        ]
    },
    hydrosphere: {
        title: "Hydrosphere Flux",
        icon: "🌊",
        color: "#00d2ff",
        description: "97% of Earth's water is salty. This module tracks the thermohaline circulation and global sea levels.",
        telemetry: [
            { label: "Ocean Salinity", value: 35 },
            { label: "Glacial Mass", value: 68 },
            { label: "pH Level", value: 81 }
        ]
    },
    atmosphere: {
        title: "Atmosphere Shield",
        icon: "☁️",
        color: "#a29bfe",
        description: "Protecting life from UV radiation. Monitoring gas concentrations and the greenhouse effect.",
        telemetry: [
            { label: "Nitrogen %", value: 78 },
            { label: "Oxygen %", value: 21 },
            { label: "Ar/CO2 %", value: 1 }
        ]
    },
    biosphere: {
        title: "Biosphere Health",
        icon: "🍃",
        color: "#55efc4",
        description: "The living tissue of Earth. Tracking biodiversity, biomass, and carbon sequestration in forests.",
        telemetry: [
            { label: "Species Index", value: 56 },
            { label: "Forest Cover", value: 31 },
            { label: "Biomass Yield", value: 74 }
        ]
    }
};

class AppEngine {
    constructor() {
        this.currentScreen = 'home';
        this.initClock();
    }

    navigateTo(systemKey) {
        const data = EarthData[systemKey];
        if (!data) return;

        // Update Detail Screen UI
        document.getElementById('detail-title').innerText = data.title;
        document.getElementById('detail-title').style.color = data.color;
        
        const body = document.getElementById('detail-body');
        body.innerHTML = `
            <div class="info-block">
                <p>${data.description}</p>
            </div>
            <div class="metrics-list">
                ${data.telemetry.map(t => `
                    <div class="m-row">
                        <span>${t.label}</span>
                        <div class="bar-bg"><div class="bar-fill" style="width: ${t.value}%; background: ${data.color}"></div></div>
                        <strong>${t.value}%</strong>
                    </div>
                `).join('')}
            </div>
        `;

        // Animation transition
        document.getElementById('screen-home').classList.remove('active');
        document.getElementById('screen-detail').classList.add('active');
    }

    goBack() {
        document.getElementById('screen-detail').classList.remove('active');
        document.getElementById('screen-home').classList.add('active');
    }

    initClock() {
        setInterval(() => {
            const now = new Date();
            document.getElementById('live-clock').innerText = now.getHours().toString().padStart(2, '0') + ":" + now.getMinutes().toString().padStart(2, '0');
        }, 1000);

        const options = { weekday: 'long', month: 'long', day: 'numeric' };
        document.getElementById('current-date').innerText = new Date().toLocaleDateString('en-US', options).toUpperCase();
    }
}

// Instantiate the UI
const ui = new AppEngine();

// Simulation Slider Logic
document.getElementById('impact-slider').addEventListener('input', (e) => {
    const val = e.target.value;
    const bars = document.querySelectorAll('.bar-fill');
    bars.forEach(bar => {
        // Just a visual simulation of impact
        bar.style.filter = `hue-rotate(${val}deg) saturate(${val/10})`;
    });
});