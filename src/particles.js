// GPU-buffered point-sprite particles: volumetric-looking smoke, fire, dust,
// water splashes and sparks. One draw call per blend mode.
import * as THREE from 'three';

function makePuffTexture(soft = false) {
  const s = 128, c = document.createElement('canvas'); c.width = s; c.height = s;
  const x = c.getContext('2d');
  if (soft) {
    const g = x.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
    g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.25, 'rgba(255,255,255,0.85)');
    g.addColorStop(0.55, 'rgba(255,255,255,0.3)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.fillRect(0, 0, s, s);
  } else {
    // lumpy cloud puff built from several radial blobs
    for (let i = 0; i < 11; i++) {
      const a = Math.random() * Math.PI * 2, r = Math.random() * 25, rad = 26 + Math.random() * 24;
      const cx = s / 2 + Math.cos(a) * r, cy = s / 2 + Math.sin(a) * r;
      const g = x.createRadialGradient(cx, cy, 0, cx, cy, rad);
      g.addColorStop(0, 'rgba(255,255,255,0.32)'); g.addColorStop(0.6, 'rgba(255,255,255,0.12)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = g; x.beginPath(); x.arc(cx, cy, rad, 0, Math.PI * 2); x.fill();
    }
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.NoColorSpace; return t;
}

const VERT = `
attribute float aSize; attribute float aAlpha; attribute vec3 aColor;
varying float vAlpha; varying vec3 vColor;
uniform float uScale;
void main() {
  vAlpha = aAlpha; vColor = aColor;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = min(700.0, aSize * uScale / max(0.5, -mv.z));
}`;
const FRAG = `
uniform sampler2D uTex; varying float vAlpha; varying vec3 vColor;
void main() {
  vec4 t = texture2D(uTex, gl_PointCoord);
  float a = t.a * vAlpha;
  if (a < 0.004) discard;
  gl_FragColor = vec4(vColor * t.rgb, a);
}`;

class Pool {
  constructor(max, texture, blending, renderOrder) {
    this.max = max; this.parts = []; this.cursor = 0;
    for (let i = 0; i < max; i++) this.parts.push({ life: 0 });
    this.geo = new THREE.BufferGeometry();
    this.pos = new Float32Array(max * 3); this.col = new Float32Array(max * 3);
    this.size = new Float32Array(max); this.alpha = new Float32Array(max);
    this.geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    this.geo.setAttribute('aColor', new THREE.BufferAttribute(this.col, 3).setUsage(THREE.DynamicDrawUsage));
    this.geo.setAttribute('aSize', new THREE.BufferAttribute(this.size, 1).setUsage(THREE.DynamicDrawUsage));
    this.geo.setAttribute('aAlpha', new THREE.BufferAttribute(this.alpha, 1).setUsage(THREE.DynamicDrawUsage));
    this.geo.setDrawRange(0, 0);
    this.mat = new THREE.ShaderMaterial({
      uniforms: { uTex: { value: texture }, uScale: { value: 700 } },
      vertexShader: VERT, fragmentShader: FRAG, transparent: true, depthWrite: false, blending
    });
    this.points = new THREE.Points(this.geo, this.mat);
    this.points.frustumCulled = false; this.points.renderOrder = renderOrder;
    this.count = 0;
  }
  spawn(p) {
    // find a free slot near the cursor
    for (let k = 0; k < this.max; k++) {
      const idx = (this.cursor + k) % this.max;
      if (this.parts[idx].life <= 0) { this.cursor = (idx + 1) % this.max; Object.assign(this.parts[idx], p); return; }
    }
    // recycle oldest slot
    Object.assign(this.parts[this.cursor], p); this.cursor = (this.cursor + 1) % this.max;
  }
  update(dt) {
    let n = 0;
    for (let i = 0; i < this.max; i++) {
      const p = this.parts[i]; if (p.life <= 0) continue;
      p.life -= dt; if (p.life <= 0) continue;
      const d = Math.exp(-p.drag * dt);
      p.vx *= d; p.vy *= d; p.vz *= d;
      p.vy += (p.buoy - p.grav) * dt;
      p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
      const t = 1 - p.life / p.maxLife;
      const fadeIn = Math.min(1, t / Math.max(0.001, p.fadeIn));
      const fadeOut = Math.min(1, p.life / Math.max(0.001, p.maxLife - p.fadeIn * p.maxLife) * 2.2);
      let alpha = p.a0 * fadeIn * fadeOut;
      if (p.flicker) alpha *= 0.72 + 0.28 * Math.sin(p.life * 34 + p.seed);
      const sz = p.size0 + (p.size1 - p.size0) * Math.pow(t, p.grow || 0.7);
      this.pos[n * 3] = p.x; this.pos[n * 3 + 1] = p.y; this.pos[n * 3 + 2] = p.z;
      this.col[n * 3] = p.r0 + (p.r1 - p.r0) * t; this.col[n * 3 + 1] = p.g0 + (p.g1 - p.g0) * t; this.col[n * 3 + 2] = p.b0 + (p.b1 - p.b0) * t;
      this.size[n] = sz; this.alpha[n] = alpha;
      n++;
    }
    this.count = n;
    this.geo.setDrawRange(0, n);
    this.geo.attributes.position.needsUpdate = true; this.geo.attributes.aColor.needsUpdate = true;
    this.geo.attributes.aSize.needsUpdate = true; this.geo.attributes.aAlpha.needsUpdate = true;
  }
  clear() { for (const p of this.parts) p.life = 0; this.count = 0; this.geo.setDrawRange(0, 0); }
}

const R = Math.random;
const rr = (a, b) => a + R() * (b - a);

export class FX {
  constructor(scene) {
    this.scene = scene;
    const puff = makePuffTexture(false), soft = makePuffTexture(true);
    this.smokePool = new Pool(620, puff, THREE.NormalBlending, 8);
    this.glowPool = new Pool(360, soft, THREE.AdditiveBlending, 9);
    scene.add(this.smokePool.points, this.glowPool.points);
    this.tmp = new THREE.Vector3();
  }
  setViewport(height, fovDeg) {
    const s = height * 0.5 / Math.tan(THREE.MathUtils.degToRad(fovDeg) * 0.5);
    this.smokePool.mat.uniforms.uScale.value = s; this.glowPool.mat.uniforms.uScale.value = s;
  }
  smoke(x, y, z, vx, vy, vz, o = {}) {
    const dark = o.dark ?? 0.16, light = o.light ?? 0.5;
    const g0 = rr(dark, dark + 0.16), g1 = rr(light - 0.08, light + 0.08);
    this.smokePool.spawn({
      x, y, z, vx, vy, vz, life: o.life ?? rr(2.6, 4.6), maxLife: o.life ?? 4.6, size0: o.size0 ?? rr(2.5, 4.5), size1: o.size1 ?? rr(12, 22),
      r0: g0 * (o.tint?.[0] ?? 1), g0: g0 * (o.tint?.[1] ?? 1), b0: g0 * (o.tint?.[2] ?? 1), r1: g1, g1, b1: g1,
      a0: o.alpha ?? 0.55, drag: o.drag ?? 0.35, grav: o.grav ?? -0.6, buoy: o.buoy ?? 1.2, grow: 0.65, fadeIn: 0.08, flicker: false, seed: 0
    });
  }
  fire(x, y, z, vx, vy, vz, o = {}) {
    const c = o.rgb ?? [1.0, 0.55, 0.12];
    this.glowPool.spawn({
      x, y, z, vx, vy, vz, life: o.life ?? rr(0.35, 0.85), maxLife: o.life ?? 0.85, size0: o.size0 ?? rr(2.2, 4.4), size1: (o.size1 ?? rr(4.5, 8.5)),
      r0: c[0], g0: c[1], b0: c[2], r1: c[0] * 0.6, g1: c[1] * 0.3, b1: c[2] * 0.15,
      a0: o.alpha ?? 0.85, drag: o.drag ?? 1.4, grav: o.grav ?? -2.5, buoy: 1.5, grow: 0.6, fadeIn: 0.05, flicker: true, seed: R() * 10
    });
  }
  glow(x, y, z, vx, vy, vz, o = {}) {
    const c = o.rgb ?? [1.0, 0.9, 0.75];
    this.glowPool.spawn({
      x, y, z, vx, vy, vz, life: o.life ?? rr(0.25, 0.7), maxLife: o.life ?? 0.7, size0: o.size0 ?? 1.5, size1: o.size1 ?? 8,
      r0: c[0], g0: c[1], b0: c[2], r1: c[0] * 0.7, g1: c[1] * 0.5, b1: c[2] * 0.4,
      a0: o.alpha ?? 0.9, drag: o.drag ?? 0.8, grav: o.grav ?? 1.5, buoy: 0, grow: 0.5, fadeIn: 0.03, flicker: true, seed: R() * 10
    });
  }
  sparks(x, y, z, n = 8, power = 10, dir = null) {
    for (let i = 0; i < n; i++) {
      const a = R() * Math.PI * 2, e = R() * Math.PI * 0.55, sp = power * rr(0.3, 1.2);
      this.glow(x, y, z, Math.cos(a) * Math.cos(e) * sp + (dir?.x || 0), Math.sin(e) * sp + (dir?.y || 0), Math.sin(a) * Math.cos(e) * sp + (dir?.z || 0),
        { rgb: [1.0, rr(0.55, 0.8), rr(0.15, 0.35)], life: rr(0.5, 1.25), size0: rr(0.4, 0.8), size1: 0.15, grav: 9.5, drag: 0.25, alpha: 1, flicker: false });
    }
  }
  explosion(x, y, z, scale = 1, vel = null) {
    const vx = vel?.x || 0, vz = vel?.z || 0;
    // core flash
    this.glow(x, y + 1.5 * scale, z, vx * 0.3, 4, vz * 0.3, { size0: 7 * scale, size1: 30 * scale, life: 0.38, alpha: 1, rgb: [1, 0.88, 0.65], grav: 0, drag: 1 });
    for (let i = 0; i < 26; i++) {
      const a = R() * Math.PI * 2, r = R() * 5 * scale, up = rr(3, 15) * scale;
      this.fire(x + Math.cos(a) * r, y + rr(0, 2.5) * scale, z + Math.sin(a) * r, Math.cos(a) * rr(2, 9) * scale + vx * 0.3, up, Math.sin(a) * rr(2, 9) * scale + vz * 0.3,
        { size0: rr(3.5, 7) * scale, size1: rr(9, 17) * scale, life: rr(0.5, 1.3), alpha: 0.9 });
    }
    for (let i = 0; i < 34; i++) {
      const a = R() * Math.PI * 2, r = R() * 7 * scale;
      this.smoke(x + Math.cos(a) * r, y + rr(1, 5) * scale, z + Math.sin(a) * r, Math.cos(a) * rr(1.5, 6) * scale + vx * 0.15, rr(3, 9) * scale, Math.sin(a) * rr(1.5, 6) * scale + vz * 0.15,
        { dark: 0.06, light: 0.3, size0: rr(4, 8) * scale, size1: rr(18, 32) * scale, life: rr(3.5, 7.5), alpha: 0.7, buoy: 1.8, drag: 0.55 });
    }
    this.sparks(x, y + 1, z, 26, 16 * Math.sqrt(scale), new THREE.Vector3(vx * 0.2, 3, vz * 0.2));
  }
  crashPlume(x, y, z, scale = 1, vel = null) {
    for (let i = 0; i < 48; i++) {
      const a = R() * Math.PI * 2, r = R() * 9 * scale;
      this.smoke(x + Math.cos(a) * r, y + rr(0, 4) * scale, z + Math.sin(a) * r, Math.cos(a) * rr(2, 8) * scale + (vel?.x || 0) * 0.2, rr(5, 14) * scale, Math.sin(a) * rr(2, 8) * scale + (vel?.z || 0) * 0.2,
        { dark: 0.05, light: 0.34, size0: rr(5, 10) * scale, size1: rr(26, 48) * scale, life: rr(6, 12), alpha: 0.72, buoy: 2.2, drag: 0.4, grav: -0.3 });
    }
    for (let i = 0; i < 22; i++) {
      const a = R() * Math.PI * 2, r = R() * 5 * scale;
      this.fire(x + Math.cos(a) * r, y + rr(0, 3) * scale, z + Math.sin(a) * r, Math.cos(a) * rr(1, 6) * scale + (vel?.x || 0) * 0.2, rr(4, 11) * scale, Math.sin(a) * rr(1, 6) * scale + (vel?.z || 0) * 0.2,
        { size0: rr(4, 8) * scale, size1: rr(10, 20) * scale, life: rr(0.6, 1.6), alpha: 0.9 });
    }
  }
  dust(x, y, z, scale = 1, n = 6) {
    for (let i = 0; i < n; i++) {
      const a = R() * Math.PI * 2, sp = rr(1, 5) * scale;
      this.smoke(x + rr(-1, 1) * scale, y + rr(0.2, 1.2), z + rr(-1, 1) * scale, Math.cos(a) * sp, rr(0.4, 2.2) * scale, Math.sin(a) * sp,
        { dark: 0.44, light: 0.68, tint: [1.0, 0.9, 0.76], size0: rr(1.5, 3.5) * scale, size1: rr(7, 14) * scale, life: rr(1.3, 3.0), alpha: 0.42, buoy: 0.2, drag: 0.9, grav: 0.4 });
    }
  }
  splash(x, y, z, scale = 1) {
    for (let i = 0; i < 30; i++) {
      const a = R() * Math.PI * 2, sp = rr(2, 10) * scale;
      this.smoke(x, y + 0.4, z, Math.cos(a) * sp, rr(4, 16) * scale, Math.sin(a) * sp,
        { dark: 0.62, light: 0.94, tint: [0.82, 0.92, 1.0], size0: rr(2, 5) * scale, size1: rr(8, 20) * scale, life: rr(1.2, 2.6), alpha: 0.62, buoy: -0.2, drag: 0.6, grav: 7.5 });
    }
    for (let i = 0; i < 26; i++) {
      const a = R() * Math.PI * 2, sp = rr(2, 9) * scale;
      this.glow(x, y + 0.4, z, Math.cos(a) * sp, rr(4, 13) * scale, Math.sin(a) * sp, { rgb: [0.65, 0.85, 1.0], size0: rr(0.6, 1.6) * scale, size1: 0.4, life: rr(0.5, 1.1), grav: 11, drag: 0.2, alpha: 0.8, flicker: false });
    }
  }
  update(dt) { this.smokePool.update(dt); this.glowPool.update(dt); }
  clear() { this.smokePool.clear(); this.glowPool.clear(); }
}
