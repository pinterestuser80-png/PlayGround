// Procedural city generation: districts, landmarks, industrial parks, farms and woodlands.
import * as THREE from 'three';
import { BLOCK, ROAD_Y, roadHalf } from './data.js';
import { VEHICLES } from './data.js';
import { createVehicle } from './models-vehicle.js';

const T = (w, x, y, z, ry = 0, s = 1) => ({ w, x, y, z, ry, s });

export function buildCity(world) {
  const mat = world.mats;
  // Custom skyline rooftop beacons & antenna batches handled as static boxes.
  for (const b of world.blocks) {
    switch (b.district) {
      case 'station': buildStation(world, b); break;
      case 'hospital': buildHospital(world, b); break;
      case 'school': buildSchool(world, b); break;
      case 'park': buildPark(world, b); break;
      case 'mall': buildMall(world, b); break;
      case 'gas': buildGas(world, b); break;
      case 'fastfood': buildFastFood(world, b); break;
      case 'hotel': buildHotel(world, b); break;
      case 'apartments': buildApartments(world, b); break;
      case 'construction': buildConstruction(world, b); break;
      case 'firestation': buildFireStation(world, b); break;
      case 'market': buildMarket(world, b); break;
      case 'autoshop': buildAutoShop(world, b); break;
      case 'downtown': buildDowntown(world, b); break;
      case 'residential': buildResidential(world, b, false); break;
      case 'suburban': buildResidential(world, b, true); break;
      case 'commercial': buildCommercial(world, b); break;
      case 'industrial': buildIndustrial(world, b); break;
      case 'woodland': buildWoodland(world, b); break;
      case 'riverpark': buildRiverPark(world, b); break;
      default: buildCommercial(world, b);
    }
  }
  buildRural(world);
}

// ---------- shared helpers ----------
function parkingStripes(world, x0, x1, z0, z1, spacing = 3.2, y = 0.064) {
  for (let x = x0; x <= x1 + 0.01; x += spacing) world.addPlane('lineWhite', 0.1, z1 - z0, x, y, (z0 + z1) / 2, { uv: 60 });
}
function parkingLinesAlongZ(world, x, z0, z1, count = 4, spacingZ = 3.1, len = 5.2, y = 0.064) {
  for (let i = 0; i <= count; i++) world.addPlane('lineWhite', len, 0.1, x, y, z0 + i * spacingZ, { uv: 60 });
}
function addConeBatch(world, x, z, y = 0.06) {
  world.addBox('containerOrange', 0.42, 0.05, 0.42, x, y + 0.025, z); world.addCyl('containerOrange', 0.03, 0.17, 0.55, 8, x, y + 0.32, z); world.addCyl('lineWhite', 0.085, 0.115, 0.1, 8, x, y + 0.34, z);
}
function barrier(world, x, z, ry = 0, len = 2.6) {
  world.addBox('lineWhite', len, 0.22, 0.3, x, 0.42, z, ry); world.addBox('lineWhite', len, 0.22, 0.3, x, 0.86, z, ry); world.addBox('containerOrange', len, 0.18, 0.34, x, 0.64, z, ry);
  for (const s of [-1, 1]) world.addBox('lineWhite', 0.08, 0.95, 0.45, x + Math.cos(ry) * s * len * 0.38, 0.47, z + Math.sin(ry) * s * len * 0.38, ry);
}
function flagPole(world, x, z, kind = 'texas', h = 11) {
  world.addCyl('metalLight', 0.06, 0.1, h, 8, x, h / 2 + 0.06, z);
  const g = new THREE.PlaneGeometry(3.2, 1.9);
  g.translate(1.62, 0, 0); g.rotateY(0.3); g.translate(x, h - 1.15, z);
  world.addGeo(kind === 'texas' ? 'flagTexas' : 'flagUS', g);
}
// ---------- Police Headquarters block (-2,-2) ----------
function buildStation(world, b) {
  const cx = b.cx, cz = b.cz; // -180,-180
  // Main building (west side)
  world.addBuilding({ x: -204, z: -180, w: 46, d: 90, h: 15.5, mat: 'office_tan', name: 'HQ Main' });
  // Glass front atrium wing
  world.addBuilding({ x: -178.5, z: -178, w: 8.5, d: 30, h: 18.5, mat: 'glass_blue', roofDetail: false });
  world.addBox('metalLight', 3.6, 0.4, 13, -171.8, 5.0, -178);
  for (const z of [-183.6, -172.4]) world.addCyl('metalLight', 0.16, 0.16, 4.7, 8, -170.3, 2.5, z);
  world.addBox('concreteLight', 3.2, 0.16, 10, -170.6, 0.14, -178);
  // Doors (glass dark) on east face of annex
  for (const z of [-180.6, -175.4]) world.addVPlane('glassDark', 2.2, 3.1, -174.2, 1.75, z, Math.PI / 2);
  world.addSign('hq', 13.5, 4.2, -174.1, 11.3, -178, Math.PI / 2);
  world.addSign('hq', 9.5, 3.0, -132.8, 5.0, -146.5, Math.PI / 2);
  for (const z of [-150.5, -142.5]) world.addCyl('metalDark', 0.14, 0.16, 4.8, 8, -134.2, 2.45, z);
  // Plaza paths & flags
  world.addPlane('lotConcrete', 18, 10, -164, 0.062, -178, { uv: 3 });
  world.addPlane('lotConcrete', 32, 4, -150, 0.061, -178, { uv: 3 });
  flagPole(world, -164.5, -192, 'texas', 12); flagPole(world, -164.5, -164, 'us', 12);
  // Planter boxes
  for (const z of [-196, -160]) { world.addBox('concreteLight', 5, 0.55, 2.2, -166, 0.33, z); world.addBox('grassDark', 4.6, 0.12, 1.8, -166, 0.66, z); world.addTree(-166, z, 0.55, 1); }
  // Parked fleet (kept clear of spawn, intake and POI hq_lot -150,-196)
  const fleet = [
    [-152, -217, Math.PI / 2, 'suv', 0xf2f3f5], [-164, -217, Math.PI / 2, 'suv', 0xf2f3f5], [-142, -190, Math.PI, 'sedan', 0x10233f],
    [-140, -152, Math.PI, 'sedan', 0xf2f3f5], [-158, -146, 0, 'sedan', 0xdadde0], [-147, -137.5, Math.PI, 'suv', 0x1a3a63],
    [-170, -208, 0, 'pickup', 0xf1f2f2],
  ];
  for (const [x, z, ry, cls, color] of fleet) { if (Math.hypot(x - (-150), z - (-196)) < 8) continue; world.addParkedVehicle(x, z, ry, cls, color); }
  parkingStripes(world, -168, -136, -200, -192, 3.2); parkingStripes(world, -166, -134, -158, -150, 3.2);
  // Helipad at south-east corner
  const hg = makeHeliDisc(11.5); hg.translate(-142, 0.069, -213); world.addGeo('helipad', hg);
  world.addCyl('awningYellow', 0.2, 0.2, 0.02, 12, -142, 0.07, -213);
  // Landscaping trees
  for (const [x, z, s] of [[-170, -132, 0.8], [-137, -132, 0.75], [-134, -224, 0.7], [-172, -225, 0.85], [-135, -164, 0.6]]) world.addTree(x, z, s, 1);
  // Low perimeter hedge along west/south edges
  for (const z of [-212, -198, -160, -146]) world.addBox('grassDark', 3.5, 0.65, 1.4, -228, 0.38, z);
}
function makeHeliDisc(r) {
  const g = new THREE.PlaneGeometry(2 * r, 2 * r); g.rotateX(-Math.PI / 2); return g;
}

