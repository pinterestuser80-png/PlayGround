// Procedural metropolis: instanced towers with procedural lit windows, roads,
// moving traffic and a terrain-following highway connecting to Vanguard Airbase.
import * as THREE from 'three';
import { CITY, heightAt, mulberry32, hash2, clamp, smoothstep, lerp, TAU } from './noise.js';
import { getGlowTexture } from './aircraftTextures.js';

const buildingVertex = /* glsl */`
  attribute float aSeed;
  varying vec3 vLocal;
  varying vec3 vWorld;
  varying vec3 vNormalW;
  varying vec3 vScale;
  varying float vSeed;
  varying vec3 vColor;
  varying float vFace;
  void main() {
    vec4 wp = instanceMatrix * vec4(position, 1.0);
    vLocal = position;
    vWorld = wp.xyz;
    vNormalW = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * normal);
    vScale = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
    vSeed = aSeed;
    #ifdef USE_INSTANCING_COLOR
      vColor = instanceColor;
    #else
      vColor = vec3(0.5);
    #endif
    vFace = abs(vNormalW.x) > abs(vNormalW.z) ? 0.0 : 1.0;
    gl_Position = projectionMatrix * viewMatrix * modelMatrix * wp;
  }
`;
const buildingFragment = /* glsl */`
  precision highp float;
  varying vec3 vLocal;
  varying vec3 vWorld;
  varying vec3 vNormalW;
  varying vec3 vScale;
  varying float vSeed;
  varying vec3 vColor;
  varying float vFace;
  uniform vec3 uSunDir, uSunColor, uAmbient, uFogColor, uCameraPos;
  uniform float uTime, uFogDensity, uNight, uLightning;
  float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  float hash3(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
  void main() {
    vec3 N = normalize(vNormalW);
    bool roof = abs(N.y) > 0.5;
    float height = vScale.y;
    float horiz = vFace < 0.5 ? vLocal.z * vScale.z : vLocal.x * vScale.x;
    float yWorldLocal = (vLocal.y + 0.5) * height;
    vec2 cellSize = vec2(3.6, 3.9);
    vec2 g = vec2(horiz / cellSize.x, yWorldLocal / cellSize.y);
    vec2 cell = floor(g);
    vec2 f = fract(g);
    float faceId = vFace * 2.0 + step(0.0, (vFace < 0.5 ? N.x : N.z)) + 1.0;
    // Facade base + subtle grime streaks
    vec3 base = vColor;
    float streak = hash(vec2(cell.x * 0.7 + faceId * 3.1, vSeed * 17.0));
    base *= 0.86 + 0.16 * hash(vec2(faceId + vSeed * 5.0, floor(g.y * 0.5)));
    base *= 0.92 + 0.12 * smoothstep(0.0, 1.0, 1.0 - yWorldLocal / max(height, 1.0));
    vec3 col;
    if (roof) {
      col = base * 0.42;
      // rooftop machinery grid
      vec2 rg = fract(vLocal.xz * vScale.xz / 9.0 + vSeed);
      float unit = step(0.16, rg.x) * step(rg.x, 0.72) * step(0.2, rg.y) * step(rg.y, 0.7);
      col = mix(col, base * 0.62, unit * 0.7);
      col *= 0.8 + 0.2 * N.y;
    } else {
      // Window opening inset
      float wx0 = (height < 16.0) ? 0.19 : 0.15;
      float wy0 = (height < 16.0) ? 0.26 : 0.22;
      float win = smoothstep(wx0, wx0 + 0.05, f.x) * (1.0 - smoothstep(0.88 - wx0, 0.92 - wx0, f.x))
                * smoothstep(wy0, wy0 + 0.07, f.y) * (1.0 - smoothstep(0.82, 0.86, f.y));
      // no windows in the rooftop parapet / lower plinth
      win *= step(2.6, height - yWorldLocal) * step(2.2, yWorldLocal);
      // optional vertical mullion pattern for towers
      float mullion = (height > 70.0) ? smoothstep(0.012, 0.03, abs(f.x - 0.5)) : 1.0;
      win *= mix(1.0, 0.55 + 0.45 * mullion, step(70.0, height));
      float faceSeed = faceId * 19.3 + vSeed * 113.0;
      float rnd = hash3(vec3(cell, faceSeed));
      float rnd2 = hash3(vec3(cell.yx + 3.7, faceSeed + 1.0));
      // Glass reflection tint (sky-facing gradient)
      vec3 glassDay = mix(vec3(0.018, 0.032, 0.048), vec3(0.10, 0.17, 0.24), 0.35 + 0.4 * fract(horiz * 0.031 + vSeed));
      float occ = step(1.0, height - yWorldLocal) * step(0.0, yWorldLocal);
      // Lighting
      float ndl = max(dot(N, uSunDir), 0.0);
      vec3 lit = base * (uSunColor * ndl * 0.95 + uAmbient);
      vec3 glassLit = glassDay * (uSunColor * (0.45 + ndl * 0.6) + uAmbient * 1.4);
      col = mix(lit, glassLit, win * 0.94);
      // interior ceiling / blinds variation
      col += win * vec3(0.015, 0.02, 0.025) * step(0.45, f.y);
      // Night-time window illumination
      float litChance = 0.16 + 0.5 * uNight + 0.12 * step(120.0, height);
      float rndL = hash3(vec3(cell + 7.31, faceSeed + 4.0));
      float on = step(1.0 - litChance, rndL) * step(0.02, uNight + 0.12 * step(120.0, height));
      // Slight flicker on a few windows (TV screens)
      float tv = step(0.86, hash3(vec3(cell + 11.0, faceSeed))) * (0.78 + 0.22 * sin(uTime * 7.0 + rnd * 40.0));
      vec3 warm = mix(vec3(1.0, 0.62, 0.30), vec3(1.0, 0.84, 0.60), rnd2);
      vec3 cool = mix(vec3(0.55, 0.78, 1.0), vec3(0.85, 0.95, 1.0), rnd2);
      vec3 wcol = mix(warm, cool, step(0.68, rnd2));
      float windowGlow = win * on * (0.75 + 0.5 * rnd);
      // vertical blind shading
      windowGlow *= mix(0.5, 1.0, smoothstep(0.2, 0.7, abs(f.x - 0.5) * 2.0));
      col += wcol * windowGlow * 2.6 * (0.65 + 0.35 * uNight);
      col += wcol * win * step(1.0 - litChance * 0.25, rndL) * tv * 0.5 * uNight;
      // Street-level warm spill on ground floor / plinth
      float plinth = 1.0 - step(2.6, yWorldLocal);
      col = mix(col, base * (uAmbient + uSunColor * ndl * 0.6) + vec3(1.0, 0.55, 0.25) * plinth * 0.22 * uNight, 0.25 * plinth);
    }
    // Lightning flash
    col += vec3(0.55, 0.65, 0.95) * uLightning * 0.5 * (0.35 + 0.65 * max(N.y, 0.0));
    // Exponential-squared distance fog
    float dist = distance(vWorld, uCameraPos);
    float fogF = 1.0 - exp(-uFogDensity * uFogDensity * dist * dist);
    col = mix(col, uFogColor, clamp(fogF, 0.0, 1.0));
    gl_FragColor = vec4(col, 1.0);
  }
`;

