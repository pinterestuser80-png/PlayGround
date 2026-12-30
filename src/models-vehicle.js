// Procedural police / civilian vehicles with detailed player versions and merged NPC versions.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { makeLiveryTexture, makeGlowTexture } from './textures.js';

let GLOW = null;
const glowTex = () => (GLOW ||= makeGlowTexture());
const decalCache = new Map();
function liveryTex(spec) {
  const key = `${spec.livery}|${spec.unit || ''}`;
  if (!decalCache.has(key)) decalCache.set(key, makeLiveryTexture(spec.livery, spec.unit || ''));
  return decalCache.get(key);
}

const matCache = new Map();
function sharedMat(key, make) { if (!matCache.has(key)) matCache.set(key, make()); return matCache.get(key); }
const paintFor = (hex) => sharedMat('paint' + hex, () => new THREE.MeshPhysicalMaterial({ color: hex, metalness: 0.62, roughness: 0.26, clearcoat: 1.0, clearcoatRoughness: 0.1, envMapIntensity: 1.15 }));
const M = {
  trim: () => sharedMat('trim', () => new THREE.MeshStandardMaterial({ color: 0x101216, roughness: 0.55, metalness: 0.25 })),
  rubber: () => sharedMat('rubber', () => new THREE.MeshStandardMaterial({ color: 0x111214, roughness: 0.92, metalness: 0.0 })),
  rim: () => sharedMat('rim', () => new THREE.MeshStandardMaterial({ color: 0xb8bdc4, roughness: 0.28, metalness: 0.9 })),
  chrome: () => sharedMat('chrome', () => new THREE.MeshStandardMaterial({ color: 0xd7dce2, roughness: 0.16, metalness: 1.0 })),
  glass: () => sharedMat('glass', () => new THREE.MeshPhysicalMaterial({ color: 0x122536, metalness: 0.45, roughness: 0.06, transparent: true, opacity: 0.86, envMapIntensity: 1.8, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false })),
  interior: () => sharedMat('interior', () => new THREE.MeshStandardMaterial({ color: 0x15181d, roughness: 0.9, metalness: 0.05 })),
  seat: () => sharedMat('seat', () => new THREE.MeshStandardMaterial({ color: 0x23272d, roughness: 0.85, metalness: 0.02 })),
  plate: () => sharedMat('plate', () => new THREE.MeshStandardMaterial({ color: 0xe7e8e2, roughness: 0.6, metalness: 0.2 })),
  screen: () => sharedMat('screen', () => new THREE.MeshStandardMaterial({ color: 0x0c2433, emissive: 0x2e9bd6, emissiveIntensity: 0.9, roughness: 0.25 })),
  cage: () => sharedMat('cage', () => new THREE.MeshStandardMaterial({ color: 0x1b2026, roughness: 0.45, metalness: 0.65 })),
};

function makeProfile(cls, L, beltY, lowY) {
  const rearZ = -L / 2, frontZ = L / 2;
  let cfg;
  if (cls === 'sedan') cfg = { cbf: 1.02, cbr: -1.58, rf: 0.36, rr: -1.02, beltBack: beltY + 0.02 };
  else if (cls === 'suv') cfg = { cbf: 1.18, cbr: -L / 2 + 0.08, rf: 0.66, rr: -L / 2 + 0.27, beltBack: beltY + 0.05 };
  else if (cls === 'van') cfg = { cbf: 1.34, cbr: -L / 2 + 0.05, rf: 0.98, rr: -L / 2 + 0.11, beltBack: beltY + 0.06 };
  else if (cls === 'pickup') cfg = { cbf: 1.16, cbr: -0.62, rf: 0.62, rr: -0.44, beltBack: beltY - 0.04 };
  else if (cls === 'fire') cfg = { cbf: 1.75, cbr: -L / 2 + 0.05, rf: 1.35, rr: -L / 2 + 0.05, beltBack: beltY + 0.04 };
  else cfg = { cbf: 1.18, cbr: -L / 2 + 0.08, rf: 0.66, rr: -L / 2 + 0.27, beltBack: beltY + 0.05 };
  cfg.rearZ = rearZ; cfg.frontZ = frontZ;
  return cfg;
}

function makeCabinGeometry(cfg, beltY, roofY, W) {
  const yb = beltY + 0.02, yt = roofY - 0.035, wb = W / 2 - 0.075, wt = W / 2 - 0.17;
  const bf = cfg.cbf, br = cfg.cbr, tf = cfg.rf, tr = cfg.rr;
  const v = [
    // bottom: rear-left(+X), rear-right(-X), front-right(-X), front-left(+X)
    [wb, yb, br], [-wb, yb, br], [-wb, yb, bf], [wb, yb, bf],
    // top
    [wt, yt, tr], [-wt, yt, tr], [-wt, yt, tf], [wt, yt, tf],
  ];
  const quads = [
    [2, 1, 5, 6], // front windshield (windshield faces forward)
    [0, 3, 7, 4], // rear window
    [3, 2, 6, 7], // left side (+X)
    [1, 0, 4, 5], // right side (-X)
  ];
  const pos = [], uv = [];
  for (const q of quads) {
    const [a, b, c, d] = q;
    for (const i of [a, b, c, a, c, d]) { pos.push(...v[i]); uv.push(0.1, 0.1); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.computeVertexNormals();
  return g;
}

function addBar(parent, p1, p2, thick, material, depth = thick) {
  const a = new THREE.Vector3(...p1), b = new THREE.Vector3(...p2);
  const dir = b.clone().sub(a); const len = dir.length();
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(thick, len, depth), material);
  mesh.position.copy(a).add(b).multiplyScalar(0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  mesh.castShadow = true; parent.add(mesh); return mesh;
}

function makeWheel(r, width, mats) {
  const spin = new THREE.Group();
  const tire = new THREE.Mesh(new THREE.CylinderGeometry(r, r, width, 22, 1), mats.rubber); tire.rotation.z = Math.PI / 2; tire.castShadow = true; spin.add(tire);
  const rim = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.63, r * 0.63, width + 0.012, 18, 1), mats.rim); rim.rotation.z = Math.PI / 2; spin.add(rim);
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.22, r * 0.22, width + 0.03, 12), mats.trim); hub.rotation.z = Math.PI / 2; spin.add(hub);
  for (let i = 0; i < 5; i++) { const sp = new THREE.Mesh(new THREE.BoxGeometry(width + 0.022, r * 0.115, r * 1.14), mats.rim); sp.rotation.x = (i * Math.PI) / 5; spin.add(sp); }
  // dark inner disc to give depth
  const inset = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.5, r * 0.5, width + 0.02, 18), mats.trim); inset.rotation.z = Math.PI / 2; spin.add(inset);
  for (let i = 0; i < 5; i++) { const sp = new THREE.Mesh(new THREE.BoxGeometry(width + 0.032, r * 0.1, r * 1.05), mats.rim); sp.rotation.x = (i * Math.PI) / 5; spin.add(sp); }
  return spin;
}

