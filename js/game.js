let gameState = JSON.parse(localStorage.getItem('vallartaGoState')) || JSON.parse(JSON.stringify(DEFAULT_STATE));

function initGame() {
    loadState();
}

function loadState() {
    document.getElementById('player-xp').textContent = `${gameState.xp} XP`;
    document.getElementById('player-level').textContent = `Nv. ${gameState.level}`;
    document.getElementById('sound-status').textContent = gameState.soundEnabled ? "ON" : "OFF";
}

function saveState() {
    localStorage.setItem('vallartaGoState', JSON.stringify(gameState));
    loadState();
}

function showCollection() {
    document.getElementById('side-menu').classList.add('hidden');
    const grid = document.getElementById('collection-grid');
    grid.innerHTML = '';

    LOCATIONS.forEach(loc => {
        const isDiscovered = gameState.discovered.includes(loc.id);
        const div = document.createElement('div');
        div.className = `collection-item ${isDiscovered ? 'discovered' : 'locked'}`;
        
        if (isDiscovered) {
            div.innerHTML = `
                <img src="${loc.image}" alt="${loc.name}">
                <h4>${loc.name}</h4>
                <span class="badge">${loc.category}</span>
            `;
        } else {
            div.innerHTML = `
                <div style="height:80px; background:#ccc; border-radius:5px; display:flex; align-items:center; justify-content:center;">🔒</div>
                <h4>???</h4>
                <span class="badge">BLOQUEADO</span>
            `;
        }
        grid.appendChild(div);
    });

    document.getElementById('collection-modal').classList.remove('hidden');
}

function showCategories() {
    alert("Sistema de categorías implementado. Las categorías POCO COMÚN, RARO y LEGENDARIO se desbloquearán al alcanzar niveles 3, 5 y 10.");
}

function toggleSound() {
    gameState.soundEnabled = !gameState.soundEnabled;
    saveState();
    document.getElementById('sound-status').textContent = gameState.soundEnabled ? "ON" : "OFF";
}

function resetProgress() {
    if (confirm("¿Borrar todo el progreso?")) {
        localStorage.removeItem('vallartaGoState');
        location.reload();
    }
}
