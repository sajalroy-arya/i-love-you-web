
const reasons = [
    "Your smile lights up my darkest days.",
    "You make me laugh like no one else can.",
    "Your kindness knows no bounds.",
    "The way you look at me makes me feel special.",
    "You support my dreams and passions.",
    "Your hugs feel like home.",
    "You challenge me to be a better person.",
    "I love our late-night conversations.",
    "Your intelligence is incredibly attractive.",
    "You accept me for exactly who I am.",
    "The way your eyes sparkle when you're happy.",
    "Your voice is my favorite sound.",
    "You're my best friend and my lover.",
    "How you handle challenges with grace.",
    "The way you care for others.",
    "Your sense of adventure.",
    "I love building a future with you.",
    "You make even the mundane moments magical.",
    "I feel safe when I'm with you.",
    "Because you chose me."
];

document.addEventListener('DOMContentLoaded', () => {
    const reasonBtn = document.getElementById('reason-btn');
    const reasonModal = document.getElementById('reason-modal');
    const reasonText = document.getElementById('reason-text');
    const closeBtn = document.querySelector('.close-modal');
    const newReasonBtn = document.getElementById('new-reason-btn');

    if (reasonBtn && reasonModal && reasonText) {
        reasonBtn.addEventListener('click', (e) => {
            e.preventDefault();
            showRandomReason();
            reasonModal.style.display = 'flex';
        });

        closeBtn.addEventListener('click', () => {
            reasonModal.style.display = 'none';
        });

        newReasonBtn.addEventListener('click', showRandomReason);

        window.addEventListener('click', (e) => {
            if (e.target === reasonModal) {
                reasonModal.style.display = 'none';
            }
        });
    }

    function showRandomReason() {
        const randomIndex = Math.floor(Math.random() * reasons.length);
        reasonText.textContent = reasons[randomIndex];
    }
});
