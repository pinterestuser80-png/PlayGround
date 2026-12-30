// GPU precipitation (rain streaks + snow flakes) and procedural lightning bolts.
import * as THREE from 'three';
import { heightAt, clamp } from './noise.js';

const rainVert = /* glsl */`
  attribute float aTail;
  attribute float aSpeed;
  uniform vec3 uCamPos;
  uniform float uTime;
  uniform vec2 uWind;
  uniform vec3 uBox;
  uniform float uFall;
  uniform float uLen;
  varying float vFade;
  void main() {
    vec3 p = position * uBox;
    float sp = uFall * (0.72 + aSpeed * 0.55);
    p.x += uWind.x * uTime;
    p.z += uWind.y * uTime;
    p.y -= sp * uTime;
    p = mod(p - uCamPos + uBox * 0.5, uBox) + uCamPos - uBox * 0.5;
    vec3 dir = normalize(vec3(uWind.x, -sp, uWind.y));
    p += dir * aTail * uLen * (0.65 + aSpeed * 0.7);
    vec4 mv = viewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    vFade = smoothstep(0.0, 6.0, -mv.z) * (1.0 - smoothstep(55.0, 80.0, -mv.z));
  }
`;
const rainFrag = /* glsl */`
  precision highp float;
  uniform float uRain;
  varying float vFade;
  void main() {
    float a = uRain * 0.52 * vFade;
    if (a < 0.004) discard;
    gl_FragColor = vec4(0.72, 0.83, 0.98, a);
  }
`;

const snowVert = /* glsl */`
  attribute float aSpeed;
  uniform vec3 uCamPos;
  uniform float uTime;
  uniform vec2 uWind;
  uniform vec3 uBox;
  uniform float uFall;
  uniform float uScale;
  varying float vFade;
  void main() {
    vec3 p = position * uBox;
    float sp = uFall * (0.55 + aSpeed * 0.9);
    p.y -= sp * uTime;
    p.x += uWind.x * uTime * 0.35 + sin(uTime * (0.7 + aSpeed) + aSpeed * 30.0) * 2.2;
    p.z += uWind.y * uTime * 0.35 + cos(uTime * (0.6 + aSpeed * 0.8) + aSpeed * 17.0) * 2.2;
    p = mod(p - uCamPos + uBox * 0.5, uBox) + uCamPos - uBox * 0.5;
    vec4 mv = viewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    float dist = max(1.0, -mv.z);
    gl_PointSize = clamp((0.16 + aSpeed * 0.22) * uScale / dist, 1.2, 26.0);
    vFade = smoothstep(0.0, 3.0, -mv.z) * (1.0 - smoothstep(45.0, 62.0, -mv.z));
  }
`;
const snowFrag = /* glsl */`
  precision highp float;
  uniform float uSnow;
  varying float vFade;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    float a = smoothstep(0.5, 0.05, d) * uSnow * 0.85 * vFade;
    if (a < 0.004) discard;
    gl_FragColor = vec4(0.93, 0.96, 1.0, a);
  }
`;

export class Precipitation {
  constructor(scene) {
    this.rainAmt = 0; this.snowAmt = 0;
    // ----- rain (line segments) -----
    const drops = 1500;
    const pos = new Float32Array(drops * 2 * 3), tail = new Float32Array(drops * 2), speed = new Float32Array(drops * 2);
    for (let i = 0; i < drops; i++) {
      const x = Math.random(), y = Math.random(), z = Math.random(), sp = Math.random();
      for (let e = 0; e < 2; e++) {
        const k = i * 2 + e;
        pos[k * 3] = x; pos[k * 3 + 1] = y; pos[k * 3 + 2] = z; tail[k] = e; speed[k] = sp;
      }
    }
    const rg = new THREE.BufferGeometry();
    rg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    rg.setAttribute('aTail', new THREE.BufferAttribute(tail, 1));
    rg.setAttribute('aSpeed', new THREE.BufferAttribute(speed, 1));
    this.rainMat = new THREE.ShaderMaterial({
      uniforms: { uCamPos: { value: new THREE.Vector3() }, uTime: { value: 0 }, uWind: { value: new THREE.Vector2(-8, 3) }, uBox: { value: new THREE.Vector3(150, 95, 150) }, uFall: { value: 46 }, uLen: { value: 2.6 }, uRain: { value: 0 } },
      vertexShader: rainVert, fragmentShader: rainFrag, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    });
    this.rain = new THREE.LineSegments(rg, this.rainMat); this.rain.frustumCulled = false; this.rain.renderOrder = 12; scene.add(this.rain);

    // ----- snow (points) -----
    const flakes = 1100;
    const sp = new Float32Array(flakes * 3), ss = new Float32Array(flakes);
    for (let i = 0; i < flakes; i++) { sp[i * 3] = Math.random(); sp[i * 3 + 1] = Math.random(); sp[i * 3 + 2] = Math.random(); ss[i] = Math.random(); }
    const sg = new THREE.BufferGeometry();
    sg.setAttribute('position', new THREE.BufferAttribute(sp, 3));
    sg.setAttribute('aSpeed', new THREE.BufferAttribute(ss, 1));
    this.snowMat = new THREE.ShaderMaterial({
      uniforms: { uCamPos: { value: new THREE.Vector3() }, uTime: { value: 0 }, uWind: { value: new THREE.Vector2(-2, 1) }, uBox: { value: new THREE.Vector3(120, 70, 120) }, uFall: { value: 4.2 }, uScale: { value: 800 }, uSnow: { value: 0 } },
      vertexShader: snowVert, fragmentShader: snowFrag, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    });
    this.snow = new THREE.Points(sg, this.snowMat); this.snow.frustumCulled = false; this.snow.renderOrder = 12; scene.add(this.snow);
  }
  setAmounts(rain, snow) { this.rainAmt = clamp(rain, 0, 1); this.snowAmt = clamp(snow, 0, 1); }
  update(dt, t, camera, wind, viewH, fovDeg) {
    const cam = camera.position;
    this.rain.visible = this.rainAmt > 0.01;
    this.snow.visible = this.snowAmt > 0.01;
    if (this.rain.visible) {
      const u = this.rainMat.uniforms; u.uTime.value = t; u.uCamPos.value.copy(cam); u.uWind.value.set(wind.x * 0.55, wind.z * 0.55); u.uRain.value = this.rainAmt;
    }
    if (this.snow.visible) {
      const u = this.snowMat.uniforms; u.uTime.value = t; u.uCamPos.value.copy(cam); u.uWind.value.set(wind.x * 0.5, wind.z * 0.5); u.uSnow.value = this.snowAmt;
      u.uScale.value = viewH * 0.5 / Math.tan((fovDeg * Math.PI / 180) / 2);
    }
  }
}

