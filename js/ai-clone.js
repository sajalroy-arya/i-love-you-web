
const RESPONSES = {
    "love": ["I love you more. Obviously.", "You're my favorite person.", "Love is an understatement."],
    "miss": ["I miss you too. Come over?", "I'm right here (digitally).", "Stop missing me and come hug me."],
    "sad": ["Hey, take a breath. It's gonna be okay.", "Do I need to come beat someone up?", "Go to the comfort page, babe."],
    "hungry": ["Let's get food. Pizza?", "I'm always hungry.", "You pick the place."],
    "joke": ["Why did the scarecrow win an award? Because he was outstanding in his field. (I know, I'm hilarious)."],
    "default": ["Tell me more.", "Interesting...", "You look cute today, by the way.", "I'm listening."]
};

const MAX_MESSAGES = 5;

// Check daily limit
function checkLimit() {
    const today = new Date().toDateString();
    const storageKeys = JSON.parse(localStorage.getItem('chatLimits') || '{}');

    if (storageKeys.date !== today) {
        // Reset if new day
        storageKeys.date = today;
        storageKeys.count = MAX_MESSAGES;
        localStorage.setItem('chatLimits', JSON.stringify(storageKeys));
    }

    return storageKeys.count;
}

function updateLimit(newCount) {
    const today = new Date().toDateString();
    localStorage.setItem('chatLimits', JSON.stringify({ date: today, count: newCount }));
    document.getElementById('token-count').innerText = `${newCount} messages left today`;
}

// Logic
function sendMessage() {
    const input = document.getElementById('user-input');
    const text = input.value.trim().toLowerCase();

    if (!text) return;

    let remaining = checkLimit();
    if (remaining <= 0) {
        alert("Sajal 2.0 is tired. Come back tomorrow. 😴");
        return;
    }

    // User Msg
    addMessage(input.value, 'me');
    input.value = '';

    // Update Limit
    remaining--;
    updateLimit(remaining);

    // AI Response
    setTimeout(() => {
        const reply = generateReply(text);
        addMessage(reply, 'ai');
    }, 1000 + Math.random() * 1000);
}

function generateReply(text) {
    // Simple Keyword matching
    for (const key in RESPONSES) {
        if (text.includes(key)) {
            const options = RESPONSES[key];
            return options[Math.floor(Math.random() * options.length)];
        }
    }
    const def = RESPONSES['default'];
    return def[Math.floor(Math.random() * def.length)];
}

function addMessage(text, sender) {
    const box = document.getElementById('msg-box');
    const div = document.createElement('div');
    div.classList.add('msg', sender);
    div.innerText = text;
    box.appendChild(div);
    box.scrollTop = box.scrollHeight;
}

function handleEnter(e) {
    if (e.key === 'Enter') sendMessage();
}

// Init UI count
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('token-count').innerText = `${checkLimit()} messages left today`;
});
