// ===== PLANET DATABASE =====
const planetDatabase = {
    sun: {
        name: "Sun",
        type: "G-Type Main-Sequence Star",
        diameter: "1,392,700 km (109× Earth)",
        mass: "1.989 × 10³⁰ kg (333,000× Earth)",
        temperature: "Surface: 5,500°C | Core: 15,000,000°C",
        composition: "Hydrogen (73%), Helium (25%), Other (2%)",
        age: "4.6 billion years",
        rotation: "25-35 days (differential rotation)",
        description: "The Sun is the star at the center of our Solar System. It's a nearly perfect sphere of hot plasma, producing energy through nuclear fusion in its core.",
        facts: [
            "Contains 99.86% of the Solar System's mass",
            "Light takes 8 minutes 20 seconds to reach Earth",
            "Produces energy through nuclear fusion of hydrogen into helium",
            "One million Earths could fit inside the Sun",
            "Surface is cooler than its corona (outer atmosphere)",
            "Loses 4 million tons of mass every second"
        ],
        data: {
            "Distance from Earth": "149.6 million km (1 AU)",
            "Escape Velocity": "617.7 km/s",
            "Surface Gravity": "274 m/s² (28× Earth)",
            "Core Temperature": "15,000,000°C",
            "Age": "4.6 billion years",
            "Spectral Type": "G2V"
        }
    },
    mercury: {
        name: "Mercury",
        type: "Rocky Terrestrial Planet",
        diameter: "4,879 km (0.38× Earth)",
        distance: "57.9 million km (0.39 AU)",
        temperature: "-173°C to 427°C",
        orbitTime: "88 Earth days",
        dayLength: "59 Earth days",
        moons: "0",
        atmosphere: "Virtually none (exosphere)",
        description: "Mercury is the smallest planet in our Solar System and the closest to the Sun. It has extreme temperature variations and is heavily cratered.",
        facts: [
            "Smallest planet in the Solar System",
            "Has the most eccentric orbit of all planets",
            "Surface resembles Earth's Moon with craters",
            "Fastest orbiting planet at 47.87 km/s",
            "One day is longer than two Mercury years",
            "Has a large iron core (75% of radius)"
        ],
        data: {
            "Mass": "3.285 × 10²³ kg (0.055× Earth)",
            "Surface Gravity": "3.7 m/s² (38% Earth)",
            "Escape Velocity": "4.25 km/s",
            "Density": "5.427 g/cm³",
            "Axial Tilt": "0.034°",
            "Orbital Speed": "47.87 km/s"
        }
    },
    venus: {
        name: "Venus",
        type: "Rocky Terrestrial Planet",
        diameter: "12,104 km (0.95× Earth)",
        distance: "108.2 million km (0.72 AU)",
        temperature: "462°C (hottest planet)",
        orbitTime: "225 Earth days",
        dayLength: "243 Earth days (retrograde)",
        moons: "0",
        atmosphere: "96.5% CO₂, thick sulfuric acid clouds",
        description: "Venus is Earth's 'evil twin' with a toxic atmosphere and crushing pressure. It's the hottest planet despite not being closest to the Sun.",
        facts: [
            "Rotates backwards (retrograde rotation)",
            "Brightest natural object after the Moon",
            "Atmospheric pressure 92 times that of Earth",
            "A day is longer than its year",
            "Sulfuric acid rain evaporates before reaching surface",
            "No magnetic field to protect from solar wind"
        ],
        data: {
            "Mass": "4.867 × 10²⁴ kg (0.815× Earth)",
            "Surface Gravity": "8.87 m/s² (90% Earth)",
            "Escape Velocity": "10.36 km/s",
            "Density": "5.243 g/cm³",
            "Axial Tilt": "177.4°",
            "Orbital Speed": "35.02 km/s"
        }
    },
    earth: {
        name: "Earth",
        type: "Rocky Terrestrial Planet",
        diameter: "12,742 km",
        distance: "149.6 million km (1 AU)",
        temperature: "-88°C to 58°C (avg 15°C)",
        orbitTime: "365.25 days",
        dayLength: "23 hours 56 minutes",
        moons: "1 (The Moon)",
        atmosphere: "78% N₂, 21% O₂, 1% other",
        description: "Earth is our home planet - the only known world with life. It has liquid water, a protective atmosphere, and a magnetic field.",
        facts: [
            "Only known planet with life",
            "71% covered by water (hence 'Blue Planet')",
            "Has a protective magnetic field (magnetosphere)",
            "Atmosphere shields from harmful radiation",
            "The Moon stabilizes Earth's axial tilt",
            "Plate tectonics create mountains and recycle crust"
        ],
        data: {
            "Mass": "5.972 × 10²⁴ kg",
            "Surface Gravity": "9.81 m/s²",
            "Escape Velocity": "11.19 km/s",
            "Density": "5.514 g/cm³",
            "Axial Tilt": "23.44°",
            "Orbital Speed": "29.78 km/s"
        }
    },
    mars: {
        name: "Mars",
        type: "Rocky Terrestrial Planet",
        diameter: "6,779 km (0.53× Earth)",
        distance: "227.9 million km (1.52 AU)",
        temperature: "-153°C to 20°C (avg -63°C)",
        orbitTime: "687 Earth days",
        dayLength: "24 hours 37 minutes",
        moons: "2 (Phobos and Deimos)",
        atmosphere: "95% CO₂, very thin",
        description: "Mars is the 'Red Planet' with the largest volcano and canyon in the Solar System. It's a prime target for future human exploration.",
        facts: [
            "Red color from iron oxide (rust)",
            "Home to Olympus Mons (21 km high, largest volcano)",
            "Valles Marineris canyon is 4,000 km long",
            "Evidence of ancient river valleys",
            "Polar ice caps contain water and frozen CO₂",
            "Two small moons likely captured asteroids"
        ],
        data: {
            "Mass": "6.39 × 10²³ kg (0.107× Earth)",
            "Surface Gravity": "3.71 m/s² (38% Earth)",
            "Escape Velocity": "5.03 km/s",
            "Density": "3.933 g/cm³",
            "Axial Tilt": "25.19°",
            "Orbital Speed": "24.07 km/s"
        }
    },
    jupiter: {
        name: "Jupiter",
        type: "Gas Giant",
        diameter: "139,820 km (11× Earth)",
        distance: "778.5 million km (5.2 AU)",
        temperature: "-148°C (clouds) | 24,000°C (core)",
        orbitTime: "11.86 Earth years",
        dayLength: "9 hours 56 minutes",
        moons: "95+ (Io, Europa, Ganymede, Callisto)",
        atmosphere: "90% H₂, 10% He, traces CH₄, NH₃",
        description: "Jupiter is the Solar System's giant - a massive gas planet with a powerful magnetic field and dozens of moons.",
        facts: [
            "Largest planet in the Solar System",
            "Great Red Spot storm larger than Earth",
            "Magnetic field 20,000× stronger than Earth's",
            "Could fit 1,300 Earths inside",
            "Europa may have subsurface ocean with life",
            "Protects inner planets from asteroids"
        ],
        data: {
            "Mass": "1.898 × 10²⁷ kg (318× Earth)",
            "Surface Gravity": "24.79 m/s² (2.5× Earth)",
            "Escape Velocity": "59.5 km/s",
            "Density": "1.326 g/cm³",
            "Axial Tilt": "3.13°",
            "Orbital Speed": "13.07 km/s"
        }
    },
    saturn: {
        name: "Saturn",
        type: "Gas Giant",
        diameter: "116,460 km (9.4× Earth)",
        distance: "1.43 billion km (9.5 AU)",
        temperature: "-178°C (clouds)",
        orbitTime: "29.45 Earth years",
        dayLength: "10 hours 42 minutes",
        moons: "146+ (Titan, Enceladus, Mimas)",
        atmosphere: "96% H₂, 3% He, traces CH₄, NH₃",
        description: "Saturn is famous for its spectacular ring system and has the most moons of any planet, including Titan with its thick atmosphere.",
        facts: [
            "Most spectacular ring system in Solar System",
            "Rings made of billions of ice particles",
            "Least dense planet (would float in water)",
            "Titan has liquid methane lakes",
            "Rings span 282,000 km but only 10m thick",
            "Hexagonal storm at north pole"
        ],
        data: {
            "Mass": "5.683 × 10²⁶ kg (95× Earth)",
            "Surface Gravity": "10.44 m/s² (1.07× Earth)",
            "Escape Velocity": "35.5 km/s",
            "Density": "0.687 g/cm³",
            "Axial Tilt": "26.73°",
            "Orbital Speed": "9.68 km/s"
        }
    },
    uranus: {
        name: "Uranus",
        type: "Ice Giant",
        diameter: "50,724 km (4× Earth)",
        distance: "2.87 billion km (19.2 AU)",
        temperature: "-224°C (coldest atmosphere)",
        orbitTime: "84 Earth years",
        dayLength: "17 hours 14 minutes (retrograde)",
        moons: "27+ (Titania, Oberon, Umbriel, Ariel)",
        atmosphere: "83% H₂, 15% He, 2% CH₄",
        description: "Uranus is the tilted ice giant, rotating on its side. Its blue-green color comes from methane in the atmosphere.",
        facts: [
            "Rotates on its side (98° tilt)",
            "Only planet rolling like a ball in its orbit",
            "Has 13 faint rings discovered in 1977",
            "Coldest planetary atmosphere (-224°C)",
            "Extreme seasons last 21 years each",
            "Discovered by William Herschel in 1781"
        ],
        data: {
            "Mass": "8.681 × 10²⁵ kg (14.5× Earth)",
            "Surface Gravity": "8.69 m/s² (89% Earth)",
            "Escape Velocity": "21.3 km/s",
            "Density": "1.271 g/cm³",
            "Axial Tilt": "97.77°",
            "Orbital Speed": "6.80 km/s"
        }
    },
    neptune: {
        name: "Neptune",
        type: "Ice Giant",
        diameter: "49,244 km (3.9× Earth)",
        distance: "4.50 billion km (30 AU)",
        temperature: "-214°C",
        orbitTime: "164.8 Earth years",
        dayLength: "16 hours 6 minutes",
        moons: "14+ (Triton, Proteus, Nereid)",
        atmosphere: "80% H₂, 19% He, 1.5% CH₄",
        description: "Neptune is the farthest planet with the strongest winds in the Solar System. It was discovered through mathematical predictions.",
        facts: [
            "Farthest planet from the Sun",
            "Strongest winds (up to 2,100 km/h)",
            "Discovered by mathematics in 1846",
            "Deep blue from atmospheric methane",
            "Triton orbits backwards (retrograde)",
            "Only planet discovered by calculation"
        ],
        data: {
            "Mass": "1.024 × 10²⁶ kg (17× Earth)",
            "Surface Gravity": "11.15 m/s² (1.14× Earth)",
            "Escape Velocity": "23.5 km/s",
            "Density": "1.638 g/cm³",
            "Axial Tilt": "28.32°",
            "Orbital Speed": "5.43 km/s"
        }
    }
};

