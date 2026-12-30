// Reusable aircraft sub-assemblies: cockpit interior, animated landing gear,
// engine flames / afterburner FX and navigation lights.
import * as THREE from 'three';
import { clamp, lerp } from './noise.js';
import { drawCockpitMfd, drawHudGlass, getGlowTexture } from './aircraftTextures.js';

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

export function tubeBetween(a, b, r, material, segments = 8) {
  const d = b.clone().sub(a);
  const len = d.length();
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, segments, 1), material);
  m.position.copy(a).addScaledVector(d, 0.5);
  m.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize());
  return m;
}

export function createCockpit(mats, canopy) {
  const root = new THREE.Group();
  root.name = 'cockpit';
  const dark = mats.frameMat, metal = mats.metalDarkMat;

  // Instrument coaming / dashboard mass
  const coaming = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.2, 0.46), dark);
  coaming.position.set(0, 0.52, -5.02); coaming.rotation.x = 0.34; root.add(coaming);
  const glare = new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.055, 0.34), dark);
  glare.position.set(0, 0.69, -5.04); glare.rotation.x = 0.14; root.add(glare);
  const glareLip = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.045, 0.07), dark);
  glareLip.position.set(0, 0.72, -4.86); root.add(glareLip);

  // Animated multi-function display
  const mfdCanvas = document.createElement('canvas');
  mfdCanvas.width = 512; mfdCanvas.height = 160;
  const mfdCtx = mfdCanvas.getContext('2d');
  const mfdTex = new THREE.CanvasTexture(mfdCanvas);
  mfdTex.colorSpace = THREE.SRGBColorSpace;
  mfdTex.anisotropy = 4;
  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.86, 0.268),
    new THREE.MeshBasicMaterial({ map: mfdTex, toneMapped: false })
  );
  screen.position.set(0, 0.605, -4.825); screen.rotation.x = -0.38; root.add(screen);
  const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.93, 0.33, 0.04), metal);
  bezel.position.set(0, 0.60, -4.842); bezel.rotation.x = -0.38; root.add(bezel);
  screen.position.z += 0.012;

  // Holographic HUD combiner glass
  const hudCanvas = document.createElement('canvas');
  hudCanvas.width = 256; hudCanvas.height = 160;
  const hudCtx = hudCanvas.getContext('2d');
  const hudTex = new THREE.CanvasTexture(hudCanvas);
  hudTex.colorSpace = THREE.SRGBColorSpace;
  const hudMat = new THREE.MeshBasicMaterial({ map: hudTex, transparent: true, opacity: 0.92, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false });
  const combiner = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.31), hudMat);
  combiner.position.set(0, 0.94, -4.5); combiner.rotation.x = 0.18; combiner.renderOrder = 8; root.add(combiner);
  const hudFrame = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.022, 0.028), dark);
  hudFrame.position.set(0, 0.775, -4.47); root.add(hudFrame);

  // Side consoles + throttle + sidestick
  for (const sx of [-1, 1]) {
    const consoleBox = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.22, 1.5), dark);
    consoleBox.position.set(sx * 0.58, 0.45, -4.08); consoleBox.rotation.z = sx * -0.16; root.add(consoleBox);
  }
  const stick = tubeBetween(V3(0.36, 0.52, -4.02), V3(0.36, 0.8, -4.08), 0.022, metal, 8);
  root.add(stick);
  const stickGrip = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.16, 0.09), dark);
  stickGrip.position.set(0.36, 0.86, -4.09); stickGrip.rotation.x = -0.2; root.add(stickGrip);
  const throttle = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.1, 0.17), metal);
  throttle.position.set(-0.36, 0.66, -4.15); root.add(throttle);
  const throttleBase = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.05, 0.42), dark);
  throttleBase.position.set(-0.36, 0.56, -4.15); root.add(throttleBase);

  // Ejection seat & pilot
  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.72, 0.15), dark);
  seat.position.set(0, 0.76, -3.12); seat.rotation.x = -0.16; root.add(seat);
  const headrest = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.22, 0.12), dark);
  headrest.position.set(0, 1.14, -3.07); headrest.rotation.x = -0.16; root.add(headrest);
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.19, 0.34, 4, 10), mats.suitMat);
  torso.position.set(0, 0.76, -3.3); torso.rotation.x = -0.08; root.add(torso);
  const shoulders = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.16, 0.26), mats.suitMat);
  shoulders.position.set(0, 0.9, -3.3); root.add(shoulders);
  const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.205, 18, 14), mats.helmetMat);
  helmet.position.set(0, 1.13, -3.31); helmet.scale.set(0.94, 1.02, 1.04); root.add(helmet);
  const visor = new THREE.Mesh(new THREE.SphereGeometry(0.19, 16, 12, Math.PI * 0.55, Math.PI * 0.9, Math.PI * 0.32, Math.PI * 0.42), mats.visorMat);
  visor.position.set(0, 1.14, -3.34); visor.rotation.y = Math.PI; visor.scale.set(0.98, 1.0, 1.05); root.add(visor);

  // Canopy sill frames (visible from inside and out)
  if (canopy) {
    for (const side of [-1, 1]) {
      const pts = [];
      for (let i = 0; i < canopy.rows; i++) pts.push(canopy.edgePoint(i, side).add(V3(0, 0.025, 0)));
      const curve = new THREE.CatmullRomCurve3(pts);
      const rail = new THREE.Mesh(new THREE.TubeGeometry(curve, 30, 0.038, 6, false), dark);
      root.add(rail);
    }
    // windshield bow frame & rear bow
    for (const f of [2.05, 4.35, 5.85]) {
      const pts = [];
      for (let k = -6; k <= 6; k++) pts.push(canopy.bowPoint(f, k / 6).add(V3(0, -0.012, 0)));
      const curve = new THREE.CatmullRomCurve3(pts);
      const bow = new THREE.Mesh(new THREE.TubeGeometry(curve, 22, f === 4.35 ? 0.034 : 0.026, 6, false), dark);
      root.add(bow);
    }
  }
  root.traverse((o) => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });

  return { group: root, mfdCanvas, mfdCtx, mfdTex, hudCanvas, hudCtx, hudTex, lastUi: 0 };
}

