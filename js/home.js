
// Background Music Control
const audio = document.getElementById('bg-music');
let isPlaying = false;

function toggleMusic() {
    if (isPlaying) {
        audio.pause();
        isPlaying = false;
        document.querySelector('.radio-spot').style.boxShadow = 'none';
    } else {
        audio.play().catch(e => console.log("Audio autoplay blocked", e));
        isPlaying = true;
        document.querySelector('.radio-spot').style.boxShadow = '0 0 20px #4ef037'; // Green glow when playing
    }
}

// Timer Logic for Badge
function updateTimer() {
    const startDate = localStorage.getItem('startDate');
    if (startDate) {
        const start = new Date(startDate).getTime();
        const now = new Date().getTime();
        const diff = now - start;
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        document.getElementById('days-count').textContent = days;
    } else {
        document.getElementById('timer-badge').style.display = 'none';
    }
}

// Init
document.addEventListener('DOMContentLoaded', () => {
    updateTimer();

    // Optional: Add hover sound effects here later
});
