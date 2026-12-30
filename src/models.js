// ---------------------------------------------------------------------------
// Procedural aircraft modelling toolkit — every aircraft is assembled from
// scratch: fuselage lathe + livery map, airfoil-lofted wings, engine nacelles,
// propellers / fans, landing gear, interior and damage-aware sub-assemblies.
// ---------------------------------------------------------------------------
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const FUSELAGE_TEX_CACHE = new Map();
const FAN_TEX_CACHE = new Map();
const CRACK_TEX_CACHE = new Map();
const BLUR_TEX_CACHE = new Map();

function rr(ctx, x, y, w, h, r) {
  const rad = Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

function uvPoint(u, v, W, H) { return [u * W, (1 - v) * H]; }

function sideText(ctx, text, u, v, side, font, color, W, H) {
  ctx.save();
  const [x, y] = uvPoint(u, v, W, H);
  ctx.translate(x, y);
  if (side === 'R') { ctx.rotate(-Math.PI / 2); ctx.textAlign = 'left'; }
  else { ctx.rotate(Math.PI / 2); ctx.textAlign = 'right'; }
  ctx.font = font; ctx.fillStyle = color; ctx.textBaseline = 'middle';
  ctx.fillText(text, 0, 0);
  ctx.restore();
}

/** Paint a full wrap-around livery, windows, doors, cockpit glazing and logos. */
function makeFuselageTexture(cfg) {
  if (FUSELAGE_TEX_CACHE.has(cfg.id)) return FUSELAGE_TEX_CACHE.get(cfg.id);
  const W = 1024, H = 512;
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d');
  const lv = cfg.livery;
  const isCargo = cfg.cargo && !cfg.seats.rows;
  const metal = cfg.livery.metal ?? 0;

  // base upper colour
  x.fillStyle = lv.primary; x.fillRect(0, 0, W, H);
  // subtle vertical shading (top lighter, belly darker)
  const shade = x.createLinearGradient(0, 0, W, 0);
  shade.addColorStop(0.00, 'rgba(0,0,0,0.28)');
  shade.addColorStop(0.12, 'rgba(0,0,0,0.10)');
  shade.addColorStop(0.25, 'rgba(255,255,255,0.06)');
  shade.addColorStop(0.50, 'rgba(255,255,255,0.13)');
  shade.addColorStop(0.75, 'rgba(255,255,255,0.06)');
  shade.addColorStop(0.88, 'rgba(0,0,0,0.10)');
  shade.addColorStop(1.00, 'rgba(0,0,0,0.28)');
  x.fillStyle = shade; x.fillRect(0, 0, W, H);

  // belly
  x.fillStyle = lv.belly;
  x.fillRect(0, 0, W * 0.105, H); x.fillRect(W * 0.895, 0, W * 0.105, H);
  x.fillStyle = 'rgba(0,0,0,0.12)';
  x.fillRect(W * 0.105, 0, W * 0.008, H); x.fillRect(W * 0.887, 0, W * 0.008, H);

  // sweep of cheat-line: wide secondary + thin accent pin-stripe on both flanks
  const bands = [
    [0.128, 0.205, lv.stripe, 0.95],
    [0.211, 0.222, lv.accent, 0.95],
    [0.778, 0.789, lv.accent, 0.95],
    [0.795, 0.872, lv.stripe, 0.95]
  ];
  for (const [a, b, col, al] of bands) {
    x.globalAlpha = al; x.fillStyle = col;
    x.fillRect(a * W, 0, (b - a) * W, H);
  }
  x.globalAlpha = 1;

  // panel seams
  x.strokeStyle = 'rgba(0,0,0,0.18)'; x.lineWidth = 1.2;
  for (let v = 0.15; v < 0.97; v += 0.075) {
    const y = (1 - v) * H;
    x.beginPath(); x.moveTo(0, y); x.lineTo(W, y); x.stroke();
  }
  x.strokeStyle = 'rgba(255,255,255,0.10)';
  for (const v of [0.42, 0.58, 0.74]) {
    const y = (1 - v) * H;
    x.beginPath(); x.moveTo(0, y + 1.5); x.lineTo(W, y + 1.5); x.stroke();
  }

  // ---- cabin windows -----------------------------------------------------
  const rows = cfg.seats.rows;
  if (rows > 0) {
    const small = cfg.radius < 1.2;
    const winW = small ? 20 : 16, winH = small ? 24 : 20;
    for (const u of [0.25, 0.75]) {
      const n = Math.max(6, Math.round(rows * 1.75));
      const v0 = 0.165, v1 = cfg.cargo ? 0.79 : 0.835;
      for (let i = 0; i < n; i++) {
        const v = v0 + (v1 - v0) * (i / (n - 1));
        const [px, py] = uvPoint(u, v, W, H);
        x.fillStyle = 'rgba(15,25,38,0.35)';
        rr(x, px - winW / 2 - 2, py - winH / 2 - 1.5, winW + 4, winH + 4, winH / 2); x.fill();
        const g = x.createLinearGradient(px - winW / 2, py - winH / 2, px + winW / 2, py + winH / 2);
        g.addColorStop(0, '#152b3f'); g.addColorStop(0.45, '#3d6a86'); g.addColorStop(0.65, '#9dc4d8'); g.addColorStop(1, '#16324a');
        x.fillStyle = g;
        rr(x, px - winW / 2, py - winH / 2, winW, winH, winH / 2); x.fill();
        if (i % 4 === 1) { // a few warmly lit cabin windows
          x.fillStyle = 'rgba(255,205,120,0.35)';
          rr(x, px - winW / 2 + 2, py - winH / 2 + 2, winW - 4, winH - 4, winH / 2); x.fill();
        }
      }
    }
  }
  // doors
  x.strokeStyle = 'rgba(0,0,0,0.35)'; x.lineWidth = 2.5;
  const doorV = isCargo ? [0.13, 0.55, 0.90] : [0.135, 0.88];
  for (const v of doorV) for (const u of [0.25, 0.75]) {
    const [px, py] = uvPoint(u, v, W, H);
    const dw = isCargo && v !== 0.135 ? 44 : 28, dh = isCargo && v !== 0.135 ? 125 : 86;
    rr(x, px - dw / 2, py - dh / 2, dw, dh, 7); x.stroke();
    x.strokeStyle = 'rgba(255,255,255,0.25)'; x.lineWidth = 1.2;
    rr(x, px - dw / 2 + 2, py - dh / 2 + 2, dw - 4, dh - 4, 6); x.stroke();
    x.strokeStyle = 'rgba(0,0,0,0.35)'; x.lineWidth = 2.5;
  }

  // ---- logos --------------------------------------------------------------
  const brandFont = `700 ${isCargo ? 36 : 31}px "Arial Narrow", Arial, sans-serif`;
  const brandColor = lv.brandColor || (isCargo ? lv.accent : lv.stripe === '#ffffff' ? lv.accent : lv.stripe);
  for (const [u, side] of [[0.283, 'R'], [0.717, 'L']]) {
    // place the brand towards the rear, clear of the windows on long cabins
    sideText(x, lv.brand, u, isCargo ? 0.84 : 0.878, side, brandFont, brandColor, W, H);
    sideText(x, lv.reg, u, 0.135 + 0.03, side, '700 18px "Arial Narrow", Arial, sans-serif', 'rgba(20,26,34,0.78)', W, H);
  }
  if (isCargo) {
    for (const u of [0.25, 0.75]) {
      const [px, py] = uvPoint(u, 0.67, W, H);
      x.fillStyle = 'rgba(0,0,0,0.12)'; x.fillRect(px - 62, py - 96, 124, 192);
      x.strokeStyle = 'rgba(0,0,0,0.4)'; x.lineWidth = 3; x.strokeRect(px - 62, py - 96, 124, 192);
    }
  }

  // ---- cockpit glazing ----------------------------------------------------
  const glassGrad = () => {
    const g = x.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#0a1420'); g.addColorStop(0.5, lv.glass); g.addColorStop(1, '#2b5670');
    return g;
  };
  const cockpitWindow = (u, v, w, h, rot) => {
    const [px, py] = uvPoint(u, v, W, H);
    x.save(); x.translate(px, py); x.rotate(rot);
    x.fillStyle = 'rgba(8,12,18,0.85)'; rr(x, -w / 2 - 3, -h / 2 - 3, w + 6, h + 6, 6); x.fill();
    x.fillStyle = glassGrad(); rr(x, -w / 2, -h / 2, w, h, 5); x.fill();
    x.strokeStyle = 'rgba(180,225,255,0.35)'; x.lineWidth = 2;
    x.beginPath(); x.moveTo(-w * 0.3, h * 0.15); x.lineTo(w * 0.1, -h * 0.32); x.stroke();
    x.restore();
  };
  // side windows
  cockpitWindow(0.245, 0.088, 44, 24, -0.06);
  cockpitWindow(0.243, 0.118, 30, 21, -0.06);
  cockpitWindow(0.755, 0.088, 44, 24, 0.06);
  cockpitWindow(0.757, 0.118, 30, 21, 0.06);
  // windscreen halves wrapping toward the roof
  cockpitWindow(0.322, 0.074, 74, 25, -0.36);
  cockpitWindow(0.678, 0.074, 74, 25, 0.36);
  cockpitWindow(0.388, 0.060, 46, 20, -0.58);
  cockpitWindow(0.612, 0.060, 46, 20, 0.58);

  // anti-glare nose panel and radome ring
  x.fillStyle = 'rgba(15,20,26,0.65)';
  x.fillRect(W * 0.365, H * 0.962, W * 0.27, H * 0.038);
  x.strokeStyle = 'rgba(0,0,0,0.32)'; x.lineWidth = 2;
  x.beginPath(); x.moveTo(0, H * 0.945); x.lineTo(W, H * 0.945); x.stroke();
  x.beginPath(); x.moveTo(0, H * 0.022); x.lineTo(W, H * 0.022); x.stroke();

  // gentle ambient occlusion at nose & tail
  const ao = x.createLinearGradient(0, 0, 0, H);
  ao.addColorStop(0, 'rgba(0,0,0,0.32)'); ao.addColorStop(0.12, 'rgba(0,0,0,0)');
  ao.addColorStop(0.9, 'rgba(0,0,0,0)'); ao.addColorStop(1, 'rgba(0,0,0,0.22)');
  x.fillStyle = ao; x.fillRect(0, 0, W, H);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  FUSELAGE_TEX_CACHE.set(cfg.id, tex);
  return tex;
}

function makeFanTexture(cfg) {
  const key = cfg.id + cfg.engines.type;
  if (FAN_TEX_CACHE.has(key)) return FAN_TEX_CACHE.get(key);
  const s = 256, c = document.createElement('canvas'); c.width = s; c.height = s;
  const x = c.getContext('2d');
  const acc = cfg.engines.type === 'thruster' ? cfg.livery.accent : cfg.livery.stripe;
  x.fillStyle = '#0b0f14'; x.beginPath(); x.arc(s / 2, s / 2, s / 2, 0, Math.PI * 2); x.fill();
  const n = cfg.engines.blades;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    x.save(); x.translate(s / 2, s / 2); x.rotate(a);
    const g = x.createLinearGradient(28, 0, 120, 0);
    g.addColorStop(0, '#586470'); g.addColorStop(0.55, '#a9b4c0'); g.addColorStop(1, '#d9e0e6');
    x.fillStyle = g;
    x.beginPath(); x.moveTo(26, -5); x.quadraticCurveTo(78, -21, 119, -9); x.lineTo(118, 8); x.quadraticCurveTo(78, -1, 27, 8); x.closePath(); x.fill();
    x.restore();
  }
  // spinner spiral
  x.strokeStyle = acc; x.lineWidth = 7; x.beginPath();
  for (let i = 0; i < 30; i++) { const a = i * 0.23, r = 4 + i * 0.95; const px = s / 2 + Math.cos(a) * r, py = s / 2 + Math.sin(a) * r; i ? x.lineTo(px, py) : x.moveTo(px, py); }
  x.stroke();
  x.fillStyle = '#11161c'; x.beginPath(); x.arc(s / 2, s / 2, 17, 0, Math.PI * 2); x.fill();
  x.strokeStyle = acc; x.lineWidth = 3; x.beginPath(); x.arc(s / 2, s / 2, 22, 0, Math.PI * 2); x.stroke();
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  FAN_TEX_CACHE.set(key, tex); return tex;
}

