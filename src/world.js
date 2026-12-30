// Open-world Harris County: roads, blocks, environment, weather, sky, routing and collisions.
import * as THREE from 'three';
import { Sky } from 'three/addons/objects/Sky.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import {
  BLOCK, GRID_MIN, GRID_MAX, WORLD_LIMIT, ROAD_Y, SIDEWALK, clamp, lerp, roadHalf, nodePos, districtOf,
  blockCenter,
} from './data.js';
import {
  setAnisotropy, buildFacadeTextures, FACADE_SPECS, makeAsphalt, makeConcrete, makeGrass, makeShingle, makeWaterNormal,
  makeGlowTexture, makeCloudTexture, makeSignTexture, SIGN_DESIGNS, makeFlagTexture, makeHelipadTexture, texFrom,
} from './textures.js';
import { createVehicle, civilianSpec } from './models-vehicle.js';
import { VEHICLE_CLASS } from './data.js';
import { buildCity } from './city.js';

export const isSignalNode = (i, j) => Math.abs(i) <= 2 && Math.abs(j) <= 2;

const C = (hex) => new THREE.Color(hex);
const WEATHERS = {
  clear: { label: 'Clear', rain: 0, cloud: 0.22, fogFar: 1050, fogNear: 90, sun: 1.0, wet: 0, wind: 0.35 },
  cloudy: { label: 'Cloudy', rain: 0, cloud: 0.86, fogFar: 840, fogNear: 80, sun: 0.52, wet: 0, wind: 0.7 },
  rain: { label: 'Heavy Rain', rain: 0.72, cloud: 1.0, fogFar: 540, fogNear: 55, sun: 0.3, wet: 1.0, wind: 0.8 },
  storm: { label: 'Thunderstorm', rain: 1.0, cloud: 1.0, fogFar: 390, fogNear: 45, sun: 0.18, wet: 1.25, wind: 1.45 },
  fog: { label: 'Fog', rain: 0, cloud: 0.9, fogFar: 170, fogNear: 12, sun: 0.32, wet: 0.4, wind: 0.18 },
  mist: { label: 'Morning Mist', rain: 0, cloud: 0.55, fogFar: 380, fogNear: 30, sun: 0.68, wet: 0.28, wind: 0.15 },
  wind: { label: 'Strong Winds', rain: 0.08, cloud: 0.68, fogFar: 820, fogNear: 75, sun: 0.72, wet: 0.15, wind: 1.9 },
};

export class World {
  constructor(scene, renderer) {
    this.scene = scene; this.renderer = renderer;
    this.batches = new Map(); this.mats = {}; this.colliders = []; this.blocks = []; this.trees = [];
    this.streetLamps = []; this.parkedCars = []; this.pois = [];
    this.time = 17.9; this.weatherKey = 'clear'; this.weather = { ...WEATHERS.clear }; this.weatherTarget = { ...WEATHERS.clear };
    this.wet = 0; this.nightFactor = 0; this.lampsOn = 0; this.lightningT = 0; this.nextLightning = 12; this.onThunder = null;
    this.quality = 'high'; this.signals = null; this.signalState = { ns: 'green', ew: 'red' }; this.signalT = 0;
    this._envT = 0; this._tmpColor = new THREE.Color(); this._v = new THREE.Vector3();
    this.rand = mulberry(20260330);
    const maxAniso = renderer.capabilities.getMaxAnisotropy(); setAnisotropy(maxAniso);
  }

  // ---------- geometry batching ----------
  addGeo(key, geo) { if (!this.batches.has(key)) this.batches.set(key, []); this.batches.get(key).push(geo); }
  addBox(key, w, h, d, x, y, z, ry = 0, rx = 0, rz = 0) {
    const g = new THREE.BoxGeometry(w, h, d); if (rx) g.rotateX(rx); if (rz) g.rotateZ(rz); if (ry) g.rotateY(ry); g.translate(x, y, z); this.addGeo(key, g);
  }
  addCyl(key, rt, rb, h, seg, x, y, z, rx = 0, rz = 0) {
    const g = new THREE.CylinderGeometry(rt, rb, h, seg); if (rx) g.rotateX(rx); if (rz) g.rotateZ(rz); g.translate(x, y, z); this.addGeo(key, g);
  }
  addSphere(key, r, x, y, z, sx = 1, sy = 1, sz = 1, seg = 12) {
    const g = new THREE.SphereGeometry(r, seg, Math.max(6, seg - 2)); g.scale(sx, sy, sz); g.translate(x, y, z); this.addGeo(key, g);
  }
  addPlane(key, w, d, x, y, z, opt = {}) {
    const { uv = 8, ry = 0, rx = -Math.PI / 2, rxOff = 0 } = opt;
    const g = new THREE.PlaneGeometry(w, d);
    const a = g.attributes.uv; for (let i = 0; i < a.count; i++) a.setXY(i, a.getX(i) * w / uv, a.getY(i) * d / uv);
    if (rx) g.rotateX(rx); if (rxOff) g.rotateX(rxOff); if (ry) g.rotateY(ry); g.translate(x, y, z); this.addGeo(key, g);
  }
  addVPlane(key, w, h, x, y, z, ry = 0, uv = 0) {
    const g = new THREE.PlaneGeometry(w, h);
    if (uv) { const a = g.attributes.uv; for (let i = 0; i < a.count; i++) a.setXY(i, a.getX(i) * w / uv, a.getY(i) * h / uv); }
    g.rotateY(ry); g.translate(x, y, z); this.addGeo(key, g);
  }
  addSign(key, w, h, x, y, z, ry = 0) { this.addVPlane('sign:' + key, w, h, x, y, z, ry); }

  addBuilding(o) {
    const { x, z, w, d, h, mat = 'office_tan', y0 = 0.05, ry = 0, collide = true, roof = 'roofFlat', name = '', roofDetail = true, base = true } = o;
    const key = 'f:' + mat;
    const g = new THREE.BoxGeometry(w, h, d);
    const pos = g.attributes.position, nor = g.attributes.normal, uv = g.attributes.uv;
    const off = ((x * 0.013 + z * 0.017) % 1 + 1) % 1;
    for (let i = 0; i < pos.count; i++) {
      const px = pos.getX(i), py = pos.getY(i), pz = pos.getZ(i), nx = nor.getX(i), ny = nor.getY(i), nz = nor.getZ(i);
      if (Math.abs(ny) > 0.5) uv.setXY(i, px / 6 + off, pz / 6);
      else if (Math.abs(nx) > 0.5) uv.setXY(i, pz / 12 + off * 3, (py + h / 2) / 12);
      else uv.setXY(i, px / 12 + off * 5, (py + h / 2) / 12);
    }
    if (ry) g.rotateY(ry); g.translate(x, y0 + h / 2, z); this.addGeo(key, g);
    if (base && roof !== false) { this.addBox('baseTrim', (Math.abs(Math.cos(ry)) > 0.5 ? w : d) + 0.24, 0.5, (Math.abs(Math.cos(ry)) > 0.5 ? d : w) + 0.24, x, y0 + 0.25, z, ry); }
    if (roof && roofDetail) {
      const rw = w + 0.5, rd = d + 0.5;
      if (Math.abs(Math.sin(ry)) > 0.5) this.addBox(roof, rd, 0.22, rw, x, y0 + h + 0.1, z); else this.addBox(roof, rw, 0.22, rd, x, y0 + h + 0.1, z);
      // rooftop mechanical units
      const n = Math.max(1, Math.floor(w * d / 420));
      for (let i = 0; i < n; i++) {
        const uw = 2 + this.rand() * Math.min(4, w * 0.2), ud = 2 + this.rand() * Math.min(4, d * 0.2), uh = 1 + this.rand() * 1.8;
        const ux = x + (this.rand() - 0.5) * (w * 0.55), uz = z + (this.rand() - 0.5) * (d * 0.55);
        this.addBox('roofUnit', uw, uh, ud, ux, y0 + h + 0.2 + uh / 2, uz);
      }
    }
    if (collide) this.addCollider(x, z, w, d, ry, h);
    return { x, z, w, d, h, mat };
  }
  addCollider(x, z, w, d, ry = 0, h = 10, type = 'building') {
    const c = Math.abs(Math.cos(ry)), s = Math.abs(Math.sin(ry));
    const hw = (w * c + d * s) / 2, hd = (w * s + d * c) / 2;
    this.colliders.push({ x0: x - hw, x1: x + hw, z0: z - hd, z1: z + hd, h, type });
  }
  addTree(x, z, s = 1, kind = 0) { this.trees.push({ x, z, s, kind }); }
  addTreeCluster(x, z, n, w, d) { for (let i = 0; i < n; i++) this.addTree(x + (this.rand() - 0.5) * w, z + (this.rand() - 0.5) * d, 0.85 + this.rand() * 0.8, 3); }
  addParkedVehicle(x, z, ry, cls, color) {
    const v = createVehicle(civilianSpec({ cls, paint: color }), { npc: true }); v.position.set(x, ROAD_Y, z); v.rotation.y = ry; this.scene.add(v); this.parkedCars.push(v);
    const c = Math.abs(Math.cos(ry)) > 0.5;
    const L = cls === 'van' || cls === 'pickup' ? 5.3 : 4.75, W = cls === 'sedan' ? 1.95 : 2.05;
    this.colliders.push({ x0: x - (c ? W : L) / 2, x1: x + (c ? W : L) / 2, z0: z - (c ? L : W) / 2, z1: z + (c ? L : W) / 2, h: 1.6, type: 'car' });
    return v;
  }

