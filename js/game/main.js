import * as THREE from 'three';
import { insertCoin, onPlayerJoin, isHost, myPlayer, setState, getState } from 'playroomkit';
import { World } from './world.js';
import { Player } from './player.js';
import { Mechanics } from './mechanics.js';

class Game {
    constructor() {
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.world = null;
        this.mechanics = null;
        this.players = new Map(); // Map<PlayerId, PlayerController>
        this.clock = new THREE.Clock();

        this.init();
    }

    async init() {
        // 1. Setup Three.js
        this.scene = new THREE.Scene();
        // this.scene.background = new THREE.Color(0x87CEEB); // Sky blue
        // Let CSS handle background for gradient

        this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        this.camera.position.set(0, 10, 20);
        this.camera.lookAt(0, 0, 0);

        this.renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.shadowMap.enabled = true;
        document.getElementById('canvas-container').appendChild(this.renderer.domElement);

        // 2. Create World & Mechanics
        this.world = new World(this.scene);
        this.mechanics = new Mechanics(this.scene);

        // 3. Connect to Playroom
        try {
            await insertCoin();
            document.getElementById('connection-status').innerText = 'Connected!';
            document.getElementById('overlay').classList.remove('hidden'); // Show welcome
        } catch (error) {
            console.error("Playroom connection failed:", error);
            document.getElementById('connection-status').innerText = 'Offline Mode';
        }

        // 4. Handle Players
        onPlayerJoin((state) => {
            // Pass mechanics to player if needed, or handle interactions in main loop
            const player = new Player(state, this.scene, this.camera, state.id === myPlayer().id);
            this.players.set(state.id, player);

            state.onQuit(() => {
                this.players.get(state.id)?.destroy();
                this.players.delete(state.id);
            });
        });

        // 5. Start Loop
        window.addEventListener('resize', () => this.onWindowResize(), false);

        // Debug: Press 'C' to trigger Conflict Mode (Bridge)
        window.addEventListener('keydown', (e) => {
            if (e.key.toLowerCase() === 'c') {
                this.mechanics.triggerConflictMode();
            }
        });

        this.animate();
    }

    onWindowResize() {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }

    animate() {
        requestAnimationFrame(() => this.animate());

        const deltaTime = this.clock.getDelta();

        // Update World
        this.world.update(deltaTime);

        // Update Players
        this.players.forEach(player => player.update(deltaTime));

        this.renderer.render(this.scene, this.camera);
    }
}

// Start Game
new Game();