// ---------- Hospital block (1,-2) ----------
function buildHospital(world, b) {
  world.addBuilding({ x: 193, z: -196, w: 58, d: 56, h: 38, mat: 'hospital_white', name: 'Memorial Tower' });
  world.addBuilding({ x: 190, z: -164, w: 48, d: 15, h: 11, mat: 'hospital_white', roofDetail: true });
  world.addBuilding({ x: 154, z: -185, w: 15, d: 24, h: 7.2, mat: 'hospital_white', roofDetail: true });
  // canopy over ER entrance (facing west)
  world.addBox('metalLight', 7.2, 0.4, 13, 143.2, 4.55, -185);
  world.addBox('awningRed', 7.0, 0.14, 12.6, 143.2, 4.33, -185);
  for (const z of [-190.5, -179.5]) world.addCyl('metalLight', 0.16, 0.16, 4.5, 8, 140.2, 2.3, z);
  world.addSign('hospital', 9, 2.8, 146.4, 5.4, -185, -Math.PI / 2);
  world.addSign('hospital', 16, 5, 163.9, 26, -196, -Math.PI / 2);
  world.addSign('hospital', 8.5, 2.7, 154.5, 4.8, -155.4, Math.PI); // facing south
  // Driveway / ambulance bay
  world.addPlane('lotConcrete', 24, 50, 148, 0.062, -185, { uv: 3 });
  world.addPlane('lineYellow', 0.14, 34, 149, 0.07, -185, { uv: 30 });
  // Helipad south-east corner
  const hp = new HeliDisc(12.5); hp.translate(214, 0.07, -149.5); world.addGeo('helipad', hp);
  // Parked ambulances (scene props)
  addServiceVehicle(world, 'ambulance', 143, -212, Math.PI);
  addServiceVehicle(world, 'ambulance', 151, -212, Math.PI);
  // Parking east side (north part)
  parkingLinesAlongZ(world, 209, 204, 218, 4, 3.1, 8, 0.064);
  for (const [x, z, ry, cls, color] of [[218, -214, 0, 'sedan', 0x9aa2ac], [218, -205, 0, 'suv', 0x6b2f34], [218, -160, Math.PI, 'van', 0xe5e7e8]]) world.addParkedVehicle(x, z, ry, cls, color);
  for (const [x, z, s] of [[136, -226, 0.7], [214, -134.5, 0.8], [224, -152, 0.7], [136, -142, 0.7], [226, -224, 0.8]]) world.addTree(x, z, s, 1);
}
function addServiceVehicle(world, type, x, z, ry) {
  const spec = VEHICLES[type]; const v = createVehicle(spec, { npc: true }); v.position.set(x, ROAD_Y, z); v.rotation.y = ry; world.scene.add(v);
  const L = spec.length, W = spec.width; const c = Math.abs(Math.cos(ry)) > 0.5;
  world.colliders.push({ x0: x - (c ? W : L) / 2, x1: x + (c ? W : L) / 2, z0: z - (c ? L : W) / 2, z1: z + (c ? L : W) / 2, h: 2.4, type: 'car' });
  world.serviceVehicles = world.serviceVehicles || []; world.serviceVehicles.push(v); return v;
}
function HeliDisc(r) { return makeHeliDisc(r); }

// ---------- School block (-3,-2) ----------
function buildSchool(world, b) {
  world.addBuilding({ x: -307, z: -208, w: 74, d: 27, h: 8.5, mat: 'school_brick', name: 'Sam Houston HS' });
  world.addBuilding({ x: -329, z: -180, w: 22, d: 24, h: 6.8, mat: 'school_brick' });
  world.addSign('school', 13, 4.06, -269.9, 6.0, -208, Math.PI / 2);
  world.addSign('school', 8, 2.5, -307, 9.3, -194.4, 0);
  // entrance canopy
  world.addBox('metalLight', 10, 0.3, 4, -300, 4.2, -192.2); for (const x of [-304.5, -295.5]) world.addCyl('metalLight', 0.13, 0.13, 4.1, 8, x, 2.1, -190.6);
  // yard paths and flag
  world.addPlane('lotConcrete', 3.5, 20, -306, 0.062, -182, { uv: 3 });
  world.addPlane('sidewalk', 54, 3, -290, 0.061, -196, { uv: 3 });
  flagPole(world, -274, -176, 'us', 10);
  // school buses (yellow vans)
  world.addParkedVehicle(-272, -190, 0, 'van', 0xe0b22b); world.addParkedVehicle(-262, -190, 0, 'van', 0xe0b22b);
  // trees along edges
  for (const [x, z, s] of [[-338, -225, 0.8], [-334, -158, 0.85], [-280, -222, 0.75], [-256, -150, 0.7], [-334, -144, 0.8], [-302, -146, 0.68], [-268, -142, 0.72]]) world.addTree(x, z, s, 1);
  // track / court markings in yard
  for (let i = 0; i < 5; i++) world.addPlane('lineWhite', 0.12, 24, -310 + i * 6, 0.056, -158, { uv: 30 });
  world.addPlane('lineWhite', 24, 0.12, -298, 0.056, -146, { uv: 30 });
}

// ---------- Park block (-2,0) ----------
function buildPark(world, b) {
  const cx = b.cx, cz = b.cz;
  world.addPlane('lotConcrete', 5, 94, cx, 0.062, cz, { uv: 3 }); world.addPlane('lotConcrete', 94, 5, cx, 0.061, cz, { uv: 3 });
  // fountain
  world.addCyl('concreteLight', 6.6, 6.9, 0.55, 28, cx, 0.31, cz + 2); world.addCyl('pool', 5.8, 5.8, 0.58, 28, cx, 0.36, cz + 2);
  world.addCyl('concreteLight', 0.85, 1.1, 1.7, 14, cx, 1.0, cz + 2); world.addCyl('concreteLight', 2.2, 2.4, 0.22, 18, cx, 1.9, cz + 2); world.addSphere('pool', 0.7, cx, 2.2, cz + 2, 1, 1.4, 1, 12);
  // gazebo
  world.addCyl('concreteLight', 4.6, 4.8, 0.35, 10, cx - 22, 0.24, cz + 24); for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; world.addCyl('wood', 0.13, 0.15, 3.2, 8, cx - 22 + Math.cos(a) * 3.8, 1.95, cz + 24 + Math.sin(a) * 3.8); }
  world.addCyl('woodDark', 0.2, 5.2, 2.0, 8, cx - 22, 4.45, cz + 24);
  // benches
  for (const [x, z, ry] of [[cx - 9, cz - 12, 0.4], [cx + 10, cz + 16, -0.7], [cx - 16, cz - 20, 0.8], [cx + 18, cz - 14, -0.3], [cx - 4, cz + 26, 1.5]]) {
    world.addBox('wood', 2.1, 0.12, 0.55, x, 0.64, z, ry); world.addBox('wood', 2.1, 0.55, 0.12, x - Math.sin(ry) * 0.28, 0.92, z - Math.cos(ry) * 0.28, ry);
    for (const s of [-1, 1]) world.addBox('metalDark', 0.1, 0.52, 0.45, x + Math.cos(ry) * s * 0.82, 0.36, z - Math.sin(ry) * s * 0.82, ry);
  }
  // trees on lawn (avoid paths/fountain/gazebo)
  const pts = [[-42, -38, 1.3], [-36, -20, 1.0], [-46, 12, 1.2], [-30, 36, 1.4], [-8, 40, 1.1], [16, 38, 1.3], [36, 24, 1.15], [42, 4, 1.3], [34, -18, 1.0], [44, -36, 1.35], [22, -42, 1.2], [6, -36, 0.95], [-18, -38, 1.25], [-44, 34, 1.1], [10, 22, 1.0], [26, -30, 1.1]];
  for (const [dx, dz, s] of pts) world.addTree(cx + dx, cz + dz, s, 2);
  // flower beds
  for (const [dx, dz] of [[-8, 8], [8, 8], [-8, -4], [8, -4]]) world.addBox('grassDark', 4.5, 0.28, 1.6, cx + dx, 0.2, cz + dz + 2);
}

