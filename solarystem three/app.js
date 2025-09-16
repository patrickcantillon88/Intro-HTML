const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth/window.innerHeight, 0.1, 1000);
camera.position.z = 40;

const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('solarCanvas'), antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);

const controls = new THREE.OrbitControls(camera, renderer.domElement);

const sunTexture = new THREE.TextureLoader().load('https://threejsfundamentals.org/threejs/resources/images/sun.jpg');
const planetTexture = new THREE.TextureLoader().load('https://threejsfundamentals.org/threejs/resources/images/earth.jpg');

const sun = new THREE.Mesh(
  new THREE.SphereGeometry(5, 32, 32),
  new THREE.MeshBasicMaterial({ map: sunTexture })
);
scene.add(sun);

const planets = [];
const orbitSpeeds = [];

for (let i = 1; i <= 5; i++) {
  const planet = new THREE.Mesh(
	new THREE.SphereGeometry(0.8 + i * 0.2, 32, 32),
	new THREE.MeshStandardMaterial({ map: planetTexture })
  );
  planet.position.x = 8 + i * 4;
  scene.add(planet);
  planets.push(planet);
  orbitSpeeds.push(0.001 + i * 0.001);
}

const light = new THREE.PointLight(0xffffff, 2, 100);
scene.add(light);

const animate = function () {
  requestAnimationFrame(animate);

  planets.forEach((planet, i) => {
	const angle = Date.now() * orbitSpeeds[i];
	planet.position.x = Math.cos(angle) * (8 + i * 4);
	planet.position.z = Math.sin(angle) * (8 + i * 4);
  });

  controls.update();
  renderer.render(scene, camera);
};

animate();

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
