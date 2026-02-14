// Scavenger Hunt Engine 🕵️‍♀️

let currentStageIndex = 0;

document.addEventListener('DOMContentLoaded', () => {
    loadProgress();
    renderStage();
});

function loadProgress() {
    const saved = localStorage.getItem('scavengerProgress');
    if (saved) {
        currentStageIndex = parseInt(saved);
    }
}

function saveProgress() {
    localStorage.setItem('scavengerProgress', currentStageIndex);
}

function renderStage() {
    const container = document.getElementById('game-container');
    container.innerHTML = '';

    if (currentStageIndex >= SCAVENGER_DATA.length) {
        renderVictory(container);
        return;
    }

    const stage = SCAVENGER_DATA[currentStageIndex];

    const card = document.createElement('div');
    card.className = 'stage-card glass-card';
    card.innerHTML = `
        <div class="stage-header">
            <span class="stage-number">Stage ${stage.id}</span>
            <h2>${stage.title}</h2>
        </div>
        <p class="question">${stage.question}</p>
        
        <div class="input-area">
            <input type="text" id="answer-input" placeholder="Type your answer..." autocomplete="off">
            <button onclick="checkAnswer()">Unlock</button>
        </div>
        
        <p id="feedback" class="feedback"></p>
        
        <div class="hint-section">
            <button class="hint-btn" onclick="showHint()">Need a Hint?</button>
            <p id="hint-text" style="display:none; color: #aaa; margin-top: 10px;">${stage.hint}</p>
        </div>
    `;

    container.appendChild(card);

    // Enter key support
    document.getElementById('answer-input').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') checkAnswer();
    });
}

function checkAnswer() {
    const input = document.getElementById('answer-input');
    const feedback = document.getElementById('feedback');
    const val = input.value.trim().toLowerCase();
    const stage = SCAVENGER_DATA[currentStageIndex];

    if (val === stage.answer.toLowerCase()) {
        // Correct
        feedback.style.color = '#00ff41';
        feedback.innerText = stage.reward;
        input.disabled = true;

        // Celebrate
        confettiEffect();

        setTimeout(() => {
            currentStageIndex++;
            saveProgress();
            renderStage();
        }, 2000);
    } else {
        // Incorrect
        feedback.style.color = '#ff006e';
        feedback.innerText = "Access Denied. Try again.";
        input.classList.add('shake');
        setTimeout(() => input.classList.remove('shake'), 500);
    }
}

function showHint() {
    document.getElementById('hint-text').style.display = 'block';
}

function renderVictory(container) {
    container.innerHTML = `
        <div class="victory-card glass-card" style="text-align: center;">
            <h1>🎉 Mission Accomplished 🎉</h1>
            <p>You have proven your knowledge and love.</p>
            <div style="font-size: 5rem; margin: 30px 0;">🎁</div>
            <p>Your reward is waiting...</p>
            <button onclick="claimReward()" class="btn-claim">Open Reward</button>
        </div>
    `;
}

function claimReward() {
    alert("Reward: A special date night coupon! (Or customize this to open a hidden image/video)");
    // location.href = 'reward.html'; // Example
}

// Visuals
function confettiEffect() {
    const colors = ['#ff006e', '#8338ec', '#3a86ff', '#ffbe0b'];
    for (let i = 0; i < 50; i++) {
        const conf = document.createElement('div');
        conf.className = 'confetti';
        conf.style.left = Math.random() * 100 + 'vw';
        conf.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        conf.style.animationDuration = (Math.random() * 2 + 1) + 's';
        document.body.appendChild(conf);
        setTimeout(() => conf.remove(), 3000);
    }
}

// Insert Confetti CSS
const style = document.createElement('style');
style.innerHTML = `
    .confetti {
        position: fixed;
        width: 10px;
        height: 10px;
        top: -10px;
        z-index: 9999;
        animation: fall linear forwards;
    }
    @keyframes fall {
        to { transform: translateY(100vh) rotate(720deg); }
    }
    .shake { animation: shake 0.5s; }
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-10px); }
        75% { transform: translateX(10px); }
    }
`;
document.head.appendChild(style);