// ---------- Mall block (2,0) ----------
function buildMall(world, b) {
  world.addBuilding({ x: 300, z: 43, w: 96, d: 52, h: 10.5, mat: 'mall', name: 'Lone Star Mall' });
  world.addBuilding({ x: 260, z: 40, w: 18, d: 44, h: 14, mat: 'office_tan', roofDetail: true });
  world.addBuilding({ x: 341, z: 40, w: 16, d: 44, h: 14, mat: 'office_tan', roofDetail: true });
  // Entrance portico (south face z=69)
  world.addBox('metalLight', 4, 0.45, 9, 302, 4.9, 73); for (const x of [298.5, 305.5]) world.addCyl('metalLight', 0.22, 0.22, 4.8, 10, x, 2.45, 77);
  world.addVPlane('glassDark', 16, 5.0, 302, 2.7, 69.15, 0);
  world.addSign('mall', 22, 6.9, 302, 8.3, 69.4, 0);
  // parking south of mall
  world.addPlane('lotAsphalt', 94, 26, 301, 0.052, 90, { uv: 8 });
  parkingStripes(world, 248, 306, 82, 102, 3.2, 0.065);
  for (const [x, z, ry, cls, color] of [[324, 86, 0, 'sedan', 0xb9bcc0], [334, 86, 0, 'suv', 0x7a2830], [346, 86, 0, 'pickup', 0x2e4a6a], [322, 98, Math.PI, 'van', 0xd9d6cc], [338, 98, Math.PI, 'sedan', 0x3b3f47], [350, 98, Math.PI, 'suv', 0x4a4f57], [270, 99, Math.PI, 'sedan', 0x8d9399], [252, 86, 0, 'sedan', 0x23272d]]) world.addParkedVehicle(x, z, ry, cls, color);
  // pylon sign near road x=360
  world.addCyl('metalDark', 0.25, 0.32, 7.5, 8, 357, 3.8, 50); world.addSign('mall', 7.5, 2.4, 356.2, 7.8, 50, Math.PI / 2);
  // greenery
  for (const [x, z, s] of [[249, 72, 0.7], [352, 72, 0.75], [266, 105, 0.6], [310, 105, 0.6], [354, 108, 0.65]]) world.addTree(x, z, s, 1);
}

// ---------- Gas station block (2,-1) ----------
function buildGas(world, b) {
  world.addBuilding({ x: 328, z: -82, w: 36, d: 24, h: 5.4, mat: 'store', name: 'Lone Star Fuel Mart' });
  world.addVPlane('glassDark', 14, 2.6, 327, 1.6, -69.9, 0); world.addVPlane('glassDark', 10, 2.2, 309.95, 1.6, -82, -Math.PI / 2);
  world.addSign('gas', 12, 3.75, 328, 5.25, -69.8, 0);
  // canopy
  world.addBox('metalLight', 25, 0.5, 16, 286, 5.2, -64); world.addBox('awningRed', 25.4, 0.35, 16.4, 286, 4.9, -64);
  world.addBox('lineWhite', 24.5, 0.06, 15.5, 286, 5.47, -64);
  for (const [x, z] of [[275, -70.5], [297, -70.5], [275, -57.5], [297, -57.5]]) world.addCyl('metalLight', 0.22, 0.22, 4.9, 10, x, 2.5, z);
  // pump islands
  for (const x of [278, 294]) {
    world.addBox('concreteLight', 3.2, 0.22, 6.2, x, 0.16, -64);
    for (const z of [-66.4, -61.6]) {
      world.addBox('lineWhite', 0.95, 1.75, 0.62, x, 1.16, z); world.addBox('awningRed', 0.97, 0.38, 0.64, x, 1.92, z); world.addBox('glassDark', 0.14, 0.38, 0.66, x, 1.36, z);
    }
  }
  // price pylon by road
  world.addCyl('metalDark', 0.3, 0.36, 6.2, 8, 356, 3.1, -38); world.addSign('gas', 7.5, 2.4, 355, 7.2, -38, Math.PI / 2);
  // parking / air-water
  parkingStripes(world, 310, 346, -62, -52, 3.2, 0.065);
  world.addParkedVehicle(334, -56, 0, 'sedan', 0xd7d3c8); world.addParkedVehicle(320, -56, 0, 'pickup', 0x305e8a);
  world.addBox('metalDark', 3.2, 0.15, 2.0, 348, 0.18, -96); world.addBox('lineWhite', 2.4, 0.12, 1.3, 348, 0.32, -96);
  for (const [x, z, s] of [[250, -102, 0.7], [352, -102, 0.65], [250, -24, 0.7], [352, -22, 0.7]]) world.addTree(x, z, s, 1);
}

// ---------- Fast food block (2,1) ----------
function buildFastFood(world, b) {
  world.addBuilding({ x: 323, z: 166, w: 31, d: 24, h: 6.2, mat: 'store', name: 'Burger Barn' });
  world.addBuilding({ x: 323, z: 177, w: 20, d: 4, h: 4.4, mat: 'brick_red', roof: false });
  world.addVPlane('glassDark', 16, 2.6, 323, 1.65, 178.05, 0);
  world.addBox('awningRed', 22, 0.35, 3.4, 323, 4.5, 179.6);
  world.addSign('burger', 14, 4.4, 323, 7.7, 178.3, 0);
  // pylon sign near road x=360
  world.addCyl('metalDark', 0.3, 0.38, 9.5, 8, 357, 4.75, 154); world.addSign('burger', 8.5, 2.7, 356, 10.6, 154, Math.PI / 2);
  // drive-thru lane loop paint + menu board
  world.addBox('metalDark', 0.25, 1.9, 2.4, 344, 1.15, 186); world.addBox('glassDark', 0.12, 1.1, 1.8, 343.85, 1.4, 186);
  world.addBox('concreteLight', 2.4, 0.7, 1.2, 346, 0.4, 199);
  // parking
  parkingStripes(world, 320, 350, 196, 208, 3.2, 0.065);
  world.addParkedVehicle(330, 200, Math.PI, 'sedan', 0x9c3b2f); world.addParkedVehicle(343, 200, Math.PI, 'suv', 0x2d4f72);
  for (const [x, z, s] of [[252, 142, 0.7], [348, 142, 0.7], [252, 214, 0.8], [350, 214, 0.75]]) world.addTree(x, z, s, 1);
}

// ---------- Hotel block (3,0) ----------
function buildHotel(world, b) {
  world.addBuilding({ x: 428, z: 58, w: 54, d: 42, h: 74, mat: 'hotel_cream', name: 'Hotel Houstonian' });
  world.addBuilding({ x: 420, z: 46, w: 36, d: 26, h: 9, mat: 'office_tan', roofDetail: false });
  world.addBox('metalLight', 6, 0.4, 14, 393, 4.6, 58); world.addBox('awningBlue', 5.6, 0.2, 13.6, 393, 4.36, 58);
  for (const z of [51.5, 64.5]) world.addCyl('metalLight', 0.2, 0.2, 4.5, 8, 390.5, 2.3, z);
  world.addVPlane('glassDark', 12, 3.4, 400.9, 1.95, 58, -Math.PI / 2);
  world.addSign('hotel', 19, 5.9, 400.8, 12.5, 58, -Math.PI / 2);
  world.addSign('hotel', 16, 5.0, 420, 77, 37.3, 0); // wrong side hidden? roof sign facing front
  world.addSign('hotel', 18, 5.6, 400.8, 66, 58, -Math.PI / 2);
  // valet drop-off lane
  world.addPlane('lotAsphalt', 26, 75, 386, 0.052, 58, { uv: 8 }); world.addPlane('lineYellow', 0.14, 60, 384, 0.064, 58, { uv: 40 });
  // pool terrace
  world.addBox('pool', 13, 0.3, 7, 455, 0.2, 94); world.addBox('concreteLight', 17, 0.22, 11, 455, 0.12, 94);
  // parking east
  parkingLinesAlongZ(world, 460, 74, 86, 4, 3.2, 12, 0.064);
  for (const [x, z, ry, cls, color] of [[466, 78, Math.PI / 2, 'sedan', 0xcfd2d6], [466, 88, Math.PI / 2, 'suv', 0x24292f], [466, 98, Math.PI / 2, 'sedan', 0x78252a], [455, 102, Math.PI, 'sedan', 0x2e4f78]]) world.addParkedVehicle(x, z, ry, cls, color);
  for (const [x, z, s] of [[370, 22, 0.75], [370, 100, 0.75], [468, 22, 0.8], [470, 108, 0.7], [380, 98, 0.65]]) world.addTree(x, z, s, 1);
}

