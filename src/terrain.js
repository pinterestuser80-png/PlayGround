// Procedural terrain: 3-level heightfield (near 60 m, mid 250 m, far 1.25 km),
// biome vertex colours, tiling detail map and instanced conifer forests.
import * as THREE from 'three';
import {
  heightAt, slopeAt, forestAt, inAirbaseZone, inCityZone,
  clamp, lerp, smoothstep, mulberry32, fbm2,
} from './noise.js';

const PAL = {
  sand: new THREE.Color('#c9b78c'),
  sandWet: new THREE.Color('#94866a'),
  grassLush: new THREE.Color('#58753b'),
  grassMid: new THREE.Color('#6f8245'),
  grassDry: new THREE.Color('#a39a5b'),
  forest: new THREE.Color('#33502c'),
  rock: new THREE.Color('#736c5f'),
  rockDark: new THREE.Color('#4c4841'),
  rockHigh: new THREE.Color('#86847f'),
  snow: new THREE.Color('#eef3f7'),
  seabed: new THREE.Color('#243534'),
};
const _c = new THREE.Color();
const _rc = new THREE.Color();

function terrainColor(target, x, z, h, slope) {
  const dry = smoothstep(4300, 7600, x) * smoothstep(-1500, 800, z);
  const patch = fbm2(x * 0.0012 + 5.1, z * 0.0012 - 3.7, 2) * 0.5 + 0.5;
  if (h < -2) {
    // under water: sea bed (mostly hidden by the ocean surface)
    target.copy(PAL.seabed).multiplyScalar(0.72 + patch * 0.4);
    return;
  }
  target.copy(PAL.grassLush).lerp(PAL.grassMid, clamp(patch * 0.95 + dry * 0.4, 0, 1));
  target.lerp(PAL.grassDry, clamp(dry * 0.85 + (patch - 0.5) * 0.5, 0, 1));

  // forest canopy tint at lower, flatter altitudes
  const forestAmt = (1 - dry) * smoothstep(0.42, 0.74, patch) * (1 - smoothstep(520, 900, h)) * (1 - smoothstep(0.28, 0.58, slope));
  target.lerp(PAL.forest, clamp(forestAmt * 0.85, 0, 1));

  // shoreline sand
  const beach = 1 - smoothstep(1.4, 7.5, h);
  target.lerp(PAL.sand, beach);
  target.lerp(PAL.sandWet, smoothstep(1.2, -2.5, h) * 0.7);

  // exposed rock on steep faces and high ground
  const rockAmt = clamp(smoothstep(0.45, 0.98, slope) + smoothstep(880, 1350, h) * 0.5 + dry * 0.07, 0, 1);
  _rc.copy(PAL.rock).lerp(PAL.rockDark, clamp(patch * 1.3 - 0.15, 0, 1));
  _rc.lerp(PAL.rockHigh, smoothstep(1000, 1700, h));
  target.lerp(_rc, rockAmt);

  // snow caps
  const snowLine = 960 + (patch - 0.5) * 230 + slope * 170;
  const snowAmt = smoothstep(snowLine, snowLine + 230, h) * (1 - smoothstep(0.95, 1.5, slope) * 0.85);
  target.lerp(PAL.snow, snowAmt);

  // gentle macro variation
  target.multiplyScalar(0.9 + 0.2 * patch);
}

function makeDetailTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const x = c.getContext('2d');
  x.fillStyle = '#dcdcdc'; x.fillRect(0, 0, 256, 256);
  const rng = mulberry32(7171);
  // large soft mottling
  for (let i = 0; i < 70; i++) {
    const px = rng() * 256, py = rng() * 256, r = 18 + rng() * 42;
    const g = x.createRadialGradient(px, py, 0, px, py, r);
    const dark = rng() > 0.5;
    g.addColorStop(0, dark ? 'rgba(40,44,38,0.14)' : 'rgba(255,255,250,0.14)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    x.fillStyle = g; x.fillRect(px - r, py - r, r * 2, r * 2);
  }
  // grain / speckles
  for (let i = 0; i < 5200; i++) {
    const v = rng();
    x.fillStyle = v > 0.5 ? `rgba(255,255,250,${0.04 + rng() * 0.1})` : `rgba(25,28,24,${0.04 + rng() * 0.12})`;
    x.fillRect(rng() * 256, rng() * 256, 1 + rng() * 3, 1 + rng() * 3);
  }
  // tiny pebble / grass stroke accents
  for (let i = 0; i < 260; i++) {
    x.strokeStyle = rng() > 0.5 ? 'rgba(240,240,225,0.12)' : 'rgba(30,34,26,0.14)';
    x.lineWidth = 1;
    const px = rng() * 256, py = rng() * 256;
    x.beginPath(); x.moveTo(px, py); x.lineTo(px + (rng() - 0.5) * 8, py + (rng() - 0.5) * 8); x.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function buildGridMesh({ x0, z0, size, segs, uvScale, dropFn, detailMap, receiveShadow = false }) {
  const n = segs + 1;
  const heights = new Float32Array(n * n);
  const pos = new Float32Array(n * n * 3);
  const col = new Float32Array(n * n * 3);
  const uv = new Float32Array(n * n * 2);
  const step = size / segs;
  for (let j = 0; j < n; j++) {
    const z = z0 + j * step;
    for (let i = 0; i < n; i++) {
      const x = x0 + i * step;
      const k = j * n + i;
      let h = heightAt(x, z);
      if (dropFn) h -= dropFn(x, z);
      heights[k] = h;
      pos[k * 3] = x; pos[k * 3 + 1] = h; pos[k * 3 + 2] = z;
      uv[k * 2] = x / uvScale; uv[k * 2 + 1] = z / uvScale;
    }
  }
  // colours from local slope
  for (let j = 0; j < n; j++) {
    for (let i = 0; i < n; i++) {
      const k = j * n + i;
      const il = Math.max(0, i - 1), ir = Math.min(n - 1, i + 1);
      const jd = Math.max(0, j - 1), ju = Math.min(n - 1, j + 1);
      const dhx = (heights[j * n + ir] - heights[j * n + il]) / ((ir - il) * step);
      const dhz = (heights[ju * n + i] - heights[jd * n + i]) / ((ju - jd) * step);
      const slope = clamp(Math.hypot(dhx, dhz), 0, 2.2);
      terrainColor(_c, x0 + i * step, z0 + j * step, heights[k], slope);
      col[k * 3] = _c.r; col[k * 3 + 1] = _c.g; col[k * 3 + 2] = _c.b;
    }
  }
  const idx = new Uint32Array(segs * segs * 6);
  let o = 0;
  for (let j = 0; j < segs; j++) {
    for (let i = 0; i < segs; i++) {
      const a = j * n + i, b = a + 1, c = a + n, d = c + 1;
      idx[o++] = a; idx[o++] = c; idx[o++] = b;
      idx[o++] = b; idx[o++] = c; idx[o++] = d;
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  geo.setIndex(new THREE.BufferAttribute(idx, 1));
  geo.computeVertexNormals();
  geo.computeBoundingSphere();
  const mat = new THREE.MeshStandardMaterial({
    vertexColors: true, map: detailMap, roughness: 0.96, metalness: 0.0, envMapIntensity: 0.35,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.receiveShadow = receiveShadow;
  mesh.matrixAutoUpdate = false;
  return mesh;
}

function mergeColored(parts) {
  let count = 0;
  const prepared = parts.map((p) => {
    const g = p.geo.index ? p.geo.toNonIndexed() : p.geo;
    g.computeVertexNormals();
    count += g.attributes.position.count;
    return { g, color: new THREE.Color(p.color) };
  });
  const pos = new Float32Array(count * 3), nor = new Float32Array(count * 3), col = new Float32Array(count * 3);
  let o = 0;
  for (const { g, color } of prepared) {
    const pa = g.attributes.position.array, na = g.attributes.normal.array;
    pos.set(pa, o * 3); nor.set(na, o * 3);
    for (let i = 0; i < g.attributes.position.count; i++) {
      col[(o + i) * 3] = color.r; col[(o + i) * 3 + 1] = color.g; col[(o + i) * 3 + 2] = color.b;
    }
    o += g.attributes.position.count;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return geo;
}

function makeTreeGeometry() {
  const trunk = new THREE.CylinderGeometry(0.2, 0.34, 3.4, 6, 1);
  trunk.translate(0, 1.7, 0);
  const c1 = new THREE.ConeGeometry(2.25, 5.0, 8, 1); c1.translate(0, 4.6, 0);
  const c2 = new THREE.ConeGeometry(1.75, 4.4, 8, 1); c2.translate(0, 6.8, 0);
  const c3 = new THREE.ConeGeometry(1.15, 3.8, 8, 1); c3.translate(0, 8.8, 0);
  return mergeColored([
    { geo: trunk, color: '#4d3a28' },
    { geo: c1, color: '#2c4a2a' },
    { geo: c2, color: '#355830' },
    { geo: c3, color: '#436a3a' },
  ]);
}

function buildForest(group) {
  const geo = makeTreeGeometry();
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.93, metalness: 0.0, envMapIntensity: 0.35 });
  const MAX = 1500;
  const dummy = new THREE.Object3D();
  const rng = mulberry32(88421);
  const mesh = new THREE.InstancedMesh(geo, mat, MAX);
  const tint = new THREE.Color();
  let placed = 0, tries = 0;
  const colorAttr = new Float32Array(MAX * 3);
  while (placed < MAX && tries < 14000) {
    tries++;
    // bias sampling toward the coastal valley and lake district around the base
    const x = (rng() - 0.5) * 15000;
    const z = (rng() - 0.5) * 15000;
    if (inAirbaseZone(x, z) || inCityZone(x, z)) continue;
    const h = heightAt(x, z);
    if (h < 44 || h > 930) continue;
    const f = forestAt(x, z, h);
    if (f < 0.3 || rng() > f * 1.15) continue;
    const s = 0.72 + rng() * 0.72;
    dummy.position.set(x, h - 0.55, z);
    dummy.rotation.set(0, rng() * Math.PI * 2, 0);
    dummy.scale.set(s * (0.85 + rng() * 0.35), s, s * (0.85 + rng() * 0.35));
    dummy.updateMatrix();
    mesh.setMatrixAt(placed, dummy.matrix);
    const v = 0.78 + rng() * 0.34;
    tint.setRGB(v * (0.9 + rng() * 0.18), v, v * (0.84 + rng() * 0.2));
    colorAttr[placed * 3] = tint.r; colorAttr[placed * 3 + 1] = tint.g; colorAttr[placed * 3 + 2] = tint.b;
    placed++;
  }
  mesh.count = placed;
  mesh.instanceColor = new THREE.InstancedBufferAttribute(colorAttr, 3);
  mesh.instanceMatrix.needsUpdate = true;
  mesh.frustumCulled = false;
  mesh.castShadow = false; mesh.receiveShadow = false;
  group.add(mesh);
  return placed;
}

export function buildTerrain(scene) {
  const group = new THREE.Group();
  group.name = 'terrain';
  const detail = makeDetailTexture();

  // Base far panorama (90 km) — sits slightly under the mid field to avoid seams.
  const far = buildGridMesh({
    x0: -45000, z0: -45000, size: 90000, segs: 72, uvScale: 420, detailMap: detail, receiveShadow: false,
    dropFn: (x, z) => 12 * (1 - smoothstep(12600, 13000, Math.max(Math.abs(x), Math.abs(z)))),
  });
  far.name = 'terrain-far';
  group.add(far);

  // Mid field (26 km, 250 m spacing)
  const mid = buildGridMesh({
    x0: -13000, z0: -13000, size: 26000, segs: 104, uvScale: 130, detailMap: detail, receiveShadow: false,
    dropFn: (x, z) => 3.5 * (1 - smoothstep(2100, 2290, Math.max(Math.abs(x), Math.abs(z)))),
  });
  mid.name = 'terrain-mid';
  group.add(mid);

  // High-resolution playfield (4.6 km, ~60 m spacing)
  const NEAR_HALF = 2300;
  const near = buildGridMesh({
    x0: -NEAR_HALF, z0: -NEAR_HALF, size: NEAR_HALF * 2, segs: 76, uvScale: 46, detailMap: detail, receiveShadow: true,
  });
  near.name = 'terrain-near';
  group.add(near);

  const treeCount = buildForest(group);

  scene.add(group);
  return {
    group, near, mid, far, treeCount,
    dispose() {
      for (const m of [near, mid, far]) { m.geometry.dispose(); m.material.dispose(); }
      detail.dispose();
    },
  };
}
