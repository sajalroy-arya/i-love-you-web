
const SANCTUARY_DATA = {
    stardust: 100, // Starting amount
    inventory: {
        lantern: 0,
        capsule: 0,
        flag: 0
    },
    placedItems: []
};

// Item Data
const ITEMS = {
    lantern: { icon: '🏮', name: 'Sky Lantern' },
    capsule: { icon: '💊', name: 'Time Capsule' },
    flag: { icon: '🚩', name: 'Prayer Flag' }
};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadData();
    updateUI();
    renderWorld();

    // Start accumulating stardust
    setInterval(() => {
        SANCTUARY_DATA.stardust += 1;
        updateUI();
        saveData();
    }, 10000); // 1 stardust every 10 seconds
});

// UI Functions
function updateUI() {
    document.getElementById('stardust-count').textContent = SANCTUARY_DATA.stardust;
}

function openShop() {
    document.getElementById('shop-modal').style.display = 'flex';
}

function openImport() {
    document.getElementById('import-modal').style.display = 'flex';
}

function closeModal(id) {
    document.getElementById(id).style.display = 'none';
}

// Shop System
function buyItem(type, cost) {
    if (SANCTUARY_DATA.stardust >= cost) {
        SANCTUARY_DATA.stardust -= cost;
        SANCTUARY_DATA.inventory[type]++;
        saveData();
        updateUI();
        closeModal('shop-modal');

        // Open write modal immediately
        currentPlacedType = type;
        document.getElementById('write-title').textContent = `Write in your ${ITEMS[type].name}`;
        document.getElementById('write-modal').style.display = 'flex';
    } else {
        alert("Not enough Star Dust ✨");
    }
}

// Placement System
let currentPlacedType = null;

function placeItem() {
    const text = document.getElementById('memory-text').value;
    if (!text.trim()) {
        alert("Please write something...");
        return;
    }

    const item = {
        id: Date.now(),
        type: currentPlacedType,
        text: text,
        date: new Date().toLocaleDateString(),
        // Random position within bounds
        x: Math.random() * 80 + 10, // 10% to 90% view width
        y: Math.random() * 200 // 0 to 200px from bottom (approx)
    };

    SANCTUARY_DATA.placedItems.push(item);
    SANCTUARY_DATA.inventory[currentPlacedType]--;

    saveData();
    renderItem(item);

    // Cleanup
    document.getElementById('memory-text').value = '';
    closeModal('write-modal');
}

// Rendering
function renderWorld() {
    const ground = document.getElementById('ground-layer');
    ground.innerHTML = ''; // Clear
    SANCTUARY_DATA.placedItems.forEach(renderItem);
}

function renderItem(item) {
    const ground = document.getElementById('ground-layer');
    const el = document.createElement('div');
    el.classList.add('world-item');
    el.textContent = ITEMS[item.type].icon;

    // Position
    el.style.left = item.x + 'vw';
    el.style.bottom = item.y + 'px';

    // Random float delay
    el.style.animationDelay = Math.random() * 2 + 's';

    el.onclick = () => viewItem(item);

    ground.appendChild(el);
}

// Viewing & Sharing
function viewItem(item) {
    const modal = document.getElementById('view-modal');
    document.getElementById('view-icon').textContent = ITEMS[item.type].icon;
    document.getElementById('view-date').textContent = item.date;
    document.getElementById('view-text').textContent = item.text;

    // Generate Code
    const code = btoa(JSON.stringify(item)); // Simple base64 encoding
    document.getElementById('view-code').textContent = code;

    modal.style.display = 'flex';
}

function copyCode() {
    const code = document.getElementById('view-code').textContent;
    navigator.clipboard.writeText(code);
    const msg = document.getElementById('copy-msg');
    msg.style.display = 'block';
    setTimeout(() => msg.style.display = 'none', 2000);
}

function importMemory() {
    const codeInput = document.getElementById('import-code');
    try {
        const item = JSON.parse(atob(codeInput.value));
        // Add as a new item (new ID to avoid conflicts if needed, but keeping same text)
        item.id = Date.now();
        // Randomize position slightly so it doesn't stack perfectly if same code used
        item.x = Math.random() * 80 + 10;

        SANCTUARY_DATA.placedItems.push(item);
        saveData();
        renderItem(item);

        closeModal('import-modal');
        codeInput.value = '';
        alert("Memory Manifested ✨");
    } catch (e) {
        alert("Invalid Spirit Code ❌");
    }
}

// Persistence
function saveData() {
    localStorage.setItem('sanctuary_data', JSON.stringify(SANCTUARY_DATA));
}

function loadData() {
    const saved = localStorage.getItem('sanctuary_data');
    if (saved) {
        const parsed = JSON.parse(saved);
        // Merge in case we add new properties later
        Object.assign(SANCTUARY_DATA, parsed);
    }
}