// ---------- Apartments block (2,-3) ----------
function buildApartments(world, b) {
  world.addBuilding({ x: 283, z: -326, w: 42, d: 18, h: 15, mat: 'hotel_cream', name: 'Bayou Oaks A' });
  world.addBuilding({ x: 332, z: -322, w: 30, d: 18, h: 12, mat: 'brick_red' });
  world.addBuilding({ x: 328, z: -270, w: 38, d: 17, h: 16, mat: 'hotel_cream' });
  world.addSign('apartments', 11, 3.4, 330, 7.2, -260.9, 0);
  // pool courtyard
  world.addBox('pool', 13, 0.3, 6.5, 286, 0.22, -288); world.addBox('concreteLight', 17, 0.2, 10.5, 286, 0.13, -288);
  world.addBox('metalLight', 0.15, 2.3, 0.15, 286, 1.5, -288);
  // parking south-west (POI 292,-278 kept clear)
  parkingStripes(world, 306, 344, -288, -276, 3.2, 0.065);
  for (const [x, z, ry, cls, color] of [[312, -282, Math.PI, 'sedan', 0xd6d4cd], [326, -282, Math.PI, 'suv', 0x364b66], [340, -282, Math.PI, 'sedan', 0x8b2f36], [270, -302, 0, 'sedan', 0xa9adb2], [274, -310, 0, 'pickup', 0x4a4f57], [300, -304, 0, 'suv', 0xd9dad6]]) world.addParkedVehicle(x, z, ry, cls, color);
  for (const [x, z, s] of [[252, -342, 0.8], [310, -342, 0.8], [350, -342, 0.75], [254, -262, 0.75], [300, -258, 0.6], [350, -258, 0.72], [266, -336, 0.7]]) world.addTree(x, z, s, 2);
}

// ---------- Construction block (-1,1) ----------
function buildConstruction(world, b) {
  const cx = b.cx, cz = b.cz;
  // unfinished concrete frame
  for (let f = 0; f < 4; f++) {
    const y = 0.14 + f * 3.4;
    world.addBox('concreteLight', 44, 0.32, 34, cx + 12, y + 0.16, cz + 24);
    if (f < 3) for (const dx of [-20, -7, 7, 20]) for (const dz of [-14, 0, 14]) world.addCyl('concreteLight', 0.32, 0.32, 3.4, 8, cx + 12 + dx, y + 1.86, cz + 24 + dz);
  }
  world.addCollider(cx + 12, cz + 24, 26, 20, 0, 12, 'building');
  // crane
  world.addBox('awningYellow', 1.3, 34, 1.3, cx + 42, 17.1, cz + 36); world.addBox('metalDark', 1.8, 1.8, 1.8, cx + 42, 0.95, cz + 36);
  world.addBox('awningYellow', 30, 1.0, 1.1, cx + 30, 34.2, cz + 36); world.addBox('metalDark', 6, 1.6, 1.4, cx + 48, 33.5, cz + 36);
  world.addBox('metalDark', 4.4, 2.6, 3.0, cx + 46, 31.8, cz + 36);
  world.addBox('metalDark', 1.1, 1.1, 1.1, cx + 18, 33.2, cz + 36);
  world.addCyl('metalDark', 0.04, 0.04, 12, 5, cx + 18, 27.2, cz + 36);
  // dirt piles, pipes, barriers, site trailer
  world.addSphere('dirtPile', 3.4, cx - 24, 0.8, cz + 26, 1.6, 0.75, 1.2, 10); world.addSphere('dirtPile', 2.6, cx - 28, 0.6, cz + 34, 1.4, 0.65, 1.1, 10);
  for (const z of [cz + 16, cz + 40]) { world.addCyl('containerOrange', 0.35, 0.35, 9, 8, cx - 34, 0.7, z, 0, Math.PI / 2); }
  world.addBox('siding_cream', 9, 2.8, 3.2, cx + 40, 1.5, cz - 6); world.addBox('metalLight', 10, 0.18, 4, cx + 40, 2.95, cz - 6);
  for (let i = 0; i < 9; i++) barrier(world, cx - 40 + i * 5.4, cz + 6, 0.06, 2.8);
  for (let i = 0; i < 6; i++) barrier(world, cx + 20 + i * 4.6, cz + 44, 0, 2.8);
  // portable toilet
  world.addBox('awningBlue', 1.3, 2.3, 1.3, cx + 44, 1.2, cz + 6);
  // skid steer shape
  world.addBox('awningYellow', 2.6, 1.2, 1.6, cx - 12, 1.0, cz + 41); world.addBox('glassDark', 1.3, 1.0, 1.5, cx - 12.2, 2.0, cz + 41); world.addBox('metalDark', 0.5, 0.5, 2.2, cx - 10.4, 0.95, cz + 41);
  for (const z of [cz + 39.6, cz + 42.4]) for (const x of [cx - 13.2, cx - 10.8]) world.addCyl('metalDark', 0.55, 0.55, 0.4, 12, x, 0.62, z, Math.PI / 2);
  // road construction zone on Main St shoulder (x=0 road, half=11)
  for (let i = 0; i < 9; i++) addConeBatch(world, 9.2, 122 + i * 6.2, ROAD_Y);
  for (let i = 0; i < 4; i++) barrier(world, 8.5, 132 + i * 13, Math.PI / 2, 3.0);
  // trees on remaining dirt
  for (const [x, z, s] of [[cx - 42, cz - 40, 0.7], [cx + 40, cz - 42, 0.75]]) world.addTree(x, z, s, 1);
  // scattered cones & dirt
  for (let i = 0; i < 5; i++) addConeBatch(world, cx - 36 + i * 2.4, cz + 10 + (i % 2) * 1.4, 0.055);
}

