// Particle pools, contrail / vapor ribbons and holographic course gates.
import * as THREE from 'three';
import { clamp, lerp } from './noise.js';
import { getGlowTexture } from './aircraftTextures.js';

// ---------------------------------------------------------------------------
// Soft particle texture for smoke puffs
// ---------------------------------------------------------------------------
let smokeTex = null;
function getSmokeTexture() {
  if (smokeTex) return smokeTex;
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const x = c.getContext('2d');
  const blobs = [[64, 64, 54], [46, 54, 34], [82, 58, 32], [58, 84, 30], [76, 82, 28]];
  for (const [bx, by, r] of blobs) {
    const g = x.createRadialGradient(bx, by, 0, bx, by, r);
    g.addColorStop(0, 'rgba(255,255,255,0.5)');
    g.addColorStop(0.45, 'rgba(255,255,255,0.22)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.fillRect(0, 0, 128, 128);
  }
  smokeTex = new THREE.CanvasTexture(c); smokeTex.colorSpace = THREE.SRGBColorSpace;
  return smokeTex;
}

const pointVert = /* glsl */`
  attribute vec4 aColor;
  attribute float aSize;
  uniform float uScale;
  varying vec4 vColor;
  void main() {
    vColor = aColor;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    float dist = max(1.0, -mv.z);
    gl_PointSize = clamp(aSize * uScale / dist, 1.0, 420.0);
  }
`;
const pointFrag = /* glsl */`
  precision highp float;
  uniform sampler2D uTex;
  uniform float uAlpha;
  varying vec4 vColor;
  void main() {
    vec4 t = texture2D(uTex, gl_PointCoord);
    float a = t.a * vColor.a * uAlpha;
    if (a < 0.004) discard;
    gl_FragColor = vec4(vColor.rgb, a);
  }
`;

export class ParticlePool {
  constructor(scene, max, additive, alphaMul = 1) {
    this.max = max; this.parts = [];
    this.positions = new Float32Array(max * 3);
    this.colors = new Float32Array(max * 4);
    this.sizes = new Float32Array(max);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(this.positions, 3));
    geo.setAttribute('aColor', new THREE.BufferAttribute(this.colors, 4));
    geo.setAttribute('aSize', new THREE.BufferAttribute(this.sizes, 1));
    geo.setDrawRange(0, 0);
    this.geometry = geo;
    this.material = new THREE.ShaderMaterial({
      uniforms: { uScale: { value: 900 }, uTex: { value: additive ? getGlowTexture() : getSmokeTexture() }, uAlpha: { value: alphaMul } },
      vertexShader: pointVert, fragmentShader: pointFrag,
      transparent: true, depthWrite: false, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
    });
    this.points = new THREE.Points(geo, this.material);
    this.points.frustumCulled = false; this.points.renderOrder = additive ? 11 : 8;
    scene.add(this.points);
  }
  emit(p) {
    if (this.parts.length >= this.max) this.parts.shift();
    p.age = 0;
    this.parts.push(p);
  }
  clear() { this.parts.length = 0; this.geometry.setDrawRange(0, 0); }
  update(dt, camera, viewH, fovDeg) {
    this.material.uniforms.uScale.value = viewH * 0.5 / Math.tan((fovDeg * Math.PI / 180) / 2);
    const parts = this.parts;
    let n = 0;
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i];
      p.age += dt;
      if (p.age >= p.life) { parts[i] = parts[parts.length - 1]; parts.pop(); continue; }
      const drag = Math.exp(-(p.drag ?? 1.0) * dt);
      p.vx *= drag; p.vy *= drag; p.vz *= drag;
      p.vy += (p.gravity ?? 0) * dt;
      p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
    }
    for (let i = 0; i < parts.length; i++) {
      const p = parts[i]; const t = p.age / p.life;
      const c0 = p.color0, c1 = p.color1 || p.color0;
      this.positions[n * 3] = p.x; this.positions[n * 3 + 1] = p.y; this.positions[n * 3 + 2] = p.z;
      this.colors[n * 4] = lerp(c0[0], c1[0], t); this.colors[n * 4 + 1] = lerp(c0[1], c1[1], t); this.colors[n * 4 + 2] = lerp(c0[2], c1[2], t);
      const fadeIn = p.fadeIn ? Math.min(1, t / p.fadeIn) : 1;
      this.colors[n * 4 + 3] = lerp(p.alpha0, p.alpha1 ?? 0, Math.pow(t, p.fadePow ?? 1.2)) * fadeIn;
      this.sizes[n] = lerp(p.size0, p.size1 ?? p.size0, t);
      n++;
    }
    this.geometry.setDrawRange(0, n);
    this.geometry.attributes.position.needsUpdate = true;
    this.geometry.attributes.aColor.needsUpdate = true;
    this.geometry.attributes.aSize.needsUpdate = true;
  }
}

