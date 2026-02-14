
function selectMood(mood) {
    // Save mood to localStorage to make the site "evolve" (Phase 2 feature foundation)
    localStorage.setItem('currentMood', mood);
    localStorage.setItem('lastVisit', new Date().toISOString());

    // Redirect based on mood
    const body = document.body;

    if (mood === 'happy') {
        // Celebrate!
        createConfetti();
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1000);
    } else if (mood === 'sad') {
        body.style.opacity = '0';
        setTimeout(() => {
            window.location.href = 'comfort.html';
        }, 500);
    } else if (mood === 'angry') {
        body.style.opacity = '0';
        setTimeout(() => {
            window.location.href = 'apology.html';
        }, 500);
    }
}

function createConfetti() {
    for (let i = 0; i < 50; i++) {
        const conf = document.createElement('div');
        conf.innerHTML = ['✨', '💖', '🎉'][Math.floor(Math.random() * 3)];
        conf.style.position = 'fixed';
        conf.style.left = Math.random() * 100 + 'vw';
        conf.style.top = '-50px';
        conf.style.fontSize = Math.random() * 20 + 20 + 'px';
        conf.style.animation = `fall ${Math.random() * 1 + 1}s linear forwards`;
        document.body.appendChild(conf);
    }

    const style = document.createElement('style');
    style.innerHTML = `
        @keyframes fall {
            to { transform: translateY(110vh) rotate(360deg); }
        }
    `;
    document.head.appendChild(style);
}