// ---------- Fire station block (-3,1) ----------
function buildFireStation(world, b) {
  const cx = b.cx, cz = b.cz;
  world.addBuilding({ x: cx - 26, z: cz - 6, w: 48, d: 34, h: 9.4, mat: 'fire_brick', name: 'Fire Station 14' });
  // bay doors on front (south face z = cz + 11)
  for (let i = 0; i < 4; i++) { const x = cx - 44 + i * 11.6; world.addVPlane('glassDark', 7.6, 5.4, x, 2.85, cz + 11.15, 0); world.addBox('awningRed', 8.2, 0.45, 0.5, x, 5.75, cz + 11.4); }
  world.addSign('fire', 15, 4.7, cx - 26, 7.65, cz + 11.25, 0);
  // hose drying tower
  world.addBuilding({ x: cx - 51, z: cz - 24, w: 9, d: 9, h: 19, mat: 'fire_brick', roof: 'roofFlat', roofDetail: true });
  // apparatus apron
  world.addPlane('lotConcrete', 50, 22, cx - 12, 0.062, cz + 24, { uv: 4 });
  addServiceVehicle(world, 'fire', cx + 2, cz + 26, Math.PI / 2 + 0.12);
  world.addBox('lineYellow', 0.16, 0.02, 22, cx - 12, 0.07, cz + 24);
  // training props, hydrant, flag
  world.addCyl('awningRed', 0.25, 0.3, 0.9, 10, cx - 52, 0.48, cz + 35); world.addCyl('metalLight', 0.17, 0.2, 0.22, 10, cx - 52, 0.98, cz + 35);
  flagPole(world, cx - 36, cz + 40, 'us', 10);
  for (const [x, z, s] of [[cx + 20, cz - 40, 0.8], [cx + 38, cz - 22, 0.75], [cx + 36, cz + 38, 0.8], [cx - 46, cz + 40, 0.7]]) world.addTree(x, z, s, 1);
  world.addParkedVehicle(cx + 34, cz + 32, Math.PI, 'suv', 0xb22828);
}

// ---------- Market block (3,-1) ----------
function buildMarket(world, b) {
  const cx = b.cx, cz = b.cz;
  world.addBuilding({ x: cx + 10, z: cz - 10, w: 64, d: 42, h: 9.6, mat: 'store', name: 'Lone Star Market' });
  world.addVPlane('glassDark', 22, 3.2, cx - 22.05, 1.95, cz - 10, -Math.PI / 2);
  world.addBox('awningGreen', 3.2, 0.35, 24, cx - 23.6, 4.4, cz - 10);
  world.addSign('market', 22, 6.9, cx - 22.12, 7.8, cz - 10, -Math.PI / 2);
  world.addBox('metalDark', 12, 0.5, 5, cx - 25, 5.4, cz + 6);
  world.addSign('market', 8, 2.5, cx - 23.8, 6.2, cz + 6, -Math.PI / 2);
  // parking west/south (POI 404,-44 kept open)
  parkingStripes(world, cx - 38, cx - 28, cz + 14, cz + 30, 3.2, 0.065);
  parkingStripes(world, cx + 4, cx + 40, cz + 20, cz + 30, 3.2, 0.065);
  for (const [x, z, ry, cls, color] of [[cx - 12, cz + 24, 0, 'sedan', 0xcfd1d4], [cx + 2, cz + 24, 0, 'suv', 0x32506f], [cx + 18, cz + 24, 0, 'sedan', 0x8b2b30], [cx + 34, cz + 24, 0, 'pickup', 0xdedbd2], [cx + 2, cz + 42, Math.PI, 'van', 0x9a9fa5], [cx + 18, cz + 42, Math.PI, 'sedan', 0x2b3037]]) world.addParkedVehicle(x, z, ry, cls, color);
  for (const [x, z, s] of [[cx - 44, cz - 42, 0.7], [cx + 44, cz - 44, 0.75], [cx - 40, cz + 42, 0.75], [cx + 42, cz + 44, 0.7]]) world.addTree(x, z, s, 1);
}

// ---------- Auto shop block (3,1) ----------
function buildAutoShop(world, b) {
  const cx = b.cx, cz = b.cz;
  world.addBuilding({ x: cx + 16, z: cz - 14, w: 58, d: 38, h: 7.5, mat: 'warehouse_tan', name: 'Gulf Coast Auto' });
  for (let i = 0; i < 3; i++) world.addVPlane('glassDark', 7.5, 4.2, cx + 2 + i * 13, 2.25, cz + 5.15, 0);
  for (let i = 0; i < 3; i++) world.addBox('awningYellow', 8.4, 0.35, 0.4, cx + 2 + i * 13, 4.65, cz + 5.3);
  world.addSign('auto', 20, 6.25, cx + 16, 6.0, cz + 5.3, 0);
  // used car lot west
  world.addPlane('lotConcrete', 36, 42, cx - 28, 0.06, cz - 6, { uv: 4 });
  parkingStripes(world, cx - 44, cx - 12, cz - 18, cz + 10, 3.2, 0.072);
  for (const [x, z, col, cls] of [[cx - 42, cz - 12, 0x9b2e30, 'sedan'], [cx - 29, cz - 12, 0x2b4f72, 'suv'], [cx - 16, cz - 12, 0xd8d5cc, 'sedan'], [cx - 42, cz + 4, 0x2f343a, 'pickup'], [cx - 29, cz + 4, 0x71808a, 'sedan'], [cx - 16, cz + 4, 0xe2dfd7, 'suv']]) world.addParkedVehicle(x, z, Math.PI, cls, col);
  world.addBox('metalDark', 0.3, 1.2, 0.3, cx - 44, 0.65, cz - 24); world.addSign('auto', 6, 1.9, cx - 44, 2.2, cz - 24, Math.PI / 2);
  for (const [x, z, s] of [[cx - 46, cz + 42, 0.75], [cx + 42, cz - 46, 0.7], [cx + 44, cz + 40, 0.7]]) world.addTree(x, z, s, 1);
}

// ---------- Downtown towers ----------
function buildDowntown(world, b) {
  const cx = b.cx, cz = b.cz, r = world.rand;
  const dist = Math.hypot(cx, cz);
  const core = Math.max(0, 1 - dist / 300);
  // rarer but taller towers near center
  const layouts = [[0, 0, 38, 34], [-24, 18, 28, 36], [24, -16, 30, 28]];
  const n = dist < 170 && r() < 0.55 ? 1 : (r() < 0.65 ? 2 : 3);
  let placed = 0;
  for (let i = 0; i < layouts.length && placed < n; i++) {
    const [ox, oz, w, d] = layouts[i];
    if (placed > 0 && r() < 0.25) continue;
    const x = cx + ox + (r() - 0.5) * 6, z = cz + oz + (r() - 0.5) * 6;
    const h = i === 0 ? Math.round(62 + core * 130 + r() * 52) : Math.round(34 + core * 70 + r() * 42);
    const matKeys = i === 0 ? ['glass_blue', 'glass_dark', 'glass_teal', 'glass_gold'] : ['office_tan', 'office_gray', 'glass_teal', 'hotel_cream', 'glass_blue'];
    let mat = matKeys[Math.floor(r() * matKeys.length)];
    // limit duplicates with deterministic variety
    if (i === 0 && ((b.bx + b.bz + 8) % 4) >= 0) mat = ['glass_blue', 'glass_teal', 'glass_dark', 'glass_gold', 'glass_blue'][(b.bx - b.bz + 8) % 5];
    world.addBuilding({ x, z, w, d, h, mat, name: 'Tower' });
    // stepped crown for tall towers
    if (h > 105) {
      world.addBox('f:' + mat === 'f:glass_gold' ? 'f:glass_gold' : 'f:' + mat, w * 0.62, h * 0.12, d * 0.62, x, 0.05 + h + h * 0.06, z);
      world.addCyl('metalDark', 0.16, 0.4, 18 + h * 0.12, 6, x, 0.05 + h + h * 0.12 + 9 + h * 0.06, z);
      world.addSphere('sigRedEW', 0.42, x, 0.05 + h + h * 0.12 + 18 + h * 0.12 + h * 0.06, z, 1, 1, 1, 8);
    } else if (h > 70) {
      world.addBox('roofUnit', w * 0.45, 2.2, d * 0.35, x - w * 0.1, 0.05 + h + 1.3, z + d * 0.12);
      world.addBox('metalDark', 4.2, 3.2, 4.2, x + w * 0.18, 0.05 + h + 1.8, z - d * 0.12);
    } else {
      // podium & plaza planters
      world.addBox('baseTrim', w + 1.8, 1.6, d + 1.8, x, 0.85, z);
    }
    placed++;
  }
  // street-level retail porticos facing the south/north sidewalk edges
  if (placed > 0 && r() < 0.6) {
    world.addBox('awningBlue', 12, 0.35, 3, cx - 20, 4.1, b.z1 - 2.2); for (const x of [cx - 25, cx - 15]) world.addCyl('metalLight', 0.14, 0.14, 4.0, 8, x, 2.05, b.z1 - 2.2);
    world.addVPlane('glassDark', 9, 3.1, cx - 20, 1.75, b.z1 - 4.05, 0);
  }
  // planters & trees around perimeter
  for (const [dx, dz, s] of [[-44, 44, 0.55], [44, 44, 0.55], [-44, -44, 0.5]]) world.addTree(cx + dx, cz + dz, s, 1);
  for (const dx of [-44, 44]) { world.addBox('concreteLight', 4, 0.55, 2.2, cx + dx, 0.33, cz + 44); world.addBox('grassDark', 3.6, 0.1, 1.8, cx + dx, 0.66, cz + 44); }
}

