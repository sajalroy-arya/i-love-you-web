
// Codes - Change these to whatever you write on the physical notes!
const CODES = {
    1: "BOOK143",
    2: "BAG2024",
    3: "PLANTLIFE"
};

function checkCode(level, input) {
    input = input.toUpperCase().trim();

    if (input === CODES[level]) {
        unlockLayer(level);
    }
}

function unlockLayer(level) {
    const layer = document.getElementById(`layer${level}`);
    const reward = document.getElementById(`reward${level}`);
    const nextLayer = document.getElementById(`layer${level + 1}`);
    const nextInput = nextLayer ? nextLayer.querySelector('input') : null;

    // Visuals
    layer.classList.remove('locked');
    layer.classList.add('unlocked');
    reward.style.display = 'block';

    // Disable input
    layer.querySelector('input').disabled = true;

    // Unlock next
    if (nextLayer) {
        nextLayer.classList.remove('locked');
        if (nextInput) nextInput.disabled = false;
    }
}

function playConfession() {
    alert("Imagine a heartfelt voice note playing here. (Add 'assets/confession.mp3' to make it real!)");
    // const audio = new Audio('assets/confession.mp3');
    // audio.play();
}
