// Procedural world terrain, ocean, atmosphere and weather rendering.
import * as THREE from 'three';

export const AIRPORT = { elev: 28, runwayMinX: -540, runwayMaxX: 540, runwayHalfW: 27, spawnX: -455 };
export const WORLD_HALF = 2400;
export const LAKE = { x: 1000, z: -160, r: 182, level: 34.2 };
export const CITY = { x: 880, z: 560, r: 390 };
export const INDUSTRIAL = { x: -330, z: -455 };

const clamp = THREE.MathUtils.clamp;
export const sstep = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const lerp = THREE.MathUtils.lerp;

// ---- deterministic value noise / fbm / ridged noise ------------------------
function hash2(ix, iy) {
  let h = (Math.imul(ix | 0, 374761393) + Math.imul(iy | 0, 668265263)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}
function vnoise(x, y) {
  const ix = Math.floor(x), iy = Math.floor(y), fx = x - ix, fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx), uy = fy * fy * (3 - 2 * fy);
  const a = hash2(ix, iy), b = hash2(ix + 1, iy), c = hash2(ix, iy + 1), d = hash2(ix + 1, iy + 1);
  return (a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy) * 2 - 1;
}
export function fbm(x, y, oct = 4) {
  let f = 0, amp = 0.5, norm = 0;
  for (let i = 0; i < oct; i++) { f += amp * vnoise(x, y); norm += amp; x = x * 2.03 + 13.7; y = y * 2.03 - 7.1; amp *= 0.5; }
  return f / norm;
}
export function ridged(x, y, oct = 5) {
  let f = 0, amp = 0.55, norm = 0, weight = 1;
  for (let i = 0; i < oct; i++) {
    let n = 1 - Math.abs(vnoise(x, y)); n *= n; n *= weight; weight = clamp(n * 1.8, 0, 1);
    f += n * amp; norm += amp; x = x * 2.07 + 5.3; y = y * 2.07 + 9.1; amp *= 0.5;
  }
  return f / norm;
}

// ---- biome masks shared with the scenery generator -------------------------
export const coastX = (z) => -690 + 135 * vnoise(z * 0.0013 + 5.2, 2.3) + 85 * Math.sin(z * 0.0028 + 0.5);
export function forestDensity(x, z) {
  const north = sstep(180, 950, -z + 55 * vnoise(x * 0.0012, 7.7));
  const n = fbm(x * 0.0024 + 5, z * 0.0024 - 3, 4) * 0.5 + 0.5;
  let d = n * 0.75 + north * 0.32 - 0.18;
  // an airy woodland belt on the south-western hills
  d += sstep(450, 800, z) * sstep(-700, -250, x) * sstep(60, -40, x) * 0.35;
  // sparse tree clumps along the eastern farmland edges
  d += sstep(0.62, 0.82, n) * 0.25;
  return clamp(d, 0, 1);
}
export function isCityGround(x, z) { return Math.hypot(x - CITY.x, z - CITY.z) < CITY.r + 30; }
export function isFarmGround(x, z) {
  if (isCityGround(x, z)) return false;
  if (x < 150 || x > 1300 || z < 360 || z > 1250) return false;
  const d = Math.hypot(x - CITY.x, z - CITY.z); if (d < 420) return false;
  return true;
}
export function isDesert(x, z) { return sstep(560, 860, x) * sstep(120, -120, z); }
export function isIndustrial(x, z) { return Math.abs(x - INDUSTRIAL.x) < 190 && Math.abs(z - INDUSTRIAL.z) < 125; }
export function isAirportFlat(x, z) { const dx = Math.max(Math.abs(x) - 640, 0), dz = Math.max(Math.abs(z) - 115, 0); return Math.hypot(dx, dz) < 300; }
export function inLakeBasin(x, z) { const d = Math.hypot(x - LAKE.x, z - LAKE.z) / LAKE.r; return d < 1.36; }