// ===== APPLICATION STATE =====
const appState = {
    // Animation
    isPlaying: true,
    animationSpeed: 1,

    // View
    showOrbits: true,
    showLabels: false,
    showMoons: true,
    showStars: true,

    // Display
    isDarkMode: true,
    isFullscreen: false,
    scientificMode: false,

    // Camera/Mouse Control
    isDragging: false,
    previousMousePosition: { x: 0, y: 0 },
    rotation: { x: 0, y: 0 },
    mouseSensitivity: 5,
    zoomLevel: 100,

    // Modal
    currentPlanet: null,
    modalPlanetRotation: { x: 0, y: 0 },
    isModalDragging: false,

    // Time
    startTime: Date.now(),
    elapsedTime: 0
};

// ===== DOM ELEMENTS =====
const elements = {
    // Containers
    loadingScreen: null,
    introPanel: null,
    appContainer: null,
    solarSystemCanvas: null,
    solarSystem: null,

    // Controls
    controlSidebar: null,
    playPauseBtn: null,
    resetAnimationBtn: null,
    orbitToggle: null,
    labelsToggle: null,
    moonsToggle: null,
    starsToggle: null,
    themeToggle: null,
    fullscreenToggle: null,
    scientificToggle: null,

    // Sliders
    speedSlider: null,
    zoomSlider: null,
    sensitivitySlider: null,
    speedDisplay: null,
    zoomDisplay: null,
    sensitivityDisplay: null,

    // Modal
    planetModal: null,
    closeModalBtn: null,
    planet3DContainer: null,
    rotatingPlanet: null,
    infoTabs: null,

    // Learning
    learningPanel: null,
    learningToggleBtn: null,
    learningPanelContent: null,
    learningTabs: null,

    // Stats
    timerDisplay: null,
    mouseStatus: null,

    // Other
    startExploringBtn: null,
    toggleSidebarBtn: null,
    resetViewBtn: null,
    starField: null,
    celestialObjects: null
};

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    initializeElements();
    setupEventListeners();
    startTimer();
    hideLoadingScreen();
    generateStars();
    randomizeOrbits();
});

