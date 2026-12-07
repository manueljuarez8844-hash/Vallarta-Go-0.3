const SPLASH_TIMEOUT_MS = 10000;

function showSplashError(msg) {
    const status = document.getElementById('splash-status');
    const err = document.getElementById('splash-error');
    if (status) status.classList.add('hidden');
    if (err) { err.textContent = '⚠️ ' + msg; err.classList.remove('hidden'); }
    console.error('[VallartaGO]', msg);
}

function hideSplashAndRevealUI() {
    const splash = document.getElementById('splash-screen');
    if (splash) splash.classList.add('hidden');
    ['map','hud','menu-btn','gps-btn'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.classList.remove('hidden');
    });
}

window.addEventListener('error', (e) => {
    showSplashError('Error: ' + (e.message || 'desconocido'));
});

document.addEventListener('DOMContentLoaded', async () => {
    // Verificar que los módulos se cargaron
    if (typeof LOCATIONS === 'undefined') return showSplashError('No se cargó data.js');
    if (typeof initMap !== 'function') return showSplashError('No se cargó map.js');

    const watchdog = setTimeout(() => {
        showSplashError('El mapa no cargó. Revisa la conexión.');
    }, SPLASH_TIMEOUT_MS);

    try {
        initGame();
        
        // 🔑 CAMBIO CLAVE: Hacer visible el mapa ANTES de inicializarlo
        hideSplashAndRevealUI();
        
        // Esperar un momento para que el navegador renderice el div
        await new Promise(resolve => setTimeout(resolve, 100));
        
        initMap();
        initGeolocation();
        initUI();
        initSounds();
        await loadModel();
        
        clearTimeout(watchdog);
    } catch (err) {
        clearTimeout(watchdog);
        showSplashError(err.message);
    }
});
