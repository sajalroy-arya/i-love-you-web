
// 1. Konami Code (Up, Up, Down, Down, Left, Right, Left, Right, B, A)
const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
let konamiIndex = 0;

document.addEventListener('keydown', (e) => {
    if (e.key === konamiCode[konamiIndex]) {
        konamiIndex++;
        if (konamiIndex === konamiCode.length) {
            activateRetroMode();
            konamiIndex = 0;
        }
    } else {
        konamiIndex = 0;
    }
});

function activateRetroMode() {
    alert("👾 RETRO MODE UNLOCKED 👾");
    document.body.style.fontFamily = "'Courier New', Courier, monospace";
    document.body.style.filter = "contrast(1.2) hue-rotate(90deg)";
}


// 2. Secret Logo Clicks (5 times)
let logoClicks = 0;
document.addEventListener('DOMContentLoaded', () => {
    const h1 = document.querySelector('h1');
    if (h1) {
        h1.addEventListener('click', () => {
            logoClicks++;
            if (logoClicks === 5) {
                alert("💖 Secret Message: You are the best thing that ever happened to me.");
                logoClicks = 0;
            }
        });
    }
});

// 3. Fast Scroll
let scrollTimeout;
window.addEventListener('scroll', () => {
    clearTimeout(scrollTimeout);
    // Detect fast scroll by checking speed (simplified here as just random event on scroll for fun or complex speed calc)
    // For simplicity, let's just trigger a random "I love you" toast occasionally on deep scroll

    if (window.scrollY > 500 && Math.random() < 0.05) {
        showToast("I love you more than you know ❤️");
    }
});

function showToast(msg) {
    const toast = document.createElement('div');
    toast.textContent = msg;
    toast.style.position = 'fixed';
    toast.style.bottom = '20px';
    toast.style.right = '20px';
    toast.style.background = 'rgba(255, 255, 255, 0.2)';
    toast.style.backdropFilter = 'blur(10px)';
    toast.style.padding = '10px 20px';
    toast.style.borderRadius = '20px';
    toast.style.color = 'white';
    toast.style.animation = 'fadeInOut 3s forwards';
    document.body.appendChild(toast);

    setTimeout(() => toast.remove(), 3000);
}

// Add animation styles for toast
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInOut {
        0% { opacity: 0; transform: translateY(20px); }
        10% { opacity: 1; transform: translateY(0); }
        90% { opacity: 1; transform: translateY(0); }
        100% { opacity: 0; transform: translateY(-20px); }
    }
`;
document.head.appendChild(style);
