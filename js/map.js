let map = null;
const locationMarkers = {};

function initMap() {
    // Verificar que el contenedor es visible
    const mapDiv = document.getElementById('map');
    if (!mapDiv || mapDiv.classList.contains('hidden')) {
        console.error('El contenedor del mapa está oculto');
        return;
    }

    map = L.map('map', { zoomControl: false }).setView([20.6097, -105.2345], 15);
    
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19
    }).addTo(map);

    LOCATIONS.forEach(loc => {
        const isDiscovered = gameState.discovered.includes(loc.id);
        const icon = L.divIcon({
            html: `<div class="custom-marker ${isDiscovered ? 'discovered' : ''}">${isDiscovered ? '✓' : '?'}</div>`,
            className: 'custom-div-icon',
            iconSize: [30, 30],
            iconAnchor: [15, 15]
        });
        
        const marker = L.marker([loc.lat, loc.lng], { icon }).addTo(map);
        marker.on('click', () => openScanner(loc));
        locationMarkers[loc.id] = marker;
    });

    // Forzar redibujado del mapa
    setTimeout(() => {
        map.invalidateSize();
        console.log('Mapa inicializado correctamente');
    }, 300);
}
