// Procedural canvas textures: facades, asphalt, decals, signs, glow sprites and flags.
import * as THREE from 'three';

let ANISO = 8;
export function setAnisotropy(v) { ANISO = Math.min(8, v); }

function texFrom(canvas, { srgb = true, repeat = true } = {}) {
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; }
  t.anisotropy = ANISO;
  t.needsUpdate = true;
  return t;
}

function canvas(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const ctx = c.getContext('2d'); draw(ctx, w, h); return c;
}

function rng(seed) {
  let s = seed % 2147483647; if (s <= 0) s += 2147483646;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

function star(ctx, cx, cy, r, points = 5, inner = 0.42, rot = -Math.PI / 2) {
  ctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const rr = i % 2 === 0 ? r : r * inner;
    const a = rot + (i * Math.PI) / points;
    const x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr;
    i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  }
  ctx.closePath();
}

// ---------- Facade specifications ----------
export const FACADE_SPECS = {
  glass_blue: { mode: 'curtain', base: '#152f45', glass: '#3e6f95', mullion: '#0c1b28', frame: '#233b50', seed: 11, lit: 0.34, metal: 0.72, rough: 0.22 },
  glass_teal: { mode: 'curtain', base: '#103639', glass: '#3a7c7c', mullion: '#0a2022', frame: '#1c4045', seed: 23, lit: 0.3, metal: 0.65, rough: 0.25 },
  glass_dark: { mode: 'curtain', base: '#131c2b', glass: '#29436d', mullion: '#090e17', frame: '#1c2738', seed: 37, lit: 0.3, metal: 0.8, rough: 0.18 },
  glass_gold: { mode: 'curtain', base: '#4a3b28', glass: '#8c7550', mullion: '#2b2218', frame: '#6b583a', seed: 51, lit: 0.36, metal: 0.75, rough: 0.2 },
  office_tan: { mode: 'punched', base: '#b3a188', glass: '#25394b', frame: '#82735e', seed: 5, lit: 0.38, metal: 0.15, rough: 0.7, brick: true },
  office_gray: { mode: 'punched', base: '#8d949b', glass: '#1e3245', frame: '#646b72', seed: 8, lit: 0.34, metal: 0.2, rough: 0.65 },
  brick_red: { mode: 'punched', base: '#7d3c31', glass: '#1d2f3c', frame: '#d8d0c2', seed: 14, lit: 0.4, metal: 0.05, rough: 0.85, brick: true, brickLine: '#5d2b23' },
  brick_brown: { mode: 'punched', base: '#6c4a36', glass: '#1d2d38', frame: '#c9c0b2', seed: 19, lit: 0.4, metal: 0.05, rough: 0.85, brick: true, brickLine: '#4f3527' },
  concrete: { mode: 'punched', base: '#aeb0ad', glass: '#243746', frame: '#8a8c8a', seed: 29, lit: 0.36, metal: 0.08, rough: 0.8 },
  hotel_cream: { mode: 'punched', base: '#d3c5aa', glass: '#233949', frame: '#a1937a', seed: 31, lit: 0.48, metal: 0.1, rough: 0.72 },
  hospital_white: { mode: 'strip', base: '#e3e6e8', glass: '#2c4a5d', frame: '#b8c0c5', seed: 43, lit: 0.5, metal: 0.18, rough: 0.55 },
  school_brick: { mode: 'punched', base: '#9a5b45', glass: '#243b49', frame: '#d7cdbc', seed: 47, lit: 0.32, metal: 0.05, rough: 0.85, brick: true, brickLine: '#754333' },
  warehouse_blue: { mode: 'metal', base: '#3f5c72', glass: '#1b2f40', frame: '#2e4557', seed: 53, lit: 0.22, metal: 0.5, rough: 0.48 },
  warehouse_tan: { mode: 'metal', base: '#a59074', glass: '#1d2e3c', frame: '#7c6b54', seed: 59, lit: 0.22, metal: 0.45, rough: 0.5 },
  siding_gray: { mode: 'house', base: '#aab0b4', glass: '#213442', frame: '#e7e7e2', seed: 61, lit: 0.5, metal: 0.02, rough: 0.88 },
  siding_cream: { mode: 'house', base: '#d8c9a8', glass: '#22343f', frame: '#f4efe2', seed: 67, lit: 0.5, metal: 0.02, rough: 0.88 },
  siding_blue: { mode: 'house', base: '#7c99ad', glass: '#1f3442', frame: '#eef0ef', seed: 71, lit: 0.5, metal: 0.02, rough: 0.88 },
  mall: { mode: 'strip', base: '#c9c1b4', glass: '#274351', frame: '#9c9384', seed: 73, lit: 0.55, metal: 0.15, rough: 0.6 },
  store: { mode: 'strip', base: '#b0a795', glass: '#233f50', frame: '#847b6c', seed: 79, lit: 0.6, metal: 0.1, rough: 0.68 },
  fire_brick: { mode: 'punched', base: '#833c34', glass: '#20313d', frame: '#d9d2c5', seed: 83, lit: 0.4, metal: 0.05, rough: 0.85, brick: true, brickLine: '#612a24' },
};