  // ---------- materials ----------
  initMaterials() {
    this.facadeTex = buildFacadeTextures();
    this.facadeMats = [];
    for (const kind of Object.keys(FACADE_SPECS)) {
      const t = this.facadeTex[kind], spec = FACADE_SPECS[kind];
      const m = new THREE.MeshStandardMaterial({ map: t.map, roughnessMap: t.roughnessMap, emissiveMap: t.emissiveMap, emissive: 0xffffff, emissiveIntensity: 0, roughness: 1.0, metalness: spec.metal, envMapIntensity: 0.9 });
      m.userData.baseColor = C(spec.base);
      this.mats['f:' + kind] = m; this.facadeMats.push(m);
    }
    const asp = makeAsphalt();
    this.asphaltTex = asp;
    this.mats.asphalt = new THREE.MeshStandardMaterial({ map: asp.map, normalMap: asp.normalMap, normalScale: new THREE.Vector2(0.5, 0.5), roughnessMap: asp.roughnessMap, roughness: 0.86, metalness: 0.06, color: 0xffffff, envMapIntensity: 0.35 });
    this.mats.lotAsphalt = new THREE.MeshStandardMaterial({ map: asp.map, roughness: 0.92, metalness: 0.02, color: 0xc4c7cb, envMapIntensity: 0.2 });
    const conc = makeConcrete();
    this.mats.sidewalk = new THREE.MeshStandardMaterial({ map: conc.map, roughness: 0.9, metalness: 0.02, color: 0xd4d2ca, envMapIntensity: 0.25 });
    this.mats.lotConcrete = new THREE.MeshStandardMaterial({ map: conc.map, roughness: 0.93, metalness: 0.02, color: 0xbfc1be });
    this.mats.baseTrim = new THREE.MeshStandardMaterial({ color: 0x8e8f8b, roughness: 0.9, metalness: 0.02 });
    this.mats.siding_cream = new THREE.MeshStandardMaterial({ color: 0xd8c9a8, roughness: 0.86, metalness: 0.02 });
    this.mats.concreteLight = new THREE.MeshStandardMaterial({ map: conc.map, color: 0xd8d4c9, roughness: 0.9 });
    this.mats.concreteDark = new THREE.MeshStandardMaterial({ color: 0x6b6f73, roughness: 0.92 });
    const grass = makeGrass();
    this.mats.grass = new THREE.MeshStandardMaterial({ map: grass, roughness: 0.96, metalness: 0, color: 0xd3dfba });
    this.mats.grassDark = new THREE.MeshStandardMaterial({ map: grass, roughness: 0.98, color: 0x9db184 });
    const shingle = makeShingle();
    this.mats.shingle = new THREE.MeshStandardMaterial({ map: shingle, roughness: 0.9, color: 0xffffff });
    this.mats.shingleBrown = new THREE.MeshStandardMaterial({ map: shingle, roughness: 0.9, color: 0xb28a6a });
    this.mats.roofFlat = new THREE.MeshStandardMaterial({ map: conc.map, color: 0x666b70, roughness: 0.95, metalness: 0.05 });
    this.mats.roofUnit = new THREE.MeshStandardMaterial({ color: 0x9da2a6, roughness: 0.6, metalness: 0.5 });
    this.mats.dirt = new THREE.MeshStandardMaterial({ map: texFrom(makeFieldCanvas('plowed')), roughness: 0.98, color: 0xb8aca0 });
    for (const f of ['wheat', 'pasture', 'plowed', 'cotton', 'green', 'orchard']) { this.mats['field_' + f] = new THREE.MeshStandardMaterial({ map: texFrom(makeFieldCanvas(f === 'orchard' ? 'green' : f)), roughness: 0.97, metalness: 0, color: 0xffffff }); }
    this.mats.water = new THREE.MeshPhysicalMaterial({ color: 0x21454d, roughness: 0.08, metalness: 0.28, transparent: true, opacity: 0.93, normalMap: makeWaterNormal(), normalScale: new THREE.Vector2(0.75, 0.75), envMapIntensity: 1.6, clearcoat: 1, clearcoatRoughness: 0.08 });
    this.waterNormalTex = this.mats.water.normalMap;
    const mk = (color, rough = 0.8, metal = 0.05, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal, ...extra });
    Object.assign(this.mats, {
      metalDark: mk(0x252a30, 0.45, 0.7), metalLight: mk(0xb7bdc3, 0.38, 0.65), wood: mk(0x7b5a3b, 0.88, 0.0), woodDark: mk(0x4e3725, 0.9, 0.0), brickRed: mk(0x7d3c31, 0.92, 0.02),
      tankWhite: mk(0xd8dad5, 0.42, 0.45), containerRed: mk(0xa23a2f, 0.72, 0.2), containerBlue: mk(0x2d5b84, 0.72, 0.2), containerGreen: mk(0x3b7150, 0.72, 0.2), containerOrange: mk(0xc47125, 0.72, 0.2),
      awningRed: mk(0x9f352c, 0.8, 0.0), awningBlue: mk(0x214d78, 0.8, 0.0), awningGreen: mk(0x2f6a4c, 0.8, 0.0), awningYellow: mk(0xd7ab3b, 0.8, 0.0),
      glassDark: mk(0x1c3347, 0.12, 0.5), solar: mk(0x142b4a, 0.25, 0.65), pool: mk(0x2fa9c8, 0.08, 0.25, { transparent: true, opacity: 0.85, envMapIntensity: 1.5 }),
      lineWhite: mk(0xd6d7cf, 0.72, 0.0), lineYellow: mk(0xd9ad3a, 0.72, 0.0), lineBlue: mk(0x3e7cb4, 0.7, 0.0), dirtPile: mk(0x74604c, 0.98, 0.0),
      lampHead: mk(0x403a2d, 0.45, 0.2, { emissive: 0xffd58c, emissiveIntensity: 0.2 }), sigHousing: mk(0x1a1d21, 0.5, 0.35),
      sigRedNS: mk(0x1a0808, 0.4, 0.1, { emissive: 0xff2a1a, emissiveIntensity: 3 }), sigYellowNS: mk(0x1a1408, 0.4, 0.1, { emissive: 0xffb020, emissiveIntensity: 0.05 }), sigGreenNS: mk(0x06180c, 0.4, 0.1, { emissive: 0x1cff5e, emissiveIntensity: 0.05 }),
      sigRedEW: mk(0x06180c, 0.4, 0.1, { emissive: 0xff2a1a, emissiveIntensity: 0.05 }), sigYellowEW: mk(0x1a1408, 0.4, 0.1, { emissive: 0xffb020, emissiveIntensity: 0.05 }), sigGreenEW: mk(0x180808, 0.4, 0.1, { emissive: 0x1cff5e, emissiveIntensity: 3 }),
      stopSign: new THREE.MeshStandardMaterial({ map: makeStopTexture(), roughness: 0.5, metalness: 0.15, transparent: true, alphaTest: 0.3, side: THREE.DoubleSide, emissive: 0xffffff, emissiveMap: makeStopTexture(), emissiveIntensity: 0.15 }),
      flagTexas: new THREE.MeshStandardMaterial({ map: makeFlagTexture('texas'), roughness: 0.8, side: THREE.DoubleSide }),
      flagUS: new THREE.MeshStandardMaterial({ map: makeFlagTexture('us'), roughness: 0.8, side: THREE.DoubleSide }),
      helipad: new THREE.MeshBasicMaterial({ map: makeHelipadTexture(), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }),
      route: new THREE.MeshBasicMaterial({ color: 0x49d8ff, transparent: true, opacity: 0.82, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending }),
    });
    for (const key of Object.keys(SIGN_DESIGNS)) { const t = makeSignTexture(key); this.mats['sign:' + key] = new THREE.MeshStandardMaterial({ map: t, emissiveMap: t, emissive: 0xffffff, emissiveIntensity: 0.3, roughness: 0.55, metalness: 0.1 }); this.mats['sign:' + key].userData.signGlow = true; }
    // ground material
    this.mats.ground = new THREE.MeshStandardMaterial({ map: texFrom(makeFieldCanvas('pasture')), roughness: 1.0, metalness: 0, color: 0x9ca882 });
    // puddle material
    this.puddleMat = new THREE.MeshPhysicalMaterial({ color: 0x223342, roughness: 0.04, metalness: 0.65, transparent: true, opacity: 0, envMapIntensity: 2.2, depthWrite: false });
  }

  finalizeBatches() {
    for (const [key, geos] of this.batches) {
      const mat = this.mats[key]; if (!mat) { console.warn('Missing material for batch', key); continue; }
      const normalized = geos.map(g => { const n = g.index ? g.toNonIndexed() : g; for (const k of Object.keys(n.attributes)) if (!['position', 'normal', 'uv'].includes(k)) n.deleteAttribute(k); if (!n.attributes.uv) { const c = n.attributes.position.count; n.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(c * 2), 2)); } return n; });
      const merged = mergeGeometries(normalized, false); normalized.forEach(g => g.dispose()); geos.length = 0;
      if (!merged) { console.warn('Merge failed for', key); continue; }
      merged.computeBoundingSphere();
      const mesh = new THREE.Mesh(merged, mat);
      const noShadow = ['asphalt', 'lotAsphalt', 'sidewalk', 'lotConcrete', 'grass', 'grassDark', 'ground', 'dirt', 'lineWhite', 'lineYellow', 'lineBlue', 'helipad'].includes(key) || key.startsWith('sign:') || key.startsWith('field_');
      mesh.receiveShadow = !key.startsWith('sign:');
      mesh.castShadow = !noShadow && !key.startsWith('f:glass') && wallKey(key) && (this.quality === 'high' || this.quality === 'ultra');
      mesh.frustumCulled = true; this.scene.add(mesh); this.batchMeshes = this.batchMeshes || []; this.batchMeshes.push(mesh);
    }
    this.batches.clear();
  }

  // ---------- world construction ----------
  build() {
    this.initMaterials();
    this.buildSky();
    this.buildGroundAndRoads();
    this.buildWater();
    buildCity(this);
    this.buildTrees();
    this.buildStreetFurniture();
    this.finalizeBatches();
    this.buildGlowPoints();
    this.buildPuddles();
    this.buildWeatherParticles();
    this.buildWaypoint();
    this.buildFarScenery();
    this.setWeather('clear', true);
    this.updateSignals(0);
  }

  buildSky() {
    const scene = this.scene;
    scene.background = C(0x7fa8cc);
    scene.fog = new THREE.Fog(0xa9c4de, 90, 1050);
    this.sky = new Sky(); this.sky.scale.setScalar(6000); this.sky.frustumCulled = false; scene.add(this.sky);
    this.envSky = new Sky(); this.envSky.scale.setScalar(1000); const envScene = new THREE.Scene(); envScene.add(this.envSky);
    this.pmrem = new THREE.PMREMGenerator(this.renderer); this.pmrem.compileEquirectangularShader(); this.envScene = envScene;
    this.sun = new THREE.DirectionalLight(0xfff0dd, 2.4); this.sun.castShadow = true;
    const sm = this.quality === 'low' ? 512 : this.quality === 'medium' ? 1024 : 2048;
    this.sun.shadow.mapSize.set(sm, sm); this.sun.shadow.camera.left = -120; this.sun.shadow.camera.right = 120; this.sun.shadow.camera.top = 120; this.sun.shadow.camera.bottom = -120; this.sun.shadow.camera.near = 10; this.sun.shadow.camera.far = 520; this.sun.shadow.bias = -0.00035; this.sun.shadow.normalBias = 0.045;
    scene.add(this.sun); scene.add(this.sun.target);
    this.hemi = new THREE.HemisphereLight(0xbfd8ff, 0x7b705f, 0.75); scene.add(this.hemi);
    this.moonLight = new THREE.DirectionalLight(0x7f9bd6, 0.0); scene.add(this.moonLight);
    this.flashLight = new THREE.PointLight(0xcfe0ff, 0, 600, 1.0); scene.add(this.flashLight);
    // stars
    const starPos = []; const r = mulberry(77);
    for (let i = 0; i < 900; i++) { const az = r() * Math.PI * 2, el = Math.asin(r() * 0.95 + 0.03); const rad = 1700; starPos.push(Math.cos(az) * Math.cos(el) * rad, Math.sin(el) * rad, Math.sin(az) * Math.cos(el) * rad); }
    const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.Float32BufferAttribute(starPos, 3));
    this.stars = new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xdde8ff, size: 2.2, sizeAttenuation: false, transparent: true, opacity: 0, depthWrite: false, fog: false }));
    this.stars.frustumCulled = false; scene.add(this.stars);
    // moon sprite
    this.moon = new THREE.Sprite(new THREE.SpriteMaterial({ map: makeGlowTexture('rgba(235,242,255,1)'), color: 0xdfe9ff, transparent: true, opacity: 0, depthWrite: false, fog: false }));
    this.moon.scale.set(120, 120, 1); scene.add(this.moon);
    // clouds
    this.clouds = new THREE.Group(); scene.add(this.clouds);
    const cloudTexs = [makeCloudTexture(1), makeCloudTexture(2), makeCloudTexture(3)];
    this.cloudSprites = [];
    const cr = mulberry(5150);
    for (let i = 0; i < 22; i++) {
      const mat = new THREE.SpriteMaterial({ map: cloudTexs[i % 3], transparent: true, opacity: 0.5, depthWrite: false, fog: false, color: 0xffffff });
      const sp = new THREE.Sprite(mat); const ang = cr() * Math.PI * 2, rad = 420 + cr() * 720;
      sp.position.set(Math.cos(ang) * rad, 210 + cr() * 220, Math.sin(ang) * rad); const sc = 340 + cr() * 380; sp.scale.set(sc, sc * 0.42, 1); sp.userData.base = sc; this.clouds.add(sp); this.cloudSprites.push(sp);
    }
  }

  buildGroundAndRoads() {
    // Ground
    this.addPlane('ground', 3400, 3400, 0, -0.02, 0, { uv: 36 });
    // River bank grass corridor across entire city
    this.addPlane('grass', 1700, 118, 0, 0.038, 306, { uv: 18 });
    // Roads: horizontal then vertical (vertical slightly higher to avoid z-fighting)
    for (let j = GRID_MIN; j <= GRID_MAX; j++) {
      const h = roadHalf(j), w = h * 2;
      this.addPlane('asphalt', 1700, w, 0, ROAD_Y, j * BLOCK, { uv: 9 });
      this.addRoadMarkings(true, j, h);
    }
    for (let i = GRID_MIN; i <= GRID_MAX; i++) {
      const h = roadHalf(i), w = h * 2;
      this.addPlane('asphalt', w, 1700, i * BLOCK, ROAD_Y + 0.004, 0, { uv: 9 });
      this.addRoadMarkings(false, i, h);
    }
    // Blocks: sidewalks and lots
    for (let bx = -4; bx < 4; bx++) for (let bz = -4; bz < 4; bz++) {
      const cx = bx * BLOCK + 60, cz = bz * BLOCK + 60;
      const hl = roadHalf(bx), hr = roadHalf(bx + 1), ht = roadHalf(bz), hb = roadHalf(bz + 1);
      const xL = cx - 60 + hl, xR = cx + 60 - hr, zT = cz - 60 + ht, zB = cz + 60 - hb;
      const x0 = xL + SIDEWALK, x1 = xR - SIDEWALK, z0 = zT + SIDEWALK, z1 = zB - SIDEWALK;
      const district = districtOf(bx, bz);
      // Sidewalk planes (top) + curb strips
      this.addPlane('sidewalk', SIDEWALK, zB - zT, xL + SIDEWALK / 2, 0.18, cz, { uv: 2.2 });
      this.addPlane('sidewalk', SIDEWALK, zB - zT, xR - SIDEWALK / 2, 0.18, cz, { uv: 2.2 });
      this.addPlane('sidewalk', xR - xL - SIDEWALK * 2, SIDEWALK, cx, 0.18, zT + SIDEWALK / 2, { uv: 2.2 });
      this.addPlane('sidewalk', xR - xL - SIDEWALK * 2, SIDEWALK, cx, 0.18, zB - SIDEWALK / 2, { uv: 2.2 });
      this.addBox('concreteLight', 0.32, 0.18, zB - zT, xL + 0.16, 0.09, cz); this.addBox('concreteLight', 0.32, 0.18, zB - zT, xR - 0.16, 0.09, cz);
      this.addBox('concreteLight', xR - xL, 0.18, 0.32, cx, 0.09, zT + 0.16); this.addBox('concreteLight', xR - xL, 0.18, 0.32, cx, 0.09, zB - 0.16);
      // Lot slab material by district
      let lotKey = 'lotAsphalt';
      if (['residential', 'suburban', 'school', 'park', 'woodland', 'station'].includes(district)) lotKey = (district === 'station' || district === 'school') ? 'lotConcrete' : 'grass';
      if (district === 'riverpark') lotKey = null;
      if (district === 'construction') lotKey = 'dirt';
      if (lotKey) this.addPlane(lotKey, x1 - x0, z1 - z0, (x0 + x1) / 2, 0.05, (z0 + z1) / 2, { uv: 8 });
      this.blocks.push({ bx, bz, district, x0, x1, z0, z1, cx, cz, xL, xR, zT, zB });
    }
    this.addIntersectionMarkings();
    // Extended rural road shoulders (thin grass strips already ground); add center lines already part of markings.
    // Bridge railings over Buffalo Bayou for each vertical road
    for (let i = GRID_MIN; i <= GRID_MAX; i++) {
      const h = roadHalf(i) + 0.75, x = i * BLOCK;
      for (const s of [-1, 1]) {
        this.addBox('concreteLight', 0.55, 0.95, 52, x + s * h, 0.52, 306);
        this.addBox('metalDark', 0.12, 0.55, 52, x + s * h, 1.25, 306);
        this.addBox('metalLight', 0.2, 0.08, 52, x + s * h, 1.55, 306);
        for (let z = 282; z <= 330; z += 8) this.addBox('concreteDark', 0.75, 2.2, 1.1, x + s * h, -0.7, z);
      }
    }
    // Park row cross paths and retaining edges skipped
  }

  addRoadMarkings(horizontal, line, half) {
    const isHwy = Math.abs(line) === 4, isMain = line === 0;
    const lineY = ROAD_Y + (horizontal ? 0.013 : 0.017);
    const laneOff = isHwy ? 4.4 : isMain ? 3.1 : 0;
    const edgeOff = half - 1.15;
    for (let k = GRID_MIN; k < GRID_MAX; k++) {
      const a = k * BLOCK, b = (k + 1) * BLOCK;
      const start = a + Math.max(roadHalf(k), 9.5) + 4.5, end = b - Math.max(roadHalf(k + 1), 9.5) - 4.5;
      if (end - start < 8) continue;
      const cx = horizontal ? (start + end) / 2 : line * BLOCK;
      const cz = horizontal ? line * BLOCK : (start + end) / 2;
      const len = end - start;
      const seg = (key, w, d, off = 0, along = 0, y = lineY) => {
        if (horizontal) this.addPlane(key, len, w, cx + along, y, cz + off, { uv: 50 });
        else this.addPlane(key, w, len, cx + off, y, cz + along, { uv: 50 });
      };
      // center double yellow
      seg('lineYellow', 0.14, 0, -0.16, 0); seg('lineYellow', 0.14, 0, 0.16, 0);
      // edge white lines
      seg('lineWhite', 0.13, 0, -edgeOff); seg('lineWhite', 0.13, 0, edgeOff);
      if (laneOff) {
        // dashed lane dividers
        for (const off of [-laneOff, laneOff]) for (let p = 0; p < len - 3; p += 9) seg('lineWhite', 0.12, 0, off, -len / 2 + p + 1.5);
        // solid HOV/median line for highway
        if (isHwy) seg('lineYellow', 0.1, 0, -0.38); if (isHwy) seg('lineYellow', 0.1, 0, 0.38);
      }
    }
    // Crosswalks & stop lines at intersections along this road
  }

  addIntersectionMarkings() {
    for (let i = GRID_MIN; i <= GRID_MAX; i++) for (let j = GRID_MIN; j <= GRID_MAX; j++) {
      const x = i * BLOCK, z = j * BLOCK, hx = roadHalf(i), hz = roadHalf(j);
      // crosswalk stripes across each approach (zebra bars parallel to traffic direction)
      for (const s of [-1, 1]) {
        // crossing EW road (north/south sides of intersection) — bars are along z, arranged along x
        const nzX = Math.floor((hx * 2 - 1.5) / 1.25); for (let k = 0; k < nzX; k++) { const px = x - hx + 1.2 + k * 1.25; for (const sz of [-1, 1]) for (const d of [0, 1]) this.addPlane('lineWhite', 0.55, 2.6, px, ROAD_Y + 0.024, z + sz * (hz + 2.0 + d * 3.0), { uv: 40 }); }
        const nzZ = Math.floor((hz * 2 - 1.5) / 1.25); for (let k = 0; k < nzZ; k++) { const pz = z - hz + 1.2 + k * 1.25; for (const sx of [-1, 1]) for (const d of [0, 1]) this.addPlane('lineWhite', 2.6, 0.55, x + sx * (hx + 2.0 + d * 3.0), ROAD_Y + 0.024, pz, { uv: 40 }); }
        // stop lines (approach side)
        this.addPlane('lineWhite', hx - 0.7, 0.42, x - (hx + 8.6) * s, ROAD_Y + 0.024, z + s * 1.2, { uv: 40 });
        this.addPlane('lineWhite', 0.42, hz - 0.7, x + s * 1.2, ROAD_Y + 0.024, z - (hz + 8.6) * s, { uv: 40 });
      }
      // left-turn arrows in main lanes (simple arrow stems)
      if (Math.abs(i) <= 1 && Math.abs(j) <= 1) {
        for (const [ox, oz] of [[-3.1, 10], [3.1, -10]]) { this.addPlane('lineWhite', 0.22, 2.2, x + ox, ROAD_Y + 0.025, z + oz, { uv: 30 }); }
      }
    }
  }

  buildWater() {
    const segs = 120, len = 1800, w = 38;
    const pos = [], uv = [], idx = [];
    const zAt = (x) => 306 + 12 * Math.sin(x * 0.011) + 5 * Math.sin(x * 0.027 + 1.3);
    for (let s = 0; s <= segs; s++) {
      const x = -len / 2 + (s / segs) * len, zc = zAt(x);
      pos.push(x, 0.072, zc - w / 2, x, 0.072, zc + w / 2);
      uv.push(s * 0.14, 0, s * 0.14, 2.6);
      if (s < segs) { const a = s * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
    const water = new THREE.Mesh(g, this.mats.water); water.receiveShadow = true; water.renderOrder = 1; this.scene.add(water); this.waterMesh = water;
    // dark river bed underlay to ensure contrast
    const bedG = new THREE.PlaneGeometry(1800, 48); bedG.rotateX(-Math.PI / 2); const bed = new THREE.Mesh(bedG, new THREE.MeshStandardMaterial({ color: 0x16282b, roughness: 0.9 })); bed.position.set(0, 0.055, 306); this.scene.add(bed);
  }

  riverZ(x) { return 306 + 12 * Math.sin(x * 0.011) + 5 * Math.sin(x * 0.027 + 1.3); }

  buildTrees() {
    if (!this.trees.length) return;
    const n = this.trees.length;
    const trunkGeo = new THREE.CylinderGeometry(0.13, 0.24, 3.0, 6); trunkGeo.translate(0, 1.5, 0);
    const leafGeo = new THREE.IcosahedronGeometry(1, 1);
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x4c3929, roughness: 0.95 });
    const leafMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.92, metalness: 0, vertexColors: false });
    const trunks = new THREE.InstancedMesh(trunkGeo, trunkMat, n); const leaves = new THREE.InstancedMesh(leafGeo, leafMat, n * 2);
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), p = new THREE.Vector3(), sc = new THREE.Vector3(), col = new THREE.Color();
    const r = mulberry(9911);
    const palette = [0x355a2c, 0x467038, 0x577d3b, 0x2f4d28, 0x69834a, 0x3f6733, 0x7b8a46];
    for (let i = 0; i < n; i++) {
      const t = this.trees[i]; const s = t.s;
      p.set(t.x, 0.05, t.z); q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), r() * 6.28); sc.set(s * (0.85 + r() * 0.25), s * (0.9 + r() * 0.28), s * (0.85 + r() * 0.25)); m.compose(p, q, sc); trunks.setMatrixAt(i, m);
      const c1 = palette[Math.floor(r() * palette.length)]; col.setHex(c1).offsetHSL((r() - 0.5) * 0.03, (r() - 0.5) * 0.08, (r() - 0.5) * 0.06);
      p.set(t.x + (r() - 0.5) * 0.6 * s, 3.55 * s, t.z + (r() - 0.5) * 0.6 * s); sc.set(1.95 * s, 2.15 * s, 1.95 * s); m.compose(p, q, sc); leaves.setMatrixAt(i * 2, m); leaves.setColorAt(i * 2, col);
      col.multiplyScalar(0.9 + r() * 0.18);
      p.set(t.x + (r() - 0.5) * 1.7 * s, 4.3 * s + r() * 0.6 * s, t.z + (r() - 0.5) * 1.7 * s); sc.set(1.35 * s, 1.5 * s, 1.35 * s); m.compose(p, q, sc); leaves.setMatrixAt(i * 2 + 1, m); leaves.setColorAt(i * 2 + 1, col);
    }
    const shadows = this.quality !== 'low';
    trunks.castShadow = shadows; leaves.castShadow = shadows; leaves.receiveShadow = false;
    leaves.instanceColor.needsUpdate = true; trunks.instanceMatrix.needsUpdate = true; leaves.instanceMatrix.needsUpdate = true;
    trunks.frustumCulled = false; leaves.frustumCulled = false;
    this.scene.add(trunks); this.scene.add(leaves); this.treeMeshes = [trunks, leaves];
  }

  buildStreetFurniture() {
    // Signals and stop signs
    const sigNodes = [];
    for (let i = GRID_MIN; i <= GRID_MAX; i++) for (let j = GRID_MIN; j <= GRID_MAX; j++) {
      const x = i * BLOCK, z = j * BLOCK, hx = roadHalf(i), hz = roadHalf(j);
      if (isSignalNode(i, j)) {
        sigNodes.push([i, j]);
        for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
          const px = x + sx * (hx + 1.6), pz = z + sz * (hz + 1.6);
          this.addCyl('metalDark', 0.12, 0.16, 6.6, 8, px, 3.35, pz);
          this.addBox('metalDark', 0.38, 1.18, 0.34, px - sx * 0.05, 6.0, pz - sz * 0.05);
          const ns = sx === sz; // two corners display NS, the other two EW
          const ry = Math.atan2(-sx, -sz); // face toward intersection center
          const yaw = Math.atan2(sx, sz);
          // lens circles layered on face of housing
          const fx = px + (-sx) * 0.18, fz = pz + (-sz) * 0.18;
          for (let l = 0; l < 3; l++) {
            const key = l === 0 ? (ns ? 'sigRedNS' : 'sigRedEW') : l === 1 ? (ns ? 'sigYellowNS' : 'sigYellowEW') : (ns ? 'sigGreenNS' : 'sigGreenEW');
            const g = new THREE.CircleGeometry(0.125, 10); g.rotateY(yaw); g.translate(px - sx * 0.22, 6.4 - l * 0.36, pz - sz * 0.22); this.addGeo(key, g);
            // visor
            this.addBox('sigHousing', 0.34, 0.08, 0.2, px - sx * 0.27, 6.57 - l * 0.36, pz - sz * 0.27, yaw);
          }
        }
      } else {
        // stop signs on every corner
        for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
          const px = x + sx * (hx + 1.25), pz = z + sz * (hz + 1.25);
          this.addCyl('metalDark', 0.045, 0.055, 2.7, 6, px, 1.35, pz);
          const yaw = sx > 0 ? -Math.PI / 2 : Math.PI / 2;
          this.addVPlane('stopSign', 0.82, 0.82, px, 2.65, pz, sz * Math.PI / 4 + (sx > 0 ? 0 : Math.PI) * 0);
        }
      }
    }
    this.signalNodes = sigNodes;
    // Street lamps along roads; collect lamp positions for glow points and light pool
    for (let line = GRID_MIN; line <= GRID_MAX; line++) {
      const h = roadHalf(line);
      for (let side = -1; side <= 1; side += 2) {
        for (let p = -560; p <= 560; p += 56) {
          // horizontal road lamps (road at z = line*BLOCK), offset along x by p + slight shift per side
          let at = p + (line % 2 ? 20 : 0) + side * 13;
          if (Math.abs(at) < 1200) {
            const lx = at, lz = line * BLOCK + side * (h + 1.15);
            // skip if on river bridge
            if (!(side < 0 && false)) {
              this.addCyl('metalDark', 0.1, 0.16, 8.2, 6, lx, 4.15, lz);
              const armLen = 2.1;
              this.addBox('metalDark', 0.11, 0.11, armLen, lx, 8.2, lz - side * armLen / 2);
              this.addBox('lampHead', 0.55, 0.13, 0.32, lx, 8.12, lz - side * armLen);
              this.streetLamps.push({ x: lx, y: 8.0, z: lz - side * armLen, sx: lx, sz: lz - side * armLen });
            }
          }
          // vertical road lamps
          let vz = p + (Math.abs(line) % 2 ? 20 : 0) - side * 13;
          const vx = line * BLOCK + side * (h + 1.15);
          const riverC = this.riverZ(vx);
          if (Math.abs(vz - riverC) < 30) vz += 38 * Math.sign(vz - riverC || 1);
          this.addCyl('metalDark', 0.1, 0.16, 8.2, 6, vx, 4.15, vz);
          const armLen = 2.1;
          this.addBox('metalDark', armLen, 0.11, 0.11, vx - side * armLen / 2, 8.2, vz);
          this.addBox('lampHead', 0.32, 0.13, 0.55, vx - side * armLen, 8.12, vz);
          this.streetLamps.push({ x: vx - side * armLen, y: 8.0, z: vz, sx: vx - side * armLen, sz: vz });
        }
      }
    }
    // Intersection markings must be batched before finalize; called from build() separately if desired
  }

  buildGlowPoints() {
    const count = this.streetLamps.length; const pos = new Float32Array(count * 3), col = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) { const l = this.streetLamps[i]; pos[i * 3] = l.x; pos[i * 3 + 1] = l.y; pos[i * 3 + 2] = l.z; col[i * 3] = 1.0; col[i * 3 + 1] = 0.82; col[i * 3 + 2] = 0.55; }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    this.glowMat = new THREE.PointsMaterial({ map: makeGlowTexture(), size: 5.0, sizeAttenuation: true, vertexColors: true, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
    this.lampGlow = new THREE.Points(g, this.glowMat); this.lampGlow.frustumCulled = false; this.scene.add(this.lampGlow);
    // Pool of real point lights near the player
    this.lightPool = []; const nPool = this.quality === 'low' ? 2 : this.quality === 'medium' ? 4 : 6;
    for (let i = 0; i < nPool; i++) { const p = new THREE.PointLight(0xffd7a0, 0, 30, 1.7); this.scene.add(p); this.lightPool.push(p); }
  }

  buildPuddles() {
    const r = mulberry(404);
    this.puddles = new THREE.Group(); this.scene.add(this.puddles);
    for (let i = 0; i < 18; i++) {
      const x = Math.round((r() * 16 - 8)) * 60 + (r() - 0.5) * 50, z = (Math.floor(r() * 7) - 3) * 120 + (r() - 0.5) * 8;
      const m = new THREE.Mesh(new THREE.CircleGeometry(2.2 + r() * 3.2, 16), this.puddleMat); m.rotation.x = -Math.PI / 2; m.scale.set(1.8 + r(), 1, 0.8 + r() * 0.6); m.position.set(x, ROAD_Y + 0.022, z); this.puddles.add(m);
    }
  }

  buildWeatherParticles() {
    const N = 1100; const pos = new Float32Array(N * 6);
    for (let i = 0; i < N; i++) { const x = (Math.random() - 0.5) * 70, y = Math.random() * 32, z = (Math.random() - 0.5) * 70; const l = 0.6 + Math.random() * 0.7; pos[i * 6] = x; pos[i * 6 + 1] = y; pos[i * 6 + 2] = z; pos[i * 6 + 3] = x; pos[i * 6 + 4] = y - l; pos[i * 6 + 5] = z; }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    this.rain = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: 0xb7d2ea, transparent: true, opacity: 0, depthWrite: false }));
    this.rain.frustumCulled = false; this.scene.add(this.rain);
  }

  buildWaypoint() {
    const g = new THREE.Group(); this.waypoint = g; g.visible = false; this.scene.add(g);
    this.wpBeamMat = new THREE.MeshBasicMaterial({ color: 0xffc247, transparent: true, opacity: 0.28, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 34, 12, 1, true), this.wpBeamMat); beam.position.y = 17; g.add(beam);
    const beam2 = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 34, 8, 1, true), this.wpBeamMat); beam2.position.y = 17; g.add(beam2);
    this.wpRingMat = new THREE.MeshBasicMaterial({ color: 0xffc247, transparent: true, opacity: 0.85, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending });
    const ring = new THREE.Mesh(new THREE.RingGeometry(2.6, 3.15, 40), this.wpRingMat); ring.rotation.x = -Math.PI / 2; ring.position.y = 0.14; g.add(ring);
    const ring2 = new THREE.Mesh(new THREE.RingGeometry(1.2, 1.42, 32), this.wpRingMat); ring2.rotation.x = -Math.PI / 2; ring2.position.y = 0.15; g.add(ring2);
    const spr = new THREE.Sprite(new THREE.SpriteMaterial({ map: makeGlowTexture(), color: 0xffc247, transparent: true, opacity: 0.7, depthWrite: false, blending: THREE.AdditiveBlending })); spr.position.y = 3.5; spr.scale.set(6, 6, 1); g.add(spr); this.wpSprite = spr;
    this.wpRing = ring; this.wpRing2 = ring2;
    // route mesh
    this.routeMesh = new THREE.Mesh(new THREE.BufferGeometry(), this.mats.route); this.routeMesh.frustumCulled = false; this.routeMesh.renderOrder = 3; this.scene.add(this.routeMesh);
  }

  buildFarScenery() {
    // Rolling ridged hills on the distant horizon (cheap ring of cones + terrain skirt)
    const hillMat = new THREE.MeshStandardMaterial({ color: 0x66765b, roughness: 1.0, metalness: 0 });
    const geos = [];
    for (let i = 0; i < 34; i++) {
      const a = (i / 34) * Math.PI * 2 + 0.2, rad = 1080 + (i % 3) * 95, h = 70 + ((i * 37) % 90), w = 230 + ((i * 53) % 190);
      const g = new THREE.ConeGeometry(w, h, 7, 1); g.scale(1, 1, 0.6); g.rotateY(a); g.translate(Math.cos(a) * rad, h / 2 - 8, Math.sin(a) * rad); geos.push(g);
    }
    const merged = mergeGeometries(geos.map(g => g.toNonIndexed()), false); const hills = new THREE.Mesh(merged, hillMat); hills.frustumCulled = false; this.scene.add(hills);
    // large far backdrops at outer farmland (farm plots are added in city)
  }

  // ---------- lighting / sky / weather update ----------
  setWeather(key, instant = false) {
    if (!WEATHERS[key]) return; this.weatherKey = key; this.weatherTarget = { ...WEATHERS[key] };
    if (instant) { this.weather = { ...WEATHERS[key] }; this.wet = this.weather.wet; }
  }
  cycleWeather() { const keys = Object.keys(WEATHERS); const idx = keys.indexOf(this.weatherKey); return keys[(idx + 1) % keys.length]; }

  update(dt, timeHours, playerPos, camera) {
    this.time = timeHours;
    // traffic signal cycle (24 s: NS green / yellow / all-red / EW green / yellow / all-red)
    this.signalT = (this.signalT + dt) % 24;
    this.updateSignals(this.signalT);
    // weather interpolation
    const w = this.weather, t = this.weatherTarget, k = Math.min(1, dt * 0.35);
    for (const key of ['rain', 'cloud', 'fogFar', 'fogNear', 'sun', 'wet', 'wind']) w[key] = lerp(w[key], t[key], k);
    this.wet = w.wet;
    this.updateLighting(timeHours, playerPos, dt, camera);
    // water flow
    if (this.waterNormalTex) { this.waterNormalTex.offset.x += dt * 0.012 * (0.5 + w.wind); this.waterNormalTex.offset.y += dt * 0.006; }
    // clouds
    for (const sp of this.cloudSprites) {
      sp.position.x += dt * (2.2 + w.wind * 4.5); if (sp.position.x > 1250) sp.position.x = -1250;
      const day = 1 - this.nightFactor; const c = this._tmpColor.copy(C(0xffffff)).lerp(C(0x3b4658), clamp(w.cloud, 0, 1) * 0.85).lerp(C(0xffb07a), clamp(1 - Math.abs(timeHours - 18.2) * 1.2, 0, 1) * 0.35);
      sp.material.color.copy(c); sp.material.opacity = clamp(0.14 + w.cloud * 0.62, 0, 0.82) * (0.35 + 0.65 * day + this.nightFactor * 0.15);
    }
    // rain
    const rainAmt = w.rain;
    this.rain.material.opacity = clamp(rainAmt * 0.6, 0, 0.7); this.rain.visible = rainAmt > 0.02;
    if (this.rain.visible && playerPos) {
      const pos = this.rain.geometry.attributes.position, arr = pos.array, fall = (34 + w.wind * 9) * dt, windX = -w.wind * 10 * dt;
      for (let i = 0; i < arr.length; i += 6) {
        arr[i + 1] -= fall; arr[i + 4] -= fall; arr[i] += windX; arr[i + 3] += windX;
        if (arr[i + 1] < 0.1) { const nx = playerPos.x + (Math.random() - 0.5) * 70, nz = playerPos.z + (Math.random() - 0.5) * 70, ny = 26 + Math.random() * 10; arr[i] = nx; arr[i + 1] = ny; arr[i + 2] = nz; arr[i + 3] = nx - windX * 0.25; arr[i + 4] = ny - (1.4 + Math.random()); arr[i + 5] = nz; }
        else { const dx = playerPos.x - arr[i], dz = playerPos.z - arr[i + 2]; if (Math.abs(dx) > 38) { arr[i] -= Math.sign(dx) * 70; arr[i + 3] -= Math.sign(dx) * 70; } if (Math.abs(dz) > 38) { arr[i + 2] -= Math.sign(dz) * 70; arr[i + 5] -= Math.sign(dz) * 70; } }
      }
      pos.needsUpdate = true;
    }
    // lightning
    if (this.weatherKey === 'storm' || w.rain > 0.85) {
      this.nextLightning -= dt;
      if (this.nextLightning <= 0) { this.nextLightning = 7 + Math.random() * 13; this.lightningT = 0.5; if (this.onThunder) this.onThunder(); }
    }
    if (this.lightningT > 0) { this.lightningT -= dt; if (camera) { this.flashLight.position.set(camera.position.x + (Math.random() - 0.5) * 220, 150, camera.position.z + (Math.random() - 0.5) * 220); this.flashLight.intensity = Math.max(0, this.lightningT) * (Math.random() > 0.35 ? 26000 : 8000); } } else this.flashLight.intensity = 0;
    // waypoint pulse
    if (this.waypoint.visible) { const p = performance.now() * 0.001; this.wpRing.scale.setScalar(1 + Math.sin(p * 2.4) * 0.08); this.wpRing2.scale.setScalar(1 + Math.sin(p * 2.4 + 1) * 0.12); this.wpBeamMat.opacity = 0.2 + Math.sin(p * 2.4) * 0.06; this.wpRing.rotation.z = p * 0.25; }
  }

  computeSun(timeHours) {
    const theta = ((timeHours - 6) / 12) * Math.PI;
    const elev = Math.sin(theta) * 1.02; // sin elevation ~ sin(58deg max)
    const dir = new THREE.Vector3(Math.cos(theta) * 0.82, elev, Math.sin(theta) * 0.55 + 0.22).normalize();
    return { dir, elev, theta };
  }

  updateLighting(timeHours, playerPos, dt, camera) {
    const { dir, elev } = this.computeSun(timeHours);
    const w = this.weather, sunDir = this._v.copy(dir);
    // Sky uniforms
    const u = this.sky.material.uniforms; const ue = this.envSky.material.uniforms;
    for (const uu of [u, ue]) {
      uu.turbidity.value = 2.6 + w.cloud * 8.5; uu.rayleigh.value = 1.2 + (1 - Math.abs(elev)) * 1.4; uu.mieCoefficient.value = 0.004 + w.cloud * 0.008; uu.mieDirectionalG.value = 0.8;
      uu.sunPosition.value.copy(sunDir);
    }
    const day = THREE.MathUtils.smoothstep(elev, -0.06, 0.22);
    const golden = clamp(1 - Math.abs(elev - 0.12) * 5.2, 0, 1);
    const night = 1 - day;
    this.nightFactor = 1 - THREE.MathUtils.smoothstep(elev, -0.03, 0.26);
    this.sky.visible = elev > -0.12;
    // colors
    const dayFog = C(0xa9c7e0), duskFog = C(0xe7a077), twFog = C(0x5a567c), nightFog = C(0x0a1120);
    const fogCol = this._tmpColor.copy(nightFog).lerp(twFog, clamp(day * 1.7, 0, 1)).lerp(duskFog, clamp(golden * day * 1.35, 0, 1)).lerp(dayFog, clamp(day * (1 - golden * 0.9), 0, 1));
    const stormTint = w.cloud * 0.55; fogCol.lerp(C(0x4a535e).lerp(C(0x1f2933), night), stormTint * (0.45 + 0.45 * day));
    this.scene.fog.color.copy(fogCol); this.scene.fog.near = w.fogNear; this.scene.fog.far = w.fogFar * (0.42 + 0.58 * day);
    if (elev <= -0.12) this.scene.background.copy(nightFog).lerp(C(0x131c30), w.cloud * 0.3); else this.scene.background.copy(fogCol);
    // lights
    const sunI = Math.max(0, elev) * 2.9 * w.sun * (0.72 + 0.28 * (1 - w.cloud * 0.4));
    this.sun.intensity = sunI;
    this.sun.color.copy(C(0xffd6a8)).lerp(C(0xfff5e9), clamp(elev * 3.4, 0, 1));
    this.hemi.intensity = lerp(0.24, 0.72, day) * (1 - w.cloud * 0.18) + (this.lightningT > 0 ? 0.8 : 0);
    this.hemi.color.copy(C(0x24365c)).lerp(C(0xa9c9f0), day).lerp(C(0xf0b18f), golden * day * 0.4);
    this.hemi.groundColor.copy(C(0x151820)).lerp(C(0x88755f), day);
    this.moonLight.intensity = night * 0.32;
    this.moonLight.position.copy(sunDir).multiplyScalar(-1).multiplyScalar(200).add(new THREE.Vector3(playerPos?.x || 0, 0, playerPos?.z || 0));
    // sun shadows follow player
    const px = playerPos?.x ?? 0, pz = playerPos?.z ?? -150;
    this.sun.position.set(px + sunDir.x * 240, Math.max(30, sunDir.y * 240), pz + sunDir.z * 240); this.sun.target.position.set(px, 0, pz); this.sun.target.updateMatrixWorld();
    // sky exposure / tone
    if (this.renderer) this.renderer.toneMappingExposure = lerp(0.62, 0.82, day) * (1 - w.cloud * 0.08) + this.lightningT * 0.2;
    // facades emission
    const lit = clamp(this.nightFactor * 1.15 + golden * 0.32, 0, 1.25) * 2.1 * (this.weatherKey === 'storm' ? 0.85 : 1.0);
    for (const m of this.facadeMats) m.emissiveIntensity = lit;
    for (const key of Object.keys(SIGN_DESIGNS)) { const m = this.mats['sign:' + key]; if (m) m.emissiveIntensity = 0.15 + this.nightFactor * 1.25; }
    for (const key of ['lampHead']) { const m = this.mats[key]; if (m) m.emissiveIntensity = 0.15 + this.nightFactor * 3.6; }
    // street lamp glow & point light pool
    this.lampGlow.material.opacity = this.nightFactor * 0.48 + this.wet * 0.06;
    this.lampsOn = this.nightFactor;
    this.glowMat.size = 4.6 + this.nightFactor * 1.4;
    if (this.lightPool && playerPos) {
      const active = this.nightFactor > 0.25 || this.wet > 0.6;
      if (active) {
        const sorted = []; for (const l of this.streetLamps) { const d = (l.x - px) ** 2 + (l.z - pz) ** 2; if (d < 95 * 95) sorted.push([d, l]); }
        sorted.sort((a, b) => a[0] - b[0]);
        this.lightPool.forEach((pl, i) => { const l = sorted[i]?.[1]; if (l) { pl.position.set(l.x, 7.2, l.z); pl.intensity = (this.nightFactor * 320 + this.wet * 40) * (1 - i * 0.05); } else pl.intensity = 0; });
      } else this.lightPool.forEach(pl => pl.intensity = 0);
    }
    // wet surfaces
    this.mats.asphalt.roughness = lerp(0.86, 0.22, clamp(this.wet, 0, 1)); this.mats.asphalt.color.setHex(0xffffff).lerp(C(0x8e97a3), clamp(this.wet, 0, 1) * 0.65); this.mats.asphalt.envMapIntensity = 0.35 + this.wet * 1.25;
    this.mats.lotAsphalt.roughness = lerp(0.92, 0.35, clamp(this.wet, 0, 1)); this.mats.sidewalk.roughness = lerp(0.9, 0.45, clamp(this.wet, 0, 1)) * 1; this.mats.sidewalk.color.copy(C(0xd4d2ca)).lerp(C(0x9ea4aa), clamp(this.wet, 0, 1) * 0.55);
    this.puddleMat.opacity = clamp((this.wet - 0.15) * 0.62, 0, 0.62); this.puddles.visible = this.puddleMat.opacity > 0.02;
    // stars / moon
    this.stars.material.opacity = clamp(this.nightFactor * (1 - w.cloud * 0.75), 0, 0.9); this.stars.visible = this.stars.material.opacity > 0.02;
    this.moon.material.opacity = clamp(this.nightFactor * (1 - w.cloud * 0.65), 0, 0.9); this.moon.visible = this.moon.material.opacity > 0.02;
    this.moon.position.set(-sunDir.x * 1500 + px, -sunDir.y * 1500 + 260, -sunDir.z * 1500 + pz);
    // refresh environment map periodically when time/weather shift
    this._envT -= dt;
    if (this._envT <= 0 && this.pmrem) { this._envT = 14; this.updateEnvMap(); }
    this.visualParams = { day, golden, night: this.nightFactor, elev };
  }

  updateEnvMap() {
    try {
      const rt = this.pmrem.fromScene(this.envScene, 0.04, 0.1, 3000);
      if (this.scene.environment) this.scene.environment.dispose();
      this.scene.environment = rt.texture; this.scene.environmentIntensity = lerp(0.35, 0.85, 1 - this.nightFactor);
    } catch (e) { /* ignore env errors on low-end */ }
  }

  updateSignals(timeSec) {
    const t = timeSec % 24;
    let ns, ew;
    if (t < 9) { ns = 'green'; ew = 'red'; } else if (t < 11.5) { ns = 'yellow'; ew = 'red'; } else if (t < 12.3) { ns = 'red'; ew = 'red'; }
    else if (t < 21.3) { ns = 'red'; ew = 'green'; } else if (t < 23.8) { ns = 'red'; ew = 'yellow'; } else { ns = 'red'; ew = 'red'; }
    this.signalState = { ns, ew, t };
    const set = (mat, state) => { if (!mat) return; mat.emissiveIntensity = state ? 3.2 : 0.045; };
    set(this.mats.sigRedNS, ns === 'red'); set(this.mats.sigYellowNS, ns === 'yellow'); set(this.mats.sigGreenNS, ns === 'green');
    set(this.mats.sigRedEW, ew === 'red'); set(this.mats.sigYellowEW, ew === 'yellow'); set(this.mats.sigGreenEW, ew === 'green');
  }

  // ---------- routing / waypoint ----------
  setWaypoint(x, z, colorHex = 0xffc247) {
    this.waypoint.visible = true; this.waypoint.position.set(x, 0.08, z);
    this.wpBeamMat.color.setHex(colorHex); this.wpRingMat.color.setHex(colorHex); this.wpSprite.material.color.setHex(colorHex);
    this.wpTarget = { x, z };
  }
  clearWaypoint() { this.waypoint.visible = false; this.wpTarget = null; }
  setRoute(from, to) {
    if (!from || !to) { this.clearRoute(); return; }
    const si = clamp(Math.round(from.x / BLOCK), GRID_MIN, GRID_MAX), sj = clamp(Math.round(from.z / BLOCK), GRID_MIN, GRID_MAX);
    const ti = clamp(Math.round(to.x / BLOCK), GRID_MIN, GRID_MAX), tj = clamp(Math.round(to.z / BLOCK), GRID_MIN, GRID_MAX);
    const pts = [{ x: from.x, z: from.z }, { x: si * BLOCK, z: sj * BLOCK }];
    let ci = si, cj = sj;
    // alternate axis order for variety
    const xFirst = ((si + sj + ti + tj) & 1) === 0;
    const moveX = () => { while (ci !== ti) { ci += Math.sign(ti - ci); pts.push({ x: ci * BLOCK, z: cj * BLOCK }); } };
    const moveZ = () => { while (cj !== tj) { cj += Math.sign(tj - cj); pts.push({ x: ci * BLOCK, z: cj * BLOCK }); } };
    if (xFirst) { moveX(); moveZ(); } else { moveZ(); moveX(); }
    pts.push({ x: to.x, z: to.z });
    const geos = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1]; const dx = b.x - a.x, dz = b.z - a.z, len = Math.hypot(dx, dz); if (len < 0.5) continue;
      const nx = dx / len, nz = dz / len; const ang = Math.atan2(nx, nz); const dash = 2.8, gap = 2.2; const count = Math.max(1, Math.floor(len / (dash + gap)));
      for (let d = 0; d < count; d++) {
        const dist = (d + 0.5) * (len / count); if (dist > len - 0.8) break;
        const g = new THREE.PlaneGeometry(0.72, Math.min(dash, len / count * 0.64)); g.rotateX(-Math.PI / 2); g.rotateY(ang); g.translate(a.x + nx * dist, ROAD_Y + 0.04, a.z + nz * dist); geos.push(g);
      }
    }
    const old = this.routeMesh.geometry; const merged = geos.length ? mergeGeometries(geos, false) : new THREE.BufferGeometry(); geos.forEach(g => g.dispose());
    this.routeMesh.geometry = merged; if (old) old.dispose();
    this.routeTarget = { x: to.x, z: to.z }; this.routeOrigin = { x: from.x, z: from.z };
  }
  clearRoute() { if (this.routeMesh) { const old = this.routeMesh.geometry; this.routeMesh.geometry = new THREE.BufferGeometry(); if (old) old.dispose(); } this.routeTarget = null; }

  // ---------- collisions ----------
  resolveCircle(pos, radius = 0.45) {
    let hit = false, nx = 0, nz = 0, pen = 0;
    for (const c of this.colliders) {
      if (pos.x + radius < c.x0 || pos.x - radius > c.x1 || pos.z + radius < c.z0 || pos.z - radius > c.z1) continue;
      const cx = clamp(pos.x, c.x0, c.x1), cz = clamp(pos.z, c.z0, c.z1);
      let dx = pos.x - cx, dz = pos.z - cz, d = Math.hypot(dx, dz);
      if (d > 0.0001) {
        if (d < radius) { const push = radius - d; pos.x += (dx / d) * push; pos.z += (dz / d) * push; nx = dx / d; nz = dz / d; pen = Math.max(pen, push); hit = true; }
      } else {
        // inside box: push out through nearest face
        const dl = pos.x - c.x0, dr = c.x1 - pos.x, dt = pos.z - c.z0, db = c.z1 - pos.z; const m = Math.min(dl, dr, dt, db);
        if (m === dl) { pos.x = c.x0 - radius; nx = -1; } else if (m === dr) { pos.x = c.x1 + radius; nx = 1; } else if (m === dt) { pos.z = c.z0 - radius; nz = -1; } else { pos.z = c.z1 + radius; nz = 1; }
        pen = Math.max(pen, m + radius); hit = true;
      }
    }
    const lim = WORLD_LIMIT;
    if (pos.x > lim) { pos.x = lim; nx = -1; hit = true; } if (pos.x < -lim) { pos.x = -lim; nx = 1; hit = true; }
    if (pos.z > lim) { pos.z = lim; nz = -1; hit = true; } if (pos.z < -lim) { pos.z = -lim; nz = 1; hit = true; }
    return { hit, nx, nz, pen };
  }

  districtAt(x, z) {
    const bx = Math.floor(x / BLOCK), bz = Math.floor(z / BLOCK);
    const inside = bx >= -4 && bx <= 3 && bz >= -4 && bz <= 3;
    return inside ? districtOf(bx, bz) : 'rural';
  }
  blockAt(x, z) {
    const bx = Math.floor(x / BLOCK), bz = Math.floor(z / BLOCK);
    return this.blocks.find(b => b.bx === bx && b.bz === bz) || null;
  }
  nearestLamp(x, z, maxD = 95) {
    let best = null, bd = maxD * maxD; for (const l of this.streetLamps) { const d = (l.x - x) ** 2 + (l.z - z) ** 2; if (d < bd) { bd = d; best = l; } } return best;
  }
  snapToRoad(x, z) {
    // Given arbitrary coords, return the nearest point on a grid road/extension centerline-ish.
    const i = clamp(Math.round(x / BLOCK), GRID_MIN, GRID_MAX), j = clamp(Math.round(z / BLOCK), GRID_MIN, GRID_MAX);
    const rx = i * BLOCK, rz = j * BLOCK;
    const dx = Math.abs(x - rx), dz = Math.abs(z - rz);
    return dx < dz ? { x: rx, z } : { x, z: rz };
  }
}

