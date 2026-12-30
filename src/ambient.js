// Ambient city life: sidewalk pedestrians, crosswalks, bus routes with boarding, street props and extra traffic.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { BLOCK, GRID_MIN, GRID_MAX, ROAD_Y, roadHalf, clamp, pick } from './data.js';
import { createHuman, animateHuman, randomCivilian } from './models-human.js';
import { randomPerson } from './state.js';

const isSignal = (i, j) => Math.abs(i) <= 2 && Math.abs(j) <= 2;
const wrapAngle = (a) => { while (a > Math.PI) a -= Math.PI * 2; while (a < -Math.PI) a += Math.PI * 2; return a; };
const BUS_LANE = 6.0;
const SIDEWALK_OFF = 2.35;
const PED_LOD_DIST = 58;
const CAR_LOD_DIST = 82;
const PED_CULL_DIST = 195;

function colorizeGeo(geo, colorHex) {
  const g = geo.index ? geo.toNonIndexed() : geo;
  const c = new THREE.Color(colorHex ?? 0x808080);
  const n = g.attributes.position.count;
  const arr = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { arr[i * 3] = c.r; arr[i * 3 + 1] = c.g; arr[i * 3 + 2] = c.b; }
  g.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  return g;
}

function makePedLodGeometry(look) {
  const parts = [];
  const add = (geo, color, x, y, z) => { const g = colorizeGeo(geo, color); g.translate(x, y, z); parts.push(g); };
  const pants = look.pants ?? 0x2a2d33, shirt = look.shirt ?? 0x888888, skin = look.skin ?? 0xb98b65, hair = look.hair ?? 0x2b1d14;
  add(new THREE.CylinderGeometry(0.075, 0.06, 0.86, 5, 1, false), pants, -0.095, 0.43, 0);
  add(new THREE.CylinderGeometry(0.075, 0.06, 0.86, 5, 1, false), pants, 0.095, 0.43, 0);
  add(new THREE.CylinderGeometry(0.205, 0.16, 0.66, 6, 1, false), shirt, 0, 1.18, 0);
  add(new THREE.CylinderGeometry(0.055, 0.05, 0.6, 5, 1, false), shirt, -0.265, 1.16, 0);
  add(new THREE.CylinderGeometry(0.055, 0.05, 0.6, 5, 1, false), shirt, 0.265, 1.16, 0);
  add(new THREE.SphereGeometry(0.115, 7, 5), skin, 0, 1.63, 0);
  add(new THREE.SphereGeometry(0.123, 7, 4, 0, Math.PI * 2, 0, Math.PI * 0.55), hair, 0, 1.655, 0);
  const merged = mergeGeometries(parts, false);
  parts.forEach(g => g.dispose());
  merged.computeBoundingSphere();
  return merged;
}

function makeCarLodGeometry(spec) {
  const paint = spec.paint ?? 0xbfc3c8;
  const L = spec.length || 4.7, W = spec.width || 1.9, H = spec.height || 1.45;
  const parts = [];
  const add = (geo, color, x, y, z) => { const g = colorizeGeo(geo, color); g.translate(x, y, z); parts.push(g); };
  add(new THREE.BoxGeometry(W * 0.96, 0.58, L * 0.97), paint, 0, 0.38 + 0.29, 0);
  add(new THREE.BoxGeometry(W * 0.82, H * 0.4, L * 0.48), 0x17222d, 0, 0.38 + 0.58 + H * 0.2, -L * 0.04);
  add(new THREE.BoxGeometry(W * 0.78, 0.08, L * 0.44), paint, 0, 0.38 + 0.58 + H * 0.4, -L * 0.04);
  add(new THREE.BoxGeometry(W * 1.01, 0.44, 0.62), 0x0b0d10, 0, 0.28, L * 0.31);
  add(new THREE.BoxGeometry(W * 1.01, 0.44, 0.62), 0x0b0d10, 0, 0.28, -L * 0.31);
  add(new THREE.BoxGeometry(W * 0.84, 0.16, 0.06), 0xfff1c8, 0, 0.64, L * 0.495);
  add(new THREE.BoxGeometry(W * 0.84, 0.14, 0.06), 0x8f1515, 0, 0.64, -L * 0.495);
  const merged = mergeGeometries(parts, false);
  parts.forEach(g => g.dispose());
  merged.computeBoundingSphere();
  return merged;
}

