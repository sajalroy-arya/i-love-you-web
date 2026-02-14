// Special Dates Logic

const DATES = {
    'sajal': {
        month: 6, // July (0-indexed)
        day: 9,
        title: "Happy Birthday Sajal! 🎂",
        msg: "The world got brighter the day you were born. I love you so much.",
        tease: [
            "Not yet birthday boy! 🤫",
            "Wait for your cake! 🎂",
            "patience is a virtue... or so they say 😉",
            "I have a surprise, but you have to wait!"
        ]
    },
    'maneef': {
        month: 10, // Nov (0-indexed)
        day: 11,
        title: "Happy Birthday Maneef! 🎉",
        msg: "To my favorite person in the universe. Let's make this year amazing.",
        tease: [
            "It's not November yet! 🍂",
            "Save the excitement for the big day! 😉",
            "Are you trying to peek at your gift? 🎁",
            "Naughty naughty... wait for the date!"
        ]
    },
    'anniversary': {
        month: 9, // Oct (0-indexed)
        day: 28,
        title: "Happy Anniversary! 💑",
        msg: "Another year of us. I'd choose you all over again.",
        tease: [
            "Hold your horses, love birds! 🐦",
            "Almost there... keep counting the days ❤️",
            "Our special day is coming soon!",
            "I'm excited too, but we gotta wait!"
        ]
    },
    'valentine': {
        month: 1, // Feb (0-indexed)
        day: 14,
        title: "Happy Valentine's Day! 💘",
        msg: "Will you be my Valentine? Forever and always?",
        tease: [
            "Cupid hasn't fired his arrow yet! 🏹",
            "Wait for the chocolates! 🍫",
            "Too early for roses! 🌹",
            "Patience... love is worth waiting for!"
        ]
    }
};

function checkDate(key) {
    const data = DATES[key];
    const today = new Date();
    const currentMonth = today.getMonth();
    const currentDay = today.getDate();

    // Check if it's the day (or past it in the same year, optional logic)
    // Strict day checking:
    const isToday = currentMonth === data.month && currentDay === data.day;

    // For testing purposes, uncomment below to force unlock a specific key
    // if (key === 'valentine') isToday = true; 

    if (isToday) {
        // Unlock and Celebrate
        openCelebration(data);
    } else {
        // Locked - Tease
        const randomTease = data.tease[Math.floor(Math.random() * data.tease.length)];
        alert(randomTease);
    }
}

function openCelebration(data) {
    document.getElementById('celebration-overlay').style.display = 'flex';
    document.getElementById('cel-title').innerText = data.title;
    document.getElementById('cel-msg').innerText = data.msg;

    // Customize for Valentine's
    if (data.title.includes("Valentine")) {
        document.body.style.background = "linear-gradient(45deg, #ff0066, #ffcc00)";
        createHearts(200); // More hearts!
        document.getElementById('cel-msg').innerHTML = "You are the most precious gift I could ever ask for. <br>Happy Valentine's Day my love! 💖<br><br>(Check your gift box!)";
    }

    // Reset gift
    document.querySelector('.gift-box').style.display = 'block';
    document.getElementById('actual-gift').style.display = 'none';

    if (!data.title.includes("Valentine")) {
        createHearts(50);
    }
}

function openGift() {
    document.querySelector('.gift-box').style.display = 'none';
    const giftContainer = document.getElementById('actual-gift');
    giftContainer.style.display = 'block';

    // Special Content for Valentine's
    if (document.getElementById('cel-title').innerText.includes("Valentine")) {
        giftContainer.innerHTML = `
            <div style="background: white; color: black; padding: 20px; border-radius: 10px; margin-top: 20px;">
                <h3>🌹 A Promise 🌹</h3>
                <p>To always be your safe space.</p>
                <p>To always choose you.</p>
                <p>To always love you, more than yesterday.</p>
                <div style="font-size: 3rem; margin-top: 10px;">💏</div>
            </div>
        `;
    } else {
        giftContainer.innerHTML = `<p>Here is your special surprise!</p>`;
    }
}

function closeCelebration() {
    document.getElementById('celebration-overlay').style.display = 'none';
    document.body.style.background = ""; // Reset bg
}

function createHearts(count = 50) {
    for (let i = 0; i < count; i++) {
        const heart = document.createElement('div');
        heart.innerText = ['❤️', '💖', '💕', '🌹'][Math.floor(Math.random() * 4)];
        heart.style.position = 'fixed';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.top = '100vh';
        heart.style.fontSize = Math.random() * 2 + 1 + 'rem';
        heart.style.zIndex = "2000";
        heart.style.animation = `floatUpCats ${Math.random() * 3 + 2}s linear forwards`;
        document.body.appendChild(heart);
        setTimeout(() => heart.remove(), 5000);
    }
}

// Auto-check on load (optional, to unlock icons visually)
document.addEventListener('DOMContentLoaded', () => {
    const today = new Date();
    for (const [key, data] of Object.entries(DATES)) {
        if (today.getMonth() === data.month && today.getDate() === data.day) {
            // Unlock visually
            const card = document.getElementById(`card-${key}`);
            if (card) {
                card.classList.remove('locked');
                card.classList.add('unlocked');
                card.querySelector('.lock-icon').innerText = '🔓';
                card.querySelector('.date-sub').innerText += " (Today!)";
            }
        }
    }
});
