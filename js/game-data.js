
const GAME_DATA = {
    TILE_SIZE: 40,
    MAP_WIDTH: 30, // tiles
    MAP_HEIGHT: 20, // tiles

    // Map Tiles: 0=Grass, 1=Wall, 2=Water, 3=Bridge
    // We will generate a base map programmatically for now to save space

    ROLES: {
        sun: {
            name: "Sun Walker",
            color: "#FFD60A",
            spawn: { x: 2, y: 2 },
            abilities: ["Light Beam"],
            narrative: [
                "You wake up in a sunlit glade.",
                "The Moon Dancer is lost.",
                "Find the Red Vault to the East."
            ],
            // Items this player can find
            secrets: [
                { id: "moon_code", text: "Tell Moon: The Blue code is 7-3-1-2" }
            ],
            // Doors this player encounters
            locks: [
                { id: "red_door", x: 25, y: 5, code: "4291", color: "red" }
            ]
        },
        moon: {
            name: "Moon Dancer",
            color: "#9D4EDD",
            spawn: { x: 2, y: 18 },
            abilities: ["Shadow Step"],
            narrative: [
                "The night is cold, but the stars guide you.",
                "The Sun Walker seeks the light.",
                "Find the Blue Vault to the North."
            ],
            // Items this player can find
            secrets: [
                { id: "sun_code", text: "Tell Sun: The Red code is 4-2-9-1" }
            ],
            // Doors this player encounters
            locks: [
                { id: "blue_door", x: 25, y: 15, code: "7312", color: "blue" }
            ]
        }
    },

    OBJECTS: [
        // Shared objects or role-based visibility handled in engine
        { type: "chest", x: 5, y: 5, role: "sun", content: "sun_code" }, // Contains text for Sun player (to help Moon)
        { type: "chest", x: 5, y: 15, role: "moon", content: "moon_code" }, // Contains text for Moon player (to help Sun)
        { type: "note", x: 10, y: 10, text: "We are stronger together." }
    ]
};

// Simple map generator
function generateMap() {
    const map = [];
    for (let y = 0; y < GAME_DATA.MAP_HEIGHT; y++) {
        const row = [];
        for (let x = 0; x < GAME_DATA.MAP_WIDTH; x++) {
            // Borders
            if (x === 0 || x === GAME_DATA.MAP_WIDTH - 1 || y === 0 || y === GAME_DATA.MAP_HEIGHT - 1) {
                row.push(1); // Wall
            } else {
                // Random obstacles
                if (Math.random() < 0.1) row.push(1); // Wall
                else if (Math.random() < 0.05) row.push(2); // Water
                else row.push(0); // Grass
            }
        }
        map.push(row);
    }

    // Clear spawn areas
    clearArea(map, 2, 2);
    clearArea(map, 2, 18);
    clearArea(map, 25, 5); // Red Door area
    clearArea(map, 25, 15); // Blue Door area

    return map;
}

function clearArea(map, cx, cy) {
    for (let y = cy - 1; y <= cy + 1; y++) {
        for (let x = cx - 1; x <= cx + 1; x++) {
            if (map[y] && map[y][x] !== undefined) map[y][x] = 0;
        }
    }
}

GAME_DATA.map = generateMap();
