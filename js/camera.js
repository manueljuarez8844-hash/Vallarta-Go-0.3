const TM_MODEL_URL = "https://teachablemachine.withgoogle.com/models/QaJO-1FtW/";
let model = null;
let webcam = null;
let isScanning = false;
let consecutiveMatches = 0;
const REQUIRED_MATCHES = 5;
const CONFIDENCE_THRESHOLD = 0.85;
let selectedLocation = null;

async function loadModel() {
    try {
        const modelURL = TM_MODEL_URL + "model.json";
        const metadataURL = TM_MODEL_URL + "metadata.json";
        model = await tmImage.load(modelURL, metadataURL);
        console.log("Modelo IA cargado");
    } catch (error) {
        console.error("Error cargando modelo:", error);
    }
}

function openScanner(location) {
    if (gameState.discovered.includes(location.id)) {
        alert("¡Ya descubriste este lugar!");
        return;
    }

    selectedLocation = location;
    document.getElementById('scanner-target').textContent = `Buscando: ${location.name}`;
    document.getElementById('scanner-modal').classList.remove('hidden');
    consecutiveMatches = 0;
    
    startCamera();
}

async function startCamera() {
    if (!model) {
        document.getElementById('scanner-feedback').textContent = "Modelo no cargado. Espera...";
        return;
    }

    try {
        webcam = new tmImage.Webcam(300, 300, true);
        await webcam.setup();
        await webcam.play();
        document.getElementById('webcam-container').appendChild(webcam.canvas);
        isScanning = true;
        loop();
    } catch (err) {
        console.error("Error cámara:", err);
        document.getElementById('scanner-feedback').textContent = "Error: No se pudo acceder a la cámara.";
    }
}

function stopScanner() {
    isScanning = false;
    if (webcam) {
        webcam.stop();
        document.getElementById('webcam-container').innerHTML = '';
    }
    document.getElementById('scanner-modal').classList.add('hidden');
    document.getElementById('confidence-fill').style.width = '0%';
    document.getElementById('confidence-text').textContent = 'Confianza: 0%';
    selectedLocation = null;
}

async function loop() {
    if (!isScanning || !webcam || !selectedLocation) return;

    webcam.update();
    const predictions = await model.predict(webcam.canvas);
    
    predictions.sort((a, b) => b.probability - a.probability);
    const topPrediction = predictions[0];

    const confidence = Math.round(topPrediction.probability * 100);
    document.getElementById('confidence-fill').style.width = `${confidence}%`;
    document.getElementById('confidence-text').textContent = `Confianza: ${confidence}%`;

    if (topPrediction.className === selectedLocation.tmClassName && topPrediction.probability >= CONFIDENCE_THRESHOLD) {
        consecutiveMatches++;
        document.getElementById('scanner-feedback').textContent = `¡Detectando ${selectedLocation.name}! Mantén estable...`;
        document.getElementById('scanner-feedback').style.color = "var(--success)";

        if (consecutiveMatches >= REQUIRED_MATCHES) {
            unlockLocation(selectedLocation);
        }
    } else {
        consecutiveMatches = 0;
        document.getElementById('scanner-feedback').textContent = `Escaneando... Apunta al ${selectedLocation.name}`;
        document.getElementById('scanner-feedback').style.color = "var(--secondary)";
    }

    requestAnimationFrame(loop);
}

function unlockLocation(location) {
    stopScanner();
    playSound('success');
    
    gameState.discovered.push(location.id);
    gameState.xp += location.xp;
    gameState.level = Math.floor(gameState.xp / 200) + 1;
    saveState();

    // Actualizar marcador
    if (locationMarkers[location.id]) {
        locationMarkers[location.id].setIcon(L.divIcon({
            html: '<div class="custom-marker discovered">✓</div>',
            className: 'custom-div-icon',
            iconSize: [30, 30],
            iconAnchor: [15, 15]
        }));
    }

    // Mostrar ficha
    document.getElementById('discovery-title').textContent = `¡${location.name} Descubierto!`;
    document.getElementById('discovery-img').src = location.image;
    document.getElementById('discovery-category').textContent = location.category;
    document.getElementById('discovery-desc').textContent = location.description;
    document.getElementById('discovery-importance').textContent = location.importance;
    document.getElementById('discovery-fact').textContent = location.fact;
    document.getElementById('xp-gained').textContent = location.xp;
    
    document.getElementById('discovery-modal').classList.remove('hidden');
}