function normalizeGeo(g) {
  const out = g.index ? g.toNonIndexed() : g.clone();
  for (const name of ['position', 'normal', 'uv']) {
    if (!out.attributes[name]) {
      const count = out.attributes.position.count;
      const size = name === 'uv' ? 2 : 3;
      out.setAttribute(name, new THREE.Float32BufferAttribute(new Float32Array(count * size), size));
    }
  }
  // keep only common attributes
  for (const k of Object.keys(out.attributes)) if (!['position', 'normal', 'uv'].includes(k)) out.deleteAttribute(k);
  return out;
}

function mergeStaticGroup(group) {
  group.updateMatrixWorld(true);
  const buckets = new Map();
  const inv = new THREE.Matrix4().copy(group.matrixWorld).invert();
  const local = new THREE.Matrix4();
  group.traverse((obj) => {
    if (!obj.isMesh || Array.isArray(obj.material)) return;
    const geo = normalizeGeo(obj.geometry);
    local.multiplyMatrices(inv, obj.matrixWorld);
    geo.applyMatrix4(local);
    if (!buckets.has(obj.material)) buckets.set(obj.material, []);
    buckets.get(obj.material).push(geo);
  });
  const out = new THREE.Group();
  for (const [material, geos] of buckets) {
    const merged = mergeGeometries(geos, false);
    if (!merged) { geos.forEach(g => g.dispose()); continue; }
    const mesh = new THREE.Mesh(merged, material); mesh.castShadow = true; mesh.receiveShadow = false; out.add(mesh);
    geos.forEach(g => g.dispose());
  }
  return out;
}