function makeFacade(kind) {
  const spec = FACADE_SPECS[kind];
  const S = 256, cols = 4, rows = 4, cw = S / cols, ch = S / rows;
  const rand = rng(spec.seed * 977 + 13);
  const lit = [];
  for (let i = 0; i < cols * rows; i++) lit.push(rand() < spec.lit);
  const warm = () => (rand() < 0.72 ? ['#ffd98a', '#ffe6ad', '#ffc76b'] : ['#d7ecff', '#b9dcff', '#f4f1de'])[Math.floor(rand() * 3)];

  const baseC = canvas(S, S, (ctx) => {
    ctx.fillStyle = spec.base; ctx.fillRect(0, 0, S, S);
    // surface grain
    for (let i = 0; i < 1800; i++) {
      ctx.fillStyle = `rgba(${rand() < 0.5 ? '0,0,0' : '255,255,255'},${0.025 + rand() * 0.035})`;
      ctx.fillRect(rand() * S, rand() * S, 1 + rand() * 3, 1 + rand() * 2);
    }
    if (spec.brick) {
      ctx.strokeStyle = spec.brickLine || 'rgba(0,0,0,.25)'; ctx.lineWidth = 1;
      for (let y = 0; y < S; y += 6) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(S, y); ctx.stroke();
        for (let x = ((y / 6) % 2) * 8; x < S; x += 16) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 6); ctx.stroke(); }
      }
    }
    if (spec.mode === 'metal') {
      for (let x = 0; x < S; x += 8) {
        ctx.fillStyle = `rgba(255,255,255,${x % 16 === 0 ? 0.07 : 0.02})`; ctx.fillRect(x, 0, 2, S);
        ctx.fillStyle = 'rgba(0,0,0,.12)'; ctx.fillRect(x + 4, 0, 1, S);
      }
    }
    if (spec.mode === 'house') {
      ctx.strokeStyle = 'rgba(0,0,0,.13)'; ctx.lineWidth = 1;
      for (let y = 4; y < S; y += 8) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(S, y); ctx.stroke(); }
    }
    if (spec.mode === 'curtain') {
      // full glass curtain wall with mullions
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
        const x = c * cw, y = r * ch;
        const g = ctx.createLinearGradient(x, y, x + cw, y + ch);
        g.addColorStop(0, spec.glass); g.addColorStop(0.45, shade(spec.glass, 24)); g.addColorStop(0.55, shade(spec.glass, -12)); g.addColorStop(1, shade(spec.glass, 10));
        ctx.fillStyle = g; ctx.fillRect(x + 3, y + 3, cw - 6, ch - 6);
        // blinds
        if (rand() < 0.28) { ctx.fillStyle = 'rgba(230,220,200,.25)'; ctx.fillRect(x + 4, y + 4, cw - 8, ch * (0.2 + rand() * 0.5)); }
        // reflection streak
        ctx.fillStyle = 'rgba(255,255,255,.07)'; ctx.beginPath(); ctx.moveTo(x + 6, y + ch - 6); ctx.lineTo(x + cw * 0.5, y + 4); ctx.lineTo(x + cw * 0.72, y + 4); ctx.lineTo(x + cw * 0.28, y + ch - 6); ctx.fill();
        ctx.fillStyle = spec.mullion; ctx.fillRect(x, y, cw, 4); ctx.fillRect(x, y, 4, ch);
      }
      ctx.fillStyle = spec.mullion; ctx.fillRect(S - 3, 0, 3, S); ctx.fillRect(0, S - 3, S, 3);
      // floor spandrel
      for (let r = 0; r < rows; r++) { ctx.fillStyle = 'rgba(0,0,0,.28)'; ctx.fillRect(0, r * ch + ch - 13, S, 10); ctx.fillStyle = spec.frame; ctx.fillRect(0, r * ch + ch - 13, S, 2); }
    } else if (spec.mode === 'strip') {
      // horizontal ribbon windows
      for (let r = 0; r < rows; r++) {
        const y = r * ch + ch * 0.28, h = ch * 0.46;
        const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, shade(spec.glass, 20)); g.addColorStop(1, shade(spec.glass, -10));
        ctx.fillStyle = g; ctx.fillRect(0, y, S, h);
        ctx.fillStyle = spec.frame;
        for (let c = 0; c <= cols * 2; c++) ctx.fillRect(c * cw / 2 - 2, y, 4, h);
        ctx.fillRect(0, y - 3, S, 4); ctx.fillRect(0, y + h - 1, S, 4);
        if (r === rows - 1) { ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.fillRect(0, y + h + 8, S, 4); }
      }
    } else if (spec.mode === 'metal') {
      // corrugated metal plus small clerestory windows and a loading door band
      for (let r = 0; r < rows; r++) {
        const y = r * ch;
        ctx.fillStyle = 'rgba(0,0,0,.16)'; ctx.fillRect(0, y, S, 3);
        if (r >= 1) for (let c = 0; c < cols; c++) {
          const x = c * cw + 15; ctx.fillStyle = shade(spec.glass, r % 2 ? 4 : -6); ctx.fillRect(x, y + 15, cw - 30, 22);
          ctx.strokeStyle = spec.frame; ctx.lineWidth = 3; ctx.strokeRect(x, y + 15, cw - 30, 22);
          ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.fillRect(x + 3, y + 18, cw - 36, 4);
        }
      }
    } else if (spec.mode === 'house') {
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
        const x = c * cw, y = r * ch;
        const wx = x + cw * 0.26, wy = y + ch * 0.24, ww = cw * 0.48, wh = ch * 0.52;
        ctx.fillStyle = spec.frame; ctx.fillRect(wx - 5, wy - 5, ww + 10, wh + 10);
        const g = ctx.createLinearGradient(wx, wy, wx + ww, wy + wh); g.addColorStop(0, shade(spec.glass, 30)); g.addColorStop(0.5, spec.glass); g.addColorStop(1, shade(spec.glass, 12));
        ctx.fillStyle = g; ctx.fillRect(wx, wy, ww, wh);
        ctx.fillStyle = spec.frame; ctx.fillRect(wx + ww / 2 - 2, wy, 4, wh); ctx.fillRect(wx, wy + wh / 2 - 2, ww, 4);
        // shutters
        ctx.fillStyle = shade(spec.base, -28); ctx.fillRect(wx - 15, wy - 3, 9, wh + 6); ctx.fillRect(wx + ww + 6, wy - 3, 9, wh + 6);
        ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(wx - 8, wy + wh + 6, ww + 16, 4);
      }
    } else if (spec.mode === 'punched') {
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
        const x = c * cw, y = r * ch;
        const wx = x + cw * 0.2, wy = y + ch * 0.2, ww = cw * 0.6, wh = ch * 0.56;
        ctx.fillStyle = spec.frame; ctx.fillRect(wx - 4, wy - 4, ww + 8, wh + 8);
        const g = ctx.createLinearGradient(wx, wy, wx + ww, wy + wh);
        g.addColorStop(0, shade(spec.glass, 34)); g.addColorStop(0.45, spec.glass); g.addColorStop(0.55, shade(spec.glass, -8)); g.addColorStop(1, shade(spec.glass, 16));
        ctx.fillStyle = g; ctx.fillRect(wx, wy, ww, wh);
        if (rand() < 0.3) { ctx.fillStyle = 'rgba(225,215,195,.25)'; ctx.fillRect(wx + 2, wy + 2, ww - 4, wh * (0.15 + rand() * 0.45)); }
        ctx.fillStyle = spec.frame; ctx.fillRect(wx + ww / 2 - 1.5, wy, 3, wh); ctx.fillRect(wx, wy + wh * 0.45, ww, 3);
        // sill
        ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.fillRect(wx - 6, wy + wh + 4, ww + 12, 4);
        ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.fillRect(wx - 4, wy + wh + 8, ww + 8, 4);
        // floor belt in ground band
        if (r === rows - 1) { ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.fillRect(0, y + ch - 8, S, 3); }
      }
    }
  });

  const emissiveC = canvas(S, S, (ctx) => {
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, S, S);
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      if (!lit[r * cols + c]) continue;
      const x = c * cw, y = r * ch, col = warm();
      if (spec.mode === 'curtain') {
        ctx.fillStyle = col; ctx.globalAlpha = 0.55 + rand() * 0.4; ctx.fillRect(x + 5, y + 5, cw - 10, ch - 17);
        ctx.globalAlpha = 1; ctx.fillStyle = '#000'; ctx.fillRect(x, y, 4, ch); ctx.fillRect((x + cw / 2) | 0, y, 3, ch);
      } else if (spec.mode === 'strip') {
        ctx.fillStyle = col; ctx.globalAlpha = 0.7; ctx.fillRect(c * cw + 4, y + ch * 0.3, cw - 8, ch * 0.42); ctx.globalAlpha = 1;
        ctx.fillStyle = '#000'; ctx.fillRect(c * cw + cw / 2, y + ch * 0.3, 4, ch * 0.42);
      } else if (spec.mode === 'metal') {
        if (r >= 1) { ctx.fillStyle = col; ctx.globalAlpha = 0.75; ctx.fillRect(x + 16, y + 16, cw - 32, 20); ctx.globalAlpha = 1; }
      } else if (spec.mode === 'house') {
        const wx = x + cw * 0.26, wy = y + ch * 0.24, ww = cw * 0.48, wh = ch * 0.52;
        if (rand() < (r === rows - 1 ? 0.85 : 0.55)) { ctx.fillStyle = col; ctx.globalAlpha = 0.9; ctx.fillRect(wx, wy, ww, wh); ctx.globalAlpha = 1; ctx.fillStyle = '#000'; ctx.fillRect(wx + ww / 2 - 2, wy, 4, wh); ctx.fillRect(wx, wy + wh / 2 - 2, ww, 4); }
      } else {
        ctx.fillStyle = col; ctx.globalAlpha = 0.86; ctx.fillRect(x + cw * 0.22, y + ch * 0.22, cw * 0.56, ch * 0.5); ctx.globalAlpha = 1;
        ctx.fillStyle = '#000'; ctx.fillRect(x + cw * 0.5 - 1.5, y + ch * 0.22, 3, ch * 0.5); ctx.fillRect(x + cw * 0.22, y + ch * 0.45, cw * 0.56, 3);
      }
    }
  });

  const roughC = canvas(S, S, (ctx) => {
    ctx.fillStyle = spec.brick ? '#d8d8d8' : '#b8b8b8'; ctx.fillRect(0, 0, S, S);
    ctx.fillStyle = spec.mode === 'metal' ? '#9c9c9c' : '#303030';
    if (spec.mode === 'curtain' || spec.mode === 'strip') { ctx.fillRect(0, 0, S, S); ctx.fillStyle = '#2a2a2a'; ctx.fillRect(0, 0, S, S); ctx.fillStyle = '#d0d0d0'; for (let r = 0; r < rows; r++) { if (spec.mode === 'curtain') ctx.fillRect(0, r * ch + ch - 13, S, 10); else { ctx.fillRect(0, r * ch, S, ch * 0.22); ctx.fillRect(0, r * ch + ch * 0.78, S, ch * 0.22); } } ctx.fillStyle = '#d8d8d8'; for (let c = 0; c <= cols * 2; c++) ctx.fillRect(c * cw / 2 - 2, 0, 4, S); for (let r = 0; r < rows; r++) ctx.fillRect(0, r * ch + ch - 14, S, 3); }
    else if (spec.mode === 'house') { ctx.fillStyle = '#c4c4c4'; ctx.fillRect(0, 0, S, S); }
    else if (spec.mode !== 'metal') { for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { if (spec.mode === 'strip') ctx.fillRect(c * cw, r * ch + ch * .28, cw, ch * .46); else ctx.fillRect(c * cw + cw * .2, r * ch + ch * .2, cw * .6, ch * .56); } }
  });

  return { map: texFrom(baseC), emissiveMap: texFrom(emissiveC), roughnessMap: texFrom(roughC, { srgb: false }), emissiveIntensity: 0 };
}