export function updateCockpitUi(cockpit, tel, t) {
  if (t - cockpit.lastUi < 0.12) return;
  cockpit.lastUi = t;
  drawCockpitMfd(cockpit.mfdCtx, 512, 160, tel);
  cockpit.mfdTex.needsUpdate = true;
  drawHudGlass(cockpit.hudCtx, 256, 160, tel);
  cockpit.hudTex.needsUpdate = true;
}

// ---------------------------------------------------------------------------
// Landing gear
// ---------------------------------------------------------------------------
export function createLandingGear(mats) {
  const root = new THREE.Group();
  root.name = 'landing-gear';
  const rubber = mats.rubberMat, metal = mats.metalLightMat, dark = mats.metalDarkMat;

  const makeWheel = (r, w, twin = false) => {
    const g = new THREE.Group();
    const offsets = twin ? [-0.13, 0.13] : [0];
    for (const ox of offsets) {
      const tire = new THREE.Mesh(new THREE.CylinderGeometry(r, r, w, 18, 1), rubber);
      tire.rotation.z = Math.PI / 2; tire.position.x = ox; g.add(tire);
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.52, r * 0.52, w + 0.025, 12, 1), metal);
      hub.rotation.z = Math.PI / 2; hub.position.x = ox; g.add(hub);
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.24, r * 0.24, w + 0.05, 8, 1), dark);
      cap.rotation.z = Math.PI / 2; cap.position.x = ox; g.add(cap);
    }
    return g;
  };
  const makeStrut = (top, strutLen, wheelR, wheelW, twin, dir) => {
    const pivot = new THREE.Group();
    pivot.position.copy(top);
    const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.075, strutLen, 9, 1), metal);
    strut.position.y = -strutLen / 2; pivot.add(strut);
    const piston = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, strutLen * 0.42, 10, 1), dark);
    piston.position.y = -strutLen * 0.26; pivot.add(piston);
    const axle = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, twin ? 0.35 : 0.2, 8, 1), metal);
    axle.rotation.z = Math.PI / 2; axle.position.y = -strutLen; pivot.add(axle);
    const wheel = makeWheel(wheelR, wheelW, twin);
    wheel.position.y = -strutLen; pivot.add(wheel);
    // torque link
    const link = new THREE.Mesh(new THREE.BoxGeometry(0.035, strutLen * 0.7, 0.055), dark);
    link.position.set(0.08, -strutLen * 0.45, 0.02); link.rotation.z = -0.15; pivot.add(link);
    // gear door hugging the strut
    const doorMat = mats.bodyMat;
    const door = new THREE.Mesh(new THREE.BoxGeometry(0.035, strutLen * 0.85, 0.32), doorMat);
    door.position.set(dir * 0.1, -strutLen * 0.48, 0.03); pivot.add(door);
    pivot.traverse((o) => { if (o.isMesh) { o.castShadow = true; } });
    pivot.userData = { top: top.clone(), dir, rotate: dir * Math.PI * 0.46, lift: 0.26 };
    root.add(pivot);
    return pivot;
  };

  const front = makeStrut(V3(0, -0.6, -4.98), 0.86, 0.32, 0.2, true, 1);
  const mainL = makeStrut(V3(-1.52, -0.56, 2.6), 0.9, 0.38, 0.32, false, -1);
  const mainR = makeStrut(V3(1.52, -0.56, 2.6), 0.9, 0.38, 0.32, false, -1);

  // Bay doors (hinged, flush when closed)
  const doors = [];
  const addDoor = (pos, size, hingeSide, axis = 'z') => {
    const pivot = new THREE.Group(); pivot.position.copy(pos);
    const panel = new THREE.Mesh(new THREE.BoxGeometry(size[0], size[1], size[2]), mats.bodyMat);
    panel.position.x = hingeSide * size[0] * 0.5; pivot.add(panel);
    panel.castShadow = true;
    pivot.userData = { side: hingeSide, axis, baseX: pos.x };
    root.add(pivot); doors.push(pivot);
  };
  addDoor(V3(-0.55, -0.7, -4.98), [0.52, 0.035, 0.78], 1, 'z');
  addDoor(V3(0.55, -0.7, -4.98), [0.52, 0.035, 0.78], -1, 'z');
  addDoor(V3(-2.15, -0.64, 2.6), [0.52, 0.04, 1.05], 1, 'z');
  addDoor(V3(2.15, -0.64, 2.6), [0.52, 0.04, 1.05], -1, 'z');

  const setGear = (t) => {
    const eased = t * t * (3 - 2 * t);
    for (const g of [front, mainL, mainR]) {
      const u = g.userData;
      g.rotation.x = (1 - eased) * u.rotate;
      g.position.y = u.top.y + (1 - eased) * u.lift;
      // keep pivot base x/z; y is modulated above
    }
    // The bay doors rotate down/out when gear is deployed, then close flush.
    const open = Math.sin(Math.min(1, eased * 1.15) * Math.PI * 0.5);
    for (const d of doors) {
      const u = d.userData;
      d.rotation.z = u.side * open * 1.42;
      d.visible = eased > 0.04;
    }
  };
  setGear(1);
  return { group: root, front, mainL, mainR, doors, setGear };
}