export function createVehicle(spec, opts = {}) {
  const npc = !!opts.npc;
  const L = spec.length, W = spec.width, H = spec.height, cls = spec.cls || 'sedan';
  const wheelR = spec.wheelR || 0.34;
  const cfg = makeProfile(cls, L, cls === 'sedan' ? H * 0.63 : cls === 'suv' ? H * 0.59 : cls === 'van' ? H * 0.53 : cls === 'pickup' ? H * 0.59 : H * 0.46, cls === 'sedan' ? 0.27 : cls === 'suv' ? 0.33 : cls === 'pickup' ? 0.38 : cls === 'van' ? 0.31 : 0.46);
  const beltY = cls === 'sedan' ? H * 0.63 : cls === 'suv' ? H * 0.59 : cls === 'van' ? H * 0.53 : cls === 'pickup' ? H * 0.59 : H * 0.46;
  const lowY = cls === 'sedan' ? 0.27 : cls === 'suv' ? 0.33 : cls === 'pickup' ? 0.38 : cls === 'van' ? 0.31 : 0.46;
  const roofY = H - 0.04;
  const bv = 0.055;

  const root = new THREE.Group(); root.name = spec.id || 'vehicle';
  const chassis = new THREE.Group(); root.add(chassis);
  const statics = new THREE.Group(); chassis.add(statics);
  const dynamic = new THREE.Group(); chassis.add(dynamic);

  const paintMat = paintFor(spec.paint);
  const paint2Mat = paintFor(spec.paint2 ?? 0x1a2a42);
  const M_trim = M.trim(), M_rubber = M.rubber(), M_rim = M.rim(), M_chrome = M.chrome(), M_glass = M.glass(), M_int = M.interior(), M_seat = M.seat();

  // ---- Lower body silhouette ----
  const shape = new THREE.Shape();
  const rZ = cfg.rearZ, fZ = cfg.frontZ;
  const pts = cls === 'sedan' ? [
    [rZ + 0.05, lowY], [rZ, lowY + 0.18], [rZ + 0.015, beltY - 0.1], [rZ + 0.15, beltY + 0.01], [cfg.cbr, beltY + 0.045],
    [cfg.cbf, beltY + 0.035], [fZ - 0.62, beltY - 0.08], [fZ - 0.1, beltY - 0.19], [fZ, lowY + 0.25], [fZ - 0.06, lowY + 0.02], [rZ + 0.1, lowY],
  ] : cls === 'pickup' ? [
    [rZ + 0.05, lowY], [rZ, lowY + 0.2], [rZ, beltY - 0.02], [cfg.cbr, beltY + 0.01], [cfg.cbf, beltY + 0.035],
    [fZ - 0.62, beltY - 0.09], [fZ - 0.1, beltY - 0.2], [fZ, lowY + 0.25], [fZ - 0.06, lowY + 0.02], [rZ + 0.1, lowY],
  ] : [
    [rZ + 0.05, lowY], [rZ, lowY + 0.22], [rZ, beltY - 0.05], [rZ + 0.12, cfg.beltBack], [cfg.cbr, beltY + 0.05],
    [cfg.cbf, beltY + 0.035], [fZ - (cls === 'fire' ? 0.7 : 0.6), beltY - 0.11], [fZ - 0.1, beltY - 0.24], [fZ, lowY + 0.28], [fZ - 0.06, lowY + 0.02], [rZ + 0.1, lowY],
  ];
  shape.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) shape.lineTo(pts[i][0], pts[i][1]); shape.closePath();
  const bodyGeo = new THREE.ExtrudeGeometry(shape, { depth: W, bevelEnabled: true, bevelSegments: 3, steps: 1, bevelSize: bv, bevelThickness: bv, curveSegments: 6 });
  bodyGeo.translate(0, 0, -W / 2); bodyGeo.rotateY(-Math.PI / 2);
  const body = new THREE.Mesh(bodyGeo, paintMat); body.castShadow = true; statics.add(body);

  // ---- Cabin glass, roof, pillars ----
  const cabin = new THREE.Mesh(makeCabinGeometry(cfg, beltY, roofY, W), M_glass); cabin.renderOrder = 2; dynamic.add(cabin);
  const roofW = W - 0.34 + 0.06, roofLen = Math.abs(cfg.rf - cfg.rr) + 0.16, roofCZ = (cfg.rf + cfg.rr) / 2;
  const roofPaint = (spec.livery === 'highway' || spec.livery === 'traffic') ? paint2Mat : paintMat;
  const roof = new THREE.Mesh(new RoundedBoxGeometry(roofW, 0.075, roofLen, 2, 0.035), roofPaint); roof.position.set(0, roofY - 0.005, roofCZ); roof.castShadow = true; statics.add(roof);
  const wb = W / 2 - 0.075, wt = W / 2 - 0.17, yb = beltY + 0.02, yt = roofY - 0.03;
  for (const s of [-1, 1]) {
    // A, B, C pillars
    addBar(statics, [s * wb, yb, cfg.cbf], [s * wt, yt, cfg.rf], 0.075, paintMat, 0.085);
    addBar(statics, [s * wb, yb, cfg.cbr], [s * wt, yt, cfg.rr], 0.085, paintMat, 0.095);
    const zm = (cfg.rf + cfg.rr) / 2 + (cfg.rf - cfg.rr) * 0.08;
    addBar(statics, [s * (wb - 0.004), yb, zm], [s * (wt - 0.004), yt, zm], 0.065, M_trim, 0.075);
    // upper window trim
    addBar(statics, [s * wt, yt + 0.01, cfg.rr], [s * wt, yt + 0.01, cfg.rf], 0.06, M_trim, 0.055);
  }
  // roof rails for SUV / transport
  if (cls === 'suv' || cls === 'van') {
    for (const s of [-1, 1]) addBar(statics, [s * (roofW / 2 - 0.1), roofY + 0.055, cfg.rr + 0.25], [s * (roofW / 2 - 0.1), roofY + 0.055, cfg.rf - 0.15], 0.04, M_trim);
  }

  // ---- Wheel arches ----
  const wheelZFront = L * 0.31, wheelZRear = -L * 0.305;
  for (const s of [-1, 1]) for (const wz of [wheelZFront, wheelZRear]) {
    const arch = new THREE.Mesh(new THREE.CircleGeometry(wheelR + 0.075, 24), M_trim);
    arch.position.set(s * (W / 2 + bv + 0.006), wheelR + 0.02, wz); arch.rotation.y = s * Math.PI / 2; statics.add(arch);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(wheelR + 0.065, 0.032, 6, 22, Math.PI), paintMat);
    ring.position.set(s * (W / 2 + bv + 0.025), wheelR + 0.02, wz); ring.rotation.y = s * Math.PI / 2; statics.add(ring);
  }

  // ---- Wheels ----
  const wheels = [], steerWheels = [];
  const matSet = { rubber: M_rubber, rim: M_rim, trim: M_trim };
  if (npc) {
    // Lightweight wheels merged into the static batch (2 extra draw calls per car total).
    for (const s of [-1, 1]) for (const wz of [wheelZFront, wheelZRear]) {
      const tire = new THREE.Mesh(new THREE.CylinderGeometry(wheelR, wheelR, 0.25, 14, 1), M_rubber); tire.rotation.z = Math.PI / 2; tire.position.set(s * (W / 2 + bv - 0.09), wheelR, wz); statics.add(tire);
      const rim = new THREE.Mesh(new THREE.CylinderGeometry(wheelR * 0.6, wheelR * 0.6, 0.262, 10, 1), M_rim); rim.rotation.z = Math.PI / 2; rim.position.set(s * (W / 2 + bv - 0.09), wheelR, wz); statics.add(rim);
    }
  } else {
    for (const s of [-1, 1]) for (const [wz, front] of [[wheelZFront, true], [wheelZRear, false]]) {
      const spin = makeWheel(wheelR, 0.25, matSet);
      const holder = new THREE.Group(); holder.position.set(s * (W / 2 + bv - 0.09), wheelR, wz); holder.add(spin);
      if (front) { const steer = new THREE.Group(); steer.position.set(s * (W / 2 + bv - 0.09), wheelR, wz); steer.add(holder); holder.position.set(0, 0, 0); chassis.add(steer); steerWheels.push(steer); }
      else chassis.add(holder);
      wheels.push(spin);
    }
  }

  // ---- Hood stripes / roof number accents ----
  const stripeMat = spec.livery === 'unmarked' ? paintMat : paint2Mat;
  if (spec.livery !== 'unmarked' && (cls === 'sedan' || cls === 'suv' || cls === 'pickup' || cls === 'van' || cls === 'fire')) {
    const zH0 = cfg.cbf + 0.12, zH1 = fZ - 0.18, yH0 = beltY + 0.06, yH1 = beltY - 0.205;
    const lenH = Math.hypot(zH1 - zH0, yH1 - yH0);
    const hood = new THREE.Mesh(new RoundedBoxGeometry(0.62, 0.022, lenH, 2, 0.01), stripeMat);
    hood.position.set(0, (yH0 + yH1) / 2 + 0.075, (zH0 + zH1) / 2); hood.rotation.x = Math.atan2(yH0 - yH1, zH1 - zH0); statics.add(hood);
    if (cls === 'sedan') {
      const tl = Math.abs(rZ + 0.16 - cfg.cbr) * 0.72;
      const trunkStripe = new THREE.Mesh(new RoundedBoxGeometry(0.62, 0.022, tl, 2, 0.01), stripeMat); trunkStripe.position.set(0, beltY + 0.07, (rZ + 0.16 + cfg.cbr) / 2); statics.add(trunkStripe);
    }
  }
  if (cls === 'pickup') {
    // bed liner
    const bed = new THREE.Mesh(new THREE.BoxGeometry(W - 0.32, 0.04, Math.abs(rZ - cfg.cbr) - 0.36), M_trim); bed.position.set(0, beltY + 0.015, (rZ + cfg.cbr) / 2 - 0.12); statics.add(bed);
  }
  if (cls === 'fire') {
    // rear hose/tanker body and ladder
    const topBox = new THREE.Mesh(new RoundedBoxGeometry(W - 0.2, 0.75, L * 0.68, 2, 0.08), paintMat); topBox.position.set(0, beltY + 0.46, -L * 0.12); topBox.castShadow = true; statics.add(topBox);
    const stripe = new THREE.Mesh(new RoundedBoxGeometry(W - 0.14, 0.14, L * 0.68, 2, 0.03), paint2Mat); stripe.position.set(0, beltY + 0.28, -L * 0.12); statics.add(stripe);
    for (const s of [-1, 1]) addBar(statics, [s * (W / 2 - 0.45), H + 0.02, -L * 0.36], [s * (W / 2 - 0.45), H + 0.02, L * 0.05], 0.06, M_chrome);
    for (let i = 0; i < 7; i++) addBar(statics, [-(W / 2 - 0.45), H + 0.03, -L * 0.36 + i * L * 0.065], [W / 2 - 0.45, H + 0.03, -L * 0.36 + i * L * 0.065], 0.04, M_chrome);
  }

  // ---- Front / rear details ----
  const noseY = lowY + (beltY - lowY) * 0.52;
  const grille = new THREE.Mesh(new RoundedBoxGeometry(0.74, 0.17, 0.07, 2, 0.03), M_trim); grille.position.set(0, noseY + 0.02, fZ + 0.03); statics.add(grille);
  for (let i = -2; i <= 2; i++) { const slat = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.015, 0.025), M_chrome); slat.position.set(0, noseY + 0.02 + i * 0.03, fZ + 0.072); statics.add(slat); }
  const badge = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.035, 16), M_chrome); badge.rotation.x = Math.PI / 2; badge.position.set(0, noseY + 0.02, fZ + 0.085); statics.add(badge);
  const bumperF = new THREE.Mesh(new RoundedBoxGeometry(W * 0.94, 0.18, 0.2, 2, 0.06), M_trim); bumperF.position.set(0, lowY + 0.06, fZ - 0.01); statics.add(bumperF);
  const bumperR = new THREE.Mesh(new RoundedBoxGeometry(W * 0.94, 0.18, 0.2, 2, 0.06), M_trim); bumperR.position.set(0, lowY + 0.06, rZ + 0.01); statics.add(bumperR);
  for (const s of [-1, 1]) {
    const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.05, 0.16, 10), M_chrome); tip.rotation.x = Math.PI / 2; tip.position.set(s * 0.5, lowY + 0.02, rZ - 0.05); statics.add(tip);
    // mirrors
    const mirror = new THREE.Mesh(new RoundedBoxGeometry(0.2, 0.085, 0.12, 2, 0.035), paintMat); mirror.position.set(s * (W / 2 + 0.115), beltY + 0.13, cfg.cbf - 0.24); statics.add(mirror);
    const mg = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.055, 0.085), M_glass); mg.position.set(s * (W / 2 + 0.218), beltY + 0.13, cfg.cbf - 0.24); statics.add(mg);
    // door handles
  }
  // License plates
  const plateF = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.13, 0.025), M.plate); plateF.position.set(0, lowY + 0.14, fZ + 0.095); statics.add(plateF);
  const plateR = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.13, 0.025), M.plate); plateR.position.set(0, lowY + 0.22, rZ - 0.095); statics.add(plateR);

  // Push bar (police)
  if (spec.pushbar && !npc) {
    const pb = M_trim;
    addBar(statics, [-0.46, lowY + 0.22, fZ + 0.24], [0.46, lowY + 0.22, fZ + 0.24], 0.045, pb);
    addBar(statics, [-0.46, lowY + 0.62, fZ + 0.24], [0.46, lowY + 0.62, fZ + 0.24], 0.045, pb);
    addBar(statics, [-0.38, lowY + 0.14, fZ + 0.24], [-0.38, lowY + 0.72, fZ + 0.24], 0.04, pb);
    addBar(statics, [0.38, lowY + 0.14, fZ + 0.24], [0.38, lowY + 0.72, fZ + 0.24], 0.04, pb);
    for (const s of [-0.38, 0.38]) addBar(statics, [s, lowY + 0.38, fZ + 0.24], [s, lowY + 0.38, fZ + 0.06], 0.035, pb);
    for (const s of [-0.2, 0.2]) { const rub = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.05, 10), M_rubber); rub.rotation.x = Math.PI / 2; rub.position.set(s, lowY + 0.42, fZ + 0.29); statics.add(rub); }
  }
  if (spec.spotlight && !npc) {
    const stalk = addBar(statics, [W / 2 + 0.04, beltY + 0.15, cfg.cbf - 0.36], [W / 2 + 0.14, beltY + 0.32, cfg.cbf - 0.36], 0.035, M_trim);
    const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.06, 0.19, 12), M_trim); lamp.rotation.x = Math.PI / 2; lamp.position.set(W / 2 + 0.14, beltY + 0.38, cfg.cbf - 0.3); statics.add(lamp);
    const lens = new THREE.Mesh(new THREE.CircleGeometry(0.064, 12), sharedMat('spotlens', () => new THREE.MeshStandardMaterial({ color: 0xe7edf2, roughness: 0.2, metalness: 0.6 }))); lens.position.set(W / 2 + 0.14, beltY + 0.38, cfg.cbf - 0.2); statics.add(lens);
  }
  if (spec.livery !== 'unmarked' && !npc) {
    const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.014, 0.72, 6), M_trim); ant.position.set(-0.42, roofY + 0.34, cfg.rr + 0.12); statics.add(ant);
  }

  // ---- Lights (dynamic materials) ----
  const mkEm = (color, intensity = 0.2) => new THREE.MeshStandardMaterial({ color: 0x151515, emissive: color, emissiveIntensity: intensity, roughness: 0.25, metalness: 0.2 });
  const headMat = mkEm(0xfff0cf, 0.25);
  const brakeMat = mkEm(0xff2318, 0.65);
  const reverseMat = mkEm(0xf4f6ff, 0.02);
  const turnLMat = mkEm(0xff9b1f, 0.02), turnRMat = mkEm(0xff9b1f, 0.02);
  const lbRed = mkEm(0xff1a24, 0.06), lbBlue = mkEm(0x1f5bff, 0.06), lbWhite = mkEm(0xf2f6ff, 0.25);
  const headX = W / 2 - 0.35, headY = beltY - (cls === 'sedan' ? 0.2 : cls === 'pickup' ? 0.22 : cls === 'van' ? 0.24 : 0.25);
  const lightsGroup = new THREE.Group(); dynamic.add(lightsGroup);
  for (const s of [-1, 1]) {
    const hl = new THREE.Mesh(new RoundedBoxGeometry(0.4, 0.11, 0.075, 2, 0.035), [headMat, M_chrome, M_chrome, M_chrome, M_chrome, M_chrome]); // single material needed
    hl.material = headMat; hl.position.set(s * headX, headY, fZ + 0.025); hl.rotation.y = s * -0.08; lightsGroup.add(hl);
    const drl = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.022, 0.04), headMat); drl.position.set(s * headX, headY - 0.075, fZ + 0.045); lightsGroup.add(drl);
    // tail lights
    const tl = new THREE.Mesh(new RoundedBoxGeometry(0.42, 0.105, 0.065, 2, 0.03), brakeMat); tl.position.set(s * (W / 2 - 0.31), beltY - 0.14, rZ - 0.02); lightsGroup.add(tl);
    const rev = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.055, 0.055), reverseMat); rev.position.set(s * 0.2, beltY - 0.22, rZ - 0.035); lightsGroup.add(rev);
    // indicators front/rear
    const indF = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.045, 0.05), s > 0 ? turnLMat : turnRMat); indF.position.set(s * (W / 2 - 0.13), headY - 0.04, fZ + 0.03); lightsGroup.add(indF);
    const indR = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.05, 0.05), s > 0 ? turnLMat : turnRMat); indR.position.set(s * (W / 2 - 0.12), beltY - 0.14, rZ - 0.025); lightsGroup.add(indR);
  }

  // ---- Emergency lightbar ----
  let sprites = null, spot = null;
  if (spec.emergency && spec.livery && !['ems', 'fire'].includes(spec.livery)) {
    const lbZ = roofCZ + 0.04; const y0 = roofY + 0.02; const slim = spec.livery === 'unmarked';
    const lb = new THREE.Group(); lb.position.set(0, y0, lbZ);
    const base = new THREE.Mesh(new RoundedBoxGeometry(slim ? W * 0.56 : W * 0.7, slim ? 0.045 : 0.06, 0.3, 2, 0.028), M_trim); base.position.y = slim ? 0.02 : 0.03; lb.add(base);
    const mw = 0.14, md = 0.24, mh = slim ? 0.05 : 0.085, my = slim ? 0.062 : 0.085;
    const redSegs = new THREE.Group(), blueSegs = new THREE.Group(), whiteSegs = new THREE.Group();
    const xs = [-0.5, -0.34, -0.18, 0.18, 0.34, 0.5];
    xs.forEach((fx, i) => {
      const isRed = i < 3, isBlue = i > 2;
      const mat = i === 2 || i === 3 ? (i === 2 ? lbRed : lbBlue) : (isRed ? lbRed : lbBlue);
      const mod = new THREE.Mesh(new RoundedBoxGeometry(mw * W / 1.95, mh, md, 2, 0.02), mat); mod.position.set(fx * W / 1.95, my, 0); lb.add(mod);
    });
    const center = new THREE.Mesh(new RoundedBoxGeometry(0.2, mh * 0.9, md, 2, 0.02), lbWhite); center.position.set(0, my, 0); lb.add(center);
    // secondary front/rear modules for realistic lightbar look
    for (const s of [-1, 1]) { const takedown = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.035, 0.05), lbWhite); takedown.position.set(s * (W / 2 - 0.32), my - 0.01, 0.15); lb.add(takedown); }
    lightsGroup.add(lb);
    if (!npc) {
      // atmospheric glow sprites
      sprites = {};
      for (const [key, color, x] of [['red', 0xff2233, -0.34], ['blue', 0x2f6bff, 0.34], ['white', 0xf2f6ff, 0]]) {
        const sm = new THREE.SpriteMaterial({ map: glowTex(), color, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
        const sp = new THREE.Sprite(sm); sp.position.set(x * W / 1.9, my + roofY + 0.16 + (roofCZ + 0.04 - roofCZ), lbZ); sp.scale.set(2.2, 1.7, 1); root.add(sp); sprites[key] = sp;
      }
    }
  }
  if (spec.livery === 'ems' || spec.livery === 'fire') {
    // simple roof beacon
    const lbZ = cls === 'fire' ? L * 0.26 : cfg.cbf - 0.35; const lb = new THREE.Group(); lb.position.set(0, (cls === 'fire' ? H + 0.03 : roofY + 0.02), lbZ);
    for (const sx of [-0.3, 0.3]) { const mod = new THREE.Mesh(new RoundedBoxGeometry(0.24, 0.09, 0.18, 2, 0.02), sx < 0 ? lbRed : lbBlue); mod.position.set(sx, 0.05, 0); lb.add(mod); }
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.04, 0.22), M_trim); base.position.y = 0.01; lb.add(base);
    lightsGroup.add(lb);
  }

  // ---- Livery decals ----
  if (spec.livery && !npc) {
    const decalMat = new THREE.MeshBasicMaterial({ map: liveryTex(spec), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, toneMapped: true });
    for (const s of [-1, 1]) {
      const plane = new THREE.Mesh(new THREE.PlaneGeometry(2.45, 0.6125), decalMat);
      plane.position.set(s * (W / 2 + bv + 0.03), (beltY + lowY) / 2 + 0.05, cls === 'pickup' ? 0.38 : 0.06);
      plane.rotation.y = s * Math.PI / 2; statics.add(plane);
    }
  }

  // ---- Headlight glow & spotlight ----
  const headSprites = [];
  if (!npc) {
    for (const s of [-1, 1]) {
      const sm = new THREE.SpriteMaterial({ map: glowTex(), color: 0xffe2ad, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
      const sp = new THREE.Sprite(sm); sp.position.set(s * headX, headY, fZ + 0.1); sp.scale.set(1.5, 1.1, 1); root.add(sp); headSprites.push(sp);
    }
    spot = new THREE.SpotLight(0xffe4b3, 0, 60, 0.48, 0.55, 1.35); spot.position.set(0, beltY + 0.3, fZ - 0.2); spot.target.position.set(0, 0.2, fZ + 22); root.add(spot); root.add(spot.target);
  }

  // ---- Player interior, doors, trunk ----
  let doorL = null, doorR = null, trunk = null, steeringWheel = null, screenMat = null, interiorGroup = null;
  if (!npc) {
    interiorGroup = new THREE.Group(); chassis.add(interiorGroup);
    const dash = new THREE.Mesh(new RoundedBoxGeometry(W - 0.3, 0.17, 0.34, 2, 0.06), M_int); dash.position.set(0, beltY + 0.005, cfg.cbf - 0.22); interiorGroup.add(dash);
    const dashTrim = new THREE.Mesh(new THREE.BoxGeometry(W - 0.42, 0.02, 0.2), M_chrome); dashTrim.position.set(0, beltY + 0.095, cfg.cbf - 0.25); interiorGroup.add(dashTrim);
    screenMat = new THREE.MeshStandardMaterial({ color: 0x07141f, emissive: 0x2a8dc4, emissiveIntensity: 1.25, roughness: 0.2 });
    const screen = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.15, 0.025), screenMat); screen.position.set(0, beltY + 0.11, cfg.cbf - 0.24); screen.rotation.x = -0.35; interiorGroup.add(screen);
    // mobile data terminal on dash (small lit panel)
    for (const s of [-1, 1]) {
      const seat = new THREE.Mesh(new RoundedBoxGeometry(0.44, 0.14, 0.5, 2, 0.06), M_seat); seat.position.set(s * 0.42, beltY - 0.1, 0.02); interiorGroup.add(seat);
      const back = new THREE.Mesh(new RoundedBoxGeometry(0.42, 0.62, 0.14, 2, 0.055), M_seat); back.position.set(s * 0.42, beltY + 0.17, -0.25); back.rotation.x = -0.16; interiorGroup.add(back);
      const hr = new THREE.Mesh(new RoundedBoxGeometry(0.25, 0.16, 0.1, 2, 0.04), M_seat); hr.position.set(s * 0.42, beltY + 0.53, -0.3); interiorGroup.add(hr);
    }
    const bench = new THREE.Mesh(new RoundedBoxGeometry(W - 0.36, 0.14, 0.5, 2, 0.06), M_seat); bench.position.set(0, beltY - 0.1, -0.86); interiorGroup.add(bench);
    const benchBack = new THREE.Mesh(new RoundedBoxGeometry(W - 0.36, 0.58, 0.14, 2, 0.055), M_seat); benchBack.position.set(0, beltY + 0.16, -1.12); benchBack.rotation.x = -0.14; interiorGroup.add(benchBack);
    // steering wheel (driver on +X side)
    steeringWheel = new THREE.Group(); steeringWheel.position.set(0.42, beltY + 0.085, cfg.cbf - 0.4); steeringWheel.rotation.x = -0.32;
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.155, 0.023, 8, 22), M_trim); steeringWheel.add(rim);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.04, 10), M_trim); hub.rotation.x = Math.PI / 2; steeringWheel.add(hub);
    addBar(steeringWheel, [-0.15, 0, 0], [0.15, 0, 0], 0.032, M_trim, 0.03); addBar(steeringWheel, [0, -0.15, 0], [0, 0.04, 0], 0.032, M_trim, 0.03);
    interiorGroup.add(steeringWheel);
    // center console
    const consoleM = new THREE.Mesh(new RoundedBoxGeometry(0.24, 0.2, 0.95, 2, 0.04), M_int); consoleM.position.set(0, beltY - 0.02, 0.1); interiorGroup.add(consoleM);
    const shifter = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.03, 0.16, 8), M_trim); shifter.position.set(0, beltY + 0.13, 0.24); interiorGroup.add(shifter);
    if (spec.cage) {
      for (const x of [-0.35, 0.0, 0.35]) addBar(interiorGroup, [x, beltY - 0.14, -0.58], [x, roofY - 0.14, -0.58], 0.035, M.cage);
      addBar(interiorGroup, [-W / 2 + 0.2, beltY + 0.24, -0.58], [W / 2 - 0.2, beltY + 0.24, -0.58], 0.035, M.cage);
      addBar(interiorGroup, [-W / 2 + 0.2, roofY - 0.2, -0.58], [W / 2 - 0.2, roofY - 0.2, -0.58], 0.035, M.cage);
    }
    // doors
    const doorH = beltY - lowY - 0.1, doorY = (beltY + lowY) / 2 + 0.025, hingeZ = cls === 'pickup' ? 0.78 : cfg.cbf - 0.23, doorLen = cls === 'sedan' ? 1.05 : 1.12;
    for (const s of [-1, 1]) {
      const pivot = new THREE.Group(); pivot.position.set(s * (W / 2 + bv + 0.012), doorY, hingeZ); statics.add(pivot);
      const panel = new THREE.Mesh(new RoundedBoxGeometry(0.04, doorH, doorLen, 2, 0.026), paintMat); panel.position.set(0, 0, -doorLen / 2); panel.castShadow = true; pivot.add(panel);
      const handle = new THREE.Mesh(new RoundedBoxGeometry(0.03, 0.035, 0.17, 2, 0.012), M_trim); handle.position.set(s * 0.03, 0.14, -doorLen + 0.2); pivot.add(handle);
      const lowerTrim = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.07, doorLen - 0.08), M_trim); lowerTrim.position.set(s * 0.03, -doorH / 2 + 0.09, -doorLen / 2); pivot.add(lowerTrim);
      if (s > 0) doorL = pivot; else doorR = pivot;
    }
    // trunk lid (sedans) / tailgate accent (others)
    if (cls === 'sedan') {
      const lidLen = Math.abs(rZ + 0.16 - (cfg.cbr - 0.02)) * 0.94 + 0.1;
      trunk = new THREE.Group(); trunk.position.set(0, beltY + 0.075, cfg.cbr - 0.02); statics.add(trunk);
      const lid = new THREE.Mesh(new RoundedBoxGeometry(W * 0.84, 0.04, lidLen, 2, 0.025), paintMat); lid.position.set(0, 0, -lidLen / 2); lid.castShadow = true; trunk.add(lid);
      if (spec.livery !== 'unmarked') { const st = new THREE.Mesh(new RoundedBoxGeometry(0.62, 0.022, lidLen * 0.72, 2, 0.01), paint2Mat); st.position.set(0, 0.03, -lidLen / 2); trunk.add(st); }
      const spoiler = new THREE.Mesh(new RoundedBoxGeometry(W * 0.8, 0.035, 0.13, 2, 0.015), spec.livery === 'unmarked' ? paintMat : paintMat); spoiler.position.set(0, 0.065, -lidLen + 0.12); trunk.add(spoiler);
    } else if (cls === 'pickup') {
      trunk = new THREE.Group(); trunk.position.set(0, beltY + 0.01, rZ + 0.04); statics.add(trunk);
      const lid = new THREE.Mesh(new RoundedBoxGeometry(W * 0.84, 0.07, 0.06, 2, 0.025), paintMat); lid.position.set(0, 0.0, 0); trunk.add(lid);
    }
  } else {
    // NPC police need a subtle lightbar glow? no.
  }

  // ---- merge NPC statics and light meshes (materials stay dynamic for brake/lightbar state) ----
  if (npc) {
    const merged = mergeStaticGroup(statics);
    chassis.remove(statics); chassis.add(merged);
    const mergedLights = mergeStaticGroup(lightsGroup);
    dynamic.remove(lightsGroup); dynamic.add(mergedLights);
  }

  const info = {
    spec, root, chassis, wheels, steerWheels, wheelR,
    doorL, doorR, trunk, steeringWheel, screenMat,
    doorOpen: 0, trunkOpen: 0,
    lights: { headMat, brakeMat, reverseMat, turnLMat, turnRMat, lbRed, lbBlue, lbWhite, sprites, headSprites, spot, on: false, emergency: false, sirenMode: 0, brake: false, reverse: false, turnL: 0, turnR: 0, flashT: 0 },
    damage: 0, interior: interiorGroup,
  };
  root.userData.vehicle = info;
  root.traverse(o => { if (o.isMesh) { if (o.castShadow === undefined) o.castShadow = true; } });
  return root;
}

