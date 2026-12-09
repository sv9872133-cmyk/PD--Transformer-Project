// ======================
// Scene Setup
// ======================
const container = document.getElementById('canvas-container');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0f172a);

// Camera
const camera = new THREE.PerspectiveCamera(
  60,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
camera.position.set(8, 6, 12);

// Renderer
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);
renderer.shadowMap.enabled = true;
container.appendChild(renderer.domElement);

// Controls
const controls = new THREE.OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.05;
controls.minDistance = 5;
controls.maxDistance = 30;

// Lights
const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xffffff, 0.9);
directionalLight.position.set(10, 15, 10);
directionalLight.castShadow = true;
scene.add(directionalLight);

const pointLight = new THREE.PointLight(0x38bdf8, 0.5, 50);
pointLight.position.set(0, 5, 0);
scene.add(pointLight);

// ======================
// Materials
// ======================
const tankMaterial = new THREE.MeshStandardMaterial({
  color: 0x64748b,
  metalness: 0.7,
  roughness: 0.3,
  transparent: true,
  opacity: 0.25,
  side: THREE.DoubleSide
});

const coreMaterial = new THREE.MeshStandardMaterial({
  color: 0x1e293b,
  metalness: 0.8,
  roughness: 0.2
});

const primaryWindingMaterial = new THREE.MeshStandardMaterial({
  color: 0xf59e0b, // amber/copper
  metalness: 0.6,
  roughness: 0.3
});

const secondaryWindingMaterial = new THREE.MeshStandardMaterial({
  color: 0x22c55e, // green
  metalness: 0.6,
  roughness: 0.3
});

const insulationMaterial = new THREE.MeshStandardMaterial({
  color: 0xe2e8f0,
  transparent: true,
  opacity: 0.3
});

const pdMaterial = new THREE.MeshBasicMaterial({
  color: 0xef4444,
  transparent: true,
  opacity: 0.9
});

// ======================
// Create Transformer
// ======================
const transformerGroup = new THREE.Group();

// Tank (transparent outer shell)
const tankGeometry = new THREE.BoxGeometry(6, 8, 4);
const tank = new THREE.Mesh(tankGeometry, tankMaterial);
tank.position.y = 0;
transformerGroup.add(tank);

// Magnetic Core (E-I style simplified as rectangular core)
const coreGeometry = new THREE.BoxGeometry(1.2, 5.5, 1.2);
const core = new THREE.Mesh(coreGeometry, coreMaterial);
core.position.set(0, 0, 0);
transformerGroup.add(core);

// Primary Winding (outer)
function createWinding(radius, height, material, turns = 20) {
  const group = new THREE.Group();
  const tubeRadius = 0.08;
  
  for (let i = 0; i < turns; i++) {
    const y = -height / 2 + (i / turns) * height;
    const torus = new THREE.Mesh(
      new THREE.TorusGeometry(radius, tubeRadius, 8, 32),
      material
    );
    torus.rotation.x = Math.PI / 2;
    torus.position.y = y;
    group.add(torus);
  }
  return group;
}

const primaryWinding = createWinding(1.8, 4.5, primaryWindingMaterial, 18);
transformerGroup.add(primaryWinding);

// Secondary Winding (inner)
const secondaryWinding = createWinding(1.3, 4.0, secondaryWindingMaterial, 22);
transformerGroup.add(secondaryWinding);

// Simple insulation barriers
const barrierGeometry = new THREE.CylinderGeometry(1.55, 1.55, 4.2, 32, 1, true);
const barrier = new THREE.Mesh(barrierGeometry, insulationMaterial);
transformerGroup.add(barrier);

scene.add(transformerGroup);

// ======================
// PD Source
// ======================
let pdSphere = null;

const pdPositions = {
  winding: new THREE.Vector3(1.55, 0.8, 0),
  core: new THREE.Vector3(0.7, -1.2, 0.4),
  tank: new THREE.Vector3(2.7, 1.5, 1.2),
  insulation: new THREE.Vector3(1.55, -0.5, 0.3)
};

function createPDSource(position) {
  if (pdSphere) {
    scene.remove(pdSphere);
  }

  const geometry = new THREE.SphereGeometry(0.25, 32, 32);
  pdSphere = new THREE.Mesh(geometry, pdMaterial);
  pdSphere.position.copy(position);
  scene.add(pdSphere);

  // Add a glowing effect using a larger transparent sphere
  const glowGeometry = new THREE.SphereGeometry(0.4, 32, 32);
  const glowMaterial = new THREE.MeshBasicMaterial({
    color: 0xef4444,
    transparent: true,
    opacity: 0.25
  });
  const glow = new THREE.Mesh(glowGeometry, glowMaterial);
  pdSphere.add(glow);
}

// ======================
// UI Interaction
// ======================
const pdSelect = document.getElementById('pdLocation');
const showBtn = document.getElementById('showPD');
const resetBtn = document.getElementById('reset');
const status = document.getElementById('status');

showBtn.addEventListener('click', () => {
  const location = pdSelect.value;
  createPDSource(pdPositions[location]);
  
  const labels = {
    winding: "PD Source detected between Primary & Secondary windings",
    core: "PD Source detected near magnetic core",
    tank: "PD Source detected near tank wall",
    insulation: "PD Source detected in insulation barrier"
  };
  
  status.textContent = labels[location];
  status.style.color = "#f87171";
});

resetBtn.addEventListener('click', () => {
  if (pdSphere) {
    scene.remove(pdSphere);
    pdSphere = null;
  }
  camera.position.set(8, 6, 12);
  controls.target.set(0, 0, 0);
  status.textContent = 'Click "Show PD Source" to visualize the discharge location.';
  status.style.color = "#4ade80";
});

// ======================
// Animation Loop
// ======================
function animate() {
  requestAnimationFrame(animate);
  
  // Gentle rotation of the whole transformer for better viewing
  // transformerGroup.rotation.y += 0.002;
  
  // Pulse the PD source if it exists
  if (pdSphere) {
    const scale = 1 + Math.sin(Date.now() * 0.008) * 0.15;
    pdSphere.scale.set(scale, scale, scale);
  }
  
  controls.update();
  renderer.render(scene, camera);
}

animate();

// Handle window resize
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
