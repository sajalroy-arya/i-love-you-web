
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const ui = {
    container: document.getElementById('game-container'),
    charSelect: document.getElementById('char-select'),
    dialog: document.getElementById('dialog-box'),
    dialogText: document.getElementById('dialog-text'),
    keyCount: document.getElementById('key-count')
};

let playerRole = null;
let player = { x: 0, y: 0, keys: 0 };
let map = GAME_DATA.map;
const TILE = GAME_DATA.TILE_SIZE;

// Game State
let isPlaying = false;
let currentDialog = null;

function startGame(role) {
    playerRole = role;
    const roleData = GAME_DATA.ROLES[role];

    // Setup Player
    player.x = roleData.spawn.x * TILE;
    player.y = roleData.spawn.y * TILE;
    player.color = roleData.color;

    // UI Switch
    ui.charSelect.style.display = 'none';
    ui.container.style.display = 'block';

    // Resize Canvas
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Start Loop
    isPlaying = true;
    requestAnimationFrame(gameLoop);

    showDialog(roleData.narrative[0]);
}

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

// Input Handling
const keys = {};
document.addEventListener('keydown', (e) => keys[e.code] = true);
document.addEventListener('keyup', (e) => {
    keys[e.code] = false;
    if (e.code === 'Space') interact();
});

function movePlayer() {
    if (!isPlaying || currentDialog) return;

    const speed = 4;
    let dx = 0;
    let dy = 0;

    if (keys['ArrowUp'] || keys['KeyW']) dy = -speed;
    if (keys['ArrowDown'] || keys['KeyS']) dy = speed;
    if (keys['ArrowLeft'] || keys['KeyA']) dx = -speed;
    if (keys['ArrowRight'] || keys['KeyD']) dx = speed;

    if (dx !== 0 || dy !== 0) {
        if (!checkCollision(player.x + dx, player.y)) player.x += dx;
        if (!checkCollision(player.x, player.y + dy)) player.y += dy;
    }
}

function checkCollision(x, y) {
    // Check map boundaries and walls
    // Simple bounding box for player (smaller than tile for ease)
    const margin = 5;
    const left = Math.floor((x + margin) / TILE);
    const right = Math.floor((x + TILE - margin) / TILE);
    const top = Math.floor((y + margin) / TILE);
    const bottom = Math.floor((y + TILE - margin) / TILE);

    if (isSolid(left, top) || isSolid(right, top) ||
        isSolid(left, bottom) || isSolid(right, bottom)) {
        return true;
    }
    return false;
}

function isSolid(tx, ty) {
    if (tx < 0 || tx >= GAME_DATA.MAP_WIDTH || ty < 0 || ty >= GAME_DATA.MAP_HEIGHT) return true;
    return map[ty][tx] === 1; // 1 is Wall
}

function interact() {
    if (currentDialog) {
        closeDialog();
        return;
    }

    // Check for nearby objects
    const cx = player.x + TILE / 2;
    const cy = player.y + TILE / 2;

    // Check Chests/Notes
    GAME_DATA.OBJECTS.forEach(obj => {
        const ox = obj.x * TILE + TILE / 2;
        const oy = obj.y * TILE + TILE / 2;
        const dist = Math.hypot(cx - ox, cy - oy);

        if (dist < TILE) {
            handleObject(obj);
        }
    });

    // Check Role Locks (Doors)
    GAME_DATA.ROLES[playerRole].locks.forEach(lock => {
        const lx = lock.x * TILE + TILE / 2;
        const ly = lock.y * TILE + TILE / 2;
        const dist = Math.hypot(cx - lx, cy - ly);

        if (dist < TILE * 1.5) {
            const input = prompt(`Enter Code for ${lock.color} Door:`);
            if (input === lock.code) {
                alert("Door Unlocked! (You win this demo level!)");
                map[lock.y][lock.x] = 0; // Remove wall/door visually if mapped
            } else {
                alert("Locked. Ask your partner for the code.");
            }
        }
    });
}

function handleObject(obj) {
    if (obj.type === 'chest') {
        // Only open if it matches role visibility logic (simplified here: opposite role finds key)
        // Actually, in this design: 
        // Sun finds 'moon_code' (clue for Moon)
        // Moon finds 'sun_code' (clue for Sun)

        if (obj.role === playerRole) {
            // This is a chest meant for THIS player to find.
            // It contains a secret for the OTHER player.
            const secret = GAME_DATA.ROLES[playerRole].secrets.find(s => s.id === obj.content);
            if (secret) showDialog(`You found a secret!\n\n"${secret.text}"`);
        } else {
            showDialog("This chest is locked tight. It seems destined for another.");
        }
    } else if (obj.type === 'note') {
        showDialog(obj.text);
    }
}

// Rendering
function draw() {
    ctx.fillStyle = '#0d0d0d';
    ctx.fillRect(0, 0, canvas.width, canvas.height); // Clear screen

    // Camera follow
    const camX = player.x - canvas.width / 2;
    const camY = player.y - canvas.height / 2;

    ctx.save();
    ctx.translate(-camX, -camY);

    // Draw Map
    for (let y = 0; y < GAME_DATA.MAP_HEIGHT; y++) {
        for (let x = 0; x < GAME_DATA.MAP_WIDTH; x++) {
            const tile = map[y][x];
            const px = x * TILE;
            const py = y * TILE;

            if (tile === 0) ctx.fillStyle = '#2d2d2d'; // Grass
            if (tile === 1) ctx.fillStyle = '#555'; // Wall
            if (tile === 2) ctx.fillStyle = '#1a2a3a'; // Water

            ctx.fillRect(px, py, TILE, TILE);
            ctx.strokeStyle = '#333';
            ctx.strokeRect(px, py, TILE, TILE);
        }
    }

    // Draw Objects
    GAME_DATA.OBJECTS.forEach(obj => {
        ctx.fillStyle = obj.type === 'chest' ? 'gold' : 'white';
        ctx.fillRect(obj.x * TILE + 10, obj.y * TILE + 10, TILE - 20, TILE - 20);
    });

    // Draw Locks
    GAME_DATA.ROLES[playerRole].locks.forEach(lock => {
        ctx.fillStyle = lock.color;
        ctx.fillRect(lock.x * TILE, lock.y * TILE, TILE, TILE);
        ctx.fillStyle = 'black';
        ctx.fillText("🔒", lock.x * TILE + 5, lock.y * TILE + 25);
    });

    // Draw Player
    ctx.fillStyle = player.color;
    ctx.beginPath();
    ctx.arc(player.x + TILE / 2, player.y + TILE / 2, TILE / 3, 0, Math.PI * 2);
    ctx.fill();

    // Player Glow
    ctx.shadowColor = player.color;
    ctx.shadowBlur = 20;
    ctx.fill();
    ctx.shadowBlur = 0;

    ctx.restore();
}

function gameLoop() {
    if (!isPlaying) return;
    movePlayer();
    draw();
    requestAnimationFrame(gameLoop);
}

// UI Helpers
function showDialog(text) {
    ui.dialog.style.display = 'block';
    ui.dialogText.innerText = text;
    currentDialog = true;
}

function closeDialog() {
    ui.dialog.style.display = 'none';
    currentDialog = null;
}