function mulberry(seed) { let a = seed >>> 0; return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function wallKey(key) { return key.startsWith('f:') || ['roofFlat', 'roofUnit', 'baseTrim', 'shingle', 'shingleBrown', 'wood', 'metalDark', 'metalLight', 'tankWhite', 'containerRed', 'containerBlue', 'containerGreen', 'containerOrange', 'awningRed', 'awningBlue', 'awningGreen', 'awningYellow'].includes(key); }
function makeStopTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 128; const ctx = c.getContext('2d'); ctx.clearRect(0, 0, 128, 128);
  ctx.translate(64, 66); ctx.beginPath(); for (let i = 0; i < 8; i++) { const a = Math.PI / 8 + i * Math.PI / 4; i ? ctx.lineTo(Math.cos(a) * 58, Math.sin(a) * 58) : ctx.moveTo(Math.cos(a) * 58, Math.sin(a) * 58); } ctx.closePath(); ctx.fillStyle = '#b01f24'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = '#f1f0ea'; ctx.stroke();
  ctx.fillStyle = '#f5f3ed'; ctx.font = '900 38px Arial Black, Impact, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('STOP', 0, 2);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
function makeFieldCanvas(kind) {
  const c = document.createElement('canvas'); c.width = c.height = 256; const ctx = c.getContext('2d');
  const pal = {
    wheat: ['#b08a3e', '#c9a34c', '#967434', '#d4b05a'], pasture: ['#58743a', '#708a45', '#49622f', '#7d8f4b'], plowed: ['#5b4434', '#6c513d', '#4b382b', '#7b6049'], cotton: ['#b9b7a8', '#d4d0c1', '#8e8d7e', '#e1ddd0'], green: ['#4c6b3a', '#5e7f44', '#3f5c31', '#6c8a50'], orchard: ['#4a6836', '#5c7c42', '#3d582d', '#6a8a4c'],
  }[kind] || ['#58743a', '#708a45', '#49622f', '#7d8f4b'];
  const r = mulberry(777 + kind.length * 31); ctx.fillStyle = pal[0]; ctx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 4) { ctx.fillStyle = pal[Math.floor(r() * pal.length)]; ctx.globalAlpha = 0.35 + r() * 0.3; ctx.fillRect(0, y, 256, 1 + r() * 2); ctx.globalAlpha = 1; }
  for (let i = 0; i < 2200; i++) { ctx.fillStyle = pal[Math.floor(r() * pal.length)]; ctx.globalAlpha = 0.25; ctx.fillRect(r() * 256, r() * 256, 1, 2 + r() * 4); ctx.globalAlpha = 1; }
  return c;
}