// ---- terrain height field --------------------------------------------------
function rawHeight(x, z) {
  const wx = x + 120;
  const rolling = fbm(wx * 0.0017 + 10, z * 0.0017 + 20, 4);
  let h = 18 + rolling * 19 + fbm(wx * 0.005, z * 0.005, 3) * 5;
  // northern cordillera
  const north = sstep(190, 1180, -z + 70 * vnoise(x * 0.001, 3.3) + wx * 0.04);
  const r1 = ridged(wx * 0.00135 + 4.1, z * 0.00135 + 2.7, 5);
  const r2 = ridged(wx * 0.0042 + 1.1, z * 0.0042 - 8.3, 3);
  h += north * (95 + 430 * Math.pow(r1, 1.35) + 55 * r2);
  // eastern desert mesas
  const des = sstep(720, 1350, x) * sstep(200, -250, z + 60 * vnoise(x * 0.002, 8));
  h += des * (22 + 48 * ridged(wx * 0.0021 + 7, z * 0.0021, 4));
  // southern rolling farmland
  h += sstep(380, 1500, z) * (8 + rolling * 10);
  // city plateau blend
  const cityW = 1 - sstep(CITY.r - 70, CITY.r + 75, Math.hypot(x - CITY.x, z - CITY.z));
  h = lerp(h, 30 + rolling * 3.5, cityW * 0.86);
  // carve Mirror Lake with a raised wooded rim
  const ld = Math.hypot(x - LAKE.x, z - LAKE.z) / LAKE.r;
  const rim = sstep(0.96, 1.16, ld) * (1 - sstep(1.28, 1.7, ld));
  h += rim * 24;
  h = lerp(h, LAKE.level - 9.2, 1 - sstep(0.82, 1.12, ld));
  // coastline falling to the western sea
  const coast = sstep(-70, 520, x - coastX(z));
  h = lerp(-18, h, coast);
  // airport plateau
  const dx = Math.max(Math.abs(x) - 640, 0), dz = Math.max(Math.abs(z) - 115, 0);
  const w = 1 - sstep(0, 300, Math.hypot(dx, dz));
  h = lerp(h, AIRPORT.elev, w);
  return h;
}

/** Final terrain elevation in metres (also handles out-of-world ocean). */
export function terrainHeight(x, z) {
  if (Math.abs(x) > WORLD_HALF + 30 || Math.abs(z) > WORLD_HALF + 30) return -25;
  return rawHeight(x, z);
}
export function isLakeWater(x, z) {
  return Math.hypot(x - LAKE.x, z - LAKE.z) < LAKE.r * 1.02 && terrainHeight(x, z) < LAKE.level;
}
/** Top surface for physics and feet: ground, lake or sea level. */
export function surfaceHeight(x, z) {
  const th = terrainHeight(x, z);
  if (isLakeWater(x, z)) return LAKE.level;
  if (th < 0) return 0;
  // paved airport surfaces sit a few centimetres proud of the terrain
  if (Math.abs(x) < 545 && Math.abs(z) < 29) return AIRPORT.elev + 0.08;
  return th;
}
export function isWaterSurface(x, z) {
  const th = terrainHeight(x, z);
  return th < 0 || isLakeWater(x, z);
}
export function groundNormal(x, z) {
  const e = 1.2;
  const hl = terrainHeight(x - e, z), hr = terrainHeight(x + e, z), hd = terrainHeight(x, z - e), hu = terrainHeight(x, z + e);
  const n = new THREE.Vector3(hl - hr, 2 * e, hd - hu);
  return n.lengthSq() > 0.0001 ? n.normalize() : new THREE.Vector3(0, 1, 0);
}