function makeBlurTexture() {
  if (BLUR_TEX_CACHE.size) return BLUR_TEX_CACHE.get('b');
  const s = 256, c = document.createElement('canvas'); c.width = s; c.height = s;
  const x = c.getContext('2d');
  x.translate(s / 2, s / 2);
  for (let i = 0; i < 80; i++) {
    const a = Math.random() * Math.PI * 2, r0 = 14 + Math.random() * 40, r1 = 100 + Math.random() * 25;
    x.strokeStyle = `rgba(210,220,230,${0.08 + Math.random() * 0.22})`; x.lineWidth = 1 + Math.random() * 2.5;
    x.beginPath(); x.moveTo(Math.cos(a) * r0, Math.sin(a) * r0); x.lineTo(Math.cos(a) * r1, Math.sin(a) * r1); x.stroke();
  }
  const g = x.createRadialGradient(0, 0, 8, 0, 0, 125);
  g.addColorStop(0, 'rgba(15,20,25,0.75)'); g.addColorStop(0.25, 'rgba(120,135,150,0.30)'); g.addColorStop(0.8, 'rgba(190,205,220,0.15)'); g.addColorStop(1, 'rgba(200,210,220,0)');
  x.fillStyle = g; x.beginPath(); x.arc(0, 0, 128, 0, Math.PI * 2); x.fill();
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  BLUR_TEX_CACHE.set('b', tex); return tex;
}

function makeCrackTexture() {
  if (CRACK_TEX_CACHE.size) return CRACK_TEX_CACHE.get('c');
  const s = 256, c = document.createElement('canvas'); c.width = s; c.height = s;
  const x = c.getContext('2d');
  x.clearRect(0, 0, s, s);
  x.strokeStyle = 'rgba(225,238,246,0.9)'; x.lineWidth = 2.4;
  const cx = 128, cy = 128;
  for (let i = 0; i < 11; i++) {
    let a = (i / 11) * Math.PI * 2 + Math.random() * 0.3, px = cx, py = cy, len = 45 + Math.random() * 70;
    x.beginPath(); x.moveTo(px, py);
    for (let k = 0; k < 5; k++) { a += (Math.random() - 0.5) * 0.8; px += Math.cos(a) * len / 5; py += Math.sin(a) * len / 5; x.lineTo(px, py); }
    x.stroke();
  }
  x.lineWidth = 1.2;
  for (let i = 0; i < 9; i++) {
    const a = Math.random() * Math.PI * 2, r = 25 + Math.random() * 60;
    x.beginPath(); x.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r, 12 + Math.random() * 22, a, a + 1.3); x.stroke();
  }
  x.fillStyle = 'rgba(8,12,18,0.45)'; x.beginPath(); x.arc(cx, cy, 34, 0, Math.PI * 2); x.fill();
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  CRACK_TEX_CACHE.set('c', tex); return tex;
}

// ---------------------------------------------------------------------------
// Geometry builders
// ---------------------------------------------------------------------------
function airfoilRing(half) {
  const us = [];
  for (let i = 0; i <= half; i++) us.push(i === 0 ? 0 : 0.9375 * (i / half));
  return { top: us, bottom: [...us].reverse() };
}
function airfoilThickness(u, t) {
  return 5 * t * (0.2969 * Math.sqrt(Math.max(u, 0)) - 0.1260 * u - 0.3516 * u * u + 0.2843 * u * u * u - 0.1015 * u * u * u * u);
}

/**
 * Lofted tapered, swept, dihedral wing. Origin at wing root. Span runs along
 * `side` * X, chord along Z, thickness along Y. Includes optional rounded tip.
 */
