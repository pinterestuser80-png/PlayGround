// ---------------------------------------------------------------------------
// HARD IMPACT — aircraft, scenario and crew data
// ---------------------------------------------------------------------------

export const AIRCRAFT = [
  {
    id: 'skyhawk', name: 'Skylark 172', maker: 'Skylark Aviation', klass: 'SINGLE-ENGINE PROP', code: 'SL-172',
    role: 'Flight trainer & bush plane', tagline: 'Honest, forgiving, and happy to fly low.',
    description: 'A high-wing, fixed-gear trainer with gentle stall behaviour. Perfect for learning the controls before you bend something expensive.',
    stats: { speed: 26, weight: 10, agility: 72, capacity: 8 }, seats: { rows: 2, letters: ['A', 'B'] }, crewInSeats: true, extraCrew: 0, cargo: false,
    mass: 1150, maxThrust: 3900, stallSpeed: 24, CLmax: 1.5, CD0: 0.032, pitchRate: 1.05, rollRate: 1.75, yawRate: 0.62, vne: 92, gLimit: 3.8, cameraDist: 17,
    length: 10.4, radius: 0.72, noseFrac: 0.14, tailFrac: 0.30, tailRadius: 0.2, tailUp: 0, hump: false,
    wing: { span: 13.2, rootChord: 2.0, tipChord: 1.25, sweep: 0, dihedral: 2.2, thickness: 0.13, flex: 0.04, winglet: false, struts: true, y: 0.64, z: 0.45 },
    engines: { mount: 'nose', type: 'prop', count: 1, positions: [0], size: 0.88, blades: 2 },
    tail: { type: 'conventional', finHeight: 1.95, finRoot: 1.5, finTip: 0.75, finSweep: 28, stabSpan: 4.1, stabRoot: 1.05, stabTip: 0.58, stabSweep: 8, stabY: 0.22 },
    gear: { type: 'tricycle', retract: false, height: 1.18, mainX: 1.45, mainZ: 0.95, noseZ: -3.15, wheelRadius: 0.33, strut: 0.52 },
    interior: { rows: 2, cols: 2, cargoZone: false }, pilotStyle: 'civil',
    livery: { primary: '#f4f1e8', wing: '#ede9de', fin: '#f4f1e8', belly: '#c8ccd0', stripe: '#1b3a5c', accent: '#e4572e', engine: '#f4f1e8', glass: '#12212f', brand: 'SKYLARK', reg: 'N172PC' }
  },
  {
    id: 'baron', name: 'Meridian 58', maker: 'Meridian Aircraft', klass: 'TWIN-ENGINE PROP', code: 'M-58',
    role: 'Executive light twin', tagline: 'Two engines, one very smooth ride.',
    description: 'A low-wing twin with counter-rotating props, retractable gear and enough power to get you into trouble quickly.',
    stats: { speed: 44, weight: 18, agility: 68, capacity: 14 }, seats: { rows: 3, letters: ['A', 'B'] }, crewInSeats: true, extraCrew: 0, cargo: false,
    mass: 2100, maxThrust: 6600, stallSpeed: 28, CLmax: 1.45, CD0: 0.028, pitchRate: 0.95, rollRate: 1.65, yawRate: 0.56, vne: 112, gLimit: 4.2, cameraDist: 20,
    length: 11.6, radius: 0.86, noseFrac: 0.15, tailFrac: 0.32, tailRadius: 0.16, tailUp: 0, hump: false,
    wing: { span: 15.4, rootChord: 2.2, tipChord: 1.15, sweep: 4, dihedral: 4.2, thickness: 0.12, flex: 0.035, winglet: false, struts: false, y: -0.24, z: 0.55 },
    engines: { mount: 'wing', type: 'prop', count: 2, positions: [0.29], size: 0.98, blades: 3 },
    tail: { type: 'conventional', finHeight: 2.2, finRoot: 1.8, finTip: 0.85, finSweep: 30, stabSpan: 4.9, stabRoot: 1.25, stabTip: 0.62, stabSweep: 10, stabY: 0.2 },
    gear: { type: 'tricycle', retract: true, height: 1.68, mainX: 1.5, mainZ: 1.15, noseZ: -3.35, wheelRadius: 0.34, strut: 0.6 },
    interior: { rows: 3, cols: 2, cargoZone: false }, pilotStyle: 'civil',
    livery: { primary: '#f6f7f8', wing: '#e3e6ea', fin: '#16355c', belly: '#b8c0c9', stripe: '#16355c', accent: '#d7a94b', engine: '#16355c', glass: '#0e1e2b', brand: 'MERIDIAN', reg: 'N58MR' }
  },
  {
    id: 'regional', name: 'Horizon RJ-200', maker: 'Horizon Jet', klass: 'REGIONAL PASSENGER JET', code: 'RJ-200',
    role: 'Short-haul regional airliner', tagline: 'The workhorse of the coastal shuttle.',
    description: 'A nimble rear-engine regional jet with a T-tail. Climbs fast, lands short, and rewards smooth hands on the controls.',
    stats: { speed: 68, weight: 48, agility: 56, capacity: 32 }, seats: { rows: 8, letters: ['A', 'C', 'D'] }, crewInSeats: false, extraCrew: 3, cargo: true,
    mass: 23000, maxThrust: 112000, stallSpeed: 50, CLmax: 1.55, CD0: 0.023, pitchRate: 0.68, rollRate: 1.15, yawRate: 0.42, vne: 195, gLimit: 3.6, cameraDist: 44,
    length: 22.4, radius: 1.36, noseFrac: 0.13, tailFrac: 0.34, tailRadius: 0.18, tailUp: 0.35, hump: false,
    wing: { span: 21.6, rootChord: 3.7, tipChord: 1.4, sweep: 22, dihedral: 4.5, thickness: 0.11, flex: 0.045, winglet: true, struts: false, y: -0.42, z: 0.35 },
    engines: { mount: 'rear', type: 'jet', count: 2, positions: [0], size: 1.05, blades: 16 },
    tail: { type: 't-tail', finHeight: 4.8, finRoot: 3.5, finTip: 1.35, finSweep: 38, stabSpan: 7.8, stabRoot: 2.05, stabTip: 0.95, stabSweep: 26, stabY: 0.92 },
    gear: { type: 'tricycle', retract: true, height: 2.82, mainX: 1.68, mainZ: 0.95, noseZ: -7.15, wheelRadius: 0.52, strut: 0.95 },
    interior: { rows: 8, cols: 3, cargoZone: true }, pilotStyle: 'airline',
    livery: { primary: '#f6f7f5', wing: '#d7dce2', fin: '#0d6e73', belly: '#aeb6bf', stripe: '#0d6e73', accent: '#f26b4a', engine: '#e9edf0', glass: '#0d1a26', brand: 'HORIZON', reg: 'N200HZ' }
  },
  {
    id: 'airliner', name: 'AeroLine 480', maker: 'AeroLine Industries', klass: 'LARGE PASSENGER AIRLINER', code: 'AL-480',
    role: 'Long-haul wide-body flagship', tagline: 'Four engines. Three decks of trouble.',
    description: 'A four-engine wide-body with unmistakable upper-deck hump. Heavy, majestic, and very difficult to stop once it starts falling.',
    stats: { speed: 86, weight: 100, agility: 24, capacity: 100 }, seats: { rows: 10, letters: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'] }, crewInSeats: false, extraCrew: 6, cargo: true,
    mass: 185000, maxThrust: 520000, stallSpeed: 64, CLmax: 1.62, CD0: 0.021, pitchRate: 0.42, rollRate: 0.62, yawRate: 0.27, vne: 225, gLimit: 3.2, cameraDist: 82,
    length: 42.0, radius: 2.72, noseFrac: 0.11, tailFrac: 0.33, tailRadius: 0.16, tailUp: 0.18, hump: true,
    wing: { span: 40.0, rootChord: 7.8, tipChord: 2.25, sweep: 32, dihedral: 5.5, thickness: 0.1, flex: 0.075, winglet: true, struts: false, y: -1.02, z: 1.15 },
    engines: { mount: 'wing', type: 'jet', count: 4, positions: [0.23, 0.39], size: 1.75, blades: 20 },
    tail: { type: 'conventional', finHeight: 8.6, finRoot: 7.2, finTip: 2.4, finSweep: 42, stabSpan: 15.6, stabRoot: 4.0, stabTip: 1.55, stabSweep: 34, stabY: 0.72 },
    gear: { type: 'tricycle', retract: true, height: 4.25, mainX: 2.95, mainZ: 2.2, noseZ: -12.6, wheelRadius: 0.72, strut: 1.15, bogie: true },
    interior: { rows: 10, cols: 8, cargoZone: true }, pilotStyle: 'airline',
    livery: { primary: '#f7f6f1', wing: '#d8dce1', fin: '#122a4c', belly: '#aeb5be', stripe: '#122a4c', accent: '#e8b24c', engine: '#eef0f2', glass: '#0c1824', brand: 'AEROLINE', reg: 'N480AL' }
  },
  {
    id: 'cargo', name: 'FreightMaster 777F', maker: 'FreightMaster', klass: 'HEAVY CARGO AIRCRAFT', code: 'FM-77F',
    role: 'Intercontinental freighter', tagline: 'No windows. No passengers. All payload.',
    description: 'A giant twin-engine freighter built around cargo volume. Its long fuselage and heavy payload make every landing feel earned.',
    stats: { speed: 82, weight: 96, agility: 26, capacity: 82 }, seats: { rows: 0, letters: [] }, crewInSeats: false, extraCrew: 4, cargo: true, crewOnly: true,
    mass: 178000, maxThrust: 480000, stallSpeed: 66, CLmax: 1.55, CD0: 0.022, pitchRate: 0.4, rollRate: 0.58, yawRate: 0.25, vne: 220, gLimit: 3.1, cameraDist: 80,
    length: 40.0, radius: 2.78, noseFrac: 0.12, tailFrac: 0.32, tailRadius: 0.17, tailUp: 0.22, hump: false,
    wing: { span: 38.0, rootChord: 7.5, tipChord: 2.3, sweep: 31, dihedral: 5.2, thickness: 0.1, flex: 0.08, winglet: true, struts: false, y: -1.0, z: 1.0 },
    engines: { mount: 'wing', type: 'jet', count: 2, positions: [0.3], size: 2.25, blades: 22 },
    tail: { type: 'conventional', finHeight: 8.4, finRoot: 6.8, finTip: 2.3, finSweep: 41, stabSpan: 15.0, stabRoot: 3.9, stabTip: 1.55, stabSweep: 33, stabY: 0.68 },
    gear: { type: 'tricycle', retract: true, height: 4.25, mainX: 3.0, mainZ: 2.1, noseZ: -12.2, wheelRadius: 0.74, strut: 1.15, bogie: true },
    interior: { rows: 0, cols: 0, cargoZone: true }, pilotStyle: 'cargo',
    livery: { primary: '#d7dbe0', wing: '#c4c9cf', fin: '#232c36', belly: '#8e979f', stripe: '#ff8a1f', accent: '#ff8a1f', engine: '#5a636d', glass: '#0d1822', brand: 'FREIGHTMASTER', reg: 'N777FM' }
  },
  {
    id: 'military', name: 'Atlas C-17', maker: 'Atlas Aeronautics', klass: 'MILITARY TRANSPORT', code: 'AT-C17',
    role: 'Strategic heavy airlifter', tagline: 'Rough strips, heavy cargo, no complaints.',
    description: 'A high-wing, four-engine military transport with a T-tail and upswept rear ramp. Built to operate from short, unfinished runways.',
    stats: { speed: 76, weight: 88, agility: 34, capacity: 70 }, seats: { rows: 8, letters: ['A', 'B', 'C', 'D'] }, crewInSeats: false, extraCrew: 4, cargo: true,
    mass: 150000, maxThrust: 470000, stallSpeed: 60, CLmax: 1.66, CD0: 0.027, pitchRate: 0.46, rollRate: 0.62, yawRate: 0.28, vne: 205, gLimit: 3.4, cameraDist: 78,
    length: 38.0, radius: 2.62, noseFrac: 0.12, tailFrac: 0.34, tailRadius: 0.2, tailUp: 0.55, hump: false,
    wing: { span: 39.0, rootChord: 7.0, tipChord: 2.55, sweep: 25, dihedral: 3.2, thickness: 0.12, flex: 0.07, winglet: true, struts: false, y: 2.08, z: 0.7 },
    engines: { mount: 'wing', type: 'jet', count: 4, positions: [0.215, 0.375], size: 1.62, blades: 18 },
    tail: { type: 't-tail', finHeight: 8.0, finRoot: 6.6, finTip: 2.4, finSweep: 38, stabSpan: 14.6, stabRoot: 3.7, stabTip: 1.6, stabSweep: 30, stabY: 0.95 },
    gear: { type: 'tricycle', retract: true, height: 4.05, mainX: 2.95, mainZ: 2.2, noseZ: -11.5, wheelRadius: 0.76, strut: 1.0, bogie: true },
    interior: { rows: 8, cols: 4, cargoZone: true }, pilotStyle: 'military',
    livery: { primary: '#737c85', wing: '#68717a', fin: '#5c656e', belly: '#4b535b', stripe: '#3b444c', accent: '#d7e04a', engine: '#555e67', glass: '#0e1a22', brand: 'ATLAS', reg: '08-4172' }
  },
  {
    id: 'bizjet', name: 'AeroJet 700', maker: 'AeroJet Corporation', klass: 'BUSINESS JET', code: 'AJ-700',
    role: 'Super-mid corporate jet', tagline: 'Sleek, fast and deceptively slick.',
    description: 'A low-wing business jet with rear-mounted engines and a T-tail. Fast, clean and responsive, with plenty of thrust for aggressive climbs.',
    stats: { speed: 74, weight: 34, agility: 64, capacity: 16 }, seats: { rows: 4, letters: ['A', 'B'] }, crewInSeats: true, extraCrew: 0, cargo: false,
    mass: 16000, maxThrust: 68000, stallSpeed: 44, CLmax: 1.46, CD0: 0.02, pitchRate: 0.82, rollRate: 1.4, yawRate: 0.48, vne: 215, gLimit: 3.6, cameraDist: 38,
    length: 20.2, radius: 1.36, noseFrac: 0.14, tailFrac: 0.33, tailRadius: 0.15, tailUp: 0.2, hump: false,
    wing: { span: 19.4, rootChord: 3.25, tipChord: 1.1, sweep: 28, dihedral: 3.2, thickness: 0.1, flex: 0.045, winglet: true, struts: false, y: -0.36, z: 0.55 },
    engines: { mount: 'rear', type: 'jet', count: 2, positions: [0], size: 1.0, blades: 16 },
    tail: { type: 't-tail', finHeight: 4.4, finRoot: 3.2, finTip: 1.2, finSweep: 40, stabSpan: 6.6, stabRoot: 1.9, stabTip: 0.85, stabSweep: 28, stabY: 0.9 },
    gear: { type: 'tricycle', retract: true, height: 2.62, mainX: 1.55, mainZ: 1.0, noseZ: -6.1, wheelRadius: 0.42, strut: 0.82 },
    interior: { rows: 4, cols: 2, cargoZone: false }, pilotStyle: 'business',
    livery: { primary: '#122033', wing: '#0d1828', fin: '#0d1828', belly: '#0a1422', stripe: '#d4ae6a', accent: '#d4ae6a', engine: '#1a2b42', glass: '#091420', brand: 'AEROJET', reg: 'N700AJ' }
  },
  {
    id: 'vintage', name: 'Silverwing DC-3', maker: 'Silverwing Works', klass: 'VINTAGE AIRLINER', code: 'SW-DC3',
    role: '1930s radial-engine classic', tagline: 'Polished aluminium and pure taildragger character.',
    description: 'A twin-radial vintage taildragger with a polished skin. Takeoffs need a gentle tail-up roll and landings are a three-point balancing act.',
    stats: { speed: 34, weight: 32, agility: 48, capacity: 24 }, seats: { rows: 8, letters: ['A', 'B'] }, crewInSeats: true, extraCrew: 0, cargo: false,
    mass: 11000, maxThrust: 38000, stallSpeed: 38, CLmax: 1.55, CD0: 0.031, pitchRate: 0.82, rollRate: 1.28, yawRate: 0.48, vne: 128, gLimit: 3.4, cameraDist: 44,
    length: 19.6, radius: 1.24, noseFrac: 0.13, tailFrac: 0.4, tailRadius: 0.14, tailUp: 0, hump: false,
    wing: { span: 29.0, rootChord: 4.15, tipChord: 1.85, sweep: 2, dihedral: 5.5, thickness: 0.14, flex: 0.055, winglet: false, struts: false, y: -0.4, z: 0.5 },
    engines: { mount: 'wing', type: 'prop', count: 2, positions: [0.27], size: 1.36, blades: 3 },
    tail: { type: 'conventional', finHeight: 4.2, finRoot: 3.7, finTip: 1.55, finSweep: 32, stabSpan: 8.8, stabRoot: 2.35, stabTip: 1.15, stabSweep: 10, stabY: 0.5 },
    gear: { type: 'taildragger', retract: false, height: 1.98, mainX: 2.95, mainZ: 0.85, tailZ: 8.1, wheelRadius: 0.56, strut: 0.62, tailWheelRadius: 0.28, spawnPitch: 0.135 },
    interior: { rows: 8, cols: 2, cargoZone: false }, pilotStyle: 'vintage',
    livery: { primary: '#cfd5da', wing: '#c3c9cf', fin: '#c7cdd3', belly: '#8f989f', stripe: '#17324f', accent: '#c94a35', engine: '#26313b', glass: '#0d1a23', brand: 'SILVERWING', reg: 'NC-1936' }
  },
  {
    id: 'seaplane', name: 'LakeRunner 208', maker: 'LakeRunner', klass: 'AMPHIBIOUS FLOATPLANE', code: 'LR-208',
    role: 'Coastal utility floatplane', tagline: 'Runways are optional. Water is preferred.',
    description: 'A high-wing utility floatplane on twin pontoons. It can land on the runway, a lake, or the open bay — just keep the airspeed alive.',
    stats: { speed: 30, weight: 20, agility: 64, capacity: 18 }, seats: { rows: 4, letters: ['A', 'B'] }, crewInSeats: true, extraCrew: 0, cargo: false,
    mass: 3600, maxThrust: 7800, stallSpeed: 30, CLmax: 1.6, CD0: 0.033, pitchRate: 1.0, rollRate: 1.65, yawRate: 0.6, vne: 108, gLimit: 3.6, cameraDist: 25,
    length: 12.8, radius: 1.0, noseFrac: 0.14, tailFrac: 0.3, tailRadius: 0.19, tailUp: 0, hump: false,
    wing: { span: 16.0, rootChord: 2.4, tipChord: 1.4, sweep: 0, dihedral: 1.6, thickness: 0.13, flex: 0.04, winglet: false, struts: true, y: 0.95, z: 0.45 },
    engines: { mount: 'nose', type: 'prop', count: 1, positions: [0], size: 0.98, blades: 3 },
    tail: { type: 'conventional', finHeight: 2.35, finRoot: 1.9, finTip: 0.9, finSweep: 30, stabSpan: 5.4, stabRoot: 1.35, stabTip: 0.7, stabSweep: 8, stabY: 0.28 },
    gear: { type: 'floats', retract: false, height: 1.92, mainX: 1.32, mainZ: 0.2, noseZ: 0, wheelRadius: 0.3, strut: 0.7, floatLength: 7.8 },
    interior: { rows: 4, cols: 2, cargoZone: false }, pilotStyle: 'bush',
    livery: { primary: '#f5f4ed', wing: '#eef0ea', fin: '#0f7f83', belly: '#0f7f83', stripe: '#0f7f83', accent: '#f26a3d', engine: '#e9ece8', glass: '#0f1e29', brand: 'LAKERUNNER', reg: 'N208LR' }
  },
  {
    id: 'experimental', name: 'X-01 Aurora', maker: 'Aurora Skunkworks', klass: 'EXPERIMENTAL AIRCRAFT', code: 'X-01',
    role: 'Fictional blended-wing prototype', tagline: 'Not certified. Not sensible. Extremely quick.',
    description: 'A fictional thrust-vectoring demonstrator with canards, rear plasma engines and a blended lifting body. Blistering acceleration, razor-sharp roll response.',
    stats: { speed: 100, weight: 26, agility: 92, capacity: 4 }, seats: { rows: 1, letters: ['A', 'B'] }, crewInSeats: true, extraCrew: 0, cargo: false,
    mass: 9000, maxThrust: 126000, stallSpeed: 40, CLmax: 1.62, CD0: 0.018, pitchRate: 1.12, rollRate: 2.25, yawRate: 0.62, vne: 265, gLimit: 5.2, cameraDist: 34,
    length: 18.0, radius: 1.15, noseFrac: 0.2, tailFrac: 0.3, tailRadius: 0.12, tailUp: 0, hump: false, canard: true, blended: true,
    wing: { span: 16.5, rootChord: 6.4, tipChord: 1.35, sweep: 43, dihedral: -2.5, thickness: 0.075, flex: 0.035, winglet: true, struts: false, y: 0.02, z: 1.4 },
    engines: { mount: 'rear', type: 'thruster', count: 2, positions: [0], size: 0.95, blades: 14 },
    tail: { type: 'twin', finHeight: 2.9, finRoot: 2.5, finTip: 0.75, finSweep: 46, stabSpan: 5.9, stabRoot: 2.2, stabTip: 0.7, stabSweep: 36, stabY: 0.35, cant: 0.42 },
    gear: { type: 'tricycle', retract: true, height: 2.22, mainX: 1.65, mainZ: 0.85, noseZ: -5.6, wheelRadius: 0.38, strut: 0.72 },
    interior: { rows: 1, cols: 2, cargoZone: false }, pilotStyle: 'test',
    livery: { primary: '#1b222c', wing: '#161c25', fin: '#161c25', belly: '#0e131a', stripe: '#22e6ff', accent: '#ff6a2a', engine: '#222a35', glass: '#071019', brand: 'AURORA', reg: 'X-01' }
  }
];

export const SCENARIOS = [
  {
    id: 'free', label: 'FREE FLIGHT', name: 'Coastal Discovery', tag: 'SANDBOX', difficulty: 'RELAXED', icon: 'compass',
    blurb: 'Take off from Runway 09 and explore the coast, mountains, city and lake. Fly through five landmark gates at your own pace.',
    conditions: 'CAVOK · 24°C · WIND 250/04', time: 'golden'
  },
  {
    id: 'engine', label: 'ENGINE OUT', name: 'Mayday: Flameout', tag: 'EMERGENCY', difficulty: 'HARD', icon: 'warning',
    blurb: 'Both engines have flamed out on the approach. Stretch the glide, aim for Runway 09 and try to put her down in one piece.',
    conditions: 'CLEAR · WIND 250/06', time: 'golden'
  },
  {
    id: 'approach', label: 'HARD LANDING', name: 'Crosswind Approach', tag: 'LANDING', difficulty: 'MODERATE', icon: 'runway',
    blurb: 'You are established on final for Runway 09 with a gusting crosswind. Grease it — or become a case study.',
    conditions: 'WIND 180/11G17 · GOOD VIS', time: 'golden'
  },
  {
    id: 'storm', label: 'STORM FRONT', name: 'Eye of the Squall', tag: 'WEATHER', difficulty: 'HARD', icon: 'storm',
    blurb: 'A violent squall line sits between you and the airport. Fight severe turbulence, heavy rain and vicious gusts to get home.',
    conditions: 'TS · WIND 220/18G28 · TURB HIGH', time: 'storm'
  },
  {
    id: 'stress', label: 'STRESS TEST', name: 'Wing Load Limit', tag: 'DESTRUCTION', difficulty: 'EXTREME', icon: 'stress',
    blurb: 'Climb, dive and pull. The airframe will flex, creak and warn you — then the wings will fail. See how far past the limit you dare to go.',
    conditions: 'CAVOK · TEST CORRIDOR · NO LIMITS', time: 'golden'
  },
  {
    id: 'ditch', label: 'DITCHING', name: 'Bay Landing', tag: 'WATER', difficulty: 'EXPERT', icon: 'wave',
    blurb: 'Engine failure right after takeoff over the bay. Keep the wings level, touch down gently on the water and get everyone out.',
    conditions: 'CLEAR · CALM SEA · WIND 240/05', time: 'golden'
  }
];

const FIRST = ['Maya', 'Liam', 'Sofia', 'Noah', 'Aisha', 'Ethan', 'Elena', 'Marcus', 'Priya', 'Jonas', 'Chloe', 'Diego', 'Hana', 'Oliver', 'Zara', 'Felix', 'Nora', 'Ravi', 'Tessa', 'Caleb', 'Mei', 'Arthur', 'Layla', 'Theo', 'Ivy', 'Rafael', 'Anika', 'Miles', 'Freya', 'Kenji', 'Lena', 'Omar', 'Ruby', 'Hugo', 'Sana', 'Peter', 'Nadia', 'Cole', 'Yuki', 'Amara', 'Victor', 'Elsie', 'Samir', 'June', 'Dante', 'Ingrid', 'Malik', 'Rosa'];
const LAST = ['Bennett', 'Okafor', 'Lindqvist', 'Patel', 'Moreau', 'Tanaka', 'Alvarez', 'Kowalski', 'Sharma', 'Whitmore', 'Chen', 'Rivera', 'Sato', 'Fletcher', 'Haddad', 'Novak', 'Mensah', 'Costa', 'Berg', 'Sullivan', 'Ito', 'Kaur', 'Duarte', 'Marsh', 'Brennan', 'Rossi', 'Voss', 'Ellis', 'Marchetti', 'Diaz', 'Holm', 'Reyes', 'Adeyemi', 'Quinn', 'Park', 'Nilsen', 'Farouk', 'Ward', 'Cheng', 'Bauer'];

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function buildManifest(ac, rng = mulberry32(ac.id.length * 9173 + 42)) {
  const list = [];
  const titles = ['Capt.', 'First Officer', 'Purser', 'Cabin Crew', 'Cabin Crew', 'Cabin Crew', 'Loadmaster', 'Flight Engineer'];
  let n = 0;
  const pick = () => `${FIRST[Math.floor(rng() * FIRST.length)]} ${LAST[Math.floor(rng() * LAST.length)]}`;
  if (ac.seats.rows > 0) {
    for (let r = 1; r <= ac.seats.rows; r++) {
      let crewAssigned = false;
      for (const letter of ac.seats.letters) {
        if (ac.crewInSeats && !crewAssigned && r === 1 && letter === 'A') {
          crewAssigned = true;
          list.push({ id: `p${n++}`, name: pick(), seat: `${r}${letter}`, row: r, col: ac.seats.letters.indexOf(letter), kind: 'crew', title: ac.pilotStyle === 'military' ? 'Capt.' : 'Capt.', condition: 'ok', active: false });
        } else {
          list.push({ id: `p${n++}`, name: pick(), seat: `${r}${letter}`, row: r, col: ac.seats.letters.indexOf(letter), kind: 'passenger', title: '', condition: 'ok', active: false });
        }
      }
    }
  }
  for (let c = 0; c < (ac.extraCrew || 0); c++) {
    list.push({ id: `p${n++}`, name: pick(), seat: c < 2 ? `FLT-${c + 1}` : `CREW-${c - 1}`, row: 0, col: c, kind: 'crew', title: c === 0 ? 'Capt.' : c === 1 ? 'First Officer' : (ac.crewOnly ? 'Loadmaster' : 'Cabin Crew'), condition: 'ok', active: false });
  }
  return list;
}

export const LANDMARKS = [
  { id: 'coast', name: 'Harbor Point', x: -520, z: 430, h: 32, radius: 36 },
  { id: 'peak', name: 'Sentinel Peak', x: 60, z: -1080, h: 105, radius: 44 },
  { id: 'desert', name: 'Painted Desert', x: 1280, z: -420, h: 88, radius: 42 },
  { id: 'lake', name: 'Mirror Lake', x: 980, z: -180, h: 66, radius: 38 },
  { id: 'city', name: 'Meridian City', x: 860, z: 540, h: 122, radius: 44 }
];
