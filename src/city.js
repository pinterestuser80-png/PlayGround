// Meridian City, rural farms, the western industrial district and a coastal lighthouse.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { terrainHeight, surfaceHeight, isWaterSurface, CITY, INDUSTRIAL } from './terrain.js';
import { mulberry32 } from './data.js';

function tex(w, h, draw, repeat = true) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}
function facadeTex(base, g1, g2, warm = 0.3) {
  return tex(256, 256, (x, W, H) => {
    x.fillStyle = base; x.fillRect(0, 0, W, H);
    x.fillStyle = 'rgba(0,0,0,0.16)'; x.fillRect(0, 0, W, 9); x.fillRect(0, 0, 9, H);
    const cols = 4, rows = 4, pad = 15, ww = (W - pad * (cols + 1)) / cols, wh = (H - pad * (rows + 1)) / rows;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const px = pad + c * (ww + pad), py = pad + r * (wh + pad);
      const lit = Math.random() < warm, g = x.createLinearGradient(px, py, px + ww, py + wh);
      if (lit) { g.addColorStop(0, '#ffe4a8'); g.addColorStop(1, '#d29a52'); } else { g.addColorStop(0, g1); g.addColorStop(0.55, g2); g.addColorStop(1, g1); }
      x.fillStyle = g; x.fillRect(px, py, ww, wh);
      x.fillStyle = 'rgba(0,0,0,0.25)'; x.fillRect(px + ww / 2 - 1.5, py, 3, wh); x.fillRect(px, py + wh * 0.62, ww, 2);
    }
  });
}
function scaleBoxUV(geo, w, h, d) {
  const uv = geo.attributes.uv; const tile = 11.2;
  for (let f = 0; f < 6; f++) {
    for (let k = 0; k < 4; k++) {
      const i = f * 4 + k;
      if (f === 0 || f === 1) uv.setXY(i, uv.getX(i) * (d / tile), uv.getY(i) * (h / tile));
      else if (f === 4 || f === 5) uv.setXY(i, uv.getX(i) * (w / tile), uv.getY(i) * (h / tile));
      else uv.setXY(i, 0.004 + uv.getX(i) * 0.004, 0.004);
    }
  }
  uv.needsUpdate = true; return geo;
}
function colored(geo, color) {
  const g = color === undefined ? geo.clone() : geo.clone().rotateX(0);
  if (g.index) { const ng = g.toNonIndexed(); g.dispose(); return ng; }
  return g;
}