// ---------------------------------------------------------------------------
// Engine flame + afterburner shader
// ---------------------------------------------------------------------------
const flameVertex = /* glsl */`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;
const flameFragment = /* glsl */`
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  uniform float uPower;
  uniform float uAB;
  uniform float uCore;
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  void main() {
    float along = vUv.y;         // 0 at nozzle, 1 at tip
    float around = vUv.x;
    float falloff = pow(max(0.0, 1.0 - along), 1.35);
    float turbulence = noise(vec2(around * 6.0, along * 7.0 - uTime * 22.0));
    float diamonds = 0.70 + 0.30 * sin(along * 48.0 - uTime * 46.0 + sin(around * 6.2831) * 0.8);
    diamonds = mix(0.85, diamonds, uAB);
    float edgeNoise = 0.82 + 0.18 * turbulence;
    float shape = smoothstep(0.0, 0.06, along) * (1.0 - smoothstep(0.72, 1.0, along));
    vec3 milCore = vec3(1.0, 0.86, 0.58);
    vec3 milOuter = vec3(1.0, 0.38, 0.10);
    vec3 abCore = vec3(0.70, 0.86, 1.0);
    vec3 abMid = vec3(0.30, 0.44, 1.0);
    vec3 abOuter = vec3(1.0, 0.46, 0.16);
    vec3 col = mix(milOuter, milCore, pow(falloff, 2.0));
    if (uAB > 0.01) {
      vec3 ab = mix(abOuter, abMid, smoothstep(0.1, 0.55, along));
      ab = mix(ab, abCore, smoothstep(0.1, 0.85, falloff) * 0.75);
      col = mix(col, ab, uAB);
    }
    if (uCore > 0.5) col = mix(col, vec3(1.0, 0.97, 0.9), 0.55);
    float alpha = shape * falloff * edgeNoise * diamonds * uPower;
    gl_FragColor = vec4(col * alpha * (1.25 + uAB * 2.6), alpha);
  }
