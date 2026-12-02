import * as THREE from './vendor/three.module.js';

const TAU = Math.PI * 2;
const clamp = THREE.MathUtils.clamp;
const rooms = [
  { position: [3.4, 1.72, 6.1], yaw: -.17, pitch: .035 },
  { position: [3.2, 1.72, -12.2], yaw: -.13, pitch: .025 },
  { position: [-18, 1.72, -12.4], yaw: -.12, pitch: .015 },
];

function artCanvas(id) {
  const canvas = document.createElement('canvas'); canvas.width = 1024; canvas.height = 1024;
  const c = canvas.getContext('2d');
  c.fillStyle = '#e7ddc9'; c.fillRect(0, 0, 1024, 1024);
  if (id === 'orbita') {
    c.fillStyle = '#bd4f30'; c.beginPath(); c.arc(515, 474, 336, 0, TAU); c.fill();
    c.fillStyle = '#e7ddc9'; c.fillRect(0, 678, 1024, 47);
    c.strokeStyle = '#373c2d'; c.lineWidth = 6; c.beginPath(); c.arc(515, 474, 375, -.32, 4.2); c.stroke();
    c.fillStyle = '#2d382d'; c.fillRect(485, 174, 16, 632);
  } else if (id === 'silencio') {
    c.fillStyle = '#d1c5ab'; c.fillRect(0, 0, 1024, 1024);
    c.fillStyle = '#343a2f'; c.fillRect(195, 170, 330, 690);
    c.fillStyle = '#e6d9bc'; c.beginPath(); c.arc(524, 513, 300, -Math.PI / 2, Math.PI / 2); c.fill();
    c.fillStyle = '#a8906f'; c.fillRect(754, 170, 3, 690);
  } else if (id === 'eco') {
    c.fillStyle = '#d9ad83'; c.fillRect(0, 0, 1024, 1024);
    ['#aa472f', '#c65f3c', '#d58b60', '#e8c4a0', '#313e35'].forEach((color, i) => {
      c.fillStyle = color; c.beginPath(); c.arc(512, 1024, 900 - i * 165, Math.PI, 0); c.fill();
    });
    c.fillStyle = '#e9d5b7'; c.beginPath(); c.arc(512, 330, 96, 0, TAU); c.fill();
  } else if (id === 'horizonte') {
    c.fillStyle = '#c5cdca'; c.fillRect(0, 0, 1024, 500);
    c.fillStyle = '#647c7c'; c.fillRect(0, 500, 1024, 130);
    c.fillStyle = '#283c3b'; c.fillRect(0, 630, 1024, 394);
    c.fillStyle = '#e9d9ba'; c.beginPath(); c.arc(690, 343, 140, 0, TAU); c.fill();
    c.fillStyle = '#a29e7d'; c.fillRect(0, 625, 1024, 9);
  } else {
    c.fillStyle = '#d1b697'; c.fillRect(0, 0, 1024, 1024);
    c.fillStyle = '#bd4f30'; c.fillRect(170, 200, 290, 650);
    c.fillStyle = '#424b33'; c.beginPath(); c.arc(630, 480, 285, 0, TAU); c.fill();
    c.fillStyle = '#eadfc9'; c.fillRect(416, 150, 45, 740);
  }
  // Fine, deterministic pigment grain gives the digital works a tactile surface.
  let seed = 1948;
  for (let i = 0; i < 24000; i++) {
    seed = (seed * 16807) % 2147483647; const x = seed % 1024;
    seed = (seed * 16807) % 2147483647; const y = seed % 1024;
    c.fillStyle = i % 2 ? 'rgba(255,255,240,.035)' : 'rgba(25,22,12,.025)'; c.fillRect(x, y, 2, 2);
  }
  return canvas;
}