export function buildCity(world) {
  const scene = world.scene, g = new THREE.Group(); g.name = 'city'; scene.add(g);
  const rng = mulberry32(90210);
  const variants = [
    facadeTex('#33495c', '#132c42', '#84aec8', 0.34),
    facadeTex('#b3a998', '#263234', '#70878c', 0.28),
    facadeTex('#8a5848', '#241b1a', '#6c7a7f', 0.36),
    facadeTex('#46505b', '#13222f', '#7392a8', 0.32)
  ];
  const buckets = variants.map(() => []);
  const roofGeos = []; const antennaGeos = [];
  const glassMats = variants.map((t, i) => new THREE.MeshStandardMaterial({ map: t, roughness: i === 0 || i === 3 ? 0.34 : 0.72, metalness: i === 0 || i === 3 ? 0.42 : 0.06, emissive: new THREE.Color(0x2a2118), emissiveIntensity: 0.35 }));
  const roofMat = new THREE.MeshStandardMaterial({ color: 0x777c80, roughness: 0.82 });
  const antennaMat = new THREE.MeshStandardMaterial({ color: 0xc6ccd2, roughness: 0.4, metalness: 0.7 });

  const addBuilding = (x, z, w, d, h, variant) => {
    const baseY = terrainHeight(x, z);
    const geo = scaleBoxUV(new THREE.BoxGeometry(w, h, d), w, h, d);
    geo.translate(x, baseY + h / 2 - 1.5, z);
    buckets[variant].push(geo);
    // roof clutter
    const rw = w * (0.28 + rng() * 0.2), rd = d * (0.24 + rng() * 0.2);
    const roof = new THREE.BoxGeometry(rw, 2.2 + rng() * 2, rd); roof.translate(x + (rng() - .5) * w * 0.35, baseY + h - 1.5 + 1.4, z + (rng() - .5) * d * 0.3);
    roofGeos.push(roof);
    if (h > 70 && rng() < 0.75) { const a = new THREE.CylinderGeometry(0.13, 0.3, 9 + rng() * 10, 5); a.translate(x + (rng() - .5) * 5, baseY + h - 1.5 + 6 + rng() * 4, z + (rng() - .5) * 5); antennaGeos.push(a); }
    world.colliders.push({ type: 'box', x, z, hx: w / 2, hz: d / 2, baseY: baseY - 2, top: baseY + h, label: 'City Building' });
  };

  // dense grid of towers with a tall central spire
  for (let ix = -3; ix <= 3; ix++) for (let iz = -3; iz <= 3; iz++) {
    const bx = CITY.x + ix * 92, bz = CITY.z + iz * 92;
    const dc = Math.hypot(ix, iz);
    if (ix === 0 && iz === 0) {
      // landmark spire
      const baseY = terrainHeight(bx, bz);
      const steps = [[26, 150, 26], [19, 170, 19], [12, 186, 12], [5, 198, 5]];
      for (let s = 0; s < steps.length; s++) {
        const [w, h, d] = steps[s];
        const geo = scaleBoxUV(new THREE.BoxGeometry(w, h - (s ? steps[s - 1][1] : -1.5), d), w, h, d);
        geo.translate(bx, baseY + (h + (s ? steps[s - 1][1] : -1.5)) / 2, bz); buckets[0].push(geo);
      }
      const spire = new THREE.ConeGeometry(2.4, 24, 8); spire.translate(bx, baseY + 198 + 12, bz); antennaGeos.push(spire);
      const bc = new THREE.Mesh(new THREE.SphereGeometry(1.1, 8, 8), new THREE.MeshBasicMaterial({ color: 0xff3b30 })); bc.position.set(bx, baseY + 222, bz); g.add(bc);
      world.animatables.push({ update: (dt, t) => { bc.material.color.setHex(Math.sin(t * 2.2) > 0.35 ? 0xff3b30 : 0x451210); } });
      world.colliders.push({ type: 'box', x: bx, z: bz, hx: 13.5, hz: 13.5, baseY: baseY - 2, top: baseY + 198, label: 'Meridian Spire' });
      continue;
    }
    const count = dc < 1.5 ? 3 : dc < 2.5 ? 2 : (rng() < 0.55 ? 2 : 1);
    const used = [];
    for (let b = 0; b < count; b++) {
      const w = 24 + rng() * 12, d = 24 + rng() * 12;
      let ox = 0, oz = 0, ok = false;
      for (let tries = 0; tries < 8 && !ok; tries++) { ox = (rng() - .5) * 38; oz = (rng() - .5) * 38; ok = used.every(u => Math.abs(u.ox - ox) > (u.w + w) / 2 + 4 || Math.abs(u.oz - oz) > (u.d + d) / 2 + 4); }
      if (!ok) continue;
      used.push({ ox, oz, w, d });
      const t = clamp01(1 - dc / 4.3);
      const h = 24 + Math.pow(rng(), 1.2) * 48 + t * (55 + rng() * 35);
      addBuilding(bx + ox, bz + oz, w, d, h, Math.floor(rng() * variants.length));
    }
  }

  // merge buckets
  buckets.forEach((arr, i) => { if (!arr.length) return; const m = new THREE.Mesh(mergeGeometries(arr, false), glassMats[i]); m.castShadow = false; m.receiveShadow = true; g.add(m); });
  if (roofGeos.length) { const m = new THREE.Mesh(mergeGeometries(roofGeos.map(x => x.index ? x.toNonIndexed() : x), false), roofMat); g.add(m); }
  if (antennaGeos.length) { const m = new THREE.Mesh(mergeGeometries(antennaGeos.map(x => x.index ? x.toNonIndexed() : x), false), antennaMat); g.add(m); }

  // small park with a monument ring just off-centre
  {
    const px = CITY.x - 46, pz = CITY.z - 46; const baseY = terrainHeight(px, pz);
    const fountain = new THREE.Mesh(new THREE.CylinderGeometry(10, 11, 1.4, 24), new THREE.MeshStandardMaterial({ color: 0xd6d1c6, roughness: 0.8 })); fountain.position.set(px, baseY + 0.7, pz); g.add(fountain);
    const water = new THREE.Mesh(new THREE.CylinderGeometry(8.6, 8.6, 0.3, 24), new THREE.MeshStandardMaterial({ color: 0x3f92b0, roughness: 0.15, metalness: 0.35 })); water.position.set(px, baseY + 1.45, pz); g.add(water);
    const mon = new THREE.Mesh(new THREE.ConeGeometry(2.2, 16, 6), new THREE.MeshStandardMaterial({ color: 0xb9b3a6, roughness: 0.7 })); mon.position.set(px, baseY + 9.2, pz); g.add(mon);
  }
  return g;
}
const clamp01 = (v) => Math.max(0, Math.min(1, v));

