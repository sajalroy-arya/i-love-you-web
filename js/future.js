
const QUESTIONS = [
    {
        id: 'location',
        text: "Where do we wake up?",
        options: [
            { id: 'nyc', text: "New York Penthouse", icon: "🏙️", bgClass: "bg-nyc" },
            { id: 'cottage', text: "Cozy Forest Cottage", icon: "🏡", bgClass: "bg-cottage" },
            { id: 'beach', text: "Bali Beach Villa", icon: "🏖️", bgClass: "bg-beach" },
            { id: 'suburb', text: "Quiet Suburban Home", icon: "🏘️" }
        ]
    },
    {
        id: 'morning',
        text: "What's the first thing we do?",
        options: [
            { id: 'coffee', text: "Coffee on the balcony", icon: "☕" },
            { id: 'run', text: "Morning run together", icon: "🏃" },
            { id: 'cuddle', text: "Stay in bed till noon", icon: "🛌" },
            { id: 'cook', text: "Cook a big breakfast", icon: "🥞" }
        ]
    },
    {
        id: 'family',
        text: "Who is making noise downstairs?",
        options: [
            { id: 'kids', text: "Our two kids", icon: "👶" },
            { id: 'pets', text: "A chaotic pack of dogs", icon: "🐕" },
            { id: 'cat', text: "Just our fat cat", icon: "🐈" },
            { id: 'quiet', text: "Nobody, it's peaceful", icon: "🤫" } // Quiet implies we need noise? No.
        ]
    },
    {
        id: 'career',
        text: "What are we building?",
        options: [
            { id: 'empire', text: "A Business Empire", icon: "💼" },
            { id: 'art', text: "Art & Novels", icon: "🎨" },
            { id: 'travel', text: "Travel Vlog", icon: "✈️" },
            { id: 'home', text: "A warm, loving home", icon: "❤️" }
        ]
    }
];

let currentStep = 0;
let choices = {};

function init() {
    currentStep = 0;
    choices = {};
    updateProgress();
    showQuestion();
}

function showQuestion() {
    const q = QUESTIONS[currentStep];
    const qBox = document.getElementById('question-box');
    const title = document.getElementById('question-text');
    const grid = document.getElementById('options-container');

    // Fade out previous
    qBox.style.opacity = 0;

    setTimeout(() => {
        title.innerText = q.text;
        grid.innerHTML = '';

        q.options.forEach(opt => {
            const card = document.createElement('div');
            card.classList.add('option-card');
            card.classList.add('fade-in'); // Add animation class
            card.innerHTML = `<span class="icon">${opt.icon}</span><h3>${opt.text}</h3>`;
            card.onclick = () => makeChoice(q.id, opt);
            grid.appendChild(card);
        });

        // Fade in new
        qBox.style.opacity = 1;
        updateProgress();
    }, 300);
}

function makeChoice(key, option) {
    choices[key] = option;

    // Change Background if applicable
    if (option.bgClass) {
        document.getElementById('dynamic-bg').className = `bg-layer ${option.bgClass}`;
    }

    currentStep++;

    if (currentStep < QUESTIONS.length) {
        showQuestion();
    } else {
        generateStory();
    }
}

function updateProgress() {
    const percent = ((currentStep) / QUESTIONS.length) * 100;
    document.getElementById('progress-fill').style.width = `${percent}%`;
}

function generateStory() {
    document.getElementById('question-box').style.display = 'none';
    document.getElementById('progress-fill').style.width = '100%';

    const resBox = document.getElementById('result-box');
    resBox.style.display = 'flex'; // Use flex to center
    resBox.style.justifyContent = 'center';
    resBox.style.width = '100%';

    const story = `
It's 2030 in ${choices.location.text}. 
We start every day with ${choices.morning.text.toLowerCase()}.

Our life is filled with the sound of ${choices.family.text.toLowerCase()}. 
And together, we are building ${choices.career.text.toLowerCase()}.

It’s perfect. Because it's us.
    `;

    typeWriter(story.trim());
    generateAnalysis();
}

function typeWriter(text, i = 0) {
    if (i < text.length) {
        document.getElementById('cinematic-text').innerHTML += text.charAt(i);
        setTimeout(() => typeWriter(text, i + 1), 30);
    }
}

function generateAnalysis() {
    const analyses = [
        "Analysis: High probability of excessive happiness. Recommended action: Buy a ring immediately.",
        "Analysis: 99.9% Match. Simulation suggests this timeline is optimal for long-term growth.",
        "Analysis: Detecting high levels of 'Couples Goals'. System overheating from cuteness.",
        "Analysis: This future is statistically inevitable. Proceed with confidence."
    ];
    const random = analyses[Math.floor(Math.random() * analyses.length)];
    document.getElementById('analysis-text').innerText = random;
}

function restart() {
    document.getElementById('result-box').style.display = 'none';
    document.getElementById('question-box').style.display = 'block';
    document.getElementById('cinematic-text').innerHTML = '';
    // Reset BG
    document.getElementById('dynamic-bg').className = 'bg-layer default-bg';
    init();
}

// Start
document.addEventListener('DOMContentLoaded', init);