export function buildWingGeometry({ span, rootChord, tipChord, sweep = 0, dihedral = 0, thickness = 0.12, side = 1, stations = 9, round = 0.55, camber = 0.02 }) {
  const sw = Math.tan(THREE.MathUtils.degToRad(sweep));
  const di = Math.tan(THREE.MathUtils.degToRad(dihedral));
  const half = 7;
  const { top, bottom } = airfoilRing(half);
  const ringU = [...top, ...bottom]; // 16 points: top LE->TE, bottom TE->LE
  const NR = ringU.length;
  const pos = [], uv = [], idx = [];
  for (let si = 0; si <= stations; si++) {
    const s = si / stations;
    let chordMul = 1;
    if (s > 0.86) { const k = (s - 0.86) / 0.14; chordMul = 1 - round * k * k * 0.55; }
    const chord = THREE.MathUtils.lerp(rootChord, tipChord, s) * chordMul;
    const x = side * span * s;
    const y0 = di * span * s;
    const zLE = -rootChord * 0.32 - sw * span * s;
    for (let ri = 0; ri < NR; ri++) {
      const u = ringU[ri];
      const isTop = ri <= half;
      const th = airfoilThickness(u, thickness) * chord * (isTop ? 1 : -1);
      const y = y0 + camber * Math.sin(Math.PI * u) * chord * 0.6 + th;
      const z = zLE + u * chord;
      pos.push(x, y, z); uv.push(u, s);
    }
  }
  const flip = side < 0;
  for (let si = 0; si < stations; si++) {
    for (let ri = 0; ri < NR; ri++) {
      const a = si * NR + ri, b = si * NR + ((ri + 1) % NR), c = (si + 1) * NR + ri, d = (si + 1) * NR + ((ri + 1) % NR);
      if (!flip) { idx.push(a, b, c, b, d, c); } else { idx.push(a, c, b, b, c, d); }
    }
  }
  // tip cap (fan)
  const tipCenterIdx = pos.length / 3;
  const tipCapChord = tipChord * (1 - round * 0.55);
  const tipY = di * span + camber * 0.2 * tipCapChord;
  const tipZ = -rootChord * 0.32 - sw * span + tipCapChord * 0.42;
  pos.push(side * span, tipY, tipZ); uv.push(0.5, 1);
  const tipStart = stations * NR;
  for (let ri = 0; ri < NR; ri++) {
    const a = tipStart + ri, b = tipStart + ((ri + 1) % NR);
    if (!flip) idx.push(a, b, tipCenterIdx); else idx.push(a, tipCenterIdx, b);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

function latheZ(profile, segments = 24) {
  // profile: [{ y (along axis), r }] ordered front (-Z) to back (+Z)
  const pts = profile.map(p => new THREE.Vector2(Math.max(p.r, 0.0001), p.y));
  const g = new THREE.LatheGeometry(pts, segments);
  g.rotateX(Math.PI / 2);
  return g;
}

function cylBetween(a, b, r0, r1, mat, seg = 8) {
  const dir = new THREE.Vector3().subVectors(b, a);
  const len = dir.length();
  const geo = new THREE.CylinderGeometry(r1, r0, len, seg);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.copy(a).addScaledVector(dir, 0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  return mesh;
}

function colorizeGeometry(geo, color) {
  const c = new THREE.Color(color); const n = geo.attributes.position.count; const arr = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { arr[i * 3] = c.r; arr[i * 3 + 1] = c.g; arr[i * 3 + 2] = c.b; }
  geo.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  return geo;
}
function mergeColored(parts) {
  const geos = parts.map(([geo, color, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1]) => {
    const g = geo.clone();
    g.scale(sx, sy, sz); if (rx) g.rotateX(rx); if (ry) g.rotateY(ry); if (rz) g.rotateZ(rz);
    g.translate(x, y, z);
    colorizeGeometry(g, color);
    return g;
  });
  const merged = mergeGeometries(geos, false);
  merged.computeVertexNormals();
  return merged;
}

// ---------------------------------------------------------------------------
// Main aircraft builder
// ---------------------------------------------------------------------------
export function buildAircraft(cfg) {
  const root = new THREE.Group(); root.name = `aircraft:${cfg.id}`;
  const L = cfg.length, R = cfg.radius, noseFrac = cfg.noseFrac, tailFrac = cfg.tailFrac, rTail = cfg.tailRadius;
  const lv = cfg.livery;
  const metalLevel = cfg.id === 'vintage' ? 0.88 : cfg.id === 'experimental' ? 0.7 : cfg.id === 'cargo' ? 0.55 : 0.38;
  const roughLevel = cfg.id === 'vintage' ? 0.26 : 0.46;

  // ---- materials ----------------------------------------------------------
  const fusTex = makeFuselageTexture(cfg);
  const matFus = new THREE.MeshStandardMaterial({ map: fusTex, color: 0xffffff, metalness: metalLevel, roughness: roughLevel });
  const matWing = new THREE.MeshStandardMaterial({ color: lv.wing, metalness: metalLevel * 0.85, roughness: 0.5 });
  const matFin = new THREE.MeshStandardMaterial({ color: lv.fin, metalness: metalLevel * 0.75, roughness: 0.45 });
  const matAccent = new THREE.MeshStandardMaterial({ color: lv.accent, metalness: 0.35, roughness: 0.42 });
  const matStripe = new THREE.MeshStandardMaterial({ color: lv.stripe, metalness: 0.35, roughness: 0.45 });
  const matEngine = new THREE.MeshStandardMaterial({ color: lv.engine, metalness: 0.68, roughness: 0.3 });
  const matDarkMetal = new THREE.MeshStandardMaterial({ color: 0x232a31, metalness: 0.8, roughness: 0.36 });
  const matMetal = new THREE.MeshStandardMaterial({ color: 0xb8c0c8, metalness: 0.92, roughness: 0.28 });
  const matGlass = new THREE.MeshStandardMaterial({ color: lv.glass, metalness: 0.92, roughness: 0.06, emissive: new THREE.Color(lv.glass).multiplyScalar(0.25) });
  const matRubber = new THREE.MeshStandardMaterial({ color: 0x121417, metalness: 0.0, roughness: 0.92 });
  const matGearMetal = new THREE.MeshStandardMaterial({ color: 0x9aa3ab, metalness: 0.85, roughness: 0.34 });
  const matExhaust = new THREE.MeshStandardMaterial({ color: 0x3a3d40, metalness: 0.85, roughness: 0.45 });
  const matGlow = new THREE.MeshBasicMaterial({ color: cfg.engines.type === 'thruster' ? 0x35e9ff : 0xff8a3c });
  const matInterior = new THREE.MeshStandardMaterial({ color: 0xd8d4c8, roughness: 0.85, metalness: 0.02 });
  const matSeat = new THREE.MeshStandardMaterial({ color: 0x2e4d6b, roughness: 0.85 });
  const matCargo = new THREE.MeshStandardMaterial({ color: 0xb87b3c, roughness: 0.75 });
  const matCargo2 = new THREE.MeshStandardMaterial({ color: 0x5d7f99, roughness: 0.7 });
  const matCarpet = new THREE.MeshStandardMaterial({ color: 0x37404a, roughness: 0.95 });
  const matProp = new THREE.MeshStandardMaterial({ color: 0x15181c, metalness: 0.3, roughness: 0.55 });
  const matBladeTip = new THREE.MeshStandardMaterial({ color: lv.accent, metalness: 0.2, roughness: 0.5 });

  const materials = { matFus, matWing, matFin, matAccent, matGlass, matEngine, matGlow, matInterior };

  // ---- fuselage profile ---------------------------------------------------
  const radiusAt = (s) => {
    let f;
    if (s < noseFrac) { const k = s / noseFrac; f = Math.sin(k * Math.PI * 0.5); }
    else if (s < 1 - tailFrac) { f = 1; }
    else { const k = THREE.MathUtils.clamp((s - (1 - tailFrac)) / tailFrac, 0, 1); f = rTail + (1 - rTail) * Math.pow(Math.max(0, Math.cos(k * Math.PI * 0.5)), 0.85); }
    // gentle width variation along the cabin
    f *= 1 + 0.035 * Math.sin(Math.PI * THREE.MathUtils.clamp((s - noseFrac) / Math.max(0.001, 1 - tailFrac - noseFrac), 0, 1));
    return Math.max(0.015 * R, f * R);
  };
  const tailShiftAt = (z) => {
    if (!cfg.tailUp) return 0;
    const s = THREE.MathUtils.clamp((z + L / 2) / L, 0, 1);
    const k = THREE.MathUtils.smoothstep(s, 0.68, 1.0);
    return cfg.tailUp * R * k;
  };
  const sampleS = [];
  for (let i = 0; i <= 12; i++) sampleS.push((i / 12) * noseFrac);
  for (let i = 1; i <= 18; i++) sampleS.push(noseFrac + ((1 - tailFrac - noseFrac) * i) / 18);
  for (let i = 1; i <= 12; i++) sampleS.push((1 - tailFrac) + (tailFrac * i) / 12);
  const fProfile = sampleS.map(s => ({ y: -L / 2 + s * L, r: radiusAt(s) }));
  const fGeo = new THREE.LatheGeometry(fProfile.map(p => new THREE.Vector2(p.r, p.y)), Math.max(22, Math.round(22 + R * 3)));
  fGeo.rotateX(Math.PI / 2);
  {
    const p = fGeo.attributes.position;
    for (let i = 0; i < p.count; i++) p.setY(i, p.getY(i) + tailShiftAt(p.getZ(i)));
    fGeo.computeVertexNormals();
  }

  // groups
  const fuselageGroup = new THREE.Group(); fuselageGroup.name = 'fuselage';
  root.add(fuselageGroup);
  const body = new THREE.Mesh(fGeo, matFus); body.castShadow = true; body.receiveShadow = true; fuselageGroup.add(body);

  // upper deck hump (classic jumbo)
  if (cfg.hump) {
    const humpGeo = new THREE.SphereGeometry(1, 28, 16);
    const hUV = humpGeo.attributes.uv;
    for (let i = 0; i < hUV.count; i++) hUV.setXY(i, 0.37 + hUV.getX(i) * 0.26, 0.22 + hUV.getY(i) * 0.38);
    const hump = new THREE.Mesh(humpGeo, matFus);
    hump.scale.set(R * 0.8, R * 0.7, L * 0.158);
    hump.position.set(0, R * 0.62, -L / 2 + L * 0.165 + 0.4);
    hump.castShadow = true; fuselageGroup.add(hump);
    // upper deck windows
    const hwGeo = new THREE.BoxGeometry(0.06, 0.32, 0.46);
    for (let i = 0; i < 4; i++) for (const side of [-1, 1]) {
      const w = new THREE.Mesh(hwGeo, matGlass);
      w.position.set(side * R * 0.63, R * 0.86, -L / 2 + L * 0.085 + i * L * 0.034);
      fuselageGroup.add(w);
    }
  }

  // radome seam ring + nose probe for some aircraft
  const seamMat = matDarkMetal;
  const makeRing = (z, r, thick = 0.035) => {
    const t = new THREE.Mesh(new THREE.TorusGeometry(r, thick, 6, 28), seamMat);
    t.position.set(0, tailShiftAt(z), z); fuselageGroup.add(t); return t;
  };

  // cockpit hairline frame + wipers (subtle 3D detail)
  {
    const wiperMat = matDarkMetal;
    const wp = new THREE.Mesh(new THREE.BoxGeometry(R * 0.03, R * 0.04, R * 0.62), wiperMat);
    wp.position.set(-R * 0.42, R * 0.66, -L / 2 + L * noseFrac * 0.62); wp.rotation.set(0.5, 0.35, 0.25); fuselageGroup.add(wp);
    const wp2 = wp.clone(); wp2.position.x = R * 0.42; wp2.rotation.y = -0.35; wp2.rotation.z = -0.25; fuselageGroup.add(wp2);
  }

  // cockpit window crack decal (revealed by damage)
  const crackMat = new THREE.MeshBasicMaterial({ map: makeCrackTexture(), transparent: true, depthWrite: false, opacity: 0.95 });
  const crackR = new THREE.Mesh(new THREE.PlaneGeometry(R * 2.0, R * 1.35), crackMat);
  crackR.position.set(R * 0.97, R * 0.38, -L / 2 + L * noseFrac * 0.66); crackR.rotation.y = Math.PI / 2; crackR.visible = false; fuselageGroup.add(crackR);
  const crackL = crackR.clone(); crackL.position.x = -R * 0.97; crackL.rotation.y = -Math.PI / 2; fuselageGroup.add(crackL);

  // ---- interior (only shown in X-ray inspection) ---------------------------
  const interiorGroup = new THREE.Group(); interiorGroup.visible = false; fuselageGroup.add(interiorGroup);
  let cabinLight = null;
  {
    const deckY = -R * 0.34;
    const cabinLen = cfg.seats.rows > 0 ? Math.min(L * 0.58, cfg.seats.rows * 1.25 + 1.2) : L * 0.56;
    const cabinZ = cfg.seats.rows > 0 ? -L * 0.08 + cabinLen * 0.12 : L * 0.01;
    const floor = new THREE.Mesh(new THREE.BoxGeometry(R * 1.45, 0.1, cabinLen + 1.2), matCarpet);
    floor.position.set(0, deckY, cabinZ); interiorGroup.add(floor);
    // ceiling bins
    for (const side of [-1, 1]) {
      const bin = new THREE.Mesh(new THREE.BoxGeometry(R * 0.42, R * 0.24, cabinLen * 0.9), matInterior);
      bin.position.set(side * R * 0.58, R * 0.5, cabinZ); interiorGroup.add(bin);
    }
    // ceiling light strips
    for (const side of [-1, 1]) {
      const strip = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.04, cabinLen * 0.8), new THREE.MeshBasicMaterial({ color: 0xfff1d2 }));
      strip.position.set(side * R * 0.22, R * 0.63, cabinZ); strip.userData.cabinLightMesh = true; interiorGroup.add(strip);
    }
    if (cfg.seats.rows > 0 && cfg.interior.cols > 0) {
      const rows = cfg.interior.rows, cols = cfg.interior.cols;
      const seatGeo = mergeGeometries([
        new THREE.BoxGeometry(0.46, 0.1, 0.46).translate(0, 0, 0),
        new THREE.BoxGeometry(0.46, 0.55, 0.09).translate(0, 0.31, 0.2)
      ], false);
      const inst = new THREE.InstancedMesh(seatGeo, matSeat, rows * cols);
      const dummy = new THREE.Object3D(); let k = 0;
      const pitch = Math.min(1.18, (cabinLen * 0.86) / Math.max(rows, 1));
      const spacing = (R * 1.12) / Math.max(cols, 1);
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
        const px = (c - (cols - 1) / 2) * spacing + (cols > 4 && c >= cols / 2 ? spacing * 0.22 : 0) - (cols > 4 ? spacing * 0.11 : 0);
        dummy.position.set(px, deckY + 0.3, cabinZ - cabinLen * 0.42 + pitch * (r + 0.6));
        dummy.rotation.set(0, 0, 0); dummy.updateMatrix(); inst.setMatrixAt(k++, dummy.matrix);
      }
      interiorGroup.add(inst);
    }
    if (cfg.interior.cargoZone) {
      const cGeo = mergeGeometries([
        new THREE.BoxGeometry(1.5, 1.15, 1.9).translate(0, 0, 0),
        new THREE.BoxGeometry(1.3, 0.12, 1.7).translate(0, 0.63, 0)
      ], false);
      const n = cfg.seats.rows > 0 ? 6 : 12;
      const startZ = cfg.seats.rows > 0 ? cabinZ + cabinLen * 0.52 : -L * 0.3;
      const gap = cfg.seats.rows > 0 ? 2.0 : 2.7;
      for (let i = 0; i < n; i++) {
        const m = new THREE.Mesh(cGeo, i % 2 ? matCargo : matCargo2);
        m.position.set((i % 2 ? 0.38 : -0.38) * R, cfg.seats.rows > 0 ? deckY + 0.7 : deckY + 1.45, startZ + (i % (n / 2)) * gap);
        m.scale.setScalar(R / 2.7 * 0.95 + 0.15);
        interiorGroup.add(m);
      }
      if (!cfg.seats.rows) { // upper deck cargo row
        for (let i = 0; i < 8; i++) {
          const m = new THREE.Mesh(cGeo, i % 2 ? matCargo2 : matCargo);
          m.position.set(0, R * 0.55, -L * 0.3 + (i % 4) * 2.8);
          m.scale.setScalar(R / 2.7);
          interiorGroup.add(m);
        }
      }
    }
    // cockpit seats / instrument panel
    const panel = new THREE.Mesh(new THREE.BoxGeometry(R * 0.92, R * 0.26, 0.16), new THREE.MeshBasicMaterial({ color: 0x0d2a38 }));
    panel.position.set(0, R * 0.12, -L * 0.36); interiorGroup.add(panel);
    const glowDots = new THREE.Mesh(new THREE.BoxGeometry(R * 0.8, R * 0.1, 0.05), new THREE.MeshBasicMaterial({ color: 0x3fd9ff }));
    glowDots.position.set(0, R * 0.14, -L * 0.36 + 0.11); interiorGroup.add(glowDots);
    for (const side of [-1, 1]) {
      const seat = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.5, 0.25), matSeat);
      seat.position.set(side * R * 0.3, R * 0.02, -L * 0.26); seat.scale.setScalar(Math.max(0.7, R * 0.55)); interiorGroup.add(seat);
    }
    cabinLight = new THREE.PointLight(0xffe2b8, 0, Math.max(9, R * 16), 1.4);
    cabinLight.position.set(0, R * 0.2, cabinZ); interiorGroup.add(cabinLight);
  }

  // ---- wings --------------------------------------------------------------
  const W = cfg.wing;
  const wingComp = { L: null, R: null };
  function buildWingSide(side) {
    const g = new THREE.Group(); g.name = side < 0 ? 'wingL' : 'wingR';
    g.position.set(side * R * 0.86, W.y, W.z);
    // W.span is the full tip-to-tip span; each half-wing runs from the fuselage
    // shoulder to the tip (W.span / 2 from the centreline).
    const wSpan = Math.max(0.5, W.span / 2 - R * 0.86);
    const geo = buildWingGeometry({ span: wSpan, rootChord: W.rootChord, tipChord: W.tipChord, sweep: W.sweep, dihedral: W.dihedral, thickness: W.thickness, side });
    const mesh = new THREE.Mesh(geo, matWing); mesh.castShadow = true; mesh.receiveShadow = true; g.add(mesh);
    // leading-edge / tip accent bands for readability
    if (cfg.id === 'experimental' || cfg.id === 'military') {
      const tipGeo = buildWingGeometry({ span: wSpan * 0.08, rootChord: W.tipChord * 1.06, tipChord: W.tipChord * 1.02, sweep: W.sweep, dihedral: W.dihedral, thickness: W.thickness * 1.01, side });
      const tip = new THREE.Mesh(tipGeo, matAccent);
      tip.position.x = side * wSpan * 0.92;
      const sw = Math.tan(THREE.MathUtils.degToRad(W.sweep)), di = Math.tan(THREE.MathUtils.degToRad(W.dihedral));
      tip.position.z = -sw * wSpan * 0.92;
      tip.position.y = di * wSpan * 0.92;
      if (side < 0) { tip.scale.x = 1; }
      g.add(tip);
    }
    if (W.winglet) {
      const wlSpan = Math.max(1.0, R * (cfg.id === 'airliner' ? 1.55 : cfg.id === 'cargo' ? 1.65 : 1.25));
      const tipX = wSpan;
      const tipZ = -Math.tan(THREE.MathUtils.degToRad(W.sweep)) * tipX;
      const tipY = Math.tan(THREE.MathUtils.degToRad(W.dihedral)) * tipX;
      // buildWingGeometry rises by tan(dihedral) * span, so feed it the
      // horizontal projection (span * cos 78°) for a ~78° upward winglet.
      const wlGeo = buildWingGeometry({ span: wlSpan * Math.cos(THREE.MathUtils.degToRad(78)), rootChord: W.tipChord * 0.92, tipChord: W.tipChord * 0.3, sweep: 36, dihedral: 78, thickness: 0.09, side, stations: 5, round: 0.3 });
      const wl = new THREE.Mesh(wlGeo, matFin);
      wl.position.set(side * tipX * 0.97, tipY - 0.12, tipZ - W.tipChord * 1.05);
      wl.castShadow = true; g.add(wl);
      // wingtip navigation light
      const navMat = new THREE.MeshBasicMaterial({ color: side < 0 ? 0xff3b30 : 0x35ff7a });
      const nav = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 8), navMat);
      nav.position.set(side * (tipX + (side < 0 ? -wlSpan * 0.22 : wlSpan * 0.22)), tipY + wlSpan * 0.9, tipZ - W.tipChord * 0.6); g.add(nav);
    }
    if (W.struts) {
      const rootIn = new THREE.Vector3(side * R * 0.55, -W.y - R * 0.45, W.z + 1.05);
      const wingOut = new THREE.Vector3(side * wSpan * 0.48, Math.tan(THREE.MathUtils.degToRad(W.dihedral)) * wSpan * 0.48 - 0.06, -Math.tan(THREE.MathUtils.degToRad(W.sweep)) * wSpan * 0.48 - W.rootChord * 0.1 - 0.3);
      const strut = cylBetween(rootIn, wingOut, 0.055, 0.045, matWing, 8);
      const strut2 = strut.clone(); strut2.position.z += 0.55; strut2.scale.set(0.85, 0.98, 0.85);
      g.add(strut, strut2);
    }
    // aileron / flap hinge line (dark seam)
    const seam = new THREE.Mesh(new THREE.BoxGeometry(wSpan * 0.46, 0.025, 0.06), matDarkMetal);
    const sx = wSpan * 0.64;
    seam.position.set(side * sx, Math.tan(THREE.MathUtils.degToRad(W.dihedral)) * sx + 0.015, -Math.tan(THREE.MathUtils.degToRad(W.sweep)) * sx + THREE.MathUtils.lerp(W.rootChord, W.tipChord, 0.55) * 0.34);
    seam.rotation.y = side * -THREE.MathUtils.degToRad(W.sweep) * 0.4;
    g.add(seam);
    root.add(g);
    return g;
  }
  wingComp.L = buildWingSide(-1);
  wingComp.R = buildWingSide(1);

  // canard foreplanes (experimental)
  let canardGroup = null;
  if (cfg.canard) {
    canardGroup = new THREE.Group(); canardGroup.position.set(0, R * 0.28, -L * 0.31);
    for (const side of [-1, 1]) {
      const g = buildWingGeometry({ span: R * 2.2, rootChord: R * 1.45, tipChord: R * 0.45, sweep: 28, dihedral: 3, thickness: 0.07, side, stations: 5 });
      const m = new THREE.Mesh(g, matFin); canardGroup.add(m);
    }
    root.add(canardGroup);
  }

  // ---- tail surfaces -------------------------------------------------------
  const T = cfg.tail;
  const finZ = L / 2 - T.finRoot * 1.06;
  const finBaseY = tailShiftAt(finZ) + radiusAt(THREE.MathUtils.clamp((finZ + L / 2) / L, 0, 1)) * 0.82;
  const tailFinGroup = new THREE.Group(); tailFinGroup.name = 'tailFin';
  {
    const finGeo = buildWingGeometry({ span: T.finHeight, rootChord: T.finRoot, tipChord: T.finTip, sweep: T.finSweep, dihedral: 0, thickness: 0.095, side: 1, stations: 8, round: 0.35 });
    finGeo.rotateZ(Math.PI / 2);
    if (T.type === 'twin') {
      for (const side of [-1, 1]) {
        const m = new THREE.Mesh(finGeo, matFin); m.castShadow = true;
        m.position.set(side * R * 0.72, finBaseY, finZ); m.rotation.z = side * -(T.cant || 0.35);
        m.position.y = finBaseY - R * 0.25;
        tailFinGroup.add(m);
        // fin tip accents
        const tip = new THREE.Mesh(new THREE.BoxGeometry(0.1, T.finTip * 0.32, T.finTip * 0.9), matAccent);
        tip.position.set(side * (R * 0.72 + Math.sin(T.cant || 0.35) * T.finHeight * 0.92), finBaseY - R * 0.25 + Math.cos(T.cant || 0.35) * T.finHeight * 0.92, finZ - Math.tan(THREE.MathUtils.degToRad(T.finSweep)) * T.finHeight * 0.92 - T.finTip * 0.1);
        tip.rotation.z = side * -(T.cant || 0.35);
        tailFinGroup.add(tip);
      }
    } else {
      const m = new THREE.Mesh(finGeo, matFin); m.castShadow = true;
      m.position.set(0, finBaseY, finZ); tailFinGroup.add(m);
      // accent fin cap
      const cap = new THREE.Mesh(new THREE.BoxGeometry(0.11, T.finTip * 0.46, T.finTip * 1.05), matAccent);
      cap.position.set(0, finBaseY + T.finHeight * 0.88, finZ - Math.tan(THREE.MathUtils.degToRad(T.finSweep)) * T.finHeight * 0.88 - T.finTip * 0.12);
      tailFinGroup.add(cap);
      // rudder hinge
      const hinge = new THREE.Mesh(new THREE.BoxGeometry(0.045, T.finHeight * 0.82, 0.04), matDarkMetal);
      hinge.position.set(0, finBaseY + T.finHeight * 0.42, finZ - Math.tan(THREE.MathUtils.degToRad(T.finSweep)) * T.finHeight * 0.35 + T.finRoot * 0.33);
      hinge.rotation.x = -THREE.MathUtils.degToRad(T.finSweep) * 0.45;
      tailFinGroup.add(hinge);
    }
    root.add(tailFinGroup);
  }
  let tailStabGroup = new THREE.Group(); tailStabGroup.name = 'tailStab';
  let stabYAbs, stabZ;
  if (T.type === 't-tail') {
    stabYAbs = finBaseY + T.finHeight * 0.9;
    stabZ = finZ - Math.tan(THREE.MathUtils.degToRad(T.finSweep)) * T.finHeight * 0.88 - T.finTip * 0.15;
  } else {
    stabYAbs = tailShiftAt(L * 0.44) + radiusAt(0.95) * 0.32;
    stabZ = L / 2 - T.stabRoot * 0.92;
  }
  tailStabGroup.position.set(0, stabYAbs, stabZ);
  for (const side of [-1, 1]) {
    const sg = buildWingGeometry({ span: T.stabSpan / 2, rootChord: T.stabRoot, tipChord: T.stabTip, sweep: T.stabSweep, dihedral: 0, thickness: 0.085, side, stations: 6 });
    const m = new THREE.Mesh(sg, matWing); m.castShadow = true; tailStabGroup.add(m);
  }
  root.add(tailStabGroup);

  // ---- engines -------------------------------------------------------------
  const E = cfg.engines;
  const engines = [];
  const propellers = [], fans = [];
  const engineR = E.type === 'jet' ? 0.6 * E.size : E.type === 'thruster' ? 0.56 * E.size : 0.56 * E.size;
  const engineLen = E.type === 'jet' ? 3.3 * E.size : E.type === 'thruster' ? 3.0 * E.size : 1.7 * E.size;

  function addEngine(index, x, y, z, side, placement, pylonHeight = 0.5) {
    const g = new THREE.Group(); g.name = `engine${index}`;
    g.position.set(x, y, z);
    const rec = { index, group: g, side, x, y, z, alive: true, type: E.type, radius: engineR, length: engineLen, fan: null, prop: null, blur: null, glow: null, rpm: 0, placement };
    if (E.type === 'prop') {
      // cowling
      const prof = [
        { y: -engineLen * 0.5, r: engineR * 0.42 },
        { y: -engineLen * 0.46, r: engineR * 0.78 },
        { y: -engineLen * 0.32, r: engineR * 0.98 },
        { y: -engineLen * 0.1, r: engineR },
        { y: engineLen * 0.28, r: engineR * 0.94 },
        { y: engineLen * 0.5, r: engineR * 0.5 }
      ];
      const cowlMat = (cfg.id === 'vintage' || placement === 'nose') ? matEngine : matEngine;
      const cowl = new THREE.Mesh(latheZ(prof, 20), cowlMat); cowl.castShadow = true; g.add(cowl);
      // cowl accent band
      const band = new THREE.Mesh(new THREE.TorusGeometry(engineR * 0.97, engineR * 0.055, 6, 24), matAccent);
      band.position.z = -engineLen * 0.24; g.add(band);
      // radial engine cylinders for vintage
      if (cfg.id === 'vintage') {
        for (let i = 0; i < 9; i++) {
          const a = (i / 9) * Math.PI * 2;
          const cyl = new THREE.Mesh(new THREE.CylinderGeometry(engineR * 0.1, engineR * 0.12, engineR * 0.35, 7), matDarkMetal);
          cyl.position.set(Math.cos(a) * engineR * 0.54, Math.sin(a) * engineR * 0.54, -engineLen * 0.38); cyl.rotation.z = a - Math.PI / 2; g.add(cyl);
        }
      }
      // exhaust stubs
      for (const s of [-1, 1]) {
        const ex = new THREE.Mesh(new THREE.CylinderGeometry(engineR * 0.06, engineR * 0.07, engineR * 0.5, 6), matExhaust);
        ex.position.set(s * engineR * 0.97, engineR * 0.18, engineLen * 0.05); ex.rotation.z = s * 0.55; g.add(ex);
      }
      // propeller
      const prop = new THREE.Group(); prop.position.z = -engineLen * 0.5 - engineR * 0.28;
      const spinner = new THREE.Mesh(new THREE.ConeGeometry(engineR * 0.3, engineR * 0.62, 16), matEngine);
      spinner.rotation.x = -Math.PI / 2; spinner.position.z = -engineR * 0.26; prop.add(spinner);
      const blades = new THREE.Group(); prop.add(blades);
      const pRad = engineR * 1.78;
      const bladeGeo = new THREE.BoxGeometry(engineR * 0.19, pRad * 0.97, 0.035);
      const tipGeo = new THREE.BoxGeometry(engineR * 0.195, pRad * 0.11, 0.04);
      for (let i = 0; i < E.blades; i++) {
        const holder = new THREE.Group(); holder.rotation.z = (i / E.blades) * Math.PI * 2;
        const blade = new THREE.Mesh(bladeGeo, matProp); blade.position.y = pRad * 0.5; blade.rotation.y = 0.35; holder.add(blade);
        const tip = new THREE.Mesh(tipGeo, matBladeTip); tip.position.y = pRad * 0.94; tip.rotation.y = 0.35; holder.add(tip);
        blades.add(holder);
      }
      g.add(prop);
      // motion-blur disc
      const blurMat = new THREE.MeshBasicMaterial({ map: makeBlurTexture(), transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide });
      const blur = new THREE.Mesh(new THREE.CircleGeometry(pRad * 1.03, 32), blurMat);
      blur.position.z = -engineLen * 0.5 - engineR * 0.26; blur.rotation.y = Math.PI; g.add(blur);
      rec.prop = blades; rec.blur = blur; rec.spinner = spinner; rec.propRadius = pRad;
      propellers.push(rec);
    } else {
      // jet nacelle & thruster
      const isThr = E.type === 'thruster';
      const prof = [
        { y: -engineLen * 0.5, r: engineR * 0.8 },
        { y: -engineLen * 0.47, r: engineR * 0.97 },
        { y: -engineLen * 0.28, r: engineR * 1.02 },
        { y: engineLen * 0.08, r: engineR * 0.98 },
        { y: engineLen * 0.36, r: engineR * 0.8 },
        { y: engineLen * 0.5, r: engineR * 0.58 }
      ];
      const nacelle = new THREE.Mesh(latheZ(prof, 24), isThr ? matDarkMetal : matEngine); nacelle.castShadow = true; g.add(nacelle);
      const lip = new THREE.Mesh(new THREE.TorusGeometry(engineR * 0.82, engineR * 0.075, 8, 28), matMetal);
      lip.position.z = -engineLen * 0.49; g.add(lip);
      const inner = new THREE.Mesh(new THREE.CylinderGeometry(engineR * 0.78, engineR * 0.72, engineLen * 0.22, 22, 1, true), matExhaust);
      inner.rotation.x = Math.PI / 2; inner.position.z = -engineLen * 0.43; g.add(inner);
      const fanMat = new THREE.MeshStandardMaterial({ map: makeFanTexture(cfg), metalness: 0.62, roughness: 0.3, side: THREE.DoubleSide, emissive: E.type === 'thruster' ? new THREE.Color(0x0c5b70) : new THREE.Color(0x000000) });
      const fan = new THREE.Mesh(new THREE.CircleGeometry(engineR * 0.8, 28), fanMat);
      fan.position.z = -engineLen * 0.37; fan.rotation.y = Math.PI; g.add(fan);
      fans.push(fan);
      // rear nozzle / glow
      const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(engineR * 0.5, engineR * 0.58, engineLen * 0.22, 20, 1, true), matExhaust);
      nozzle.rotation.x = Math.PI / 2; nozzle.position.z = engineLen * 0.53; g.add(nozzle);
      if (isThr) {
        const glowMat = new THREE.MeshBasicMaterial({ color: 0x34e9ff, transparent: true, opacity: 0.9 });
        const glow = new THREE.Mesh(new THREE.CircleGeometry(engineR * 0.47, 24), glowMat);
        glow.position.z = engineLen * 0.635; g.add(glow);
        const ring = new THREE.Mesh(new THREE.TorusGeometry(engineR * 0.93, engineR * 0.035, 6, 28), new THREE.MeshBasicMaterial({ color: 0x34e9ff }));
        ring.position.z = -engineLen * 0.17; g.add(ring);
        g.add(new THREE.PointLight(0x35dfff, 4, 7, 2));
        rec.glow = glow; rec.glowBase = 0.9; rec.ring = ring;
      } else {
        const cone = new THREE.Mesh(new THREE.ConeGeometry(engineR * 0.3, engineLen * 0.22, 16), matExhaust);
        cone.rotation.x = Math.PI / 2; cone.position.z = engineLen * 0.6; g.add(cone);
        // hot core hint
        const coreMat = new THREE.MeshBasicMaterial({ color: 0xff7b2e, transparent: true, opacity: 0.0 });
        const core = new THREE.Mesh(new THREE.CircleGeometry(engineR * 0.27, 18), coreMat);
        core.position.z = engineLen * 0.514; g.add(core);
        rec.glow = core; rec.glowBase = 1.0;
      }
      // accent stripe band on nacelle
      const band = new THREE.Mesh(new THREE.TorusGeometry(engineR * 0.985, engineR * 0.04, 6, 26), matAccent);
      band.position.z = -engineLen * 0.08; g.add(band);
    }
    // pylon (connects top of engine to the wing/fuselage)
    if (pylonHeight > 0.04) {
      const pylonMat = placement === 'wing' ? matWing : matFin;
      const pylon = new THREE.Mesh(new THREE.BoxGeometry(engineR * 0.36, pylonHeight + engineR * 0.4, engineLen * 0.62), pylonMat);
      pylon.position.set(0, engineR * 0.72 + pylonHeight * 0.42, engineLen * 0.08);
      pylon.castShadow = true; g.add(pylon);
    }
    root.add(g);
    engines.push(rec);
    return rec;
  }

  if (E.mount === 'nose') {
    addEngine(0, 0, 0, -L / 2 - engineLen * 0.16, 0, 'nose', 0);
  } else if (E.mount === 'rear') {
    const rz = L * 0.245 + 0.3;
    const rx = R * 0.7 + engineR * 0.55;
    for (let i = 0; i < E.count; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const px = side * rx, py = R * 0.22 + (cfg.blended ? -R * 0.1 : 0);
      // rear engine pylon to fuselage
      addEngine(i, px, py, rz, side, 'rear', 0);
      const strut = new THREE.Mesh(new THREE.BoxGeometry(rx - R * 0.55, engineR * 0.28, engineLen * 0.55), matWing);
      strut.position.set(px - side * (rx - R * 0.55) * 0.5, py, rz + engineLen * 0.05); root.add(strut);
    }
  } else {
    const posList = E.positions && E.positions.length ? E.positions : [0.28];
    let idx = 0;
    for (const frac of posList) {
      for (const side of [-1, 1]) {
        const sx = side * W.span * frac;
        const di = Math.tan(THREE.MathUtils.degToRad(W.dihedral));
        const sw = Math.tan(THREE.MathUtils.degToRad(W.sweep));
        const wy = W.y + di * (sx * side);
        const wz = W.z - sw * (sx * side) - W.rootChord * 0.32;
        const ey = E.type === 'prop' ? wy - engineR * 0.7 : wy - engineR * (cfg.id === 'military' ? 1.25 : 1.05);
        const ez = wz - (E.type === 'prop' ? engineLen * 0.34 : engineLen * 0.22);
        const pylonH = Math.max(0.08, wy - (ey + engineR * 0.75)) - 0.15;
        addEngine(idx, sx, ey, ez, side, 'wing', pylonH);
        idx++;
      }
    }
  }
  // fill in engine count consistency
  engines.forEach((e, i) => { e.index = i; });

  // ---- landing gear --------------------------------------------------------
  const G = cfg.gear;
  const gearGroup = new THREE.Group(); gearGroup.name = 'gear';
  root.add(gearGroup);
  const gearLegs = [], gearContacts = [], gearSpin = [];
  let gearDeploy = 1;

  function makeWheel(radius, width) {
    const spin = new THREE.Group();
    const tire = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, width, 22), matRubber); tire.rotation.z = Math.PI / 2; tire.castShadow = true; spin.add(tire);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.48, radius * 0.48, width * 1.06, 14), matGearMetal); hub.rotation.z = Math.PI / 2; spin.add(hub);
    const hubCap = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.18, radius * 0.18, width * 1.16, 10), matDarkMetal); hubCap.rotation.z = Math.PI / 2; spin.add(hubCap);
    gearSpin.push(spin);
    return spin;
  }
  function makeLeg(x, z, bottomY, wheelR, strutLen, width, kind, bogie = false) {
    const wheelCenterY = bottomY + wheelR;
    const topY = wheelCenterY + strutLen;
    const leg = new THREE.Group(); leg.position.set(x, topY, z);
    const strutR = Math.max(0.055, R * (kind === 'nose' ? 0.045 : 0.06) + wheelR * 0.045);
    const piston = new THREE.Mesh(new THREE.CylinderGeometry(strutR * 0.62, strutR * 0.62, strutLen * 0.96, 10), matMetal);
    piston.position.y = -strutLen * 0.5; leg.add(piston);
    const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(strutR, strutR, strutLen * 0.55, 10), matGearMetal);
    sleeve.position.y = -strutLen * 0.31; leg.add(sleeve);
    // diagonal torque link
    const link = new THREE.Mesh(new THREE.BoxGeometry(strutR * 0.5, strutLen * 0.48, strutR * 0.5), matGearMetal);
    link.position.set(strutR * 0.8, -strutLen * 0.7, strutR * 1.0); link.rotation.x = 0.45; leg.add(link);
    if (bogie && kind === 'main') {
      const half = Math.max(0.65, wheelR * 1.75);
      const bar = new THREE.Mesh(new THREE.BoxGeometry(strutR * 1.6, strutR * 1.2, half * 2 + wheelR * 1.3), matGearMetal);
      bar.position.y = -strutLen; leg.add(bar);
      for (const dz of [-half, half]) {
        const w = makeWheel(wheelR, wheelR * 0.68); w.position.set(0, -strutLen, dz); leg.add(w);
        gearContacts.push({ x, y: bottomY, z: z + dz, kind, legIndex: gearLegs.length, side: Math.sign(x) });
      }
    } else {
      const w = makeWheel(wheelR, wheelR * (kind === 'nose' ? 0.5 : 0.66)); w.position.set(0, -strutLen, 0); leg.add(w);
      gearContacts.push({ x, y: bottomY, z, kind, legIndex: gearLegs.length, side: Math.sign(x) });
    }
    // gear door panel for retractables
    if (G.retract) {
      const door = new THREE.Mesh(new THREE.BoxGeometry(Math.max(0.25, R * 0.3), strutLen * 0.68, 0.055), matWing);
      door.position.set(x >= 0 ? strutR * 2.1 : -strutR * 2.1, -strutLen * 0.35, 0); leg.add(door);
    }
    gearGroup.add(leg);
    gearLegs.push({ group: leg, baseY: topY, kind, x, z, comp: 0 });
  }

  if (G.type === 'floats') {
    // twin pontoons with boat-hull lathes, spreader bars and struts
    const fl = G.floatLength, fr = Math.max(0.42, R * 0.48);
    const bottomY = -G.height;
    for (const side of [-1, 1]) {
      const fx = side * G.mainX;
      const prof = [];
      const n = 14;
      for (let i = 0; i <= n; i++) {
        const s = i / n, y = -fl / 2 + s * fl;
        let r;
        if (s < 0.18) r = fr * (0.08 + 0.92 * Math.pow(Math.sin((s / 0.18) * Math.PI * 0.5), 0.7));
        else if (s < 0.78) r = fr * (0.94 + 0.06 * Math.sin(((s - 0.18) / 0.6) * Math.PI));
        else r = fr * (1 - 0.42 * ((s - 0.78) / 0.22));
        prof.push({ y, r });
      }
      const float = new THREE.Mesh(latheZ(prof, 18), matEngine); float.castShadow = true;
      float.scale.y = 0.82; float.position.set(fx, bottomY + fr * 0.82, G.mainZ + 0.2); gearGroup.add(float);
      const deck = new THREE.Mesh(new THREE.BoxGeometry(fr * 0.85, 0.06, fl * 0.62), matAccent);
      deck.position.set(fx, bottomY + fr * 1.66, G.mainZ + 0.3); gearGroup.add(deck);
      const rudder = new THREE.Mesh(new THREE.BoxGeometry(0.06, fr * 0.9, fl * 0.11), matEngine);
      rudder.position.set(fx, bottomY + fr * 1.9, G.mainZ + fl * 0.43); gearGroup.add(rudder);
      // struts to fuselage
      const topA = new THREE.Vector3(side * R * 0.5, -R * 0.45, G.mainZ - 1.25), botA = new THREE.Vector3(fx, bottomY + fr * 1.25, G.mainZ - 1.1);
      const topB = new THREE.Vector3(side * R * 0.42, -R * 0.3, G.mainZ + 1.8), botB = new THREE.Vector3(fx, bottomY + fr * 1.25, G.mainZ + 1.7);
      gearGroup.add(cylBetween(topA, botA, 0.075, 0.065, matGearMetal, 8));
      gearGroup.add(cylBetween(topB, botB, 0.075, 0.065, matGearMetal, 8));
      const cross = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, G.mainX * 2, 8), matGearMetal);
      cross.rotation.z = Math.PI / 2; cross.position.set(0, bottomY + fr * 1.3, G.mainZ + 0.4); gearGroup.add(cross);
      for (const dz of [-fl * 0.27, fl * 0.24]) gearContacts.push({ x: fx, y: bottomY, z: G.mainZ + 0.2 + dz, kind: 'float', legIndex: side < 0 ? 0 : 1, side });
    }
    gearLegs.push({ group: gearGroup, baseY: 0, kind: 'float', x: 0, z: 0, comp: 0 });
    gearLegs.push({ group: gearGroup, baseY: 0, kind: 'float', x: 0, z: 0, comp: 0 });
  } else if (G.type === 'taildragger') {
    const th = G.spawnPitch;
    const mainBottom = -G.height;
    const tailBottom = mainBottom + (G.tailZ - G.mainZ) * Math.tan(th);
    makeLeg(-G.mainX, G.mainZ, mainBottom, G.wheelRadius, G.strut * 1.35, G.wheelRadius * 0.62, 'main');
    makeLeg(G.mainX, G.mainZ, mainBottom, G.wheelRadius, G.strut * 1.35, G.wheelRadius * 0.62, 'main');
    makeLeg(0, G.tailZ, tailBottom, G.tailWheelRadius, G.strut * 0.55, G.tailWheelRadius * 0.55, 'tail');
  } else {
    const bogie = !!G.bogie;
    makeLeg(-G.mainX, G.mainZ, -G.height, G.wheelRadius, G.strut * 1.5, G.wheelRadius * 0.65, 'main', bogie);
    makeLeg(G.mainX, G.mainZ, -G.height, G.wheelRadius, G.strut * 1.5, G.wheelRadius * 0.65, 'main', bogie);
    makeLeg(0, G.noseZ, -G.height, G.wheelRadius * 0.76, G.strut * 1.25, G.wheelRadius * 0.5, 'nose');
  }

  // nav / beacon lights (unlit material)
  const navL = new THREE.Mesh(new THREE.SphereGeometry(Math.max(0.07, R * 0.055), 8, 8), new THREE.MeshBasicMaterial({ color: 0xff3b30 }));
  const navTipY = W.y + Math.tan(THREE.MathUtils.degToRad(W.dihedral)) * W.span * 0.5 + 0.08;
  const navTipZ = W.z - Math.tan(THREE.MathUtils.degToRad(W.sweep)) * W.span * 0.46;
  navL.position.set(-(W.span * 0.5), navTipY, navTipZ); root.add(navL);
  const navR = new THREE.Mesh(new THREE.SphereGeometry(Math.max(0.07, R * 0.055), 8, 8), new THREE.MeshBasicMaterial({ color: 0x35ff7a }));
  navR.position.set(W.span * 0.5, navTipY, navTipZ); root.add(navR);
  const beacon = new THREE.Mesh(new THREE.SphereGeometry(Math.max(0.08, R * 0.07), 8, 8), new THREE.MeshBasicMaterial({ color: 0xff4a2a }));
  beacon.position.set(0, R + 0.15 + (cfg.tailUp ? R * 0.5 : 0), 0.6); root.add(beacon);

  // ---- component health model ----------------------------------------------
  const components = [
    { id: 'wingL', label: 'Left Wing', type: 'wing', group: wingComp.L, health: 100, maxHealth: 100, side: -1, detachable: true, radius: W.span * 0.22 },
    { id: 'wingR', label: 'Right Wing', type: 'wing', group: wingComp.R, health: 100, maxHealth: 100, side: 1, detachable: true, radius: W.span * 0.22 },
    { id: 'tailFin', label: 'Vertical Stabiliser', type: 'tail', group: tailFinGroup, health: 100, maxHealth: 100, detachable: true, radius: T.finHeight * 0.55 },
    { id: 'tailStab', label: 'Horizontal Stabiliser', type: 'tail', group: tailStabGroup, health: 100, maxHealth: 100, detachable: true, radius: T.stabSpan * 0.45 }
  ];
  for (const e of engines) {
    components.push({ id: `engine${e.index}`, label: engines.length === 1 ? 'Engine' : `Engine ${e.index + 1}`, type: 'engine', group: e.group, health: 100, maxHealth: 100, detachable: true, side: e.side, engine: e, radius: engineLen * 0.5 });
  }
  components.push({ id: 'gear', label: G.type === 'floats' ? 'Pontoons' : 'Landing Gear', type: 'gear', group: gearGroup, health: 100, maxHealth: 100, detachable: true, radius: Math.max(1.2, R * 0.9) });
  const state = {
    root, cfg, materials, fuselageGroup, interiorGroup, wingL: wingComp.L, wingR: wingComp.R, tailFinGroup, tailStabGroup, gearGroup,
    engines, propellers, fans, gearLegs, gearContacts, gearSpin, gearDeploy, components, canardGroup,
    core: { id: 'fuselage', label: 'Fuselage & Cabin', type: 'fuselage', group: fuselageGroup, health: 140, maxHealth: 140, radius: L * 0.32 },
    cockpit: { id: 'cockpit', label: 'Cockpit & Glazing', type: 'cockpit', health: 100, maxHealth: 100, radius: R * 1.2 },
    wings: [wingComp.L, wingComp.R],
    crackMeshes: [crackL, crackR], matCrack: crackMat, matFus, matWing, matFin, matGlow, matGlass, matAccent, matEngine, matInterior,
    navLights: [navL, navR, beacon],
    dims: { L, R, wingSpan: W.span, height: G.height, engineR, engineLen },
    radiusAt, tailShiftAt
  };
  return state;
}

