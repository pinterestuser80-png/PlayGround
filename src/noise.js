// Deterministic procedural noise + world height field.
// Shared by terrain geometry, collision, vegetation, cities, water and mission generation.

export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smoothstep = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
export const fract = (x) => x - Math.floor(x);
export const TAU = Math.PI * 2;
export const DEG = Math.PI / 180;

// --- hash / rng -------------------------------------------------------------
export function hash2(x, y) {
  let h = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263) ^ 0x5bd1e995;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}
export function hash3(x, y, z) {
  let h = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263) ^ Math.imul(z | 0, 2147483647);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// --- 2D simplex noise -------------------------------------------------------
const F2 = 0.5 * (Math.sqrt(3) - 1);
const G2 = (3 - Math.sqrt(3)) / 6;
const GRAD = [
  [1, 1], [-1, 1], [1, -1], [-1, -1],
  [1, 0], [-1, 0], [0, 1], [0, -1],
  [0.7071, 0.7071], [-0.7071, 0.7071], [0.7071, -0.7071], [-0.7071, -0.7071],
];
// Seeded permutation table
const PERM = new Uint8Array(512);
{
  const rnd = mulberry32(1337);
  const p = Array.from({ length: 256 }, (_, i) => i);
  for (let i = 255; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [p[i], p[j]] = [p[j], p[i]];
  }
  for (let i = 0; i < 512; i++) PERM[i] = p[i & 255];
}

export function simplex2(xin, yin) {
  const s = (xin + yin) * F2;
  const i = Math.floor(xin + s);
  const j = Math.floor(yin + s);
  const t = (i + j) * G2;
  const x0 = xin - (i - t);
  const y0 = yin - (j - t);
  const i1 = x0 > y0 ? 1 : 0;
  const j1 = x0 > y0 ? 0 : 1;
  const x1 = x0 - i1 + G2;
  const y1 = y0 - j1 + G2;
  const x2 = x0 - 1 + 2 * G2;
  const y2 = y0 - 1 + 2 * G2;
  const ii = i & 255;
  const jj = j & 255;
  let n0 = 0, n1 = 0, n2 = 0;
  let t0 = 0.5 - x0 * x0 - y0 * y0;
  if (t0 > 0) {
    const g = GRAD[PERM[ii + PERM[jj]] % 12];
    t0 *= t0; n0 = t0 * t0 * (g[0] * x0 + g[1] * y0);
  }
  let t1 = 0.5 - x1 * x1 - y1 * y1;
  if (t1 > 0) {
    const g = GRAD[PERM[ii + i1 + PERM[jj + j1]] % 12];
    t1 *= t1; n1 = t1 * t1 * (g[0] * x1 + g[1] * y1);
  }
  let t2 = 0.5 - x2 * x2 - y2 * y2;
  if (t2 > 0) {
    const g = GRAD[PERM[ii + 1 + PERM[jj + 1]] % 12];
    t2 *= t2; n2 = t2 * t2 * (g[0] * x2 + g[1] * y2);
  }
  return 70 * (n0 + n1 + n2); // roughly -1..1
}

export function fbm2(x, y, octaves = 5, lacunarity = 2.03, gain = 0.5) {
  let amp = 0.5, freq = 1, sum = 0, norm = 0;
  for (let i = 0; i < octaves; i++) {
    sum += amp * simplex2(x * freq, y * freq);
    norm += amp;
    amp *= gain; freq *= lacunarity;
  }
  return sum / norm; // -1..1
}

export function ridged2(x, y, octaves = 5, lacunarity = 2.07, gain = 0.52) {
  let amp = 0.5, freq = 1, sum = 0, norm = 0, prev = 1;
  for (let i = 0; i < octaves; i++) {
    let n = 1 - Math.abs(simplex2(x * freq, y * freq));
    n *= n;
    sum += n * amp * prev;
    norm += amp;
    prev = clamp(n * 1.6, 0, 1);
    amp *= gain; freq *= lacunarity;
  }
  return sum / norm; // 0..1
}

// --- world landmarks --------------------------------------------------------
export const RUNWAY = {
  x: 0, z: 0, y: 32, halfWidth: 30, halfLength: 1250,
  // runway 36 threshold (approach from +Z flying north / -Z)
  thresholdZ: 1250,
};
export const AIRBASE = { x: 0, z: 0, y: 32, apronCenter: [250, -180] };
export const CITY = { x: 3600, z: -2400, y: 26, radius: 1040 };
export const WORLD_RADIUS = 13500;

function sdRoundRect(x, z, cx, cz, hx, hz, r) {
  const px = Math.abs(x - cx) - hx + r;
  const pz = Math.abs(z - cz) - hz + r;
  return Math.hypot(Math.max(px, 0), Math.max(pz, 0)) + Math.min(Math.max(px, pz), 0) - r;
}

export function onRunway(x, z, margin = 0) {
  return Math.abs(x - RUNWAY.x) < RUNWAY.halfWidth + margin && Math.abs(z - RUNWAY.z) < RUNWAY.halfLength + margin;
}
export function onAirbaseApron(x, z) {
  return x > 42 && x < 500 && z > -760 && z < 260;
}

