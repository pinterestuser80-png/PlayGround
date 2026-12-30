// World orchestrator: owns terrain, atmosphere, water, airport, city, farms,
// industry, nature, colliders and breakable objects.
import * as THREE from 'three';
import {
  Terrain, Atmosphere, makeWaterMaterial, AIRPORT, LAKE, WORLD_HALF,
  surfaceHeight, terrainHeight, isLakeWater, isWaterSurface, isCityGround, groundNormal
} from './terrain.js';
import { buildAirport } from './airport.js';
import { buildCity, buildFarms, buildIndustry, buildLighthouse } from './city.js';
import { buildNature } from './nature.js';

export { AIRPORT, LAKE, WORLD_HALF, terrainHeight, surfaceHeight, isLakeWater, isWaterSurface, isCityGround, groundNormal };

export class World {
  constructor(scene, renderer) {
    this.scene = scene; this.renderer = renderer;
    this.colliders = []; this.breakables = []; this.animatables = [];
    this.terrain = new Terrain(scene);
    this.atmosphere = new Atmosphere(scene);
    scene.add(this.atmosphere.sun.target);

    // water — one shared shader material for the ocean and the mountain lake
    this.waterMat = makeWaterMaterial();
    const ocean = new THREE.Mesh(new THREE.PlaneGeometry(30000, 30000, 1, 1), this.waterMat);
    ocean.rotation.x = -Math.PI / 2; ocean.position.y = 0; ocean.renderOrder = 0; ocean.frustumCulled = false; scene.add(ocean);
    const lake = new THREE.Mesh(new THREE.CircleGeometry(LAKE.r * 0.945, 48), this.waterMat);
    lake.rotation.x = -Math.PI / 2; lake.position.set(LAKE.x, LAKE.level, LAKE.z); lake.renderOrder = 0; scene.add(lake);
    this.ocean = ocean; this.lake = lake;

    buildAirport(this);
    buildCity(this);
    buildFarms(this);
    buildIndustry(this);
    buildLighthouse(this);
    buildNature(this);
    this._tmpFog = new THREE.Color();
    this.fogDefault = new THREE.Color('#d9b696');
    this.waterDeepA = new THREE.Color('#0b3e58'); this.waterDeepB = new THREE.Color('#14212b');
    this.waterShallowA = new THREE.Color('#2a8494'); this.waterShallowB = new THREE.Color('#3f5765');
    this.horizonA = new THREE.Color('#e8bf90'); this.horizonB = new THREE.Color('#68737d');
  }

  /** Top solid/liquid surface used by physics and characters. */
  groundHeight(x, z) {
    if (Math.abs(x) <= AIRPORT.runwayMaxX && Math.abs(z) <= AIRPORT.runwayHalfW) return AIRPORT.elev + 0.08;
    if (Math.abs(x) <= 558 && Math.abs(z) <= 39) return AIRPORT.elev + 0.03;
    if (Math.abs(x) <= 535 && z >= 101 && z <= 254) return AIRPORT.elev + 0.05;
    if (Math.abs(x) <= 540 && z > 68 && z < 96) return AIRPORT.elev + 0.055;
    return surfaceHeight(x, z);
  }
  isWaterSurface(x, z) { return isWaterSurface(x, z); }
  isLakeWater(x, z) { return isLakeWater(x, z); }
  terrainHeight(x, z) { return terrainHeight(x, z); }
  groundNormal(x, z) { return groundNormal(x, z); }

  /** Called when the aircraft or debris smashes a breakable prop. */
  breakObject(b) {
    if (b.broken) return false;
    b.broken = true; if (b.mesh) b.mesh.visible = false;
    this.colliders = this.colliders.filter(c => !((c.label === 'Fuel Tank' || c.label === 'Chemical Tank') && Math.hypot(c.x - b.x, c.z - b.z) < 3));
    return true;
  }

  setWeather(name, immediate = false) { this.atmosphere.setWeather(name, immediate); }

  update(dt, cameraPos, elapsed) {
    this.terrain.updateLOD(cameraPos);
    const atm = this.atmosphere;
    atm.target.copy(cameraPos); atm.target.y = Math.min(cameraPos.y, 120);
    atm.update(dt, cameraPos, elapsed);
    const s = atm.storm, t = elapsed;
    const w = this.waterMat.uniforms;
    w.uTime.value = t;
    w.uDeep.value.copy(this.waterDeepA).lerp(this.waterDeepB, s);
    w.uShallow.value.copy(this.waterShallowA).lerp(this.waterShallowB, s);
    w.uHorizon.value.copy(this.horizonA).lerp(this.horizonB, s);
    w.uSunColor.value.copy(atm._sunCol); w.uSunDir.value.copy(atm.uniforms.uSunDir.value);
    w.uFogColor.value.copy(atm.fogColor); w.uFogDensity.value = this.scene.fog.density; w.uStorm.value = s;
    const env = { storm: s, sunDir: atm._sunDir };
    for (const a of this.animatables) a.update(dt, t, env);
  }
}