// ===== INITIALIZE DOM ELEMENTS =====
function initializeElements() {
    // Containers
    elements.loadingScreen = document.getElementById('loading-screen');
    elements.introPanel = document.getElementById('intro-panel');
    elements.appContainer = document.getElementById('app-container');
    elements.solarSystemCanvas = document.getElementById('solar-system-canvas');
    elements.solarSystem = document.getElementById('solar-system');
    elements.starField = document.getElementById('star-field');

    // Controls
    elements.controlSidebar = document.getElementById('control-sidebar');
    elements.playPauseBtn = document.getElementById('play-pause-btn');
    elements.resetAnimationBtn = document.getElementById('reset-animation-btn');
    elements.orbitToggle = document.getElementById('orbit-toggle');
    elements.labelsToggle = document.getElementById('labels-toggle');
    elements.moonsToggle = document.getElementById('moons-toggle');
    elements.starsToggle = document.getElementById('stars-toggle');
    elements.themeToggle = document.getElementById('theme-toggle');
    elements.fullscreenToggle = document.getElementById('fullscreen-toggle');
    elements.scientificToggle = document.getElementById('scientific-toggle');

    // Sliders
    elements.speedSlider = document.getElementById('speed-slider');
    elements.zoomSlider = document.getElementById('zoom-slider');
    elements.sensitivitySlider = document.getElementById('sensitivity-slider');
    elements.speedDisplay = document.getElementById('speed-display');
    elements.zoomDisplay = document.getElementById('zoom-display');
    elements.sensitivityDisplay = document.getElementById('sensitivity-display');

    // Modal
    elements.planetModal = document.getElementById('planet-modal');
    elements.closeModalBtn = document.getElementById('close-modal-btn');
    elements.planet3DContainer = document.getElementById('planet-3d-container');
    elements.rotatingPlanet = document.getElementById('rotating-planet');
    elements.infoTabs = document.querySelectorAll('.info-tab');

    // Learning
    elements.learningToggleBtn = document.getElementById('learning-toggle-btn');
    elements.learningPanelContent = document.getElementById('learning-panel-content');
    elements.learningTabs = document.querySelectorAll('.learning-tab');

    // Stats
    elements.timerDisplay = document.getElementById('timer-display');
    elements.mouseStatus = document.getElementById('mouse-status');

    // Other
    elements.startExploringBtn = document.getElementById('start-exploring-btn');
    elements.toggleSidebarBtn = document.getElementById('toggle-sidebar');
    elements.resetViewBtn = document.getElementById('reset-view-btn');
    elements.celestialObjects = document.querySelectorAll('.celestial-object');
}

