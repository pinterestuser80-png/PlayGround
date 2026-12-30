// Low-poly articulated humans: seated passengers, pilots, evacuating survivors,
// rescue crew and physics-tumbling ragdolls with condition indicators.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { mulberry32 } from './data.js';

const SKINS = ['#f0c8a0', '#e0aa7a', '#c68a5c', '#9a6642', '#74492f', '#f5d3b3'];
const SHIRTS = ['#b7473a', '#315c8a', '#3c7f66', '#c48b3a', '#6b4d8c', '#d8d4c8', '#2c3e50', '#b85a7a', '#4f8b9c', '#8c6b4f', '#d9773e'];
const PANTS = ['#2c3340', '#3b3b44', '#4a4d55', '#5b4a3d', '#1e2d45', '#6a6f75'];
const HAIRS = ['#2c211b', '#4a3323', '#80603b', '#c7a35a', '#1b1b1f', '#8f8f8f', '#5a2e1d'];

const bodyMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.88, metalness: 0.02 });
const dotTexCache = {}, dotMatCache = {};
function dotTexture(hex) {
  if (dotTexCache[hex]) return dotTexCache[hex];
  const s = 64, c = document.createElement('canvas'); c.width = s; c.height = s; const x = c.getContext('2d');
  x.beginPath(); x.arc(32, 32, 22, 0, Math.PI * 2); x.fillStyle = hex; x.fill(); x.lineWidth = 6; x.strokeStyle = 'rgba(255,255,255,0.95)'; x.stroke();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; dotTexCache[hex] = t; return t;
}
function getDot(color) {
  if (!dotMatCache[color]) { dotMatCache[color] = new THREE.SpriteMaterial({ map: dotTexture(color), transparent: true, depthTest: true, depthWrite: false, fog: false }); }
  return dotMatCache[color];
}

function colorize(geo, color) {
  const c = new THREE.Color(color); const n = geo.attributes.position.count; const arr = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { arr[i * 3] = c.r; arr[i * 3 + 1] = c.g; arr[i * 3 + 2] = c.b; }
  geo.setAttribute('color', new THREE.BufferAttribute(arr, 3)); return geo;
}
function mergeParts(parts) {
  const geos = parts.map(([geo, color, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1]) => {
    const g = geo.index ? geo.toNonIndexed() : geo.clone();
    g.scale(sx, sy, sz); if (rx) g.rotateX(rx); if (ry) g.rotateY(ry); if (rz) g.rotateZ(rz); g.translate(x, y, z); colorize(g, color); return g;
  });
  const m = mergeGeometries(geos, false); m.computeVertexNormals(); return m;
}

const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const sph = (r, a = 8, b = 6) => new THREE.SphereGeometry(r, a, b);
const cyl = (rt, rb, h, s = 8) => new THREE.CylinderGeometry(rt, rb, h, s);

