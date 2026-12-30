// Procedural articulated humanoid characters built from rounded PBR primitives.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { UNIFORMS, ACCESSORIES, pick } from './data.js';

const matCache = new Map();
function mat(hex, rough = 0.72, metal = 0.02, extra = {}) {
  const key = `${hex}|${rough}|${metal}|${extra.emissive || ''}|${extra.emissiveIntensity || ''}`;
  if (matCache.has(key)) return matCache.get(key);
  const m = new THREE.MeshStandardMaterial({ color: hex, roughness: rough, metalness: metal, ...extra });
  matCache.set(key, m); return m;
}
const SKIN = [0xf0c9a5, 0xdba97d, 0xb97f58, 0x8f5f43, 0x6b452f, 0x4c2f20, 0xf3d2b4, 0xc58f68];
const HAIR = [0x1b1410, 0x2f2117, 0x4a3020, 0x6b4a2a, 0x9b7a48, 0xc9b08a, 0x4b4b4b, 0x2a1b14, 0x7a3b24];
const SHIRTS = [0x4d6b8a, 0x7a4b4b, 0x4f7a5c, 0xd0c4ae, 0x323a45, 0x9a6b3c, 0x6a5484, 0x3c6c74, 0xc27a4a, 0xe3ded2, 0x8b2f36, 0x47658a, 0x5e724a];
const PANTS = [0x2a303b, 0x33373d, 0x4a4338, 0x1e2c44, 0x5a5347, 0x2d3b2f, 0x6a655e, 0x25262b];
const uniformById = (id) => UNIFORMS.find(u => u.id === id) || UNIFORMS[0];

function capsule(radius, len, material, radial = 10) {
  const m = new THREE.Mesh(new THREE.CapsuleGeometry(radius, len, 5, radial), material);
  m.castShadow = true; m.receiveShadow = false; return m;
}

