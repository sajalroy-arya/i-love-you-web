
const TRANSMISSIONS = [
    {
        id: 1,
        date: "2023-10-15",
        type: "voice",
        title: "The First One",
        content: "I didn't say this out loud today, but you looked amazing in that blue shirt."
    },
    {
        id: 2,
        date: "2024-02-14",
        type: "text",
        title: "Valentine's",
        content: "We survived another year. I'm proud of us."
    },
    {
        id: 3,
        date: "2024-03-01",
        type: "voice",
        title: "Late Night Thought",
        content: "Audio Note: 00:34 (Click to Play)"
    },
    {
        id: 4,
        date: "2027-01-01", // Future Date
        type: "text",
        title: "Future Me",
        content: "If you're reading this, we made it to 2027. I love you."
    }
];

function loadFeed() {
    const container = document.getElementById('transmission-feed');
    const today = new Date().toISOString().split('T')[0];

    TRANSMISSIONS.forEach(t => {
        const isLocked = t.date > today;
        const div = document.createElement('div');
        div.classList.add('entry');

        if (isLocked) {
            div.classList.add('locked');
            div.innerHTML = `
                <div class="meta">ENCRYPTED // ${t.date}</div>
                <div class="lock-msg">🔒 Unlocks on ${t.date}</div>
            `;
        } else {
            div.classList.add('unlocked');
            let contentHtml = `<p>${t.content}</p>`;

            if (t.type === 'voice') {
                contentHtml = `
                    <div class="audio-mock" onclick="alert('Playing audio...')">
                        <span class="play-icon">▶️</span>
                        <div class="wave"></div>
                        <span style="font-size:0.8rem">0:30</span>
                    </div>
                `;
            }

            div.innerHTML = `
                <div class="meta">RECEIVED // ${t.date}</div>
                <h3>${t.title}</h3>
                <div class="content-body">${contentHtml}</div>
            `;
        }

        container.appendChild(div);
    });
}

document.addEventListener('DOMContentLoaded', loadFeed);
