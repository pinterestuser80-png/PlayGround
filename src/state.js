// Persistent profile, career progression, records and procedural identity helpers.
import { RANKS, DIVISIONS, VEHICLES, GARAGE_ORDER, UNIFORMS, ACCESSORIES, ACHIEVEMENTS, SETTINGS_DEFAULT, pick  } from './data.js';
import { CITATIONS, FIRST_NAMES, LAST_NAMES, STREETS, VEH_MAKES, VEH_COLORS, CALL_TEMPLATES, POIS, VIOLATIONS } from './calls.js';

export const SAVE_KEY = 'hcp_patrol_save_v1';
export const SHIFT_START_MIN = 14 * 60;
export const SHIFT_END_MIN = 20 * 60;
export const SHIFT_LENGTH_MIN = SHIFT_END_MIN - SHIFT_START_MIN;

export function defaultProfile() {
  return {
    version: 1,
    name: 'Officer J. Carter',
    xp: 0,
    money: 500,
    division: 'patrol',
    vehicleId: 'patrol_sedan',
    uniform: 'patrol_short',
    accessories: { cap: true, bodycam: true },
    k9: { adopted: false, name: 'Rex', breed: 'shepherd', bond: 40, mood: 80, energy: 80 },
    achievements: [],
    stats: { calls: 0, stops: 0, citations: 0, arrests: 0, evidence: 0, shifts: 0, casesClosed: 0, promotions: 0, distance: 0, xpTotal: 0, rangePassed: 0 },
    settings: { ...SETTINGS_DEFAULT },
    shift: { number: 1, active: false, clock: SHIFT_START_MIN, elapsed: 0, earned: 0, xpEarned: 0, callsDone: 0, stopsDone: 0, citations: 0, arrests: 0 },
    records: { calls: [], citations: [], arrests: [], bookings: [], evidence: [], stops: [] },
    cases: [],
    history: [],
    session: null,
    counters: { call: 0, case: 0, evidence: 0, citation: 0, arrest: 0 },
  };
}

function mergeProfile(base, raw) {
  if (!raw || typeof raw !== 'object') return base;
  const out = { ...base };
  for (const key of ['name', 'xp', 'money', 'division', 'vehicleId', 'uniform']) if (raw[key] !== undefined && typeof raw[key] === typeof base[key]) out[key] = raw[key];
  for (const key of ['accessories', 'k9', 'stats', 'settings', 'shift', 'records', 'cases', 'counters']) {
    if (raw[key] && typeof raw[key] === 'object') {
      if (Array.isArray(base[key])) out[key] = Array.isArray(raw[key]) ? raw[key] : base[key];
      else out[key] = { ...base[key], ...raw[key] };
    }
  }
  out.history = Array.isArray(raw.history) ? raw.history : [];
  out.session = raw.session && typeof raw.session === 'object' && !Array.isArray(raw.session) ? raw.session : null;
  out.achievements = Array.isArray(raw.achievements) ? raw.achievements.filter(a => ACHIEVEMENTS.some(x => x.id === a)) : [];
  if (!Array.isArray(out.records.calls)) out.records.calls = [];
  if (!Array.isArray(out.records.citations)) out.records.citations = [];
  if (!Array.isArray(out.records.arrests)) out.records.arrests = [];
  if (!Array.isArray(out.records.bookings)) out.records.bookings = [];
  if (!Array.isArray(out.records.evidence)) out.records.evidence = [];
  if (!Array.isArray(out.records.stops)) out.records.stops = [];
  if (!Array.isArray(out.cases)) out.cases = [];
  if (!DIVISIONS.some(d => d.id === out.division)) out.division = 'patrol';
  if (!VEHICLES[out.vehicleId] || !GARAGE_ORDER.includes(out.vehicleId)) out.vehicleId = 'patrol_sedan';
  if (!UNIFORMS.some(u => u.id === out.uniform)) out.uniform = 'patrol_short';
  out.xp = Math.max(0, Number(out.xp) || 0);
  out.money = Math.max(0, Number(out.money) || 0);
  out.shift.clock = Math.min(SHIFT_END_MIN, Math.max(SHIFT_START_MIN, Number(out.shift.clock) || SHIFT_START_MIN));
  // drop any partially-corrupt counter values
  for (const k of Object.keys(out.counters)) out.counters[k] = Math.max(0, Math.floor(Number(out.counters[k]) || 0));
  return out;
}

export function loadProfile() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (raw) return mergeProfile(defaultProfile(), JSON.parse(raw));
  } catch (e) { /* corrupted or unavailable storage */ }
  return defaultProfile();
}