// ---- terrain vertex colouring ---------------------------------------------
const C = (hex) => new THREE.Color(hex);
const COL = {
  grassA: C('#3d5a2c'), grassB: C('#7f8a45'), grassDry: C('#9c955d'), forest: C('#263f24'),
  rockA: C('#5f5c57'), rockB: C('#958c7d'), snow: C('#eef2f5'), sand: C('#c9af7c'), seabed: C('#31505a'),
  fieldA: C('#6b8a3a'), fieldB: C('#b7a14d'), fieldC: C('#7a6547'), fieldD: C('#4e6f37'), fieldE: C('#8ea24e'),
  city: C('#7e8385'), asphalt: C('#5e6468'), concrete: C('#9b9992'), lakebed: C('#3c4a3f'),
  desertA: C('#c19b68'), desertB: C('#a56f4c'), industrial: C('#8f8c84')
};
function hashCell(a, b) { let h = Math.imul(a | 0, 73856093) ^ Math.imul(b | 0, 19349663); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967295; }

function terrainColor(wx, wz, h, slope, target) {
  const n = vnoise(wx * 0.018, wz * 0.018) * 0.5 + 0.5;
  const n2 = fbm(wx * 0.006 + 3, wz * 0.006 - 2, 3) * 0.5 + 0.5;
  // grass base
  target.copy(COL.grassA).lerp(COL.grassB, clamp(n * 0.75 + n2 * 0.4, 0, 1));
  // forest floor
  const fd = forestDensity(wx, wz);
  if (fd > 0.2) target.lerp(COL.forest, clamp((fd - 0.2) * 2.2, 0, 0.82));
  // farmland patchwork
  if (isFarmGround(wx, wz)) {
    const cellX = Math.floor((wx + 37) / 92), cellZ = Math.floor((wz - 13) / 68);
    const c = hashCell(cellX * 3 + 1, cellZ * 5 + 2);
    const pal = c < 0.22 ? COL.fieldA : c < 0.42 ? COL.fieldB : c < 0.58 ? COL.fieldC : c < 0.82 ? COL.fieldD : COL.fieldE;
    target.copy(pal).offsetHSL(0, 0, (hashCell(cellX, cellZ) - 0.5) * 0.06);
    // dark hedgerows on the field boundaries
    const fx = ((wx + 37) % 92 + 92) % 92, fz = ((wz - 13) % 68 + 68) % 68;
    if (fx < 3.2 || fz < 3.2) target.lerp(COL.forest, 0.55);
  }
  // desert
  const des = isDesert(wx, wz);
  if (des > 0.01) {
    const sand = COL.desertA.clone().lerp(COL.desertB, clamp(n2 * 1.3 - 0.2, 0, 1));
    target.lerp(sand, des * 0.94);
  }
  // city ground / street grid
  if (isCityGround(wx, wz)) {
    const d = Math.hypot(wx - CITY.x, wz - CITY.z);
    const w = 1 - sstep(CITY.r - 25, CITY.r + 30, d);
    const gx = ((wx - CITY.x + 46) % 92 + 92) % 92, gz = ((wz - CITY.z + 46) % 92 + 92) % 92;
    const street = gx < 16 || gz < 16;
    const col = street ? COL.asphalt : COL.city;
    target.lerp(col, w * 0.92);
  }
  // industrial concrete
  if (isIndustrial(wx, wz)) {
    const d = Math.max(Math.abs(wx - INDUSTRIAL.x) / 190, Math.abs(wz - INDUSTRIAL.z) / 125);
    target.lerp(COL.industrial, (1 - sstep(0.8, 1.05, d)) * 0.85);
  }
  // shoreline sand & lake bed
  if (h < 6.5 && wx < -100 && !isAirportFlat(wx, wz)) target.lerp(COL.sand, 1 - sstep(1.0, 6.5, h));
  const ld = Math.hypot(wx - LAKE.x, wz - LAKE.z) / LAKE.r;
  if (ld < 1.25) target.lerp(COL.lakebed, (1 - sstep(0.88, 1.16, ld)) * 0.95);
  // rock & snow on mountains
  const rockAmt = Math.max(sstep(105, 230, h), sstep(0.38, 0.7, slope) * sstep(45, 120, h));
  if (rockAmt > 0.01) {
    const rock = COL.rockA.clone().lerp(COL.rockB, clamp(n * 1.2 - 0.1, 0, 1));
    if (des > 0.3) rock.lerp(COL.desertB, des * 0.45);
    target.lerp(rock, clamp(rockAmt, 0, 0.96));
  }
  const snowAmt = sstep(268, 338, h + n2 * 38) * (1 - sstep(0.58, 0.88, slope) * 0.8);
  if (snowAmt > 0.01) target.lerp(COL.snow, snowAmt);
  // underwater tint
  if (h < 0.5) target.lerp(COL.seabed, sstep(0.5, -4, h) * 0.9);
  // grain
  const g = 0.94 + n * 0.12;
  target.multiplyScalar(g);
  return target;
}