function makeRoadTexture() {
  const c = document.createElement('canvas'); c.width = 128; c.height = 512;
  const x = c.getContext('2d');
  x.fillStyle = '#23272c'; x.fillRect(0, 0, 128, 512);
  const rng = mulberry32(55);
  for (let i = 0; i < 500; i++) { const g = 30 + Math.floor(rng() * 30); x.fillStyle = `rgba(${g},${g + 2},${g + 4},0.25)`; x.fillRect(rng() * 128, rng() * 512, 2 + rng() * 4, 2 + rng() * 4); }
  // lane edges
  x.fillStyle = 'rgba(200,200,190,0.5)'; x.fillRect(10, 0, 2, 512); x.fillRect(116, 0, 2, 512);
  // dashed centre markings
  x.fillStyle = 'rgba(230,196,72,0.9)';
  for (let y = 0; y < 512; y += 48) { x.fillRect(61, y, 4, 22); x.fillRect(52, y + 30, 3, 16); x.fillRect(72, y + 6, 3, 16); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4;
  return t;
}

function makeHighwayTexture() {
  const c = document.createElement('canvas'); c.width = 128; c.height = 256;
  const x = c.getContext('2d');
  x.fillStyle = '#24282e'; x.fillRect(0, 0, 128, 256);
  const rng = mulberry32(88);
  for (let i = 0; i < 400; i++) { x.fillStyle = `rgba(${30 + rng() * 30},${32 + rng() * 30},${36 + rng() * 30},0.25)`; x.fillRect(rng() * 128, rng() * 256, 2 + rng() * 4, 2 + rng() * 6); }
  x.fillStyle = 'rgba(225,225,215,0.8)'; x.fillRect(6, 0, 3, 256); x.fillRect(119, 0, 3, 256);
  x.fillStyle = 'rgba(225,190,70,0.9)'; x.fillRect(62, 0, 4, 256);
  x.fillStyle = 'rgba(215,215,205,0.65)'; for (let y = 0; y < 256; y += 64) { x.fillRect(32, y, 2, 32); x.fillRect(94, y + 32, 2, 32); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4;
  return t;
}

export function createCity(scene, U) {
  const rng = mulberry32(20260412);
  const group = new THREE.Group(); group.name = 'neo-cypress';
  const baseY = CITY.y;

  // --- Building instances --------------------------------------------------
  const buildings = [];
  const block = 150, roadHalf = 14, blockHalf = block / 2 - roadHalf;
  const palette = [
    [0.50, 0.55, 0.60], [0.62, 0.64, 0.66], [0.42, 0.47, 0.52], [0.58, 0.55, 0.50],
    [0.36, 0.40, 0.45], [0.66, 0.62, 0.56], [0.45, 0.41, 0.38], [0.30, 0.35, 0.42],
  ];
  const addBuilding = (lx, lz, w, d, h, core, seed) => {
    const c = palette[Math.floor(rng() * palette.length)];
    const tint = 0.78 + rng() * 0.35;
    buildings.push({
      x: CITY.x + lx, z: CITY.z + lz, w, d, h, seed,
      color: [c[0] * tint, c[1] * tint, c[2] * tint],
      core,
    });
  };

  for (let gx = -6; gx <= 6; gx++) {
    for (let gz = -6; gz <= 6; gz++) {
      const lx = gx * block, lz = gz * block;
      const dist = Math.hypot(lx, lz);
      if (dist > 1020) continue;
      const core = clamp(1 - dist / 780, 0, 1);
      // occasional parks / plazas
      if (dist > 180 && rng() < 0.075) continue;
      if (dist < 430) {
        // downtown towers
        const w = 42 + rng() * 26, d = 40 + rng() * 26;
        const tall = 85 + Math.pow(core, 1.25) * (130 + rng() * 110) + rng() * 38;
        addBuilding(lx + (rng() - 0.5) * 12, lz + (rng() - 0.5) * 12, w, d, tall, core, rng());
      } else if (dist < 760) {
        // midtown commercial / apartments: two per block
        for (const sx of [-1, 1]) {
          const w = 38 + rng() * 16, d = 38 + rng() * 24;
          const h = 26 + core * 68 + rng() * 26;
          addBuilding(lx + sx * 27 + (rng() - 0.5) * 6, lz + (rng() - 0.5) * 16, w, d, h, core, rng());
        }
      } else {
        // outer residential / light-industrial district
        const n = rng() < 0.42 ? 3 : 2;
        if (n === 2) {
          for (const sx of [-1, 1]) {
            const industrial = rng() < 0.28;
            const w = industrial ? 44 + rng() * 10 : 26 + rng() * 14;
            const d = industrial ? 36 + rng() * 12 : 26 + rng() * 16;
            const h = industrial ? 9 + rng() * 7 : 8 + rng() * 17;
            addBuilding(lx + sx * 27 + (rng() - 0.5) * 8, lz + (rng() - 0.5) * 20, w, d, h, 0, rng());
          }
        } else {
          addBuilding(lx - 30, lz - 24, 26 + rng() * 10, 24 + rng() * 10, 8 + rng() * 12, 0, rng());
          addBuilding(lx + 30, lz - 24, 28 + rng() * 12, 24 + rng() * 10, 10 + rng() * 16, 0, rng());
          addBuilding(lx + (rng() - 0.5) * 16, lz + 30, 46 + rng() * 16, 24 + rng() * 10, 7 + rng() * 8, 0, rng());
        }
      }
    }
  }

  const count = buildings.length;
  const geo = new THREE.BoxGeometry(1, 1, 1);
  geo.translate(0, 0.5, 0);
  const seeds = new Float32Array(count);
  const mat = new THREE.ShaderMaterial({
    vertexShader: buildingVertex, fragmentShader: buildingFragment,
    uniforms: {
      uSunDir: U.uSunDir, uSunColor: U.uSunColor, uAmbient: U.uAmbient, uFogColor: U.uFogColor,
      uCameraPos: U.uCameraPos, uTime: U.uTime, uFogDensity: U.uFogDensity, uNight: U.uNight, uLightning: U.uLightning,
    },
  });
  const mesh = new THREE.InstancedMesh(geo, mat, count);
  mesh.frustumCulled = false;
  const dummy = new THREE.Object3D();
  const colors = new Float32Array(count * 3);
  const tallTops = [];
  buildings.forEach((b, i) => {
    dummy.position.set(b.x, baseY, b.z); dummy.scale.set(b.w, b.h, b.d); dummy.rotation.set(0, 0, 0);
    dummy.updateMatrix(); mesh.setMatrixAt(i, dummy.matrix);
    seeds[i] = b.seed;
    colors[i * 3] = b.color[0]; colors[i * 3 + 1] = b.color[1]; colors[i * 3 + 2] = b.color[2];
    if (b.h > 95) tallTops.push([b.x, baseY + b.h + 6, b.z, b.h]);
  });
  geo.setAttribute('aSeed', new THREE.InstancedBufferAttribute(seeds, 1));
  mesh.instanceColor = new THREE.InstancedBufferAttribute(colors, 3);
  mesh.instanceMatrix.needsUpdate = true;
  group.add(mesh);

  // --- Tower crowns, spires, aviation lights -------------------------------
  const crownMat = new THREE.MeshStandardMaterial({ color: 0x343b43, roughness: 0.55, metalness: 0.6, envMapIntensity: 0.9 });
  const crownList = [];
  buildings.forEach((b) => {
    if (b.h > 80 && rng() < 0.68) {
      crownList.push({ x: b.x, y: baseY + b.h, z: b.z, w: b.w * (0.45 + rng() * 0.22), h: 5 + rng() * 12, d: b.d * (0.45 + rng() * 0.22) });
      if (rng() < 0.55) crownList.push({ x: b.x, y: baseY + b.h + 10, z: b.z, w: 2.0, h: 18 + rng() * 34, d: 2.0 });
    }
  });
  if (crownList.length) {
    const crowns = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), crownMat, crownList.length);
    crownList.forEach((c, i) => { dummy.position.set(c.x, c.y + c.h / 2, c.z); dummy.scale.set(c.w, c.h, c.d); dummy.rotation.set(0, 0, 0); dummy.updateMatrix(); crowns.setMatrixAt(i, dummy.matrix); });
    group.add(crowns);
  }
  // Red aviation obstruction lights on tall towers
  const lightPositions = [];
  for (const [x, , z, h] of tallTops) { lightPositions.push(x, baseY + h, z); if (rng() < 0.5) lightPositions.push(x + 4, baseY + h * 0.55, z + 4); }
  const avGeo = new THREE.BufferGeometry();
  avGeo.setAttribute('position', new THREE.Float32BufferAttribute(lightPositions, 3));
  const avMat = new THREE.PointsMaterial({ map: getGlowTexture(), color: 0xff3a2c, size: 11, sizeAttenuation: true, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false });
  const avLights = new THREE.Points(avGeo, avMat); group.add(avLights);

  // --- Roads (instanced strips with lane-marking texture) ------------------
  const roadTex = makeRoadTexture();
  const roadMat = new THREE.MeshStandardMaterial({ map: roadTex, roughness: 0.93, metalness: 0.03, polygonOffset: true, polygonOffsetFactor: -2 });
  const roadPositions = [];
  for (let k = -7; k <= 6; k++) {
    const off = k * block + block / 2;
    for (let j = -6; j <= 5; j++) {
      const along = j * block + block / 2;
      if (Math.hypot(off, along) < 990) { roadPositions.push({ x: CITY.x + off, z: CITY.z + along, horizontal: false }); roadPositions.push({ x: CITY.x + along, z: CITY.z + off, horizontal: true }); }
    }
  }
  const roadGeo = new THREE.PlaneGeometry(17, block);
  roadGeo.rotateX(-Math.PI / 2);
  const roads = new THREE.InstancedMesh(roadGeo, roadMat, roadPositions.length);
  roadPositions.forEach((r, i) => {
    dummy.position.set(r.x, baseY + 0.065, r.z); dummy.rotation.set(0, r.horizontal ? Math.PI / 2 : 0, 0); dummy.scale.set(1, 1, 1); dummy.updateMatrix(); roads.setMatrixAt(i, dummy.matrix);
  });
  group.add(roads);

  // Plaza / sidewalk underlay (large dark slab)
  const plaza = new THREE.Mesh(new THREE.CircleGeometry(1085, 48).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x30353a, roughness: 0.95, metalness: 0.02 }));
  plaza.position.set(CITY.x, baseY + 0.035, CITY.z); plaza.receiveShadow = true; group.add(plaza);

  // --- Highway from Vanguard Airbase to Neo-Cypress -----------------------
  const hwPts = [
    new THREE.Vector3(380, 0, -150), new THREE.Vector3(620, 0, -520), new THREE.Vector3(980, 0, -780),
    new THREE.Vector3(1380, 0, -920), new THREE.Vector3(1760, 0, -1150), new THREE.Vector3(2120, 0, -1450),
    new THREE.Vector3(2420, 0, -1720), new THREE.Vector3(2620, 0, -2020), new THREE.Vector3(2800, 0, -2280),
  ];
  const hwCurve = new THREE.CatmullRomCurve3(hwPts, false, 'catmullrom', 0.4);
  const hwSamples = 150;
  const hwW = 26;
  const hwPos = [], hwUv = [], hwIdx = [];
  const bridgeStart = 0.64, bridgeEnd = 0.80;
  for (let i = 0; i <= hwSamples; i++) {
    const u = i / hwSamples;
    const p = hwCurve.getPointAt(u), tan = hwCurve.getTangentAt(u);
    const nx = -tan.z, nz = tan.x;
    const inBridge = u > bridgeStart && u < bridgeEnd;
    const bridgeBlend = inBridge ? Math.sin(((u - bridgeStart) / (bridgeEnd - bridgeStart)) * Math.PI) : 0;
    for (const side of [-1, 1]) {
      const x = p.x + nx * side * hwW * 0.5, z = p.z + nz * side * hwW * 0.5;
      let y = heightAt(x, z) + 0.22;
      // Smooth the two road edges so the highway crosses small dips
      y = Math.max(y, heightAt(p.x, p.z) + 0.22);
      if (inBridge) y += bridgeBlend * 9.5;
      hwPos.push(x, y, z);
      hwUv.push(side < 0 ? 0 : 1, u * 34);
    }
  }
  for (let i = 0; i < hwSamples; i++) {
    const a = i * 2, b = a + 1, c = a + 2, d = a + 3;
    hwIdx.push(a, c, b, b, c, d);
  }
  const hwGeo = new THREE.BufferGeometry();
  hwGeo.setAttribute('position', new THREE.Float32BufferAttribute(hwPos, 3));
  hwGeo.setAttribute('uv', new THREE.Float32BufferAttribute(hwUv, 2));
  hwGeo.setIndex(hwIdx); hwGeo.computeVertexNormals();
  const hwMat = new THREE.MeshStandardMaterial({ map: makeHighwayTexture(), roughness: 0.88, metalness: 0.05, side: THREE.DoubleSide });
  const highway = new THREE.Mesh(hwGeo, hwMat); highway.receiveShadow = true; group.add(highway);

  // Bridge piers + guard rail posts on elevated section
  const pierMat = new THREE.MeshStandardMaterial({ color: 0x7c8285, roughness: 0.85, metalness: 0.1 });
  const pierPositions = [];
  for (let k = 0; k <= 10; k++) {
    const u = lerp(bridgeStart + 0.01, bridgeEnd - 0.01, k / 10);
    const p = hwCurve.getPointAt(u); const tan = hwCurve.getTangentAt(u); const nx = -tan.z, nz = tan.x;
    const ground = heightAt(p.x, p.z);
    const top = ground + 0.22 + 12.5 * Math.sin(((u - bridgeStart) / (bridgeEnd - bridgeStart)) * Math.PI) - 1.4;
    for (const side of [-1, 1]) {
      const px = p.x + nx * side * 9.5, pz = p.z + nz * side * 9.5;
      const h = Math.max(2, top - ground);
      const pier = new THREE.Mesh(new THREE.BoxGeometry(2.4, h, 2.4), pierMat);
      pier.position.set(px, ground + h / 2, pz); group.add(pier);
    }
    // cross beam
    const beam = new THREE.Mesh(new THREE.BoxGeometry(hwW * 0.86, 1.2, 2.2), pierMat);
    beam.position.set(p.x, top, p.z); beam.rotation.y = Math.atan2(tan.x, tan.z); group.add(beam);
    if (k % 2 === 0) { pierPositions.push([p.x, top + 17, p.z, ground]); }
  }
  // Suspension pylons + cables for bridge silhouette
  const cableMat = new THREE.LineBasicMaterial({ color: 0xaab4bd, transparent: true, opacity: 0.55 });
  for (const u of [bridgeStart + 0.015, bridgeEnd - 0.015]) {
    const p = hwCurve.getPointAt(u), tan = hwCurve.getTangentAt(u), nx = -tan.z, nz = tan.x;
    const ground = heightAt(p.x, p.z);
    const towerTop = ground + 34;
    for (const side of [-1, 1]) {
      const bx = p.x + nx * side * 11.2, bz = p.z + nz * side * 11.2;
      const pylon = new THREE.Mesh(new THREE.BoxGeometry(2.2, towerTop - ground, 2.2), pierMat);
      pylon.position.set(bx, (towerTop + ground) / 2, bz); group.add(pylon);
    }
    const cross = new THREE.Mesh(new THREE.BoxGeometry(hwW + 4, 2.0, 2.4), pierMat);
    cross.position.set(p.x, towerTop - 2, p.z); cross.rotation.y = Math.atan2(tan.x, tan.z); group.add(cross);
    // fan cables
    const pts = [];
    for (let k = -5; k <= 5; k++) {
      if (k === 0) continue;
      const cu = clamp(u + k * 0.012, 0.01, 0.98);
      const cp = hwCurve.getPointAt(cu), ct = hwCurve.getTangentAt(cu), cnx = -ct.z, cnz = ct.x;
      const cy = heightAt(cp.x, cp.z) + 0.22 + (cu > bridgeStart && cu < bridgeEnd ? Math.sin(((cu - bridgeStart) / (bridgeEnd - bridgeStart)) * Math.PI) * 9.5 : 0);
      for (const side of [-1, 1]) {
        const deckX = cp.x + cnx * side * 12, deckZ = cp.z + cnz * side * 12;
        const tx = p.x + nx * side * 10.8, tz = p.z + nz * side * 10.8;
        pts.push(tx, towerTop - 4, tz, deckX, cy + 0.5, deckZ);
      }
    }
    const cg = new THREE.BufferGeometry(); cg.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    group.add(new THREE.LineSegments(cg, cableMat));
  }

  // --- Traffic instancing --------------------------------------------------
  const carGeo = new THREE.BoxGeometry(1.9, 1.15, 4.2);
  carGeo.translate(0, 0.6, 0);
  const carMat = new THREE.MeshStandardMaterial({ color: 0x2a3038, roughness: 0.4, metalness: 0.6 });
  const carCount = 150;
  const cars = new THREE.InstancedMesh(carGeo, carMat, carCount);
  const carColors = new Float32Array(carCount * 3);
  let seed = 1234;
  const crng = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  const carData = [];
  for (let i = 0; i < carCount; i++) {
    if (i < 34) {
      // highway traffic
      carData.push({ type: 'highway', u: crng(), speed: 0.018 + crng() * 0.014, lane: crng() < 0.5 ? -5.5 : 5.5, dir: crng() < 0.5 ? 1 : -1 });
    } else {
      // city grid
      const axis = crng() < 0.5 ? 'x' : 'z';
      const line = (Math.floor(crng() * 13) - 6) * block + block / 2 + (crng() < 0.5 ? -4 : 4);
      carData.push({ type: 'grid', axis, line, along: crng() * 1900 - 950, speed: 7 + crng() * 8, dir: crng() < 0.5 ? 1 : -1 });
    }
    const g = 0.2 + crng() * 0.4; carColors[i * 3] = g; carColors[i * 3 + 1] = g * 1.02; carColors[i * 3 + 2] = g * 1.08;
  }
  cars.instanceColor = new THREE.InstancedBufferAttribute(carColors, 3);
  cars.frustumCulled = false; group.add(cars);
  // Head/tail light points (rendered as additive glows)
  const lightGeo = new THREE.BufferGeometry();
  lightGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(carCount * 2 * 3), 3));
  lightGeo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(carCount * 2 * 3), 3));
  const lightMat = new THREE.PointsMaterial({ map: getGlowTexture(), size: 7, sizeAttenuation: true, vertexColors: true, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false });
  const carLights = new THREE.Points(lightGeo, lightMat); carLights.frustumCulled = false; group.add(carLights);

  const _v = new THREE.Vector3(), _tan = new THREE.Vector3(), _n = new THREE.Vector3();
  const carState = carData.map(() => ({ x: 0, z: 0, ang: 0, y: baseY + 0.1 }));
  function update(t, dt) {
    const matArr = cars.instanceMatrix.array;
    const lp = lightGeo.attributes.position.array, lc = lightGeo.attributes.color.array;
    for (let i = 0; i < carCount; i++) {
      const c = carData[i]; const st = carState[i];
      if (c.type === 'highway') {
        c.u += c.dir * c.speed * dt * 0.25;
        if (c.u > 0.995) c.u = 0.005; if (c.u < 0.005) c.u = 0.995;
        hwCurve.getPointAt(c.u, _v); hwCurve.getTangentAt(c.u, _tan);
        _n.set(-_tan.z, 0, _tan.x);
        const p = _v; const side = c.dir > 0 ? 1 : -1;
        let y = heightAt(p.x, p.z) + 0.22;
        const inBridge = c.u > bridgeStart && c.u < bridgeEnd;
        if (inBridge) y += Math.sin(((c.u - bridgeStart) / (bridgeEnd - bridgeStart)) * Math.PI) * 9.5;
        st.x = p.x + _n.x * c.lane * side; st.z = p.z + _n.z * c.lane * side;
        st.y = y; st.ang = Math.atan2(_tan.x * c.dir, _tan.z * c.dir);
      } else {
        c.along = ((c.along + c.dir * c.speed * dt + 950) % 1900) - 950;
        if (c.axis === 'x') { st.x = CITY.x + c.along; st.z = CITY.z + c.line; st.ang = c.dir > 0 ? Math.PI / 2 : -Math.PI / 2; }
        else { st.x = CITY.x + c.line; st.z = CITY.z + c.along; st.ang = c.dir > 0 ? 0 : Math.PI; }
        st.y = baseY + 0.1;
      }
      const cs = Math.cos(st.ang), sn = Math.sin(st.ang);
      // column-major matrix with Z-rotation about Y: local X -> (cs,0,-sn), local Z -> (sn,0,cs)
      const o = i * 16;
      matArr[o] = cs; matArr[o + 1] = 0; matArr[o + 2] = -sn; matArr[o + 3] = 0;
      matArr[o + 4] = 0; matArr[o + 5] = 1; matArr[o + 6] = 0; matArr[o + 7] = 0;
      matArr[o + 8] = sn; matArr[o + 9] = 0; matArr[o + 10] = cs; matArr[o + 11] = 0;
      matArr[o + 12] = st.x; matArr[o + 13] = st.y; matArr[o + 14] = st.z; matArr[o + 15] = 1;
      // headlights at front (+local Z), tail lights at back (-local Z)
      const front = 2.35, back = -2.25, half = 0.68, ly = st.y + 0.7;
      lp[i * 6] = st.x + sn * front + cs * half; lp[i * 6 + 1] = ly; lp[i * 6 + 2] = st.z + cs * front - sn * half;
      lp[i * 6 + 3] = st.x - sn * back + cs * half; lp[i * 6 + 4] = ly; lp[i * 6 + 5] = st.z - cs * back - sn * half;
      lc[i * 6] = 1.0; lc[i * 6 + 1] = 0.9; lc[i * 6 + 2] = 0.72;
      lc[i * 6 + 3] = 1.0; lc[i * 6 + 4] = 0.12; lc[i * 6 + 5] = 0.06;
    }
    cars.instanceMatrix.needsUpdate = true;
    lightGeo.attributes.position.needsUpdate = true; lightGeo.attributes.color.needsUpdate = true;
    // aviation light blink
    avMat.opacity = 0.35 + 0.55 * (0.5 + 0.5 * Math.sin(t * 2.2));
  }
  update(0, 0.016);

  scene.add(group);
  return { group, update, buildings };
}

function yearSafe(y) { return isFinite(y) ? y : 30; }
