
const ERAS = [
    {
        title: "The Meeting",
        date: "The Beginning",
        bg: "#1a1a2e",
        photo: "👀",
        herMsg: "Do I know you?",
        meMsg: "Not yet, but you're about to.",
        song: "🎵 'Strangers' - Halsey"
    },
    {
        title: "The Honeymoon",
        date: "Month 6",
        bg: "#5c2a2a",
        photo: "🥰",
        herMsg: "I miss you already.",
        meMsg: "I just left 5 minutes ago!",
        song: "🎵 'Just the Way You Are' - Bruno Mars"
    },
    {
        title: "The Deep Love",
        date: "Present Day",
        bg: "#0f3460",
        photo: "💏",
        herMsg: "You're my home.",
        meMsg: "And you're my whole world.",
        song: "🎵 'Perfect' - Ed Sheeran"
    },
    {
        title: "The Destiny",
        date: "The Future",
        bg: "#16213e",
        photo: "💍",
        herMsg: "For the rest of my life.",
        meMsg: "And even after that.",
        song: "🎵 'A Thousand Years' - Christina Perri"
    }
];

const slider = document.getElementById('time-slider');
slider.addEventListener('input', updateEra);

function updateEra() {
    const index = slider.value;
    const era = ERAS[index];

    // Update Content
    document.getElementById('era-title').innerText = era.title;
    document.getElementById('era-date').innerText = era.date;
    document.getElementById('era-photo').innerText = era.photo;

    // Update Chat Messages (Reset animation)
    const herBubble = document.getElementById('era-msg-her');
    const meBubble = document.getElementById('era-msg-me');

    herBubble.style.animation = 'none';
    meBubble.style.animation = 'none';

    herBubble.offsetHeight; /* trigger reflow */

    herBubble.innerText = `"${era.herMsg}"`;
    meBubble.innerText = `"${era.meMsg}"`;

    herBubble.style.animation = 'popIn 0.5s forwards 0.2s';
    meBubble.style.animation = 'popIn 0.5s forwards 0.6s';

    document.getElementById('era-song').innerHTML = era.song;

    // Change Theme
    document.body.style.background = era.bg;
}

// Init
updateEra();
