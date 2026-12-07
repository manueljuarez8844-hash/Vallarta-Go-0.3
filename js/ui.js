function initUI(document.getElementById('switch-cam-btn').addEventListener('click', switchCamera);
document.getElementById('stop-cam-btn').addEventListener('click', stopCamera);) {
    document.getElementById('menu-btn').addEventListener('click', () => {
        document.getElementById('side-menu').classList.remove('hidden');
        playSound('click');
    });
    
    document.getElementById('close-menu').addEventListener('click', () => {
        document.getElementById('side-menu').classList.add('hidden');
    });
    
    document.getElementById('close-scanner').addEventListener('click', stopScanner);
    
    document.getElementById('close-discovery').addEventListener('click', () => {
        document.getElementById('discovery-modal').classList.add('hidden');
        stopScanner();
    });
    
    document.getElementById('close-collection').addEventListener('click', () => {
        document.getElementById('collection-modal').classList.add('hidden');
    });
}
