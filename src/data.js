// Core constants, career data and vehicle specifications.
export const BLOCK = 120;
export const GRID_MIN = -4;
export const GRID_MAX = 4;
export const WORLD_LIMIT = 720;
export const ROAD_Y = 0.09;
export const SIDEWALK = 5.2;

export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const dist2 = (ax, az, bx, bz) => Math.hypot(ax - bx, az - bz);
export const rnd = (a = 1, b) => (b === undefined ? Math.random() * a : a + Math.random() * (b - a));
export const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
export const clampGrid = (v) => clamp(v, GRID_MIN, GRID_MAX);
export const nodePos = (i, j) => ({ x: i * BLOCK, z: j * BLOCK });
export const blockCenter = (bx, bz) => ({ x: bx * BLOCK + 60, z: bz * BLOCK + 60 });
export function angleLerp(a, b, t) {
  let d = ((b - a + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (d < -Math.PI) d += Math.PI * 2;
  return a + d * t;
}
export const fmtMoney = (n) => '$' + Math.round(n).toLocaleString('en-US');
export const fmtTime = (h) => {
  const hours = Math.floor(((h % 24) + 24) % 24);
  const mins = Math.floor((h - Math.floor(h)) * 60);
  const ampm = hours >= 12 ? 'PM' : 'AM';
  let hh = hours % 12; if (hh === 0) hh = 12;
  return `${hh}:${String(mins).padStart(2, '0')} ${ampm}`;
};

export function roadHalf(lineIndex) {
  const a = Math.abs(lineIndex);
  if (a === 4) return 14;
  if (lineIndex === 0) return 11;
  return 9.5;
}

export function districtOf(bx, bz) {
  if (bx === -2 && bz === -2) return 'station';
  if (bx === 1 && bz === -2) return 'hospital';
  if (bx === -3 && bz === -2) return 'school';
  if (bx === -2 && bz === 0) return 'park';
  if (bx === 2 && bz === 0) return 'mall';
  if (bx === 2 && bz === -1) return 'gas';
  if (bx === 2 && bz === 1) return 'fastfood';
  if (bx === 3 && bz === 0) return 'hotel';
  if (bx === 2 && bz === -3) return 'apartments';
  if (bx === -1 && bz === 1) return 'construction';
  if (bx === -3 && bz === 1) return 'firestation';
  if (bx === 3 && bz === -1) return 'market';
  if (bx === 3 && bz === 1) return 'autoshop';
  if (bx >= -2 && bx <= 1 && bz >= -2 && bz <= 1) return 'downtown';
  if (bz === 2 && bx >= -2 && bx <= 3) return 'riverpark';
  if (bz === 2) return 'industrial';
  if (bz === 3) return bx === -4 ? 'woodland' : 'industrial';
  if (bx >= 2) return bz <= -2 ? 'suburban' : 'commercial';
  if (bz <= -3) return 'residential';
  if (bx <= -3) return bz <= -1 ? 'residential' : 'industrial';
  if (bz >= 1) return 'industrial';
  return 'commercial';
}

export const DISTRICT_LABELS = {
  station: 'Police Headquarters', hospital: 'Memorial Medical Center', school: 'Sam Houston High School',
  park: 'Discovery Green Park', mall: 'Lone Star Mall', gas: 'Lone Star Fuel', fastfood: 'Burger Row',
  hotel: 'Hotel Houstonian', apartments: 'Bayou Oaks Apartments', construction: 'Downtown Construction',
  firestation: 'Fire Station 14', market: 'Lone Star Market', autoshop: 'Gulf Coast Auto',
  downtown: 'Downtown Houston', residential: 'Residential District', suburban: 'Suburban Heights',
  commercial: 'Commerce District', industrial: 'Ship Channel Industrial', riverpark: 'Buffalo Bayou Park',
  woodland: 'Piney Woods', rural: 'Harris County Rural',
};

// ---------- Career ranks (index = rank) ----------
export const RANKS = [
  { name: 'Recruit', minXp: 0, salary: 980, insignia: '1' },
  { name: 'Probationary Officer', minXp: 250, salary: 1180, insignia: '2' },
  { name: 'Police Officer', minXp: 650, salary: 1420, insignia: '3' },
  { name: 'Senior Officer', minXp: 1300, salary: 1680, insignia: '4' },
  { name: 'Corporal', minXp: 2200, salary: 1920, insignia: '5' },
  { name: 'Sergeant', minXp: 3500, salary: 2240, insignia: '6' },
  { name: 'Lieutenant', minXp: 5200, salary: 2620, insignia: '7' },
  { name: 'Captain', minXp: 7400, salary: 3050, insignia: '8' },
  { name: 'Division Commander', minXp: 10200, salary: 3580, insignia: '9' },
  { name: 'Chief of Police', minXp: 14000, salary: 4200, insignia: '10' },
];

export const DIVISIONS = [
  { id: 'patrol', name: 'Patrol Division', icon: 'shield', req: 0, desc: 'Respond to calls for service across all districts. The backbone of the department.', vehicle: 'patrol_sedan', bonus: 'Patrol XP +5%' },
  { id: 'traffic', name: 'Traffic Division', icon: 'cone', req: 0, desc: 'Enforce traffic laws, work collisions and keep the highways moving.', vehicle: 'traffic', bonus: 'Citation pay +15%' },
  { id: 'community', name: 'Community Policing', icon: 'heart', req: 0, desc: 'Build trust in neighborhoods and resolve quality-of-life calls.', vehicle: 'patrol_suv', bonus: 'Conduct score +10%' },
  { id: 'cid', name: 'Criminal Investigations', icon: 'search', req: 2, desc: 'Follow evidence, interview witnesses and close complex cases.', vehicle: 'unmarked', bonus: 'Investigation XP +15%' },
  { id: 'k9', name: 'K9 Division', icon: 'paw', req: 3, desc: 'Work alongside a trained police dog on searches and patrol.', vehicle: 'k9', bonus: 'K9 search speed +25%' },
  { id: 'highway', name: 'Highway Patrol', icon: 'road', req: 3, desc: 'Own the beltway and interchanges. High-speed enforcement.', vehicle: 'highway', bonus: 'Highway response XP +10%' },
  { id: 'sro', name: 'School Resource Officers', icon: 'school', req: 2, desc: 'Mentor students and keep campuses safe.', vehicle: 'patrol_suv', bonus: 'Community calls +10% XP' },
  { id: 'marine', name: 'Marine Patrol', icon: 'wave', req: 4, desc: 'Patrol the bayous and waterways of Harris County.', vehicle: 'pickup', bonus: 'River calls +15% XP' },
  { id: 'aviation', name: 'Aviation Support', icon: 'heli', req: 5, desc: 'Observe from above and coordinate incidents from the air.', vehicle: 'supervisor', bonus: 'Air support XP +20%' },
  { id: 'emergency', name: 'Emergency Management', icon: 'alert', req: 5, desc: 'Coordinate multi-agency response to major emergencies.', vehicle: 'emergency', bonus: 'Major call XP +15%' },
];

// ---------- Vehicle specs ----------
export const VEHICLES = {
  patrol_sedan: {
    id: 'patrol_sedan', name: 'Patrol Sedan', short: 'Unit 2A-14', cls: 'sedan', req: 0, agency: 'HCP', livery: 'patrol',
    desc: 'Marked rapid-response sedan. Balanced handling and a full emergency package.',
    paint: 0xf2f4f6, paint2: 0x10233f, maxSpeed: 50, accel: 11.5, brake: 26, grip: 7.4, steer: 2.15, mass: 1720, length: 4.9, width: 1.95, height: 1.46, wheelR: 0.34, fuelUse: 1.0,
    emergency: true, pushbar: true, cage: true, spotlight: true, unit: '2A-14', seats: 5,
  },
  patrol_suv: {
    id: 'patrol_suv', name: 'Patrol SUV', short: 'Unit 2A-22', cls: 'suv', req: 1, agency: 'HCP', livery: 'patrol',
    desc: 'Utility police SUV with extra ground clearance and room for equipment.',
    paint: 0xf2f3f5, paint2: 0x10233f, maxSpeed: 45, accel: 9.8, brake: 24, grip: 6.8, steer: 1.95, mass: 2180, length: 4.95, width: 2.02, height: 1.8, wheelR: 0.4, fuelUse: 1.15,
    emergency: true, pushbar: true, cage: true, spotlight: true, unit: '2A-22', seats: 5,
  },
  highway: {
    id: 'highway', name: 'Highway Interceptor', short: 'Unit 4H-07', cls: 'sedan', req: 2, agency: 'HCT', livery: 'highway',
    desc: 'Highway patrol cruiser tuned for pursuit and long beltway shifts.',
    paint: 0x0e2748, paint2: 0xe8eef5, maxSpeed: 57, accel: 12.6, brake: 28, grip: 7.8, steer: 2.15, mass: 1780, length: 4.95, width: 1.98, height: 1.42, wheelR: 0.34, fuelUse: 1.1,
    emergency: true, pushbar: true, cage: true, spotlight: true, unit: '4H-07', seats: 5,
  },
  unmarked: {
    id: 'unmarked', name: 'Unmarked Sedan', short: 'Unit 6C-31', cls: 'sedan', req: 3, agency: 'HCP', livery: 'unmarked',
    desc: 'Low-profile detective vehicle with concealed emergency lighting.',
    paint: 0x32373d, paint2: 0x1a1d21, maxSpeed: 50, accel: 11.0, brake: 25, grip: 7.2, steer: 2.1, mass: 1680, length: 4.85, width: 1.92, height: 1.44, wheelR: 0.34, fuelUse: 0.95,
    emergency: true, pushbar: false, cage: false, spotlight: false, unit: '6C-31', seats: 5,
  },
  pickup: {
    id: 'pickup', name: 'Patrol Pickup', short: 'Unit 2R-09', cls: 'pickup', req: 3, agency: 'HCP', livery: 'pickup',
    desc: 'Rugged four-door pickup for rural sectors and equipment transport.',
    paint: 0xf1f2f2, paint2: 0x12304f, maxSpeed: 43, accel: 9.2, brake: 22, grip: 6.2, steer: 1.85, mass: 2450, length: 5.5, width: 2.06, height: 1.86, wheelR: 0.42, fuelUse: 1.3,
    emergency: true, pushbar: true, spotlight: true, unit: '2R-09', seats: 5,
  },
  traffic: {
    id: 'traffic', name: 'Traffic Enforcement', short: 'Unit 3T-12', cls: 'sedan', req: 2, agency: 'HCT', livery: 'traffic',
    desc: 'Traffic enforcement cruiser with high-visibility markings and radar.',
    paint: 0xf5f6f1, paint2: 0xe6b422, maxSpeed: 52, accel: 11.4, brake: 26, grip: 7.5, steer: 2.15, mass: 1740, length: 4.9, width: 1.95, height: 1.45, wheelR: 0.34, fuelUse: 1.0,
    emergency: true, pushbar: true, cage: true, spotlight: true, unit: '3T-12', seats: 5,
  },
  k9: {
    id: 'k9', name: 'K9 Patrol SUV', short: 'Unit 7K-04', cls: 'suv', req: 4, agency: 'HCP', livery: 'k9',
    desc: 'K9-equipped SUV with kennel insert and a rear weather hood for your partner.',
    paint: 0x172b45, paint2: 0xd9b23a, maxSpeed: 46, accel: 9.7, brake: 24, grip: 6.9, steer: 1.95, mass: 2240, length: 5.0, width: 2.02, height: 1.84, wheelR: 0.4, fuelUse: 1.15,
    emergency: true, pushbar: true, cage: true, spotlight: true, unit: '7K-04', seats: 5,
  },
  supervisor: {
    id: 'supervisor', name: 'Supervisor Unit', short: 'Unit 1L-01', cls: 'suv', req: 5, agency: 'HCP', livery: 'supervisor',
    desc: 'Sergeant / Lieutenant command vehicle with mobile data terminal.',
    paint: 0xd9dde1, paint2: 0x142b47, maxSpeed: 46, accel: 9.5, brake: 24, grip: 6.9, steer: 1.95, mass: 2250, length: 4.95, width: 2.02, height: 1.82, wheelR: 0.4, fuelUse: 1.15,
    emergency: true, pushbar: true, cage: false, spotlight: true, unit: '1L-01', seats: 5,
  },
  transport: {
    id: 'transport', name: 'Transport Van', short: 'Unit 5V-18', cls: 'van', req: 5, agency: 'HCP', livery: 'transport',
    desc: 'Secure prisoner transport van with rear holding compartment.',
    paint: 0xeff1f3, paint2: 0x0f2744, maxSpeed: 38, accel: 7.8, brake: 21, grip: 6.0, steer: 1.75, mass: 2850, length: 5.65, width: 2.06, height: 2.18, wheelR: 0.38, fuelUse: 1.35,
    emergency: true, pushbar: true, cage: true, spotlight: true, unit: '5V-18', seats: 5,
  },
  emergency: {
    id: 'emergency', name: 'Emergency Response', short: 'Unit 1E-03', cls: 'suv', req: 6, agency: 'HCP', livery: 'emergency',
    desc: 'Heavy emergency response SUV with command lighting and rescue gear.',
    paint: 0x161a1f, paint2: 0xe8b628, maxSpeed: 47, accel: 10.0, brake: 25, grip: 7.0, steer: 1.95, mass: 2400, length: 5.0, width: 2.05, height: 1.92, wheelR: 0.43, fuelUse: 1.25,
    emergency: true, pushbar: true, cage: true, spotlight: true, unit: '1E-03', seats: 5,
  },
  // Service vehicles used for scenes / the world, not in the player garage
  ambulance: {
    id: 'ambulance', name: 'EMS Ambulance', cls: 'van', livery: 'ems', paint: 0xf2f2ee, paint2: 0xc3202a, maxSpeed: 38, accel: 8, brake: 21, grip: 6, steer: 1.7, mass: 2900, length: 5.7, width: 2.1, height: 2.35, wheelR: 0.4, emergency: true, unit: 'EMS-12', seats: 4,
  },
  fire: {
    id: 'fire', name: 'Fire Engine', cls: 'fire', livery: 'fire', paint: 0xb51e22, paint2: 0xe9e9e5, maxSpeed: 34, accel: 6.5, brake: 20, grip: 5.8, steer: 1.5, mass: 8200, length: 7.6, width: 2.4, height: 2.9, wheelR: 0.46, emergency: true, unit: 'E-14', seats: 4,
  },
};

export const GARAGE_ORDER = ['patrol_sedan', 'patrol_suv', 'traffic', 'highway', 'unmarked', 'pickup', 'k9', 'supervisor', 'transport', 'emergency'];

export const VEHICLE_CLASS = {
  sedan: { label: 'Sedan', handling: 'Balanced' }, suv: { label: 'SUV', handling: 'Stable · heavy' },
  pickup: { label: 'Pickup', handling: 'Rugged' }, van: { label: 'Van', handling: 'Slow · heavy' },
};

// ---------- Uniforms & equipment ----------
export const UNIFORMS = [
  { id: 'patrol_short', name: 'Standard Patrol — Short Sleeve', req: 0, shirt: 0x18263c, pants: 0x121a28, accent: 0xd9b43a, sleeve: 'short', desc: 'Navy short-sleeve duty shirt with HCP patch.' },
  { id: 'patrol_long', name: 'Standard Patrol — Long Sleeve', req: 0, shirt: 0x17243a, pants: 0x121a28, accent: 0xd9b43a, sleeve: 'long', desc: 'Navy long-sleeve duty shirt for evening shifts.' },
  { id: 'traffic', name: 'Traffic Officer', req: 1, shirt: 0xd9b43a, pants: 0x132238, accent: 0xe7e9ec, sleeve: 'long', vest: true, desc: 'High-visibility traffic yellow with reflective markings.' },
  { id: 'winter', name: 'Winter Duty Uniform', req: 2, shirt: 0x101827, pants: 0x0e141f, accent: 0xd9b43a, sleeve: 'long', coat: true, desc: 'Insulated duty jacket with fleece collar.' },
  { id: 'rain', name: 'Rain Jacket', req: 1, shirt: 0x1f4d3e, pants: 0x101a24, accent: 0xdcec52, sleeve: 'long', rain: true, desc: 'Waterproof high-visibility rain shell.' },
  { id: 'detective', name: 'Detective Clothing', req: 2, shirt: 0x2c3038, pants: 0x25282e, accent: 0x9aa3ad, sleeve: 'long', plain: true, tie: true, desc: 'Business suit with badge and shoulder holster.' },
  { id: 'supervisor', name: 'Supervisor Uniform', req: 4, shirt: 0xeef0f2, pants: 0x121a28, accent: 0xd9b43a, sleeve: 'long', whiteShirt: true, desc: 'White command shirt with gold rank insignia.' },
  { id: 'tactical', name: 'Tactical Protective Clothing', req: 3, shirt: 0x1a2222, pants: 0x141a1a, accent: 0x8d9b45, sleeve: 'long', vest: true, tactical: true, desc: 'Protective vest and utility uniform for high-risk calls.' },
  { id: 'sro', name: 'School Resource Officer', req: 2, shirt: 0x1c3653, pants: 0x1a1f27, accent: 0xe0b63c, sleeve: 'short', desc: 'Comfortable campus duty uniform with school liaison patch.' },
  { id: 'marine', name: 'Marine Patrol', req: 4, shirt: 0x1c4b66, pants: 0x1b2d3a, accent: 0xe4e7e8, sleeve: 'short', desc: 'Quick-dry marine patrol uniform.' },
];

export const ACCESSORIES = [
  { id: 'cap', name: 'Duty Cap', req: 0 }, { id: 'sunglasses', name: 'Sunglasses', req: 0 },
  { id: 'bodycam', name: 'Body Camera', req: 0 }, { id: 'vest', name: 'Protective Vest', req: 0 },
  { id: 'gloves', name: 'Tactical Gloves', req: 1 }, { id: 'highvis', name: 'Reflective Overshirt', req: 2 },
];

export const EQUIPMENT_ITEMS = [
  { id: 'radio', name: 'Patrol Radio', cat: 'Duty Belt', icon: 'radio', auth: 'All sworn personnel', cond: 96, desc: 'Encrypted county radio. Monitor and transmit on multiple channels.' },
  { id: 'bodycam', name: 'Body-Worn Camera', cat: 'Duty Belt', icon: 'camera', auth: 'All sworn personnel', cond: 100, desc: 'Records contacts and incidents for later review in the case file.' },
  { id: 'flashlight', name: 'Patrol Flashlight', cat: 'Duty Belt', icon: 'flash', auth: 'All sworn personnel', cond: 92, desc: 'High-output handheld light. Toggle in the field with [K].' },
  { id: 'baton', name: 'Traffic Baton', cat: 'Duty Belt', icon: 'baton', auth: 'Traffic certified', cond: 98, desc: 'Illuminated traffic control wand for intersections and scenes.' },
  { id: 'vest', name: 'Protective Vest', cat: 'Apparel', icon: 'vest', auth: 'All sworn personnel', cond: 89, desc: 'Ballistic-resistant duty vest worn under the uniform shirt.' },
  { id: 'belt', name: 'Duty Belt', cat: 'Apparel', icon: 'belt', auth: 'All sworn personnel', cond: 94, desc: 'Load-bearing belt with pouches for radio, cuffs, light and medical gear.' },
  { id: 'cuffs', name: 'Handcuffs', cat: 'Duty Belt', icon: 'cuffs', auth: 'All sworn personnel', cond: 100, desc: 'Standard restraint device. Used during compliant arrests.' },
  { id: 'firstaid', name: 'First-Aid Kit', cat: 'Duty Belt', icon: 'medkit', auth: 'All sworn personnel', cond: 100, desc: 'Trauma dressing and basic life support supplies. Restocked at HQ.' },
  { id: 'cones', name: 'Portable Traffic Cones', cat: 'Vehicle', icon: 'cone', auth: 'All sworn personnel', cond: 100, qty: 4, desc: 'Deployable road safety cones for collisions and construction zones.' },
  { id: 'pistol', name: 'HCP-9 Service Pistol', cat: 'Duty Firearms', icon: 'pistol', auth: 'Range qualification required', cond: 97, fictional: true, desc: 'Fictional 9mm service pistol category. Authorized for duty and range training only.' },
  { id: 'longgun', name: 'HCP-5 Patrol Long Gun', cat: 'Duty Firearms', icon: 'rifle', auth: 'Senior officer + range qualification', cond: 95, fictional: true, desc: 'Fictional patrol long-gun category. Stored securely in vehicle rack; used at the training range.' },
];

export const ACHIEVEMENTS = [
  { id: 'first_shift', name: 'Sworn In', desc: 'Complete your first shift.', icon: 'badge' },
  { id: 'first_call', name: 'First Responder', desc: 'Resolve your first call for service.', icon: 'radio' },
  { id: 'five_calls', name: 'Beat Cop', desc: 'Resolve 5 calls for service.', icon: 'shield' },
  { id: 'first_stop', name: 'Lights & Siren', desc: 'Complete a traffic stop.', icon: 'lightbar' },
  { id: 'first_citation', name: 'Paper Trail', desc: 'Issue a traffic citation.', icon: 'doc' },
  { id: 'first_arrest', name: 'Cuffs On', desc: 'Book a suspect at intake.', icon: 'cuffs' },
  { id: 'evidence', name: 'Chain of Custody', desc: 'Collect 5 pieces of evidence.', icon: 'evidence' },
  { id: 'case_closed', name: 'Case Closed', desc: 'Close an investigation case file.', icon: 'folder' },
  { id: 'k9', name: 'K9 Handler', desc: 'Adopt a K9 partner.', icon: 'paw' },
  { id: 'range', name: 'Range Qualified', desc: 'Pass a range qualification course.', icon: 'target' },
  { id: 'promotion', name: 'Brass', desc: 'Earn a promotion.', icon: 'star' },
  { id: 'twenty_calls', name: 'Harris County Legend', desc: 'Resolve 20 calls for service.', icon: 'trophy' },
];

export const SETTINGS_DEFAULT = {
  quality: 'high', master: 0.8, sfx: 0.8, radio: 0.75, music: 0.35, sensitivity: 1.0, invertY: false,
  touch: 'auto', leftHanded: false, hudScale: 1.0, showRoute: true, cameraShake: true, tutorial: true, timeMode: 'dynamic',
};