// ---------------------------------------------------------------------------
// Procedural lightning strike with multi-branch bolts
// ---------------------------------------------------------------------------
export class LightningSystem {
  constructor(scene) {
    this.maxVerts = 600;
    this.positions = new Float32Array(this.maxVerts * 3);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(this.positions, 3));
    geo.setDrawRange(0, 0);
    this.material = new THREE.LineBasicMaterial({ color: 0xd8e4ff, transparent: true, opacity: 1, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
    this.lines = new THREE.LineSegments(geo, this.material); this.lines.frustumCulled = false; this.lines.visible = false; this.lines.renderOrder = 13;
    scene.add(this.lines);
    this.life = 0; this.flash = 0; this.timer = 3; this.duration = 0.42;
    this.boltCenter = new THREE.Vector3();
  }
  strike(cameraPos, playerPos) {
    // Strike somewhere in the middle distance around the player
    const az = Math.random() * Math.PI * 2;
    const dist = 420 + Math.random() * 950;
    const x = playerPos.x + Math.sin(az) * dist, z = playerPos.z + Math.cos(az) * dist;
    const ground = Math.max(heightAt(x, z), 0) + 8;
    const top = 1500 + Math.random() * 350;
    const pos = this.positions; let vi = 0;
    const pushSeg = (ax, ay, az2, bx, by, bz) => {
      if (vi + 2 > this.maxVerts) return;
      pos[vi * 3] = ax; pos[vi * 3 + 1] = ay; pos[vi * 3 + 2] = az2; vi++;
      pos[vi * 3] = bx; pos[vi * 3 + 1] = by; pos[vi * 3 + 2] = bz; vi++;
    };
    // main channel
    const segs = 16; let px = x + (Math.random() - 0.5) * 220, py = top, pz = z + (Math.random() - 0.5) * 220;
    const driftX = x - px, driftZ = z - pz;
    const nodes = [[px, py, pz]];
    for (let i = 1; i <= segs; i++) {
      const t = i / segs;
      const nx = px + driftX / segs + (Math.random() - 0.5) * 95 * (1 - t * 0.35);
      const nz = pz + driftZ / segs + (Math.random() - 0.5) * 95 * (1 - t * 0.35);
      const ny = top + (ground - top) * t;
      pushSeg(px, py, pz, nx, ny, nz);
      nodes.push([nx, ny, nz]);
      px = nx; py = ny; pz = nz;
    }
    // branches
    const nb = 3 + Math.floor(Math.random() * 3);
    for (let b = 0; b < nb; b++) {
      const ni = 2 + Math.floor(Math.random() * (segs - 5));
      let [bx, by, bz] = nodes[ni];
      const ang = Math.random() * Math.PI * 2;
      const steps = 4 + Math.floor(Math.random() * 4);
      for (let k = 0; k < steps; k++) {
        const nx = bx + Math.cos(ang) * (35 + Math.random() * 55) + (Math.random() - 0.5) * 50;
        const nz = bz + Math.sin(ang) * (35 + Math.random() * 55) + (Math.random() - 0.5) * 50;
        const ny = by - (35 + Math.random() * 70);
        pushSeg(bx, by, bz, nx, ny, nz);
        bx = nx; by = ny; bz = nz;
      }
    }
    this.lines.geometry.setDrawRange(0, vi);
    this.lines.geometry.attributes.position.needsUpdate = true;
    this.lines.visible = true;
    this.life = this.duration;
    this.boltCenter.set(x, (top + ground) * 0.5, z);
    return { distance: cameraPos.distanceTo(this.boltCenter), x, z };
  }
  update(dt) {
    if (this.life <= 0) { this.lines.visible = false; this.flash = 0; return 0; }
    this.life -= dt;
    const t = this.duration - this.life;
    let f;
    if (t < 0.055) f = 1.0;
    else if (t < 0.12) f = 0.18;
    else if (t < 0.19) f = 0.85;
    else f = Math.max(0, 1 - (t - 0.19) / (this.duration - 0.19)) * 0.7;
    const flick = 0.9 + 0.1 * Math.sin(t * 190);
    this.flash = f * flick;
    this.material.opacity = clamp(f * 1.4, 0, 1);
    if (this.life <= 0) { this.lines.visible = false; this.flash = 0; }
    return this.flash;
  }
  reset() { this.life = 0; this.lines.visible = false; this.flash = 0; this.timer = 2.5 + Math.random() * 4; }
}