// ---------------------------------------------------------------------------
export function buildFarms(world) {
  const scene = world.scene, g = new THREE.Group(); g.name = 'farms'; scene.add(g);
  const rng = mulberry32(4477);
  const barnMat = new THREE.MeshStandardMaterial({ color: 0x9e3628, roughness: 0.86 });
  const roofMat = new THREE.MeshStandardMaterial({ color: 0x50565b, roughness: 0.7, metalness: 0.35 });
  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xeeeae0, roughness: 0.7 });
  const houseMat = new THREE.MeshStandardMaterial({ color: 0xd8cfb8, roughness: 0.85 });
  const siloMat = new THREE.MeshStandardMaterial({ color: 0xc3c9cc, roughness: 0.45, metalness: 0.6 });
  const hayMat = new THREE.MeshStandardMaterial({ color: 0xc9aa57, roughness: 0.95 });
  const sites = [[300, 650], [345, 1035], [790, 1105], [1220, 835]];
  const bales = [];
  for (const [sx, sz] of sites) {
    if (isWaterSurface(sx, sz)) continue;
    const by = terrainHeight(sx, sz);
    // barn
    const bx = sx, bz = sz;
    const barn = new THREE.Mesh(new THREE.BoxGeometry(15, 8, 11), barnMat); barn.position.set(bx, by + 4, bz); barn.castShadow = true; g.add(barn);
    for (const s of [-1, 1]) {
      const r = new THREE.Mesh(new THREE.BoxGeometry(16.2, 0.55, 6.9), roofMat); r.position.set(bx, by + 8.75 + 1.45, bz + s * 3.1); r.rotation.x = -s * 0.56; r.castShadow = true; g.add(r);
    }
    const gable = new THREE.Mesh(new THREE.BoxGeometry(15.2, 2.7, 0.4), whiteMat); gable.position.set(bx, by + 9.0, bz - 5.55); g.add(gable);
    const door = new THREE.Mesh(new THREE.BoxGeometry(4.4, 5.2, 0.16), whiteMat); door.position.set(bx, by + 2.7, bz - 5.56); g.add(door);
    world.colliders.push({ type: 'box', x: bx, z: bz, hx: 8.2, hz: 6, baseY: by - 2, top: by + 12.5, label: 'Barn' });
    // silo
    const sx2 = bx + 13, sz2 = bz + 2, sy = terrainHeight(sx2, sz2);
    const silo = new THREE.Mesh(new THREE.CylinderGeometry(2.7, 2.9, 14, 18), siloMat); silo.position.set(sx2, sy + 7, sz2); silo.castShadow = true; g.add(silo);
    const dome = new THREE.Mesh(new THREE.SphereGeometry(2.75, 18, 9, 0, Math.PI * 2, 0, Math.PI / 2), siloMat); dome.position.set(sx2, sy + 14, sz2); g.add(dome);
    world.colliders.push({ type: 'cyl', x: sx2, z: sz2, r: 3.0, baseY: sy - 2, top: sy + 16.8, label: 'Silo' });
    // farmhouse
    const hx = bx - 17, hz = bz - 6, hy = terrainHeight(hx, hz);
    const house = new THREE.Mesh(new THREE.BoxGeometry(10, 5.6, 8), houseMat); house.position.set(hx, hy + 2.8, hz); house.castShadow = true; g.add(house);
    for (const s of [-1, 1]) { const r = new THREE.Mesh(new THREE.BoxGeometry(11.2, 0.45, 5.2), roofMat); r.position.set(hx, hy + 6.7, hz + s * 2.2); r.rotation.x = -s * 0.62; g.add(r); }
    world.colliders.push({ type: 'box', x: hx, z: hz, hx: 5.4, hz: 4.4, baseY: hy - 2, top: hy + 8.5, label: 'Farmhouse' });
    // hay bales around the field
    for (let i = 0; i < 13; i++) {
      const hx2 = sx + (rng() - .5) * 150, hz2 = sz + (rng() - .5) * 120;
      if (isWaterSurface(hx2, hz2) || Math.hypot(hx2 - CITY.x, hz2 - CITY.z) < CITY.r + 40) continue;
      if (Math.hypot(hx2 - sx, hz2 - sz) < 24) continue;
      bales.push([hx2, terrainHeight(hx2, hz2) + 0.85, hz2, rng() * Math.PI]);
    }
  }
  if (bales.length) {
    const geo = new THREE.CylinderGeometry(0.85, 0.85, 1.7, 12); geo.rotateZ(Math.PI / 2);
    const inst = new THREE.InstancedMesh(geo, hayMat, bales.length); const d = new THREE.Object3D();
    bales.forEach((b, i) => { d.position.set(b[0], b[1], b[2]); d.rotation.set(0, b[3], 0); d.updateMatrix(); inst.setMatrixAt(i, d.matrix); });
    inst.castShadow = false; g.add(inst);
  }
  return g;
}

