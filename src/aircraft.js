// Fifth-generation stealth fighter builder (reference-inspired twin-engine, canted-tail layout).
import * as THREE from 'three';
import { getLiveryTextures, LIVERIES, getGlowTexture } from './aircraftTextures.js';
import * as Geo from './aircraftGeo.js';
import { createCockpit, updateCockpitUi, createLandingGear, createEngineFlame, createNavLights, createLandingLight, tubeBetween } from './aircraftCockpit.js';
import { clamp, lerp } from './noise.js';

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
export const GEAR_CLEARANCE = 1.86;

const MODELS = {
  nighthawk: {
    tipX: 6.9, wingRootLE: -1.0, wingRootTE: 5.9, wingTipLE: 3.55, wingTipTE: 4.55,
    finRootZ: 5.05, finRootTEZ: 8.85, finTipX: 2.82, finTipY: 4.05, finTipZ: 7.9, finTipTEZ: 8.72,
    stabTipX: 4.25, canards: false, spine: false, navTipZ: 3.8, nacelleLen: 5.3,
  },
  wraith: {
    tipX: 7.35, wingRootLE: -1.35, wingRootTE: 6.05, wingTipLE: 3.75, wingTipTE: 4.62,
    finRootZ: 5.15, finRootTEZ: 8.9, finTipX: 3.0, finTipY: 4.25, finTipZ: 7.85, finTipTEZ: 8.72,
    stabTipX: 4.55, canards: false, spine: true, navTipZ: 3.9, nacelleLen: 5.3,
  },
  talon: {
    tipX: 6.45, wingRootLE: -0.85, wingRootTE: 5.65, wingTipLE: 3.35, wingTipTE: 4.4,
    finRootZ: 5.1, finRootTEZ: 8.8, finTipX: 2.62, finTipY: 3.85, finTipZ: 7.9, finTipTEZ: 8.65,
    stabTipX: 4.05, canards: true, spine: false, navTipZ: 3.65, nacelleLen: 5.3,
  },
};
const WING_CUT = 0.72;

function mirrorPlan(p) {
  return {
    ...p,
    rootLE: p.rootLE.clone().setX(-p.rootLE.x),
    rootTE: p.rootTE.clone().setX(-p.rootTE.x),
    tipLE: p.tipLE.clone().setX(-p.tipLE.x),
    tipTE: p.tipTE.clone().setX(-p.tipTE.x),
    hint: p.hint.clone().setX(-p.hint.x),
  };
}

function wingPlan(model, side) {
  const s = side;
  const p = {
    rootLE: V3(s * 1.15, -0.06, model.wingRootLE),
    rootTE: V3(s * 1.15, -0.08, model.wingRootTE),
    tipLE: V3(s * model.tipX, 0.22, model.wingTipLE),
    tipTE: V3(s * model.tipX, 0.14, model.wingTipTE),
    thickRoot: 0.32, thickTip: 0.055, hint: V3(0, 1, 0),
  };
  return p;
}
function stabPlan(model, side) {
  const s = side;
  return {
    rootLE: V3(s * 1.38, -0.02, 6.15), rootTE: V3(s * 1.45, -0.03, 8.85),
    tipLE: V3(s * model.stabTipX, 0.16, 7.6), tipTE: V3(s * model.stabTipX, 0.14, 8.55),
    thickRoot: 0.16, thickTip: 0.035, hint: V3(0, 1, 0),
  };
}
function finPlan(model, side) {
  const s = side;
  return {
    rootLE: V3(s * 1.15, 0.44, model.finRootZ), rootTE: V3(s * 1.28, 0.44, model.finRootTEZ),
    tipLE: V3(s * model.finTipX, model.finTipY, model.finTipZ), tipTE: V3(s * (model.finTipX + 0.16), model.finTipY, model.finTipTEZ),
    thickRoot: 0.16, thickTip: 0.04, hint: V3(s, 0, 0),
  };
}
function canardPlan(side) {
  const s = side;
  return {
    rootLE: V3(s * 1.02, 0.17, -4.62), rootTE: V3(s * 1.02, 0.13, -2.35),
    tipLE: V3(s * 3.25, 0.29, -3.62), tipTE: V3(s * 3.25, 0.23, -2.78),
    thickRoot: 0.13, thickTip: 0.03, hint: V3(0, 1, 0),
  };
}