// ---- terrain mesh factory --------------------------------------------------
function makeNoiseMap() {
  const s = 256, c = document.createElement('canvas'); c.width = s; c.height = s;
  const x = c.getContext('2d'); const img = x.createImageData(s, s);
  for (let j = 0; j < s; j++) for (let i = 0; i < s; i++) {
    const n = fbm(i * 0.07, j * 0.07, 4) * 0.5 + 0.5, n2 = hash2(i + 133, j + 71);
    const v = clamp(196 + n * 48 + (n2 - 0.5) * 22, 150, 255);
    const k = (j * s + i) * 4; img.data[k] = v; img.data[k + 1] = v; img.data[k + 2] = v; img.data[k + 3] = 255;
  }
  x.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}

export class Terrain {
  constructor(scene) {
    this.scene = scene; this.group = new THREE.Group(); this.group.name = 'terrain'; scene.add(this.group);
    this.noiseTex = makeNoiseMap();
    this.mat = new THREE.MeshStandardMaterial({ vertexColors: true, map: this.noiseTex, roughness: 0.97, metalness: 0.0 });
    this.chunks = [];
    const size = 960, n = 5, half = -WORLD_HALF;
    for (let ci = 0; ci < n; ci++) for (let cj = 0; cj < n; cj++) {
      const cx = half + size * (ci + 0.5), cz = half + size * (cj + 0.5);
      const hi = this._makeChunk(cx, cz, size, 36); hi.receiveShadow = true; hi.castShadow = false;
      const lo = this._makeChunk(cx, cz, size, 13); lo.visible = false;
      this.group.add(hi, lo);
      this.chunks.push({ cx, cz, hi, lo });
    }
  }
  _makeChunk(cx, cz, size, seg) {
    const geo = new THREE.PlaneGeometry(size, size, seg, seg);
    geo.rotateX(-Math.PI / 2);
    const p = geo.attributes.position, uv = geo.attributes.uv;
    const colors = new Float32Array(p.count * 3); const col = new THREE.Color();
    for (let i = 0; i < p.count; i++) {
      const wx = cx + p.getX(i), wz = cz + p.getZ(i);
      const h = terrainHeight(wx, wz);
      p.setY(i, h);
      uv.setXY(i, wx * 0.028, wz * 0.028);
      // cheap slope from neighbouring samples
      const e = Math.max(6, (size / seg) * 0.55);
      const sl = Math.hypot(terrainHeight(wx + e, wz) - terrainHeight(wx - e, wz), terrainHeight(wx, wz + e) - terrainHeight(wx, wz - e)) / (2 * e);
      terrainColor(wx, wz, h, sl, col);
      colors[i * 3] = col.r; colors[i * 3 + 1] = col.g; colors[i * 3 + 2] = col.b;
    }
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, this.mat); m.position.set(cx, 0, cz); m.frustumCulled = true; return m;
  }
  updateLOD(cameraPos) {
    for (const c of this.chunks) {
      const d = Math.hypot(cameraPos.x - c.cx, cameraPos.z - c.cz);
      const hi = d < 1250;
      c.hi.visible = hi; c.lo.visible = !hi;
    }
  }
}