// ---------- Residential / Suburban houses ----------
function buildResidential(world, b, suburban) {
  const cx = b.cx, cz = b.cz, r = world.rand;
  const cols = suburban ? [-29, 0, 29] : [-25, 25];
  const rows = suburban ? [[cz + 24, 0], [cz - 24, Math.PI]] : [[cz + 22, 0], [cz - 24, Math.PI]];
  const facadePool = suburban ? ['brick_red', 'brick_brown', 'office_tan', 'siding_cream', 'siding_gray', 'brick_red'] : ['siding_cream', 'siding_gray', 'siding_blue', 'brick_red', 'siding_cream', 'brick_brown'];
  let idx = Math.abs(b.bx * 7 + b.bz * 13);
  for (const [z, ry] of rows) for (const dx of cols) {
    const w = suburban ? 14 + r() * 2.2 : 10.5 + r() * 2.2, d = suburban ? 10.5 + r() * 1.6 : 8.5 + r() * 1.4;
    const h = suburban ? 6.2 + r() * 1.7 : 1.55 + Math.floor(r() * 2) * 1.55 + 1.6;
    const mat = facadePool[idx % facadePool.length]; idx++;
    const x = cx + dx + (r() - 0.5) * 2.4;
    // house faces local +Z, rotate by ry (0 or PI)
    const y0 = 0.06;
    world.addBuilding({ x, z, w, d, h, y0, mat, ry, roof: false, name: 'Residence' });
    // gable roof (box slabs) — ridge along local Z; rotation only 0/PI so symmetric enough
    const roofMat = (idx % 3 === 0) ? 'shingleBrown' : 'shingle';
    addGableRoof(world, x, z, w + 1.2, d + 1.3, y0 + h, 2.3 + r() * 1.0, roofMat);
    // chimney
    world.addBox('brickRed', 0.9, 2.4, 0.9, x + w * 0.28, y0 + h + 2.2, z - (ry ? -1 : 1) * d * 0.18);
    // driveway & garage door
    const front = ry === 0 ? 1 : -1;
    const dz0 = z + front * d / 2, edge = front > 0 ? b.z1 - 0.2 : b.z0 + 0.2;
    const len = Math.abs(edge - dz0);
    if (len > 1) { world.addPlane('lotConcrete', 4.2, len, x + 2.4, 0.066, (dz0 + edge) / 2, { uv: 3 }); }
    // garage door on front face
    const gz = z + front * (d / 2 + 0.04);
    world.addVPlane('siding_cream', 3.6, 2.3, x + 2.4, y0 + 1.2, gz, ry === 0 ? 0 : Math.PI);
    world.addPlane('lineWhite', 3.8, 0.1, x + 2.4, 0.072, gz + front * 0.02, { uv: 30 });
    // front door & windows band
    world.addVPlane('woodDark', 1.1, 2.2, x - 1.8, y0 + 1.15, z + front * (d / 2 + 0.045), ry === 0 ? 0 : Math.PI);
    // porch step / small roof over door
    world.addBox('concreteLight', 2.4, 0.16, 1.2, x - 1.5, y0 + 0.1, gz + front * 0.55);
    world.addBox('awningRed', 2.6, 0.16, 1.5, x - 1.5, y0 + 2.6, gz + front * 0.65);
    // trees & shrubs
    if (r() < 0.75) world.addTree(x - w * 0.38, z - front * (d / 2 + 2.2) + front * 3.2, 0.42 + r() * 0.22, 1);
    if (suburban && r() < 0.5) {
      // backyard pool for a few homes
      world.addBox('pool', 5.5, 0.22, 3.0, x - 1.5, 0.16, z - front * (d / 2 + 4.4)); world.addBox('concreteLight', 7.2, 0.14, 4.6, x - 1.5, 0.08, z - front * (d / 2 + 4.4));
    }
  }
  // street trees at corners
  world.addTree(cx - 45, cz + 45, 0.95, 2); world.addTree(cx + 45, cz - 45, 0.95, 2);
}
function addGableRoof(world, x, z, w, d, baseY, rh, roofMat) {
  const half = w / 2, ang = Math.atan2(rh, half), slope = Math.hypot(half, rh);
  for (const s of [-1, 1]) {
    // slab running along Z, sloping down toward ±X
    world.addBox(roofMat, slope + 0.35, 0.16, d, x + s * half / 2, baseY + rh / 2 + 0.08, z, 0, 0, -s * ang);
  }
  world.addBox(roofMat, 0.38, 0.24, d + 0.2, x, baseY + rh + 0.06, z);
}

// ---------- Generic commercial strip / office ----------
function buildCommercial(world, b) {
  const cx = b.cx, cz = b.cz, r = world.rand;
  const kind = (Math.abs(b.bx * 3 + b.bz * 5)) % 3;
  if (kind === 0) {
    // office building with surface parking
    const h = 20 + Math.floor(r() * 5) * 5;
    world.addBuilding({ x: cx - 8, z: cz - 20, w: 48, d: 34, h, mat: r() < 0.5 ? 'office_gray' : 'office_tan', name: 'Office' });
    world.addBuilding({ x: cx - 8, z: cz - 1, w: 16, d: 6, h: 4.2, mat: 'office_tan', roof: false });
    world.addVPlane('glassDark', 13, 3.0, cx - 8, 1.85, cz + 2.05, 0);
    world.addBox('metalLight', 18, 0.3, 5, cx - 8, 4.25, cz + 4.4); for (const x of [cx - 16, cx - 0]) world.addCyl('metalLight', 0.15, 0.15, 4.1, 8, x, 2.1, cz + 6.2);
    parkingStripes(world, cx - 42, cx + 26, cz + 22, cz + 40, 3.2, 0.065);
    world.addParkedVehicle(cx + 12, cz + 28, 0, 'sedan', 0x9da2a8); world.addParkedVehicle(cx + 25, cz + 28, 0, 'suv', 0x2c3f5b); world.addParkedVehicle(cx - 22, cz + 28, 0, 'sedan', 0xd8d5cc);
  } else if (kind === 1) {
    // retail strip center with parking in front
    world.addBuilding({ x: cx - 8, z: cz - 26, w: 76, d: 30, h: 7.2, mat: 'store', name: 'Strip Center' });
    const signKey = ['coffee', 'pharmacy', 'bank', 'market'][Math.floor(r() * 4)];
    world.addSign(signKey, 16, 5, cx - 14, 6.0, cz - 10.8, 0);
    for (let i = 0; i < 4; i++) world.addVPlane('glassDark', 10, 3.0, cx - 38 + i * 18, 1.75, cz - 10.86, 0);
    world.addBox('awningRed', 64, 0.32, 2.6, cx - 8, 4.2, cz - 9.2); for (let i = 0; i < 5; i++) world.addCyl('metalLight', 0.12, 0.12, 4.1, 8, cx - 36 + i * 14, 2.1, cz - 8.2);
    parkingStripes(world, cx - 42, cx + 24, cz + 12, cz + 38, 3.2, 0.065);
    for (const [x, z, col, cls] of [[cx - 30, cz + 20, 0x9f3034, 'sedan'], [cx - 15, cz + 20, 0x305a80, 'suv'], [cx + 2, cz + 20, 0xd9d6cd, 'pickup'], [cx + 19, cz + 20, 0x323a44, 'sedan'], [cx - 20, cz + 33, 0x27614d, 'sedan']]) world.addParkedVehicle(x, z, Math.PI, cls, col);
  } else {
    // mixed-use mid-rise + shops
    world.addBuilding({ x: cx - 20, z: cz - 8, w: 34, d: 46, h: 30 + Math.floor(r() * 4) * 5, mat: 'glass_teal', name: 'Midrise' });
    world.addBuilding({ x: cx + 24, z: cz - 22, w: 34, d: 30, h: 9, mat: 'office_tan', name: 'Shops' });
    world.addSign('coffee', 12, 3.8, cx + 24, 7.2, cz - 6.9, 0);
    world.addBox('awningGreen', 26, 0.3, 2.4, cx + 24, 4.1, cz - 5.8);
    parkingStripes(world, cx + 4, cx + 44, cz + 16, cz + 34, 3.2, 0.065);
    world.addParkedVehicle(cx + 14, cz + 26, 0, 'suv', 0x3f4854); world.addParkedVehicle(cx + 30, cz + 26, 0, 'sedan', 0xcacdd1);
  }
}

