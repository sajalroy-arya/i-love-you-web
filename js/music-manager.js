/* 
 * Music Manager: Handles persistent music playback across pages
 * - Remembers playback position
 * - Injects player UI
 * - Handles visual state (glow, pulse)
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Check if player already exists (avoid duplicates)
    if (document.getElementById('persistent-music-player')) return;

    // 2. Create the Player HTML
    const playerContainer = document.createElement('div');
    playerContainer.id = 'persistent-music-player';
    playerContainer.className = 'music-player-floating';
    playerContainer.innerHTML = `
        <div class="music-content">
            <div class="icon">🎵</div>
            <span class="label">Our Rhythm</span>
            <audio id="bg-music" loop>
                <source src="assets/music.mp3" type="audio/mpeg">
            </audio>
        </div>
    `;
    document.body.appendChild(playerContainer);

    // 3. Audio Logic
    const audio = document.getElementById('bg-music');
    const container = document.getElementById('persistent-music-player');
    const icon = container.querySelector('.icon');

    // Restore State
    const savedTime = localStorage.getItem('musicTime');
    const isPlaying = localStorage.getItem('musicPlaying') === 'true';

    if (savedTime) {
        audio.currentTime = parseFloat(savedTime);
    }

    // Auto-play if it was playing (or first visit, maybe?)
    // Browsers block auto-play without interaction, so we might need a click.
    // We'll rely on the user clicking the player to start/stop, 
    // OR if they navigated from another page where it was playing.
    if (isPlaying) {
        const playPromise = audio.play();
        if (playPromise !== undefined) {
            playPromise.then(() => {
                container.classList.add('playing');
                icon.style.animationPlayState = 'running';
            }).catch(error => {
                console.log("Auto-play prevented (User interaction needed yet):", error);
                container.classList.remove('playing');
                localStorage.setItem('musicPlaying', 'false'); // Reset if blocked
            });
        }
    } else {
        icon.style.animationPlayState = 'paused';
    }

    // 4. Interaction
    playerContainer.addEventListener('click', () => {
        if (audio.paused) {
            audio.play();
            container.classList.add('playing');
            localStorage.setItem('musicPlaying', 'true');
            icon.style.animationPlayState = 'running';
        } else {
            audio.pause();
            container.classList.remove('playing');
            localStorage.setItem('musicPlaying', 'false');
            icon.style.animationPlayState = 'paused';
        }
    });

    // 5. Periodic Save (every second to be safe)
    setInterval(() => {
        if (!audio.paused) {
            localStorage.setItem('musicTime', audio.currentTime);
        }
    }, 1000);

    // Save on unload just in case
    window.addEventListener('beforeunload', () => {
        localStorage.setItem('musicTime', audio.currentTime);
        localStorage.setItem('musicPlaying', !audio.paused);
    });
});
