// Vegetation, rock formations, wind-swept grass tufts and cloud billboards.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import {
  terrainHeight, surfaceHeight, isWaterSurface, forestDensity, isCityGround, isFarmGround, isDesert,
  isIndustrial, isAirportFlat, inLakeBasin, CITY, LAKE
} from './terrain.js';
import { mulberry32 } from './data.js';

const C = (hex) => new THREE.Color(hex);
const blend = (a, b, t) => new THREE.Color(a).lerp(new THREE.Color(b), t);

function cloudTexture() {
  const s = 256, c = document.createElement('canvas'); c.width = s; c.height = s;
  const x = c.getContext('2d');
  for (let i = 0; i < 26; i++) {
    const px = s * 0.5 + (Math.random() - 0.5) * s * 0.62, py = s * 0.54 + (Math.random() - 0.5) * s * 0.26;
    const r = 28 + Math.random() * 42;
    const g = x.createRadialGradient(px, py + r * 0.25, 0, px, py, r);
    g.addColorStop(0, 'rgba(255,255,255,0.26)'); g.addColorStop(0.55, 'rgba(255,255,255,0.12)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.beginPath(); x.arc(px, py, r, 0, Math.PI * 2); x.fill();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

function treeGeometries() {
  const trunk = new THREE.CylinderGeometry(0.11, 0.2, 1.7, 5); trunk.translate(0, 0.85, 0);
  // conifer: three stacked skirts
  const c1 = new THREE.ConeGeometry(1.25, 2.9, 7); c1.translate(0, 2.2, 0);
  const c2 = new THREE.ConeGeometry(0.9, 2.4, 7); c2.translate(0, 3.55, 0);
  const c3 = new THREE.ConeGeometry(0.52, 1.7, 7); c3.translate(0, 4.6, 0);
  const conifer = mergeGeometries([c1.toNonIndexed(), c2.toNonIndexed(), c3.toNonIndexed()], false);
  conifer.computeVertexNormals();
  // broadleaf: three rounded blobs
  const b1 = new THREE.IcosahedronGeometry(1.35, 1); b1.scale(1.05, 1.15, 1.05); b1.translate(0, 3.4, 0);
  const b2 = new THREE.IcosahedronGeometry(1.0, 1); b2.translate(0.95, 2.85, 0.25);
  const b3 = new THREE.IcosahedronGeometry(0.9, 1); b3.translate(-0.8, 3.0, -0.35);
  const broad = mergeGeometries([b1.toNonIndexed(), b2.toNonIndexed(), b3.toNonIndexed()], false);
  // flat-ish shading comes from the low-poly icosahedron; keep smooth normals for leafy volume
  return { trunk, conifer, broad };
}

export function buildNature(world) {
  const scene = world.scene, g = new THREE.Group(); g.name = 'nature'; scene.add(g);
  const rng = mulberry32(13579);
  const { trunk, conifer, broad } = treeGeometries();
  const matTrunk = new THREE.MeshStandardMaterial({ color: 0x5d4633, roughness: 0.96 });
  const matLeaf = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.95, flatShading: true });
  const matLeafSoft = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.95 });

  const conifers = [], broadleaves = [];
  // intentionally placed shelter-belt trees around the airfield
  const perimeter = [[-520, 336], [-445, 352], [-330, 344], [-235, 362], [-125, 350], [-30, 368], [75, 346], [190, 358], [300, 342], [420, 360], [515, 336],
    [-380, -172], [-255, -188], [-60, -176], [150, -190], [330, -174], [470, -186], [-520, -142], [545, 300]];
  for (const [x, z] of perimeter) broadleaves.push({ x, z, s: 1.7 + rng() * 0.75, col: blend('#3f642d', '#7a8e3d', rng()), rot: rng() * 6.28 });

  const excluded = (x, z, h) => {
    if (h < 3 || h > 320) return true;
    if (Math.abs(x) < 665 && Math.abs(z) < 400) return true;
    if (Math.hypot(x - CITY.x, z - CITY.z) < CITY.r + 45) return true;
    if (isFarmGround(x, z)) return true;
    if (isIndustrial(x, z)) return true;
    if (inLakeBasin(x, z)) return true;
    return false;
  };
  let tries = 0;
  while ((conifers.length + broadleaves.length) < 2700 && tries < 60000) {
    tries++;
    const x = (rng() - 0.5) * 4700, z = (rng() - 0.5) * 4700;
    const h = terrainHeight(x, z);
    if (excluded(x, z, h)) continue;
    const d = forestDensity(x, z);
    if (rng() > d * 0.72) continue;
    if (isDesert(x, z) > 0.35 && rng() < 0.92) continue;
    const north = Math.max(0, Math.min(1, (-z - 100) / 900));
    const coniferChance = 0.34 + north * 0.34 + (h > 90 ? 0.1 : 0);
    const s = (h > 180 ? 1.35 : 1.6) + rng() * (h > 180 ? 1.25 : 2.2);
    const col = rng() < 0.12 ? blend('#6f7c33', '#a8903c', rng()) : (rng() < 0.3 ? blend('#25472a', '#3d6a3b', rng()) : blend('#315c31', '#678542', rng()));
    const rec = { x, z, s, col, rot: rng() * 6.28 };
    if (rng() < coniferChance) conifers.push(rec); else broadleaves.push(rec);
  }

  function instTrees(list, leafGeo, mat, cast = false) {
    const n = list.length; if (!n) return;
    const trunks = new THREE.InstancedMesh(trunk, matTrunk, n);
    const leaves = new THREE.InstancedMesh(leafGeo, mat, n);
    const d = new THREE.Object3D();
    list.forEach((t, i) => {
      const y = surfaceHeight(t.x, t.z) - 0.15;
      d.position.set(t.x, y, t.z); d.rotation.set(0, t.rot, 0); d.scale.set(t.s, t.s * (0.92 + (i % 5) * 0.035), t.s); d.updateMatrix();
      trunks.setMatrixAt(i, d.matrix); leaves.setMatrixAt(i, d.matrix); leaves.setColorAt(i, t.col);
    });
    trunks.castShadow = cast; leaves.castShadow = cast; trunks.frustumCulled = false; leaves.frustumCulled = false;
    treesGroup.add(trunks, leaves);
  }
  const treesGroup = new THREE.Group(); g.add(treesGroup);
  instTrees(conifers, conifer, matLeaf, false);
  instTrees(broadleaves, broad, matLeafSoft, false);

  // ---- boulders & rock formations -------------------------------------------
  const rockGeo = new THREE.DodecahedronGeometry(1, 0);
  const rockMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.97, flatShading: true });
  const rocks = [];
  let rt = 0;
  while (rocks.length < 420 && rt < 12000) {
    rt++;
    const x = (rng() - 0.5) * 4500, z = (rng() - 0.5) * 4500;
    const h = terrainHeight(x, z); if (h < 2 || h > 420) continue;
    if (Math.abs(x) < 650 && Math.abs(z) < 390) continue;
    if (Math.hypot(x - CITY.x, z - CITY.z) < CITY.r + 30) continue;
    if (isFarmGround(x, z) || isIndustrial(x, z) || inLakeBasin(x, z)) continue;
    const north = Math.max(0, Math.min(1, (-z - 100) / 900));
    const chance = 0.22 + north * 0.55 + isDesert(x, z) * 0.4;
    if (rng() > chance) continue;
    const s = (isDesert(x, z) > 0.3 ? 1.4 : 0.8) + Math.pow(rng(), 2) * (north > 0.3 ? 6.2 : 3.4);
    rocks.push({ x, y: h + s * 0.15, z, sx: s * (0.7 + rng() * 0.8), sy: s * (0.55 + rng() * 0.75), sz: s * (0.7 + rng() * 0.8), rx: rng() * 3, ry: rng() * 6, col: blend('#635e59', '#a59480', rng()) });
  }
  const rockMesh = new THREE.InstancedMesh(rockGeo, rockMat, rocks.length); const d = new THREE.Object3D();
  rocks.forEach((r, i) => { d.position.set(r.x, r.y, r.z); d.rotation.set(r.rx, r.ry, r.rx * 0.5); d.scale.set(r.sx, r.sy, r.sz); d.updateMatrix(); rockMesh.setMatrixAt(i, d.matrix); rockMesh.setColorAt(i, r.col); });
  rockMesh.frustumCulled = false; g.add(rockMesh);

  // ---- wind-swept grass tufts around the airfield ----------------------------
  const tuftParts = [];
  for (let i = 0; i < 3; i++) { const cone = new THREE.ConeGeometry(0.16, 0.9, 4); cone.translate((i - 1) * 0.22, 0.42, (i % 2) * 0.15); tuftParts.push(cone.toNonIndexed()); }
  const tuftGeo = mergeGeometries(tuftParts, false);
  const grassTime = { value: 0 };
  const grassMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1.0, flatShading: true });
  grassMat.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = grassTime;
    shader.vertexShader = 'uniform float uTime;\n' + shader.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      float gx = instanceMatrix[3].x, gz = instanceMatrix[3].z;
      transformed.x += sin(uTime * 1.65 + gx * 0.11 + gz * 0.07) * position.y * 0.16;
      transformed.z += cos(uTime * 1.25 + gx * 0.06) * position.y * 0.09;`);
  };
  const tufts = [];
  let gt = 0;
  while (tufts.length < 2500 && gt < 12000) {
    gt++;
    const x = (rng() - 0.5) * 1320, z = -190 + rng() * 650;
    if (Math.abs(z) < 34) continue;
    if (z > 62 && z < 262 && Math.abs(x) < 548) continue;
    if (Math.abs(x) < 580 && z > 155 && z < 305) continue;
    if (inLakeBasin(x, z)) continue;
    const h = terrainHeight(x, z); if (h < 6 || isWaterSurface(x, z)) continue;
    if (Math.hypot(x - CITY.x, z - CITY.z) < CITY.r + 30) continue;
    const s = 0.7 + rng() * 1.15;
    tufts.push({ x, y: surfaceHeight(x, z), z, s, ry: rng() * 6.28, col: blend('#667a37', '#a19a52', rng()) });
  }
  const grassMesh = new THREE.InstancedMesh(tuftGeo, grassMat, tufts.length);
  tufts.forEach((t, i) => { d.position.set(t.x, t.y, t.z); d.rotation.set(0, t.ry, 0); d.scale.set(t.s, t.s, t.s); d.updateMatrix(); grassMesh.setMatrixAt(i, d.matrix); grassMesh.setColorAt(i, t.col); });
  grassMesh.frustumCulled = false; g.add(grassMesh);

  // ---- clouds ---------------------------------------------------------------
  const cloudTex = cloudTexture(); const clouds = [];
  const cloudGroup = new THREE.Group(); g.add(cloudGroup);
  for (let i = 0; i < 28; i++) {
    const mat = new THREE.SpriteMaterial({ map: cloudTex, transparent: true, opacity: 0.72 + rng() * 0.2, depthWrite: false, fog: false, color: 0xfff0de });
    const sp = new THREE.Sprite(mat);
    const ang = rng() * Math.PI * 2, rad = 450 + rng() * 3100;
    sp.position.set(Math.cos(ang) * rad, 520 + rng() * 430, Math.sin(ang) * rad);
    const w = 520 + rng() * 680; sp.scale.set(w, w * (0.28 + rng() * 0.12), 1);
    sp.renderOrder = 1; cloudGroup.add(sp); clouds.push({ sp, mat, baseX: sp.position.x, speed: 2 + rng() * 3 });
  }

  world.animatables.push({
    update: (dt, t, env) => {
      grassTime.value = t;
      for (const c of clouds) {
        c.sp.position.x = c.baseX + ((t * c.speed) % 700);
        c.mat.color.copy(blend('#fff0de', '#4d5864', env.storm));
        c.mat.opacity = 0.74 + env.storm * 0.18;
      }
    }
  });
  return g;
}