export class Character {
  constructor(opts = {}) {
    const o = Object.assign({
      skin: SKINS[0], hair: HAIRS[0], shirt: SHIRTS[0], pants: PANTS[0], hat: 'none', vest: 0, scale: 1, style: 'passenger', kind: 'passenger', manifestId: null, dotColor: '#5ee06e'
    }, opts);
    this.opts = o; this.kind = o.kind; this.style = o.style; this.scale = o.scale; this.manifestId = o.manifestId;
    this.standY = 0.59 * o.scale + 0.015;
    this.state = 'stand'; this.phase = Math.random() * 6.28; this.speed = 0; this.vel = new THREE.Vector3(); this.angVel = new THREE.Vector3();
    this.target = null; this.condition = 'ok'; this.dotColor = o.dotColor; this.faceYaw = 0; this.impact = 0; this.rescueTimer = 0; this.downTimer = 0;
    this.group = new THREE.Group(); this.group.name = `character:${o.kind}`;
    this.root = new THREE.Group(); this.group.add(this.root);

    // torso + pelvis (+ optional high-vis vest or suit jacket)
    const torsoParts = [
      [box(0.36, 0.46, 0.2), o.shirt, 0, 0.25, 0],
      [box(0.33, 0.17, 0.2), o.pants, 0, -0.07, 0]
    ];
    if (o.vest) {
      torsoParts.push([box(0.385, 0.33, 0.225), '#d8ef3a', 0, 0.29, 0]);
      torsoParts.push([box(0.39, 0.055, 0.232), '#d7dde0', 0, 0.29, 0]);
      torsoParts.push([box(0.39, 0.055, 0.232), '#d7dde0', 0, 0.17, 0]);
    }
    if (o.kind === 'pilot') {
      torsoParts.push([box(0.39, 0.12, 0.215), '#d7b24c', 0, 0.38, 0]); // epaulettes bar
      torsoParts.push([box(0.08, 0.05, 0.02), '#e8c35c', 0.08, 0.45, 0.105]); torsoParts.push([box(0.08, 0.05, 0.02), '#e8c35c', -0.08, 0.45, 0.105]);
    }
    if (o.kind === 'crew') { torsoParts.push([box(0.37, 0.12, 0.21), '#e8e2d6', 0, 0.43, 0]); }
    this.torso = new THREE.Mesh(mergeParts(torsoParts.map(([g, c, x, y, z]) => { g.translate(x, y, z); return [g, c]; })), bodyMat);
    this.torso.castShadow = false; this.root.add(this.torso);

    // head + hair / cap / helmet
    const hParts = [[sph(0.135, 9, 7), o.skin, 0, 0.68, 0], [sph(0.055, 6, 5), o.skin, 0, 0.675, -0.13]];
    if (o.hat === 'helmet') {
      hParts.push([sph(0.155, 9, 6), o.style === 'rescue' ? '#f2d12c' : (o.style === 'military' ? '#58633f' : '#e7e9ec'), 0, 0.71, 0.005]);
      hParts.push([box(0.24, 0.055, 0.09), '#25313b', 0, 0.695, -0.125]);
    } else if (o.hat === 'pilotcap') {
      hParts.push([cyl(0.145, 0.15, 0.085, 10), '#182b45', 0, 0.815, 0]);
      hParts.push([box(0.22, 0.03, 0.13), '#111a26', 0, 0.775, -0.13]);
      hParts.push([box(0.05, 0.045, 0.02), '#e8c35c', 0, 0.82, -0.145]);
    } else if (o.hat === 'cap') {
      hParts.push([sph(0.14, 8, 5), o.hair, 0, 0.74, 0.015, 0, 0, 0, 1, 0.62, 1]);
    } else {
      hParts.push([sph(0.142, 8, 5), o.hair, 0, 0.725, 0.02, 0, 0, 0, 1, 0.82, 1]);
    }
    this.head = new THREE.Mesh(mergeParts(hParts.map(([g, c, x, y, z, rx, ry, rz, sx, sy, sz]) => { g.translate(x, y, z); return [g, c]; })), bodyMat);
    this.root.add(this.head);

    // arms
    const armGeo = mergeParts([
      [box(0.1, 0.4, 0.105), o.vest ? '#d8ef3a' : o.shirt, 0, -0.19, 0],
      [sph(0.058, 6, 5), o.skin, 0, -0.43, 0]
    ]);
    this.armL = new THREE.Mesh(armGeo, bodyMat); this.armL.position.set(-0.24, 0.44, 0); this.root.add(this.armL);
    this.armR = new THREE.Mesh(armGeo, bodyMat); this.armR.position.set(0.24, 0.44, 0); this.root.add(this.armR);
    // legs
    const legGeo = mergeParts([
      [box(0.14, 0.46, 0.155), o.pants, 0, -0.22, 0],
      [box(0.145, 0.095, 0.25), '#1c1e22', 0, -0.5, -0.045]
    ]);
    this.legL = new THREE.Mesh(legGeo, bodyMat); this.legL.position.set(-0.095, -0.08, 0); this.root.add(this.legL);
    this.legR = new THREE.Mesh(legGeo, bodyMat); this.legR.position.set(0.095, -0.08, 0); this.root.add(this.legR);

    this.dot = new THREE.Sprite(getDot(o.dotColor)); this.dot.scale.set(0.38, 0.38, 1); this.dot.position.set(0, 1.1, 0); this.dot.visible = false; this.root.add(this.dot);
    this.root.scale.setScalar(o.scale);
    this.setPose('stand');
  }