/** Recolour and display state helpers used by the simulation each frame. */
export function setAircraftXray(model, on, focusColor = null) {
  model.interiorGroup.visible = on;
  model.matFus.transparent = on;
  model.matFus.opacity = on ? 0.17 : 1;
  model.matFus.depthWrite = !on;
  model.matWing.transparent = on;
  model.matWing.opacity = on ? 0.35 : 1;
  model.matFin.transparent = on;
  model.matFin.opacity = on ? 0.35 : 1;
  model.matFus.needsUpdate = true; model.matWing.needsUpdate = true; model.matFin.needsUpdate = true;
  if (focusColor) { /* reserved for inspection highlighting */ }
}

export function setCabinLighting(model, colorHex, intensity = 1.6) {
  model.interiorGroup.traverse(o => {
    if (o.userData.cabinLightMesh && o.material) { o.material.color.set(colorHex); }
  });
  model.interiorGroup.traverse(o => { if (o.isPointLight) { o.color.set(colorHex); o.intensity = intensity; } });
}

export function animatePropulsion(model, throttle, dt, windmill = false) {
  for (const e of model.engines) {
    const alive = e.alive;
    const targetRpm = alive ? (0.12 + 0.88 * throttle) : (windmill ? 0.06 : 0);
    e.rpm += (targetRpm - e.rpm) * Math.min(1, dt * 1.8);
    if (e.prop) {
      e.prop.rotation.z += e.rpm * 95 * dt;
      if (e.blur) e.blur.material.opacity = Math.min(0.52, Math.max(0, (e.rpm - 0.16) * 0.75));
    }
    if (e.fan && alive) e.fan.rotation.z += (0.25 + e.rpm * 1.5) * dt * 22;
    if (e.glow) {
      if (e.type === 'thruster') {
        const s = alive ? 0.55 + e.rpm * 0.85 : 0.06;
        e.glow.scale.setScalar(s); e.glow.material.opacity = alive ? Math.min(1, 0.35 + e.rpm) : 0.12;
        if (e.ring) e.ring.visible = alive;
      } else {
        e.glow.material.opacity = alive ? Math.max(0, (e.rpm - 0.55)) * 1.4 * (e.glowBase || 1) : 0;
      }
    }
  }
}

export function resetPropulsion(model) {
  for (const e of model.engines) { e.alive = true; e.rpm = 0; if (e.blur) e.blur.material.opacity = 0; if (e.type === 'thruster' && e.glow) e.glow.visible = true; if (e.ring) e.ring.visible = true; }
}
