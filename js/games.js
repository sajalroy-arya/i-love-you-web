const cardsArray = [
    { name: 'heart', icon: '❤️' },
    { name: 'kiss', icon: '💋' },
    { name: 'rose', icon: '🌹' },
    { name: 'ring', icon: '💍' },
    { name: 'letter', icon: '💌' },
    { name: 'gift', icon: '🎁' },
    { name: 'heart', icon: '❤️' },
    { name: 'kiss', icon: '💋' },
    { name: 'rose', icon: '🌹' },
    { name: 'ring', icon: '💍' },
    { name: 'letter', icon: '💌' },
    { name: 'gift', icon: '🎁' }
];

// Sort logic (randomize)
cardsArray.sort(() => 0.5 - Math.random());

const gameGrid = document.getElementById('game-grid');
const resultDisplay = document.getElementById('result');
let cardsChosen = [];
let cardsChosenId = [];
let cardsWon = [];

function createBoard() {
    for (let i = 0; i < cardsArray.length; i++) {
        const card = document.createElement('div');
        card.setAttribute('class', 'game-card');
        card.setAttribute('data-id', i);

        const front = document.createElement('div');
        front.classList.add('front');
        front.innerHTML = '❓';

        const back = document.createElement('div');
        back.classList.add('back');
        back.innerHTML = cardsArray[i].icon;

        card.appendChild(front);
        card.appendChild(back);

        card.addEventListener('click', flipCard);
        gameGrid.appendChild(card);
    }
}

function checkForMatch() {
    const cards = document.querySelectorAll('.game-card');
    const optionOneId = cardsChosenId[0];
    const optionTwoId = cardsChosenId[1];

    if (cardsChosen[0] === cardsChosen[1] && optionOneId !== optionTwoId) {
        cards[optionOneId].removeEventListener('click', flipCard);
        cards[optionTwoId].removeEventListener('click', flipCard);
        cards[optionOneId].classList.add('matched');
        cards[optionTwoId].classList.add('matched');
        cardsWon.push(cardsChosen);
    } else {
        setTimeout(() => {
            cards[optionOneId].classList.remove('flipped');
            cards[optionTwoId].classList.remove('flipped');
        }, 500);
    }

    cardsChosen = [];
    cardsChosenId = [];

    if (cardsWon.length === cardsArray.length / 2) {
        resultDisplay.textContent = 'Congratulations! You found them all! 💖';
        createConfetti();
    }
}

function flipCard() {
    let cardId = this.getAttribute('data-id');

    // Prevent clicking same card or if 2 are already chosen
    if (cardsChosenId.length === 2 || cardsChosenId.includes(cardId) || this.classList.contains('matched')) return;

    cardsChosen.push(cardsArray[cardId].name);
    cardsChosenId.push(cardId);

    this.classList.add('flipped');

    if (cardsChosen.length === 2) {
        setTimeout(checkForMatch, 500);
    }
}

function createConfetti() {
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.innerText = ['❤️', '✨', '🎉'][Math.floor(Math.random() * 3)];
        confetti.style.position = 'fixed';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.top = '-5vh';
        confetti.style.fontSize = Math.random() * 20 + 20 + 'px';
        confetti.style.animation = `fall ${Math.random() * 3 + 2}s linear forwards`;
        document.body.appendChild(confetti);
    }
}

// Global styles for confetti need to be in CSS or inserted here
const style = document.createElement('style');
style.innerHTML = `
@keyframes fall {
    to { transform: translateY(105vh) rotate(360deg); }
}
`;
document.head.appendChild(style);

createBoard();