function mulberry(seed) {
  let a = seed >>> 0;
  return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

/* Traffic route loops (clockwise around blocks => right-hand turns only). */
const BUS_LOOPS = [
  { id: 'A', name: '10 DOWNTOWN', corners: [[-2, -3], [1, -3], [1, 0], [-2, 0]], stops: 9, color: '#1e5aa8' },
  { id: 'B', name: '20 MEDICAL / MALL', corners: [[0, -2], [3, -2], [3, 1], [0, 1]], stops: 9, color: '#0f7b6c' },
  { id: 'C', name: '30 WEST END', corners: [[-3, -2], [-1, -2], [-1, 1], [-3, 1]], stops: 7, color: '#a85a12' },
  { id: 'D', name: '40 BAYOU', corners: [[-1, 0], [2, 0], [2, 2], [-1, 2]], stops: 7, color: '#7b2d8b' },
];

function makeBusTexture(label, colorHex) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#0b0f14'; ctx.fillRect(0, 0, 512, 128);
  ctx.fillStyle = colorHex; ctx.fillRect(0, 0, 128, 128);
  ctx.fillStyle = '#fff'; ctx.font = '900 76px Arial Black, Arial, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(label.split(' ')[0], 64, 68);
  ctx.fillStyle = '#ffb638'; ctx.font = '700 52px Arial, sans-serif'; ctx.textAlign = 'left';
  ctx.fillText(label.split(' ').slice(1).join(' '), 148, 68);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

function makeStopSignTexture(colorHex) {
  const c = document.createElement('canvas'); c.width = 256; c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#f2f4f6'; ctx.fillRect(0, 0, 256, 256);
  ctx.fillStyle = colorHex; ctx.fillRect(0, 0, 256, 76);
  ctx.fillStyle = '#fff'; ctx.font = '900 48px Arial, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('BUS', 128, 40);
  ctx.fillStyle = '#0d1a2b'; ctx.font = '700 36px Arial, sans-serif'; ctx.fillText('STOP', 128, 120);
  ctx.font = '600 25px Arial, sans-serif'; ctx.fillText('METRO', 128, 178); ctx.fillText('ROUTE', 128, 212);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export class AmbientSystem {
  constructor(world, scene, traffic) {
    this.world = world; this.scene = scene; this.traffic = traffic;
    this.rng = mulberry(410773);
    this.buses = []; this.stops = []; this.peds = []; this.commuters = [];
    this.walkers = []; this.props = []; this.manifest = {};
    this.time = 0; this._tmp = new THREE.Vector3();
    this._buildMaterials();
    this._buildBusNetwork();
    this._buildStreetProps();
    this._buildPlazaProps();
    this._buildPedSignals();
    this._buildBikes();
    this._buildBuses();
    this._buildPedestrians();
    this._addExtraTraffic();
    this._buildCarLods();
    this.world.finalizeBatches(); // flush all static ambient props into merged meshes
    this.manifest = {
      busStops: this.stops.length, buses: this.buses.length, extraCars: this.extraCars,
      pedestrians: this.peds.length, streetProps: this.streetProps, plazaProps: this.plazaProps,
      pedSignals: this.pedSignals, bikesScooters: this.bikesScooters,
    };
    this.total = Object.values(this.manifest).reduce((a, b) => a + b, 0);
    this.manifest.total = this.total;
  }

  _r(a = 1, b) { return b === undefined ? this.rng() * a : a + this.rng() * (b - a); }
  _pick(arr) { return arr[Math.floor(this.rng() * arr.length) % arr.length]; }

  _buildMaterials() {
    const m = this.world.mats;
    if (!m.busWhite) m.busWhite = new THREE.MeshStandardMaterial({ color: 0xe9edf0, roughness: 0.45, metalness: 0.25 });
    if (!m.busBand) m.busBand = new THREE.MeshStandardMaterial({ color: 0x154a86, roughness: 0.5, metalness: 0.2 });
    if (!m.busGlass) m.busGlass = new THREE.MeshStandardMaterial({ color: 0x142638, roughness: 0.12, metalness: 0.55, emissive: 0x0a1826, emissiveIntensity: 0.35 });
    if (!m.busTire) m.busTire = new THREE.MeshStandardMaterial({ color: 0x14161a, roughness: 0.95 });
    if (!m.busDoor) m.busDoor = new THREE.MeshStandardMaterial({ color: 0x1d2b3c, roughness: 0.25, metalness: 0.4 });
    if (!m.busHead) m.busHead = new THREE.MeshStandardMaterial({ color: 0xfff4d6, emissive: 0xffe9b0, emissiveIntensity: 2.2, roughness: 0.3 });
    if (!m.busTail) m.busTail = new THREE.MeshStandardMaterial({ color: 0x7a1114, emissive: 0xff2218, emissiveIntensity: 1.6, roughness: 0.4 });
    if (!m.busSign) {
      const t = makeStopSignTexture('#1e5aa8');
      m.busSign = new THREE.MeshStandardMaterial({ map: t, roughness: 0.55, metalness: 0.1, side: THREE.DoubleSide, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: 0.25 });
    }
    if (!m.kioskGlow) m.kioskGlow = new THREE.MeshStandardMaterial({ color: 0x15344f, emissive: 0x3fa9ff, emissiveIntensity: 0.9, roughness: 0.25 });
    this.lodMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.82, metalness: 0.04 });
    this.carLodMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55, metalness: 0.18 });
  }

  /* ============================================================ BUS ROUTES & STOPS */
  _buildBusNetwork() {
    let stopId = 0;
    for (const loop of BUS_LOOPS) {
      const corners = loop.corners.map(([i, j]) => ({ x: i * BLOCK, z: j * BLOCK, i, j }));
      const segs = [];
      let perimeter = 0;
      for (let s = 0; s < corners.length; s++) {
        const a = corners[s], b = corners[(s + 1) % corners.length];
        const dx = b.x - a.x, dz = b.z - a.z, len = Math.hypot(dx, dz);
        const d = { x: dx / len, z: dz / len };
        const r = { x: -d.z, z: d.x };
        const lineIdx = Math.abs(dx) > Math.abs(dz) ? a.j : a.i;
        segs.push({ a, b, dx, dz, len, d, r, lineIdx, horizontal: Math.abs(dx) > Math.abs(dz), start: perimeter });
        perimeter += len;
      }
      // Candidate stops sit at the midpoint of each block face along the right side of the route,
      // keeping shelters, signs and boarding clear of intersections and crosswalks.
      const faces = [];
      segs.forEach((seg, segIndex) => {
        const blocks = Math.max(1, Math.round(seg.len / BLOCK));
        const step = seg.len / blocks;
        for (let m = 0; m < blocks; m++) faces.push({ segIndex, along: (m + 0.5) * step });
      });
      // Drop faces where a building or other collider would intrude on the stop shelter.
      const clearFaces = faces.filter(face => {
        const seg = segs[face.segIndex], h = roadHalf(seg.lineIdx);
        const px = seg.a.x + seg.d.x * face.along, pz = seg.a.z + seg.d.z * face.along;
        const sideX = px + seg.r.x * (h + 3.25), sideZ = pz + seg.r.z * (h + 3.25);
        const backX = sideX + seg.r.x * 1.9, backZ = sideZ + seg.r.z * 1.9;
        return !this._collides(sideX, sideZ, 0.35) && !this._collides(backX, backZ, 0.35);
      });
      const pool = clearFaces.length >= loop.stops ? clearFaces : faces;
      const F = pool.length;
      const chosen = [];
      for (let k = 0; k < loop.stops && k < F; k++) {
        const idx = Math.floor((k + 0.5) * F / loop.stops);
        if (!chosen.includes(idx)) chosen.push(idx);
      }
      for (let idx = 0; chosen.length < loop.stops && idx < F; idx++) if (!chosen.includes(idx)) chosen.push(idx);
      chosen.sort((a, b) => a - b);
      const bySeg = segs.map(() => []);
      for (const idx of chosen) bySeg[pool[idx].segIndex].push(pool[idx]);

      const loopStops = [];
      const waypoints = [];
      for (let s = 0; s < segs.length; s++) {
        const seg = segs[s];
        const h = roadHalf(seg.lineIdx);
        const curbLane = h - 1.85;
        const prevSeg = segs[(s + segs.length - 1) % segs.length];
        // Round the corner from the incoming lane onto this segment's lane.
        const pIn = { x: seg.a.x + prevSeg.r.x * BUS_LANE, z: seg.a.z + prevSeg.r.z * BUS_LANE };
        const pOutStart = { x: seg.a.x + seg.r.x * BUS_LANE, z: seg.a.z + seg.r.z * BUS_LANE };
        waypoints.push({ x: (pIn.x + pOutStart.x) * 0.5 + (pIn.x + pOutStart.x - 2 * seg.a.x) * 0.25, z: (pIn.z + pOutStart.z) * 0.5 + (pIn.z + pOutStart.z - 2 * seg.a.z) * 0.25, corner: true });
        let cursor = 0;
        const segFaces = bySeg[s].sort((a, b) => a.along - b.along);
        for (const face of segFaces) {
          const along = face.along;
          const px = seg.a.x + seg.d.x * along, pz = seg.a.z + seg.d.z * along;
          const stopLanePt = { x: px + seg.r.x * curbLane, z: pz + seg.r.z * curbLane };
          const sidePt = { x: px + seg.r.x * (h + 3.25), z: pz + seg.r.z * (h + 3.25) };
          const roadPt = { x: px + seg.r.x * (h - 0.55), z: pz + seg.r.z * (h - 0.55) };
          const stop = {
            id: stopId++, routeId: loop.id, routeName: loop.name, color: loop.color, indexInLoop: loopStops.length,
            x: sidePt.x, z: sidePt.z, roadX: roadPt.x, roadZ: roadPt.z, laneX: stopLanePt.x, laneZ: stopLanePt.z,
            facing: Math.atan2(-seg.r.x, -seg.r.z), // face toward the road
            roadDir: { x: seg.d.x, z: seg.d.z }, right: { x: seg.r.x, z: seg.r.z },
            waiting: [], benchOccupied: 0, dwellPulse: 0,
          };
          loopStops.push(stop);
          this.stops.push(stop);
          // Approach, curb pull-in, then merge back into the travel lane.
          if (along - cursor > 7) {
            const bx = along - 7;
            waypoints.push({ x: seg.a.x + seg.d.x * bx + seg.r.x * BUS_LANE, z: seg.a.z + seg.d.z * bx + seg.r.z * BUS_LANE });
          }
          waypoints.push({ x: stopLanePt.x, z: stopLanePt.z, stop, stopRef: stop.id });
          cursor = along + 7;
        }
        const pEnd = { x: seg.b.x + seg.r.x * BUS_LANE, z: seg.b.z + seg.r.z * BUS_LANE };
        waypoints.push({ x: pEnd.x, z: pEnd.z, corner: true });
      }
      // Draw the physical bus stops for this loop.
      this._buildBusStopGeometry(loop, loopStops);
      loop.stopsList = loopStops;
      loop.waypoints = waypoints;
    }
    for (const loop of BUS_LOOPS) {
      const own = this.stops.filter(s => s.routeId === loop.id);
      own.forEach((s, idx) => { s.loop = loop; s.loopIndex = idx; });
    }
  }

  _buildBusStopGeometry(loop, loopStops) {
    // Render all stops for this loop once using world batches. Positions come from loopStops.
    const w = this.world;
    for (const s of loopStops) {
      const f = s.facing, rx = s.right.x, rz = s.right.z; // right points from road center toward sidewalk
      const fx = s.roadDir.x, fz = s.roadDir.z;
      const bx = s.x, bz = s.z;
      // Shelter frame sits behind waiting point, further from curb (toward buildings)
      const cx = bx + rx * 1.05, cz = bz + rz * 1.05;
      const perpX = -rz, perpZ = rx; // along sidewalk
      const rot = Math.atan2(rz, rx); // local x along right, local z along road
      // roof
      w.addBox('awningBlue', 2.0, 0.14, 4.4, cx, 2.72, cz, rot);
      w.addBox('metalLight', 2.15, 0.07, 4.55, cx, 2.8, cz, rot);
      // posts
      for (const a of [-1.85, 1.85]) for (const b of [-0.82, 0.82]) {
        const px = cx + fx * a + rx * b, pz = cz + fz * a + rz * b;
        w.addBox('metalDark', 0.11, 2.62, 0.11, px, 1.45, pz, rot);
      }
      // glass back wall (thin translucent-look dark glass) and ad panel
      w.addBox('glassDark', 0.08, 1.9, 4.0, cx + rx * 0.78, 1.55, cz + rz * 0.78, rot);
      w.addBox('metalLight', 0.14, 2.05, 0.95, cx + rx * 0.82 - fx * 1.2, 1.5, cz + rz * 0.82 - fz * 1.2, rot);
      // bench (seat + back)
      const benchX = bx + rx * 1.25, benchZ = bz + rz * 1.25;
      w.addBox('wood', 0.62, 0.1, 2.3, benchX, 0.62, benchZ, rot);
      w.addBox('wood', 0.1, 0.62, 2.3, benchX + rx * 0.3, 0.95, benchZ + rz * 0.3, rot);
      for (const a of [-0.95, 0.95]) w.addBox('metalDark', 0.5, 0.44, 0.1, benchX + fx * a, 0.4, benchZ + fz * a, rot);
      // trash can
      const tx = cx + fx * 1.5 + rx * 0.45, tz = cz + fz * 1.5 + rz * 0.45;
      w.addCyl('metalDark', 0.26, 0.22, 0.9, 8, tx, 0.62, tz);
      w.addCyl('metalLight', 0.29, 0.29, 0.06, 8, tx, 1.1, tz);
      // sign pole near curb with "BUS STOP" sign
      const sx = bx + rx * 0.55 + fx * 2.6, sz = bz + rz * 0.55 + fz * 2.6;
      w.addCyl('metalDark', 0.045, 0.05, 2.75, 6, sx, 1.54, sz);
      const signRy = Math.atan2(-rx, -rz) + Math.PI; // face road & approaching sidewalk
      w.addVPlane('busSign', 0.68, 0.68, sx, 2.95, sz, signRy);
      // minor curb marking
      w.addBox('lineYellow', 0.16, 0.02, 7.5, bx - rx * 2.75, ROAD_Y + 0.028, bz - rz * 2.75, rot);
    }
  }

  /* ============================================================ STATIC STREET PROPS */
  _collides(x, z, pad = 0.4) {
    for (const c of this.world.colliders) {
      if (x > c.x0 - pad && x < c.x1 + pad && z > c.z0 - pad && z < c.z1 + pad) return true;
    }
    return false;
  }

  _edgePoint(block, side, t) {
    // side 0=N,1=E,2=S,3=W ; t along edge 0..1 in walking direction
    const { x0, x1, z0, z1, xL, xR, zT, zB } = block;
    if (side === 0) return { x: xL + 4.4 + (xR - xL - 8.8) * t, z: zT + 4.35, nx: 0, nz: 1 };
    if (side === 1) return { x: xR - 4.35, z: zT + 4.4 + (zB - zT - 8.8) * t, nx: -1, nz: 0 };
    if (side === 2) return { x: xR - 4.4 - (xR - xL - 8.8) * t, z: zB - 4.35, nx: 0, nz: -1 };
    return { x: xL + 4.35, z: zB - 4.4 - (zB - zT - 8.8) * t, nx: 1, nz: 0 };
  }

  _safePropSpot(x, z, pad = 0.65) {
    if (this._collides(x, z, pad)) return false;
    for (const s of this.stops) if (Math.hypot(x - s.x, z - s.z) < 5.5) return false;
    for (const p of this.props) if (Math.hypot(x - p.x, z - p.z) < 1.6) return false;
    return true;
  }

  _buildStreetProps() {
    const w = this.world;
    const blocks = this.world.blocks.filter(b => !['riverpark', 'woodland'].includes(b.district));
    const counts = { bench: 18, trash: 22, hydrant: 14, mailbox: 8, newsbox: 10, planter: 18, bollard: 14, utility: 10, bikerack: 6 };
    const order = Object.keys(counts).flatMap(k => Array(counts[k]).fill(k));
    let placed = 0;
    for (const type of order) {
      let done = false;
      for (let tries = 0; tries < 220 && !done; tries++) {
        const b = this._pick(blocks);
        const side = Math.floor(this._r(4));
        const pt = this._edgePoint(b, side, this._r(0.08, 0.92));
        if (!this._safePropSpot(pt.x, pt.z, 0.55)) continue;
        const ry = Math.atan2(pt.nx, pt.nz);
        if (!this._addProp(type, pt.x, pt.z, ry)) continue;
        this.props.push({ type, x: pt.x, z: pt.z });
        placed++; done = true;
      }
    }
    this.streetProps = placed;
  }

  _addProp(type, x, z, ry) {
    const w = this.world; const c = Math.cos(ry), s = Math.sin(ry);
    switch (type) {
      case 'bench': {
        w.addBox('wood', 1.9, 0.1, 0.55, x, 0.66, z, ry);
        w.addBox('wood', 1.9, 0.55, 0.1, x - s * 0.27, 0.96, z - c * 0.27, ry);
        for (const q of [-0.78, 0.78]) w.addBox('metalDark', 0.1, 0.5, 0.5, x + c * q, 0.4, z - s * q, ry);
        return true;
      }
      case 'trash': {
        w.addCyl('metalDark', 0.27, 0.23, 0.88, 8, x, 0.63, z);
        w.addCyl('metalLight', 0.3, 0.3, 0.06, 8, x, 1.09, z);
        return true;
      }
      case 'hydrant': {
        w.addCyl('awningRed', 0.14, 0.17, 0.58, 8, x, 0.47, z);
        w.addCyl('awningRed', 0.2, 0.2, 0.08, 8, x, 0.8, z);
        w.addCyl('metalLight', 0.06, 0.06, 0.5, 6, x, 0.56, z, 0, Math.PI / 2);
        w.addCyl('awningRed', 0.19, 0.2, 0.07, 8, x, 0.2, z);
        return true;
      }
      case 'mailbox': {
        w.addBox('metalDark', 0.08, 0.5, 0.08, x, 0.43, z, ry);
        w.addBox('containerBlue', 0.58, 0.42, 0.52, x, 0.87, z, ry);
        w.addBox('metalLight', 0.6, 0.06, 0.54, x, 1.1, z, ry);
        return true;
      }
      case 'newsbox': {
        w.addBox('metalDark', 0.5, 0.38, 0.42, x, 0.37, z, ry);
        w.addBox('containerRed', 0.5, 0.5, 0.44, x, 0.82, z, ry);
        w.addBox('glassDark', 0.4, 0.26, 0.03, x + s * 0.225, 0.9, z + c * 0.225, ry);
        w.addBox('lineWhite', 0.28, 0.09, 0.03, x + s * 0.235, 0.72, z + c * 0.235, ry);
        return true;
      }
      case 'planter': {
        w.addBox('concreteLight', 1.55, 0.46, 0.72, x, 0.42, z, ry);
        w.addBox('grassDark', 1.38, 0.16, 0.56, x, 0.68, z, ry);
        for (let i = -1; i <= 1; i++) w.addSphere('grassDark', 0.27, x + c * i * 0.43, 0.92, z - s * i * 0.43, 1, 0.75, 1, 7);
        return true;
      }
      case 'bollard': {
        for (let i = -1; i <= 1; i++) {
          const px = x + c * i * 0.9, pz = z - s * i * 0.9;
          w.addCyl('metalDark', 0.1, 0.12, 0.95, 8, px, 0.66, pz);
          w.addCyl('lineWhite', 0.108, 0.112, 0.1, 8, px, 1.02, pz);
        }
        return true;
      }
      case 'utility': {
        w.addBox('metalLight', 0.85, 1.15, 0.55, x, 0.75, z, ry);
        w.addBox('metalDark', 0.95, 0.08, 0.62, x, 1.36, z, ry);
        w.addBox('lineYellow', 0.5, 0.18, 0.02, x + s * 0.29, 0.96, z + c * 0.29, ry);
        return true;
      }
      case 'bikerack': {
        for (const q of [-0.6, 0.6]) {
          w.addCyl('metalLight', 0.045, 0.045, 1.1, 6, x + c * q, 0.6, z - s * q);
          w.addCyl('metalDark', 0.07, 0.07, 0.08, 8, x + c * q, 0.14, z - s * q);
        }
        w.addBox('metalLight', 1.3, 0.07, 0.07, x, 1.12, z, ry);
        return true;
      }
    }
    return false;
  }

  /* ============================================================ PLAZA / CAFE / VENDOR LIFE */
  _buildPlazaProps() {
    const w = this.world;
    const spots = [];
    const parks = this.world.blocks.filter(b => b.district === 'park' || b.district === 'mall' || b.district === 'riverpark' || b.district === 'market' || b.district === 'downtown');
    let guard = 0;
    // 8 cafe sets: table + 2 chairs + umbrella
    let cafes = 0;
    while (cafes < 8 && guard++ < 600) {
      const b = this._pick(parks);
      const x = this._r(b.xL + 8, b.xR - 8), z = this._r(b.zT + 8, b.zB - 8);
      if (this._collides(x, z, 1.6) || this.stops.some(s => Math.hypot(x - s.x, z - s.z) < 6)) continue;
      w.addCyl('metalDark', 0.06, 0.06, 0.72, 6, x, 0.54, z);
      w.addCyl('lineWhite', 0.58, 0.58, 0.06, 12, x, 0.93, z);
      w.addCyl('metalDark', 0.035, 0.035, 2.45, 6, x + 0.48, 1.4, z + 0.25);
      w.addCyl('awningRed', 1.45, 0.2, 0.36, 10, x + 0.48, 2.58, z + 0.25);
      for (const a of [0.9, Math.PI + 0.9]) {
        const cx = x + Math.cos(a) * 0.85, cz = z + Math.sin(a) * 0.85;
        w.addBox('metalDark', 0.4, 0.05, 0.4, cx, 0.66, cz, -a);
        w.addBox('metalDark', 0.05, 0.55, 0.4, cx + Math.cos(a) * 0.2, 0.95, cz + Math.sin(a) * 0.2, -a);
        for (const q of [-0.16, 0.16]) w.addBox('metalDark', 0.04, 0.42, 0.04, cx + Math.sin(a) * q, 0.4, cz - Math.cos(a) * q, -a);
      }
      spots.push({ type: 'cafe', x, z }); cafes++;
    }
    // 4 vendor carts
    let carts = 0; guard = 0;
    while (carts < 4 && guard++ < 500) {
      const b = this._pick(parks);
      const x = this._r(b.xL + 10, b.xR - 10), z = this._r(b.zT + 10, b.zB - 10);
      if (this._collides(x, z, 2) || this.stops.some(s => Math.hypot(x - s.x, z - s.z) < 6) || spots.some(s => Math.hypot(x - s.x, z - s.z) < 5)) continue;
      w.addBox('metalLight', 1.8, 1.0, 0.95, x, 0.82, z);
      w.addBox('awningYellow', 2.15, 0.1, 1.35, x, 2.12, z);
      for (const [sx, sz] of [[-0.85, -0.55], [0.85, -0.55], [-0.85, 0.55], [0.85, 0.55]]) w.addCyl('metalDark', 0.035, 0.035, 1.3, 6, x + sx, 1.4, z + sz);
      w.addBox('awningRed', 1.95, 0.42, 0.08, x, 1.42, z + 0.5);
      for (const sx of [-0.8, 0.8]) w.addCyl('busTire', 0.3, 0.3, 0.14, 10, x + sx, 0.32, z + 0.45, 0, 0, Math.PI / 2);
      spots.push({ type: 'cart', x, z }); carts++;
    }
    // 4 info kiosks
    let kiosks = 0; guard = 0;
    while (kiosks < 4 && guard++ < 500) {
      const b = this._pick(parks);
      const x = this._r(b.xL + 10, b.xR - 10), z = this._r(b.zT + 10, b.zB - 10);
      if (this._collides(x, z, 1.5) || this.stops.some(s => Math.hypot(x - s.x, z - s.z) < 6) || spots.some(s => Math.hypot(x - s.x, z - s.z) < 4)) continue;
      w.addBox('metalDark', 0.95, 2.2, 0.3, x, 1.3, z);
      w.addBox('kioskGlow', 0.78, 1.1, 0.04, x, 1.62, z + 0.17);
      w.addBox('metalLight', 1.15, 0.12, 0.5, x, 2.42, z);
      spots.push({ type: 'kiosk', x, z }); kiosks++;
    }
    // 4 food trucks (parked vans)
    const lots = [
      [-2, 0], [2, 0], [3, 1], [-3, 1],
    ];
    let trucks = 0;
    for (const [bx, bz] of lots) {
      const b = this.world.blocks.find(q => q.bx === bx && q.bz === bz); if (!b) continue;
      for (let tries = 0; tries < 20; tries++) {
        const x = this._r(b.xL + 7, b.xR - 7), z = this._r(b.zT + 7, b.zB - 7);
        if (this._collides(x, z, 3.2) || this.stops.some(s => Math.hypot(x - s.x, z - s.z) < 7) || spots.some(s => Math.hypot(x - s.x, z - s.z) < 6)) continue;
        const ry = this._r(Math.PI * 2);
        w.addParkedVehicle(x, z, ry, 'van', [0xe8e2d2, 0xd7b04a, 0xc45a3a, 0x3b7a6a][trucks % 4]);
        spots.push({ type: 'foodtruck', x, z }); trucks++; break;
      }
    }
    this.plazaProps = spots.length;
    this._plazaSpots = spots;
  }

  /* ============================================================ PEDESTRIAN SIGNALS */
  _buildPedSignals() {
    const w = this.world; let n = 0;
    const nodes = [];
    for (let i = -2; i <= 1; i++) for (let j = -2; j <= 1; j++) nodes.push([i, j]);
    for (const [i, j] of nodes) {
      if (n >= 24) break;
      const x = i * BLOCK, z = j * BLOCK, hx = roadHalf(i), hz = roadHalf(j);
      const off = 2.15;
      const corners = [
        [x - hx - off - 2.2, z - hz - off - 2.2, 0.25], [x + hx + off + 2.2, z - hz - off - 2.2, Math.PI - 0.25],
        [x - hx - off - 2.2, z + hz + off + 2.2, -0.25], [x + hx + off + 2.2, z + hz + off + 2.2, Math.PI + 0.25],
      ];
      for (let c = 0; c < 2 && n < 24; c++) { // two diagonal poles per intersection => 32 max, capped 24
        const [px, pz, ry] = corners[(c * 3 + ((i + j) & 1)) % 4];
        if (this._collides(px, pz, 0.4)) continue;
        // pole + signal housing + colored lamp face
        w.addCyl('metalDark', 0.07, 0.085, 3.3, 6, px, 1.85, pz);
        w.addBox('sigHousing', 0.42, 0.62, 0.34, px, 3.15, pz, ry);
        w.addBox('sigRedEW', 0.26, 0.24, 0.04, px + Math.sin(ry) * 0.19, 3.3, pz + Math.cos(ry) * 0.19, ry);
        w.addBox('lineWhite', 0.18, 0.12, 0.04, px + Math.sin(ry) * 0.19, 2.98, pz + Math.cos(ry) * 0.19, ry);
        // push button box on pole
        w.addBox('awningYellow', 0.16, 0.22, 0.12, px + Math.sin(ry) * 0.1, 1.25, pz + Math.cos(ry) * 0.1, ry);
        n++;
      }
    }
    this.pedSignals = n;
  }

  /* ============================================================ BIKES & SCOOTERS */
  _buildBikes() {
    const w = this.world; let n = 0, guard = 0;
    const blocks = this.world.blocks.filter(b => !['riverpark', 'woodland'].includes(b.district));
    while (n < 30 && guard++ < 1500) {
      const b = this._pick(blocks);
      const side = Math.floor(this._r(4));
      const pt = this._edgePoint(b, side, this._r(0.05, 0.95));
      if (!this._safePropSpot(pt.x, pt.z, 0.5)) continue;
      const scooter = n >= 18;
      const ry = this._r(Math.PI * 2);
      if (scooter) {
        w.addBox('metalDark', 0.16, 0.06, 1.1, pt.x, 0.32, pt.z, ry);
        w.addCyl('metalDark', 0.075, 0.075, 0.12, 8, pt.x + Math.sin(ry) * 0.42, 0.24, pt.z + Math.cos(ry) * 0.42, 0, Math.PI / 2);
        w.addCyl('metalDark', 0.075, 0.075, 0.12, 8, pt.x - Math.sin(ry) * 0.42, 0.24, pt.z - Math.cos(ry) * 0.42, 0, Math.PI / 2);
        w.addCyl('metalLight', 0.03, 0.03, 1.0, 6, pt.x + Math.sin(ry) * 0.45, 0.78, pt.z + Math.cos(ry) * 0.45, 0, 0, 0);
        w.addCyl('metalDark', 0.025, 0.025, 0.42, 6, pt.x + Math.sin(ry) * 0.45, 1.28, pt.z + Math.cos(ry) * 0.45, 0, 0, Math.PI / 2);
      } else {
        w.addCyl('metalDark', 0.32, 0.32, 0.055, 12, pt.x + Math.sin(ry) * 0.55, 0.48, pt.z + Math.cos(ry) * 0.55, 0, 0, Math.PI / 2);
        w.addCyl('metalDark', 0.32, 0.32, 0.055, 12, pt.x - Math.sin(ry) * 0.55, 0.48, pt.z - Math.cos(ry) * 0.55, 0, 0, Math.PI / 2);
        w.addBox('containerBlue', 0.03, 0.05, 0.95, pt.x, 0.76, pt.z, ry);
        w.addBox('metalLight', 0.04, 0.55, 0.04, pt.x + Math.sin(ry) * 0.45, 0.88, pt.z + Math.cos(ry) * 0.45, ry);
        w.addBox('metalDark', 0.42, 0.04, 0.04, pt.x + Math.sin(ry) * 0.45, 1.15, pt.z + Math.cos(ry) * 0.45, ry);
        w.addBox('metalDark', 0.04, 0.42, 0.04, pt.x - Math.sin(ry) * 0.16, 0.7, pt.z - Math.cos(ry) * 0.16, ry);
        w.addBox('woodDark', 0.16, 0.05, 0.25, pt.x - Math.sin(ry) * 0.18, 0.94, pt.z - Math.cos(ry) * 0.18, ry);
      }
      this.props.push({ type: scooter ? 'scooter' : 'bike', x: pt.x, z: pt.z });
      n++;
    }
    this.bikesScooters = n;
  }

  /* ============================================================ BUSES */
  _buildBuses() {
    const geos = {
      body: new RoundedBoxGeometry(2.5, 2.55, 9.6, 3, 0.18),
      roof: new RoundedBoxGeometry(2.3, 0.35, 8.9, 2, 0.12),
      bandL: new THREE.BoxGeometry(0.04, 0.86, 8.8), bandR: new THREE.BoxGeometry(0.04, 0.86, 8.8),
      windshield: new THREE.BoxGeometry(2.16, 1.25, 0.06), rearGlass: new THREE.BoxGeometry(1.9, 0.9, 0.05),
      sideWinL: new THREE.BoxGeometry(0.05, 0.72, 7.6), sideWinR: new THREE.BoxGeometry(0.05, 0.72, 7.6),
      door: new RoundedBoxGeometry(0.08, 2.05, 1.05, 2, 0.03),
      wheel: new THREE.CylinderGeometry(0.5, 0.5, 0.34, 14),
      head: new THREE.BoxGeometry(0.44, 0.22, 0.06), tail: new THREE.BoxGeometry(0.5, 0.25, 0.06),
      ac: new THREE.BoxGeometry(1.7, 0.24, 2.2),
    };
    geos.wheel.rotateZ(Math.PI / 2);
    const m = this.world.mats;
    for (let b = 0; b < BUS_LOOPS.length; b++) {
      const loop = BUS_LOOPS[b];
      const root = new THREE.Group(); root.name = 'city-bus-' + loop.id;
      const add = (geo, mat, x, y, z) => { const mesh = new THREE.Mesh(geo, mat); mesh.position.set(x, y, z); mesh.castShadow = true; mesh.receiveShadow = false; root.add(mesh); return mesh; };
      add(geos.body, m.busWhite, 0, 1.92, 0);
      add(geos.roof, m.busWhite, 0, 3.28, 0);
      add(geos.bandL, m.busBand, -1.265, 2.35, 0); add(geos.bandR, m.busBand, 1.265, 2.35, 0);
      add(geos.sideWinL, m.busGlass, -1.272, 2.88, -0.4); add(geos.sideWinR, m.busGlass, 1.272, 2.88, -0.4);
      add(geos.windshield, m.busGlass, 0, 2.55, 4.79);
      add(geos.rearGlass, m.busGlass, 0, 2.7, -4.79);
      add(geos.ac, m.busWhite, 0, 3.56, -0.6);
      // wheels
      for (const sx of [-1.12, 1.12]) for (const sz of [-3.05, 3.15]) add(geos.wheel, m.busTire, sx, 0.52, sz);
      // lights
      for (const sx of [-0.78, 0.78]) { add(geos.head, m.busHead, sx, 1.25, 4.82); add(geos.tail, m.busTail, sx, 1.45, -4.82); }
      // doors on the right side (+x local). Each door has two sliding leaves.
      const doors = [];
      for (const dz of [3.05, -1.55]) {
        const leafF = add(geos.door, m.busDoor, -1.29, 1.72, dz + 0.27);
        const leafB = add(geos.door, m.busDoor, -1.29, 1.72, dz - 0.27);
        doors.push({ z: dz, leafF, leafB, baseF: dz + 0.27, baseB: dz - 0.27 });
      }
      // destination sign
      const tex = makeBusTexture(loop.name, loop.color);
      const signMat = new THREE.MeshBasicMaterial({ map: tex });
      const sign = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 0.48), signMat);
      sign.position.set(0, 3.22, 4.83); root.add(sign);
      // side route placard
      const sideSign = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 0.5), signMat);
      sideSign.position.set(-1.28, 3.03, 2.8); sideSign.rotation.y = -Math.PI / 2; root.add(sideSign);
      this.scene.add(root);
      const wps = loop.waypoints;
      const start = wps[0];
      const next = wps[1];
      const bus = {
        root, loop, waypoints: wps, wp: 0, x: start.x, z: start.z, yaw: Math.atan2(next.x - start.x, next.z - start.z),
        speed: 0, cruise: 9.6, dwell: 0, doors, doorOpen: 0, passengers: [], served: new Set(), stopPulse: 0,
        capacity: 12, stuckT: 0, lastX: start.x, lastZ: start.z, routeId: loop.id, boardQueueT: 0,
      };
      root.position.set(bus.x, ROAD_Y, bus.z); root.rotation.y = bus.yaw;
      this.buses.push(bus);
    }
  }

  /* ============================================================ PEDESTRIANS */
  _blockCorners(b) {
    // Sidewalk walking-line corners in [NW, NE, SE, SW] order.
    const xW = b.bx * BLOCK + roadHalf(b.bx) + SIDEWALK_OFF;
    const xE = (b.bx + 1) * BLOCK - roadHalf(b.bx + 1) - SIDEWALK_OFF;
    const zN = b.bz * BLOCK + roadHalf(b.bz) + SIDEWALK_OFF;
    const zS = (b.bz + 1) * BLOCK - roadHalf(b.bz + 1) - SIDEWALK_OFF;
    return [{ x: xW, z: zN }, { x: xE, z: zN }, { x: xE, z: zS }, { x: xW, z: zS }];
  }

  _buildPedestrians() {
    const good = new Set(['downtown', 'commercial', 'park', 'station', 'hospital', 'mall', 'residential', 'suburban', 'market', 'hotel', 'apartments', 'fastfood', 'gas']);
    const blocks = this.world.blocks.filter(b => good.has(b.district));
    this._blocks = blocks;
    // 28 commuters waiting at every other stop (seeded shuffle).
    const stopOrder = this.stops.slice().sort((a, b) => ((a.id * 37) % 31) - ((b.id * 37) % 31));
    const commuterStops = stopOrder.slice(0, 28);
    for (const stop of commuterStops) {
      const p = this._makePed(blocks, { state: 'commuter_wait', stop });
      stop.waiting.push(p);
      this.commuters.push(p);
    }
    // Additional commuters to spread life: one extra at 8 busy stops (included within 72 total)
    let extraWait = 8;
    for (const stop of stopOrder.slice(28)) {
      if (extraWait <= 0) break;
      const p = this._makePed(blocks, { state: 'commuter_wait', stop });
      stop.waiting.push(p); this.commuters.push(p); extraWait--;
    }
    // Remaining 36 pedestrians are sidewalk walkers around the city.
    const walkerCount = 72 - this.peds.length;
    const spawnBlocks = blocks.slice().sort((a, b) => ((a.bx * 13 + a.bz * 7) % 19) - ((b.bx * 13 + b.bz * 7) % 19));
    for (let i = 0; i < walkerCount; i++) {
      const b = spawnBlocks[i % spawnBlocks.length];
      this._makePed(b, { state: 'walk', corner: i % 4, dir: i % 2 === 0 ? 1 : -1, kind: i < 4 ? 'jogger' : i < 8 ? 'phone' : 'walker' });
    }
  }

  _makePed(blockOrBlocks, opts = {}) {
    const b = opts.stop ? this.world.blockAt(opts.stop.x, opts.stop.z) || this.world.blocks[20] : blockOrBlocks;
    const styleOpts = {};
    const kind = opts.kind || (opts.stop ? (this.rng() < 0.45 ? 'phone' : 'commuter') : 'walker');
    if (kind === 'phone') styleOpts.phone = true;
    const look = randomCivilian(styleOpts);
    if (kind === 'jogger') { look.shirt = pick([0xc23a32, 0x2f73b8, 0x3b9558]); look.sleeve = 'short'; }
    look.phone = !!styleOpts.phone;
    const root = createHuman(look);
    root.userData.look.phone = !!styleOpts.phone;
    const person = randomPerson();
    const corners = this._blockCorners(b);
    const baseSpeed = kind === 'jogger' ? 2.7 + this.rng() * 0.5 : 1.15 + this.rng() * 0.5;
    const ped = {
      root, look, name: person.name, kind, state: opts.state || 'walk', block: b, corners,
      corner: opts.corner ?? 0, dir: opts.dir ?? 1, x: 0, z: 0, yaw: 0, speed: baseSpeed,
      tx: 0, tz: 0, waitT: 0, crossAxis: null, crossNode: null, targetCorner: 0, targetBlock: null,
      pauseT: 0, reactT: 0, walkPhase: 0,
      stop: opts.stop || null, targetStop: null, bus: null, alightStop: null, seat: false,
      mode: 'walk', homeOffset: { x: (this.rng() - 0.5) * 1.6, z: (this.rng() - 0.5) * 1.6 },
    };
    if (ped.state === 'commuter_wait') {
      const s = ped.stop;
      ped.x = s.x + ped.homeOffset.x * 0.55; ped.z = s.z + ped.homeOffset.z * 0.55;
      ped.yaw = s.facing + (this.rng() - 0.5) * 0.8;
      ped.seat = this.rng() < 0.22; // some sit on shelter bench
      if (ped.seat) { ped.x = s.x - s.right.x * 0.9 + (this.rng() - 0.5) * 0.6; ped.z = s.z - s.right.z * 0.9 + (this.rng() - 0.5) * 0.6; }
    } else {
      const c = corners[ped.corner];
      ped.x = c.x; ped.z = c.z;
    }
    attachPedHelpers(ped, this);
    if (ped.state === 'walk') ped._pickNextEdge();
    const lod = new THREE.Mesh(makePedLodGeometry(look), this.lodMat);
    lod.scale.setScalar(look.scale || 1);
    lod.position.set(ped.x, ped.seat ? 0.02 : 0.19, ped.z);
    lod.rotation.y = ped.yaw;
    lod.visible = false; lod.castShadow = false; lod.receiveShadow = false;
    this.scene.add(lod);
    ped.lod = lod;
    root.position.set(ped.x, ped.seat ? 0.08 : 0.19, ped.z); root.rotation.y = ped.yaw;
    this.scene.add(root);
    this.peds.push(ped);
    if (ped.state === 'walk') this.walkers.push(ped);
    return ped;
  }

  /* ============================================================ EXTRA TRAFFIC */
  _addExtraTraffic() {
    const before = this.traffic.cars.length;
    this.traffic.spawnCars(38, { extra: true });
    this.extraCars = this.traffic.cars.length - before;
  }

  _buildCarLods() {
    for (const car of this.traffic.cars) {
      const lod = new THREE.Mesh(makeCarLodGeometry(car.spec), this.carLodMat);
      lod.position.set(car.x, ROAD_Y, car.z); lod.rotation.y = car.yaw;
      lod.visible = false; lod.castShadow = false; lod.receiveShadow = false;
      this.scene.add(lod);
      car.lod = lod;
    }
  }

  _syncCarLods(pPos) {
    for (const car of this.traffic.cars) {
      const lod = car.lod; if (!lod) continue;
      const d = Math.hypot(car.x - pPos.x, car.z - pPos.z);
      const full = car.pulledOver || d < CAR_LOD_DIST;
      car.root.visible = full;
      lod.visible = !full;
      if (!full) { lod.position.set(car.x, ROAD_Y, car.z); lod.rotation.y = car.yaw; }
    }
  }

  /* ============================================================ UPDATE */
  update(dt, player, opts = {}) {
    if (!(dt > 0)) return;
    this.time += dt;
    const night = !!opts.night, wet = !!opts.wet, emergency = !!opts.emergency;
    const pPos = player?.pos || { x: -150, z: -196 };
    const pOnFoot = player && !player.inVehicle;
    this._updateBuses(dt, night, wet);
    this._updateCommuters(dt, pPos);
    this._updateWalkers(dt, pPos, pOnFoot, emergency);
    this._updateBusDoors(dt);
    this._syncCarLods(pPos);
  }

  _updateBuses(dt, night, wet) {
    for (const bus of this.buses) {
      const wps = bus.waypoints;
      let wp = wps[bus.wp];
      let dx = wp.x - bus.x, dz = wp.z - bus.z, dist = Math.hypot(dx, dz);
      // Recovery if a bus gets knocked far off its route.
      if (dist > 80) {
        const prev = wps[(bus.wp + wps.length - 1) % wps.length];
        bus.x = prev.x; bus.z = prev.z; bus.speed = 0; dx = wp.x - bus.x; dz = wp.z - bus.z; dist = Math.hypot(dx, dz);
      }
      const desiredYaw = Math.atan2(dx, dz);
      const yawErr = wrapAngle(desiredYaw - bus.yaw);
      bus.yaw += clamp(yawErr, -1, 1) * Math.min(1, dt * 2.3);

      if (bus.dwell > 0) {
        bus.dwell -= dt; bus.speed = 0;
        bus.stopPulse = 1;
        // Keep boarding/alighting logic running during dwell.
        this._serviceBusStop(bus, wp);
        if (bus.dwell <= 0) {
          if (wp.stop) bus.served.add(wp.stop.id);
          this._advanceBusWaypoint(bus);
        }
      } else {
        bus.stopPulse = Math.max(0, bus.stopPulse - dt * 1.5);
        const nextWp = wps[bus.wp];
        let targetSpeed = bus.cruise;
        // Slow for corners and for the upcoming stop.
        if (nextWp.corner) targetSpeed = Math.min(targetSpeed, 5.4);
        const stopAhead = this._nextStopAhead(bus);
        if (stopAhead && !bus.served.has(stopAhead.stopRef)) {
          const dStop = stopAhead.dist;
          if (dStop < 26) targetSpeed = Math.min(targetSpeed, Math.max(0, Math.sqrt(Math.max(0, 2 * 2.4 * (dStop - 0.4)))));
        }
        if (Math.abs(yawErr) > 0.35) targetSpeed = Math.min(targetSpeed, 4.6);
        const accel = targetSpeed > bus.speed ? 2.5 : 4.6;
        bus.speed += clamp(targetSpeed - bus.speed, -accel * dt, accel * dt);
        bus.x += Math.sin(bus.yaw) * bus.speed * dt;
        bus.z += Math.cos(bus.yaw) * bus.speed * dt;
        // Waypoint reached?
        const reach = nextWp.stopRef !== undefined ? 0.9 : (nextWp.corner ? 3.0 : 2.4);
        if (dist < reach) {
          if (nextWp.stopRef !== undefined) {
            const stop = this.stops[nextWp.stopRef];
            if (stop && !bus.served.has(stop.id)) {
              bus.speed = 0; bus.dwell = 5.4; bus.stopPulse = 1;
              bus.x = nextWp.x; bus.z = nextWp.z; bus.yaw = Math.atan2(stop.roadDir.x, stop.roadDir.z);
              stop.dwellPulse = 1;
              this._beginBusStop(bus, stop);
            } else this._advanceBusWaypoint(bus);
          } else {
            this._advanceBusWaypoint(bus);
          }
        }
        // Stuck recovery
        if (Math.hypot(bus.x - bus.lastX, bus.z - bus.lastZ) > 0.02) { bus.lastX = bus.x; bus.lastZ = bus.z; bus.stuckT = 0; }
        else if ((bus.stuckT += dt) > 5) { bus.stuckT = 0; this._advanceBusWaypoint(bus, true); }
      }
      bus.root.position.set(bus.x, ROAD_Y, bus.z);
      bus.root.rotation.y = bus.yaw;
    }
  }

  _advanceBusWaypoint(bus, force = false) {
    const prev = bus.waypoints[bus.wp];
    bus.wp = (bus.wp + 1) % bus.waypoints.length;
    if (bus.wp === 0) bus.served.clear();
    bus._boardStarted = null; bus._servedThisDwell = null;
    if (force) {
      const wp = bus.waypoints[bus.wp];
      bus.x = wp.x; bus.z = wp.z; bus.speed = 0;
      bus.yaw = Math.atan2(bus.waypoints[(bus.wp + 1) % bus.waypoints.length].x - wp.x, bus.waypoints[(bus.wp + 1) % bus.waypoints.length].z - wp.z);
    }
  }

  _nextStopAhead(bus) {
    // Find the nearest upcoming stop waypoint before the next loop wrap.
    for (let k = 0; k <= 8; k++) {
      const idx = (bus.wp + k) % bus.waypoints.length;
      // stop scanning if we wrapped past start
      if (k > 0 && idx === 0) break;
      const w = bus.waypoints[idx];
      if (w.stopRef !== undefined && !bus.served.has(w.stopRef)) {
        // accumulate distance along waypoints from current position
        let d = Math.hypot(w.x - bus.x, w.z - bus.z);
        return { stopRef: w.stopRef, dist: d, wp: idx };
      }
    }
    return null;
  }

  _beginBusStop(bus, stop) {
    if (bus._servedThisDwell === stop.id) return;
    bus._servedThisDwell = stop.id;
    // Alight passengers whose destination is this stop (max 3 per stop).
    let alight = 0;
    for (let i = bus.passengers.length - 1; i >= 0 && alight < 3; i--) {
      const p = bus.passengers[i];
      if (p.alightStop === stop.id) {
        bus.passengers.splice(i, 1);
        p.bus = null; p.state = 'alighting';
        p.x = stop.roadX - stop.roadDir.x * 0.4; p.z = stop.roadZ - stop.roadDir.z * 0.4;
        p.root.position.set(p.x, 0.2, p.z); p.root.visible = true; p.mode = 'walk';
        p.targetStop = stop; p.homeOffset = { x: (this.rng() - 0.5) * 1.5, z: (this.rng() - 0.5) * 1.5 };
        alight++;
      }
    }
  }

  _serviceBusStop(bus, wp) {
    // Trigger boarding once per dwell.
    if (wp.stopRef === undefined) return;
    const stop = this.stops[wp.stopRef];
    if (!stop) return;
    if (!bus._boardStarted || bus._boardStarted !== stop.id) {
      bus._boardStarted = stop.id;
      let boarded = 0;
      for (const p of stop.waiting.slice()) {
        if (boarded >= 3) break;
        if (p.state !== 'commuter_wait' || p.bus) continue;
        p.state = 'boarding'; p.bus = bus; p.seat = false; p.targetStop = stop;
        p.tx = stop.roadX; p.tz = stop.roadZ;
        // Pick destination 2-5 stops ahead on this route.
        const loopStops = stop.loop.stopsList;
        const offset = 2 + Math.floor(this.rng() * Math.min(4, loopStops.length - 2));
        p.alightStop = loopStops[(stop.loopIndex + offset) % loopStops.length].id;
        boarded++;
      }
    }
  }

  _updateBusDoors(dt) {
    for (const bus of this.buses) {
      const target = bus.dwell > 0 ? 1 : 0;
      bus.doorOpen += clamp(target - bus.doorOpen, -dt * 2.8, dt * 2.8);
      const e = bus.doorOpen * bus.doorOpen * (3 - 2 * bus.doorOpen);
      for (const d of bus.doors) {
        d.leafF.position.z = d.baseF + e * 0.46;
        d.leafB.position.z = d.baseB - e * 0.46;
      }
    }
  }

  _updateCommuters(dt, pPos) {
    for (const p of this.peds) {
      if (!['commuter_wait', 'boarding', 'alighting', 'riding'].includes(p.state)) continue;
      const root = p.root, lod = p.lod;
      if (p.state === 'riding') { root.visible = false; if (lod) lod.visible = false; continue; }
      const dist = pPos ? Math.hypot(p.x - pPos.x, p.z - pPos.z) : 0;
      const full = dist <= PED_LOD_DIST;
      const applyVis = (y = 0.19) => {
        root.visible = full;
        if (lod) {
          lod.visible = !full;
          if (!full) { lod.position.set(p.x, y, p.z); lod.rotation.y = p.yaw; }
        }
      };
      if (p.state === 'commuter_wait') {
        root.position.set(p.x, p.seat ? 0.08 : 0.19, p.z);
        root.rotation.y = p.yaw + Math.sin(this.time * 0.5 + p.homeOffset.x * 10) * 0.25;
        applyVis(p.seat ? 0.02 : 0.19);
        if (full) {
          let mode = 'idle';
          if (p.seat) mode = 'sit'; else if (p.look.phone) mode = 'phone';
          animateHuman(root, dt, 0, mode);
        }
        continue;
      }
      // boarding or alighting: walk to target point
      if (p.state === 'boarding') {
        const stop = p.targetStop;
        const tx = stop.roadX, tz = stop.roadZ;
        const dx = tx - p.x, dz = tz - p.z, d = Math.hypot(dx, dz);
        if (d < 0.65) {
          p.state = 'riding'; root.visible = false; if (lod) lod.visible = false;
          const idx = stop.waiting.indexOf(p); if (idx >= 0) stop.waiting.splice(idx, 1);
          const bus = p.bus;
          if (bus && !bus.passengers.includes(p)) {
            bus.passengers.push(p);
            if (bus.passengers.length > bus.capacity) {
              const ev = bus.passengers.shift(); ev.bus = null; ev.state = 'alighting'; ev.targetStop = stop; ev.x = stop.roadX; ev.z = stop.roadZ; ev.root.visible = true;
            }
          }
          continue;
        }
        const sp = 2.6; p.x += (dx / d) * sp * dt; p.z += (dz / d) * sp * dt; p.yaw = Math.atan2(dx, dz);
        root.position.set(p.x, 0.19, p.z); root.rotation.y = p.yaw;
        applyVis();
        if (full) animateHuman(root, dt, sp, 'walk');
      } else if (p.state === 'alighting') {
        const stop = p.targetStop;
        const tx = stop.x + p.homeOffset.x, tz = stop.z + p.homeOffset.z;
        const dx = tx - p.x, dz = tz - p.z, d = Math.hypot(dx, dz);
        if (d < 0.5) {
          p.state = 'commuter_wait'; p.x = tx; p.z = tz; p.seat = false;
          p.yaw = stop.facing + (this.rng() - 0.5) * 0.6;
          if (!stop.waiting.includes(p)) stop.waiting.push(p);
          root.position.set(p.x, 0.19, p.z); root.rotation.y = p.yaw;
          applyVis();
          continue;
        }
        const sp = 2.2; p.x += (dx / d) * sp * dt; p.z += (dz / d) * sp * dt; p.yaw = Math.atan2(dx, dz);
        root.position.set(p.x, 0.19, p.z); root.rotation.y = p.yaw;
        applyVis();
        if (full) animateHuman(root, dt, sp, 'walk');
      }
    }
  }

  _updateWalkers(dt, pPos, pOnFoot, emergency) {
    const playerDist = (x, z) => Math.hypot(x - pPos.x, z - pPos.z);
    const sig = this.world.signalState;
    for (const p of this.walkers) {
      const dPlayer = playerDist(p.x, p.z);
      if (dPlayer > PED_CULL_DIST) {
        p.root.visible = false; if (p.lod) p.lod.visible = false;
        continue;
      }
      const full = dPlayer <= PED_LOD_DIST;
      const applyVis = () => {
        p.root.visible = full;
        if (p.lod) {
          p.lod.visible = !full;
          if (!full) { p.lod.position.set(p.x, 0.19, p.z); p.lod.rotation.y = p.yaw; }
        }
      };
      applyVis();
      // React to nearby officer on foot or emergency vehicle.
      if (p.reactT > 0) {
        p.reactT -= dt;
        const dx = pPos.x - p.x, dz = pPos.z - p.z;
        if (dPlayer < 8) rootLookAt(p, dx, dz);
        p.root.position.set(p.x, 0.19, p.z); p.root.rotation.y = p.yaw;
        applyVis();
        if (full) animateHuman(p.root, dt, 0, p.kind === 'phone' ? 'phone' : p.reactMode || 'idle');
        continue;
      }
      if (pOnFoot && dPlayer < 3.2 && p.state === 'walk') {
        p.reactT = 1.2 + this.rng() * 1.4; p.reactMode = this.rng() < 0.5 ? 'talk' : 'idle';
        const dx = pPos.x - p.x, dz = pPos.z - p.z; rootLookAt(p, dx, dz);
        applyVis();
        continue;
      }
      if (emergency && dPlayer < 18) {
        p.reactT = 1.6; p.reactMode = 'idle';
        const dx = pPos.x - p.x, dz = pPos.z - p.z; rootLookAt(p, dx, dz);
        applyVis();
        continue;
      }

      if (p.state === 'waiting_cross') {
        p.waitT -= dt;
        // Wait for the signal to favor pedestrians (cross traffic stopped), and for nearby traffic to clear.
        let ok = p.waitT <= 0;
        if (ok && p.crossNode) {
          const light = p.crossAxis === 'ns' ? sig.ns : sig.ew;
          if (isSignal(p.crossNode.i, p.crossNode.j) && light !== 'red') ok = false;
        }
        if (ok) {
          // Check for close vehicle in crossing path
          const pathLen = Math.hypot(p.tx - p.x, p.tz - p.z);
          if (pathLen > 0.1) {
            const nx = (p.tx - p.x) / pathLen, nz = (p.tz - p.z) / pathLen;
            for (const car of this.traffic.cars) {
              const cx = car.x - p.x, cz = car.z - p.z;
              const along = cx * nx + cz * nz, side = Math.abs(cx * nz - cz * nx);
              if (along > -2 && along < pathLen + 4 && side < 4.5 && (car.speed || 0) > 1) { ok = false; break; }
            }
          }
        }
        if (!ok) {
          p.root.position.set(p.x, 0.19, p.z);
          rootLookAt(p, p.tx - p.x, p.tz - p.z);
          applyVis();
          if (full) animateHuman(p.root, dt, 0, p.kind === 'phone' ? 'phone' : 'idle');
          continue;
        }
        p.state = 'crossing';
      }

      let moving = true;
      let speed = p.speed;
      if (p.state === 'crossing') speed = p.speed * 1.25;
      // pause behavior for walkers
      if (p.pauseT > 0) { p.pauseT -= dt; moving = false; speed = 0; }
      else if (p.state === 'walk' && this.rng() < dt * 0.02) { p.pauseT = 1.2 + this.rng() * 2.2; }

      if (moving) {
        const dx = p.tx - p.x, dz = p.tz - p.z, d = Math.hypot(dx, dz);
        if (d > 0.001) p.yaw = Math.atan2(dx, dz);
        const step = speed * dt;
        if (step >= d) {
          p.x = p.tx; p.z = p.tz;
          if (p.state === 'crossing') {
            // Arrived across the street: adopt the target block/corner and resume sidewalk loop.
            p.block = p.targetBlock; p.corners = this._blockCorners(p.block); p.corner = p.targetCorner;
            p.state = 'walk'; p.crossAxis = null; p.crossNode = null;
            p._pickNextEdge();
          } else {
            // Reached next corner on the loop.
            p.corner = p._nextCorner;
            p._atCorner();
          }
        } else {
          p.x += (dx / d) * step; p.z += (dz / d) * step;
          p._distTravelled = (p._distTravelled || 0) + step;
        }
      }
      p.root.position.set(p.x, 0.19, p.z); p.root.rotation.y = p.yaw;
      applyVis();
      if (full) {
        const mode = p.state === 'crossing' ? 'walk' : (speed > 0.1 ? (p.kind === 'jogger' ? 'run' : 'walk') : (p.kind === 'phone' ? 'phone' : 'idle'));
        animateHuman(p.root, dt, speed, mode);
      }
    }
  }

  // Find nearby pedestrian for on-foot interaction.
  findNearbyPed(pos, maxD = 3.4) {
    let best = null, bd = maxD;
    for (const p of this.peds) {
      if (['riding', 'boarding'].includes(p.state)) continue;
      const d = Math.hypot(p.x - pos.x, p.z - pos.z);
      if (d < bd) { bd = d; best = p; }
    }
    return best;
  }

  talkTo(ped) {
    if (!ped) return '';
    ped.reactT = 2.8; ped.reactMode = 'talk';
    const lines = [
      `"Good afternoon, officer. It's been quiet around here today."`,
      `"I saw a patrol car circling earlier — everything alright?"`,
      `"The bus should be along any minute. It's usually on time."`,
      `"Traffic on the beltway was backed up this morning. Drive safe out there."`,
      `"Thank you for keeping an eye on the neighborhood, officer."`,
      `"I'm just heading to the store and then catching Route 10 home."`,
      `"There was a fender bender near the intersection yesterday, but it's cleared now."`,
      `"Appreciate you all. Stay safe."`,
    ];
    return `${ped.name}: ${this._pick(lines)}`;
  }

  dispose() {
    for (const b of this.buses) b.root.removeFromParent();
    for (const p of this.peds) {
      p.root.removeFromParent();
      if (p.lod) { p.lod.removeFromParent(); p.lod.geometry?.dispose(); }
    }
    for (const car of this.traffic.cars) {
      if (car.lod) { car.lod.removeFromParent(); car.lod.geometry?.dispose(); delete car.lod; }
    }
    this.buses.length = 0; this.peds.length = 0;
  }
}