// Raw natural height (no man-made flattening)
export function naturalHeight(x, z) {
  // Coastline runs north/south to the west of the airbase (wavy bays).
  const coastLine = x + 760 * Math.sin(z * 0.00042 + 0.6) + 420 * Math.sin(z * 0.0011 + 2.0) + 180 * simplex2(z * 0.0017, 9.1);
  const c = smoothstep(-4600, -1100, coastLine);
  let h = lerp(-120, 22, c);

  // Rolling coastal hills
  const hills = fbm2(x * 0.00072 + 3.1, z * 0.00072 - 1.7, 5);
  const detail = fbm2(x * 0.0023 + 8.4, z * 0.0023 + 2.6, 4);
  h += c * (hills * 62 + detail * 14 + 18) * smoothstep(0.05, 0.95, c);

  // Islands and sea stacks scattered in the western ocean
  const islN = fbm2(x * 0.00038 + 13.7, z * 0.00038 - 4.2, 4);
  const isl = Math.max(0, islN - 0.42);
  const islRidge = ridged2(x * 0.0011 + 4.4, z * 0.0011 + 2.2, 4);
  h += (1 - c) * (Math.pow(isl * 3.2, 1.35) * 130 + isl * Math.pow(islRidge, 2.2) * 520);

  // Northern alpine range
  const nMask = smoothstep(-2600, -6200, z + 500 * simplex2(x * 0.00035, 2.2));
  const ridgeN = ridged2(x * 0.00022 + 7.1, z * 0.00022 - 2.4, 6);
  const ridgeN2 = ridged2(x * 0.00046 - 3.9, z * 0.00046 + 6.3, 5);
  h += c * nMask * (Math.pow(ridgeN, 1.35) * 1850 + Math.pow(ridgeN2, 2.0) * 520 + 160);

  // Eastern highlands
  const eMask = smoothstep(5200, 8800, x + 900 * simplex2(z * 0.0003, 4.2));
  const ridgeE = ridged2(x * 0.00025 + 1.7, z * 0.00025 + 8.8, 5);
  h += c * eMask * (Math.pow(ridgeE, 1.45) * 1050 + 80);

  // South-eastern rolling range (keeps the horizon interesting in every direction)
  const sMask = smoothstep(3600, 9000, z + 1200 * simplex2(x * 0.00025, -3.2));
  const ridgeS = ridged2(x * 0.00031 - 5.1, z * 0.00031 + 1.9, 4);
  h += c * sMask * Math.pow(ridgeS, 1.8) * 420;

  // Mid-size ridges / canyons on the land
  const midRidge = ridged2(x * 0.00115 + 21.0, z * 0.00115 - 11.0, 4);
  h += c * smoothstep(0.35, 0.9, c) * (midRidge - 0.42) * 55;

  return h;
}

// Final height with flattened airbase and city terrace.
export function heightAt(x, z) {
  let h = naturalHeight(x, z);

  // Airbase plateau
  const dBase = sdRoundRect(x, z, 0, 40, 560, 1720, 380);
  const wBase = 1 - smoothstep(-260, 560, dBase);
  if (wBase > 0) h = lerp(h, AIRBASE.y - 1.5 * (1 - smoothstep(-40, 12, -dBase)) * 0, wBase);
  if (wBase > 0.999) h = AIRBASE.y;

  // City terrace
  const dCity = Math.hypot(x - CITY.x, z - CITY.z) - (CITY.radius + 60);
  const wCity = 1 - smoothstep(0, 620, dCity);
  h = lerp(h, CITY.y, wCity);

  return h;
}

export function runwayHeightAt(x, z) {
  return onRunway(x, z) ? RUNWAY.y : heightAt(x, z);
}

// Approximate slope (0 flat .. 1 cliff)
export function slopeAt(x, z) {
  const e = 28;
  const hx = heightAt(x + e, z) - heightAt(x - e, z);
  const hz = heightAt(x, z + e) - heightAt(x, z - e);
  return clamp(Math.hypot(hx, hz) / (2 * e), 0, 2);
}

// 0 = lush forest, 1 = dry desert, 0.5 = grass
export function moistureAt(x, z) {
  const m = fbm2(x * 0.00021 + 51.3, z * 0.00021 - 17.2, 4) * 0.5 + 0.5;
  // East of the city it gets drier (desert biome)
  const desert = smoothstep(4300, 7600, x) * smoothstep(-1500, 800, z);
  return clamp(m * 0.85 + 0.12 + desert * 0.55, 0, 1);
}

export function forestAt(x, z, h = heightAt(x, z)) {
  if (h < 42 || h > 980) return 0;
  const sl = slopeAt(x, z);
  if (sl > 0.55) return 0;
  const m = moistureAt(x, z);
  const f = fbm2(x * 0.0016 + 71.3, z * 0.0016 + 33.8, 3) * 0.5 + 0.5;
  return clamp((f - 0.42) * 2.4, 0, 1) * smoothstep(0.28, 0.62, m) * (1 - smoothstep(700, 980, h));
}

export function inAirbaseZone(x, z) {
  return sdRoundRect(x, z, 0, 40, 540, 1680, 360) < 70;
}
export function inCityZone(x, z) {
  return Math.hypot(x - CITY.x, z - CITY.z) < CITY.radius + 40;
}

// Height used for mission waypoints: returns ground height with runway handling.
export function groundHeightAt(x, z) {
  if (onRunway(x, z, 30) || onAirbaseApron(x, z)) return RUNWAY.y;
  return Math.max(heightAt(x, z), 0);
}