function fallback(canvas, callbacks) {
  let room = 0, touring = false, timer, disposed = false;
  // A failed WebGL context cannot be re-used as 2D; replace only the canvas surface.
  const replacement = document.createElement('canvas');
  replacement.className = canvas.className; replacement.id = canvas.id;
  replacement.style.cssText = canvas.style.cssText; canvas.replaceWith(replacement); canvas = replacement;
  const c = canvas.getContext('2d');
  const works = ['orbita', 'eco', 'horizonte'];
  const draw = () => {
    const r = canvas.getBoundingClientRect(); const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = r.width * dpr; canvas.height = r.height * dpr; c.setTransform(dpr, 0, 0, dpr, 0, 0);
    const w = r.width, h = r.height;
    c.fillStyle = '#efede6'; c.fillRect(0, 0, w, h);
    const back = .26 * h;
    c.fillStyle = '#f5f1e7'; c.beginPath(); c.moveTo(w * .28, back); c.lineTo(w * .93, back); c.lineTo(w * .93, h * .75); c.lineTo(w * .28, h * .75); c.fill();
    c.fillStyle = '#d5cfc1'; c.beginPath(); c.moveTo(w * .93, back); c.lineTo(w, 0); c.lineTo(w, h); c.lineTo(w * .93, h * .75); c.fill();
    c.fillStyle = '#c7c4b6'; c.beginPath(); c.moveTo(0, h); c.lineTo(w * .28, h * .75); c.lineTo(w * .93, h * .75); c.lineTo(w, h); c.fill();
    const art = artCanvas(works[room]); c.fillStyle = '#8c745b'; c.fillRect(w * .65 - 8, h * .34 - 8, w * .15 + 16, h * .32 + 16); c.drawImage(art, w * .65, h * .34, w * .15, h * .32);
    c.fillStyle = '#bc5939'; c.beginPath(); c.roundRect(w * .38, h * .35, w * .14, h * .4, [w * .07, w * .07, 0, 0]); c.fill();
    c.fillStyle = '#384334'; c.beginPath(); c.ellipse(w * .56, h * .74, w * .075, h * .032, 0, 0, TAU); c.fill();
    c.strokeStyle = '#616b42'; c.lineWidth = w * .025; c.beginPath(); c.ellipse(w * .56, h * .59, w * .042, h * .11, -.3, 0, TAU); c.stroke();
  };
  const click = e => { const r = canvas.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width; if (x > .34) callbacks.onArtwork?.(x > .63 ? works[room] : 'pliegue'); };
  canvas.addEventListener('click', click); window.addEventListener('resize', draw); draw();
  callbacks.onReady?.();
  const go = i => { room = ((i % 3) + 3) % 3; callbacks.onRoom?.(room); draw(); };
  return { enter() { go(0); }, exit() { touring = false; clearInterval(timer); }, goToRoom: go,
    setTour(v) { touring = v; clearInterval(timer); if (v) timer = setInterval(() => go(room + 1), 7000); },
    setLanguage() {},
    move(d) { go(room + (d === 'backward' || d === 'left' ? -1 : 1)); }, resize: draw,
    dispose() { disposed = true; clearInterval(timer); canvas.removeEventListener('click', click); window.removeEventListener('resize', draw); } };
}