// ---------------------------------------------------------------------------
export function buildIndustry(world) {
  const scene = world.scene, g = new THREE.Group(); g.name = 'industry'; scene.add(g);
  const rng = mulberry32(7781);
  const wallMat = new THREE.MeshStandardMaterial({ color: 0x949b9f, roughness: 0.62, metalness: 0.35 });
  const wallMat2 = new THREE.MeshStandardMaterial({ color: 0xb3a58d, roughness: 0.75, metalness: 0.1 });
  const roofMat = new THREE.MeshStandardMaterial({ color: 0x5a6065, roughness: 0.6, metalness: 0.45 });
  const tankMat = new THREE.MeshStandardMaterial({ color: 0xdad8d0, roughness: 0.42, metalness: 0.35 });
  const chimMat = new THREE.MeshStandardMaterial({ color: 0xc9c4bb, roughness: 0.8 });
  const stripeMat = new THREE.MeshStandardMaterial({ color: 0xc0392b, roughness: 0.65 });

  const warehouse = (x, z, w, d, h, mat) => {
    const y = terrainHeight(x, z);
    const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); b.position.set(x, y + h / 2, z); b.castShadow = true; b.receiveShadow = true; g.add(b);
    for (const s of [-1, 1]) { const r = new THREE.Mesh(new THREE.BoxGeometry(w + 1.5, 0.6, d * 0.56), roofMat); r.position.set(x, y + h + d * 0.13, z + s * d * 0.25); r.rotation.x = -s * 0.28; g.add(r); }
    // sawtooth skylight strip
    const strip = new THREE.Mesh(new THREE.BoxGeometry(w * 0.8, 0.25, 1.2), new THREE.MeshBasicMaterial({ color: 0xffe9bb })); strip.position.set(x, y + h + d * 0.29, z); g.add(strip);
    world.colliders.push({ type: 'box', x, z, hx: w / 2 + 1, hz: d / 2 + 1, baseY: y - 2, top: y + h + d * 0.2, label: 'Warehouse' });
  };
  warehouse(INDUSTRIAL.x - 72, INDUSTRIAL.z - 18, 52, 28, 13, wallMat);
  warehouse(INDUSTRIAL.x + 42, INDUSTRIAL.z + 26, 40, 24, 11, wallMat2);
  warehouse(INDUSTRIAL.x + 88, INDUSTRIAL.z - 30, 26, 20, 9, wallMat);

  // chimneys with red/white bands
  for (const [cx, cz, h] of [[INDUSTRIAL.x - 118, INDUSTRIAL.z - 52, 56], [INDUSTRIAL.x - 52, INDUSTRIAL.z - 66, 44]]) {
    const y = terrainHeight(cx, cz);
    const c = new THREE.Mesh(new THREE.CylinderGeometry(2.3, 3.5, h, 14), chimMat); c.position.set(cx, y + h / 2, cz); c.castShadow = true; g.add(c);
    for (let i = 0; i < 3; i++) { const s = new THREE.Mesh(new THREE.CylinderGeometry(2.55 + i * 0.15, 2.68 + i * 0.15, 2.2, 14), stripeMat); s.position.set(cx, y + h * (0.25 + i * 0.25), cz); g.add(s); }
    world.colliders.push({ type: 'cyl', x: cx, z: cz, r: 3.8, baseY: y - 2, top: y + h, label: 'Smokestack' });
  }
  // fuel / chemical tanks: two are breakable
  const tankDefs = [[-24, -28, 6.2, 11, false], [6, -48, 7.2, 12, true], [-10, -6, 4.6, 9, true], [36, -18, 5.4, 10, false]];
  for (const [ox, oz, r, h, breakable] of tankDefs) {
    const tx = INDUSTRIAL.x + 30 + ox, tz = INDUSTRIAL.z - 20 + oz, y = terrainHeight(tx, tz);
    const tg = new THREE.Group(); tg.position.set(tx, y, tz);
    const tank = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 20), tankMat); tank.position.y = h / 2; tank.castShadow = true; tg.add(tank);
    const dome = new THREE.Mesh(new THREE.SphereGeometry(r, 20, 8, 0, Math.PI * 2, 0, Math.PI / 2), tankMat); dome.scale.y = 0.32; dome.position.y = h; tg.add(dome);
    const band = new THREE.Mesh(new THREE.CylinderGeometry(r + 0.06, r + 0.06, 0.9, 20), breakable ? stripeMat : roofMat); band.position.y = h * 0.55; tg.add(band);
    g.add(tg);
    world.colliders.push({ type: 'cyl', x: tx, z: tz, r: r + 0.6, baseY: y - 2, top: y + h + 2, label: 'Storage Tank' });
    if (breakable) world.breakables.push({ mesh: tg, x: tx, y: y + h * 0.5, z: tz, r: r + 1, h: h + 2, kind: 'fuel', explode: true, broken: false, label: 'Chemical Tank' });
  }
  // container stacks
  const contGeo = new THREE.BoxGeometry(6.1, 2.6, 2.45);
  const colors = [0xb14e36, 0x2f6a8a, 0x3f7c5e, 0xc79a3c, 0x7a8088, 0x8d3f5e];
  const contMats = colors.map(c => new THREE.MeshStandardMaterial({ color: c, roughness: 0.7, metalness: 0.2 }));
  const N = 30; const counts = colors.map(() => 0); const lists = colors.map(() => []);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < N; i++) {
    const cx = INDUSTRIAL.x + 24 + (rng() - .5) * 110, cz = INDUSTRIAL.z + 50 + (rng() - .5) * 48;
    const stack = Math.floor(rng() * 3) + 1;
    for (let s = 0; s < stack; s++) {
      const ci = Math.floor(rng() * colors.length);
      const pos = new THREE.Vector3(cx, terrainHeight(cx, cz) + 1.4 + s * 2.65, cz);
      lists[ci].push({ pos, ry: (rng() - .5) * 0.12 });
    }
  }
  lists.forEach((arr, ci) => {
    if (!arr.length) return; const inst = new THREE.InstancedMesh(contGeo, contMats[ci], arr.length);
    arr.forEach((a, i) => { dummy.position.copy(a.pos); dummy.rotation.set(0, a.ry, 0); dummy.updateMatrix(); inst.setMatrixAt(i, dummy.matrix); });
    inst.castShadow = false; g.add(inst);
  });
  // pipe runs
  const pipeMat = new THREE.MeshStandardMaterial({ color: 0xa7adb2, roughness: 0.45, metalness: 0.7 });
  for (const [x1, z1, x2, z2, hgt] of [[-10, 48, 65, 48, 2.2], [-35, 40, -35, -32, 2.2], [-10, 20, 40, 56, 2.0]]) {
    const ax = INDUSTRIAL.x + x1, az = INDUSTRIAL.z + z1, bx = INDUSTRIAL.x + x2, bz = INDUSTRIAL.z + z2;
    const len = Math.hypot(bx - ax, bz - az); const midY = (terrainHeight(ax, az) + terrainHeight(bx, bz)) / 2 + hgt;
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, len, 8), pipeMat);
    p.position.set((ax + bx) / 2, midY, (az + bz) / 2); p.rotation.z = Math.PI / 2; p.rotation.y = -Math.atan2(bz - az, bx - ax); g.add(p);
  }
  // site lighting
  for (const [lx, lz] of [[-110, 40], [-20, 70], [70, 70], [120, 10]]) {
    const x = INDUSTRIAL.x + lx, z = INDUSTRIAL.z + lz, y = terrainHeight(x, z);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.4, 18, 8), roofMat); pole.position.set(x, y + 9, z); g.add(pole);
    const lamp = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.5, 1.2), new THREE.MeshBasicMaterial({ color: 0xffe6b0 })); lamp.position.set(x, y + 18, z); g.add(lamp);
  }
  return g;
}

