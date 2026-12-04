// Sistema de sonidos
const SOUNDS = {
    click: null,
    success: null,
    scan: null
};

function initSounds() {
    // Aquí puedes agregar sonidos reales más adelante
    // Por ahora usamos placeholders
    console.log("Sistema de sonidos inicializado");
}

function playSound(type) {
    if (!gameState.soundEnabled) return;
    
    // Placeholder - reemplazar con sonidos reales
    console.log("Reproduciendo sonido:", type);
}