function makeMesh(geo, mat, cast = true) {
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = cast; m.receiveShadow = true;
  return m;
}

export function buildAircraft(variantId = 'nighthawk', liveryId = 'arctic') {
  const model = MODELS[variantId] || MODELS.nighthawk;
  const liv = LIVERIES[liveryId] || LIVERIES.arctic;
  const tex = getLiveryTextures(liv.id);
  const glowTex = getGlowTexture();

  // --- Materials -----------------------------------------------------------
  const bodyMat = new THREE.MeshPhysicalMaterial({
    map: tex.map, roughnessMap: tex.orm, metalnessMap: tex.orm, normalMap: tex.normalMap,
    normalScale: new THREE.Vector2(0.9, 0.9), roughness: 1, metalness: 1,
    envMapIntensity: liv.env, clearcoat: 0.22, clearcoatRoughness: 0.42,
  });
  const intakeMat = bodyMat.clone();
  intakeMat.side = THREE.DoubleSide;
  const radomeMat = new THREE.MeshPhysicalMaterial({ color: 0x2c3138, roughness: 0.48, metalness: 0.35, clearcoat: 0.3, envMapIntensity: 1.0 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x080b0f, roughness: 0.82, metalness: 0.25, side: THREE.DoubleSide });
  const nozzleMat = new THREE.MeshStandardMaterial({ color: 0x5a4c44, roughness: 0.3, metalness: 1.0, envMapIntensity: 1.6, side: THREE.DoubleSide });
  const metalDarkMat = new THREE.MeshStandardMaterial({ color: 0x191d23, roughness: 0.36, metalness: 0.9 });
  const metalLightMat = new THREE.MeshStandardMaterial({ color: 0x8e969d, roughness: 0.28, metalness: 1.0, envMapIntensity: 1.3 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x08090a, roughness: 0.92, metalness: 0.05 });
  const frameMat = new THREE.MeshStandardMaterial({ color: 0x0e1116, roughness: 0.5, metalness: 0.45 });
  const suitMat = new THREE.MeshStandardMaterial({ color: 0x3d4637, roughness: 0.9, metalness: 0.05 });
  const helmetMat = new THREE.MeshStandardMaterial({ color: 0xcdd3d8, roughness: 0.32, metalness: 0.15 });
  const visorMat = new THREE.MeshPhysicalMaterial({ color: 0x1d2a38, roughness: 0.06, metalness: 0.9, envMapIntensity: 2.4 });
  const canopyMat = new THREE.MeshPhysicalMaterial({
    color: liv.glass, roughness: 0.035, metalness: 0.28, transparent: true, opacity: 0.44,
    envMapIntensity: 2.9, clearcoat: 1.0, clearcoatRoughness: 0.02, side: THREE.DoubleSide, depthWrite: false,
  });
  const mats = { bodyMat, intakeMat, radomeMat, darkMat, nozzleMat, metalDarkMat, metalLightMat, rubberMat, frameMat, suitMat, helmetMat, visorMat, canopyMat };

  const root = new THREE.Group();
  root.name = `aircraft-${variantId}`;
  const parts = {};

  // --- Fuselage & radome ---------------------------------------------------
  const fuselage = makeMesh(Geo.buildFuselageGeometry(), bodyMat);
  root.add(fuselage);
  const radome = makeMesh(Geo.buildFuselageGeometry(Geo.radomeStations(), { zStart: -10, zSpan: 20, uRepeat: 2.4 }), radomeMat);
  radome.scale.set(1.015, 1.03, 1.0);
  radome.position.y = 0.0;
  root.add(radome);
  // pitot probe
  const pitot = makeMesh(new THREE.CylinderGeometry(0.012, 0.02, 0.5, 6), metalLightMat, false);
  pitot.rotation.x = Math.PI / 2; pitot.position.set(0, -0.03, -9.66); root.add(pitot);
  // EOTS sensor prism under the nose
  const eots = makeMesh(new THREE.ConeGeometry(0.16, 0.42, 4, 1), new THREE.MeshPhysicalMaterial({ color: 0x1b2630, roughness: 0.08, metalness: 0.8, envMapIntensity: 1.8 }), false);
  eots.rotation.x = Math.PI / 2 + 0.35; eots.rotation.z = Math.PI / 4; eots.position.set(0, -0.47, -7.0); root.add(eots);

  if (model.spine) {
    const spine = makeMesh(new THREE.SphereGeometry(0.42, 18, 10), bodyMat);
    spine.scale.set(0.72, 0.52, 6.2); spine.position.set(0, 0.72, 2.1); root.add(spine);
  }

  // --- Canopy + cockpit ----------------------------------------------------
  const canopyData = Geo.buildCanopyGeometry();
  const canopy = makeMesh(canopyData.geometry, canopyMat, false);
  canopy.renderOrder = 6; root.add(canopy);
  const cockpit = createCockpit(mats, canopyData);
  root.add(cockpit.group);
  parts.cockpit = cockpit;

  // --- Intakes -------------------------------------------------------------
  const cowlGeo = Geo.buildIntakeCowlGeometry(3.5);
  const mouthGeo = Geo.buildIntakeMouthGeometry();
  for (const s of [1, -1]) {
    const g = new THREE.Group();
    g.position.set(s * 1.06, -0.08, -2.35);
    if (s < 0) g.scale.x = -1;
    const cowl = makeMesh(cowlGeo, intakeMat); g.add(cowl);
    const mouth = new THREE.Mesh(mouthGeo, darkMat); mouth.position.set(0, 0, -0.062); g.add(mouth);
    // angled inlet lip highlight
    root.add(g);
  }

  // --- Wings + flaperons + ailerons ---------------------------------------
  parts.ailerons = {}; parts.flaps = {};
  for (const s of [1, -1]) {
    const side = s > 0 ? 'R' : 'L';
    const p = wingPlan(model, s);
    const main = makeMesh(Geo.buildAirfoilSurface(p, { u0: 0, u1: 1, v0: 0, v1: WING_CUT, spanSeg: 4, chordSeg: 5, capEnd: true, uv: [0.07, 0.12] }), bodyMat);
    root.add(main);
    const aileronU = [0.52, 0.955], flapU = [0.12, 0.505];
    const addSurface = (range, chordSeg) => {
      const um = (range[0] + range[1]) / 2;
      const pivot = Geo.planformPivot(p, um, WING_CUT);
      const geo = Geo.buildAirfoilSurface(p, { u0: range[0], u1: range[1], v0: WING_CUT, v1: 1, spanSeg: 3, chordSeg, pivot, capStart: true, capEnd: true, uv: [0.07, 0.12] });
      const grp = new THREE.Group(); grp.position.copy(pivot);
      grp.add(makeMesh(geo, bodyMat)); root.add(grp); return grp;
    };
    parts.ailerons[side] = addSurface(aileronU, 3);
    parts.flaps[side] = addSurface(flapU, 3);
  }

  // --- Stabilators (all-moving) --------------------------------------------
  parts.stabs = {};
  for (const s of [1, -1]) {
    const side = s > 0 ? 'R' : 'L';
    const p = stabPlan(model, s);
    const pivot = Geo.planformPivot(p, 0.5, 0.34);
    const geo = Geo.buildAirfoilSurface(p, { u0: 0, u1: 1, v0: 0, v1: 1, spanSeg: 3, chordSeg: 5, pivot, capEnd: true, uv: [0.3, 0.55] });
    const grp = new THREE.Group(); grp.position.copy(pivot); grp.add(makeMesh(geo, bodyMat)); root.add(grp);
    parts.stabs[side] = grp;
  }

  // --- Twin canted vertical tails + rudders --------------------------------
  parts.rudders = {}; parts.fins = {};
  for (const s of [1, -1]) {
    const side = s > 0 ? 'R' : 'L';
    const p = finPlan(model, s);
    const main = makeMesh(Geo.buildAirfoilSurface(p, { u0: 0, u1: 1, v0: 0, v1: WING_CUT, spanSeg: 3, chordSeg: 4, capEnd: true, uv: [0.45, 0.1] }), bodyMat);
    root.add(main); parts.fins[side] = main;
    const pivot = Geo.planformPivot(p, 0.5, WING_CUT);
    const geo = Geo.buildAirfoilSurface(p, { u0: 0, u1: 1, v0: WING_CUT, v1: 1, spanSeg: 3, chordSeg: 3, pivot, capStart: true, capEnd: true, uv: [0.45, 0.4] });
    const grp = new THREE.Group(); grp.position.copy(pivot); grp.add(makeMesh(geo, bodyMat)); root.add(grp);
    parts.rudders[side] = grp;
    // low-vis formation light strip on fin tip
    const stripMat = new THREE.MeshBasicMaterial({ color: 0x6dffc8, toneMapped: false });
    const strip = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.11, 0.42), stripMat);
    strip.position.set(s * (model.finTipX + 0.16), model.finTipY - 0.15, model.finTipZ + 0.34); strip.rotation.y = s * -0.28; root.add(strip);
  }

  // --- Canards (Talon variant) ---------------------------------------------
  parts.canards = [];
  if (model.canards) {
    for (const s of [1, -1]) {
      const p = canardPlan(s);
      const pivot = Geo.planformPivot(p, 0.5, 0.34);
      const geo = Geo.buildAirfoilSurface(p, { u0: 0, u1: 1, v0: 0, v1: 1, spanSeg: 2, chordSeg: 4, pivot, capEnd: true, uv: [0.2, 0.3] });
      const grp = new THREE.Group(); grp.position.copy(pivot); grp.add(makeMesh(geo, bodyMat)); root.add(grp); parts.canards.push({ group: grp, side: s });
    }
  }

  // --- Engine nacelles, 2D nozzles, flames ---------------------------------
  parts.engines = [];
  const petalGeos = [];
  const nPetals = 14;
  for (let k = 0; k < nPetals; k++) {
    const a = (k / nPetals) * Math.PI * 2;
    const g = new THREE.BoxGeometry(0.12, 0.03, 0.74);
    g.translate(0, 0.475, 0.45); g.rotateZ(a);
    petalGeos.push(g);
  }
  const petalsMerged = mergeSimple(petalGeos);
  const ring1 = new THREE.TorusGeometry(0.565, 0.027, 6, 26);
  const ring2 = new THREE.TorusGeometry(0.435, 0.02, 6, 26);
  const shellGeo = new THREE.CylinderGeometry(0.42, 0.56, 0.94, 18, 1, true); shellGeo.rotateX(Math.PI / 2);
  for (const s of [1, -1]) {
    const ex = s * 0.82, ey = -0.1, ez = 6.55;
    const nacelle = makeMesh(Geo.buildNacelleGeometry(model.nacelleLen), bodyMat);
    nacelle.position.set(ex, ey, ez); root.add(nacelle);
    const nozzle = new THREE.Group(); nozzle.position.set(ex, ey, 9.22); root.add(nozzle);
    const shell = new THREE.Mesh(shellGeo, nozzleMat); shell.position.z = 0.46; shell.castShadow = true; nozzle.add(shell);
    const petals = new THREE.Mesh(petalsMerged, nozzleMat); petals.castShadow = true; nozzle.add(petals);
    const r1 = new THREE.Mesh(ring1, metalDarkMat); r1.position.z = 0.02; nozzle.add(r1);
    const r2 = new THREE.Mesh(ring2, metalDarkMat); r2.position.z = 0.9; nozzle.add(r2);
    const exhaustMat = new THREE.MeshBasicMaterial({ color: 0x050302, side: THREE.DoubleSide, toneMapped: false });
    const disc = new THREE.Mesh(new THREE.CircleGeometry(0.405, 20), exhaustMat); disc.position.z = 0.5; nozzle.add(disc);
    const flame = createEngineFlame(); nozzle.add(flame.nozzle);
    parts.engines.push({ nozzle, flame, exhaustMat, side: s });
  }

  // --- Landing gear --------------------------------------------------------
  const gear = createLandingGear(mats);
  root.add(gear.group); parts.gear = gear;

  // --- Navigation lights + landing light -----------------------------------
  const nav = createNavLights(); root.add(nav.group); parts.nav = nav;
  nav.left.position.set(-model.tipX - 0.08, 0.3, model.navTipZ);
  nav.right.position.set(model.tipX + 0.08, 0.3, model.navTipZ);
  nav.tail.position.set(0, 0.4, 9.55);
  nav.tail2.position.set(0, model.finTipY - 0.2, model.finTipTEZ);
  const landing = createLandingLight();
  landing.light.position.set(0, -1.9, -5.2);
  landing.target.position.set(0, -24, -95);
  root.add(landing.light); root.add(landing.target); parts.landingLight = landing;

  root.traverse((o) => { if (o.isMesh && o.material && o.material.isMeshStandardMaterial) { o.receiveShadow = true; } });

  const state = { gearT: 1, surfaces: { aR: 0, aL: 0, fR: 0, fL: 0, sR: 0, sL: 0, rR: 0, rL: 0, c: 0 } };

  function update(dt, t, s = {}) {
    const pitch = s.pitch || 0, roll = s.roll || 0, yaw = s.yaw || 0;
    const k = 1 - Math.exp(-dt * 12);
    const st = state.surfaces;
    st.aR = lerp(st.aR, -roll * 0.38 + pitch * 0.12, k);
    st.aL = lerp(st.aL, roll * 0.38 + pitch * 0.12, k);
    st.fR = lerp(st.fR, -roll * 0.22 + pitch * 0.14, k);
    st.fL = lerp(st.fL, roll * 0.22 + pitch * 0.14, k);
    st.sR = lerp(st.sR, -pitch * 0.27 - roll * 0.085, k);
    st.sL = lerp(st.sL, -pitch * 0.27 + roll * 0.085, k);
    st.rR = lerp(st.rR, -yaw * 0.36, k);
    st.rL = lerp(st.rL, -yaw * 0.36, k);
    st.c = lerp(st.c, pitch * 0.24 - roll * 0.04, k);
    parts.ailerons.R.rotation.x = st.aR; parts.ailerons.L.rotation.x = st.aL;
    parts.flaps.R.rotation.x = st.fR; parts.flaps.L.rotation.x = st.fL;
    parts.stabs.R.rotation.x = st.sR; parts.stabs.L.rotation.x = st.sL;
    parts.rudders.R.rotation.y = st.rR; parts.rudders.L.rotation.y = st.rL;
    for (const c of parts.canards) c.group.rotation.x = st.c;

    const gearT = s.gearT ?? 1;
    if (Math.abs(gearT - state.gearT) > 0.001 || s.forceGear !== undefined) {
      state.gearT = s.forceGear !== undefined ? s.forceGear : lerp(state.gearT, gearT, 1 - Math.exp(-dt * 3.2));
      gear.setGear(state.gearT);
    }

    const throttle = clamp(s.throttle ?? 0, 0, 1);
    const ab = clamp(s.ab ?? 0, 0, 1);
    const power = clamp((throttle - 0.04) / 0.96, 0, 1);
    for (const eng of parts.engines) {
      eng.nozzle.rotation.x = lerp(eng.nozzle.rotation.x, pitch * 0.075, k);
      eng.nozzle.rotation.y = lerp(eng.nozzle.rotation.y, -yaw * 0.075, k);
      const f = eng.flame;
      const length = 0.22 + power * 0.95 + ab * 5.4 + ab * 0.35 * Math.sin(t * 43 + eng.side);
      const radius = 0.92 + ab * 0.24 + power * 0.08;
      f.outer.scale.set(radius, radius, length); f.outer.visible = power > 0.02 || ab > 0.02;
      f.core.scale.set(radius * 0.58, radius * 0.58, length * 0.72 + ab * 0.6); f.core.visible = f.outer.visible;
      const fl = 0.86 + 0.14 * Math.sin(t * 57 + eng.side * 2.1) + 0.05 * Math.sin(t * 31.7);
      for (const key of ['outerMat', 'coreMat']) {
        const u = f[key].uniforms; u.uTime.value = t; u.uPower.value = (power * 0.7 + ab * 0.55) * fl; u.uAB.value = ab;
      }
      f.glowMat.opacity = clamp(power * 0.5 + ab * 0.55, 0, 1) * fl;
      f.glow.scale.setScalar(1.7 + power * 0.7 + ab * 3.2 + ab * 0.25 * Math.sin(t * 39));
      f.glowMat.color.setRGB(1.0, 0.48 + ab * 0.18, 0.18 + ab * 0.5);
      f.light.intensity = power * 5 + ab * 55 * fl; f.light.color.setRGB(1.0, 0.5 + ab * 0.2, 0.2 + ab * 0.45);
      const e = eng.exhaustMat.color;
      e.setRGB(0.05 + power * 0.5 * fl + ab * 1.5, 0.025 + power * 0.2 * fl + ab * 0.75, 0.012 + power * 0.04 + ab * 1.4);
    }

    // Strobes & nav lights
    nav.left.material.opacity = 0.72 + 0.25 * Math.sin(t * 3.2);
    nav.right.material.opacity = 0.72 + 0.25 * Math.sin(t * 3.2 + 1);
    const strobePhase = t % 1.25;
    const strobeOn = strobePhase < 0.07 || (strobePhase > 0.16 && strobePhase < 0.22);
    nav.tail.scale.setScalar(strobeOn ? 2.0 : 0.001);
    nav.tail2.scale.setScalar(strobeOn ? 2.5 : 0.001);
    parts.landingLight.light.intensity = (gearT > 0.65 && s.landingLight !== false) ? 26000 : 0;

    if (s.telemetry) updateCockpitUi(cockpit, s.telemetry, t);
  }

  update(0.016, 0, { gearT: 1, forceGear: 1, throttle: 0.08, ab: 0 });
  return { root, parts, mats, model, variantId, liveryId, update, state, clearance: GEAR_CLEARANCE, wingspan: model.tipX * 2 };
}

// Minimal geometry merge (avoids pulling extra addon modules at runtime).
function mergeSimple(geos) {
  let posCount = 0, idxCount = 0;
  for (const g of geos) { posCount += g.attributes.position.count; idxCount += g.index ? g.index.count : g.attributes.position.count; }
  const pos = new Float32Array(posCount * 3), nor = new Float32Array(posCount * 3), uv = new Float32Array(posCount * 2);
  const idx = new Uint32Array(idxCount);
  let vo = 0, io = 0;
  for (const g of geos) {
    g.computeVertexNormals();
    pos.set(g.attributes.position.array, vo * 3);
    nor.set(g.attributes.normal.array, vo * 3);
    if (g.attributes.uv) uv.set(g.attributes.uv.array, vo * 2);
    if (g.index) { for (let i = 0; i < g.index.count; i++) idx[io++] = g.index.getX(i) + vo; }
    else { for (let i = 0; i < g.attributes.position.count; i++) idx[io++] = i + vo; }
    vo += g.attributes.position.count;
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  out.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  out.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  out.setIndex(new THREE.BufferAttribute(idx, 1));
  return out;
}
