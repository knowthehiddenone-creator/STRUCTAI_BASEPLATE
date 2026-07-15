/**
 * Three.js 3D Base Plate Visualization
 * ------------------------------------------------------------------
 * Extracted verbatim from the original monolithic index.html
 * (source lines 793-926). No logic, formulas, clause references, or
 * behavior were altered during this extraction.
 * 
 * ------------------------------------------------------------------
 */

// ============================================================
// THREE.JS SCENE
// ============================================================
let threeScene, threeCamera, threeRenderer, threeGroup, particleSystem;

function initThree() {
  const canvas = document.getElementById('three-canvas');
  threeRenderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  threeRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  threeRenderer.setClearColor(0x000000, 0);
  threeRenderer.setSize(window.innerWidth, window.innerHeight);

  threeScene = new THREE.Scene();
  threeCamera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000);
  threeCamera.position.set(4, 3.5, 6);
  threeCamera.lookAt(0, 0.5, 0);

  // Lighting
  const ambient = new THREE.AmbientLight(0xDDF4FF, 0.6);
  threeScene.add(ambient);
  const dirLight = new THREE.DirectionalLight(0xFFFFFF, 1.2);
  dirLight.position.set(5, 10, 5);
  threeScene.add(dirLight);
  const pointLight = new THREE.PointLight(0x0969DA, 0.8);
  pointLight.position.set(-3, 5, -3);
  threeScene.add(pointLight);

  threeGroup = new THREE.Group();
  threeScene.add(threeGroup);

  const wireMat = new THREE.MeshBasicMaterial({ color: 0x0969DA, wireframe: true });
  const concreteMat = new THREE.MeshBasicMaterial({ color: 0xD0D7DE, wireframe: true });
  const plateMat = new THREE.MeshBasicMaterial({ color: 0x0969DA, wireframe: true });

  // Column flanges
  const flangeGeo = new THREE.BoxGeometry(0.15, 2.5, 0.02);
  const lFlange = new THREE.Mesh(flangeGeo, wireMat.clone());
  lFlange.position.set(-0.3, 1.25 + 0.04, 0);
  threeGroup.add(lFlange);
  const rFlange = new THREE.Mesh(flangeGeo, wireMat.clone());
  rFlange.position.set(0.3, 1.25 + 0.04, 0);
  threeGroup.add(rFlange);

  // Column web
  const webGeo = new THREE.BoxGeometry(0.01, 2.5, 0.58);
  const web = new THREE.Mesh(webGeo, wireMat);
  web.position.set(0, 1.25 + 0.04, 0);
  threeGroup.add(web);

  // Base plate
  const plateGeo = new THREE.BoxGeometry(1.0, 0.045, 0.85);
  const plate = new THREE.Mesh(plateGeo, plateMat);
  plate.position.set(0, 0.02, 0);
  threeGroup.add(plate);

  // Pedestal
  const pedestalGeo = new THREE.BoxGeometry(1.4, 0.8, 1.2);
  const pedestal = new THREE.Mesh(pedestalGeo, concreteMat);
  pedestal.position.set(0, -0.44, 0);
  threeGroup.add(pedestal);

  // Anchor bolts
  const anchorMat = new THREE.LineBasicMaterial({ color: 0x9A6700 });
  const anchorPositions = [[-0.35, -0.25], [0.35, -0.25], [-0.35, 0.25], [0.35, 0.25]];
  anchorPositions.forEach(([ax, az]) => {
    const pts = [new THREE.Vector3(ax, 0.02, az), new THREE.Vector3(ax, -0.8, az)];
    const geo = new THREE.BufferGeometry().setFromPoints(pts);
    const line = new THREE.Line(geo, anchorMat);
    threeGroup.add(line);
  });

  // Ground grid
  const grid = new THREE.GridHelper(6, 12, 0xD0D7DE, 0xEAEEF2);
  grid.position.y = -0.85;
  grid.material.opacity = 0.3;
  grid.material.transparent = true;
  threeScene.add(grid);

  // Particles
  const pCount = 120;
  const pGeo = new THREE.BufferGeometry();
  const pPositions = new Float32Array(pCount * 3);
  const pVelocities = [];
  for (let i = 0; i < pCount; i++) {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(Math.random() * 2 - 1);
    const r = 2.5 + Math.random() * 1.5;
    pPositions[i*3]     = r * Math.sin(phi) * Math.cos(theta);
    pPositions[i*3 + 1] = r * Math.sin(phi) * Math.sin(theta) + 0.5;
    pPositions[i*3 + 2] = r * Math.cos(phi);
    pVelocities.push({
      vx: (Math.random() - 0.5) * 0.003,
      vy: (Math.random() - 0.5) * 0.003,
      vz: (Math.random() - 0.5) * 0.003,
    });
  }
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
  const pMat = new THREE.PointsMaterial({ color: 0x0969DA, size: 0.025, opacity: 0.55, transparent: true });
  particleSystem = new THREE.Points(pGeo, pMat);
  particleSystem._velocities = pVelocities;
  threeScene.add(particleSystem);

  animateThree();

  window.addEventListener('resize', () => {
    threeCamera.aspect = window.innerWidth / window.innerHeight;
    threeCamera.updateProjectionMatrix();
    threeRenderer.setSize(window.innerWidth, window.innerHeight);
  });
}

function animateThree() {
  requestAnimationFrame(animateThree);
  if (threeGroup) threeGroup.rotation.y += 0.003;
  if (particleSystem) {
    const positions = particleSystem.geometry.attributes.position.array;
    const vels = particleSystem._velocities;
    for (let i = 0; i < positions.length / 3; i++) {
      positions[i*3]     += vels[i].vx;
      positions[i*3 + 1] += vels[i].vy;
      positions[i*3 + 2] += vels[i].vz;
      const dx = positions[i*3], dy = positions[i*3+1]-0.5, dz = positions[i*3+2];
      const dist = Math.sqrt(dx*dx + dy*dy + dz*dz);
      if (dist > 4.5 || dist < 1.5) {
        vels[i].vx *= -1; vels[i].vy *= -1; vels[i].vz *= -1;
      }
    }
    particleSystem.geometry.attributes.position.needsUpdate = true;
  }
  threeRenderer.render(threeScene, threeCamera);
}

// ============================================================
// GSAP LANDING ANIMATIONS
