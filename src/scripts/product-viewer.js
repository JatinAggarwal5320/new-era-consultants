import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
import { useLightweightViewer } from './device.js';
import materialAssets from '../data/viewer-assets.json';

export async function initProductViewer(root) {
const viewer = root.querySelector('#viewer');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
const lowPower = useLightweightViewer();
const announce = (message) => { root.querySelector('#study-announcement').textContent = message; };

// Deterministic textures keep the study self-contained and avoid external artwork.
function randomSequence(seed) {
  return () => {
    seed = (1664525 * seed + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

function walnutTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = lowPower ? 512 : 1024;
  canvas.height = lowPower ? 1024 : 2048;
  const context = canvas.getContext('2d');
  if (lowPower) context.scale(0.5, 0.5);
  const gradient = context.createLinearGradient(0, 0, 1024, 0);
  gradient.addColorStop(0, '#684c36');
  gradient.addColorStop(0.24, '#876246');
  gradient.addColorStop(0.6, '#70513a');
  gradient.addColorStop(1, '#8f6a4b');
  context.fillStyle = gradient;
  context.fillRect(0, 0, 1024, 2048);
  const random = randomSequence(761);
  for (let i = 0; i < (lowPower ? 700 : 2600); i++) {
    const x = random() * 1060 - 20;
    const frequency = 0.001 + random() * 0.002;
    const phase = random() * Math.PI * 2;
    const strength = 2 + random() * 18;
    context.beginPath();
    for (let y = 0; y <= 2048; y += 20) {
      const px = x + Math.sin(y * frequency + phase) * strength + Math.sin(y * 0.007) * 2;
      if (y === 0) context.moveTo(px, y);
      else context.lineTo(px, y);
    }
    context.strokeStyle = random() > 0.45 ? `rgba(35,20,12,${0.03 + random() * 0.12})` : `rgba(201,164,116,${0.02 + random() * 0.1})`;
    context.lineWidth = 0.25 + random() * 1.6;
    context.stroke();
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function brushedTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = lowPower ? 256 : 1024;
  const context = canvas.getContext('2d');
  context.fillStyle = '#999999';
  context.fillRect(0, 0, canvas.width, canvas.height);
  const random = randomSequence(103);
  for (let y = 0; y < canvas.height; y++) {
    const shade = Math.floor(205 + random() * 35);
    context.fillStyle = `rgb(${shade} ${shade} ${shade})`;
    context.fillRect(0, y, canvas.width, 1);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(1, 3);
  return texture;
}

try {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: lowPower ? 'low-power' : 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, lowPower ? 1.5 : 2));
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = lowPower ? THREE.PCFSoftShadowMap : THREE.VSMShadowMap;
  RectAreaLightUniformsLib.init();
  renderer.domElement.setAttribute('aria-label', 'Three-dimensional concept door pull on a walnut panel. Use the view buttons to rotate and zoom.');
  renderer.domElement.setAttribute('role', 'img');
  viewer.append(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(37, 1, 0.1, 100);
  const startPosition = new THREE.Vector3(5.1, 1.3, 10.4);
  camera.position.copy(startPosition);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.set(0, -0.05, 0.35);
  controls.enableDamping = !lowPower && !reducedMotion.matches;
  controls.dampingFactor = 0.08;
  controls.enablePan = false;
  controls.minDistance = 5.8;
  controls.maxDistance = 16;
  controls.minPolarAngle = 0.3;
  controls.maxPolarAngle = Math.PI - 0.3;
  controls.rotateSpeed = 0.65;
  controls.zoomSpeed = 0.7;
  // Direct rotation works with mouse and touch. Explicit zoom buttons preserve normal page scrolling.
  controls.enableZoom = false;
  controls.mouseButtons = { LEFT: THREE.MOUSE.ROTATE, MIDDLE: THREE.MOUSE.DOLLY, RIGHT: null };
  controls.update();
  // Vertical touch gestures belong to the page; sideways drags rotate the model.
  if (!finePointer.matches) renderer.domElement.style.touchAction = 'pan-y';

  const pmrem = new THREE.PMREMGenerator(renderer);
  const environment = new RoomEnvironment();
  const environmentMap = pmrem.fromScene(environment, 0.05, 0.1, 100, { size: lowPower ? 64 : 256 });
  scene.environment = environmentMap.texture;
  environment.dispose();
  pmrem.dispose();

  const hemi = new THREE.HemisphereLight(0xfff7e7, 0x443322, 0.6);
  scene.add(hemi);
  const key = new THREE.SpotLight(0xffedcc, 55, 35, Math.PI / 5, 0.65, 1.5);
  key.position.set(-3.5, 6.5, 6);
  key.castShadow = true;
  key.shadow.mapSize.set(lowPower ? 512 : 2048, lowPower ? 512 : 2048);
  key.shadow.bias = -0.0003;
  key.shadow.normalBias = 0.03;
  key.shadow.blurSamples = 12;
  key.shadow.radius = 6;
  key.target.position.set(0, -0.1, 0);
  scene.add(key, key.target);
  const rim = new THREE.RectAreaLight(0xffffff, 7, 2, 7);
  rim.position.set(3.5, 1, 3);
  rim.lookAt(0, 0, 0.6);
  scene.add(rim);
  const softbox = new THREE.RectAreaLight(0xffe8c7, 5, 1.3, 8);
  softbox.position.set(-4, 0, 1.5);
  softbox.lookAt(0, 0, 0.6);
  scene.add(softbox);

  const group = new THREE.Group();
  scene.add(group);
  const textureLoader = new THREE.TextureLoader();
  const [woodMap, grain] = await Promise.all([
    textureLoader.loadAsync(lowPower ? materialAssets.woodMobile : materialAssets.woodFull).catch(() => walnutTexture()),
    textureLoader.loadAsync(lowPower ? materialAssets.brushedMobile : materialAssets.brushedFull).catch(() => brushedTexture()),
  ]);
  woodMap.colorSpace = THREE.SRGBColorSpace;
  woodMap.anisotropy = Math.min(lowPower ? 2 : 8, renderer.capabilities.getMaxAnisotropy());
  grain.wrapS = grain.wrapT = THREE.RepeatWrapping;
  grain.repeat.set(1, 3);
  const wood = new THREE.MeshStandardMaterial({ map: woodMap, color: 0x76614d, roughness: 0.49, metalness: 0, bumpMap: woodMap, bumpScale: 0.009 });
  const darkWood = new THREE.MeshStandardMaterial({ color: 0x38291f, roughness: 0.62 });
  const metal = new THREE.MeshPhysicalMaterial({ color: 0xc3a365, metalness: 1, roughness: 0.38, roughnessMap: grain, bumpMap: grain, bumpScale: 0.0007, envMapIntensity: 1.8, clearcoat: 0.06, clearcoatRoughness: 0.35 });
  const darkMetal = new THREE.MeshStandardMaterial({ color: 0x383b32, roughness: 0.5, metalness: 0.65 });

  const panel = new THREE.Mesh(new RoundedBoxGeometry(3.8, 5.25, 0.3, lowPower ? 2 : 5, 0.05), wood);
  panel.castShadow = true;
  panel.receiveShadow = true;
  group.add(panel);
  // Real stepped mouldings catch the moving light on the face of the panel.
  const moulding = wood.clone();
  moulding.color.set(0x8b7359);
  moulding.roughness = 0.4;
  function addMouldingFrame(width, height, rail, depth, z, material) {
    const horizontal = new THREE.BoxGeometry(width, rail, depth);
    const vertical = new THREE.BoxGeometry(rail, height - rail * 2, depth);
    for (const y of [-1, 1]) {
      const mesh = new THREE.Mesh(horizontal, material);
      mesh.position.set(0, y * (height - rail) / 2, z);
      mesh.castShadow = mesh.receiveShadow = true;
      group.add(mesh);
    }
    for (const x of [-1, 1]) {
      const mesh = new THREE.Mesh(vertical, material);
      mesh.position.set(x * (width - rail) / 2, 0, z);
      mesh.castShadow = mesh.receiveShadow = true;
      group.add(mesh);
    }
  }
  addMouldingFrame(3.41, 4.86, 0.055, 0.025, 0.164, darkWood);
  addMouldingFrame(3.35, 4.8, 0.055, 0.075, 0.191, moulding);
  addMouldingFrame(3.23, 4.68, 0.025, 0.04, 0.176, moulding);

  const mounts = new THREE.Group();
  const grip = new THREE.Group();
  group.add(mounts, grip);

  function cylinder(radius, depth, material, x, y, z, parent) {
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, depth, lowPower ? 24 : 80), material);
    mesh.rotation.x = Math.PI / 2;
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  }

  for (const y of [-1.48, 1.48]) {
    cylinder(0.31, 0.075, metal, 0, y, 0.215, mounts);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.285, 0.012, lowPower ? 6 : 12, lowPower ? 32 : 80), metal);
    ring.position.set(0, y, 0.258);
    mounts.add(ring);
    cylinder(0.12, 0.19, metal, 0, y, 0.345, mounts);
    for (const x of [-0.19, 0.19]) {
      cylinder(0.032, 0.01, metal, x, y, 0.258, mounts);
      const slot = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.005, 0.004), darkMetal);
      slot.position.set(x, y, 0.265);
      slot.rotation.z = 0.5;
      mounts.add(slot);
    }
    // Small connectors become visible when the layers separate.
    cylinder(0.062, 0.21, darkMetal, 0, y, 0.205, group);
  }

  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, -1.48, 0.4), new THREE.Vector3(0, -1.48, 0.63),
    new THREE.Vector3(0, -1.36, 0.84), new THREE.Vector3(0, -1.08, 0.9),
    new THREE.Vector3(0, 1.08, 0.9), new THREE.Vector3(0, 1.36, 0.84),
    new THREE.Vector3(0, 1.48, 0.63), new THREE.Vector3(0, 1.48, 0.4),
  ]);
  const handle = new THREE.Mesh(new THREE.TubeGeometry(curve, lowPower ? 56 : 180, 0.115, lowPower ? 16 : 48, false), metal);
  handle.castShadow = true;
  handle.receiveShadow = true;
  grip.add(handle);

  const ground = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), new THREE.ShadowMaterial({ opacity: 0.35 }));
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -2.72;
  ground.receiveShadow = true;
  scene.add(ground);

  const finishes = {
    brass: { name: 'Brushed brass', color: 0xc3a365, roughness: 0.38, metalness: 1 },
    steel: { name: 'Satin steel', color: 0xc9ceca, roughness: 0.32, metalness: 1 },
    graphite: { name: 'Graphite', color: 0x333a35, roughness: 0.56, metalness: 0.65 },
  };
  let activeFinish = 'brass';
  let exploded = false;
  let dragging = false;
  let pointerX = 0;
  let pointerY = 0;
  let lastTime = 0;
  let frame = 0;
  let inView = true;
  let active = true;
  let initialized = false;
  const desiredColor = new THREE.Color(finishes.brass.color);
  const pointerCue = root.querySelector('#pointer-cue');

  function requestRender() {
    if (!frame && initialized && active && inView && !document.hidden) frame = requestAnimationFrame(render);
  }

  function approach(object, key, target, smoothing, epsilon = 0.0001) {
    const delta = target - object[key];
    if (Math.abs(delta) < epsilon || reducedMotion.matches) {
      object[key] = target;
      return false;
    }
    object[key] += delta * smoothing;
    return true;
  }

  function render(time) {
    frame = 0;
    if (!active || document.hidden) return;
    const dt = Math.min(0.05, (time - (lastTime || time - 16)) / 1000);
    lastTime = time;
    const smoothing = 1 - Math.exp(-dt * 8);
    let moving = false;
    const px = reducedMotion.matches || dragging ? 0 : pointerX;
    const py = reducedMotion.matches || dragging ? 0 : pointerY;
    moving = approach(group.rotation, 'y', px * 0.085, smoothing) || moving;
    moving = approach(group.rotation, 'x', py * 0.035, smoothing) || moving;
    moving = approach(key.position, 'x', -3.5 + px * 4.5, smoothing) || moving;
    moving = approach(key.position, 'y', 6.5 - py * 2, smoothing) || moving;
    moving = approach(rim.position, 'x', 3.5 + px * 1.8, smoothing) || moving;
    rim.lookAt(0, 0, 0.6);
    moving = approach(mounts.position, 'z', exploded ? 0.48 : 0, smoothing) || moving;
    moving = approach(grip.position, 'z', exploded ? 1.32 : 0, smoothing) || moving;
    const target = finishes[activeFinish];
    desiredColor.set(target.color);
    if (Math.abs(metal.color.r - desiredColor.r) + Math.abs(metal.color.g - desiredColor.g) + Math.abs(metal.color.b - desiredColor.b) > 0.0002) {
      if (reducedMotion.matches) metal.color.copy(desiredColor);
      else metal.color.lerp(desiredColor, smoothing);
      moving = true;
    }
    moving = approach(metal, 'roughness', target.roughness, smoothing) || moving;
    moving = approach(metal, 'metalness', target.metalness, smoothing) || moving;
    const cameraMoved = controls.update();
    renderer.render(scene, camera);
    if (moving || cameraMoved) requestRender();
  }

  const resize = () => {
    const width = viewer.clientWidth;
    const height = viewer.clientHeight;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    requestRender();
  };
  new ResizeObserver(resize).observe(viewer);
  controls.addEventListener('change', requestRender);
  controls.addEventListener('start', () => {
    dragging = true;
    viewer.classList.add('is-dragging');
    requestRender();
  });
  controls.addEventListener('end', () => {
    dragging = false;
    viewer.classList.remove('is-dragging');
    requestRender();
  });

  viewer.addEventListener('pointermove', (event) => {
    if (!finePointer.matches || !active) return;
    const rect = viewer.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    pointerX = x / rect.width * 2 - 1;
    pointerY = y / rect.height * 2 - 1;
    pointerCue.style.left = `${x}px`;
    pointerCue.style.top = `${y}px`;
    viewer.classList.add('has-pointer');
    requestRender();
  });
  viewer.addEventListener('pointerleave', () => {
    pointerX = pointerY = 0;
    viewer.classList.remove('has-pointer');
    requestRender();
  });

  root.querySelectorAll('[data-finish]').forEach(button => {
    button.addEventListener('click', () => {
      activeFinish = button.dataset.finish;
      root.querySelectorAll('[data-finish]').forEach(option => {
        const active = option === button;
        option.classList.toggle('is-selected', active);
        option.setAttribute('aria-pressed', String(active));
      });
      root.querySelector('#finish-name').textContent = finishes[activeFinish].name;
      viewer.dataset.finish = activeFinish;
      announce(`${finishes[activeFinish].name} finish selected.`);
      requestRender();
    });
  });

  root.querySelector('#assembly-button').addEventListener('click', event => {
    exploded = !exploded;
    event.currentTarget.setAttribute('aria-pressed', String(exploded));
    root.querySelector('#assembly-label').textContent = exploded ? 'Bring the layers together' : 'Separate the layers';
    viewer.dataset.exploded = String(exploded);
    announce(exploded ? 'The concept layers are separated.' : 'The concept layers are assembled.');
    requestRender();
  });

  function rotateBy(angle) {
    const offset = camera.position.clone().sub(controls.target);
    offset.applyAxisAngle(new THREE.Vector3(0, 1, 0), angle);
    camera.position.copy(controls.target).add(offset);
    controls.update();
    requestRender();
  }
  function zoomBy(factor) {
    const offset = camera.position.clone().sub(controls.target);
    offset.setLength(THREE.MathUtils.clamp(offset.length() * factor, controls.minDistance, controls.maxDistance));
    camera.position.copy(controls.target).add(offset);
    controls.update();
    requestRender();
  }
  root.querySelector('#rotate-left').addEventListener('click', () => rotateBy(-Math.PI / 9));
  root.querySelector('#rotate-right').addEventListener('click', () => rotateBy(Math.PI / 9));
  root.querySelector('#zoom-in').addEventListener('click', () => zoomBy(0.88));
  root.querySelector('#zoom-out').addEventListener('click', () => zoomBy(1.14));
  root.querySelector('#reset-view').addEventListener('click', () => {
    camera.position.copy(startPosition);
    controls.target.set(0, -0.05, 0.35);
    controls.update();
    announce('Viewing angle and zoom reset.');
    requestRender();
  });

  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    if (inView) { lastTime = 0; requestRender(); }
    else if (frame) { cancelAnimationFrame(frame); frame = 0; }
  }, { threshold: 0.01 }).observe(viewer);
  document.addEventListener('visibilitychange', () => { lastTime = 0; requestRender(); });
  reducedMotion.addEventListener('change', () => {
    controls.enableDamping = !lowPower && !reducedMotion.matches;
    requestRender();
  });
  renderer.domElement.addEventListener('webglcontextlost', event => {
    event.preventDefault();
    viewer.classList.remove('is-ready');
    root.querySelector('#loading-state').hidden = true;
    root.querySelector('#viewer-fallback').hidden = false;
    root.querySelector('#viewer-hint').textContent = 'STATIC CONCEPT PREVIEW';
    root.querySelectorAll('button, fieldset').forEach(control => { control.disabled = true; });
    announce('The interactive preview was interrupted. A static concept preview is displayed.');
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    inView = false;
    root.dispatchEvent(new Event('viewer-unavailable'));
  });

  resize();
  await renderer.compileAsync(scene, camera);
  if (renderer.getContext().isContextLost()) throw new Error('Graphics context unavailable');
  initialized = true;
  renderer.render(scene, camera);
  viewer.classList.add('is-ready');
  viewer.dataset.ready = 'true';
  viewer.dataset.finish = 'brass';
  viewer.dataset.exploded = 'false';
  viewer.dataset.quality = lowPower ? 'light' : 'full';
  root.querySelectorAll('button, fieldset').forEach(control => { control.disabled = false; });
  if (!finePointer.matches) root.querySelector('#viewer-hint').textContent = 'DRAG TO ROTATE · USE THE BUTTONS TO ZOOM';
  requestRender();
  return {
    pause() {
      active = false;
      controls.enabled = false;
      viewer.classList.remove('has-pointer', 'is-dragging');
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
    },
    resume() {
      active = true;
      controls.enabled = true;
      lastTime = 0;
      requestRender();
    },
  };
} catch (error) {
  console.error('Unable to initialize the New Era depth study:', error);
  root.querySelector('#loading-state').hidden = true;
  root.querySelector('#viewer-fallback').hidden = false;
  root.querySelector('#viewer-hint').textContent = 'STATIC CONCEPT PREVIEW';
  announce('An interactive preview is unavailable. A static concept preview is displayed.');
}

}