export function saveProfile(profile) {
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(profile)); return true; }
  catch (e) { return false; }
}

export function resetProfile() {
  try { localStorage.removeItem(SAVE_KEY); } catch (e) { /* ignore */ }
  return defaultProfile();
}

export function rankInfo(xp) {
  let index = 0;
  for (let i = 0; i < RANKS.length; i++) if (xp >= RANKS[i].minXp) index = i;
  const rank = RANKS[index], next = RANKS[index + 1] || null;
  const span = next ? next.minXp - rank.minXp : 1;
  const into = xp - rank.minXp;
  return { index, rank, next, into: next ? into : span, span, progress: next ? Math.max(0, Math.min(1, into / span)) : 1, isMax: !next };
}

export function addXp(profile, amount) {
  const gain = Math.max(0, Math.round(amount || 0));
  const before = rankInfo(profile.xp).index;
  profile.xp += gain;
  profile.stats.xpTotal = (profile.stats.xpTotal || 0) + gain;
  if (profile.shift?.active) profile.shift.xpEarned = (profile.shift.xpEarned || 0) + gain;
  const after = rankInfo(profile.xp).index;
  const promoted = [];
  for (let i = before + 1; i <= after; i++) promoted.push(RANKS[i]);
  if (promoted.length) profile.stats.promotions = (profile.stats.promotions || 0) + promoted.length;
  return { gain, before, after, promoted };
}

export function addMoney(profile, amount) {
  const gain = Math.round(amount || 0);
  profile.money = Math.max(0, (profile.money || 0) + gain);
  if (profile.shift?.active && gain > 0) profile.shift.earned = (profile.shift.earned || 0) + gain;
  return gain;
}

export function unlockAchievement(profile, id) {
  if (!ACHIEVEMENTS.some(a => a.id === id)) return null;
  if (profile.achievements.includes(id)) return null;
  profile.achievements.push(id);
  return ACHIEVEMENTS.find(a => a.id === id);
}

// Evaluates stat-driven achievements; returns newly unlocked definitions.
export function checkStatAchievements(profile) {
  const s = profile.stats, out = [];
  const test = (id, cond) => { if (cond) { const a = unlockAchievement(profile, id); if (a) out.push(a); } };
  test('first_shift', s.shifts >= 1);
  test('first_call', s.calls >= 1);
  test('five_calls', s.calls >= 5);
  test('twenty_calls', s.calls >= 20);
  test('first_stop', s.stops >= 1);
  test('first_citation', s.citations >= 1);
  test('first_arrest', s.arrests >= 1);
  test('evidence', s.evidence >= 5);
  test('case_closed', s.casesClosed >= 1);
  test('k9', !!profile.k9.adopted);
  test('range', s.rangePassed >= 1);
  test('promotion', s.promotions >= 1);
  return out;
}

const pad = (n, l = 3) => String(n).padStart(l, '0');
export function makePlate() {
  const L = 'ABCDEFGHJKLMNPRSTUVWXYZ';
  const a = L[Math.floor(Math.random() * L.length)], b = L[Math.floor(Math.random() * L.length)], c = L[Math.floor(Math.random() * L.length)];
  return `TX ${a}${b}${c} ${1000 + Math.floor(Math.random() * 8999)}`;
}
export function randomPerson(overrides = {}) {
  const first = pick(FIRST_NAMES), last = pick(LAST_NAMES);
  const year = 1958 + Math.floor(Math.random() * 47), month = 1 + Math.floor(Math.random() * 12), day = 1 + Math.floor(Math.random() * 28);
  const street = pick(STREETS), num = 100 + Math.floor(Math.random() * 8900);
  return {
    first, last, name: `${first} ${last}`,
    dob: `${String(month).padStart(2, '0')}/${String(day).padStart(2, '0')}/${year}`,
    license: `TX-${String(10000000 + Math.floor(Math.random() * 89999999))}`,
    address: `${num} ${street}, Houston, TX`,
    phone: `(713) 555-${pad(Math.floor(Math.random() * 10000), 4)}`,
    height: `${5 + Math.floor(Math.random() * 2)}'${Math.floor(Math.random() * 12)}"`,
    eyes: pick(['Brown', 'Green', 'Blue', 'Hazel']),
    ...overrides,
  };
}
export function randomVehicleRecord(overrides = {}) {
  const [make, model] = pick(VEH_MAKES);
  const color = pick(['Silver', 'Black', 'White', 'Red', 'Blue', 'Gray', 'Maroon', 'Green', 'Tan', 'Orange']);
  return { plate: makePlate(), make, model: `${make} ${model}`, color, year: 2012 + Math.floor(Math.random() * 14), ...overrides };
}
export function colorHexToName(hex) {
  const map = { 0xcfd2d6: 'Silver', 0x23272d: 'Black', 0x8a1f24: 'Maroon', 0x1c3e66: 'Blue', 0x6d737b: 'Gray', 0x2d4a38: 'Green', 0xb9a27a: 'Tan', 0xe8e5df: 'White', 0x6f2b8c: 'Purple', 0xb85c1c: 'Orange', 0x36919a: 'Teal', 0x4a4f57: 'Charcoal' };
  return map[hex] || 'Silver';
}
export function nextId(profile, key) { profile.counters[key] = (profile.counters[key] || 0) + 1; return profile.counters[key]; }
export function makeCallNumber(profile) { return `HCP-${profile.shift?.number || 1}-${pad(nextId(profile, 'call'), 4)}`; }
export function makeCaseNumber(profile) { return `CASE-${new Date().getFullYear()}-${pad(nextId(profile, 'case'), 4)}`; }
export function makeEvidenceNumber(profile) { return `EV-${pad(nextId(profile, 'evidence'), 5)}`; }

