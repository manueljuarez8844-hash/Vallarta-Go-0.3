// ============ CÁMARA + RECONOCIMIENTO ============
const TM_MODEL_URL = "https://teachablemachine.withgoogle.com/models/QaJO-1FtW/";
let model = null;
let video = null;
let stream = null;
let facing = "environment"; // 'environment' = trasera, 'user' = frontal
let isScanning = false;
let consecutiveMatches = 0;
const REQUIRED_MATCHES = 5;
const CONFIDENCE_THRESHOLD = 0.90;
let selectedLocation = null;

async function loadModel() {
    try {
        model = await tmImage.load(TM_MODEL_URL + "model.json", TM_MODEL_URL + "metadata.json");
        console.log("Modelo IA cargado");
    } catch (e) {
        console.error("Error cargando modelo:", e);
    }
}

function openScanner(location) {
    if (gameState.discovered.includes(location.id)) {
        alert("¡Ya descubriste este lugar! Revisa tu colección.");
        return;
    }
    selectedLocation = location;
    consecutiveMatches = 0;
    document.getElementById('scanner-target').textContent = `Buscando: ${location.name}`;
    document.getElementById('scanner-modal').classList.remove('hidden');
    startCamera();
}

async function startCamera() {
    stopCamera();
    const container = document.getElementById('webcam-container');
    container.innerHTML = '';

    video = document.createElement('video');
    video.setAttribute('playsinline', 'true');
    video.muted = true;
    video.style.width = '100%';
    video.style.height = '100%';
    video.style.objectFit = 'cover';
    container.appendChild(video);

    try {
        stream = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: facing },
            audio: false
        });
        video.srcObject = stream;
        await video.play();
        isScanning = true;
        document.getElementById('scanner-feedback').textContent = `Apunta la cámara trasera al ${selectedLocation.name}`;
        loop();
    } catch (err) {
        console.error("Error cámara:", err);
        document.getElementById('scanner-feedback').textContent = "No se pudo abrir la cámara. Revisa los permisos.";
    }
}

function switchCamera() {
    facing = (facing === 'environment') ? 'user' : 'environment';
    document.getElementById('scanner-feedback').textContent =
        facing === 'environment' ? "Cambiando a cámara trasera..." : "Cambiando a cámara frontal...";
    startCamera();
}

function stopCamera() {
    isScanning = false;
    if (stream) { stream.getTracks().forEach(t => t.stop()); stream = null; }
    if (video) { video.srcObject = null; video = null; }
    const c = document.getElementById('webcam-container');
    if (c) c.innerHTML = '';
}

function stopScanner() {
    stopCamera();
    document.getElementById('scanner-modal').classList.add('hidden');
    document.getElementById('confidence-fill').style.width = '0%';
    document.getElementById('confidence-text').textContent = 'Confianza: 0%';
    selectedLocation = null;
}

async function loop() {
    if (!isScanning || !video || !selectedLocation) return;

    const predictions = await model.predict(video);
    predictions.sort((a, b) => b.probability - a.probability);
    const top = predictions[0];
    const conf = Math.round(top.probability * 100);

    document.getElementById('confidence-fill').style.width = conf + '%';
    document.getElementById('confidence-text').textContent = `Confianza: ${conf}%`;

    if (top.className === selectedLocation.tmClassName && top.probability >= CONFIDENCE_THRESHOLD) {
        consecutiveMatches++;
        document.getElementById('scanner-feedback').textContent = `¡Detectando! Mantén la cámara estable...`;
        document.getElementById('scanner-feedback').style.color = "var(--success)";
        if (consecutiveMatches >= REQUIRED_MATCHES) unlockLocation(selectedLocation);
    } else {
        consecutiveMatches = 0;
        document.getElementById('scanner-feedback').textContent = `Escaneando... Apunta al ${selectedLocation.name}`;
        document.getElementById('scanner-feedback').style.color = "var(--secondary)";
    }
    requestAnimationFrame(loop);
}

function unlockLocation(location) {
    stopScanner();
    gameState.discovered.push(location.id);
    gameState.xp += location.xp;
    gameState.level = Math.floor(gameState.xp / 200) + 1;
    saveState();
    if (locationMarkers[location.id]) {
        locationMarkers[location.id].setIcon(L.divIcon({
            html: `<div class="custom-marker discovered">${location.emoji}</div>`,
            className: 'custom-div-icon', iconSize: [36, 36], iconAnchor: [18, 18]
        }));
    }
    document.getElementById('discovery-title').textContent = `¡${location.name} Descubierto!`;
    document.getElementById('discovery-img').src = location.image;
    document.getElementById('discovery-category').textContent = location.category;
    document.getElementById('discovery-desc').textContent = location.description;
    document.getElementById('discovery-importance').textContent = location.importance;
    document.getElementById('discovery-fact').textContent = location.fact;
    document.getElementById('xp-gained').textContent = location.xp;
    document.getElementById('discovery-modal').classList.remove('hidden');
}