function rootLookAt(p, dx, dz) {
  if (Math.abs(dx) + Math.abs(dz) < 0.0001) return;
  p.yaw = Math.atan2(dx, dz);
}

// Patch the pedestrian instance with helper methods without a class declaration per ped.
const pedProto = {
  _pickNextEdge() {
    const c = this.corners[this.corner], n = this.corners[(this.corner + this.dir + 4) % 4];
    this._nextCorner = (this.corner + this.dir + 4) % 4;
    this.tx = n.x; this.tz = n.z;
  },
  _atCorner() {
    const b = this.block, corner = this.corner;
    // Decide whether to cross at the corner (if a crosswalk transition is available).
    const rng = this._rng;
    const canCross = [];
    const bI = b.bx, bJ = b.bz;
    const map = {
      0: [{ ni: bI - 1, nj: bJ, tc: 1, axis: 'ns', node: [bI, bJ], dir: [-1, 0] }, { ni: bI, nj: bJ - 1, tc: 3, axis: 'ew', node: [bI, bJ], dir: [0, -1] }],
      1: [{ ni: bI + 1, nj: bJ, tc: 0, axis: 'ns', node: [bI + 1, bJ], dir: [1, 0] }, { ni: bI, nj: bJ - 1, tc: 2, axis: 'ew', node: [bI + 1, bJ], dir: [0, -1] }],
      2: [{ ni: bI + 1, nj: bJ, tc: 3, axis: 'ns', node: [bI + 1, bJ + 1], dir: [1, 0] }, { ni: bI, nj: bJ + 1, tc: 0, axis: 'ew', node: [bI + 1, bJ + 1], dir: [0, 1] }],
      3: [{ ni: bI - 1, nj: bJ, tc: 2, axis: 'ns', node: [bI, bJ + 1], dir: [-1, 0] }, { ni: bI, nj: bJ + 1, tc: 1, axis: 'ew', node: [bI, bJ + 1], dir: [0, 1] }],
    };
    for (const opt of map[corner]) {
      if (opt.ni < GRID_MIN || opt.ni > GRID_MAX || opt.nj < GRID_MIN || opt.nj > GRID_MAX) continue;
      const nb = this._world.blocks.find(q => q.bx === opt.ni && q.bz === opt.nj);
      if (!nb) continue;
      const nCorners = this._blockCorners(nb);
      canCross.push({ ...opt, block: nb, target: nCorners[opt.tc] });
    }
    // cross more often at signalized intersections, sometimes mid-block at unsignalized corners
    let chosen = null;
    if (canCross.length && rng() < 0.34) chosen = canCross[Math.floor(rng() * canCross.length)];
    if (chosen) {
      this.state = 'waiting_cross';
      this.targetBlock = chosen.block; this.targetCorner = chosen.tc;
      this.tx = chosen.target.x; this.tz = chosen.target.z;
      this.crossAxis = chosen.axis; this.crossNode = { i: chosen.node[0], j: chosen.node[1] };
      this.waitT = 0.4 + rng() * 1.2;
      return;
    }
    this._pickNextEdge();
  },
};

export function attachPedHelpers(ped, ambient) {
  Object.assign(ped, pedProto);
  ped._rng = () => ambient.rng();
  ped._world = ambient.world;
  ped._blockCorners = (b) => ambient._blockCorners(b);
}
