
// State
let currentVibe = 'love';
let currentPaper = 'parchment';
let currentPen = 'black';
let selectedLetterId = null;

// UI Switcher
function switchMode(mode) {
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    event.target.classList.add('active');

    document.querySelector('.mode-section:not([style*="none"])').style.display = 'none';
    document.getElementById(`${mode}-mode`).style.display = 'block';

    if (mode === 'read') loadLetters();
}

// Customization
function updateVibe() {
    currentVibe = document.getElementById('vibe-select').value;
    document.body.className = `vibe-${currentVibe}`; // Set global theme
    // Could also change placeholders/music here
}

function updatePaper() {
    currentPaper = document.getElementById('paper-select').value;
    const sheet = document.getElementById('letter-sheet');
    sheet.className = `paper ${currentPaper}`;
}

function updatePen() {
    currentPen = document.getElementById('pen-select').value;
    document.getElementById('letter-content').className = `pen-${currentPen}`;
}

// Saving
function saveLetter() {
    const content = document.getElementById('letter-content').value;
    const code = document.getElementById('lock-code').value.trim();
    const hint = document.getElementById('lock-hint').value.trim();

    if (!content) return alert("You can't seal an empty letter!");
    if (!code) return alert("Set a code to lock this letter.");

    const letter = {
        id: Date.now(),
        date: new Date().toLocaleDateString(),
        content: content,
        code: code.toLowerCase(),
        hint: hint || "No hint provided.",
        vibe: currentVibe,
        paper: currentPaper,
        pen: currentPen
    };

    let letters = JSON.parse(localStorage.getItem('myLetters') || '[]');
    letters.push(letter);
    localStorage.setItem('myLetters', JSON.stringify(letters));

    alert("Letter Sealed & Hidden! 💌");
    document.getElementById('letter-content').value = '';
    document.getElementById('lock-code').value = '';
    document.getElementById('lock-hint').value = '';

    switchMode('read'); // Go to collection
}

// Reading / Decoding
function loadLetters() {
    const grid = document.getElementById('letter-grid');
    grid.innerHTML = '';
    const letters = JSON.parse(localStorage.getItem('myLetters') || '[]');

    if (letters.length === 0) {
        grid.innerHTML = '<p style="text-align:center; width:100%; opacity:0.5;">No letters found. Write one first.</p>';
        return;
    }

    letters.forEach(l => {
        const env = document.createElement('div');
        env.className = `envelope vibe-${l.vibe}`;
        env.innerHTML = `
            <div class="seal">🔒</div>
            <div class="envelope-hint">${l.hint}</div>
            <div style="font-size:0.7rem; margin-top:5px; opacity:0.7;">${l.date}</div>
        `;
        env.onclick = () => openReader(l.id);
        grid.appendChild(env);
    });
}

function openReader(id) {
    selectedLetterId = id;
    const letters = JSON.parse(localStorage.getItem('myLetters') || '[]');
    const letter = letters.find(l => l.id === id);

    if (!letter) return;

    // Reset Modal
    document.getElementById('unlock-screen').style.display = 'block';
    document.getElementById('letter-display').style.display = 'none';
    document.getElementById('hint-display').innerText = `Hint: ${letter.hint}`;
    document.getElementById('unlock-input').value = '';

    document.getElementById('reader-modal').style.display = 'flex';
}

function attemptUnlock() {
    const input = document.getElementById('unlock-input').value.trim().toLowerCase();
    const letters = JSON.parse(localStorage.getItem('myLetters') || '[]');
    const letter = letters.find(l => l.id === selectedLetterId);

    if (input === letter.code) {
        revealLetter(letter);
    } else {
        alert("Incorrect Code. Access Denied.");
        document.getElementById('reader-modal').classList.add('shake');
        setTimeout(() => document.getElementById('reader-modal').classList.remove('shake'), 500);
    }
}

function revealLetter(letter) {
    document.getElementById('unlock-screen').style.display = 'none';
    const display = document.getElementById('letter-display');
    display.style.display = 'block';

    display.innerHTML = `
        <div class="paper ${letter.paper}" style="margin: 0 auto; color: #000;">
            <div class="pen-${letter.pen}" style="white-space: pre-wrap; text-align: left;">${letter.content}</div>
        </div>
    `;
}

function closeReader() {
    document.getElementById('reader-modal').style.display = 'none';
}

window.onclick = (e) => {
    if (e.target == document.getElementById('reader-modal')) closeReader();
}
