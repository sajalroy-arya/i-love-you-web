import * as THREE from 'three';
// import { setState, getState } from 'playroomkit'; 
// We will manage state via main game or pass state here

export class Mechanics {
    constructor(scene) {
        this.scene = scene;
        this.bridgeSegments = [];
        this.bridgeComplete = false;

        this.initUI();
    }

    initUI() {
        // Grab UI elements
        this.ui = document.getElementById('reconnection-ui');
        this.input = document.getElementById('answer-input');
        this.sendBtn = document.getElementById('send-answer');

        // Hide mainly for now, show via trigger
        this.ui.classList.add('hidden');

        this.sendBtn.addEventListener('click', () => {
            const answer = this.input.value;
            if (answer.trim() !== "") {
                this.spawnBridgeSegment();
                this.input.value = "";
                // Here we would sync this event to other player
            }
        });
    }

    triggerConflictMode() {
        this.ui.classList.remove('hidden');
        // Change world environment to stormy (handled in World ideally but we can hack it here)
        this.scene.background = new THREE.Color(0x222233);
        this.scene.fog = new THREE.FogExp2(0x222233, 0.05);
    }

    resolveConflict() {
        this.ui.classList.add('hidden');
        this.scene.background = new THREE.Color(0x87CEEB); // Back to sunny
        this.scene.fog = null;
    }

    spawnBridgeSegment() {
        // Add a block to the bridge
        const geometry = new THREE.BoxGeometry(2, 0.5, 3);
        const material = new THREE.MeshStandardMaterial({ color: 0xffd700, emissive: 0xaa0000 });
        const segment = new THREE.Mesh(geometry, material);

        // Position depends on previous segments
        const count = this.bridgeSegments.length;
        segment.position.set(0, 0.5, -5 - (count * 3));

        this.scene.add(segment);
        this.bridgeSegments.push(segment);
    }
}