`;

function makeFlameMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 }, uPower: { value: 0 }, uAB: { value: 0 }, uCore: { value: 0 } },
    vertexShader: flameVertex, fragmentShader: flameFragment,
    transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
  });
}

export function createEngineFlame() {
  const glowTex = getGlowTexture();
  // nozzle assembly group: pivots at engine exit for thrust vectoring
  const nozzle = new THREE.Group();
  const coneGeo = new THREE.ConeGeometry(0.4, 1, 20, 8, true);
  coneGeo.translate(0, 0.5, 0); coneGeo.rotateX(Math.PI / 2);
  // outer plume
  const outerMat = makeFlameMaterial();
  const outer = new THREE.Mesh(coneGeo, outerMat);
  outer.position.z = 0.82; outer.renderOrder = 9; nozzle.add(outer);
  // hot core plume
  const coreMat = makeFlameMaterial(); coreMat.uniforms.uCore.value = 1;
  const core = new THREE.Mesh(coneGeo, coreMat);
  core.position.z = 0.82; core.scale.set(0.6, 0.6, 0.7); core.renderOrder = 10; nozzle.add(core);
  // soft bloom sprite at exit
  const glowMat = new THREE.SpriteMaterial({ map: glowTex, color: 0xff8a3c, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 });
  const glow = new THREE.Sprite(glowMat);
  glow.position.z = 0.95; glow.scale.setScalar(2.2); nozzle.add(glow);
  const light = new THREE.PointLight(0xff8a3c, 0, 28, 2);
  light.position.z = 1.4; nozzle.add(light);
  return { nozzle, outer, core, outerMat, coreMat, glow, glowMat, light };
}

export function createNavLights() {
  const glowTex = getGlowTexture();
  const root = new THREE.Group();
  const make = (color, pos, size = 0.55, opacity = 0.9) => {
    const mat = new THREE.SpriteMaterial({ map: glowTex, color, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity });
    const s = new THREE.Sprite(mat); s.position.copy(pos); s.scale.setScalar(size); root.add(s); return s;
  };
  const left = make(0xff2a2a, V3(-6.88, 0.34, 3.8), 0.6);
  const right = make(0x38ff72, V3(6.88, 0.34, 3.8), 0.6);
  const tail = make(0xffffff, V3(0, 2.6, 8.6), 0.0);
  const tail2 = make(0xffffff, V3(0.6, 4.1, 8.7), 0.0);
  return { group: root, left, right, tail, tail2 };
}

export function createLandingLight() {
  const mat = new THREE.SpotLight(0xfff2d8, 0, 420, 0.36, 0.55, 1.2);
  const target = new THREE.Object3D();
  return { light: mat, target };
}