export function createHuman(opts = {}) {
  const x = {
    skin: pick(SKIN), hair: pick(HAIR), hairStyle: pick(['short', 'short', 'short', 'long', 'bun', 'fade']),
    gender: Math.random() < 0.5 ? 'm' : 'f', shirt: pick(SHIRTS), pants: pick(PANTS), shoes: 0x1a1a1c,
    sleeve: 'short', role: 'civilian', scale: 1, build: 1, accessories: {}, plain: true, ...opts,
  };
  if (opts.uniform) {
    const u = uniformById(opts.uniform);
    Object.assign(x, { shirt: u.shirt, pants: u.pants, accent: u.accent, sleeve: u.sleeve, plain: false, role: 'officer', uniform: u, accessories: { cap: true, bodycam: true, vest: !!u.vest, ...(opts.accessories || {}) } });
    if (u.tie) { x.plain = false; x.tie = true; }
    if (u.coat) x.coat = true;
    if (u.whiteShirt) x.shirt = 0xeef0f2;
  }
  if (x.role === 'ems') { x.shirt = 0x1b3d6b; x.pants = 0x18202a; x.accent = 0xd92b32; x.sleeve = 'short'; x.plain = true; }
  if (x.role === 'fire') { x.shirt = 0x9b6a2e; x.pants = 0x8a5b26; x.accent = 0xd9d43c; x.sleeve = 'long'; x.plain = true; }
  if (x.role === 'suspect') { x.pants = 0x2a2d33; }

  const root = new THREE.Group(); root.name = 'human';
  const mSkin = mat(x.skin, 0.62, 0.0);
  const mHair = mat(x.hair, 0.85, 0.0);
  const mShirt = mat(x.shirt, 0.82, 0.0);
  const mPants = mat(x.pants, 0.86, 0.0);
  const mShoe = mat(x.shoes, 0.55, 0.05);
  const mDark = mat(0x15181d, 0.6, 0.15);
  const mAccent = mat(x.accent ?? 0xd9b43a, 0.4, 0.5);
  const mBelt = mat(0x101216, 0.5, 0.15);
  const mWhite = mat(0xf2f2ed, 0.75, 0.0);
  const build = x.build;
  const bw = 0.42 * build * (x.gender === 'f' ? 0.9 : 1);
  const bwLower = 0.36 * build * (x.gender === 'f' ? 0.95 : 1);

  const hips = new THREE.Group(); hips.position.y = 0.94; root.add(hips);
  const pelvis = new THREE.Mesh(new RoundedBoxGeometry(bwLower, 0.22, 0.24, 2, 0.07), mPants); pelvis.position.y = 0.02; pelvis.castShadow = true; hips.add(pelvis);

  const torso = new THREE.Group(); hips.add(torso);
  const torsoMesh = new THREE.Mesh(new RoundedBoxGeometry(bw, 0.56, 0.25, 3, 0.1), mShirt); torsoMesh.position.y = 0.37; torsoMesh.castShadow = true; torso.add(torsoMesh);
  // upper chest bulk / shoulders
  const shoulders = new THREE.Mesh(new RoundedBoxGeometry(bw + 0.07, 0.18, 0.235, 2, 0.085), mShirt); shoulders.position.y = 0.56; shoulders.castShadow = true; torso.add(shoulders);

  if (x.uniform || x.role === 'officer' || x.role === 'ems' || x.role === 'fire') {
    // Duty belt & pouches
    const belt = new THREE.Mesh(new RoundedBoxGeometry(bwLower + 0.1, 0.085, 0.29, 2, 0.03), mBelt); belt.position.y = 0.1; torso.add(belt);
    const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.06, 0.03), mat(0xb8bcc0, 0.3, 0.85)); buckle.position.set(0, 0.1, 0.145); torso.add(buckle);
    for (const side of [-1, 1]) {
      const pouch = new THREE.Mesh(new RoundedBoxGeometry(0.075, 0.11, 0.08, 2, 0.02), mBelt); pouch.position.set(side * (bwLower / 2 + 0.035), 0.09, 0.03); torso.add(pouch);
    }
    if (x.role === 'officer') {
      // radio on left chest/shoulder
      const radio = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.1, 0.045), mDark); radio.position.set(bw / 2 - 0.06, 0.52, 0.14); torso.add(radio);
      const antenna = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.13, 6), mDark); antenna.position.set(bw / 2 - 0.06, 0.63, 0.14); torso.add(antenna);
      // badge
      const badge = new THREE.Mesh(new THREE.CircleGeometry(0.038, 5), mat(0xd7b349, 0.28, 0.9)); badge.position.set(-bw * 0.25, 0.47, 0.131); badge.rotation.z = Math.PI; torso.add(badge);
      // nameplate
      const plate = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.024, 0.012), mat(0xd7b349, 0.35, 0.8)); plate.position.set(bw * 0.22, 0.4, 0.132); torso.add(plate);
      // shoulder patch
      for (const side of [-1, 1]) { const patch = new THREE.Mesh(new THREE.CircleGeometry(0.042, 12), mat(0x1a2f55, 0.8, 0)); patch.position.set(side * (bw / 2 + 0.037), 0.51, 0.0); patch.rotation.y = side * Math.PI / 2; torso.add(patch); }
    }
    if (x.accessories?.bodycam) {
      const cam = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.065, 0.035), mDark); cam.position.set(-bw * 0.02, 0.47, 0.14); torso.add(cam);
      const lens = new THREE.Mesh(new THREE.CircleGeometry(0.013, 10), mat(0x0b0e12, 0.1, 0.7)); lens.position.set(-bw * 0.02, 0.478, 0.16); torso.add(lens);
      const dot = new THREE.Mesh(new THREE.CircleGeometry(0.004, 6), mat(0x30ff70, 0.4, 0, { emissive: 0x30ff70, emissiveIntensity: 1.5 })); dot.position.set(-bw * 0.02 + 0.014, 0.495, 0.1605); torso.add(dot);
    }
  }
  if (x.accessories?.vest || x.uniform?.vest || x.uniform?.tactical) {
    const vestMat = mat(x.uniform?.tactical ? 0x242c26 : 0x161d29, 0.9, 0.0);
    const vest = new THREE.Mesh(new RoundedBoxGeometry(bw + 0.035, 0.43, 0.28, 2, 0.07), vestMat); vest.position.y = 0.39; vest.castShadow = true; torso.add(vest);
    const patch = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.035, 0.012), mWhite); patch.position.set(0, 0.52, 0.146); torso.add(patch);
    if (x.uniform?.tactical) { const patch2 = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.05, 0.012), mAccent); patch2.position.set(0.0, 0.42, 0.147); torso.add(patch2); }
  }
  if (x.highvis || x.accessories?.highvis) {
    const hv = new THREE.Mesh(new RoundedBoxGeometry(bw + 0.02, 0.5, 0.27, 2, 0.06), mat(0xd8e24a, 0.65, 0, { emissive: 0x5a6312, emissiveIntensity: 0.35 })); hv.position.y = 0.38; torso.add(hv);
    for (const y of [0.3, 0.46]) { const strip = new THREE.Mesh(new THREE.BoxGeometry(bw + 0.024, 0.028, 0.272), mat(0xdfe6e8, 0.3, 0.45)); strip.position.y = y; torso.add(strip); }
  }
  if (x.tie) {
    const tie = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.28, 0.02), mat(0x7d2427, 0.7, 0)); tie.position.set(0, 0.42, 0.137); torso.add(tie);
    const collar = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.05, 0.04), mWhite); collar.position.set(0, 0.59, 0.12); torso.add(collar);
    const jl = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.44, 0.02), mWhite); jl.position.set(0.055, 0.43, 0.138); torso.add(jl);
  }
  if (x.uniform?.rain) {
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(bw + 0.03, 0.035, 0.26), mat(0xe4ed6b, 0.3, 0.3, { emissive: 0x8b941e, emissiveIntensity: 0.5 })); stripe.position.y = 0.42; torso.add(stripe);
  }

  // Neck & head
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.072, 0.11, 10), mSkin); neck.position.y = 0.68; torso.add(neck);
  const head = new THREE.Group(); head.position.y = 0.82; torso.add(head);
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.112, 18, 14), mSkin); skull.scale.set(0.93, 1.12, 1.0); skull.castShadow = true; head.add(skull);
  const jaw = new THREE.Mesh(new THREE.SphereGeometry(0.085, 14, 10), mSkin); jaw.scale.set(0.95, 0.76, 1.0); jaw.position.set(0, -0.07, 0.018); head.add(jaw);
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.021, 8, 6), mSkin); nose.scale.set(0.8, 1.15, 1.25); nose.position.set(0, -0.012, 0.112); head.add(nose);
  for (const s of [-1, 1]) {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.025, 8, 6), mSkin); ear.scale.set(0.45, 1, 0.7); ear.position.set(s * 0.106, -0.01, 0.0); head.add(ear);
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.012, 8, 6), mat(0x1a1410, 0.35, 0.0)); eye.position.set(s * 0.039, 0.014, 0.101); head.add(eye);
    const brow = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.007, 0.01), mHair); brow.position.set(s * 0.039, 0.038, 0.102); brow.rotation.z = -s * 0.1; head.add(brow);
  }
  // hair
  if (x.hairStyle !== 'bald') {
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.119, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.58), mHair); cap.scale.set(0.95, 1.1, 1.02); cap.position.set(0, 0.012, -0.004); cap.castShadow = true; head.add(cap);
    if (x.hairStyle !== 'fade') { const back = new THREE.Mesh(new THREE.SphereGeometry(0.1, 12, 8), mHair); back.scale.set(0.95, 0.95, 0.65); back.position.set(0, -0.025, -0.05); head.add(back); }
    if (x.hairStyle === 'long' || x.gender === 'f') { const longHair = new THREE.Mesh(new RoundedBoxGeometry(0.21, 0.3, 0.12, 2, 0.055), mHair); longHair.position.set(0, -0.12, -0.06); longHair.castShadow = true; head.add(longHair); }
    if (x.hairStyle === 'bun') { const bun = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 8), mHair); bun.position.set(0, 0.04, -0.125); head.add(bun); }
  }
  // Police cap
  if (x.accessories?.cap && x.role === 'officer') {
    const capMat = mat(0x12213a, 0.8, 0.0);
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.118, 0.075, 16), capMat); crown.position.y = 0.115; crown.castShadow = true; head.add(crown);
    const top = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.16, 0.022, 16), capMat); top.position.y = 0.158; head.add(top);
    const brim = new THREE.Mesh(new RoundedBoxGeometry(0.19, 0.016, 0.115, 2, 0.025), mat(0x0a1220, 0.3, 0.05)); brim.position.set(0, 0.092, 0.14); brim.rotation.x = 0.12; head.add(brim);
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.122, 0.122, 0.028, 16), mat(0xd4ae3f, 0.35, 0.6)); band.position.y = 0.088; head.add(band);
    const badge = new THREE.Mesh(new THREE.CircleGeometry(0.024, 6), mat(0xd7b349, 0.28, 0.9)); badge.position.set(0, 0.128, 0.152); head.add(badge);
  }
  if (x.accessories?.sunglasses) {
    const lensMat = mat(0x0b0d10, 0.12, 0.65);
    for (const s of [-1, 1]) { const lens = new THREE.Mesh(new RoundedBoxGeometry(0.052, 0.032, 0.014, 2, 0.01), lensMat); lens.position.set(s * 0.042, 0.018, 0.107); head.add(lens); }
    const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.008, 0.01), mat(0x22252a, 0.3, 0.7)); bridge.position.set(0, 0.023, 0.112); head.add(bridge);
  }
  if (x.hatStyle === 'cowboy') {
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.14, 0.13, 12), mat(0x3d2d20, 0.8, 0)); crown.position.y = 0.14; head.add(crown);
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.23, 0.23, 0.018, 20), mat(0x3d2d20, 0.8, 0)); brim.position.y = 0.085; head.add(brim);
  }
  if (x.hatStyle === 'beanie' || x.hatStyle === 'hardhat') {
    const hm = mat(x.hatStyle === 'hardhat' ? 0xe3b02c : 0x3c4a5a, 0.8, 0); const crown = new THREE.Mesh(new THREE.SphereGeometry(0.123, 14, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), hm); crown.position.y = 0.035; crown.scale.set(0.96, 1.1, 1.02); head.add(crown);
    if (x.hatStyle === 'hardhat') { const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.015, 16), hm); brim.position.y = 0.045; head.add(brim); }
  }

  // Arms
  const mkArm = (side) => {
    const arm = new THREE.Group(); arm.position.set(side * (bw / 2 + 0.055), 0.56, 0); torso.add(arm);
    if (x.sleeve === 'short' && !x.coat) {
      const upperSleeve = capsule(0.068, 0.15, mShirt); upperSleeve.position.y = -0.12; arm.add(upperSleeve);
      const bicep = capsule(0.055, 0.12, mSkin); bicep.position.y = -0.25; arm.add(bicep);
    } else {
      const upper = capsule(0.068, 0.2, mShirt); upper.position.y = -0.17; arm.add(upper);
      const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.073, 0.07, 0.035, 10), mAccent); cuff.position.y = -0.37; arm.add(cuff);
    }
    const elbow = new THREE.Group(); elbow.position.y = -0.34; arm.add(elbow);
    if (x.sleeve === 'short' && !x.coat) { const fore = capsule(0.052, 0.21, mSkin); fore.position.y = -0.14; elbow.add(fore); }
    else { const fore = capsule(0.055, 0.2, mShirt); fore.position.y = -0.14; elbow.add(fore); const cuff2 = new THREE.Mesh(new THREE.CylinderGeometry(0.057, 0.055, 0.03, 10), mAccent); cuff2.position.y = -0.27; elbow.add(cuff2); }
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 8), x.accessories?.gloves ? mDark : mSkin); hand.scale.set(0.85, 1.1, 0.72); hand.position.y = -0.32; elbow.add(hand);
    return { arm, elbow, hand };
  };
  const armR = mkArm(-1), armL = mkArm(1);
  armL.arm.rotation.z = 0.07; armR.arm.rotation.z = -0.07;

  // Legs
  const mkLeg = (side) => {
    const leg = new THREE.Group(); leg.position.set(side * 0.115, 0.0, 0); hips.add(leg);
    const thigh = capsule(0.088, 0.27, mPants); thigh.position.y = -0.215; leg.add(thigh);
    const knee = new THREE.Group(); knee.position.y = -0.44; leg.add(knee);
    const shin = capsule(0.068, 0.27, mPants); shin.position.y = -0.21; knee.add(shin);
    const boot = new THREE.Mesh(new RoundedBoxGeometry(0.11, 0.09, 0.275, 2, 0.035), mShoe); boot.position.set(0, -0.415, 0.065); boot.castShadow = true; knee.add(boot);
    return { leg, knee };
  };
  const legL = mkLeg(1), legR = mkLeg(-1);

  // Restraint cuffs (hidden until arrest)
  const cuffs = new THREE.Group();
  for (const s of [-1, 1]) { const ring = new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.013, 6, 12), mat(0xc5c9cc, 0.25, 0.9)); ring.position.x = s * 0.055; ring.rotation.x = Math.PI / 2; cuffs.add(ring); }
  const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.06, 6), mat(0xc5c9cc, 0.25, 0.9)); chain.rotation.z = Math.PI / 2; cuffs.add(chain);
  cuffs.position.set(0, 0.08, -0.17); cuffs.visible = false; torso.add(cuffs);

  // Handheld training/duty pistol prop (non-graphic, only displayed on range)
  const pistol = new THREE.Group();
  const slide = new THREE.Mesh(new RoundedBoxGeometry(0.035, 0.05, 0.2, 2, 0.012), mat(0x24282d, 0.35, 0.55)); slide.position.z = 0.09; pistol.add(slide);
  const grip = new THREE.Mesh(new RoundedBoxGeometry(0.036, 0.12, 0.055, 2, 0.014), mat(0x1a1d21, 0.7, 0.1)); grip.position.set(0, -0.075, -0.0); grip.rotation.x = -0.22; pistol.add(grip);
  pistol.position.set(0, -0.36, 0.05); pistol.visible = false; armR.elbow.add(pistol);

  root.scale.setScalar(x.scale);
  root.traverse(o => { if (o.isMesh) { o.frustumCulled = true; if (!o.isInstancedMesh) { o.castShadow = o.castShadow !== false && x.scale > 0.75; } } });
  const rig = { root, hips, torso, head, armL: armL.arm, armR: armR.arm, elbowL: armL.elbow, elbowR: armR.elbow, legL: legL.leg, legR: legR.leg, kneeL: legL.knee, kneeR: legR.knee, cuffs, pistol, handR: armR.hand, handL: armL.hand };
  root.userData = { rig, human: true, phase: Math.random() * 6, mode: 'idle', look: x, height: 1.8 * x.scale };
  setMode(root, 'idle');
  return root;
}

