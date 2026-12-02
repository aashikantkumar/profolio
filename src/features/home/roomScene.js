import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { loadRoomAssets } from "./roomAssets";
import { prepareStudent } from "./roomCharacter";

gsap.registerPlugin(ScrollTrigger);

export async function createRoomScene(host, track, onProgress, onReady, isCancelled = () => false) {
  const assets = await loadRoomAssets();
  if (isCancelled()) { assets.dispose(); return () => {}; }
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
  } catch (error) { assets.dispose(); throw error; }
  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#0b1421");
  scene.fog = new THREE.Fog("#101b29", 13, 30);
  const mobile = window.matchMedia("(max-width: 760px)").matches;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, mobile ? 1.25 : 1.5));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  host.appendChild(renderer.domElement);
  const camera = new THREE.PerspectiveCamera(47, 1, 0.05, 45);
  const materials = new Set(), geometries = new Set(), extraTextures = new Set();
  const geometryCache = new Map();
  const mat = (color, extra = {}) => {
    const material = new THREE.MeshStandardMaterial({ color, roughness: 0.8, ...extra });
    materials.add(material); return material;
  };
  const { maps } = assets;
  const wood = mat("#c4b4a0", { map: maps["wood-color"], normalMap: maps["wood-normal"], normalScale: new THREE.Vector2(0.25, 0.25), roughnessMap: maps["wood-roughness"], roughness: 0.8 });
  const floorWood = wood.clone(); materials.add(floorWood);
  floorWood.map = maps["wood-color"].clone(); floorWood.map.repeat.set(7, 9); floorWood.map.needsUpdate = true; extraTextures.add(floorWood.map);
  floorWood.color.set("#807265"); floorWood.normalMap = null;
  const fabric = mat("#394a5b", { map: maps["fabric-color"], normalMap: maps["fabric-normal"], normalScale: new THREE.Vector2(0.35, 0.35), roughness: 1 });
  const wall = mat("#26303e", { roughness: 1 });
  const dark = mat("#12191e", { roughness: 0.62 });
  const leather = mat("#1e242a", { normalMap: maps["fabric-normal"], normalScale: new THREE.Vector2(0.08, 0.08), roughness: 0.65 });
  const metal = mat("#9aabb4", { metalness: 0.8, roughness: 0.29 });
  const trim = mat("#58828c", { roughness: 0.5 });
  const glow = mat("#d4e6b4", { emissive: "#adc67f", emissiveIntensity: 0.45 });
  function mesh(geometry, material, position, parent = scene) {
    geometries.add(geometry);
    const object = new THREE.Mesh(geometry, material);
    object.position.set(...position); object.castShadow = true; object.receiveShadow = true;
    parent.add(object); return object;
  }
  function box(size, material, position, parent = scene, radius = 0.025) {
    const key = size.join(",") + ":" + radius;
    if (!geometryCache.has(key)) geometryCache.set(key, new RoundedBoxGeometry(...size, 2, Math.min(radius, ...size.map(v => v / 3))));
    return mesh(geometryCache.get(key), material, position, parent);
  }
  function sphere(radius, material, position, scale = [1, 1, 1], parent = scene) {
    const object = mesh(new THREE.SphereGeometry(radius, 20, 14), material, position, parent);
    object.scale.set(...scale); return object;
  }
  function rod(start, end, radius, material, parent = scene) {
    const a = new THREE.Vector3(...start), b = new THREE.Vector3(...end);
    const object = mesh(new THREE.CylinderGeometry(radius, radius, a.distanceTo(b), 10), material, a.clone().add(b).multiplyScalar(0.5).toArray(), parent);
    object.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.sub(a).normalize()); return object;
  }
  // Environment reflections soften metal and leather without expensive real-time reflection probes.
  const environment = new RoomEnvironment();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const environmentTarget = pmrem.fromScene(environment, 0.04);
  scene.environment = environmentTarget.texture; scene.environmentIntensity = 0.34;
  environment.dispose(); pmrem.dispose();
  scene.add(new THREE.HemisphereLight("#91b4d1", "#423023", 0.58));
  const moon = new THREE.DirectionalLight("#a9caff", 1.35);
  moon.position.set(-3, 4, -2.8); scene.add(moon);
  const lampLight = new THREE.SpotLight("#ffcc8d", 75, 11, Math.PI / 2.8, 0.8, 1.5);
  lampLight.position.set(2.65, 2.56, -2.15); lampLight.target.position.set(0.8, 0.7, -0.7);
  lampLight.castShadow = true;
  lampLight.shadow.mapSize.setScalar(mobile ? 512 : 1024);
  lampLight.shadow.bias = -0.0003; lampLight.shadow.normalBias = 0.025;
  lampLight.shadow.camera.near = 0.1; lampLight.shadow.camera.far = 12;
  scene.add(lampLight, lampLight.target);
  const bounce = new THREE.PointLight("#d7b38e", 7, 6, 2); bounce.position.set(1.3, 2.4, 0.1); scene.add(bounce);
  const lampSpill = new THREE.PointLight("#ffc789", 6, 5, 2); lampSpill.position.set(2.65, 2.64, -2.55); scene.add(lampSpill);
  const screenLight = new THREE.PointLight("#8fc9e0", 1.1, 2.8, 2); screenLight.position.set(1.05, 2.1, -1.8); scene.add(screenLight);

  // The camera starts inside a full-size room rather than above a floating diorama.
  box([18, 0.18, 18], floorWood, [0, -0.12, 2]);
  box([18, 6, 0.15], wall, [1, 2.9, -3.5]);
  box([0.15, 6, 15], wall, [-4.5, 2.9, 3]);
  box([18, 0.12, 18], mat("#1c2530"), [0, 5.9, 2]);
  box([18, 0.12, 0.08], dark, [1, 0.07, -3.35]);
  box([0.08, 0.12, 15], dark, [-4.35, 0.07, 3]);
  box([3.5, 0.025, 3.1], fabric, [0.7, 0.005, 0.2], scene, 0.008);

  // Window glass, a night skyline and heavy folded curtains.
  const skylineCanvas = document.createElement("canvas"); skylineCanvas.width = 512; skylineCanvas.height = 512;
  const sky = skylineCanvas.getContext("2d");
  const gradient = sky.createLinearGradient(0, 0, 0, 512); gradient.addColorStop(0, "#111b39"); gradient.addColorStop(1, "#345275");
  sky.fillStyle = gradient; sky.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 18; i++) {
    const height = 70 + ((i * 137) % 230), x = i * 31 - 15;
    sky.fillStyle = i % 2 ? "#101d32" : "#17263e"; sky.fillRect(x, 512 - height, 29, height);
    for (let y = 512 - height + 14; y < 500; y += 19) for (let col = 0; col < 3; col++) {
      if ((i + y + col * 3) % 5 < 2) { sky.fillStyle = (i + col) % 3 ? "#a4b0c1" : "#d2b485"; sky.fillRect(x + 5 + col * 8, y, 3, 5); }
    }
  }
  const skyTexture = new THREE.CanvasTexture(skylineCanvas); skyTexture.colorSpace = THREE.SRGBColorSpace; extraTextures.add(skyTexture);
  const skyMaterial = new THREE.MeshBasicMaterial({ map: skyTexture }); materials.add(skyMaterial);
  mesh(new THREE.PlaneGeometry(2.9, 3.15), skyMaterial, [-2.5, 2.9, -3.35]);
  for (const x of [-4, -1]) box([0.08, 3.3, 0.12], dark, [x, 2.9, -3.2]);
  for (const y of [1.25, 2.9, 4.55]) box([3.1, 0.07, 0.12], dark, [-2.5, y, -3.2]);
  box([0.055, 3.3, 0.09], dark, [-2.5, 2.9, -3.18]);
  box([3.2, 0.09, 0.32], wood, [-2.5, 1.22, -3.15]);
  const curtainMaterial = fabric.clone(); curtainMaterial.color.set("#515965"); materials.add(curtainMaterial); curtainMaterial.side = THREE.DoubleSide;
  for (const x of [-4.03, -0.98]) {
    const geometry = new THREE.PlaneGeometry(0.8, 4.5, 32, 24);
    const points = geometry.attributes.position;
    for (let i = 0; i < points.count; i++) points.setZ(i, Math.sin(points.getX(i) * 34) * 0.075 + Math.sin(points.getY(i) * 1.4) * 0.035);
    geometry.computeVertexNormals(); mesh(geometry, curtainMaterial, [x, 2.5, -2.98]);
  }
  rod([-4.5, 4.86, -2.94], [-0.5, 4.86, -2.94], 0.035, metal);

  // Mattress, upholstered headboard and a duvet with broad, irregular cloth folds.
  box([1.9, 0.38, 3.35], dark, [-3.12, 0.25, 0.1], scene, 0.09);
  box([1.98, 0.28, 3.35], mat("#b9b5a8"), [-3.12, 0.55, 0.1], scene, 0.11);
  box([2, 1.05, 0.15], fabric, [-3.12, 0.72, -1.53], scene, 0.08);
  box([1.98, 0.15, 2.45], fabric, [-3.12, 0.73, 0.5], scene, 0.06);
  const duvet = new THREE.PlaneGeometry(2.03, 2.5, 38, 42); duvet.rotateX(-Math.PI / 2);
  const vertices = duvet.attributes.position;
  for (let i = 0; i < vertices.count; i++) {
    const x = vertices.getX(i), z = vertices.getZ(i);
    vertices.setY(i, Math.sin(x * 15 + z * 3) * 0.018 + Math.sin(z * 10 - x * 2) * 0.025 - Math.pow(Math.abs(x), 9) * 0.17);
  }
  duvet.computeVertexNormals(); mesh(duvet, fabric, [-3.12, 0.835, 0.5]);
  for (const x of [-3.6, -2.66]) { const pillow = box([0.8, 0.22, 0.55], curtainMaterial, [x, 0.86, -0.98], scene, 0.1); pillow.rotation.y = x < -3 ? 0.08 : -0.06; }

  // Desk, subtle under-desk light, desk pad, drawers, books and laptop hardware.
  box([3.65, 0.15, 1.62], wood, [1.35, 1.55, -1.9], scene, 0.045);
  for (const x of [-0.2, 2.9]) {
    box([0.075, 1.48, 0.075], dark, [x, 0.74, -2.48]);
    box([0.075, 1.48, 0.075], dark, [x, 0.74, -1.28]);
    rod([x, 0.12, -2.48], [x, 0.12, -1.28], 0.045, dark);
  }
  box([2, 0.015, 0.94], leather, [1.08, 1.637, -1.76], scene, 0.008);
  box([0.56, 0.9, 0.62], dark, [2.33, 0.5, -2]);
  for (let i = 0; i < 3; i++) { box([0.51, 0.26, 0.025], leather, [2.33, 0.24 + i * 0.29, -1.67]); box([0.18, 0.018, 0.04], metal, [2.33, 0.3 + i * 0.29, -1.64]); }
  box([2.8, 0.012, 0.025], glow, [1.3, 1.46, -2.53], scene, 0.003);
  const bookColors = ["#9e7450", "#39535e", "#c0b08b", "#465749", "#714f4d", "#354353"];
  const bookMaterials = bookColors.map(color => mat(color));
  const paper = mat("#bdb6a4");
  for (let shelf = 0; shelf < 2; shelf++) {
    box([2.15, 0.09, 0.46], wood, [2.3, 3.55 + shelf * 0.8, -3.1]);
    for (let i = 0; i < 9; i++) {
      const h = 0.33 + ((i * 7) % 5) * 0.035, x = 1.4 + i * 0.18;
      const book = box([0.13, h, 0.28], bookMaterials[(i + shelf) % 6], [x, 3.6 + shelf * 0.8 + h / 2, -3.07], scene, 0.006);
      if (i === 8) book.rotation.z = -0.12;
      box([0.09, 0.009, 0.004], paper, [x, 3.67 + shelf * 0.8, -2.925], scene, 0.001);
    }
  }
  // Sculpted racing chair: tapered side bolsters, lumbar pad and stitched center panels.
  const chair = new THREE.Group(); chair.position.set(1.05, 0, -0.8); scene.add(chair);
  box([0.82, 0.17, 0.83], leather, [0, 0.89, 0], chair, 0.08);
  const back = box([0.64, 1.15, 0.17], leather, [0, 1.4, 0.36], chair, 0.08); back.rotation.x = -0.08;
  box([0.48, 0.27, 0.24], leather, [0, 1.96, 0.35], chair, 0.07);
  box([0.45, 0.2, 0.12], dark, [0, 1.13, 0.22], chair, 0.045);
  for (const side of [-1, 1]) {
    const bolster = box([0.15, 0.95, 0.26], leather, [side * 0.35, 1.4, 0.3], chair, 0.07); bolster.rotation.z = side * -0.1;
    rod([side * 0.37, 0.98, 0.17], [side * 0.35, 1.91, 0.25], 0.009, trim, chair);
    box([0.12, 0.065, 0.42], leather, [side * 0.49, 1.13, -0.04], chair, 0.03);
    rod([side * 0.44, 0.83, 0.04], [side * 0.49, 1.1, 0.04], 0.025, dark, chair);
  }
  for (let i = 0; i < 6; i++) box([0.38, 0.004, 0.004], trim, [0, 1.22 + i * 0.1, 0.263], chair, 0.001);
  rod([0, 0.16, 0], [0, 0.75, 0], 0.055, metal, chair);
  for (let i = 0; i < 5; i++) {
    const a = i * Math.PI * 2 / 5, x = Math.cos(a) * 0.48, z = Math.sin(a) * 0.48;
    rod([0, 0.21, 0], [x, 0.1, z], 0.035, dark, chair);
    const wheel = mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.1, 16), dark, [x, 0.09, z], chair); wheel.rotation.z = Math.PI / 2;
  }
  scene.add(assets.model);
  const animateStudent = prepareStudent(assets.model, { body: maps["student-body"], head: maps["student-head"], hair: maps["student-hair"] });

  // Articulated desk lamp, ceramic mug and an open notebook.
  box([0.38, 0.045, 0.32], dark, [2.65, 1.66, -2.15], scene, 0.04);
  rod([2.65, 1.68, -2.15], [2.83, 2.22, -2.22], 0.024, dark);
  rod([2.83, 2.22, -2.22], [2.65, 2.73, -2.15], 0.024, dark);
  mesh(new THREE.CylinderGeometry(0.12, 0.3, 0.28, 32, 1, true), mat("#dbc59f", { metalness: 0.1, emissive: "#b27c40", emissiveIntensity: 0.13, side: THREE.DoubleSide }), [2.65, 2.72, -2.15]);
  const bulb = mesh(new THREE.CircleGeometry(0.26, 32), mat("#ffe3ae", { emissive: "#ffd08a", emissiveIntensity: 2 }), [2.65, 2.575, -2.15]); bulb.rotation.x = Math.PI / 2; bulb.castShadow = false;
  const mugMaterial = mat("#a5aea6", { roughness: 0.3 });
  mesh(new THREE.CylinderGeometry(0.1, 0.09, 0.22, 24, 1, true), mugMaterial, [2.18, 1.75, -1.43]);
  const handle = mesh(new THREE.TorusGeometry(0.07, 0.016, 8, 20), mugMaterial, [2.29, 1.75, -1.43]); handle.rotation.y = 0.3;
  const coffee = mesh(new THREE.CircleGeometry(0.09, 24), mat("#302017"), [2.18, 1.845, -1.43]); coffee.rotation.x = -Math.PI / 2;
  box([0.37, 0.025, 0.5], bookMaterials[1], [-0.03, 1.65, -1.63], scene, 0.005);
  box([0.35, 0.009, 0.46], paper, [-0.03, 1.668, -1.63], scene, 0.003);
  rod([-0.1, 1.68, -1.8], [0.07, 1.68, -1.45], 0.009, dark);

  // Foliage uses thin curved leaf surfaces, supported by visible stems.
  const leafMaterial = mat("#40533d", { side: THREE.DoubleSide, roughness: 0.85 });
  const leafShape = new THREE.Shape(); leafShape.moveTo(0, 0); leafShape.bezierCurveTo(-0.13, 0.13, -0.09, 0.27, 0, 0.38); leafShape.bezierCurveTo(0.13, 0.25, 0.1, 0.08, 0, 0);
  const leafGeometry = new THREE.ShapeGeometry(leafShape, 8);
  const leafVertices = leafGeometry.attributes.position;
  for (let i = 0; i < leafVertices.count; i++) leafVertices.setZ(i, Math.sin(leafVertices.getY(i) * 8) * 0.035);
  leafGeometry.computeVertexNormals();
  function plant(position, scale = 1) {
    const group = new THREE.Group(); group.position.set(...position); group.scale.setScalar(scale); scene.add(group);
    mesh(new THREE.CylinderGeometry(0.17, 0.12, 0.29, 24), mat("#b79c81"), [0, 0.145, 0], group);
    for (let i = 0; i < 14; i++) {
      const a = i * 2.4, height = 0.4 + (i % 5) * 0.11;
      const end = [Math.sin(a) * 0.23, height, Math.cos(a) * 0.23];
      rod([0, 0.25, 0], end, 0.006, leafMaterial, group);
      const leaf = mesh(leafGeometry, leafMaterial, end, group); leaf.rotation.set(-0.6, a, Math.sin(a) * 0.8);
    }
  }
  plant([-0.25, 1.64, -2.21], 0.8); plant([3.4, 0, -2.7], 1.65); plant([3.1, 4.4, -3.08], 0.75);
  // A small framed print grounds the empty back wall.
  box([0.75, 1, 0.06], wood, [0.05, 3.25, -3.35]);
  box([0.64, 0.88, 0.01], mat("#c0b39c"), [0.05, 3.25, -3.31]);
  sphere(0.18, mat("#6e827e"), [0.05, 3.36, -3.29], [1, 1, 0.02]);

  // Thin aluminium laptop with individual rounded keys and a high-resolution emissive display.
  const laptopBase = box([1.3, 0.045, 0.87], metal, [1.05, 1.68, -1.83], scene, 0.018);
  const keyGeometry = new RoundedBoxGeometry(0.072, 0.012, 0.055, 1, 0.004); geometries.add(keyGeometry);
  const keys = new THREE.InstancedMesh(keyGeometry, dark, 48); const keyMatrix = new THREE.Matrix4();
  for (let row = 0; row < 4; row++) for (let col = 0; col < 12; col++) { keyMatrix.makeTranslation(0.56 + col * 0.089, 1.711, -2.02 + row * 0.085); keys.setMatrixAt(row * 12 + col, keyMatrix); }
  scene.add(keys);
  const trackpad = box([0.44, 0.003, 0.2], mat("#6c7b83", { metalness: 0.6, roughness: 0.3 }), [1.05, 1.706, -1.54], scene, 0.008);
  const display = new THREE.Group(); display.position.set(1.05, 2.11, -2.16); scene.add(display);
  box([1.32, 0.88, 0.035], metal, [0, 0, 0], display, 0.025);
  box([1.29, 0.85, 0.012], dark, [0, 0, 0.023], display, 0.02);
  const canvas = document.createElement("canvas"); canvas.width = 1280; canvas.height = 800;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#071725"; ctx.fillRect(0, 0, 1280, 800);
  ctx.fillStyle = "#132b3e"; ctx.fillRect(0, 0, 1280, 70); ctx.fillRect(0, 70, 200, 730);
  ctx.font = "24px monospace"; ctx.fillStyle = "#a4c2d5";
  ctx.fillText("home.jsx    agents.py    projects.js", 230, 45);
  ["EXPLORER", "home.jsx", "agents.py", "projects.js", "about.html"].forEach((t, i) => ctx.fillText(t, 15, 115 + i * 50));
  ctx.fillStyle = "#d7f484"; ctx.font = "22px monospace"; ctx.fillText("AI AGENTS / AGENTIC AI / FULL STACK", 245, 190);
  ctx.fillStyle = "#f1f5f9"; ctx.font = "bold 65px monospace";
  ctx.fillText("Aashikant", 245, 300); ctx.fillText("Kumar", 245, 380);
  ctx.font = "27px monospace"; ctx.fillStyle = "#a4c2d5";
  ctx.fillText("I build intelligent systems.", 245, 455);
  ctx.fillStyle = "#d7f484"; ctx.fillRect(245, 520, 330, 65);
  ctx.fillStyle = "#071725"; ctx.font = "bold 26px monospace"; ctx.fillText("Explore my work →", 265, 562);
  ctx.strokeStyle = "#64cdd5"; ctx.lineWidth = 4;
  for (let i = 0; i < 3; i++) {
    ctx.strokeRect(940, 265 + i * 105, 180, 65); ctx.fillStyle = "#a4c2d5"; ctx.font = "22px monospace";
    ctx.fillText(["PLAN", "TOOLS", "ACT"][i], 975, 306 + i * 105);
    if (i < 2) { ctx.beginPath(); ctx.moveTo(1030, 330 + i * 105); ctx.lineTo(1030, 370 + i * 105); ctx.stroke(); }
  }
  const texture = new THREE.CanvasTexture(canvas); texture.colorSpace = THREE.SRGBColorSpace;
  const screenMaterial = new THREE.MeshBasicMaterial({ map: texture }); materials.add(screenMaterial);
  mesh(new THREE.PlaneGeometry(1.23, 0.77), screenMaterial, [0, 0, 0.03], display);
  screenMaterial.toneMapped = false;
  // Fit laptop proportions to the adult character instead of enlarging the device for the camera.
  const laptop = new THREE.Group(); laptop.position.set(1.05, 1.68, -2.16); scene.add(laptop);
  scene.updateMatrixWorld(true);
  [laptopBase, keys, trackpad, display].forEach(part => laptop.attach(part));
  laptop.scale.setScalar(0.6);
  const state = { progress: 0 };
  const positions = [[4.65, 2.7, 5.8], [4, 2.65, 2.8], [2.3, 2.4, -0.4], [1.8, 2.1, -1.4], [1.05, 1.94, -1.64]];
  const targets = [[0.1, 2, -1.5], [1.05, 1.85, -1.5], [1.05, 1.94, -2.16], [1.05, 1.94, -2.16], [1.05, 1.94, -2.16]];
  const path = new THREE.CatmullRomCurve3(positions.map(p => new THREE.Vector3(...p)), false, "catmullrom", 0.15);
  const lookPath = new THREE.CatmullRomCurve3(targets.map(p => new THREE.Vector3(...p)), false, "catmullrom", 0.15);
  const tween = gsap.to(state, { progress: 1, ease: "none", scrollTrigger: {
    trigger: track, start: "top top", end: "bottom bottom", scrub: 0.65,
  }, onUpdate: () => onProgress(state.progress) });
  let width = host.clientWidth, height = host.clientHeight, visible = true, disposed = false, elapsed = 0;
  let lastFrame = performance.now();
  const observer = new ResizeObserver(() => {
    width = host.clientWidth; height = host.clientHeight;
    renderer.setSize(width, height, false); camera.aspect = width / height; camera.updateProjectionMatrix();
    ScrollTrigger.refresh();
  }); observer.observe(host);
  const intersection = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }); intersection.observe(host);
  const context = renderer.getContext();
  renderer.setAnimationLoop(() => {
    const now = performance.now(), dt = Math.min((now - lastFrame) / 1000, 0.05); lastFrame = now;
    if (disposed || !visible || document.hidden || context.isContextLost()) return;
    elapsed += dt;
    const progress = Math.min(state.progress / 0.88, 1);
    camera.position.copy(path.getPoint(progress));
    camera.position.z += Math.max(0, 1 - width / height) * 2.6 * (1 - progress);
    camera.lookAt(lookPath.getPoint(progress));
    animateStudent(elapsed);
    renderer.render(scene, camera);
  });
  camera.position.copy(path.getPoint(0)); camera.lookAt(lookPath.getPoint(0));
  renderer.setSize(width, height, false); camera.aspect = width / height; camera.updateProjectionMatrix();
  renderer.render(scene, camera); onReady();
  return () => {
    disposed = true; tween.scrollTrigger?.kill(); tween.kill(); observer.disconnect(); intersection.disconnect(); renderer.setAnimationLoop(null);
    geometries.forEach(g => g.dispose()); materials.forEach(m => m.dispose()); extraTextures.forEach(t => t.dispose()); texture.dispose();
    assets.dispose(); environmentTarget.dispose(); lampLight.shadow.dispose(); renderer.dispose(); renderer.domElement.remove();
  };
}
