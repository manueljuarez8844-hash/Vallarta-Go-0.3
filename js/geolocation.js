let playerMarker = null;

function initGeolocation() {
    if (!navigator.geolocation) {
        console.warn("Geolocalización no soportada");
        return;
    }

    // Obtener posición inicial
    navigator.geolocation.getCurrentPosition(
        (position) => {
            updatePlayerPosition(position.coords.latitude, position.coords.longitude);
        },
        (error) => {
            console.warn("Error GPS:", error);
        },
        { enableHighAccuracy: true }
    );

    // Actualización continua
    navigator.geolocation.watchPosition(
        (position) => {
            updatePlayerPosition(position.coords.latitude, position.coords.longitude);
        },
        null,
        { enableHighAccuracy: true }
    );

    // Botón de centrar
    document.getElementById('gps-btn').addEventListener('click', () => {
        if (playerMarker && map) {
            map.setView(playerMarker.getLatLng(), 16);
        }
    });
}

function updatePlayerPosition(lat, lng) {
    if (!map) return;

    if (!playerMarker) {
        const playerIcon = L.divIcon({
            html: '<div style="background:#2196F3; border:3px solid white; border-radius:50%; width:20px; height:20px; box-shadow:0 0 10px #2196F3;"></div>',
            className: 'player-div-icon',
            iconSize: [20, 20],
            iconAnchor: [10, 10]
        });
        playerMarker = L.marker([lat, lng], { icon: playerIcon }).addTo(map);
        map.setView([lat, lng], 16);
    } else {
        playerMarker.setLatLng([lat, lng]);
    }
}