const _ = { base: {} };
export function setMode(human, mode) {
  human.userData.mode = mode;
  const r = human.userData.rig;
  if (mode !== 'cuffed') r.cuffs.visible = false;
  if (mode !== 'aim') r.pistol.visible = false;
}

// Animation driver. state: {mode, speed, dt}
export function animateHuman(human, dt, speed = 0, modeOverride) {
  const ud = human.userData, r = ud.rig, mode = modeOverride || ud.mode || 'idle';
  if (!r) return;
  ud.phase += dt * (mode === 'run' ? 11.5 : mode === 'walk' ? 6.4 : 1.2) * Math.max(0.35, Math.min(speed / 1.4, 2.2));
  const p = ud.phase, t = performance.now() * 0.001;
  // reset baseline
  r.torso.rotation.set(0, 0, 0); r.head.rotation.set(0, 0, 0); r.hips.position.y = 0.94; r.hips.rotation.set(0, 0, 0);
  r.armL.rotation.set(0, 0, 0.07); r.armR.rotation.set(0, 0, -0.07); r.elbowL.rotation.set(0, 0, 0); r.elbowR.rotation.set(0, 0, 0);
  r.legL.rotation.set(0, 0, 0); r.legR.rotation.set(0, 0, 0); r.kneeL.rotation.set(0, 0, 0); r.kneeR.rotation.set(0, 0, 0);
  r.head.position.y = 0.82; r.cuffs.visible = false; r.pistol.visible = false;

  if (mode === 'walk' || mode === 'run') {
    const run = mode === 'run';
    const amp = run ? 0.92 : 0.52, armAmp = run ? 1.0 : 0.48, bend = run ? 0.95 : 0.55;
    r.legL.rotation.x = -Math.sin(p) * amp; r.legR.rotation.x = Math.sin(p) * amp;
    r.kneeL.rotation.x = Math.max(0, Math.sin(p - 0.9)) * bend + 0.06; r.kneeR.rotation.x = Math.max(0, Math.sin(p - 0.9 + Math.PI)) * bend + 0.06;
    r.armL.rotation.x = Math.sin(p) * armAmp; r.armR.rotation.x = -Math.sin(p) * armAmp;
    r.elbowL.rotation.x = -0.25 - Math.max(0, Math.sin(p)) * (run ? 0.75 : 0.35); r.elbowR.rotation.x = -0.25 - Math.max(0, -Math.sin(p)) * (run ? 0.75 : 0.35);
    r.torso.rotation.x = run ? -0.16 : -0.045; r.torso.rotation.y = Math.sin(p) * 0.07;
    r.hips.position.y = 0.94 + Math.abs(Math.sin(p)) * (run ? 0.045 : 0.022) - (run ? 0.02 : 0);
    r.head.rotation.x = run ? 0.1 : 0.02;
  } else if (mode === 'sit') {
    r.hips.position.y = 0.55; r.legL.rotation.x = -1.45; r.legR.rotation.x = -1.45; r.kneeL.rotation.x = 1.35; r.kneeR.rotation.x = 1.35;
    r.torso.rotation.x = 0.05; r.armL.rotation.x = -0.35; r.armR.rotation.x = -0.35; r.elbowL.rotation.x = -0.85; r.elbowR.rotation.x = -0.85;
    if (ud.look?.phone) { r.armR.rotation.x = -0.95; r.armR.rotation.z = 0.25; r.elbowR.rotation.x = -1.25; r.head.rotation.x = 0.35; r.head.rotation.y = 0.1; }
  } else if (mode === 'drive') {
    r.hips.position.y = 0.56; r.legL.rotation.x = -1.15; r.legR.rotation.x = -1.15; r.kneeL.rotation.x = 1.15; r.kneeR.rotation.x = 1.15;
    r.armL.rotation.x = -1.0; r.armR.rotation.x = -1.0; r.elbowL.rotation.x = -0.55; r.elbowR.rotation.x = -0.55;
  } else if (mode === 'talk') {
    r.armR.rotation.x = -0.55 + Math.sin(t * 3.5) * 0.18; r.armR.rotation.z = -0.35; r.elbowR.rotation.x = -1.15 - Math.sin(t * 2.2) * 0.25;
    r.armL.rotation.x = -0.18; r.elbowL.rotation.x = -0.55; r.torso.rotation.y = Math.sin(t * 1.3) * 0.09;
    r.head.rotation.y = Math.sin(t * 1.7) * 0.15; r.head.rotation.x = Math.sin(t * 2.3) * 0.05; r.head.position.y = 0.82 + Math.sin(t * 2) * 0.004;
  } else if (mode === 'phone') {
    r.armR.rotation.x = -1.9; r.armR.rotation.z = 0.35; r.elbowR.rotation.x = -1.55; r.head.rotation.x = 0.22; r.head.rotation.y = 0.12; r.armL.rotation.x = 0.08; r.elbowL.rotation.x = -0.25;
    r.torso.rotation.x = 0.03 + Math.sin(t * 1.1) * 0.01; r.hips.rotation.z = Math.sin(t * 0.7) * 0.015;
  } else if (mode === 'cuffed') {
    r.cuffs.visible = true; r.armL.rotation.x = 0.65; r.armL.rotation.z = -0.15; r.armR.rotation.x = 0.65; r.armR.rotation.z = 0.15; r.elbowL.rotation.x = 0.95; r.elbowR.rotation.x = 0.95;
    r.torso.rotation.x = 0.13; r.head.rotation.x = -0.05; r.legL.rotation.x = Math.sin(t * 1.2) * 0.04; r.hips.position.y = 0.92;
  } else if (mode === 'cuffed_sit') {
    r.cuffs.visible = true; r.hips.position.y = 0.55; r.legL.rotation.x = -1.45; r.legR.rotation.x = -1.45; r.kneeL.rotation.x = 1.35; r.kneeR.rotation.x = 1.35;
    r.armL.rotation.x = 0.55; r.armR.rotation.x = 0.55; r.elbowL.rotation.x = 0.95; r.elbowR.rotation.x = 0.95; r.torso.rotation.x = 0.1;
  } else if (mode === 'aim') {
    r.pistol.visible = true; r.armR.rotation.x = -1.5; r.armR.rotation.z = 0.05; r.elbowR.rotation.x = -0.1; r.armL.rotation.x = -1.35; r.armL.rotation.z = -0.35; r.elbowL.rotation.x = -0.45; r.torso.rotation.y = 0.12; r.legL.rotation.x = -0.12; r.legR.rotation.x = 0.12;
  } else if (mode === 'cpr') {
    r.hips.position.y = 0.66; r.torso.rotation.x = -0.35; r.legL.rotation.x = -1.15; r.legR.rotation.x = -1.15; r.kneeL.rotation.x = 1.9; r.kneeR.rotation.x = 1.9;
    r.armL.rotation.x = -1.35 + Math.sin(t * 7) * 0.16; r.armR.rotation.x = -1.35 + Math.sin(t * 7) * 0.16; r.elbowL.rotation.x = -0.15; r.elbowR.rotation.x = -0.15;
  } else if (mode === 'wave') {
    r.armR.rotation.x = -0.2; r.armR.rotation.z = -2.3 + Math.sin(t * 5) * 0.25; r.elbowR.rotation.x = -0.25; r.head.rotation.y = Math.sin(t * 1.3) * 0.1;
  } else if (mode === 'run_away') {
    r.legL.rotation.x = -Math.sin(p * 1.3) * 1.0; r.legR.rotation.x = Math.sin(p * 1.3) * 1.0; r.kneeL.rotation.x = Math.max(0, Math.sin(p * 1.3 - 0.8)) * 1.1; r.kneeR.rotation.x = Math.max(0, Math.sin(p * 1.3 - 0.8 + Math.PI)) * 1.1;
    r.armL.rotation.x = Math.sin(p * 1.3) * 1.1; r.armR.rotation.x = -Math.sin(p * 1.3) * 1.1; r.elbowL.rotation.x = -1.0; r.elbowR.rotation.x = -1.0; r.torso.rotation.x = -0.22;
  } else {
    // idle
    r.hips.position.y = 0.94 + Math.sin(t * 1.8) * 0.004; r.torso.rotation.x = Math.sin(t * 1.8) * 0.012;
    r.armL.rotation.x = Math.sin(t * 1.3) * 0.035; r.armR.rotation.x = -Math.sin(t * 1.3) * 0.035; r.elbowL.rotation.x = -0.16; r.elbowR.rotation.x = -0.16;
    r.head.rotation.y = Math.sin(t * 0.55) * 0.22; r.head.rotation.x = Math.sin(t * 0.8) * 0.03;
    r.legL.rotation.x = 0.02; r.legR.rotation.x = -0.02;
  }
  if (ud.look?.phone && mode === 'idle') {
    r.armR.rotation.x = -1.05; r.armR.rotation.z = 0.25; r.elbowR.rotation.x = -1.25; r.head.rotation.x = 0.42; r.head.rotation.y = Math.sin(t * 0.5) * 0.12;
    r.armL.rotation.x = -0.45; r.elbowL.rotation.x = -0.9;
  }
}

