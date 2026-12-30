// Airframe variants, flight-model tuning and mission definitions.
import { groundHeightAt, RUNWAY, CITY, DEG } from './noise.js';

// ---------------------------------------------------------------------------
// Airframes
// ---------------------------------------------------------------------------
export const VARIANTS = [
  {
    id: 'nighthawk',
    name: 'F/A-29 NIGHTHAWK',
    short: 'NIGHTHAWK',
    role: 'MULTIROLE STEALTH FIGHTER',
    note: 'BALANCED',
    index: 'AIRFRAME 01 / 03',
    stats: { speed: 0.82, agility: 0.74, stability: 0.8, power: 0.8 },
    bars: [0.82, 0.74, 0.8],
    spec: {
      maxThrust: 34, dragK: 0.000265, stallSpeed: 62, ab: 1.72,
      pitchRate: 1.05, rollRate: 2.3, yawRate: 0.42, grip: 1.3,
    },
  },
  {
    id: 'wraith',
    name: 'F/A-29W WRAITH',
    short: 'WRAITH',
    role: 'LONG-RANGE AIR SUPERIORITY',
    note: 'HIGH SPEED',
    index: 'AIRFRAME 02 / 03',
    stats: { speed: 0.94, agility: 0.62, stability: 0.88, power: 0.92 },
    bars: [0.94, 0.62, 0.88],
    spec: {
      maxThrust: 38, dragK: 0.000242, stallSpeed: 66, ab: 1.86,
      pitchRate: 0.93, rollRate: 2.05, yawRate: 0.36, grip: 1.15,
    },
  },
  {
    id: 'talon',
    name: 'F/A-29T TALON',
    short: 'TALON',
    role: 'CANARD AGILE FIGHTER',
    note: 'HIGH AGILITY',
    index: 'AIRFRAME 03 / 03',
    stats: { speed: 0.76, agility: 0.95, stability: 0.7, power: 0.78 },
    bars: [0.76, 0.95, 0.7],
    spec: {
      maxThrust: 32, dragK: 0.000288, stallSpeed: 58, ab: 1.66,
      pitchRate: 1.22, rollRate: 2.68, yawRate: 0.5, grip: 1.45,
    },
  },
];

export function variantById(id) {
  return VARIANTS.find((v) => v.id === id) || VARIANTS[0];
}

// ---------------------------------------------------------------------------
// Mission helpers
// ---------------------------------------------------------------------------
const clampGround = (x, z) => Math.max(groundHeightAt(x, z), 0);

// Gate y above local ground (or absolute when `abs` is set).
function gp(x, z, alt, radius = 56, abs = false) {
  return { x, y: abs ? alt : clampGround(x, z) + alt, z, radius };
}

// Build an airborne start aligned with the first waypoint.
function airStart(sx, sy, sz, target, { speed = 195, throttle = 0.8, pitchDeg = 0 } = {}) {
  const headingDeg = Math.atan2(target.x - sx, -(target.z - sz)) / DEG;
  return { type: 'air', x: sx, y: sy, z: sz, headingDeg, speed, throttle, pitchDeg };
}

// ---------------------------------------------------------------------------
// Gate courses
// ---------------------------------------------------------------------------
const coastalGates = [
  gp(-650, 1400, 108, 58),
  gp(-1100, 900, 104, 58),
  gp(-1550, 300, 98, 58),
  gp(-1850, -350, 96, 58),
  gp(-1700, -1050, 100, 58),
  gp(-1250, -1650, 96, 58),
  gp(-850, -2300, 100, 58),
  gp(-250, -2800, 96, 58),
  gp(400, -3100, 98, 58),
  gp(1100, -2900, 100, 58),
  gp(1900, -2700, 96, 58),
];

const cityGates = [
  gp(2400, -1450, 170, 52, true),
  gp(2950, -1800, 250, 52, true),
  gp(3500, -2150, 345, 52, true),
  gp(3600, -2400, 430, 54, true),
  gp(4250, -2550, 350, 52, true),
  gp(4600, -3000, 245, 52, true),
  gp(4200, -3550, 235, 52, true),
  gp(3500, -3700, 255, 52, true),
  gp(2900, -3250, 270, 52, true),
  gp(2500, -2800, 225, 52, true),
];

const valleyGates = [
  gp(-100, -3500, 160, 58),
  gp(500, -4100, 155, 58),
  gp(1200, -4500, 155, 58),
  gp(1900, -4900, 165, 58),
  gp(2600, -5200, 170, 58),
  gp(3200, -5100, 170, 58),
  gp(3000, -4400, 165, 58),
  gp(2300, -3900, 165, 58),
];