// Update cosmetic vehicle light & wheel visuals each frame. state from sim.
export function updateVehicleVisuals(veh, dt, st = {}) {
  const info = veh.userData.vehicle; if (!info) return;
  const L = info.lights;
  const speed = st.speed || 0, steer = st.steer || 0;
  info.wheels.forEach(w => { w.rotation.x += (speed / info.wheelR) * dt; });
  info.steerWheels.forEach(s => { s.rotation.y = THREE.MathUtils.lerp(s.rotation.y, steer * 0.52, Math.min(1, dt * 10)); });
  if (info.steeringWheel) info.steeringWheel.rotation.z = -steer * 1.6;
  // body roll & pitch
  const targetRoll = THREE.MathUtils.clamp(-steer * Math.min(Math.abs(speed) / 28, 1) * 0.07, -0.08, 0.08);
  const targetPitch = THREE.MathUtils.clamp((st.accelVis || 0) * 0.012, -0.035, 0.035);
  info.chassis.rotation.z = THREE.MathUtils.lerp(info.chassis.rotation.z, targetRoll, Math.min(1, dt * 5));
  info.chassis.rotation.x = THREE.MathUtils.lerp(info.chassis.rotation.x, targetPitch, Math.min(1, dt * 5));
  info.chassis.position.y = THREE.MathUtils.lerp(info.chassis.position.y, Math.abs(st.roll || 0) * 0.025, Math.min(1, dt * 5));

  L.brake = !!st.braking; L.reverse = speed < -0.3;
  L.headMat.emissiveIntensity = L.on ? 3.2 : 0.22;
  L.brakeMat.emissiveIntensity = L.brake ? 3.0 : (L.on ? 1.2 : 0.62);
  L.reverseMat.emissiveIntensity = L.reverse ? 2.4 : 0.02;
  // indicators
  L.turnL = st.turnL ? 1 : 0; L.turnR = st.turnR ? 1 : 0;
  const blink = (performance.now() * 0.001) % 0.8 < 0.42 ? 3.0 : 0.02;
  L.turnLMat.emissiveIntensity = L.turnL ? blink : 0.02; L.turnRMat.emissiveIntensity = L.turnR ? blink : 0.02;
  // headlight sprites / spotlight
  const bright = L.on ? 1 : 0;
  L.headSprites.forEach(s => { s.material.opacity = bright * (st.night ? 0.85 : 0.25); s.visible = bright > 0.01; });
  if (L.spot) L.spot.intensity = L.on && st.night ? 170 : 0;
  // emergency lights
  if (st.emergency) {
    L.flashT += dt;
    const t = L.flashT;
    const mode = st.sirenMode || 0;
    let red = 0, blue = 0, white = 0;
    if (mode === 0 || mode === 3) { // alternating wig-wag
      const p = t % 0.62; red = p < 0.26 ? 1 : 0; blue = p >= 0.31 && p < 0.57 ? 1 : 0;
    } else if (mode === 1) { // rapid yelp
      const p = t % 0.32; red = p < 0.13 ? 1 : 0; blue = p >= 0.16 && p < 0.29 ? 1 : 0;
    } else if (mode === 2) { // hi-lo steady alternating with white strobe
      const p = t % 1.0; red = p < 0.5 ? 1 : 0; blue = p >= 0.5 ? 1 : 0; white = (t % 0.18) < 0.05 ? 1 : 0;
    } else { const p = t % 0.9; red = p < 0.12 || (p > 0.3 && p < 0.42) ? 1 : 0; blue = (p > 0.15 && p < 0.27) || (p > 0.45 && p < 0.57) ? 1 : 0; white = p < 0.06 ? 1 : 0; }
    const rI = 0.1 + red * 4.2, bI = 0.1 + blue * 4.6, wI = 0.15 + white * 3.0;
    L.lbRed.emissiveIntensity = rI; L.lbBlue.emissiveIntensity = bI; L.lbWhite.emissiveIntensity = wI;
    if (L.sprites) {
      L.sprites.red.material.opacity = red * 0.85; L.sprites.blue.material.opacity = blue * 0.9; L.sprites.white.material.opacity = white * 0.55;
      L.sprites.red.visible = L.sprites.blue.visible = L.sprites.white.visible = true;
    }
  } else {
    L.lbRed.emissiveIntensity = 0.06; L.lbBlue.emissiveIntensity = 0.06; L.lbWhite.emissiveIntensity = st.night && !st.emergency ? 0.1 : 0.25;
    if (L.sprites) { L.sprites.red.material.opacity = 0; L.sprites.blue.material.opacity = 0; L.sprites.white.material.opacity = 0; }
  }
  // doors / trunk
  const dTarget = st.doorOpen ? 1 : 0;
  info.doorOpen = THREE.MathUtils.lerp(info.doorOpen, dTarget, Math.min(1, dt * 8));
  const ang = info.doorOpen * 1.08;
  if (info.doorL) info.doorL.rotation.y = -ang; if (info.doorR) info.doorR.rotation.y = ang;
  const tTarget = st.trunkOpen ? 1 : 0;
  info.trunkOpen = THREE.MathUtils.lerp(info.trunkOpen, tTarget, Math.min(1, dt * 7));
  if (info.trunk) info.trunk.rotation.x = info.trunkOpen * 1.05;
}

// Generic civilian spec builder
export function civilianSpec(opts = {}) {
  const cls = opts.cls || 'sedan';
  const dims = {
    sedan: { length: 4.7, width: 1.86, height: 1.42, wheelR: 0.33 }, suv: { length: 4.8, width: 1.98, height: 1.74, wheelR: 0.38 },
    pickup: { length: 5.35, width: 2.02, height: 1.82, wheelR: 0.4 }, van: { length: 5.35, width: 2.0, height: 2.08, wheelR: 0.37 },
  }[cls];
  return { id: opts.id || 'civilian', cls, livery: null, paint: opts.paint ?? 0xbfc3c8, paint2: 0x1b1e22, ...dims, maxSpeed: opts.maxSpeed || (cls === 'sedan' ? 38 : cls === 'suv' ? 36 : 33), emergency: false, seats: 5 };
}
