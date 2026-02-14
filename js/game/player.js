import * as THREE from 'three';
import { myPlayer, setState, getState } from 'playroomkit';

export class Player {
    constructor(state, scene, camera, isLocal) {
        this.state = state;
        this.scene = scene;
        this.camera = camera;
        this.isLocal = isLocal;
        this.id = state.id;

        // Player Mesh (Simple Capsule or Cube)
        const geometry = new THREE.CapsuleGeometry(0.5, 1, 4, 8);
        const material = new THREE.MeshStandardMaterial({
            color: state.getProfile().color || Math.random() * 0xffffff
        });
        this.mesh = new THREE.Mesh(geometry, material);
        this.mesh.position.y = 1; // Stand on ground
        this.mesh.castShadow = true;
        this.scene.add(this.mesh);

        // Movement variables
        this.speed = 5;
        this.direction = new THREE.Vector3();

        // Input state
        this.keys = {
            w: false, a: false, s: false, d: false
        };

        if (this.isLocal) {
            this.initInput();
            // Start at random position just for fun
            const startPos = {
                x: (Math.random() - 0.5) * 10,
                z: (Math.random() - 0.5) * 10
            };
            this.mesh.position.x = startPos.x;
            this.mesh.position.z = startPos.z;
        }
    }

    initInput() {
        window.addEventListener('keydown', (e) => {
            if (this.keys.hasOwnProperty(e.key.toLowerCase())) {
                this.keys[e.key.toLowerCase()] = true;
            }
        });
        window.addEventListener('keyup', (e) => {
            if (this.keys.hasOwnProperty(e.key.toLowerCase())) {
                this.keys[e.key.toLowerCase()] = false;
            }
        });
    }

    update(dt) {
        if (this.isLocal) {
            this.handleMovement(dt);
            this.syncState();
            this.updateCamera();
        } else {
            this.syncFromState();
        }
    }

    handleMovement(dt) {
        this.direction.set(0, 0, 0);

        if (this.keys.w) this.direction.z -= 1;
        if (this.keys.s) this.direction.z += 1;
        if (this.keys.a) this.direction.x -= 1;
        if (this.keys.d) this.direction.x += 1;

        if (this.direction.length() > 0) {
            this.direction.normalize();
            this.mesh.position.addScaledVector(this.direction, this.speed * dt);
        }
    }

    updateCamera() {
        // Third-person camera follow
        const offset = new THREE.Vector3(0, 5, 10);
        const targetPos = this.mesh.position.clone().add(offset);
        this.camera.position.lerp(targetPos, 0.1);
        this.camera.lookAt(this.mesh.position);
    }

    syncState() {
        this.state.setState('pos', this.mesh.position);
    }

    syncFromState() {
        const pos = this.state.getState('pos');
        if (pos) {
            // Smooth interpolation could go here, for now direct set
            this.mesh.position.lerp(new THREE.Vector3(pos.x, pos.y, pos.z), 0.2);
        }
    }

    destroy() {
        this.scene.remove(this.mesh);
        this.mesh.geometry.dispose();
        this.mesh.material.dispose();
    }
}
