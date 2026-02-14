
// 1. Boyfriend Patch Notes
const PATCH_NOTES = [
    "v2.3.1: Improved listening skill by +12%",
    "v2.3.1: Reduced ego response time by 0.7s",
    "v2.3.1: Fixed bug where I forget to reply after saying '2 mins'",
    "v2.3.0: Added 'Good Morning' text automation protocol",
    "v2.2.9: Nerfed 'Argument Win Rate' (Balanced for fairness)",
    "Known Issue: Still steals fries aggressively"
];

function loadPatchNotes() {
    const list = document.getElementById('patch-list');
    PATCH_NOTES.forEach((note, index) => {
        setTimeout(() => {
            const li = document.createElement('li');
            li.textContent = note;
            list.appendChild(li);
        }, index * 200); // Staggered load effect
    });
}

// 2. XP System
const LEVELS = [
    { xp: 0, title: "Level 1: Only A Crush" },
    { xp: 200, title: "Level 5: Chaos Queen" },
    { xp: 500, title: "Level 10: Main Character" },
    { xp: 1000, title: "Level 20: Supreme Controller" }
];

let playerXP = parseInt(localStorage.getItem('playerXP')) || 150;
const maxXP = 1000;

function updateXP() {
    let currentLevel = LEVELS[0];
    for (let l of LEVELS) {
        if (playerXP >= l.xp) currentLevel = l;
    }

    document.getElementById('level-title').textContent = currentLevel.title;
    document.getElementById('current-xp').textContent = playerXP;
    document.getElementById('max-xp').textContent = maxXP;

    const percent = Math.min((playerXP / maxXP) * 100, 100);
    document.getElementById('xp-fill').style.width = `${percent}%`;
}

// 3. Bug Reporting
function submitBug() {
    const desc = document.getElementById('bug-desc').value;
    if (!desc.trim()) return;

    // Fake 'Sending' delay
    const btn = document.querySelector('.btn-os');
    const originalText = btn.textContent;
    btn.textContent = "TRANSMITTING TO SERVER...";

    setTimeout(() => {
        let bugs = JSON.parse(localStorage.getItem('bugs') || '[]');
        bugs.push({ date: new Date().toDateString(), desc: desc });
        localStorage.setItem('bugs', JSON.stringify(bugs));

        playerXP += 50;
        localStorage.setItem('playerXP', playerXP);
        updateXP();

        btn.textContent = "UPLOAD COMPLETE";
        setTimeout(() => btn.textContent = originalText, 2000);

        document.getElementById('bug-desc').value = '';
        alert(`>> BUG LOGGED. XP AWARDED. \n>> DEV TEAM NOTIFIED.`);
    }, 1500);
}

// 4. Weekly Challenge
const CHALLENGES = [
    "Send me the most unhinged selfie in 5 mins.",
    "Voice note describing me as a food.",
    "Roast me in 3 lines.",
    "Pick our next date theme.",
    "Find a meme that describes us perfectly."
];

function loadChallenge() {
    const day = Math.floor(new Date().getTime() / (1000 * 60 * 60 * 24 * 3));
    const index = day % CHALLENGES.length;
    document.getElementById('challenge-text').textContent = CHALLENGES[index];
}

// 5. Chaos Button
function triggerChaos() {
    const OUTCOMES = [
        "⚠ SYSTEM OVERLOAD! I LOVE YOU TOO MUCH! ⚠",
        "🛑 ERROR 404: Coolness not found. (Mine, not yours)",
        "Congratulations! You won... a hug! Redeem immediately.",
        "Confession: I really like your nose.",
        "Do a little dance. Right now. I'm watching. (Not really)",
        "IMAGE: 🤡 (This is me when I forget to text back)"
    ];

    const outcome = OUTCOMES[Math.floor(Math.random() * OUTCOMES.length)];
    const modal = document.getElementById('chaos-modal');
    const result = document.getElementById('chaos-result');

    result.textContent = ">> EXECUTING CHAOS PROTOCOL...";
    modal.style.display = 'flex';

    setTimeout(() => {
        result.textContent = outcome;
    }, 1000);
}

function closeChaos() {
    document.getElementById('chaos-modal').style.display = 'none';
}

// BOOT SEQUENCE
function runBootSequence() {
    const bootEl = document.getElementById('boot-screen');
    const logs = [
        "BIOS CHECK... OK",
        "LOADING CORE MEMORIES...",
        "MOUNTING HEART_DRIVE...",
        "INITIALIZING ROMANCE PROTOCOLS...",
        "LOADING SAJAL_OS v2.3.1...",
        "SYSTEM READY."
    ];

    let delay = 0;
    logs.forEach(log => {
        delay += Math.random() * 500 + 200;
        setTimeout(() => {
            const p = document.createElement('div');
            p.textContent = `> ${log}`;
            bootEl.appendChild(p);
        }, delay);
    });

    setTimeout(() => {
        bootEl.style.opacity = 0;
        setTimeout(() => bootEl.remove(), 1000); // Remove from DOM
    }, delay + 1000);
}

// Init
document.addEventListener('DOMContentLoaded', () => {
    // Check if we should run boot sequence (only if coming from outside, effectively)
    // For now, always run it for effect, but maybe check sessionStorage if it's annoying
    runBootSequence();

    setTimeout(() => {
        loadPatchNotes();
        updateXP();
        loadChallenge();
    }, 2500); // Wait for boot roughly

    window.onclick = (e) => {
        if (e.target == document.getElementById('chaos-modal')) closeChaos();
    }
});
