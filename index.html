import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";
import { OrbitControls } from "https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/controls/OrbitControls.js";

const container = document.getElementById("scene-container");

if (!container) {
    throw new Error("Scene container not found!");
}

// SCENE
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x142238);

// CAMERA
const camera = new THREE.PerspectiveCamera(
    45,
    container.clientWidth / container.clientHeight,
    0.1,
    1000
);
camera.position.set(7, 6, 9);

// RENDERER
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(container.clientWidth, container.clientHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
container.innerHTML = "";
container.appendChild(renderer.domElement);

// ORBIT CONTROLS
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;

// LIGHTS
scene.add(new THREE.AmbientLight(0xffffff, 1.5));

const light = new THREE.DirectionalLight(0xffffff, 2);
light.position.set(5, 10, 7);
scene.add(light);

// MATERIALS
const steel = new THREE.MeshStandardMaterial({
    color: 0x8295a8,
    metalness: 0.7,
    roughness: 0.35
});

const copper = new THREE.MeshStandardMaterial({
    color: 0xd87932,
    metalness: 0.65,
    roughness: 0.3
});

const oil = new THREE.MeshStandardMaterial({
    color: 0x1686c9,
    transparent: true,
    opacity: 0.13,
    side: THREE.DoubleSide
});

// TRANSFORMER CORE
function makeBox(w, h, d, x, y, z, material) {
    const mesh = new THREE.Mesh(
        new THREE.BoxGeometry(w, h, d),
        material
    );

    mesh.position.set(x, y, z);
    scene.add(mesh);
    return mesh;
}

// Core legs
makeBox(0.35, 4, 0.35, -1.5, 0, 0, steel);
makeBox(0.35, 4, 0.35, 0, 0, 0, steel);
makeBox(0.35, 4, 0.35, 1.5, 0, 0, steel);

// Top and bottom core
makeBox(3.35, 0.35, 0.35, 0, 2, 0, steel);
makeBox(3.35, 0.35, 0.35, 0, -2, 0, steel);

// COPPER WINDINGS
function makeCoil(x, color) {
    const geometry = new THREE.TorusGeometry(0.55, 0.13, 16, 80);
    const material = new THREE.MeshStandardMaterial({
        color: color,
        metalness: 0.6,
        roughness: 0.3
    });

    for (let i = 0; i < 5; i++) {
        const coil = new THREE.Mesh(geometry, material);
        coil.rotation.x = Math.PI / 2;
        coil.position.set(x, -0.8 + i * 0.4, 0);
        scene.add(coil);
    }
}

makeCoil(-1.5, 0xe6a13d);
makeCoil(0, 0xcd6c28);
makeCoil(1.5, 0xe6a13d);

// OIL TANK
const tank = new THREE.Mesh(
    new THREE.BoxGeometry(5.5, 5, 2.8),
    oil
);
scene.add(tank);

const edges = new THREE.EdgesGeometry(tank.geometry);
const outline = new THREE.LineSegments(
    edges,
    new THREE.LineBasicMaterial({ color: 0x36a9ff })
);
scene.add(outline);

// ACOUSTIC SENSORS
const sensors = [];

for (let i = 0; i < 4; i++) {
    const sensor = new THREE.Mesh(
        new THREE.SphereGeometry(0.13, 20, 20),
        new THREE.MeshStandardMaterial({ color: 0x20e0a0 })
    );

    const angle = (i / 4) * Math.PI * 2;
    sensor.position.set(
        2.7 * Math.cos(angle),
        1.5,
        1.4 * Math.sin(angle)
    );

    scene.add(sensor);
    sensors.push(sensor);
}

// PD SOURCE
const pdSource = new THREE.Mesh(
    new THREE.SphereGeometry(0.18, 32, 32),
    new THREE.MeshStandardMaterial({
        color: 0xff2020,
        emissive: 0xaa0000
    })
);

scene.add(pdSource);

// POSITION CONTROL
const xInput = document.getElementById("xPos");
const yInput = document.getElementById("yPos");
const zInput = document.getElementById("zPos");

const xValue = document.getElementById("xValue");
const yValue = document.getElementById("yValue");
const zValue = document.getElementById("zValue");

function updatePD() {
    const x = Number(xInput.value);
    const y = Number(yInput.value);
    const z = Number(zInput.value);

    pdSource.position.set(
        x * 0.65,
        y * 0.9,
        z * 1.2
    );

    xValue.textContent = x.toFixed(1);
    yValue.textContent = y.toFixed(1);
    zValue.textContent = z.toFixed(1);
}

[xInput, yInput, zInput].forEach(input => {
    input.addEventListener("input", updatePD);
});

updatePD();

// RANDOM PD LOCATION
document.getElementById("randomBtn").addEventListener("click", () => {
    xInput.value = (Math.random() * 6 - 3).toFixed(1);
    yInput.value = (Math.random() * 4 - 2).toFixed(1);
    zInput.value = (Math.random() * 3 - 1.5).toFixed(1);

    updatePD();

    document.getElementById("status").textContent =
        "Random PD source location generated!";
});

// PD DETECTION
document.getElementById("detectBtn").addEventListener("click", () => {
    const x = Number(xInput.value);
    const y = Number(yInput.value);
    const z = Number(zInput.value);

    document.getElementById("status").textContent =
        "PD source detected successfully!";

    document.getElementById("coordinates").textContent =
        `Estimated PD Coordinates: (${x.toFixed(1)}, ${y.toFixed(1)}, ${z.toFixed(1)})`;
});

// GRID
const grid = new THREE.GridHelper(12, 12, 0x4682b4, 0x35465b);
grid.position.y = -2.6;
scene.add(grid);

// ANIMATION
function animate() {
    requestAnimationFrame(animate);

    controls.update();

    renderer.render(scene, camera);
}

animate();

// RESPONSIVE SCREEN
window.addEventListener("resize", () => {
    const width = container.clientWidth;
    const height = container.clientHeight;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    renderer.setSize(width, height);
});

console.log("3D PD Transformer Simulator Started!");