// ---------- Industrial parks ----------
function buildIndustrial(world, b) {
  const cx = b.cx, cz = b.cz, r = world.rand;
  const keyA = r() < 0.5 ? 'warehouse_blue' : 'warehouse_tan', keyB = r() < 0.5 ? 'warehouse_tan' : 'warehouse_blue';
  // two large warehouses flanking a central alley (POI scenes sit in the alley around z = cz - 16)
  const w = 42, d = 33, zc = cz - 20, hA = 10 + r() * 2.4, hB = 10 + r() * 3;
  world.addBuilding({ x: cx - 27, z: zc, w, d, h: hA, mat: keyA, name: 'Warehouse A' });
  world.addBuilding({ x: cx + 27, z: zc, w, d, h: hB, mat: keyB, name: 'Warehouse B' });
  // loading docks facing the alley (inner faces) with roll-up doors
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) {
    const z = zc - 10 + i * 6.6;
    world.addBox('concreteLight', 2.2, 1.15, 4.6, cx + s * 4.6, 0.62, z);
    world.addVPlane('metalLight', 0.15, 3.0, cx + s * 5.92, 2.35, z, s > 0 ? -Math.PI / 2 : Math.PI / 2);
    world.addVPlane('glassDark', 3.5, 3.0, cx + s * (5.92 + 0.01), 2.55, z, s > 0 ? -Math.PI / 2 : Math.PI / 2);
  }
  // front yard props (z from cz+0 to cz+52): containers, tank farm, trailers, parking
  const conKeys = ['containerRed', 'containerBlue', 'containerGreen', 'containerOrange'];
  for (const [dx, dz, ry, stack] of [[-38, 16, 0, 2], [-27, 16, 0, 1], [30, 22, 0.08, 2], [40, 22, 0, 1], [-42, 34, Math.PI / 2, 1]]) {
    for (let k = 0; k < stack; k++) world.addBox(conKeys[Math.floor(r() * 4)], 12.2, 2.6, 2.5, cx + dx, 1.36 + k * 2.62, cz + dz, ry);
  }
  // tank farm
  for (const [dx, dz] of [[14, 34], [22, 38], [31, 34]]) {
    const rad = 3.4 + r() * 0.8; world.addCyl('tankWhite', rad, rad, 8.5, 16, cx + dx, 4.3, cz + dz); world.addSphere('tankWhite', rad, cx + dx, 8.55, cz + dz, 1, 0.45, 1, 16);
    world.addCyl('metalDark', rad + 0.2, rad + 0.2, 0.35, 16, cx + dx, 8.95, cz + dz);
    world.addCyl('metalDark', 0.12, 0.12, 2.4, 6, cx + dx + rad - 0.5, 1.2, cz + dz + rad - 0.4);
  }
  world.addBox('concreteLight', 28, 0.55, 13, cx + 22, 0.32, cz + 36);
  // semi trailers
  for (const [dx, dz, ry] of [[-30, 30, 0.1], [-24, 30, 0.1]]) { world.addBox('metalLight', 10.5, 2.8, 2.6, cx + dx, 2.15, cz + dz, ry); world.addBox('metalDark', 2.8, 1.1, 2.4, cx + dx - 6.3, 1.1, cz + dz, ry); }
  // parking at east side and small office shack
  world.addBox('siding_cream', 8, 3.0, 5, cx - 26, 1.55, cz + 44); world.addBox('metalLight', 9, 0.2, 6, cx - 26, 3.15, cz + 44); world.addVPlane('glassDark', 3.2, 1.4, cx - 26, 1.85, cz + 46.55, 0);
  parkingStripes(world, cx + 34, cx + 44, cz + 40, cz + 50, 3.2, 0.065);
  world.addParkedVehicle(cx + 40, cz + 44, Math.PI, 'pickup', 0x69717a);
  // batch of road cones inside alley
  for (let i = 0; i < 4; i++) addConeBatch(world, cx - 1.8 + i * 1.3, cz - 28, 0.06);
  // trees at corner
  world.addTree(cx - 45, cz + 46, 0.6, 1); world.addTree(cx + 45, cz + 46, 0.55, 1);
}

// ---------- Woodland block (-4,3) ----------
function buildWoodland(world, b) {
  const r = world.random || world.rand;
  for (let i = 0; i < 46; i++) { const x = b.x0 + 4 + r() * (b.x1 - b.x0 - 8), z = b.z0 + 4 + r() * (b.z1 - b.z0 - 8); world.addTree(x, z, 1.0 + r() * 0.9, 3); }
  // small ranger cabin & trailhead
  world.addBuilding({ x: b.cx + 20, z: b.cz - 18, w: 8, d: 6, h: 3.2, mat: 'siding_gray', name: 'Ranger Cabin' });
}

// ---------- River park row (bz=2) ----------
function buildRiverPark(world, b) {
  const r = world.rand;
  const zc = world.riverZ(b.cx);
  // trails along both banks
  world.addPlane('lotConcrete', 96, 2.2, b.cx, 0.058, 286.5, { uv: 4 });
  // trees on banks (not in river)
  for (let i = 0; i < 14; i++) {
    const x = b.x0 + 4 + r() * (b.x1 - b.x0 - 8);
    const north = r() < 0.5; const z = north ? 268 + r() * 12 : 336 + r() * 12;
    world.addTree(x, z, 0.9 + r() * 0.8, 2);
  }
  // benches on south bank near trail
  for (const x of [b.cx - 22, b.cx + 12, b.cx + 34]) {
    world.addBox('wood', 2.1, 0.12, 0.55, x, 0.64, 344.5); world.addBox('wood', 2.1, 0.55, 0.12, x, 0.92, 344.78);
    for (const s of [-1, 1]) world.addBox('metalDark', 0.1, 0.52, 0.45, x + s * 0.82, 0.36, 344.5);
  }
}