// ---------------------------------------------------------------------------
// Camera-facing contrail / wingtip vapor ribbons
// ---------------------------------------------------------------------------
const ribbonVert = /* glsl */`
  attribute float aAlpha;
  varying float vAlpha;
  varying vec2 vUv;
  void main() {
    vAlpha = aAlpha; vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;
const ribbonFrag = /* glsl */`
  precision highp float;
  varying float vAlpha; varying vec2 vUv; uniform vec3 uColor; uniform float uTime;
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }
  void main() {
    float edge = smoothstep(0.0, 0.35, vUv.x) * smoothstep(1.0, 0.65, vUv.x);
    float n = 0.72 + 0.28 * noise(vec2(vUv.y * 12.0 - uTime * 0.8, vUv.x * 3.0 + uTime * 0.2));
    float a = vAlpha * edge * n;
    if (a < 0.003) discard;
    gl_FragColor = vec4(uColor, a);
  }
`;

class Ribbon {
  constructor(scene, max, width, color, life, additive = false) {
    this.max = max; this.width = width; this.life = life; this.points = []; this.lastEmit = new THREE.Vector3(1e9, 0, 0);
    this.positions = new Float32Array(max * 2 * 3);
    this.alphas = new Float32Array(max * 2);
    this.uvs = new Float32Array(max * 2 * 2);
    const idx = [];
    for (let i = 0; i < max - 1; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(this.positions, 3));
    geo.setAttribute('aAlpha', new THREE.BufferAttribute(this.alphas, 1));
    geo.setAttribute('uv', new THREE.BufferAttribute(this.uvs, 2));
    geo.setIndex(idx);
    this.material = new THREE.ShaderMaterial({
      uniforms: { uColor: { value: new THREE.Color(color) }, uTime: { value: 0 } },
      vertexShader: ribbonVert, fragmentShader: ribbonFrag,
      transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
    });
    this.mesh = new THREE.Mesh(geo, this.material); this.mesh.frustumCulled = false; this.mesh.renderOrder = 7;
    scene.add(this.mesh);
  }
  emit(pos, strength, now) {
    // add if moved enough or forced
    if (this.points.length && pos.distanceToSquared(this.lastEmit) < 18) return;
    this.lastEmit.copy(pos);
    this.points.unshift({ p: pos.clone(), age: 0, a: strength });
    if (this.points.length > this.max) this.points.pop();
  }
  trim(now) {
    while (this.points.length && this.points[this.points.length - 1].age > this.life) this.points.pop();
  }
  clear() { this.points.length = 0; this.mesh.geometry.setDrawRange(0, 0); }
  rebuild(dt, camPos, now) {
    for (const p of this.points) p.age += dt;
    this.trim();
    this.material.uniforms.uTime.value = now;
    const pts = this.points, n = pts.length;
    if (n < 2) { this.mesh.visible = false; return; }
    this.mesh.visible = true;
    const max = this.max;
    for (let i = 0; i < max; i++) {
      const p = i < n ? pts[i] : pts[n - 1];
      const prev = pts[Math.min(n - 1, Math.max(0, i - 1))], next = pts[Math.min(n - 1, i + 1)];
      const tx = next.p.x - prev.p.x, ty = next.p.y - prev.p.y, tz = next.p.z - prev.p.z;
      const vx = camPos.x - p.p.x, vy = camPos.y - p.p.y, vz = camPos.z - p.p.z;
      let sx = ty * vz - tz * vy, sy = tz * vx - tx * vz, sz = tx * vy - ty * vx;
      const sl = Math.hypot(sx, sy, sz) || 1;
      const ageT = clamp(p.age / this.life, 0, 1);
      const w = this.width * (0.35 + ageT * 1.9) * (i < n ? 1 : 0);
      sx = sx / sl * w; sy = sy / sl * w; sz = sz / sl * w;
      const o = i * 6;
      this.positions[o] = p.p.x - sx; this.positions[o + 1] = p.p.y - sy; this.positions[o + 2] = p.p.z - sz;
      this.positions[o + 3] = p.p.x + sx; this.positions[o + 4] = p.p.y + sy; this.positions[o + 5] = p.p.z + sz;
      const fade = i < n ? (p.a * (1 - ageT) * (1 - ageT) * (i === 0 ? 0.9 : 1)) : 0;
      this.alphas[i * 2] = fade; this.alphas[i * 2 + 1] = fade;
      this.uvs[i * 4] = 0; this.uvs[i * 4 + 1] = i / (max - 1); this.uvs[i * 4 + 2] = 1; this.uvs[i * 4 + 3] = i / (max - 1);
    }
    const g = this.mesh.geometry;
    g.setDrawRange(0, (max - 1) * 6);
    g.attributes.position.needsUpdate = true; g.attributes.aAlpha.needsUpdate = true; g.attributes.uv.needsUpdate = true;
  }
}

export class FlightEffects {
  constructor(scene) {
    this.scene = scene;
    this.smoke = new ParticlePool(scene, 420, false, 1.0);
    this.sparks = new ParticlePool(scene, 420, true, 1.0);
    this.ribbons = [];
    const mk = (w, c, life, add = false) => { const r = new Ribbon(scene, 44, w, c, life, add); this.ribbons.push(r); return r; };
    this.trails = {
      engL: mk(0.7, 0xe8eef7, 4.6), engR: mk(0.7, 0xe8eef7, 4.6),
      tipL: mk(0.45, 0xf4f7ff, 2.8, true), tipR: mk(0.45, 0xf4f7ff, 2.8, true),
    };
    this._tmp = new THREE.Vector3(); this._tmp2 = new THREE.Vector3();
    this._emitTimers = { eng: 0, tip: 0, ember: 0, damage: 0 };
    this.smokeClock = 0;
  }

  clear() {
    this.smoke.clear(); this.sparks.clear();
    for (const r of this.ribbons) r.clear();
  }

  emitTireSmoke(pos, speed) {
    const n = 26;
    for (let i = 0; i < n; i++) {
      const s = i % 2 === 0 ? 1 : -1;
      this.smoke.emit({
        x: pos.x + s * 1.4 + (Math.random() - 0.5) * 1.2, y: pos.y + 0.15, z: pos.z + (Math.random() - 0.5) * 2.5,
        vx: (Math.random() - 0.5) * 4, vy: 0.8 + Math.random() * 2.2, vz: (Math.random() - 0.5) * 4 - speed * 0.02,
        life: 1.8 + Math.random() * 1.8, size0: 1.2, size1: 7.5 + Math.random() * 4, alpha0: 0.34, alpha1: 0,
        color0: [0.32, 0.33, 0.35], color1: [0.42, 0.43, 0.45], drag: 1.4, gravity: 0.25, fadeIn: 0.12,
      });
    }
    // sparks off the tires
    for (let i = 0; i < 14; i++) {
      this.sparks.emit({
        x: pos.x + (Math.random() - 0.5) * 3, y: pos.y + 0.05, z: pos.z + (Math.random() - 0.5) * 3,
        vx: (Math.random() - 0.5) * 16, vy: 1 + Math.random() * 5, vz: (Math.random() - 0.6) * 22,
        life: 0.25 + Math.random() * 0.4, size0: 0.5, size1: 0.08, alpha0: 1, alpha1: 0,
        color0: [2.6, 1.3, 0.45], color1: [1.2, 0.3, 0.08], drag: 1.2, gravity: -9.8,
      });
    }
  }

  emitExplosion(pos, baseVel) {
    const bx = baseVel ? baseVel.x * 0.15 : 0, by = baseVel ? baseVel.y * 0.15 : 0, bz = baseVel ? baseVel.z * 0.15 : 0;
    // fireball additive
    for (let i = 0; i < 46; i++) {
      const a = Math.random() * Math.PI * 2, e = (Math.random() - 0.35) * 1.6, sp = 8 + Math.random() * 26;
      this.sparks.emit({
        x: pos.x + (Math.random() - 0.5) * 6, y: pos.y + (Math.random() - 0.5) * 4, z: pos.z + (Math.random() - 0.5) * 6,
        vx: Math.cos(a) * Math.cos(e) * sp + bx, vy: Math.sin(e) * sp + 6 + by, vz: Math.sin(a) * Math.cos(e) * sp + bz,
        life: 0.55 + Math.random() * 0.9, size0: 5 + Math.random() * 5, size1: 15 + Math.random() * 11,
        alpha0: 1, alpha1: 0, color0: [3.2, 2.0, 0.8], color1: [1.6, 0.22, 0.04], drag: 2.3, gravity: 1.6, fadeIn: 0.03,
      });
    }
    // dark smoke
    for (let i = 0; i < 52; i++) {
      const a = Math.random() * Math.PI * 2, sp = 4 + Math.random() * 16;
      this.smoke.emit({
        x: pos.x + (Math.random() - 0.5) * 7, y: pos.y + Math.random() * 4, z: pos.z + (Math.random() - 0.5) * 7,
        vx: Math.cos(a) * sp + bx, vy: 4 + Math.random() * 12 + by, vz: Math.sin(a) * sp + bz,
        life: 2.6 + Math.random() * 3.6, size0: 5 + Math.random() * 5, size1: 22 + Math.random() * 18,
        alpha0: 0.55, alpha1: 0, color0: [0.08, 0.075, 0.07], color1: [0.24, 0.23, 0.22], drag: 1.0, gravity: 2.0, fadeIn: 0.08,
      });
    }
    // bright debris streaks
    for (let i = 0; i < 70; i++) {
      const a = Math.random() * Math.PI * 2, sp = 25 + Math.random() * 75;
      this.sparks.emit({
        x: pos.x, y: pos.y + 1, z: pos.z,
        vx: Math.cos(a) * sp + bx, vy: (Math.random() - 0.15) * sp + 8 + by, vz: Math.sin(a) * sp + bz,
        life: 0.8 + Math.random() * 1.6, size0: 1.3, size1: 0.15, alpha0: 1, alpha1: 0,
        color0: [3.2, 1.8, 0.6], color1: [1.4, 0.35, 0.08], drag: 0.35, gravity: -9.8,
      });
    }
  }

  // Called every frame during play; emits exhaust embers, damage smoke, contrails & vapor.
  updateFlight(dt, jet, camPos, s, viewW, viewH, fovDeg) {
    const root = jet.root;
    const fwd = new THREE.Vector3(0, 0, -1).applyQuaternion(root.quaternion);
    const tm = this._emitTimers;
    const weather = s.weather || {};
    const distant = camPos.distanceTo(root.position);

    // --- afterburner embers ---
    if (s.ab > 0.35 && distant < 450) {
      tm.ember += dt * (26 + s.ab * 36);
      while (tm.ember > 1) {
        tm.ember -= 1;
        for (const ex of [-0.82, 0.82]) {
          const p = this._tmp.set(ex, -0.1, 10.9).applyMatrix4(root.matrixWorld);
          const back = 10 + Math.random() * 25;
          this.sparks.emit({
            x: p.x, y: p.y, z: p.z,
            vx: fwd.x * (s.speed - back) + (Math.random() - 0.5) * 8,
            vy: fwd.y * (s.speed - back) + (Math.random() - 0.5) * 8,
            vz: fwd.z * (s.speed - back) + (Math.random() - 0.5) * 8,
            life: 0.24 + Math.random() * 0.45, size0: 0.45 + Math.random() * 0.45, size1: 0.08,
            alpha0: 1, alpha1: 0, color0: [2.8, 1.3 + Math.random() * 0.6, 0.45 + Math.random() * 0.7], color1: [1.0, 0.25, 0.5],
            drag: 3.2, gravity: 0.3,
          });
        }
      }
    }
    // --- damage smoke ---
    if (s.damage > 28 && distant < 500) {
      tm.damage += dt * (5 + s.damage * 0.09);
      while (tm.damage > 1) {
        tm.damage -= 1;
        const p = this._tmp.set((Math.random() > 0.5 ? 1 : -1) * 0.82, 0.1, 7.5).applyMatrix4(root.matrixWorld);
        const dark = 0.07 + Math.random() * 0.1;
        this.smoke.emit({
          x: p.x, y: p.y, z: p.z,
          vx: fwd.x * s.speed * 0.22 + (Math.random() - 0.5) * 8, vy: 1.5 + Math.random() * 4, vz: fwd.z * s.speed * 0.22 + (Math.random() - 0.5) * 8,
          life: 1.4 + Math.random() * 1.8, size0: 1.0 + Math.random() * 0.8, size1: 5 + Math.random() * 5,
          alpha0: 0.3 + s.damage * 0.003, alpha1: 0, color0: [dark, dark * 0.95, dark * 0.9], color1: [0.24, 0.23, 0.22],
          drag: 2.0, gravity: 1.8, fadeIn: 0.08,
        });
      }
    }

    // --- contrails & wingtip vapor ribbons ---
    tm.eng += dt;
    const altM = s.altitude;
    const wantContrail = s.throttle > 0.12 && (altM > 2200 || s.throttle > 0.55) && s.ab < 0.6;
    const contrailStrength = clamp(0.10 + (altM - 1200) / 4500, 0.08, 0.42) * clamp(s.throttle * 1.2, 0.35, 1) * (1 - (weather.rain || 0) * 0.5);
    if (tm.eng > 0.028 && distant < 2600) {
      tm.eng = 0;
      for (const ex of [-0.82, 0.82]) {
        const p = this._tmp.set(ex, -0.1, 10.2).applyMatrix4(root.matrixWorld);
        if (wantContrail) {
          (ex < 0 ? this.trails.engL : this.trails.engR).emit(p.clone(), contrailStrength, s.time);
        }
      }
      // wingtip vapor when pulling G or flying fast in humid / cloudy air
      const humid = clamp((weather.humidity ?? 0.25) + (weather.overcast ?? 0) * 0.35, 0, 1);
      const gVapor = clamp((s.gLoad - 2.0) / 4.5, 0, 1);
      const speedVapor = clamp((s.speed - 280) / 220, 0, 0.55) * humid;
      const tipStrength = clamp(Math.max(gVapor, speedVapor), 0, 1) * 0.85;
      for (const tx of [-1, 1]) {
        const p = this._tmp.set(tx * (jet.wingspan * 0.5 - 0.15), 0.22, 3.9).applyMatrix4(root.matrixWorld);
        if (tipStrength > 0.04) (tx < 0 ? this.trails.tipL : this.trails.tipR).emit(p.clone(), tipStrength, s.time);
      }
    }
    for (const r of this.ribbons) r.rebuild(dt, camPos, s.time || 0);

    this.smoke.update(dt, { position: camPos }, viewH, fovDeg);
    this.sparks.update(dt, { position: camPos }, viewH, fovDeg);
  }

  updateAmbient(dt, camPos, viewH, fovDeg) {
    this.smoke.update(dt, { position: camPos }, viewH, fovDeg);
    this.sparks.update(dt, { position: camPos }, viewH, fovDeg);
    for (const r of this.ribbons) r.rebuild(dt, camPos, performance.now() * 0.001);
  }
}

// ---------------------------------------------------------------------------
// Course gates
// ---------------------------------------------------------------------------
export class GateSystem {
  constructor(scene, maxGates = 14) {
    this.scene = scene; this.group = new THREE.Group(); this.group.name = 'course-gates'; scene.add(this.group);
    this.gates = [];
    const torus = new THREE.TorusGeometry(1, 0.032, 8, 56);
    const halo = new THREE.TorusGeometry(1, 0.105, 8, 56);
    const inner = new THREE.TorusGeometry(0.86, 0.012, 6, 48);
    this.MIN_R = 0.25; // placeholder
    for (let i = 0; i < maxGates; i++) {
      const g = new THREE.Group();
      const coreMat = new THREE.MeshBasicMaterial({ color: 0x44ddff, transparent: true, opacity: 0.95, toneMapped: false, blending: THREE.AdditiveBlending, depthWrite: false });
      const haloMat = new THREE.MeshBasicMaterial({ color: 0x44ddff, transparent: true, opacity: 0.22, toneMapped: false, blending: THREE.AdditiveBlending, depthWrite: false });
      const innerMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.5, toneMapped: false, blending: THREE.AdditiveBlending, depthWrite: false });
      const m1 = new THREE.Mesh(torus, coreMat); const m2 = new THREE.Mesh(halo, haloMat); const m3 = new THREE.Mesh(inner, innerMat);
      g.add(m1, m2, m3); g.visible = false; g.renderOrder = 6;
      this.group.add(g);
      this.gates.push({ group: g, coreMat, haloMat, innerMat, m3, radius: 60, active: false, idx: i });
    }
  }
  setCourse(points, { radius = 62, color = 0x4fe6ff, beacon = false } = {}) {
    this.course = points;
    for (let i = 0; i < this.gates.length; i++) {
      const gt = this.gates[i];
      if (i < points.length) {
        const p = points[i]; const rad = p.radius || radius;
        gt.radius = rad; gt.group.visible = true;
        gt.group.position.set(p.x, p.y, p.z);
        gt.group.scale.setScalar(rad);
        const next = points[Math.min(points.length - 1, i + 1)];
        if (next !== p) gt.group.lookAt(next.x, next.y, next.z);
        gt.group.rotateZ(i * 0.7);
        gt.group.userData.baseColor = new THREE.Color(color);
        gt.group.userData.beacon = beacon;
      } else gt.group.visible = false;
    }
  }
  clear() { for (const g of this.gates) g.group.visible = false; this.course = null; }
  update(t, activeIndex, playerPos, passed = 0) {
    for (let i = 0; i < this.gates.length; i++) {
      const gt = this.gates[i];
      if (!gt.group.visible) continue;
      const isActive = i === activeIndex;
      const isNext = i === activeIndex + 1;
      const isPassed = i < activeIndex || i < passed;
      const c = gt.group.userData.baseColor || new THREE.Color(0x4fe6ff);
      if (isActive) {
        const pulse = 1 + 0.035 * Math.sin(t * 4.5);
        gt.group.scale.setScalar(gt.radius * pulse);
        gt.m3.rotation.z = t * 1.4; gt.m3.scale.setScalar(0.82 + 0.03 * Math.sin(t * 5));
        gt.coreMat.color.setRGB(c.r * 1.8 + 0.25, c.g * 1.8 + 0.25, c.b * 1.8 + 0.25);
        gt.haloMat.color.copy(c); gt.coreMat.opacity = 0.92; gt.haloMat.opacity = 0.25 + 0.1 * Math.sin(t * 4.5); gt.m3.visible = true; gt.innerMat.color.copy(c);
        gt.group.visible = true;
      } else if (isNext) {
        gt.group.scale.setScalar(gt.radius);
        gt.coreMat.color.setRGB(c.r * 0.85, c.g * 0.85, c.b * 0.85); gt.haloMat.color.copy(c);
        gt.coreMat.opacity = 0.42; gt.haloMat.opacity = 0.08; gt.m3.visible = false; gt.group.visible = true;
      } else if (isPassed) {
        gt.group.visible = false;
      } else {
        // far upcoming gates: faint dotted gate to guide the eye
        gt.group.scale.setScalar(gt.radius);
        const d = playerPos ? Math.hypot(playerPos.x - gt.group.position.x, playerPos.z - gt.group.position.z) : 9999;
        gt.coreMat.color.setRGB(c.r * 0.6, c.g * 0.6, c.b * 0.6); gt.haloMat.color.copy(c);
        gt.coreMat.opacity = 0.17; gt.haloMat.opacity = 0.035; gt.m3.visible = false; gt.group.visible = d < 6500;
      }
    }
  }
}