  setDot(condition, color) {
    this.condition = condition; this.dot.material = getDot(color); this.dot.visible = true;
  }

  setPose(name) {
    const L = this.legL, R = this.legR, AL = this.armL, AR = this.armR;
    if (name === 'stand') { L.rotation.set(0, 0, 0); R.rotation.set(0, 0, 0); AL.rotation.set(0, 0, 0.06); AR.rotation.set(0, 0, -0.06); }
    else if (name === 'sit') { L.rotation.set(1.42, 0, 0); R.rotation.set(1.42, 0, 0); AL.rotation.set(0.72, 0, 0.1); AR.rotation.set(0.72, 0, -0.1); }
    else if (name === 'crouch') { L.rotation.set(-0.9, 0, 0); R.rotation.set(1.2, 0, 0); AL.rotation.set(0.9, 0, 0.25); AR.rotation.set(0.9, 0, -0.25); }
    else if (name === 'wave') { L.rotation.set(0, 0, 0); R.rotation.set(0, 0, 0); AL.rotation.set(0, 0, 0.08); AR.rotation.set(0.1, 0, -2.5); }
  }

  /** Place standing or seated at an absolute world position. */
  place(x, y, z, yaw = 0) { this.group.position.set(x, y, z); this.group.rotation.set(0, yaw, 0); this.faceYaw = yaw; this.root.rotation.set(0, 0, 0); this.root.position.set(0, 0, 0); }

  sitAt(x, y, z, yaw = 0) { this.place(x, y, z, yaw); this.state = 'seated'; this.setPose('sit'); }

  beginRagdoll(vel, angVel = null, x = null, y = null, z = null) {
    if (x !== null) { this.group.position.set(x, y, z); }
    this.state = 'ragdoll'; this.vel.copy(vel); this.angVel.copy(angVel || new THREE.Vector3((Math.random() - .5) * 7, (Math.random() - .5) * 4, (Math.random() - .5) * 7));
    this.root.rotation.set(0, 0, 0);
    this._settle = false; this.impact = 0;
    // flail pose
    this.legL.rotation.set(0.6, 0, -0.4); this.legR.rotation.set(-0.4, 0, 0.5);
    this.armL.rotation.set(0.5, 0, 0.9); this.armR.rotation.set(-0.3, 0, -1.0);
  }

  walkTo(x, z, mode = 'evac', speed = 2.6) {
    this.target = { x, z }; this.state = mode; this.speed = speed; this.root.rotation.set(0, 0, 0);
  }