// ---------------------------------------------------------------------------
// Missions
// ---------------------------------------------------------------------------
export const MISSIONS = [
  {
    id: 'freeflight',
    name: 'FREE FLIGHT',
    tag: 'OPEN WORLD',
    op: 'FREE FLIGHT',
    desc: 'Unrestricted patrol over the Vanguard coastal theater.',
    meta: '<b>NO TIME LIMIT</b> · EXPLORE ANYWHERE',
    progKind: 'free',
    progKey: 'LANDINGS',
    start: { type: 'air', x: -160, y: 640, z: 2300, headingDeg: 8, speed: 225, gearDown: false, throttle: 0.72 },
    markers: [
      { x: 0, y: RUNWAY.y + 26, z: 0, label: 'VANGUARD AB', color: '#7df4ff' },
      { x: CITY.x, y: 200, z: CITY.z, label: 'NEO-CYPRESS', color: '#ffb347' },
    ],
    objective: () => 'Unrestricted patrol over the Vanguard operations area.',
  },
  {
    id: 'coastal',
    name: 'COASTAL RUN',
    tag: 'TIME TRIAL',
    op: 'COASTAL RUN',
    desc: 'Thread the western shoreline gates at low level before the clock expires.',
    meta: '11 GATES · <b>80 SEC</b> LIMIT',
    progKind: 'gates',
    progKey: 'GATES',
    gates: coastalGates,
    gateRadius: 58,
    gateColor: '#4fe6ff',
    gateColorHex: 0x4fe6ff,
    timeLimit: 80,
    start: airStart(-80, 178, 2120, coastalGates[0], { speed: 190, throttle: 0.8 }),
    objective: (rt, f, d) => (rt.gateIndex < coastalGates.length ? `Fly through gate ${rt.gateIndex + 1} — ${d.nextGateM} m ahead.` : 'Course complete.'),
    rank: (rt) => (rt.time < 44 ? 'S' : rt.time < 56 ? 'A' : rt.time < 68 ? 'B' : 'C'),
  },
  {
    id: 'city',
    name: 'CYPRESS STREAK',
    tag: 'HARD',
    op: 'CYPRESS STREAK',
    desc: 'Blast through the Neo-Cypress skyline gate course above the towers.',
    meta: '10 GATES · <b>80 SEC</b> LIMIT',
    progKind: 'gates',
    progKey: 'GATES',
    gates: cityGates,
    gateRadius: 52,
    gateColor: '#ffb347',
    gateColorHex: 0xffb347,
    timeLimit: 80,
    start: airStart(1750, 205, -950, cityGates[0], { speed: 200, throttle: 0.82 }),
    objective: (rt, f, d) => (rt.gateIndex < cityGates.length ? `Fly through gate ${rt.gateIndex + 1} — ${d.nextGateM} m ahead.` : 'Course complete.'),
    rank: (rt) => (rt.time < 42 ? 'S' : rt.time < 54 ? 'A' : rt.time < 66 ? 'B' : 'C'),
  },
  {
    id: 'valley',
    name: 'THUNDER VALLEY',
    tag: 'HARD',
    op: 'THUNDER VALLEY',
    desc: 'Carve through the northern alpine pass, climbing gate to gate.',
    meta: '8 GATES · <b>75 SEC</b> LIMIT',
    progKind: 'gates',
    progKey: 'GATES',
    gates: valleyGates,
    gateRadius: 58,
    gateColor: '#5cf2a4',
    gateColorHex: 0x5cf2a4,
    timeLimit: 75,
    start: airStart(-90, 430, -2520, valleyGates[0], { speed: 200, throttle: 0.84 }),
    objective: (rt, f, d) => (rt.gateIndex < valleyGates.length ? `Fly through gate ${rt.gateIndex + 1} — ${d.nextGateM} m ahead.` : 'Course complete.'),
    rank: (rt) => (rt.time < 34 ? 'S' : rt.time < 45 ? 'A' : rt.time < 58 ? 'B' : 'C'),
  },
  {
    id: 'mach',
    name: 'SUPERSONIC DASH',
    tag: 'TIME TRIAL',
    op: 'SUPERSONIC DASH',
    desc: 'Light the afterburner and punch through Mach 1.6 before the window closes.',
    meta: 'TARGET <b>MACH 1.6</b> · 32 SEC',
    progKind: 'mach',
    progKey: 'MACH',
    timeLimit: 32,
    targetMach: 1.6,
    start: { type: 'air', x: -2600, y: 2600, z: 1400, headingDeg: 0, speed: 280, gearDown: false, throttle: 1.0 },
    objective: (rt, f) => `Hold afterburner (F) — reach Mach ${(1.6).toFixed(1)} (currently ${f.mach.toFixed(2)}).`,
    rank: (rt) => (rt.time < 10 ? 'S' : rt.time < 15 ? 'A' : rt.time < 21 ? 'B' : 'C'),
  },
  {
    id: 'landing',
    name: 'RETURN TO BASE',
    tag: 'TRAINING',
    op: 'RETURN TO BASE',
    desc: 'Fly the approach and grease a centered touchdown on Runway 36.',
    meta: 'RUNWAY 36 · <b>SINK &lt; 5.5 M/S</b>',
    progKind: 'landing',
    progKey: 'STATUS',
    start: { type: 'air', x: 0, y: 430, z: 5000, headingDeg: 0, speed: 105, gearDown: true, throttle: 0.42 },
    markers: [{ x: 0, y: RUNWAY.y + 8, z: 1250, label: 'RWY 36', color: '#5cf2a4' }],
    objective: (rt, f, d) => {
      if (f.onGround) return 'Touchdown confirmed — welcome home.';
      return `${(d.runwayDist / 1000).toFixed(1)} km to Runway 36 — ease down, keep the wings level.`;
    },
    rank: (rt) => {
      const sink = rt.landingSink ?? 99, off = rt.landingOffset ?? 99;
      if (sink <= 1.8 && off <= 8) return 'S';
      if (sink <= 3.2 && off <= 16) return 'A';
      if (sink <= 4.6 && off <= 24) return 'B';
      return 'C';
    },
  },
];

export function missionById(id) {
  return MISSIONS.find((m) => m.id === id) || MISSIONS[0];
}