function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.max(0, Math.min(255, (n >> 16) + amt)), g = Math.max(0, Math.min(255, ((n >> 8) & 255) + amt)), b = Math.max(0, Math.min(255, (n & 255) + amt));
  return `rgb(${r},${g},${b})`;
}

export function buildFacadeTextures() {
  const out = {};
  for (const kind of Object.keys(FACADE_SPECS)) out[kind] = makeFacade(kind);
  return out;
}

// ---------- Height to normal ----------
function normalCanvas(w, h, heightFn, strength = 2) {
  const data = new Float32Array(w * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) data[y * w + x] = heightFn(x, y);
  return canvas(w, h, (ctx) => {
    const img = ctx.createImageData(w, h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const l = data[y * w + ((x - 1 + w) % w)], r = data[y * w + ((x + 1) % w)];
      const u = data[((y - 1 + h) % h) * w + x], d = data[((y + 1) % h) * w + x];
      const nx = (l - r) * strength, ny = (u - d) * strength, nz = 1;
      const len = Math.hypot(nx, ny, nz);
      const i = (y * w + x) * 4;
      img.data[i] = (nx / len * 0.5 + 0.5) * 255; img.data[i + 1] = (ny / len * 0.5 + 0.5) * 255; img.data[i + 2] = (nz / len * 0.5 + 0.5) * 255; img.data[i + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
  });
}

export function makeAsphalt() {
  const S = 256, rand = rng(919);
  const c = canvas(S, S, (ctx) => {
    ctx.fillStyle = '#3b3e42'; ctx.fillRect(0, 0, S, S);
    for (let i = 0; i < 14000; i++) {
      const g = 40 + rand() * 70;
      ctx.fillStyle = `rgba(${g},${g},${g + 4},${0.15 + rand() * 0.35})`;
      ctx.fillRect(rand() * S, rand() * S, 1 + rand() * 2, 1 + rand() * 2);
    }
    ctx.strokeStyle = 'rgba(15,15,18,.45)'; ctx.lineWidth = 1;
    for (let i = 0; i < 7; i++) { let x = rand() * S, y = rand() * S; ctx.beginPath(); ctx.moveTo(x, y); for (let k = 0; k < 8; k++) { x += (rand() - 0.5) * 26; y += rand() * 18; ctx.lineTo(x, y); } ctx.stroke(); }
    // patch repairs
    ctx.fillStyle = 'rgba(20,22,25,.25)'; ctx.fillRect(30, 150, 70, 46); ctx.fillStyle = 'rgba(130,130,135,.06)'; ctx.fillRect(120, 30, 52, 70);
  });
  const hc = canvas(64, 64, (ctx) => { const img = ctx.createImageData(64, 64); for (let i = 0; i < 64 * 64; i++) { const v = 110 + rand() * 80; img.data[i * 4] = v; img.data[i * 4 + 1] = v; img.data[i * 4 + 2] = v; img.data[i * 4 + 3] = 255; } ctx.putImageData(img, 0, 0); });
  const hdata = hc.getContext('2d').getImageData(0, 0, 64, 64).data;
  const nC = normalCanvas(64, 64, (x, y) => hdata[(y * 64 + x) * 4] / 255, 2.4);
  return { map: texFrom(c), normalMap: texFrom(nC, { srgb: false }), roughnessMap: texFrom(canvas(64, 64, (ctx) => { ctx.fillStyle = '#b0b0b0'; ctx.fillRect(0, 0, 64, 64); for (let i = 0; i < 400; i++) { ctx.fillStyle = rand() < 0.5 ? '#888' : '#d0d0d0'; ctx.fillRect(rand() * 64, rand() * 64, 2, 2); } }), { srgb: false }) };
}

export function makeConcrete() {
  const S = 256, rand = rng(303);
  const c = canvas(S, S, (ctx) => {
    ctx.fillStyle = '#a9a69d'; ctx.fillRect(0, 0, S, S);
    for (let i = 0; i < 6000; i++) { const g = 130 + rand() * 70; ctx.fillStyle = `rgba(${g},${g - 2},${g - 8},${0.06 + rand() * 0.12})`; ctx.fillRect(rand() * S, rand() * S, 2 + rand() * 4, 2 + rand() * 3); }
    ctx.strokeStyle = 'rgba(60,58,52,.45)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(S, 0); ctx.moveTo(0, 0); ctx.lineTo(0, S); ctx.stroke();
    ctx.strokeStyle = 'rgba(60,58,52,.2)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(128, 0); ctx.lineTo(128, S); ctx.moveTo(0, 128); ctx.lineTo(S, 128); ctx.stroke();
    for (let i = 0; i < 5; i++) { ctx.strokeStyle = 'rgba(50,48,44,.2)'; ctx.beginPath(); let x = rand() * S, y = rand() * S; ctx.moveTo(x, y); for (let k = 0; k < 5; k++) { x += (rand() - .5) * 30; y += (rand() - .5) * 30; ctx.lineTo(x, y); } ctx.stroke(); }
  });
  return { map: texFrom(c) };
}

export function makeGrass() {
  const S = 256, rand = rng(555);
  const c = canvas(S, S, (ctx) => {
    ctx.fillStyle = '#405d2d'; ctx.fillRect(0, 0, S, S);
    for (let i = 0; i < 12000; i++) {
      const pal = ['#4f6f34', '#385226', '#5f7d3b', '#6b7b3a', '#334b25', '#77804a'];
      ctx.fillStyle = pal[Math.floor(rand() * pal.length)]; ctx.globalAlpha = 0.25 + rand() * 0.4;
      const x = rand() * S, y = rand() * S; ctx.fillRect(x, y, 1.5, 2 + rand() * 5);
    }
    ctx.globalAlpha = 1;
  });
  return texFrom(c);
}

export function makeField(kind = 'wheat') {
  const pal = {
    wheat: ['#b08a3e', '#c9a34c', '#967434', '#d4b05a'], pasture: ['#58743a', '#708a45', '#49622f', '#7d8f4b'],
    plowed: ['#5b4434', '#6c513d', '#4b382b', '#7b6049'], cotton: ['#b9b7a8', '#d4d0c1', '#8e8d7e', '#e1ddd0'], green: ['#4c6b3a', '#5e7f44', '#3f5c31', '#6c8a50'],
  }[kind] || ['#58743a', '#708a45', '#49622f', '#7d8f4b'];
  const S = 256, rand = rng(777 + kind.length * 31);
  const c = canvas(S, S, (ctx) => {
    ctx.fillStyle = pal[0]; ctx.fillRect(0, 0, S, S);
    for (let i = 0; i < S; i += 4) {
      ctx.fillStyle = pal[Math.floor(rand() * pal.length)]; ctx.globalAlpha = 0.35 + rand() * 0.35;
      ctx.fillRect(0, i, S, 1 + rand() * 2);
    }
    ctx.globalAlpha = 1;
    for (let i = 0; i < 3000; i++) { ctx.fillStyle = pal[Math.floor(rand() * pal.length)]; ctx.globalAlpha = 0.25; ctx.fillRect(rand() * S, rand() * S, 1, 2 + rand() * 4); }
    // tram lines
    ctx.globalAlpha = 0.22; ctx.fillStyle = '#2a2a20'; ctx.fillRect(S * 0.46, 0, 5, S);
  });
  return texFrom(c);
}

export function makeShingle() {
  const c = canvas(128, 128, (ctx) => {
    ctx.fillStyle = '#3b3734'; ctx.fillRect(0, 0, 128, 128);
    const rand = rng(121);
    for (let y = 0; y < 128; y += 12) {
      ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(0, y + 10, 128, 2);
      for (let x = -((y / 12) % 2) * 10; x < 128; x += 22) { ctx.fillStyle = `rgba(${50 + rand() * 45},${46 + rand() * 35},${42 + rand() * 30},.6)`; ctx.fillRect(x + 1, y + 1, 19, 9); ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.fillRect(x, y, 1, 12); }
    }
  });
  return texFrom(c);
}

export function makeWaterNormal() {
  const S = 128;
  const hFn = (x, y) => 0.5 + 0.22 * Math.sin((x / S) * Math.PI * 4 + Math.sin(y / S * Math.PI * 2) * 2) + 0.16 * Math.sin((y / S) * Math.PI * 6 + (x / S) * Math.PI * 2) + 0.1 * Math.sin(((x + y) / S) * Math.PI * 10);
  const t = texFrom(normalCanvas(S, S, hFn, 2.2), { srgb: false });
  return t;
}

export function makeGlowTexture(inner = 'rgba(255,255,255,1)', outer = 'rgba(255,255,255,0)') {
  const c = canvas(128, 128, (ctx) => {
    const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, inner); g.addColorStop(0.22, 'rgba(255,255,255,.65)'); g.addColorStop(0.5, 'rgba(255,255,255,.2)'); g.addColorStop(1, outer);
    ctx.fillStyle = g; ctx.fillRect(0, 0, 128, 128);
  });
  return texFrom(c, { repeat: false });
}

export function makeCloudTexture(seed = 1) {
  const S = 256, rand = rng(seed * 131 + 7);
  const c = canvas(S, 128, (ctx) => {
    ctx.clearRect(0, 0, S, 128);
    for (let i = 0; i < 26; i++) {
      const x = 35 + rand() * 186, y = 42 + rand() * 46, r = 18 + rand() * 34;
      const g = ctx.createRadialGradient(x, y, 2, x, y, r);
      g.addColorStop(0, 'rgba(255,255,255,.34)'); g.addColorStop(0.55, 'rgba(255,255,255,.15)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    }
  });
  return texFrom(c, { repeat: false });
}

function wrapText(ctx, text, x, y, maxW, lineH, maxLines = 2) {
  const words = text.split(' '); let line = '', lines = [];
  for (const w of words) { const test = line ? line + ' ' + w : w; if (ctx.measureText(test).width > maxW && line) { lines.push(line); line = w; } else line = test; }
  if (line) lines.push(line);
  lines = lines.slice(0, maxLines);
  lines.forEach((l, i) => ctx.fillText(l, x, y + i * lineH));
  return lines.length;
}

// ---------- Vehicle door decals ----------
export function makeLiveryTexture(livery, unit = '') {
  return texFrom(canvas(512, 128, (ctx) => {
    ctx.clearRect(0, 0, 512, 128);
    const drawStar = (cx, cy, r, fill) => { ctx.fillStyle = fill; star(ctx, cx, cy, r, 5, 0.42); ctx.fill(); ctx.strokeStyle = '#0e2138'; ctx.lineWidth = 2; ctx.stroke(); };
    if (livery === 'patrol' || livery === 'highway' || livery === 'supervisor' || livery === 'pickup' || livery === 'emergency' || livery === 'transport') {
      const accent = livery === 'highway' ? '#e9eef4' : livery === 'pickup' ? '#0f2c4c' : livery === 'emergency' ? '#e9b628' : livery === 'supervisor' ? '#16365c' : '#102b4d';
      const logoCol = livery === 'emergency' ? '#e9b628' : '#d9b23a';
      ctx.fillStyle = accent; ctx.fillRect(0, 86, 512, 14);
      ctx.fillStyle = livery === 'traffic' ? '#102b4d' : accent; ctx.fillRect(0, 104, 512, 8);
      drawStar(64, 48, 40, logoCol);
      ctx.fillStyle = logoCol; ctx.beginPath(); ctx.arc(64, 48, 27, 0, Math.PI * 2); ctx.fillStyle = '#0f2741'; ctx.beginPath(); ctx.arc(64, 48, 24, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = logoCol; ctx.font = '900 24px Arial Black, Impact, sans-serif'; ctx.textAlign = 'center'; ctx.fillText('HCP', 64, 56);
      ctx.textAlign = 'left'; ctx.fillStyle = livery === 'highway' ? '#eef3f8' : '#102b4d';
      if (livery === 'highway') { ctx.fillStyle = '#f3f6fa'; }
      ctx.font = '800 35px "Arial Narrow", Impact, sans-serif'; ctx.fillText('HARRIS COUNTY', 122, 42);
      ctx.font = '700 29px "Arial Narrow", Impact, sans-serif'; ctx.fillText(livery === 'highway' ? 'HIGHWAY PATROL' : livery === 'transport' ? 'TRANSPORT UNIT' : livery === 'supervisor' ? 'SUPERVISOR' : livery === 'emergency' ? 'EMERGENCY RESPONSE' : 'POLICE DEPARTMENT', 122, 72);
      ctx.font = '700 17px Arial, sans-serif'; ctx.fillStyle = accent; ctx.fillText(unit ? `UNIT ${unit}  ·  911` : '911', 122, 112);
    } else if (livery === 'traffic') {
      ctx.fillStyle = '#102b4d'; ctx.fillRect(0, 0, 512, 128);
      ctx.fillStyle = '#e6b422'; ctx.fillRect(0, 0, 512, 12); ctx.fillRect(0, 116, 512, 12);
      for (let i = -128; i < 512; i += 46) { ctx.save(); ctx.translate(i, 128); ctx.rotate(-Math.PI / 5); ctx.fillStyle = 'rgba(230,180,34,.5)'; ctx.fillRect(0, 0, 22, 220); ctx.restore(); }
      ctx.fillStyle = '#102b4d'; ctx.fillRect(38, 26, 436, 76);
      ctx.fillStyle = '#f4f5f0'; ctx.font = '900 40px "Arial Narrow", Impact, sans-serif'; ctx.textAlign = 'center'; ctx.fillText('TRAFFIC ENFORCEMENT', 256, 82);
    } else if (livery === 'k9') {
      ctx.fillStyle = '#d9b23a'; ctx.fillRect(0, 88, 512, 14); ctx.fillRect(0, 106, 512, 6);
      drawStar(58, 48, 36, '#e7c454');
      ctx.fillStyle = '#f2f4f6'; ctx.font = '900 46px "Arial Narrow", Impact, sans-serif'; ctx.fillText('K9 UNIT', 108, 52);
      ctx.font = '700 24px Arial, sans-serif'; ctx.fillStyle = '#e7c454'; ctx.fillText(`HARRIS COUNTY POLICE  ·  ${unit || '7K-04'}`, 110, 82);
    } else if (livery === 'unmarked') {
      ctx.fillStyle = '#c7ccd1'; ctx.font = '700 16px Arial, sans-serif'; ctx.fillText('HCP FLEET SERVICES', 20, 100);
    } else if (livery === 'ems') {
      ctx.fillStyle = '#c3202a'; ctx.fillRect(0, 0, 512, 128);
      ctx.fillStyle = '#fff'; ctx.fillRect(40, 26, 76, 76); ctx.fillStyle = '#c3202a'; ctx.fillRect(66, 38, 24, 52); ctx.fillRect(52, 52, 52, 24);
      ctx.fillStyle = '#fff'; ctx.font = '900 46px "Arial Narrow", Impact, sans-serif'; ctx.fillText('MEMORIAL EMS', 138, 65); ctx.font = '700 22px Arial'; ctx.fillText('PARAMEDIC UNIT  ·  911', 140, 96);
    } else if (livery === 'fire') {
      ctx.fillStyle = '#f3f0e8'; ctx.font = '900 44px "Arial Narrow", Impact, sans-serif'; ctx.fillText('HOUSTON FIRE', 30, 62); ctx.font = '700 22px Arial'; ctx.fillText('STATION 14  ·  ENGINE CO.', 32, 94);
    } else {
      ctx.fillStyle = '#d9b23a'; ctx.fillRect(0, 92, 512, 10);
      ctx.fillStyle = '#122c48'; ctx.font = '900 40px "Arial Narrow", Impact, sans-serif'; ctx.fillText(unit || 'HCP', 30, 66);
    }
  }), { repeat: false });
}

// ---------- Signs ----------
export const SIGN_DESIGNS = {
  hq: { bg: '#0c1f36', fg: '#f2f4f7', accent: '#d8b13c', line1: 'HARRIS COUNTY', line2: 'POLICE HEADQUARTERS', star: true },
  hospital: { bg: '#eef1f3', fg: '#1a526f', accent: '#c3202a', line1: 'MEMORIAL MEDICAL', line2: 'EMERGENCY', cross: true },
  mall: { bg: '#1c2430', fg: '#f7f3e8', accent: '#e0b342', line1: 'LONE STAR MALL', line2: 'SHOPPING · DINING · ENTERTAINMENT' },
  gas: { bg: '#b3222a', fg: '#fff7e8', accent: '#f2c14e', line1: 'LONE STAR FUEL', line2: 'REGULAR 2.79  ·  PLUS 3.19  ·  DIESEL 3.49' },
  burger: { bg: '#b3261e', fg: '#fff3d6', accent: '#f4bd3f', line1: 'BURGER BARN', line2: 'DRIVE THRU OPEN LATE' },
  market: { bg: '#1c5a48', fg: '#f5f2e8', accent: '#f0c24b', line1: 'LONE STAR MARKET', line2: 'FRESH · LOCAL · OPEN 24 HRS' },
  auto: { bg: '#1d2b3a', fg: '#f2f4f6', accent: '#e2a92d', line1: 'GULF COAST AUTO', line2: 'SALES · SERVICE · TIRES' },
  fire: { bg: '#a51e24', fg: '#f5efe4', accent: '#f5efe4', line1: 'FIRE STATION 14', line2: 'HOUSTON FIRE DEPARTMENT' },
  school: { bg: '#22374e', fg: '#f0e8d5', accent: '#d6a83a', line1: 'SAM HOUSTON HIGH SCHOOL', line2: 'HOME OF THE LONGHORNS' },
  hotel: { bg: '#28221b', fg: '#ead9b8', accent: '#c9a45b', line1: 'HOTEL HOUSTONIAN', line2: 'LUXURY · ROOFTOP · DOWNTOWN' },
  apartments: { bg: '#3b3127', fg: '#f0e6d6', accent: '#caa66a', line1: 'BAYOU OAKS', line2: 'APARTMENT HOMES · NOW LEASING' },
  construction: { bg: '#e4a11c', fg: '#171717', accent: '#171717', line1: 'CONSTRUCTION ZONE', line2: 'HARRIS COUNTY PUBLIC WORKS' },
  bank: { bg: '#14243a', fg: '#f2f1ea', accent: '#d8b13c', line1: 'LONE STAR NATIONAL BANK', line2: 'EST. 1892 · MEMBER FDIC' },
  coffee: { bg: '#3b2a20', fg: '#f4e7d4', accent: '#d7a45a', line1: 'BAYOU COFFEE CO.', line2: 'ROASTED IN HOUSTON' },
  pharmacy: { bg: '#f3f1eb', fg: '#1d5672', accent: '#c3202a', line1: 'COMMUNITY PHARMACY', line2: 'PRESCRIPTIONS · WELLNESS' },
  elementary: { bg: '#2e4a67', fg: '#f5edd9', accent: '#e1b143', line1: 'OAK FOREST ELEMENTARY', line2: 'EST. 1954' },
};

export function makeSignTexture(key) {
  const d = SIGN_DESIGNS[key]; if (!d) return null;
  return texFrom(canvas(512, 160, (ctx) => {
    ctx.fillStyle = d.bg; ctx.fillRect(0, 0, 512, 160);
    ctx.strokeStyle = d.accent; ctx.lineWidth = 8; ctx.strokeRect(9, 9, 494, 142);
    let tx = 256;
    if (d.star) {
      ctx.fillStyle = d.accent; star(ctx, 62, 80, 38, 5, .42); ctx.fill();
      ctx.fillStyle = d.bg; ctx.beginPath(); ctx.arc(62, 80, 26, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = d.accent; ctx.font = '900 24px Arial Black, sans-serif'; ctx.textAlign = 'center'; ctx.fillText('HCP', 62, 89); tx = 288;
    }
    if (d.cross) {
      ctx.fillStyle = d.accent; ctx.fillRect(40, 46, 68, 68); ctx.fillStyle = '#fff'; ctx.fillRect(63, 58, 22, 44); ctx.fillRect(52, 69, 44, 22);
      ctx.fillStyle = d.fg; ctx.beginPath(); ctx.arc(74, 80, 0, 0, 0); tx = 288;
    }
    if (d.cross) { ctx.beginPath(); ctx.arc(74, 80, 0, 0, 0); }
    ctx.textAlign = 'center'; ctx.fillStyle = d.fg;
    ctx.font = '900 48px "Arial Narrow", Impact, sans-serif';
    ctx.fillText(d.line1, tx, 76);
    ctx.fillStyle = d.accent; ctx.font = '700 22px Arial, sans-serif';
    ctx.fillText(d.line2, tx, 112);
  }), { repeat: false });
}

export function makeHelipadTexture() {
  return texFrom(canvas(256, 256, (ctx) => {
    ctx.clearRect(0, 0, 256, 256);
    ctx.fillStyle = '#33373b'; ctx.beginPath(); ctx.arc(128, 128, 122, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#f1f1e8'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(128, 128, 106, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = '#e3b83a'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(128, 128, 96, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#f1f1e8'; ctx.font = '900 132px Arial Black, Impact, sans-serif'; ctx.textAlign = 'center'; ctx.fillText('H', 128, 172);
  }), { repeat: false });
}

export function makeFlagTexture(kind = 'texas') {
  return texFrom(canvas(192, 116, (ctx) => {
    if (kind === 'texas') {
      ctx.fillStyle = '#f4f4f0'; ctx.fillRect(0, 0, 192, 58); ctx.fillStyle = '#b22234'; ctx.fillRect(0, 58, 192, 58);
      ctx.fillStyle = '#1b2f5e'; ctx.fillRect(0, 0, 78, 116);
      ctx.fillStyle = '#fff'; star(ctx, 39, 58, 24, 5, .42); ctx.fill();
    } else {
      for (let i = 0; i < 13; i++) { ctx.fillStyle = i % 2 ? '#f4f4f0' : '#b22234'; ctx.fillRect(0, i * 116 / 13, 192, 117 / 13); }
      ctx.fillStyle = '#1b2f5e'; ctx.fillRect(0, 0, 78, 62);
      ctx.fillStyle = '#fff'; for (let r = 0; r < 5; r++) for (let c = 0; c < 6; c++) { ctx.beginPath(); ctx.arc(8 + c * 12 + (r % 2) * 6, 8 + r * 11, 2.2, 0, Math.PI * 2); ctx.fill(); }
    }
  }), { repeat: false });
}

export function makeTargetTexture() {
  return texFrom(canvas(128, 192, (ctx) => {
    ctx.fillStyle = '#e8e2d6'; ctx.fillRect(0, 0, 128, 192);
    ctx.fillStyle = '#1d2833'; ctx.fillRect(38, 12, 52, 58); ctx.beginPath(); ctx.ellipse(64, 22, 26, 14, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#283c52'; ctx.fillRect(16, 70, 96, 122);
    ctx.strokeStyle = 'rgba(240,240,240,.65)'; ctx.lineWidth = 2;
    for (let r = 26; r <= 52; r += 13) { ctx.beginPath(); ctx.arc(64, 104, r, 0, Math.PI * 2); ctx.stroke(); }
    ctx.fillStyle = '#c23a32'; ctx.beginPath(); ctx.arc(64, 104, 10, 0, Math.PI * 2); ctx.fill();
  }), { repeat: false });
}

export function makePhotoDataURL(label, sub) {
  return canvas(320, 200, (ctx) => {
    const g = ctx.createLinearGradient(0, 0, 320, 200); g.addColorStop(0, '#6d767c'); g.addColorStop(1, '#2b353c'); ctx.fillStyle = g; ctx.fillRect(0, 0, 320, 200);
    ctx.fillStyle = '#c8b04a'; ctx.beginPath(); ctx.moveTo(160, 42); ctx.lineTo(202, 160); ctx.lineTo(118, 160); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#1b1d20'; ctx.font = '900 34px Arial Black, sans-serif'; ctx.textAlign = 'center'; ctx.fillText('EVIDENCE', 160, 142);
    ctx.fillStyle = 'rgba(0,0,0,.72)'; ctx.fillRect(0, 164, 320, 36);
    ctx.fillStyle = '#f4f3ed'; ctx.font = '700 15px Arial, sans-serif'; ctx.fillText(`${label} · ${sub}`.slice(0, 42), 160, 187);
  }).toDataURL('image/jpeg', 0.72);
}

export { canvas as drawCanvas, texFrom, rng, star };