  /** Returns an impact event (or null) when a ragdoll hits the ground hard. */
  update(dt, world, obstacles = [], safePoint = null) {
    let event = null;
    if (this.state === 'ragdoll') {
      this.vel.y -= 9.81 * dt;
      const g = this.group.position;
      g.x += this.vel.x * dt; g.y += this.vel.y * dt; g.z += this.vel.z * dt;
      this.group.rotateX(this.angVel.x * dt); this.group.rotateY(this.angVel.y * dt); this.group.rotateZ(this.angVel.z * dt);
      const gh = world.groundHeight(g.x, g.z); const water = world.isWaterSurface(g.x, g.z);
      const floor = gh + (water ? 0.22 : 0.2) * this.scale;
      if (g.y < floor) {
        const hitSpeed = -this.vel.y;
        g.y = floor;
        if (hitSpeed > 2.2) {
          if (hitSpeed > this.impact) { this.impact = hitSpeed; event = { x: g.x, y: gh, z: g.z, speed: hitSpeed, water }; }
          this.vel.y = hitSpeed * (water ? 0.05 : 0.22);
          this.vel.x *= water ? 0.45 : 0.52; this.vel.z *= water ? 0.45 : 0.52;
          this.angVel.multiplyScalar(water ? 0.35 : 0.45);
          this.phase = 0;
        } else {
          this.vel.y = 0; const f = Math.exp(-(water ? 4.5 : 7.5) * dt); this.vel.x *= f; this.vel.z *= f;
          this.angVel.x *= 0.82; this.angVel.y *= 0.82; this.angVel.z *= 0.82;
          const sp = Math.hypot(this.vel.x, this.vel.z);
          if (sp < 1.1) {
            // topple flat onto the ground / float in the water
            if (!this._settle) {
              this._settle = true;
              const yawNow = new THREE.Euler().setFromQuaternion(this.group.quaternion, 'YXZ').y;
              this.faceYaw = yawNow;
              const q = new THREE.Quaternion().setFromEuler(new THREE.Euler((this.angVel.x >= 0 ? 1 : -1) * Math.PI / 2, yawNow, 0, 'YXZ'));
              this._settleQuat = q; this._settleFloor = gh + (water ? 0.26 : 0.17) * this.scale;
            }
            this.state = 'down'; this.vel.set(0, 0, 0); this.downTimer = 0;
          }
        }
      }
      // flail limbs while airborne
      const fl = Math.min(1, Math.hypot(this.vel.x, this.vel.y, this.vel.z) / 12);
      this.phase += dt * 9; this.armL.rotation.x = 0.5 + Math.sin(this.phase) * 0.5 * fl; this.legL.rotation.x = 0.5 - Math.sin(this.phase) * 0.5 * fl;
    } else if (this.state === 'down') {
      this.downTimer += dt;
      const g = this.group.position;
      const water = world.isWaterSurface(g.x, g.z);
      if (this._settleQuat) this.group.quaternion.slerp(this._settleQuat, Math.min(1, dt * 5.5));
      g.y += ((this._settleFloor ?? (world.groundHeight(g.x, g.z) + 0.17 * this.scale)) - g.y) * Math.min(1, dt * 5);
      if (water) { // gentle bobbing
        g.y = this._settleFloor + Math.sin(performance.now() * 0.0016 + this.phase) * 0.07;
      }
      // relaxed limb twitches
      if (this.downTimer > 2.5 && this.condition !== 'critical') { this.armR.rotation.z = -0.25 + Math.sin(this.downTimer * 1.1) * 0.06; }
    } else if (this.state === 'evac' || this.state === 'rescueWalk') {
      const g = this.group.position; const t = this.target; if (!t) { this.state = 'stand'; return null; }
      let dx = t.x - g.x, dz = t.z - g.z; let dist = Math.hypot(dx, dz);
      // collision-aware steering around wreckage, buildings and debris
      for (const o of obstacles) {
        const ox = g.x - o.x, oz = g.z - o.z, od = Math.hypot(ox, oz);
        if (od < o.r + 0.8 && od > 0.001) {
          const push = (o.r + 0.8 - od) / Math.max(0.4, o.r + 0.8);
          dx += (ox / od) * push * 3.2; dz += (oz / od) * push * 3.2;
        }
      }
      dist = Math.hypot(dx, dz);
      if (dist < 0.8) {
        if (this.state === 'rescueWalk') { this.state = 'rescuing'; this.rescueTimer = 0; this.faceYaw = Math.atan2(-dx, -dz); this.setPose('crouch'); }
        else { this.state = 'safe'; this.setPose('wave'); }
        this.group.position.y += (world.groundHeight(g.x, g.z) + this.standY - g.y) * Math.min(1, dt * 8);
        return null;
      }
      const sp = this.speed * (1 - Math.min(0.55, obstacles.length * 0.0));
      const nx = dx / dist, nz = dz / dist;
      const vx = nx * sp, vz = nz * sp;
      g.x += vx * dt; g.z += vz * dt;
      const gy = world.groundHeight(g.x, g.z);
      g.y += (gy + this.standY - g.y) * Math.min(1, dt * 10);
      const wantYaw = Math.atan2(-nx, -nz); let dy = wantYaw - this.faceYaw; while (dy > Math.PI) dy -= Math.PI * 2; while (dy < -Math.PI) dy += Math.PI * 2;
      this.faceYaw += dy * Math.min(1, dt * 8); this.group.rotation.set(0, this.faceYaw, 0);
      this.phase += dt * sp * 3.3;
      const sw = Math.sin(this.phase) * 0.68;
      this.legL.rotation.set(sw, 0, 0); this.legR.rotation.set(-sw, 0, 0);
      this.armL.rotation.set(-sw * 0.8, 0, 0.08); this.armR.rotation.set(sw * 0.8, 0, -0.08);
    } else if (this.state === 'rescuing') {
      this.rescueTimer += dt; const g = this.group.position;
      g.y += (world.groundHeight(g.x, g.z) + 0.42 * this.scale - g.y) * Math.min(1, dt * 4);
      this.armL.rotation.x = 1.15 + Math.sin(this.rescueTimer * 4.5) * 0.25; this.armR.rotation.x = 1.15 - Math.sin(this.rescueTimer * 4.5) * 0.25;
      if (this.rescueTimer > 2.4) { this.state = 'safe'; this.setPose('wave'); g.y = world.groundHeight(g.x, g.z) + this.standY; }
    } else if (this.state === 'safe') {
      const g = this.group.position;
      g.y += (world.groundHeight(g.x, g.z) + this.standY - g.y) * Math.min(1, dt * 8);
      const t = performance.now() * 0.001; this.armR.rotation.z = -2.4 + Math.sin(t * 3 + this.phase) * 0.22;
      this.armR.rotation.x = 0.1;
    } else if (this.state === 'seated') {
      this.phase += dt; this.torso.rotation.x = Math.sin(this.phase * 1.3) * 0.015;
    }
    return event;
  }
}

