// Procedural PBR livery textures for the aircraft (albedo + packed ORM + normal).
import * as THREE from 'three';
import { mulberry32, hash2 } from './noise.js';

const TEX_SIZE = 1024;

export const LIVERIES = {
  arctic: {
    id: 'arctic', name: 'ARCTIC GHOST', desc: 'Low-visibility air superiority grey',
    base: '#8e99a4', camo: ['#aab5bf', '#65717d', '#7e8b97', '#4f5a66'], line: '#202831',
    accent: '#d6e2ec', glass: 0x6d8ea8, env: 1.25, rough: 0.36, metal: 0.72,
  },
  nightfall: {
    id: 'nightfall', name: 'NIGHTFALL', desc: 'Radar-absorbent charcoal composite',
    base: '#252a32', camo: ['#343b45', '#171b21', '#2b323c', '#3f4650'], line: '#04060a',
    accent: '#9fb2c6', glass: 0x4e6478, env: 1.35, rough: 0.33, metal: 0.78,
  },
  sunset: {
    id: 'sunset', name: 'DESERT AGGRESSOR', desc: 'Sunset splinter camouflage',
    base: '#9a7558', camo: ['#b8906b', '#5e4a3d', '#7c5f4a', '#d0a77e', '#44403f'], line: '#251c17',
    accent: '#ffb26b', glass: 0x8c6f55, env: 1.2, rough: 0.4, metal: 0.62,
  },
  titanium: {
    id: 'titanium', name: 'BARE TITANIUM', desc: 'Unpainted high-altitude interceptor',
    base: '#9aa1a8', camo: ['#bcc3c9', '#6d767f', '#929aa2', '#555e67'], line: '#313940',
    accent: '#eef3f7', glass: 0x738798, env: 1.55, rough: 0.25, metal: 0.9,
  },
};

function makeCanvas(w, h = w) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return c;
}

