
const ERAS = [
    {
        title: "A Random Comment.",
        date: "",
        bg: "#1a1a2e",
        photo: "💬",
        herMsg: "We didn’t meet in real life. We met in a comment section.",
        meMsg: "Two strangers replying a little too much.",
        id: "card1"
    },
    {
        title: "We Didn’t Understand It Yet.",
        date: "",
        bg: "#2b2b40",
        photo: "🤔",
        herMsg: "We liked each other. Then we got confused.",
        meMsg: "But something kept pulling us back. Something shifted.",
        id: "card2"
    },
    {
        title: "“Where can I get this barfi?”",
        date: "",
        bg: "#3e3e55",
        photo: "🍬",
        herMsg: "“Come to Katihar.”",
        meMsg: "I still think that was your smoothest line",
        id: "card3"
    },
    {
        title: "“Diwali 2025.”",
        date: "",
        bg: "#502a2a",
        photo: "🪔",
        herMsg: "On laxmi pooja.",
        meMsg: "I got my Laxmi.",
        id: "card4"
    },
    {
        title: "“2:45 AM.”",
        date: "28th October 2025",
        bg: "#16213e",
        photo: "🌙",
        herMsg: "2:45 AM",
        meMsg: "We stopped being almost.",
        id: "card5"
    },
    {
        title: "“Still Choosing You.”",
        date: "",
        bg: "#0f3460",
        photo: "❤️",
        herMsg: "Not because it’s perfect. Not because it’s easy.",
        meMsg: "But because it’s you.",
        id: "card6"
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

    const photoEl = document.getElementById('era-photo');
    photoEl.innerText = era.photo;

    // Add glowing effect for Card 4
    if (era.id === 'card4') {
        photoEl.classList.add('diya-glow');
    } else {
        photoEl.classList.remove('diya-glow');
    }

    // Update Chat Messages (Reset animation)
    const herBubble = document.getElementById('era-msg-her');
    const meBubble = document.getElementById('era-msg-me');

    herBubble.style.animation = 'none';
    meBubble.style.animation = 'none';

    herBubble.offsetHeight; /* trigger reflow */

    herBubble.innerText = era.herMsg;
    meBubble.innerText = era.meMsg;

    herBubble.style.animation = 'popIn 0.5s forwards 0.2s';
    meBubble.style.animation = 'popIn 0.5s forwards 0.6s';

    // document.getElementById('era-song').innerHTML = era.song; // removed song as not requested

    // Change Theme
    document.body.style.background = era.bg;
}

// Init
updateEra();