// ---------------------------------------------------------------------------
export function buildLighthouse(world) {
  const scene = world.scene, g = new THREE.Group(); g.name = 'lighthouse'; scene.add(g);
  let lx = -520, lz = -250;
  if (surfaceHeight(lx, lz) < 1.5) { lx = -460; lz = -240; }
  const y = Math.max(terrainHeight(lx, lz), 1.5);
  const tower = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 3.4, 17, 16), new THREE.MeshStandardMaterial({ color: 0xf1eee6, roughness: 0.7 }));
  tower.position.set(lx, y + 8.5, lz); tower.castShadow = true; g.add(tower);
  for (const [yy, hh] of [[5.5, 3.2], [13.2, 3.2]]) { const s = new THREE.Mesh(new THREE.CylinderGeometry(2.95 - (yy - 5.5) * 0.06, 3.05 - (yy - 5.5) * 0.06, hh, 16), new THREE.MeshStandardMaterial({ color: 0xc23b2e, roughness: 0.7 })); s.position.set(lx, y + yy, lz); g.add(s); }
  const gallery = new THREE.Mesh(new THREE.CylinderGeometry(3.3, 3.3, 0.45, 16), new THREE.MeshStandardMaterial({ color: 0x333a40, roughness: 0.6 })); gallery.position.set(lx, y + 17.2, lz); g.add(gallery);
  const lamp = new THREE.Mesh(new THREE.CylinderGeometry(1.75, 1.75, 2.9, 12), new THREE.MeshBasicMaterial({ color: 0xfff0b8 })); lamp.position.set(lx, y + 18.9, lz); g.add(lamp);
  const roof = new THREE.Mesh(new THREE.ConeGeometry(2.4, 2.7, 12), new THREE.MeshStandardMaterial({ color: 0x333a40, roughness: 0.6 })); roof.position.set(lx, y + 21.7, lz); g.add(roof);
  const pl = new THREE.PointLight(0xffe4a8, 30, 90, 1.5); pl.position.set(lx, y + 19, lz); g.add(pl);
  world.colliders.push({ type: 'cyl', x: lx, z: lz, r: 3.8, baseY: y - 2, top: y + 22, label: 'Lighthouse' });
  world.animatables.push({ update: (dt, t) => { const k = 0.65 + 0.35 * Math.sin(t * 2.2); pl.intensity = 26 * k; lamp.material.color.setRGB(1, 0.92 * k, 0.66 * k); } });
  return g;
}