// ---- ocean / lake shader ---------------------------------------------------
const WATER_VERT = `
varying vec3 vWorld; varying vec3 vView;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz; vView = cameraPosition - wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;
const WATER_FRAG = `
uniform float uTime; uniform vec3 uDeep; uniform vec3 uShallow; uniform vec3 uHorizon; uniform vec3 uSunDir; uniform vec3 uSunColor;
uniform vec3 uFogColor; uniform float uFogDensity; uniform float uStorm;
varying vec3 vWorld; varying vec3 vView;
float wave(vec2 p, float t) {
  return sin(p.x * 0.06 + t * 0.9) * 0.5 + sin(p.y * 0.085 - t * 1.1) * 0.35 + sin((p.x + p.y) * 0.17 + t * 1.9) * 0.15;
}
void main() {
  vec2 p = vWorld.xz;
  float eps = 1.8;
  float h0 = wave(p, uTime), hx = wave(p + vec2(eps, 0.0), uTime), hz = wave(p + vec2(0.0, eps), uTime);
  float amp = mix(0.55, 2.1, uStorm);
  vec3 n = normalize(vec3((h0 - hx) * 0.42 * amp, 1.0, (h0 - hz) * 0.42 * amp));
  vec3 V = normalize(cameraPosition - vWorld);
  float fres = pow(1.0 - max(dot(n, V), 0.0), 4.0);
  fres = mix(0.06, 0.9, fres);
  vec3 water = mix(uDeep, uShallow, 0.22 + 0.42 * max(dot(n, vec3(0.0, 1.0, 0.0)), 0.0));
  vec3 col = mix(water, uHorizon, fres * 0.72);
  vec3 H = normalize(uSunDir + V);
  float spec = pow(max(dot(n, H), 0.0), mix(240.0, 45.0, uStorm));
  col += uSunColor * spec * mix(2.2, 0.25, uStorm);
  // broad sun glitter path
  float glit = pow(max(dot(n, H), 0.0), 12.0) * 0.16;
  col += uSunColor * glit * (1.0 - uStorm * 0.7);
  // spindrift highlights in storms
  col += vec3(0.16) * (1.0 - uStorm) * smoothstep(0.6, 1.0, h0 * 0.5 + 0.5) * 0.15;
  float dist = length(cameraPosition - vWorld);
  float fogF = 1.0 - exp(-uFogDensity * uFogDensity * dist * dist);
  col = mix(col, uFogColor, clamp(fogF, 0.0, 1.0));
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

export function makeWaterMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 }, uDeep: { value: new THREE.Color('#0b3e58') }, uShallow: { value: new THREE.Color('#2a8494') },
      uHorizon: { value: new THREE.Color('#e8bf90') }, uSunDir: { value: new THREE.Vector3(-0.55, 0.25, 0.62).normalize() },
      uSunColor: { value: new THREE.Color('#ffd29a') }, uFogColor: { value: new THREE.Color('#dcb895') },
      uFogDensity: { value: 0.00034 }, uStorm: { value: 0 }
    },
    vertexShader: WATER_VERT, fragmentShader: WATER_FRAG
  });
}