export function shiftDateLabel(profile) {
  const base = new Date();
  base.setDate(base.getDate() + Math.max(0, (profile.shift?.number || 1) - 1));
  return base.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

const RANGE_RESULTS = ['Qualified — Marksman', 'Qualified — Sharpshooter', 'Qualified — Expert', 'Qualified'];
export const RANGE_INFO = { cost: 0, xp: 120, rewards: RANGE_RESULTS };

export function buildNarrative(call, disposition, extra = '', profile = null) {
  const arrived = call.steps?.filter(s => s.done).length || 0;
  const dateText = profile ? shiftDateLabel(profile) : new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  const ev = call.evidence?.length ? ` Evidence collected: ${call.evidence.map(e => e.label).join('; ')}.` : ' No physical evidence was recovered.';
  const arrest = call.arrested ? ' The suspect was detained, advised of Miranda, and transported to Harris County Police Headquarters intake for booking.' : '';
  const disp = disposition === 'unfounded' ? ' The complaint was determined to be unfounded after investigation.' : disposition === 'advised' ? ' Involved parties were advised of their options and the call was cleared.' : disposition === 'citation' ? ' A citation was issued at the scene.' : ' The incident was investigated and resolved.';
  return `On ${dateText} at approximately ${call.timeLabel || '14:00'}, I responded to ${call.address} in reference to a ${call.title} (${call.code}). Dispatch reported: ${call.desc} Upon arrival I secured the scene and completed ${arrived} investigative step${arrived === 1 ? '' : 's'}.${ev}${arrest}${disp}${extra ? ' ' + extra.trim() : ''}\n\nReporting Officer: ${call.officer || 'Officer J. Carter'} — #${call.badge || '4417'}`;
}

export function caseStatusLabel(c) { return c.status === 'closed' ? 'Closed' : 'Open'; }
export function divisionById(id) { return DIVISIONS.find(d => d.id === id) || DIVISIONS[0]; }
export function divisionBonus(call, profile) {
  const div = profile.division;
  const kind = call.kind;
  if (div === 'patrol') return 1.05;
  if (div === 'cid' && ['interview', 'alarm', 'lost'].includes(kind)) return 1.15;
  if (div === 'community' && ['welfare', 'disturbance', 'animal', 'lostchild'].includes(kind)) return 1.1;
  if (div === 'k9' && ['alarm', 'lost', 'lostchild', 'animal'].includes(kind)) return 1.15;
  if (div === 'highway' && ['traffic', 'major', 'vehicle'].includes(kind) && call.poi.tags.includes('highway')) return 1.1;
  if (div === 'sro' && call.poi.tags.includes('school')) return 1.1;
  if (div === 'marine' && call.poi.district === 'riverpark') return 1.15;
  if (div === 'aviation' && ['major', 'fire'].includes(kind)) return 1.2;
  if (div === 'emergency' && call.priority === 1) return 1.15;
  return 1;
}
export { CALL_TEMPLATES, POIS, CITATIONS, VIOLATIONS, VEH_MAKES, STREETS, ACHIEVEMENTS, RANKS, DIVISIONS, VEHICLES, GARAGE_ORDER, UNIFORMS, ACCESSORIES };