// ---------- Rural farmland, barns, woodland clusters outside the beltway ----------
function buildRural(world) {
  const r = world.rand;
  const fieldKeys = ['field_wheat', 'field_pasture', 'field_plowed', 'field_cotton', 'field_green', 'field_orchard'];
  const band = (ax) => { const out = []; for (let k = -5; k <= 3; k++) out.push([k * 120 + 12, (k + 1) * 120 - 12]); return out; };
  // Outer strips: West and East (x beyond ±492); bands along z between horizontal road extensions
  for (const sideX of [-1, 1]) {
    for (let bi = 0; bi < 9; bi++) {
      const z0 = -480 + bi * 120 + 12, z1 = -480 + (bi + 1) * 120 - 12, zc = (z0 + z1) / 2;
      // two field parcels
      for (let p = 0; p < 2; p++) {
        const x0 = sideX < 0 ? -704 + p * 104 : 492 + p * 104, x1 = x0 + 96;
        world.addPlane(fieldKeys[(bi + p * 2 + (sideX > 0 ? 3 : 0)) % 6], 96, z1 - z0, (x0 + x1) / 2, 0.044, zc, { uv: 13 });
        // fence posts along field edge (cheap)
        for (let fz = z0 + 2; fz < z1 - 1; fz += 14) { world.addBox('woodDark', 0.16, 1.25, 0.16, x1 + 2, 0.65, fz); world.addBox('wood', 0.1, 0.12, 14, x1 + 2, 0.95, fz + 7); }
      }
      // farmstead near the road at one end
      const hx = sideX < 0 ? -612 + (bi % 2) * 10 : 612 - (bi % 2) * 10, hz = z0 + (bi % 2 ? 22 : z1 - z0 - 22);
      addFarmstead(world, hx, hz, bi + (sideX > 0 ? 5 : 0), sideX);
      // lone trees along parcel boundary
      for (let t = 0; t < 4; t++) world.addTree(sideX < 0 ? -708 + r() * 10 : 706 - r() * 10, z0 + r() * (z1 - z0), 1.0 + r() * 0.7, 3);
    }
  }
  // North and South strips: z beyond ±492; bands along x between vertical road extensions
  for (const sideZ of [-1, 1]) {
    for (let bi = 0; bi < 9; bi++) {
      const x0 = -480 + bi * 120 + 12, x1 = -480 + (bi + 1) * 120 - 12, xc = (x0 + x1) / 2;
      for (let p = 0; p < 2; p++) {
        const z0 = sideZ < 0 ? -704 + p * 104 : 492 + p * 104, z1 = z0 + 96;
        // leave room for farmstead in some bands
        if ((bi + p) % 3 === 0) { world.addTreeCluster((x0 + x1) / 2, (z0 + z1) / 2, 19, 58, 42); continue; }
        world.addPlane(fieldKeys[(bi + p * 3 + (sideZ > 0 ? 4 : 0)) % 6], x1 - x0, 96, xc, 0.044, (z0 + z1) / 2, { uv: 13 });
        for (let fx = x0 + 2; fx < x1 - 1; fx += 14) { world.addBox('woodDark', 0.16, 1.25, 0.16, fx, 0.65, z1 + 2); world.addBox('wood', 14, 0.12, 0.1, fx + 7, 0.95, z1 + 2); }
      }
      const hx2 = x0 + (bi % 2 ? 22 : x1 - x0 - 22), hz2 = sideZ < 0 ? -612 + (bi % 2) * 8 : 612 - (bi % 2) * 8;
      if ((bi % 3) !== 2) addFarmstead(world, hx2, hz2, bi + (sideZ > 0 ? 9 : 2), sideZ * 2);
    }
  }
  // Outer corner fields & dense woods
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    world.addPlane(fieldKeys[(sx + 1 + (sz > 0 ? 1 : 0)) % 6], 170, 170, sx * 615, 0.046, sz * 615, { uv: 20 });
    world.addTreeCluster(sx * 610 + 58, sz * 615 - 55, 30, 80, 70);
    addFarmstead(world, sx * 548, sz * 548, 20 + sx + sz * 2, sx);
  }
  // extra tree clusters in rural strips for dense woodland
  const clusters = [[-620, -400, 38, 75, 85], [-660, -40, 34, 70, 88], [-590, 300, 28, 55, 75], [620, -300, 32, 72, 86], [650, 160, 26, 60, 80], [630, 400, 38, 75, 85], [-320, -620, 40, 85, 70], [260, -630, 36, 84, 70], [-200, 620, 34, 82, 66], [330, 620, 40, 88, 66]];
  for (const [x, z, n, w, d] of clusters) world.addTreeCluster(x, z, n, w, d);
  // a few large hay bales and ponds as visual landmarks
  for (const [x, z, s] of [[-630, -80, 0.9], [-560, 200, 0.8], [640, 260, 0.9], [210, -600, 0.85], [-280, 590, 0.8]]) {
    world.addCyl('field_wheat', 2.0 * s, 2.0 * s, 2.4 * s, 14, x, 1.25 * s, z, 0, Math.PI / 2);
  }
}

function addFarmstead(world, x, z, idx, facing) {
  // Farmhouse, barn, silo, windmill, hay bales and a tractor-ish shape around (x,z)
  const houseW = 11, houseD = 9, houseH = 4.4;
  world.addBuilding({ x: x - 10, z: z - 8, w: houseW, d: houseD, h: houseH, y0: 0.05, mat: idx % 2 ? 'siding_cream' : 'siding_blue', roof: false, name: 'Farmhouse' });
  addGableRoof(world, x - 10, z - 8, houseW + 1.2, houseD + 1.3, 0.05 + houseH, 2.4, idx % 2 ? 'shingleBrown' : 'shingle');
  world.addBox('concreteLight', 2.0, 0.15, 1.6, x - 10, 0.13, z - 2.6);
  // Barn
  const bx = x + 14, bz = z - 6, bw = 16, bd = 22, bh = 6.2;
  world.addBuilding({ x: bx, z: bz, w: bw, d: bd, h: bh, y0: 0.05, mat: 'brick_red', roof: false, name: 'Barn' });
  addGableRoof(world, bx, bz, bw + 1.6, bd + 1.8, 0.05 + bh, 4.0, 'shingleBrown');
  world.addVPlane('woodDark', 5.4, 4.4, bx, 2.35, bz + bd / 2 + 0.05, 0);
  world.addVPlane('lineWhite', 4.4, 0.16, bx, 2.35, bz + bd / 2 + 0.07, 0); world.addVPlane('lineWhite', 0.16, 4.0, bx, 2.35, bz + bd / 2 + 0.07, 0);
  // Silo
  world.addCyl('tankWhite', 2.3, 2.5, 9.5, 16, bx + 11, 4.8, bz - 6); world.addSphere('metalLight', 2.3, bx + 11, 9.6, bz - 6, 1, 0.65, 1, 14); world.addCyl('metalDark', 2.4, 2.4, 0.3, 16, bx + 11, 9.5, bz - 6);
  // Windmill
  const wx = x - 2, wz = z + 10; world.addCyl('metalDark', 0.1, 0.14, 9.5, 6, wx, 4.8, wz);
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; world.addBox('metalLight', 0.14, 0.14, 2.0, wx + 0.75, 9.6 + Math.sin(a) * 0.75, wz + Math.cos(a) * 0.75, 0, a, 0); }
  world.addBox('metalDark', 0.15, 0.15, 2.2, wx + 1.8, 9.6, wz);
  // hay bales / trough
  for (const [dx, dz] of [[-24, 8], [-20, 11], [-27, 12]]) { world.addCyl('field_wheat', 1.5, 1.5, 1.9, 12, x + dx, 0.98, z + dz, 0, Math.PI / 2); }
  world.addBox('wood', 3.0, 0.5, 0.9, x + 2, 0.35, z + 14);
  // Trees
  world.addTree(x - 20, z - 12, 1.15, 1); world.addTree(x + 24, z + 10, 1.0, 3); world.addTree(x + 2, z - 16, 0.95, 2);
}