// ---- atmosphere ------------------------------------------------------------
const SKY_FRAG = `
uniform vec3 uTop; uniform vec3 uHorizon; uniform vec3 uGround; uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uStorm;
varying vec3 vDir;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p) { float f = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { f += a * noise(p); p = p * 2.03 + 7.1; a *= 0.5; } return f; }
void main() {
  vec3 d = normalize(vDir);
  float h = clamp(d.y, 0.0, 1.0);
  vec3 col = mix(uHorizon, uTop, pow(h, 0.48));
  // high wispy cirrus & storm cloud deck painted into the dome
  vec2 cp = d.xz / (abs(d.y) + 0.16);
  float cl = fbm(cp * 2.1 + vec2(3.0, 7.0));
  float cloudBand = smoothstep(0.52, 0.8, cl) * smoothstep(0.02, 0.22, d.y) * (1.0 - smoothstep(0.65, 0.95, d.y) * 0.5);
  vec3 cloudCol = mix(uHorizon * 1.28 + vec3(0.06), vec3(0.19, 0.22, 0.26), uStorm);
  col = mix(col, cloudCol, cloudBand * mix(0.55, 0.9, uStorm));
  // sun disc, halo and horizon glow
  float sd = max(dot(d, uSunDir), 0.0);
  float sun = pow(sd, 900.0) * 5.0 + pow(sd, 55.0) * 0.5 + pow(sd, 5.0) * 0.16;
  col += uSunColor * sun * (1.0 - uStorm * 0.88);
  col = mix(col, vec3(0.36, 0.4, 0.44), uStorm * 0.55 * smoothstep(0.0, 0.5, d.y));
  if (d.y < 0.0) col = mix(uHorizon, uGround, clamp(-d.y * 7.0, 0.0, 1.0));
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
const SKY_VERT = `varying vec3 vDir; void main(){ vec4 wp = modelMatrix * vec4(position, 1.0); vDir = wp.xyz - cameraPosition; gl_Position = projectionMatrix * viewMatrix * wp; gl_Position.z = gl_Position.w; }`;

export class Atmosphere {
  constructor(scene) {
    this.scene = scene;
    this.uniforms = {
      uTop: { value: new THREE.Color('#2e5f9e') }, uHorizon: { value: new THREE.Color('#f1c28f') }, uGround: { value: new THREE.Color('#8d7a67') },
      uSunDir: { value: new THREE.Vector3(-0.55, 0.25, 0.62).normalize() }, uSunColor: { value: new THREE.Color('#ffd9a6') }, uStorm: { value: 0 }
    };
    const skyMat = new THREE.ShaderMaterial({ uniforms: this.uniforms, vertexShader: SKY_VERT, fragmentShader: SKY_FRAG, side: THREE.BackSide, depthWrite: false, fog: false });
    this.sky = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 16), skyMat); this.sky.scale.setScalar(9000); this.sky.frustumCulled = false; this.sky.renderOrder = -10; scene.add(this.sky);

    this.hemi = new THREE.HemisphereLight('#c7dcff', '#7d6a50', 1.15); scene.add(this.hemi);
    this.sun = new THREE.DirectionalLight('#ffd6a0', 3.3); this.sun.position.set(-520, 310, 560); scene.add(this.sun);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(1536, 1536);
    const sc = this.sun.shadow.camera; sc.near = 10; sc.far = 1800; sc.left = -260; sc.right = 260; sc.top = 260; sc.bottom = -260;
    this.sun.shadow.bias = -0.0008; this.sun.shadow.normalBias = 0.8;
    this.target = new THREE.Vector3();
    this.sunDir = this.uniforms.uSunDir.value.clone();
    this.fogColor = new THREE.Color('#d9b696'); scene.fog = new THREE.FogExp2(this.fogColor, 0.00034);
    this.storm = 0; this.stormTarget = 0; this.weather = 'golden';
    this.rain = this._makeRain(); scene.add(this.rain);
    this.rainDrops = []; for (let i = 0; i < 700; i++) this.rainDrops.push({ x: 0, y: 0, z: 0, len: 1, sp: 1 });
    this._rainInit = false;
  }
  _makeRain() {
    const N = 700; const g = new THREE.BufferGeometry(); const arr = new Float32Array(N * 6);
    g.setAttribute('position', new THREE.BufferAttribute(arr, 3).setUsage(THREE.DynamicDrawUsage));
    const m = new THREE.LineBasicMaterial({ color: 0xbfd6ea, transparent: true, opacity: 0.0, depthWrite: false, fog: false });
    const l = new THREE.LineSegments(g, m); l.frustumCulled = false; l.renderOrder = 7; l.visible = false; return l;
  }
  setWeather(name, immediate = false) {
    this.weather = name === 'storm' ? 'storm' : 'golden'; this.stormTarget = this.weather === 'storm' ? 1 : 0;
    if (immediate) { this.storm = this.stormTarget; this.apply(0); }
  }
  update(dt, cameraPos, elapsed) {
    this.sky.position.copy(cameraPos);
    this.storm += (this.stormTarget - this.storm) * Math.min(1, dt * (this.forceFast ? 100 : 0.7));
    this.apply(elapsed);
    this.uniforms.uTop.value.copy(this._top); this.uniforms.uHorizon.value.copy(this._hor); this.uniforms.uGround.value.copy(this._ground);
    this.uniforms.uSunColor.value.copy(this._sunCol); this.uniforms.uStorm.value = this.storm;
    // keep the shadow frustum around the action
    this.sun.target.position.copy(this.target); this.sun.target.updateMatrixWorld();
    const d = this._sunDir;
    this.sun.position.set(this.target.x + d.x * 720, this.target.y + d.y * 720, this.target.z + d.z * 720);
    this.sun.shadow.camera.updateProjectionMatrix();
    this._updateRain(dt, cameraPos);
  }
  apply() {
    const s = this.storm, t = this.storm;
    const mix = (a, b, k) => new THREE.Color(a).lerp(new THREE.Color(b), k);
    this._top = mix('#27578f', '#1d232c', s); this._hor = mix('#f3c591', '#68737d', s); this._ground = mix('#8e7b68', '#404850', s);
    this._sunCol = mix('#ffd7a0', '#9fb0c2', s);
    const sd = new THREE.Vector3(-0.55, 0.255, 0.62).normalize(); const sdS = new THREE.Vector3(-0.2, 0.55, 0.45).normalize();
    this._sunDir = sd.lerp(sdS, s).normalize();
    this.uniforms.uSunDir.value.copy(this._sunDir);
    const fog = mix('#dcb895', '#58646e', s); this.fogColor.copy(fog); this.scene.fog.color.copy(fog); this.scene.fog.density = lerp(0.00033, 0.00145, s);
    this.sun.intensity = lerp(3.35, 0.95, s); this.sun.color.set(mix('#ffd6a0', '#b9c8d8', s));
    this.hemi.intensity = lerp(1.1, 0.95, s); this.hemi.color.set(mix('#c9ddff', '#9babbc', s)); this.hemi.groundColor.set(mix('#7d6a50', '#3f464e', s));
    this.rain.material.opacity = s * 0.42; this.rain.visible = s > 0.03;
  }
  _updateRain(dt, cam) {
    if (this.storm < 0.04) return;
    const N = this.rainDrops.length; const arr = this.rain.geometry.attributes.position.array;
    if (!this._rainInit) { for (const d of this.rainDrops) this._respawnDrop(d, cam, true); this._rainInit = true; }
    // wind direction (matches scenario wind roughly)
    const wx = 11, wz = 5;
    for (let i = 0; i < N; i++) {
      const d = this.rainDrops[i]; d.y -= d.sp * dt; d.x += wx * dt; d.z += wz * dt;
      if (d.y < cam.y - 45 || Math.abs(d.x - cam.x) > 110 || Math.abs(d.z - cam.z) > 110) this._respawnDrop(d, cam, false);
      const k = i * 6;
      arr[k] = d.x; arr[k + 1] = d.y; arr[k + 2] = d.z;
      arr[k + 3] = d.x - wx * 0.045; arr[k + 4] = d.y + d.len; arr[k + 5] = d.z - wz * 0.045;
    }
    this.rain.geometry.attributes.position.needsUpdate = true;
  }
  _respawnDrop(d, cam, initial) {
    d.x = cam.x + (Math.random() - 0.5) * 150; d.z = cam.z + (Math.random() - 0.5) * 150;
    d.y = cam.y + (initial ? (Math.random() - 0.3) * 90 : 35 + Math.random() * 20);
    d.len = 1.8 + Math.random() * 2.8; d.sp = 42 + Math.random() * 24;
  }
}
