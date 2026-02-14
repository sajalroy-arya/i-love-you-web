
const DECK = [
    // 🔥 TEASE (Common)
    { type: 'tease', text: "Kiss your partner's neck for 30 seconds, no other touching.", icon: "💋" },
    { type: 'tease', text: "Blindfold your partner and trace ice cubes on their body.", icon: "🧊" },
    { type: 'tease', text: "Give a 5-minute back massage.", icon: "💆‍♂️" },
    { type: 'tease', text: "Whisper your dirtiest fantasy in their ear.", icon: "👂" },
    { type: 'tease', text: "Remove one piece of clothing (yours or theirs).", icon: "👙" },
    { type: 'tease', text: "Trace your fingers slowly down their spine.", icon: "👇" },
    { type: 'tease', text: "Make out for 2 minutes without using hands.", icon: "🚫" },

    // 💋 PASSION (Uncommon)
    { type: 'passion', text: "Assume the 'Lotus' position.", icon: "🧘" },
    { type: 'passion', text: "69 position. Need I say more?", icon: "♋" },
    { type: 'passion', text: "Oral pleasure (giver's choice).", icon: "👅" },
    { type: 'passion', text: "Use a tie or scarf to lightly bind their hands.", icon: "👔" },
    { type: 'passion', text: "Roleplay: Strangers meeting at a bar.", icon: "🎭" },
    { type: 'passion', text: "Try a new position you haven't done in a while.", icon: "🆕" },
    { type: 'passion', text: "Partner on top, take control.", icon: "👑" },

    // 🃏 WILDCARD (Rare - 5% chance logic applied in draw)
    { type: 'wild', text: "WINNER'S CHOICE: Ask for anything you want.", icon: "🃏" },
    { type: 'wild', text: "MASTER: You are in charge for the next hour.", icon: "🦁" },
    { type: 'wild', text: "SECRET: Tell a secret you've never told anyone.", icon: "🤫" }
];

let isAnimating = false;

function drawCard() {
    if (isAnimating) return;
    isAnimating = true;

    const stack = document.querySelector('.card-stack');
    const active = document.getElementById('active-card');

    // Animation Step 1: Fly out top card
    stack.classList.add('dealing'); // Add CSS class for fly-out effect if we had one, generally JS handled here

    // Logic: Pick a card
    // Weighted RNG: 
    // Tease: 50%
    // Passion: 40%
    // Wild: 10%

    const rand = Math.random();
    let type = 'tease';
    if (rand > 0.5) type = 'passion';
    if (rand > 0.9) type = 'wild';

    // Filter deck by type
    const possibleCards = DECK.filter(c => c.type === type);
    const card = possibleCards[Math.floor(Math.random() * possibleCards.length)];

    // Update UI
    const catEl = document.getElementById('card-category');
    const textEl = document.getElementById('card-text');
    const iconEl = document.getElementById('card-icon');

    catEl.textContent = type.toUpperCase();
    textEl.textContent = card.text;
    iconEl.textContent = card.icon;

    // Set colors via data-attribute
    active.setAttribute('data-type', type);

    // Swap Views
    setTimeout(() => {
        stack.style.display = 'none';
        active.style.display = 'flex';
        active.style.animation = 'flipIn 0.6s ease forwards';
        isAnimating = false;
    }, 200); // Wait for click feedback
}

function resetDeck() {
    const stack = document.querySelector('.card-stack');
    const active = document.getElementById('active-card');

    active.style.display = 'none';
    stack.style.display = 'flex';
}