const STYLE_DEFAULTS = {
  passenger: () => ({}),
  pilot: () => ({ hat: 'pilotcap', shirt: Math.random() < 0.5 ? '#f1f2f4' : '#1c2b40', pants: '#182233', kind: 'pilot' }),
  flightcrew: () => ({ hat: 'cap', shirt: '#1b3350', pants: '#16202e', kind: 'crew' }),
  rescue: () => ({ hat: 'helmet', vest: 1, shirt: '#d8ef3a', pants: '#2b3b46', style: 'rescue', kind: 'rescue', dotColor: '#6fd3ff' }),
  military: () => ({ hat: 'helmet', shirt: '#58633f', pants: '#3f4733', vest: 0, kind: 'pilot' })
};

export function makeCharacter(kind = 'passenger', rng = Math.random, overrides = {}) {
  const pick = (arr) => arr[Math.floor(rng() * arr.length)];
  let base = { skin: pick(SKINS), hair: pick(HAIRS), shirt: pick(SHIRTS), pants: pick(PANTS), hat: Math.random() < 0.22 ? 'cap' : 'none', scale: 0.84 + rng() * 0.2, kind };
  if (kind === 'pilot') base = { ...base, ...STYLE_DEFAULTS.pilot() };
  else if (kind === 'flightcrew') base = { ...base, ...STYLE_DEFAULTS.flightcrew() };
  else if (kind === 'rescue') base = { ...base, ...STYLE_DEFAULTS.rescue(), scale: 0.98 + rng() * 0.05 };
  return new Character({ ...base, ...overrides });
}

/** Decide which manifest entries get physical characters (crew first, then spread evenly). */
export function choosePhysical(manifest, maxPhysical, rng = mulberry32(31337)) {
  if (manifest.length <= maxPhysical) return manifest.map((_, i) => i);
  const chosen = new Set();
  const crew = manifest.map((p, i) => ({ p, i })).filter(x => x.p.kind === 'crew');
  for (const c of crew) { if (chosen.size < Math.min(maxPhysical, 2)) chosen.add(c.i); }
  const remaining = manifest.length - chosen.size; const need = maxPhysical - chosen.size;
  let k = 0;
  for (let i = 0; i < manifest.length && chosen.size < maxPhysical; i++) {
    if (chosen.has(i)) continue;
    const takeEvery = remaining / need;
    if (k % Math.max(1, Math.round(takeEvery)) === 0 || chosen.size === maxPhysical - 1) { if (k >= Math.floor((k / Math.max(1, Math.round(takeEvery))) * Math.max(1, Math.round(takeEvery)))) { chosen.add(i); } }
    k++;
  }
  // ensure exact count
  for (let i = 0; i < manifest.length && chosen.size < maxPhysical; i++) chosen.add(i);
  return [...chosen].sort((a, b) => a - b).slice(0, maxPhysical);
}
