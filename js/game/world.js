import * as THREE from 'three';

export class World {
    constructor(scene) {
        this.scene = scene;
        this.objects = [];
        this.init();
    }

    init() {
        // --- Lighting ---
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
        this.scene.add(ambientLight);

        const dirLight = new THREE.DirectionalLight(0xffffff, 1);
        dirLight.position.set(10, 20, 10);
        dirLight.castShadow = true;
        dirLight.shadow.mapSize.width = 2048;
        dirLight.shadow.mapSize.height = 2048;
        this.scene.add(dirLight);

        // --- The Floating Island (Ground) ---
        // A simple cylinder for now, maybe replaced by a model later
        const geometry = new THREE.CylinderGeometry(20, 15, 5, 32);
        const material = new THREE.MeshStandardMaterial({
            color: 0x4caf50,
            flatShading: true,
            roughness: 0.8
        });
        const island = new THREE.Mesh(geometry, material);
        island.position.y = -2.5;
        island.receiveShadow = true;
        this.scene.add(island);
        this.objects.push(island);

        // --- Sky/Background ---
        // Simple gradient background is handled by CSS, but let's add some floating clouds
        this.createClouds();

        // --- Decorative Elements ---
        this.createTrees();
    }

    createClouds() {
        const cloudGeo = new THREE.SphereGeometry(1, 8, 8);
        const cloudMat = new THREE.MeshStandardMaterial({ color: 0xffffff, flatShading: true, transparent: true, opacity: 0.8 });

        for (let i = 0; i < 10; i++) {
            const cloud = new THREE.Mesh(cloudGeo, cloudMat);
            cloud.position.set(
                (Math.random() - 0.5) * 40,
                10 + Math.random() * 5,
                (Math.random() - 0.5) * 40
            );
            cloud.scale.set(1 + Math.random() * 2, 0.5 + Math.random() * 0.5, 1 + Math.random());
            this.scene.add(cloud);
        }
    }

    createTrees() {
        // Simple Low Poly Tree
        const trunkGeo = new THREE.CylinderGeometry(0.2, 0.4, 1.5, 8);
        const trunkMat = new THREE.MeshStandardMaterial({ color: 0x8d6e63 });

        const leavesGeo = new THREE.ConeGeometry(1, 2, 8);
        const leavesMat = new THREE.MeshStandardMaterial({ color: 0x2e7d32 });

        for (let i = 0; i < 5; i++) {
            const treeGroup = new THREE.Group();

            const trunk = new THREE.Mesh(trunkGeo, trunkMat);
            trunk.position.y = 0.75;
            trunk.castShadow = true;

            const leaves = new THREE.Mesh(leavesGeo, leavesMat);
            leaves.position.y = 2.5;
            leaves.castShadow = true;

            treeGroup.add(trunk);
            treeGroup.add(leaves);

            // Random position on the island
            const angle = Math.random() * Math.PI * 2;
            const radius = Math.random() * 12; // Within island radius
            treeGroup.position.set(
                Math.cos(angle) * radius,
                0,
                Math.sin(angle) * radius
            );

            this.scene.add(treeGroup);
            this.objects.push(trunk); // Add trunk for collision if we want
        }
    }

    update(deltaTime) {
        // Animate clouds or day/night cycle here
    }
}