// ===== EVENT LISTENERS =====
function setupEventListeners() {
    // Intro
    elements.startExploringBtn?.addEventListener('click', hideIntroPanel);

    // Control Buttons
    elements.playPauseBtn?.addEventListener('click', togglePlayPause);
    elements.resetAnimationBtn?.addEventListener('click', resetAnimation);
    elements.orbitToggle?.addEventListener('click', toggleOrbits);
    elements.labelsToggle?.addEventListener('click', toggleLabels);
    elements.moonsToggle?.addEventListener('click', toggleMoons);
    elements.starsToggle?.addEventListener('click', toggleStars);
    elements.themeToggle?.addEventListener('click', toggleTheme);
    elements.fullscreenToggle?.addEventListener('click', toggleFullscreen);
    elements.scientificToggle?.addEventListener('click', toggleScientificMode);
    elements.toggleSidebarBtn?.addEventListener('click', toggleSidebar);
    elements.resetViewBtn?.addEventListener('click', resetView);

    // Sliders
    elements.speedSlider?.addEventListener('input', handleSpeedChange);
    elements.zoomSlider?.addEventListener('input', handleZoomChange);
    elements.sensitivitySlider?.addEventListener('input', handleSensitivityChange);

    // Mouse Controls for Solar System
    elements.solarSystemCanvas?.addEventListener('mousedown', handleMouseDown);
    elements.solarSystemCanvas?.addEventListener('mousemove', handleMouseMove);
    elements.solarSystemCanvas?.addEventListener('mouseup', handleMouseUp);
    elements.solarSystemCanvas?.addEventListener('mouseleave', handleMouseUp);
    elements.solarSystemCanvas?.addEventListener('wheel', handleWheel);

    // Touch support for mobile
    elements.solarSystemCanvas?.addEventListener('touchstart', handleTouchStart, { passive: false });
    elements.solarSystemCanvas?.addEventListener('touchmove', handleTouchMove, { passive: false });
    elements.solarSystemCanvas?.addEventListener('touchend', handleTouchEnd);

    // Planet clicks
    elements.celestialObjects?.forEach(obj => {
        obj.addEventListener('click', (e) => {
            e.stopPropagation();
            const planetName = obj.dataset.name;
            openPlanetModal(planetName);
        });
    });

    // Modal
    elements.closeModalBtn?.addEventListener('click', closePlanetModal);
    elements.planetModal?.addEventListener('click', (e) => {
        if (e.target === elements.planetModal) closePlanetModal();
    });

    // Modal 3D Planet Rotation
    elements.planet3DContainer?.addEventListener('mousedown', handleModalMouseDown);
    elements.planet3DContainer?.addEventListener('mousemove', handleModalMouseMove);
    elements.planet3DContainer?.addEventListener('mouseup', handleModalMouseUp);
    elements.planet3DContainer?.addEventListener('mouseleave', handleModalMouseUp);

    // Info Tabs
    elements.infoTabs?.forEach(tab => {
        tab.addEventListener('click', () => switchInfoTab(tab.dataset.tab));
    });

    // Learning Panel
    elements.learningToggleBtn?.addEventListener('click', toggleLearningPanel);
    elements.learningTabs?.forEach(tab => {
        tab.addEventListener('click', () => switchLearningTab(tab.dataset.learning));
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', handleKeyPress);

    // Fullscreen change
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
}

// ===== LOADING & INTRO =====
function hideLoadingScreen() {
    setTimeout(() => {
        elements.loadingScreen.style.display = 'none';
    }, 2500);
}

function hideIntroPanel() {
    elements.introPanel.style.animation = 'fadeOut 0.5s ease forwards';
    setTimeout(() => {
        elements.introPanel.style.display = 'none';
    }, 500);
}

// ===== MOUSE DRAG CONTROLS FOR SOLAR SYSTEM =====
function handleMouseDown(e) {
    appState.isDragging = true;
    appState.previousMousePosition = { x: e.clientX, y: e.clientY };
    elements.solarSystemCanvas.classList.add('dragging');
    elements.mouseStatus.textContent = 'Rotating...';
}

function handleMouseMove(e) {
    if (!appState.isDragging) return;

    const deltaX = e.clientX - appState.previousMousePosition.x;
    const deltaY = e.clientY - appState.previousMousePosition.y;

    const sensitivity = appState.mouseSensitivity / 10;
    appState.rotation.y += deltaX * sensitivity;
    appState.rotation.x -= deltaY * sensitivity;

    // Limit X rotation
    appState.rotation.x = Math.max(-60, Math.min(60, appState.rotation.x));

    updateSolarSystemRotation();

    appState.previousMousePosition = { x: e.clientX, y: e.clientY };
}

function handleMouseUp() {
    appState.isDragging = false;
    elements.solarSystemCanvas.classList.remove('dragging');
    elements.mouseStatus.textContent = 'Drag to rotate';
}

function handleWheel(e) {
    e.preventDefault();
    const delta = e.deltaY > 0 ? -5 : 5;
    appState.zoomLevel = Math.max(30, Math.min(200, appState.zoomLevel + delta));
    elements.zoomSlider.value = appState.zoomLevel;
    elements.zoomDisplay.textContent = appState.zoomLevel + '%';
    updateZoom();
}

// Touch support
function handleTouchStart(e) {
    if (e.touches.length === 1) {
        e.preventDefault();
        appState.isDragging = true;
        appState.previousMousePosition = {
            x: e.touches[0].clientX,
            y: e.touches[0].clientY
        };
    }
}

function handleTouchMove(e) {
    if (e.touches.length === 1 && appState.isDragging) {
        e.preventDefault();
        const touch = e.touches[0];
        const deltaX = touch.clientX - appState.previousMousePosition.x;
        const deltaY = touch.clientY - appState.previousMousePosition.y;

        const sensitivity = appState.mouseSensitivity / 10;
        appState.rotation.y += deltaX * sensitivity;
        appState.rotation.x -= deltaY * sensitivity;
        appState.rotation.x = Math.max(-60, Math.min(60, appState.rotation.x));

        updateSolarSystemRotation();
        appState.previousMousePosition = { x: touch.clientX, y: touch.clientY };
    }
}

function handleTouchEnd() {
    appState.isDragging = false;
}

function updateSolarSystemRotation() {
    const scale = appState.zoomLevel / 100;
    elements.solarSystem.style.transform =
        `rotateX(${appState.rotation.x}deg) rotateY(${appState.rotation.y}deg) scale(${scale})`;
}

// ===== MODAL 3D PLANET ROTATION =====
function handleModalMouseDown(e) {
    appState.isModalDragging = true;
    appState.previousMousePosition = { x: e.clientX, y: e.clientY };
}

function handleModalMouseMove(e) {
    if (!appState.isModalDragging) return;

    const deltaX = e.clientX - appState.previousMousePosition.x;
    const deltaY = e.clientY - appState.previousMousePosition.y;

    appState.modalPlanetRotation.y += deltaX * 0.5;
    appState.modalPlanetRotation.x -= deltaY * 0.5;

    // Apply rotation to modal planet
    elements.rotatingPlanet.style.transform =
        `rotateX(${appState.modalPlanetRotation.x}deg) rotateY(${appState.modalPlanetRotation.y}deg)`;

    appState.previousMousePosition = { x: e.clientX, y: e.clientY };
}

function handleModalMouseUp() {
    appState.isModalDragging = false;
}

// ===== PLANET MODAL =====
function openPlanetModal(planetName) {
    const data = planetDatabase[planetName];
    if (!data) return;

    appState.currentPlanet = planetName;
    appState.modalPlanetRotation = { x: 0, y: 0 };

    // Create 3D planet
    create3DPlanet(planetName);

    // Set name and type
    document.getElementById('modal-planet-name').textContent = data.name;
    document.getElementById('modal-planet-type').textContent = data.type;

    // Build content for each tab
    buildOverviewTab(data);
    buildFactsTab(data);
    buildDataTab(data);

    // Show modal
    elements.planetModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function create3DPlanet(planetName) {
    const planetElement = document.createElement('div');
    planetElement.className = `planet ${planetName}`;

    // Add special features
    if (planetName === 'earth') {
        const clouds = document.createElement('div');
        clouds.className = 'earth-clouds';
        planetElement.appendChild(clouds);
    } else if (planetName === 'jupiter') {
        const spot = document.createElement('div');
        spot.className = 'great-red-spot';
        planetElement.appendChild(spot);
    } else if (planetName === 'saturn') {
        const rings = document.createElement('div');
        rings.className = 'saturn-ring-system';
        rings.innerHTML = `
            <div class="saturn-ring ring-a"></div>
            <div class="saturn-ring ring-b"></div>
            <div class="saturn-ring ring-c"></div>
        `;
        planetElement.appendChild(rings);
    } else if (planetName === 'uranus') {
        const rings = document.createElement('div');
        rings.className = 'uranus-ring-system';
        rings.innerHTML = '<div class="uranus-ring"></div>';
        planetElement.appendChild(rings);
    } else if (planetName === 'sun') {
        const inner = document.createElement('div');
        inner.className = 'sun-inner';
        const glow = document.createElement('div');
        glow.className = 'sun-glow';
        planetElement.appendChild(inner);
        planetElement.appendChild(glow);
        planetElement.className = 'sun';
    }

    elements.rotatingPlanet.innerHTML = '';
    elements.rotatingPlanet.appendChild(planetElement);
}

function buildOverviewTab(data) {
    const panel = document.getElementById('overview-panel');
    let html = `<h3>Overview</h3>`;
    html += `<p>${data.description}</p>`;
    html += `<p><strong>Diameter:</strong> ${data.diameter}</p>`;
    if (data.distance) html += `<p><strong>Distance from Sun:</strong> ${data.distance}</p>`;
    if (data.temperature) html += `<p><strong>Temperature:</strong> ${data.temperature}</p>`;
    if (data.orbitTime) html += `<p><strong>Orbital Period:</strong> ${data.orbitTime}</p>`;
    if (data.dayLength) html += `<p><strong>Day Length:</strong> ${data.dayLength}</p>`;
    if (data.moons) html += `<p><strong>Moons:</strong> ${data.moons}</p>`;
    if (data.atmosphere) html += `<p><strong>Atmosphere:</strong> ${data.atmosphere}</p>`;
    panel.innerHTML = html;
}

function buildFactsTab(data) {
    const panel = document.getElementById('facts-panel');
    let html = `<h3>Fascinating Facts</h3><ul>`;
    data.facts.forEach(fact => {
        html += `<li>${fact}</li>`;
    });
    html += '</ul>';
    panel.innerHTML = html;
}

function buildDataTab(data) {
    const panel = document.getElementById('data-panel');
    let html = `<h3>Scientific Data</h3>`;
    for (const [key, value] of Object.entries(data.data)) {
        html += `<p><strong>${key}:</strong> ${value}</p>`;
    }
    panel.innerHTML = html;
}

function closePlanetModal() {
    elements.planetModal.classList.remove('active');
    document.body.style.overflow = '';
    appState.currentPlanet = null;
}

function switchInfoTab(tabName) {
    // Update buttons
    elements.infoTabs.forEach(tab => tab.classList.remove('active'));
    event.target.classList.add('active');

    // Update panels
    document.querySelectorAll('.tab-panel').forEach(panel => {
        panel.classList.remove('active');
    });
    document.getElementById(`${tabName}-panel`).classList.add('active');
}

// ===== CONTROL FUNCTIONS =====
function togglePlayPause() {
    appState.isPlaying = !appState.isPlaying;
    const orbits = document.querySelectorAll('.orbit, .moon-orbit');

    orbits.forEach(orbit => {
        orbit.style.animationPlayState = appState.isPlaying ? 'running' : 'paused';
    });

    if (appState.isPlaying) {
        elements.playPauseBtn.innerHTML = '<i class="fas fa-pause"></i><span>Pause</span>';
        elements.playPauseBtn.classList.remove('active');
    } else {
        elements.playPauseBtn.innerHTML = '<i class="fas fa-play"></i><span>Play</span>';
        elements.playPauseBtn.classList.add('active');
    }
}

function resetAnimation() {
    randomizeOrbits();
    if (!appState.isPlaying) togglePlayPause();
}

function toggleOrbits() {
    appState.showOrbits = !appState.showOrbits;
    const orbits = document.querySelectorAll('.orbit');

    orbits.forEach(orbit => {
        if (appState.showOrbits) {
            orbit.classList.remove('hide-orbits');
        } else {
            orbit.classList.add('hide-orbits');
        }
    });

    elements.orbitToggle.classList.toggle('active');
}

function toggleLabels() {
    appState.showLabels = !appState.showLabels;
    document.body.classList.toggle('show-labels');
    elements.labelsToggle.classList.toggle('active');
}

function toggleMoons() {
    appState.showMoons = !appState.showMoons;
    const moonSystems = document.querySelectorAll('.moon-system');

    moonSystems.forEach(system => {
        system.classList.toggle('hide-moons');
    });

    elements.moonsToggle.classList.toggle('active');
}

function toggleStars() {
    appState.showStars = !appState.showStars;
    elements.starField.classList.toggle('hidden');
    elements.starsToggle.classList.toggle('active');
}

function toggleTheme() {
    appState.isDarkMode = !appState.isDarkMode;
    document.body.classList.toggle('light-mode');
    elements.themeToggle.classList.toggle('active');

    if (appState.isDarkMode) {
        elements.themeToggle.innerHTML = '<i class="fas fa-sun"></i><span>Light</span>';
    } else {
        elements.themeToggle.innerHTML = '<i class="fas fa-moon"></i><span>Dark</span>';
    }
}

function toggleFullscreen() {
    if (!appState.isFullscreen) {
        if (document.documentElement.requestFullscreen) {
            document.documentElement.requestFullscreen();
        } else if (document.documentElement.webkitRequestFullscreen) {
            document.documentElement.webkitRequestFullscreen();
        }
    } else {
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
        }
    }
}

function handleFullscreenChange() {
    appState.isFullscreen = !!(document.fullscreenElement || document.webkitFullscreenElement);
    elements.fullscreenToggle.classList.toggle('active', appState.isFullscreen);

    if (appState.isFullscreen) {
        elements.fullscreenToggle.innerHTML = '<i class="fas fa-compress"></i><span>Exit</span>';
    } else {
        elements.fullscreenToggle.innerHTML = '<i class="fas fa-expand"></i><span>Full</span>';
    }
}

function toggleScientificMode() {
    appState.scientificMode = !appState.scientificMode;
    document.body.classList.toggle('scientific-mode');
    elements.scientificToggle.classList.toggle('active');
}

function toggleSidebar() {
    elements.controlSidebar.classList.toggle('collapsed');
}

function resetView() {
    appState.rotation = { x: 0, y: 0 };
    appState.zoomLevel = 100;
    elements.zoomSlider.value = 100;
    elements.zoomDisplay.textContent = '100%';
    updateSolarSystemRotation();
}

// ===== SLIDERS =====
function handleSpeedChange(e) {
    appState.animationSpeed = parseFloat(e.target.value);
    elements.speedDisplay.textContent = appState.animationSpeed.toFixed(1) + 'x';
    updateAnimationSpeed();
}

function updateAnimationSpeed() {
    const style = document.createElement('style');
    style.id = 'dynamic-speed-style';

    // Remove old style if exists
    const oldStyle = document.getElementById('dynamic-speed-style');
    if (oldStyle) oldStyle.remove();

    const speed = appState.animationSpeed;
    style.textContent = `
        .mercury-orbit { animation-duration: ${8 / speed}s !important; }
        .venus-orbit { animation-duration: ${14 / speed}s !important; }
        .earth-orbit { animation-duration: ${20 / speed}s !important; }
        .mars-orbit { animation-duration: ${28 / speed}s !important; }
        .jupiter-orbit { animation-duration: ${48 / speed}s !important; }
        .saturn-orbit { animation-duration: ${68 / speed}s !important; }
        .uranus-orbit { animation-duration: ${88 / speed}s !important; }
        .neptune-orbit { animation-duration: ${108 / speed}s !important; }
        .earth .moon-orbit { animation-duration: ${4 / speed}s !important; }
        .phobos-orbit { animation-duration: ${2.5 / speed}s !important; }
        .deimos-orbit { animation-duration: ${4.5 / speed}s !important; }
        .io-orbit { animation-duration: ${5 / speed}s !important; }
        .europa-orbit { animation-duration: ${6.5 / speed}s !important; }
        .titan-orbit { animation-duration: ${7 / speed}s !important; }
    `;

    document.head.appendChild(style);
}

function handleZoomChange(e) {
    appState.zoomLevel = parseInt(e.target.value);
    elements.zoomDisplay.textContent = appState.zoomLevel + '%';
    updateZoom();
}

function updateZoom() {
    updateSolarSystemRotation();
}

function handleSensitivityChange(e) {
    appState.mouseSensitivity = parseInt(e.target.value);
    const labels = ['Lowest', 'Very Low', 'Low', 'Low-Med', 'Medium', 'Med-High', 'High', 'Very High', 'Highest', 'Ultra'];
    elements.sensitivityDisplay.textContent = labels[appState.mouseSensitivity - 1] || 'Medium';
}

// ===== LEARNING PANEL =====
function toggleLearningPanel() {
    elements.learningPanelContent.classList.toggle('active');
}

function switchLearningTab(tabName) {
    // Update buttons
    elements.learningTabs.forEach(tab => tab.classList.remove('active'));
    event.target.classList.add('active');

    // Update sections
    document.querySelectorAll('.learning-section').forEach(section => {
        section.classList.remove('active');
    });
    document.getElementById(`${tabName}-learning`).classList.add('active');
}

// ===== UTILITIES =====
function generateStars() {
    const starCount = 200;
    const starField = elements.starField;

    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.style.position = 'absolute';
        star.style.width = Math.random() * 2 + 'px';
        star.style.height = star.style.width;
        star.style.background = 'white';
        star.style.borderRadius = '50%';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.opacity = Math.random() * 0.8 + 0.2;
        star.style.animation = `twinkle ${Math.random() * 3 + 2}s infinite ease-in-out alternate`;
        starField.appendChild(star);
    }
}

function randomizeOrbits() {
    const orbits = document.querySelectorAll('.orbit');
    orbits.forEach(orbit => {
        const randomAngle = Math.floor(Math.random() * 360);
        orbit.style.transform = `translate(-50%, -50%) rotateZ(${randomAngle}deg)`;
    });
}

function startTimer() {
    setInterval(() => {
        if (appState.isPlaying) {
            const elapsed = Math.floor((Date.now() - appState.startTime) / 1000);
            const minutes = Math.floor(elapsed / 60);
            const seconds = elapsed % 60;
            elements.timerDisplay.textContent =
                `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
        }
    }, 1000);
}

// ===== KEYBOARD SHORTCUTS =====
function handleKeyPress(e) {
    // Don't trigger if typing in input
    if (e.target.tagName === 'INPUT') return;

    switch (e.key.toLowerCase()) {
        case ' ':
            e.preventDefault();
            togglePlayPause();
            break;
        case 'o':
            toggleOrbits();
            break;
        case 'l':
            toggleLabels();
            break;
        case 'm':
            toggleMoons();
            break;
        case 't':
            toggleTheme();
            break;
        case 'f':
            toggleFullscreen();
            break;
        case 's':
            toggleScientificMode();
            break;
        case 'r':
            resetView();
            break;
        case 'h':
            toggleLearningPanel();
            break;
        case 'escape':
            closePlanetModal();
            break;
    }
}

// ===== CONSOLE GREETING =====
console.log('%c🌍 Interactive Solar System Explorer 🚀', 'font-size: 24px; color: #ffd700; font-weight: bold; text-shadow: 2px 2px 4px rgba(0,0,0,0.5);');
console.log('%c✨ Features:', 'font-size: 16px; color: #00d4ff; font-weight: bold;');
console.log('%c• Drag to rotate the entire solar system', 'color: #87ceeb;');
console.log('%c• Click planets for interactive 3D models', 'color: #87ceeb;');
console.log('%c• Scroll to zoom in/out', 'color: #87ceeb;');
console.log('%c\n⌨️ Keyboard Shortcuts:', 'font-size: 16px; color: #00d4ff; font-weight: bold;');
console.log('%cSpace: Play/Pause | O: Orbits | L: Labels | M: Moons', 'color: #87ceeb;');
console.log('%cT: Theme | F: Fullscreen | S: Scientific | R: Reset View', 'color: #87ceeb;');
console.log('%cH: Help Panel | ESC: Close Modal', 'color: #87ceeb;');

// ===== PERFORMANCE OPTIMIZATION =====
// Debounce function for performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function for smooth animations
function throttle(func, limit) {
    let inThrottle;
    return function () {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Apply optimizations to expensive operations
const optimizedMouseMove = throttle(handleMouseMove, 16); // ~60fps
const optimizedWheel = debounce(handleWheel, 50);

// Replace original listeners with optimized versions
if (elements.solarSystemCanvas) {
    elements.solarSystemCanvas.removeEventListener('mousemove', handleMouseMove);
    elements.solarSystemCanvas.addEventListener('mousemove', optimizedMouseMove);

    elements.solarSystemCanvas.removeEventListener('wheel', handleWheel);
    elements.solarSystemCanvas.addEventListener('wheel', optimizedWheel);
}

console.log('%c✅ Solar System fully loaded and optimized!', 'font-size: 14px; color: #00ff00; font-weight: bold;');