function hexToRgb(hex) {
  const n = parseInt(hex.replace('#', ''), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function hexToRgba(hex, a) {
  const [r, g, b] = hexToRgb(hex);
  return `rgba(${r},${g},${b},${a})`;
}

function mixHex(a, b, t) {
  const A = hexToRgb(a), B = hexToRgb(b);
  const c = A.map((v, i) => Math.round(v + (B[i] - v) * t));
  return `rgb(${c[0]},${c[1]},${c[2]})`;
}

function splinterPath(ctx, rng, cx, cy, r, S) {
  // Angular splinter polygon; drawn with wrap so the texture tiles cleanly.
  const n = 4 + Math.floor(rng() * 4);
  const pts = [];
  const rot = rng() * Math.PI * 2;
  for (let i = 0; i < n; i++) {
    const a = rot + (i / n) * Math.PI * 2 + (rng() - 0.5) * 0.7;
    const rr = r * (0.45 + rng() * 0.75);
    let x = cx + Math.cos(a) * rr * (1.0 + rng() * 0.8);
    let y = cy + Math.sin(a) * rr * (0.55 + rng() * 0.5);
    pts.push([x, y]);
  }
  for (let ox = -S; ox <= S; ox += S) {
    for (let oy = -S; oy <= S; oy += S) {
      ctx.beginPath();
      pts.forEach(([x, y], i) => (i ? ctx.lineTo(x + ox, y + oy) : ctx.moveTo(x + ox, y + oy)));
      ctx.closePath();
      ctx.fill();
    }
  }
}

function drawCamo(ctx, livery, rng) {
  const S = TEX_SIZE;
  ctx.fillStyle = livery.base;
  ctx.fillRect(0, 0, S, S);
  // Broad soft mottling underneath the hard-edged splinters.
  for (let i = 0; i < 46; i++) {
    const x = rng() * S, y = rng() * S, r = 80 + rng() * 230;
    const col = livery.camo[Math.floor(rng() * livery.camo.length)];
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, hexToRgba(col, 0.35 + rng() * 0.25));
    g.addColorStop(1, hexToRgba(col, 0));
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  // Hard angular splinter camouflage patches.
  let count = livery.id === 'titanium' ? 16 : 26;
  for (let i = 0; i < count; i++) {
    const col = livery.camo[Math.floor(rng() * livery.camo.length)];
    ctx.fillStyle = hexToRgba(col, 0.62 + rng() * 0.3);
    splinterPath(ctx, rng, rng() * S, rng() * S, 90 + rng() * 170, S);
  }
  // Secondary sharper splinters
  for (let i = 0; i < 18; i++) {
    const col = livery.camo[Math.floor(rng() * livery.camo.length)];
    ctx.fillStyle = hexToRgba(col, 0.45 + rng() * 0.3);
    splinterPath(ctx, rng, rng() * S, rng() * S, 35 + rng() * 60, S);
  }
  // Fine grain
  for (let i = 0; i < 9000; i++) {
    const x = rng() * S, y = rng() * S, w = 1 + rng() * 2.5;
    ctx.fillStyle = rng() > 0.5 ? 'rgba(255,255,255,0.035)' : 'rgba(0,0,0,0.05)';
    ctx.fillRect(x, y, w, w);
  }
}

const V_LINES = [0.065, 0.19, 0.335, 0.47, 0.615, 0.77, 0.92];
const H_LINES = [0.085, 0.22, 0.36, 0.5, 0.66, 0.81, 0.945];

function drawPanels(ctx, livery, rng, mode = 'albedo') {
  const S = TEX_SIZE;
  const isAlbedo = mode === 'albedo';
  ctx.lineCap = 'round';
  const lineCol = isAlbedo ? 'rgba(12,16,22,0.62)' : 'rgba(70,70,70,1)';
  const hiCol = isAlbedo ? 'rgba(255,255,255,0.10)' : 'rgba(110,110,110,1)';
  const rivetCol = isAlbedo ? 'rgba(6,9,13,0.5)' : 'rgba(150,150,150,1)';

  const segLine = (x1, y1, x2, y2, width = 2.2) => {
    ctx.strokeStyle = lineCol; ctx.lineWidth = width;
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    ctx.strokeStyle = hiCol; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(x1 + 2, y1 + 2); ctx.lineTo(x2 + 2, y2 + 2); ctx.stroke();
    // rivets
    const len = Math.hypot(x2 - x1, y2 - y1);
    const n = Math.floor(len / 17);
    ctx.fillStyle = rivetCol;
    for (let i = 1; i < n; i++) {
      const t = i / n;
      ctx.beginPath(); ctx.arc(x1 + (x2 - x1) * t, y1 + (y2 - y1) * t, 1.25, 0, 6.3); ctx.fill();
    }
  };

  for (const xf of V_LINES) {
    const x = xf * S;
    let y = 0;
    while (y < S) {
      const end = Math.min(S, y + S * (0.1 + rng() * 0.28));
      if (rng() > 0.14) segLine(x, y + 2, x + (rng() - 0.5) * 2, end - 2);
      y = end;
    }
  }
  for (const yf of H_LINES) {
    const y = yf * S;
    let x = 0;
    while (x < S) {
      const end = Math.min(S, x + S * (0.09 + rng() * 0.3));
      if (rng() > 0.14) segLine(x + 2, y, end - 2, y + (rng() - 0.5) * 2);
      x = end;
    }
  }

  // Maintenance hatches and access panels
  const hatches = [
    [0.075, 0.255, 0.095, 0.07], [0.21, 0.385, 0.105, 0.055], [0.35, 0.16, 0.1, 0.06],
    [0.63, 0.24, 0.11, 0.085], [0.8, 0.53, 0.1, 0.065], [0.49, 0.84, 0.11, 0.065],
    [0.075, 0.69, 0.09, 0.07], [0.35, 0.68, 0.09, 0.06], [0.795, 0.83, 0.09, 0.09],
  ];
  for (const [hx, hy, hw, hh] of hatches) {
    const x = hx * S, y = hy * S, w = hw * S, h = hh * S;
    ctx.strokeStyle = lineCol; ctx.lineWidth = 2.4;
    ctx.strokeRect(x, y, w, h);
    ctx.strokeStyle = hiCol; ctx.lineWidth = 1; ctx.strokeRect(x + 2, y + 2, w, h);
    // quarter-turn fasteners
    ctx.fillStyle = rivetCol;
    for (const [px, py] of [[x + 8, y + 8], [x + w - 8, y + 8], [x + 8, y + h - 8], [x + w - 8, y + h - 8]]) {
      ctx.beginPath(); ctx.arc(px, py, 3, 0, 6.3); ctx.fill();
      if (isAlbedo) { ctx.strokeStyle = 'rgba(210,220,230,0.35)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(px - 2, py); ctx.lineTo(px + 2, py); ctx.stroke(); }
    }
    // vent louvres on some hatches
    if (rng() > 0.45) {
      for (let k = 0; k < 4; k++) {
        ctx.strokeStyle = isAlbedo ? 'rgba(8,10,14,0.5)' : 'rgba(100,100,100,1)'; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.moveTo(x + w * 0.2, y + h * 0.3 + k * 6); ctx.lineTo(x + w * 0.8, y + h * 0.3 + k * 6); ctx.stroke();
      }
    }
  }

  // Circular access ports / fuel caps
  for (const [fx, fy] of [[0.3, 0.59], [0.7, 0.46], [0.52, 0.12], [0.88, 0.36]]) {
    ctx.strokeStyle = lineCol; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(fx * S + 18, fy * S + 14, 17, 0, 6.3); ctx.stroke();
    ctx.fillStyle = rivetCol;
    for (let k = 0; k < 6; k++) { const a = (k / 6) * 6.283; ctx.beginPath(); ctx.arc(fx * S + 18 + Math.cos(a) * 11, fy * S + 14 + Math.sin(a) * 11, 1.5, 0, 6.3); ctx.fill(); }
  }

  if (!isAlbedo) return;

  // Weathering: exhaust streaks and oil stains near seams
  for (let i = 0; i < 26; i++) {
    const x = rng() * S, y = rng() * S;
    const g = ctx.createLinearGradient(x, y, x + (rng() - 0.5) * 30, y + 90 + rng() * 150);
    g.addColorStop(0, 'rgba(6,9,12,0.22)'); g.addColorStop(1, 'rgba(6,9,12,0)');
    ctx.fillStyle = g; ctx.fillRect(x - 14, y, 28, 240);
  }
  // Stencils and low-visibility markings
  ctx.save();
  ctx.fillStyle = hexToRgba(livery.line, 0.72);
  ctx.font = '700 21px "Arial Narrow", Arial, sans-serif';
  ctx.fillText('NO STEP', 0.085 * S, 0.445 * S);
  ctx.fillText('NO STEP', 0.64 * S, 0.365 * S);
  ctx.font = '700 15px Arial, sans-serif';
  ctx.fillText('DANGER — INTAKE', 0.21 * S, 0.245 * S);
  ctx.fillText('RESCUE', 0.365 * S, 0.895 * S);
  ctx.fillText('XF-47 // USAF 047', 0.655 * S, 0.93 * S);
  ctx.fillText('HYD ACCESS', 0.08 * S, 0.655 * S);
  // Low-vis roundel / stealth chevron
  const rx = 0.58 * S, ry = 0.085 * S;
  ctx.strokeStyle = hexToRgba(livery.roundel || livery.accent, 0.68); ctx.lineWidth = 6;
  ctx.beginPath(); ctx.arc(rx, ry, 34, 0, 6.3); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(rx, ry - 34); ctx.lineTo(rx - 24, ry + 18); ctx.lineTo(rx, ry + 7); ctx.lineTo(rx + 24, ry + 18); ctx.closePath();
  ctx.fillStyle = hexToRgba(livery.roundel || livery.accent, 0.68); ctx.fill();
  // small arrow stencils
  ctx.strokeStyle = hexToRgba(livery.line, 0.6); ctx.lineWidth = 3;
  for (let k = 0; k < 3; k++) {
    const ax = 0.46 * S + k * 14, ay = 0.59 * S;
    ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(ax + 10, ay + 8); ctx.lineTo(ax, ay + 16); ctx.stroke();
  }
  ctx.restore();

  // Faint edge wear along panel lines
  for (let i = 0; i < 90; i++) {
    const x = rng() * S, y = rng() * S;
    ctx.fillStyle = `rgba(220,226,232,${0.04 + rng() * 0.08})`;
    ctx.fillRect(x, y, 8 + rng() * 22, 1.5);
  }
}

function drawOrm(livery, rng) {
  const S = TEX_SIZE;
  const c = makeCanvas(S);
  const ctx = c.getContext('2d');
  // G = roughness, B = metalness, R = occlusion
  const baseRough = Math.round(livery.rough * 255);
  const baseMetal = Math.round(livery.metal * 255);
  ctx.fillStyle = `rgb(255,${baseRough},${baseMetal})`;
  ctx.fillRect(0, 0, S, S);
  const cols = livery.camo;
  for (let i = 0; i < 24; i++) {
    const col = cols[Math.floor(rng() * cols.length)];
    const v = parseInt(col.slice(1, 3), 16) / 255;
    const rough = Math.round(clamp01(livery.rough + (v - 0.5) * 0.22) * 255);
    const metal = Math.round(clamp01(livery.metal + (0.5 - v) * 0.14) * 255);
    ctx.fillStyle = `rgba(255,${rough},${metal},0.7)`;
    splinterPath(ctx, rng, rng() * S, rng() * S, 80 + rng() * 160, S);
  }
  // Panel grooves are rougher / less metallic
  const oldRough = livery.rough, oldMetal = livery.metal;
  // Draw line work with custom ORM tones
  ctx.save();
  for (const xf of V_LINES) {
    let y = 0; const x = xf * S;
    while (y < S) { const end = Math.min(S, y + S * (0.1 + rng() * 0.28)); if (rng() > 0.14) { ctx.strokeStyle = 'rgb(235,175,150)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, y + 2); ctx.lineTo(x, end - 2); ctx.stroke(); ctx.fillStyle = 'rgb(240,195,165)'; for (let k = 1; k < 12; k++) { ctx.beginPath(); ctx.arc(x, y + (end - y) * k / 12, 2, 0, 6.3); ctx.fill(); } } y = end; }
  }
  for (const yf of H_LINES) {
    let x = 0; const y = yf * S;
    while (x < S) { const end = Math.min(S, x + S * (0.09 + rng() * 0.3)); if (rng() > 0.14) { ctx.strokeStyle = 'rgb(235,175,150)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x + 2, y); ctx.lineTo(end - 2, y); ctx.stroke(); ctx.fillStyle = 'rgb(240,195,165)'; for (let k = 1; k < 12; k++) { ctx.beginPath(); ctx.arc(x + (end - x) * k / 12, y, 2, 0, 6.3); ctx.fill(); } } x = end; }
  }
  ctx.restore();
  // fine noise
  const img = ctx.getImageData(0, 0, S, S);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const n = (rng() - 0.5) * 14;
    d[i] = 255;
    d[i + 1] = Math.max(0, Math.min(255, d[i + 1] + n));
    d[i + 2] = Math.max(0, Math.min(255, d[i + 2] + n * 0.6));
  }
  ctx.putImageData(img, 0, 0);
  void oldRough; void oldMetal;
  return c;
}
const clamp01 = (v) => Math.min(1, Math.max(0, v));

function drawHeight(livery, rng) {
  const S = TEX_SIZE;
  const c = makeCanvas(S);
  const ctx = c.getContext('2d');
  ctx.fillStyle = 'rgb(128,128,128)';
  ctx.fillRect(0, 0, S, S);
  // subtle composite weave
  for (let i = 0; i < 4000; i++) {
    ctx.fillStyle = rng() > 0.5 ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)';
    ctx.fillRect(rng() * S, rng() * S, 2 + rng() * 5, 1.5);
  }
  // recessed panel seams
  for (const xf of V_LINES) {
    const x = xf * S;
    ctx.strokeStyle = 'rgb(42,42,42)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, S); ctx.stroke();
    ctx.fillStyle = 'rgb(195,195,195)';
    for (let y = 8; y < S; y += 17) { ctx.beginPath(); ctx.arc(x + 9, y, 2.2, 0, 6.3); ctx.fill(); }
  }
  for (const yf of H_LINES) {
    const y = yf * S;
    ctx.strokeStyle = 'rgb(42,42,42)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(S, y); ctx.stroke();
    ctx.fillStyle = 'rgb(195,195,195)';
    for (let x = 8; x < S; x += 17) { ctx.beginPath(); ctx.arc(x, y + 9, 2.2, 0, 6.3); ctx.fill(); }
  }
  const hatches = [
    [0.075, 0.255, 0.095, 0.07], [0.21, 0.385, 0.105, 0.055], [0.35, 0.16, 0.1, 0.06],
    [0.63, 0.24, 0.11, 0.085], [0.8, 0.53, 0.1, 0.065], [0.49, 0.84, 0.11, 0.065],
  ];
  for (const [hx, hy, hw, hh] of hatches) {
    ctx.strokeStyle = 'rgb(50,50,50)'; ctx.lineWidth = 3;
    ctx.strokeRect(hx * S, hy * S, hw * S, hh * S);
    ctx.fillStyle = 'rgb(210,210,210)';
    for (const [px, py] of [[hx * S + 8, hy * S + 8], [(hx + hw) * S - 8, hy * S + 8], [hx * S + 8, (hy + hh) * S - 8], [(hx + hw) * S - 8, (hy + hh) * S - 8]]) {
      ctx.beginPath(); ctx.arc(px, py, 3.2, 0, 6.3); ctx.fill();
    }
  }
  void livery;
  return c;
}

function heightToNormal(heightCanvas, strength = 2.2) {
  const S = heightCanvas.width;
  const src = heightCanvas.getContext('2d').getImageData(0, 0, S, S).data;
  const out = makeCanvas(S);
  const octx = out.getContext('2d');
  const img = octx.createImageData(S, S);
  const d = img.data;
  const H = (x, y) => {
    x = (x + S) % S; y = (y + S) % S;
    return src[(y * S + x) * 4] / 255;
  };
  for (let y = 0; y < S; y++) {
    for (let x = 0; x < S; x++) {
      const dx = (H(x - 1, y) - H(x + 1, y)) * strength;
      const dy = (H(x, y + 1) - H(x, y - 1)) * strength; // canvas y down → flip for OpenGL-style tangents
      const dz = 1;
      const inv = 1 / Math.hypot(dx, dy, dz);
      const i = (y * S + x) * 4;
      d[i] = Math.round((dx * inv * 0.5 + 0.5) * 255);
      d[i + 1] = Math.round((dy * inv * 0.5 + 0.5) * 255);
      d[i + 2] = Math.round((dz * inv * 0.5 + 0.5) * 255);
      d[i + 3] = 255;
    }
  }
  octx.putImageData(img, 0, 0);
  return out;
}

const texCache = new Map();

export function getLiveryTextures(liveryId) {
  const livery = LIVERIES[liveryId] || LIVERIES.arctic;
  if (texCache.has(livery.id)) return texCache.get(livery.id);
  const S = TEX_SIZE;
  const seed = [...livery.id].reduce((a, ch) => a * 31 + ch.charCodeAt(0), 7) >>> 0;
  const rng = mulberry32(seed);

  // ALBEDO
  const albedo = makeCanvas(S);
  const actx = albedo.getContext('2d');
  drawCamo(actx, livery, rng);
  drawPanels(actx, livery, rng, 'albedo');
  const map = new THREE.CanvasTexture(albedo);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.anisotropy = 8;

  // ORM
  const ormCanvas = drawOrm(livery, rng);
  const orm = new THREE.CanvasTexture(ormCanvas);
  orm.colorSpace = THREE.NoColorSpace;
  orm.wrapS = orm.wrapT = THREE.RepeatWrapping;
  orm.anisotropy = 4;

  // NORMAL
  const rngN = mulberry32(seed ^ 0x9e3779b9);
  const height = drawHeight(livery, rngN);
  const normalCanvas = heightToNormal(height, 2.1);
  const normalMap = new THREE.CanvasTexture(normalCanvas);
  normalMap.colorSpace = THREE.NoColorSpace;
  normalMap.wrapS = normalMap.wrapT = THREE.RepeatWrapping;
  normalMap.anisotropy = 4;

  const set = { map, orm, normalMap };
  texCache.set(livery.id, set);
  return set;
}

// Soft radial glow sprite shared by nav lights, flares and engine bloom.
let glowTex = null;
export function getGlowTexture() {
  if (glowTex) return glowTex;
  const c = makeCanvas(128);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.18, 'rgba(255,255,255,0.85)');
  g.addColorStop(0.45, 'rgba(255,255,255,0.28)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 128, 128);
  glowTex = new THREE.CanvasTexture(c);
  glowTex.colorSpace = THREE.SRGBColorSpace;
  return glowTex;
}

export function drawCockpitMfd(ctx, W, H, tel) {
  // Multi-function display texture (radar + attitude + engine/status)
  ctx.fillStyle = '#031012'; ctx.fillRect(0, 0, W, H);
  const phosphor = '#7df3dc';
  const dim = 'rgba(125,243,220,0.35)';
  ctx.strokeStyle = dim; ctx.lineWidth = 2; ctx.strokeRect(3, 3, W - 6, H - 6);
  // split panels
  const pw = W / 3;
  for (let i = 1; i < 3; i++) { ctx.beginPath(); ctx.moveTo(i * pw, 8); ctx.lineTo(i * pw, H - 8); ctx.stroke(); }

  // LEFT: radar sweep
  const cx = pw * 0.5, cy = H * 0.55, R = H * 0.36;
  ctx.strokeStyle = 'rgba(125,243,220,0.45)'; ctx.lineWidth = 1.5;
  for (let r = 1; r <= 3; r++) { ctx.beginPath(); ctx.arc(cx, cy, (R * r) / 3, Math.PI, 2 * Math.PI); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(cx - R, cy); ctx.lineTo(cx + R, cy); ctx.stroke();
  const sweep = (tel.time || 0) * 1.8;
  for (let k = 0; k < 7; k++) {
    const a = Math.PI + ((sweep - k * 0.12) % Math.PI);
    ctx.strokeStyle = `rgba(125,243,220,${0.75 - k * 0.1})`; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R); ctx.stroke();
  }
  ctx.fillStyle = '#ffb24a';
  ctx.beginPath(); ctx.arc(cx + R * 0.45, cy - R * 0.35, 3, 0, 6.3); ctx.fill();
  ctx.beginPath(); ctx.arc(cx - R * 0.3, cy - R * 0.55, 2.5, 0, 6.3); ctx.fill();
  ctx.fillStyle = phosphor; ctx.font = '700 12px monospace'; ctx.fillText('RDR', 12, 20);

  // CENTER: horizon
  const hx = pw * 1.5, hy = H * 0.52;
  ctx.save(); ctx.beginPath(); ctx.rect(pw + 6, 8, pw - 12, H - 16); ctx.clip();
  ctx.translate(hx, hy); ctx.rotate(-(tel.roll || 0) * 0.5);
  const pitchOff = (tel.pitch || 0) * 36;
  ctx.strokeStyle = phosphor; ctx.lineWidth = 2;
  for (let k = -4; k <= 4; k++) {
    const y = k * 16 + pitchOff;
    if (k === 0) { ctx.beginPath(); ctx.moveTo(-pw * 0.42, 0); ctx.lineTo(-14, 0); ctx.moveTo(14, 0); ctx.lineTo(pw * 0.42, 0); ctx.stroke(); continue; }
    ctx.globalAlpha = 0.55; ctx.beginPath(); ctx.moveTo(-24, y); ctx.lineTo(24, y); ctx.stroke();
  }
  ctx.restore();
  ctx.fillStyle = '#ffb24a'; ctx.beginPath(); ctx.moveTo(hx, hy - 5); ctx.lineTo(hx - 6, hy + 6); ctx.lineTo(hx + 6, hy + 6); ctx.closePath(); ctx.fill();
  ctx.fillStyle = phosphor; ctx.font = '700 12px monospace'; ctx.fillText('ATT', pw + 12, 20);

  // RIGHT: engine bars + numbers
  const x0 = pw * 2 + 14;
  ctx.fillStyle = phosphor; ctx.font = '700 12px monospace'; ctx.fillText('ENG', x0, 20);
  const thr = clamp01(tel.throttle || 0);
  for (let i = 0; i < 2; i++) {
    const bx = x0 + 8 + i * 26, bh = H - 58;
    ctx.strokeStyle = dim; ctx.lineWidth = 2; ctx.strokeRect(bx, 32, 16, bh);
    const segs = Math.round(thr * 10);
    for (let s = 0; s < segs; s++) {
      ctx.fillStyle = thr > 0.82 ? '#ffb24a' : phosphor;
      ctx.fillRect(bx + 3, 32 + bh - 4 - s * (bh / 10), 10, bh / 10 - 3);
    }
    ctx.fillStyle = dim; ctx.font = '10px monospace'; ctx.fillText('AB', bx + 2, H - 10);
  }
  ctx.fillStyle = phosphor; ctx.font = '700 16px monospace';
  ctx.fillText(`${Math.round(tel.speedKt || 0)}`, x0 + 62, 52);
  ctx.font = '10px monospace'; ctx.fillStyle = dim; ctx.fillText('KT', x0 + 64, 66);
  ctx.fillStyle = phosphor; ctx.font = '700 14px monospace';
  ctx.fillText(`${Math.round(tel.altFt || 0)}`, x0 + 62, 94);
  ctx.fillStyle = dim; ctx.font = '10px monospace'; ctx.fillText('ALT FT', x0 + 64, 107);
  ctx.fillStyle = (tel.ab ? '#ffb24a' : dim); ctx.font = '700 12px monospace'; ctx.fillText(tel.ab ? 'AFTERBURNER' : 'MIL POWER', x0 + 4, H - 26);
}

export function drawHudGlass(ctx, W, H, tel) {
  ctx.clearRect(0, 0, W, H);
  const c = 'rgba(120,255,225,0.95)';
  ctx.strokeStyle = c; ctx.fillStyle = c; ctx.lineWidth = 2.2;
  // center reticle
  ctx.beginPath(); ctx.arc(W / 2, H / 2, 12, 0, 6.3); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(W / 2 - 28, H / 2); ctx.lineTo(W / 2 - 14, H / 2); ctx.moveTo(W / 2 + 14, H / 2); ctx.lineTo(W / 2 + 28, H / 2); ctx.moveTo(W / 2, H / 2 - 28); ctx.lineTo(W / 2, H / 2 - 14); ctx.stroke();
  // speed and altitude boxes
  ctx.font = '700 18px "Share Tech Mono", monospace';
  ctx.fillText(`${Math.round(tel.speedKt || 0)}`, 14, H / 2 - 16);
  ctx.fillText(`${Math.round(tel.altFt || 0)}`, W - 82, H / 2 - 16);
  ctx.font = '10px "Share Tech Mono", monospace';
  ctx.fillText('SPD', 14, H / 2 + 2); ctx.fillText('ALT', W - 82, H / 2 + 2);
  // heading tape
  ctx.font = '700 13px "Share Tech Mono", monospace';
  const hdg = Math.round(tel.heading || 0).toString().padStart(3, '0');
  ctx.fillText(`HDG ${hdg}`, W / 2 - 32, 18);
  // artificial horizon line
  const bank = (tel.roll || 0) * 0.45;
  const pitch = (tel.pitch || 0) * 40;
  ctx.save(); ctx.beginPath(); ctx.rect(34, 24, W - 68, H - 48); ctx.clip();
  ctx.translate(W / 2, H / 2); ctx.rotate(-bank);
  ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(-70, pitch); ctx.lineTo(-26, pitch); ctx.moveTo(26, pitch); ctx.lineTo(70, pitch); ctx.stroke();
  for (let k = -2; k <= 2; k++) { if (!k) continue; const y = pitch + k * 17; ctx.globalAlpha = 0.6; ctx.beginPath(); ctx.moveTo(-22, y); ctx.lineTo(22, y); ctx.stroke(); }
  ctx.restore();
  // throttle tape
  ctx.globalAlpha = 0.9; ctx.lineWidth = 1.6;
  const th = clamp01(tel.throttle || 0);
  ctx.strokeRect(W - 26, 30, 8, H - 60);
  ctx.fillRect(W - 24, 30 + (H - 60) * (1 - th), 4, (H - 60) * th);
  ctx.fillStyle = tel.ab ? '#ffcf6b' : c;
  ctx.font = '700 10px "Share Tech Mono", monospace';
  ctx.fillText(tel.ab ? 'AB' : `${Math.round(th * 100)}%`, W - 56, H - 14);
  ctx.globalAlpha = 1;
}

// Screen-space target reticle texture for the HUD combiner.
export function makeRadialTexture(inner = 'rgba(255,255,255,0)', outer = 'rgba(255,255,255,0)') {
  return makeCanvas(8, 8), inner + outer;
}