export function applyUniformColors(human, uniformId) {
  // Updates descriptive colors on a simple clone model where feasible. Used by preview/locker via rebuild.
  human.userData.uniformId = uniformId;
}

export function randomCivilian(overrides = {}) {
  const style = pick(['casual', 'casual', 'casual', 'business', 'worker', 'student', 'senior', 'athletic']);
  const base = {
    skin: pick(SKIN), hair: pick(HAIR), hairStyle: pick(['short', 'short', 'short', 'long', 'bun', 'fade', 'bald']),
    gender: Math.random() < 0.5 ? 'm' : 'f', shirt: pick(SHIRTS), pants: pick(PANTS), sleeve: Math.random() < 0.65 ? 'short' : 'long',
    role: 'civilian', build: 0.94 + Math.random() * 0.16, scale: 0.93 + Math.random() * 0.13,
    accessories: {}, hatStyle: Math.random() < 0.16 ? pick(['cowboy', 'beanie', 'hardhat']) : null,
  };
  if (style === 'business') { base.shirt = pick([0xe4e1d8, 0x9db5cc, 0xd7c7ad, 0xf0f0ec]); base.tie = Math.random() < 0.6; base.sleeve = 'long'; base.pants = pick([0x242b36, 0x3b3f47]); base.hairStyle = pick(['short', 'fade', 'bun']); }
  if (style === 'worker') { base.shirt = pick([0xd68a2e, 0xd9d43c, 0x365d82]); base.accessories = { highvis: Math.random() < 0.5 }; base.hatStyle = Math.random() < 0.5 ? 'hardhat' : null; base.sleeve = 'long'; base.pants = pick([0x3a4a5c, 0x4a4338, 0x2f3b31]); }
  if (style === 'athletic') { base.shirt = pick([0xc23a32, 0x2f73b8, 0x3b9558, 0xe0e0dc]); base.pants = pick([0x22262d, 0x515966]); base.sleeve = 'short'; base.scale += 0.02; }
  if (style === 'senior') { base.hair = pick([0xc9c9c9, 0xd8d4ca, 0x9a958c]); base.hairStyle = pick(['short', 'bald', 'bun']); base.scale = 0.9 + Math.random() * 0.05; base.shirt = pick([0x9a8f7b, 0x7b8797, 0xb7a58f, 0x6e8570]); base.sleeve = 'long'; }
  return { ...base, ...overrides };
}