export function createMuseum(canvas, callbacks = {}) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
  } catch (e) {
    callbacks.onError?.('Vista arquitectónica disponible.');
    return fallback(canvas, callbacks);
  }
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#efede6');
  scene.fog = new THREE.Fog('#efede6', 38, 83);
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.75));
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.17;
  const camera = new THREE.PerspectiveCamera(43, 1, .1, 180);
  const initial = new THREE.Vector3(17.3, 10.3, 21.5), heroTarget = new THREE.Vector3(.4, 1.8, -4);
  camera.position.copy(initial); camera.lookAt(heroTarget);
  const ambient = new THREE.HemisphereLight('#fffbed', '#85816d', 2.7); scene.add(ambient);
  const sun = new THREE.DirectionalLight('#fff4d6', 4.1); sun.position.set(-8, 20, 12); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); sun.shadow.camera.left = -32; sun.shadow.camera.right = 25;
  sun.shadow.camera.top = 25; sun.shadow.camera.bottom = -28; sun.shadow.normalBias = .03;
  sun.shadow.bias = -.0002; sun.shadow.radius = 4; scene.add(sun);
  scene.add(new THREE.AmbientLight('#e9e2d1', .3));
  const plaster = new THREE.MeshStandardMaterial({ color: '#e7e2d5', roughness: .96 });
  const plasterWhite = new THREE.MeshStandardMaterial({ color: '#f1eee5', roughness: .94 });
  const floorMat = new THREE.MeshStandardMaterial({ color: '#c9c7ba', roughness: .85 });
  const terra = new THREE.MeshStandardMaterial({ color: '#b74c2c', roughness: .78 });
  const olive = new THREE.MeshStandardMaterial({ color: '#697044', roughness: .47, metalness: .14 });
  const bronze = new THREE.MeshStandardMaterial({ color: '#544d36', roughness: .5, metalness: .35 });
  const wood = new THREE.MeshStandardMaterial({ color: '#9a7857', roughness: .8 });
  const dark = new THREE.MeshStandardMaterial({ color: '#292e26', roughness: .9 });
  const interactables = [], textures = [], plaqueDrawers = [];
  let language = 'es';
  const englishPlaques = {
    '01  Órbita': '01  Orbit', '02  Silencio': '02  Silence', '03  Pliegue': '03  Fold',
    '04  Eco': '04  Echo', '05  Horizonte': '05  Horizon', '06  Encuentro': '06  Encounter',
  };
  function box(w, h, d, x, y, z, material = plaster) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
    mesh.position.set(x, y, z); mesh.castShadow = true; mesh.receiveShadow = true; scene.add(mesh); return mesh;
  }
  // The open front and side reveal a small architectural world on the landing.
  box(25, .52, 20, 0, -.34, 0, plasterWhite);
  box(24, .06, 19, 0, -.045, 0, floorMat);
  box(24, .32, 15.7, 0, -.23, -16.75, plasterWhite);
  box(17.2, .32, 15.7, -20.3, -.23, -16.75, plasterWhite);
  box(24, .05, 15, 0, -.025, -16.75, floorMat);
  box(17, .05, 15, -20.3, -.025, -16.75, floorMat);
  box(.35, 7.5, 20, -12, 3.75, -.1);
  box(24, 7.5, .35, 0, 3.75, -24.2);
  box(17.4, 7.5, .35, -20.4, 3.75, -24.2);
  box(.35, 7.5, 15.6, -29, 3.75, -16.5);
  // A generous orange arch is both the focal point and the way into room two.
  const center = 3.0, radius = 2.18, spring = 3.0, wallZ = -8.0, outerRadius = radius + .22;
  // The plaster starts outside the colored arch, avoiding overlapping surfaces.
  box(center - outerRadius + 12, 7.5, .45, (-12 + center - outerRadius) / 2, 3.75, wallZ);
  box(12 - center - outerRadius, 7.5, .45, (12 + center + outerRadius) / 2, 3.75, wallZ);
  const arch = new THREE.Shape(); arch.moveTo(-outerRadius, 7.5); arch.lineTo(outerRadius, 7.5); arch.lineTo(outerRadius, spring);
  arch.absarc(0, spring, outerRadius, 0, Math.PI, false); arch.lineTo(-outerRadius, 7.5);
  const cap = new THREE.Mesh(new THREE.ExtrudeGeometry(arch, { depth: .45, bevelEnabled: false, curveSegments: 64 }), plaster);
  cap.position.set(center, 0, wallZ - .225); cap.castShadow = true; cap.receiveShadow = true; scene.add(cap);
  const band = new THREE.Shape(); band.moveTo(-(radius + .22), spring);
  band.absarc(0, spring, radius + .22, Math.PI, 0, true); band.lineTo(radius, spring);
  band.absarc(0, spring, radius, 0, Math.PI, false); band.closePath();
  const trim = new THREE.Mesh(new THREE.ExtrudeGeometry(band, { depth: .54, bevelEnabled: false, curveSegments: 64 }), terra);
  trim.position.set(center, 0, wallZ - .27); trim.castShadow = true; scene.add(trim);
  box(.22, spring, .54, center - radius - .11, spring / 2, wallZ, terra);
  box(.22, spring, .54, center + radius + .11, spring / 2, wallZ, terra);
  // Side passage into the quieter blue gallery.
  box(.35, 7.5, 3.2, -12, 3.75, -9.8);
  box(.35, 7.5, 4.2, -12, 3.75, -22.1);
  box(.35, 2, 8.5, -12, 6.5, -15.65);
  box(24, .25, .25, 0, 7.6, -8.0, plasterWhite);
  // Thin overhead beams cast long, soft stripes across the gallery floor.
  for (let i = 0; i < 7; i++) box(.11, .17, 12, -10.8 + i * 2.75, 7.6, -3.0, plasterWhite);
  box(24, .25, .25, 0, 7.65, 3.0, plasterWhite);
  // Floor joints remain almost invisible, but anchor scale and perspective.
  const jointMat = new THREE.LineBasicMaterial({ color: '#a3a494', transparent: true, opacity: .24 });
  const lines = [];
  for (let x = -12; x <= 12; x += 3) lines.push(x, .007, 9, x, .007, -24);
  for (let z = -24; z <= 9; z += 3) lines.push(-12, .007, z, 12, .007, z);
  const joints = new THREE.BufferGeometry(); joints.setAttribute('position', new THREE.Float32BufferAttribute(lines, 3)); scene.add(new THREE.LineSegments(joints, jointMat));
  function plaque(text, x, y, z, rotation = 0) {
    const c = document.createElement('canvas'); c.width = 512; c.height = 128; const g = c.getContext('2d');
    const texture = new THREE.CanvasTexture(c); texture.colorSpace = THREE.SRGBColorSpace; textures.push(texture);
    const draw = () => {
      g.fillStyle = '#eee9dd'; g.fillRect(0, 0, 512, 128); g.fillStyle = '#36392e'; g.font = '20px Arial';
      g.fillText(language === 'en' ? (englishPlaques[text] ?? text) : text, 20, 48);
      g.fillStyle = '#8b8d7a'; g.font = '13px Arial';
      g.fillText(language === 'en' ? 'SHOWCASE360  /  DIGITAL COLLECTION' : 'SHOWCASE360  /  COLECCIÓN DIGITAL', 20, 83);
      texture.needsUpdate = true;
    };
    plaqueDrawers.push(draw); draw();
    const m = new THREE.Mesh(new THREE.PlaneGeometry(.94, .235), new THREE.MeshBasicMaterial({ map: texture })); m.position.set(x, y, z); m.rotation.y = rotation; scene.add(m);
  }
  function painting(id, title, x, y, z, w, h, rotation = 0) {
    const group = new THREE.Group(); group.position.set(x, y, z); group.rotation.y = rotation;
    const frame = new THREE.Mesh(new THREE.BoxGeometry(w + .13, h + .13, .13), wood); frame.castShadow = true; frame.receiveShadow = true; group.add(frame);
    const texture = new THREE.CanvasTexture(artCanvas(id)); texture.colorSpace = THREE.SRGBColorSpace; texture.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 8); textures.push(texture);
    const work = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: texture, toneMapped: false }));
    // Rasterizing first gives SVG artwork a concrete texture size on all GPUs.
    // In particular, viewBox-only SVGs can upload as black textures on WebGL.
    const image = new Image(); image.width = 800; image.height = 1000;
    image.onload = () => {
      if (disposed) return;
      const raster = document.createElement('canvas'); raster.width = 800; raster.height = 1000;
      const context = raster.getContext('2d'); context.fillStyle = '#e8dfce'; context.fillRect(0, 0, 800, 1000);
      try {
        context.drawImage(image, 0, 0, 800, 1000);
        const loaded = new THREE.CanvasTexture(raster); loaded.colorSpace = THREE.SRGBColorSpace;
        loaded.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);
        textures.push(loaded); work.material.map = loaded; work.material.needsUpdate = true;
      } catch { /* Keep the complete procedural artwork if image decoding fails. */ }
    };
    image.src = new URL(`./art/${id}.svg`, import.meta.url).href;
    work.position.z = .075; work.userData.artwork = id; group.add(work); interactables.push(work); scene.add(group);
    plaque(title, x + Math.cos(rotation) * (w / 2 + .68), y - h / 2 + .14, z + .085, rotation);
  }
  painting('orbita', '01  Órbita', 8.0, 3.35, -7.72, 3.9, 4.8);
  painting('silencio', '02  Silencio', -5.8, 3.15, -23.96, 3.5, 4.6);
  painting('horizonte', '05  Horizonte', 5.5, 3.15, -23.96, 4.3, 5.2);
  painting('eco', '04  Eco', -20.0, 3.1, -23.96, 4.8, 4.8);
  // Monolithic floating loop, with a travertine plinth and a soft contact shadow.
  box(3.1, .42, 3.1, -.8, .21, -.5, plasterWhite);
  const loop = new THREE.Mesh(new THREE.TorusKnotGeometry(1.22, .27, 200, 30, 2, 3), olive);
  loop.position.set(-.8, 2.25, -.5); loop.rotation.set(.23, -.55, .2); loop.castShadow = true; loop.receiveShadow = true; loop.userData.artwork = 'pliegue'; scene.add(loop); interactables.push(loop);
  plaque('03  Pliegue', -.8, .28, 1.065);
  box(3.5, .35, 2.6, -20.1, .175, -16.7, plasterWhite);
  const sculptA = new THREE.Mesh(new THREE.CylinderGeometry(.75, .75, 3.8, 64), terra);
  sculptA.position.set(-20.7, 2.25, -16.7); sculptA.scale.z = .3; sculptA.rotation.z = -.14; sculptA.castShadow = true; sculptA.userData.artwork = 'encuentro'; scene.add(sculptA); interactables.push(sculptA);
  const sculptB = new THREE.Mesh(new THREE.TorusGeometry(1.05, .19, 24, 80, Math.PI * 1.65), bronze);
  sculptB.position.set(-19.5, 1.9, -16.7); sculptB.rotation.z = .4; sculptB.castShadow = true; sculptB.userData.artwork = 'encuentro'; scene.add(sculptB); interactables.push(sculptB);
  plaque('06  Encuentro', -20.1, .26, -15.36);
  function bench(x, z, rotation = 0) {
    const group = new THREE.Group(); group.position.set(x, 0, z); group.rotation.y = rotation;
    const seat = new THREE.Mesh(new THREE.BoxGeometry(4.4, .16, .9), wood); seat.position.y = .65; seat.castShadow = true; group.add(seat);
    for (const x of [-1.7, 1.7]) { const leg = new THREE.Mesh(new THREE.BoxGeometry(.12, .6, .7), dark); leg.position.set(x, .3, 0); leg.castShadow = true; group.add(leg); }
    scene.add(group);
  }
  bench(7, 3.7); bench(-6, -18, Math.PI / 2); bench(-25, -16, Math.PI / 2);
  // Discreet wall lights above each painting.
  for (const [x, z] of [[-7, -7.1], [8.4, -7.1], [3, -23.2], [-20, -23.2]]) {
    box(.12, .12, .5, x, 6.2, z, dark);
    const light = new THREE.SpotLight('#fff3d9', 13, 9, .62, .7, 1.2); light.position.set(x, 6.2, z + .4); light.target.position.set(x, 2.4, z - .3); scene.add(light, light.target);
  }
  // A tree-like botanical silhouette makes the architecture feel inhabited.
  const pot = new THREE.Mesh(new THREE.CylinderGeometry(.62, .45, .9, 40), plasterWhite); pot.position.set(-9.6, .45, 4.2); pot.castShadow = true; scene.add(pot);
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(.055, .07, 2.7, 12), wood); stem.position.set(-9.6, 2, 4.2); stem.castShadow = true; scene.add(stem);
  for (let i = 0; i < 9; i++) { const leaf = new THREE.Mesh(new THREE.SphereGeometry(.6, 14, 10), olive); leaf.scale.set(1, .25, .8); leaf.position.set(-9.6 + Math.sin(i * 2.4) * .65, 2.2 + i * .17, 4.2 + Math.cos(i * 2.4) * .5); leaf.rotation.z = Math.sin(i) * .7; leaf.castShadow = true; scene.add(leaf); }

  let active = false, disposed = false, frame, room = 0, touring = false, tourAt = 0, pausedAt = null;
  let yaw = rooms[0].yaw, pitch = rooms[0].pitch, transition = null, pointer = null, dragging = false, lastTime = performance.now();
  let parallaxX = 0, parallaxY = 0;
  const keys = new Set(), raycaster = new THREE.Raycaster(), ndc = new THREE.Vector2();
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clockStart = performance.now();
  function setRoom(i) { if (room !== i) { room = i; callbacks.onRoom?.(room); } }
  function startTransition(position, target, duration, nextYaw, nextPitch) {
    transition = { start: performance.now(), duration: reducedMotion ? 1 : duration, from: camera.position.clone(), to: position.clone(), fromQ: camera.quaternion.clone(), toQ: new THREE.Quaternion(), nextYaw, nextPitch };
    const temp = camera.clone(); temp.position.copy(position); temp.lookAt(target); transition.toQ.copy(temp.quaternion);
  }
  function goToRoom(index) {
    index = ((Number(index) % 3) + 3) % 3; active = true; const r = rooms[index]; yaw = r.yaw; pitch = r.pitch;
    const position = new THREE.Vector3(...r.position); const look = position.clone().add(new THREE.Vector3(Math.sin(yaw), Math.sin(pitch), -Math.cos(yaw)));
    startTransition(position, look, 1750, yaw, pitch); setRoom(index); tourAt = performance.now();
  }
  function allowed(x, z) {
    if (z > 8.7 || z < -23.1 || x > 11.1 || x < -28.1) return false;
    if (z > -7.45 && x < -11.1) return false;
    if (z > -8.6 && z < -7.35 && (x < 1.15 || x > 4.85)) return false;
    if (x > -12.5 && x < -11.45 && (z > -11.8 || z < -19.2)) return false;
    if (Math.hypot(x + .8, z + .5) < 1.9) return false;
    if (Math.abs(x - 7) < 2.6 && Math.abs(z - 3.7) < .8) return false;
    if (Math.abs(x + 20.1) < 2 && Math.abs(z + 16.7) < 1.7) return false;
    return true;
  }
  function walk(forward, side, distance) {
    if (!active || transition || document.querySelector('dialog[open]')) return;
    touring = false;
    const dx = (Math.sin(yaw) * forward + Math.cos(yaw) * side) * distance;
    const dz = (-Math.cos(yaw) * forward + Math.sin(yaw) * side) * distance;
    if (allowed(camera.position.x + dx, camera.position.z)) camera.position.x += dx;
    if (allowed(camera.position.x, camera.position.z + dz)) camera.position.z += dz;
    setRoom(camera.position.x < -12 ? 2 : camera.position.z < -8 ? 1 : 0);
  }
  function resize() {
    const r = canvas.getBoundingClientRect(); if (!r.width || !r.height) return;
    renderer.setSize(r.width, r.height, false); camera.aspect = r.width / r.height;
    camera.fov = active ? (r.width < 650 ? 65 : 58) : (r.width < 650 ? 55 : 43); camera.updateProjectionMatrix();
  }
  function hit(e) { const r = canvas.getBoundingClientRect(); ndc.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1); raycaster.setFromCamera(ndc, camera); return raycaster.intersectObjects(interactables, false)[0]?.object.userData.artwork; }
  const onDown = e => { if (document.querySelector('dialog[open]') || (e.button && e.button !== 0)) return; pointer = { x: e.clientX, y: e.clientY, lastX: e.clientX, lastY: e.clientY }; dragging = false; if (active) canvas.setPointerCapture?.(e.pointerId); };
  const onMove = e => {
    if (pointer && active && !transition) { const dx = e.clientX - pointer.lastX, dy = e.clientY - pointer.lastY; if (Math.hypot(e.clientX - pointer.x, e.clientY - pointer.y) > 5) dragging = true;
      if (dragging) { touring = false; yaw -= dx * .004; pitch = clamp(pitch - dy * .003, -.7, .65); }
      pointer.lastX = e.clientX; pointer.lastY = e.clientY;
    } else if (!active) { const r = canvas.getBoundingClientRect(); parallaxX = ((e.clientX - r.left) / r.width - .5); parallaxY = ((e.clientY - r.top) / r.height - .5); }
    canvas.style.cursor = dragging ? 'grabbing' : hit(e) ? 'pointer' : active ? 'grab' : 'default';
  };
  const onUp = e => { if (pointer && !dragging) { const id = hit(e); if (id) callbacks.onArtwork?.(id); } pointer = null; dragging = false; };
  const onKey = e => { if (document.querySelector('dialog[open]')) { keys.clear(); return; } if (!active || /INPUT|TEXTAREA|SELECT/.test(e.target?.tagName) || e.target?.isContentEditable) return; if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'w', 'a', 's', 'd', 'W', 'A', 'S', 'D'].includes(e.key)) { e.preventDefault(); keys.add(e.key.toLowerCase()); } };
  const onKeyUp = e => keys.delete(e.key.toLowerCase());
  const blur = () => keys.clear();
  canvas.addEventListener('pointerdown', onDown); canvas.addEventListener('pointermove', onMove); canvas.addEventListener('pointerup', onUp); canvas.addEventListener('pointercancel', () => { pointer = null; dragging = false; });
  window.addEventListener('keydown', onKey); window.addEventListener('keyup', onKeyUp); window.addEventListener('blur', blur);
  const observer = new ResizeObserver(resize); observer.observe(canvas); resize();
  function animate(now) {
    if (disposed) return; frame = requestAnimationFrame(animate); const dt = Math.min((now - lastTime) / 1000, .05); lastTime = now;
    if (document.querySelector('dialog[open]')) {
      if (pausedAt === null) pausedAt = now;
      keys.clear(); pointer = null; dragging = false;
      renderer.render(scene, camera); return;
    }
    if (pausedAt !== null) {
      const elapsed = now - pausedAt; if (transition) transition.start += elapsed; tourAt += elapsed; pausedAt = null;
    }
    if (transition) {
      const t = clamp((now - transition.start) / transition.duration, 0, 1), ease = t * t * (3 - 2 * t);
      camera.position.lerpVectors(transition.from, transition.to, ease); camera.quaternion.slerpQuaternions(transition.fromQ, transition.toQ, ease);
      if (t >= 1) { transition = null; resize(); }
    } else if (active) {
      const f = (keys.has('w') || keys.has('arrowup') ? 1 : 0) - (keys.has('s') || keys.has('arrowdown') ? 1 : 0);
      const s = (keys.has('d') || keys.has('arrowright') ? 1 : 0) - (keys.has('a') || keys.has('arrowleft') ? 1 : 0);
      const length = Math.hypot(f, s); if (length) walk(f / length, s / length, dt * 3.7);
      camera.lookAt(camera.position.x + Math.sin(yaw) * Math.cos(pitch), camera.position.y + Math.sin(pitch), camera.position.z - Math.cos(yaw) * Math.cos(pitch));
    } else if (!reducedMotion) {
      const target = initial.clone().add(new THREE.Vector3(parallaxX * .45, -parallaxY * .2, 0)); camera.position.lerp(target, .025); camera.lookAt(heroTarget);
    }
    if (touring && now - tourAt > 7800 && !transition) goToRoom((room + 1) % 3);
    if (!reducedMotion) loop.rotation.y = -.55 + Math.sin((now - clockStart) * .00018) * .09;
    renderer.render(scene, camera);
  }
  frame = requestAnimationFrame(animate); callbacks.onReady?.();
  return {
    enter() { active = true; resize(); goToRoom(0); callbacks.onRoom?.(0); },
    exit() { active = false; touring = false; keys.clear(); startTransition(initial, heroTarget, 1500); resize(); },
    goToRoom,
    setLanguage(value) {
      if (disposed || !['es', 'en'].includes(value) || value === language) return;
      language = value; plaqueDrawers.forEach(draw => draw());
    },
    setTour(value) { touring = Boolean(value); tourAt = performance.now(); if (touring && !active) { active = true; goToRoom(0); } },
    move(direction) { if (!active) return; const d = { forward: [1, 0], backward: [-1, 0], left: [0, -1], right: [0, 1] }[direction]; if (d) walk(d[0], d[1], 1.05); },
    resize,
    dispose() { disposed = true; cancelAnimationFrame(frame); observer.disconnect(); window.removeEventListener('keydown', onKey); window.removeEventListener('keyup', onKeyUp); window.removeEventListener('blur', blur); canvas.removeEventListener('pointerdown', onDown); canvas.removeEventListener('pointermove', onMove); canvas.removeEventListener('pointerup', onUp); scene.traverse(o => { o.geometry?.dispose(); if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => m.dispose()); }); textures.forEach(t => t.dispose()); renderer.dispose(); }
  };
}
