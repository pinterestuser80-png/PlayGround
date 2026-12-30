// AEROSTRIKE // VANGUARD — application entry point and game loop.
import '@fontsource/orbitron/latin-500.css';
import '@fontsource/orbitron/latin-700.css';
import '@fontsource/orbitron/latin-900.css';
import '@fontsource/rajdhani/latin-500.css';
import '@fontsource/rajdhani/latin-600.css';
import '@fontsource/rajdhani/latin-700.css';
import '@fontsource/share-tech-mono/latin-400.css';
import './style.css';

import * as THREE from 'three';
import { clamp, RUNWAY, CITY, groundHeightAt } from './noise.js';
import { ENVIRONMENTS } from './environments.js';
import { LIVERIES } from './aircraftTextures.js';
import { Environment } from './environment.js';
import { buildTerrain } from './terrain.js';
import { buildAirfield } from './airfield.js';
import { createCity } from './city.js';
import { Ocean } from './ocean.js';
import { buildAircraft } from './aircraft.js';
import { FlightModel } from './flight.js';
import { Input } from './input.js';
import { AudioEngine } from './audio.js';
import { FlightEffects, GateSystem } from './effects.js';
import { drawHud } from './hud.js';
import { VARIANTS, MISSIONS, missionById } from './gameData.js';

const $ = (id) => document.getElementById(id);
const KT = 1.94384;
const FT = 3.28084;
const DEG = Math.PI / 180;
const LIVERIES_LIST = Object.values(LIVERIES);
const SHOWROOM = { x: 250, y: RUNWAY.y + 1.86, z: 190 };
const LENS = { fov: 58, near: 0.5 };
const tmpV = new THREE.Vector3();
const tmpV2 = new THREE.Vector3();
const tmpV3 = new THREE.Vector3();
const tmpUp = new THREE.Vector3();
const tmpFwd = new THREE.Vector3();
const camLook = new THREE.Vector3();
const camUp = new THREE.Vector3(0, 1, 0);
const LOAD_TIPS = [
  'VANGUARD AIRBASE · SECTOR 07 · COASTAL THEATER',
  'HOLD F FOR AFTERBURNER · PULL UP FOR LIFT-OFF',
  'RUNWAY 36 THRESHOLD LIES NORTH OF THE HANGARS',
  'NEO-CYPRESS SKYLINE SITS 5 KM EAST-NORTH-EAST',
  'LAND WITH GEAR DOWN · SINK RATE BELOW 5.5 M/S',
  'STORM FRONT PRESETS BRING LIGHTNING AND GUSTS',
];

// ---------------------------------------------------------------------------
// Module state
// ---------------------------------------------------------------------------
let renderer, scene, camera, U, env, ocean, terrain, airfield, city, effects, gates, input, audio, showcaseLight;
let jet = null, flight = null;
let state = 'loading';
let tNow = 0, lastTs = 0, domClock = 0, domFrame = 0;
let softGPU = false, isSmall = false;
let selected = { mission: 0, env: 0, variant: 0, livery: 0 };
let currentMission = MISSIONS[0], runtime = null;
let camMode = 'chase';
let pendingCrash = false, crashTimer = 0, flashV = 0, hudShown = false;
let warnSig = '', lastVignette = -1;
let hudCanvas, hudCtx, hudDpr = 1, hudW = 1, hudH = 1;
const MENU_VIEW = { yaw: 0.55, pitch: 0.16, dist: 27 };
const menuCam = {
  yaw: MENU_VIEW.yaw, pitch: MENU_VIEW.pitch, dist: MENU_VIEW.dist,
  yawGoal: MENU_VIEW.yaw, pitchGoal: MENU_VIEW.pitch, distGoal: MENU_VIEW.dist,
  auto: true, spin: 0, dragging: false, px: 0, py: 0,
};
const playOrbit = { yaw: 0.6, pitch: 0.2, dist: 34, dragging: false, px: 0, py: 0 };

// ---------------------------------------------------------------------------
// Small utilities
// ---------------------------------------------------------------------------
const fmtTime = (s, ceil = false) => {
  s = Math.max(0, ceil ? Math.ceil(s) : Math.floor(s));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
};
const hexA = (hex, a) => {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
};
const setLoad = (pct, text) => {
  const p = $('load-pct'), f = $('load-fill'), t = $('load-text');
  if (p) p.textContent = `${Math.round(pct)}%`;
  if (f) f.style.width = `${pct}%`;
  if (t && text) t.textContent = text;
  const tip = $('load-tip');
  if (tip) tip.textContent = LOAD_TIPS[Math.floor(pct / 18) % LOAD_TIPS.length];
};
const yieldFrame = () => new Promise((r) => requestAnimationFrame(() => setTimeout(r, 0)));

function loadPrefs() {
  try {
    const raw = localStorage.getItem('aerostrike-vanguard-prefs');
    return raw ? JSON.parse(raw) : {};
  } catch { return {}; }
}
function savePrefs() {
  try {
    localStorage.setItem('aerostrike-vanguard-prefs', JSON.stringify({
      mission: selected.mission, env: selected.env, variant: selected.variant, livery: selected.livery,
      sens: input ? input.sens : 1, volume: audio ? audio.volume : 0.6, muted: audio ? audio.muted : false,
    }));
  } catch { /* storage unavailable */ }
}
function showFatal(msg) {
  const f = $('fatal');
  if (f) f.classList.remove('hidden');
  const t = $('fatal-text');
  if (t && msg) t.textContent = msg;
}

function toast(text, type = '', dur = 2700) {
  const box = $('toasts');
  if (!box) return;
  while (box.children.length >= 3) box.removeChild(box.firstChild);
  const el = document.createElement('div');
  el.className = 'toast' + (type ? ` ${type}` : '');
  el.textContent = text;
  box.appendChild(el);
  setTimeout(() => { if (el.parentNode === box) box.removeChild(el); }, dur);
}

const camLabel = () => (camMode === 'cockpit' ? 'COCKPIT CAM' : camMode === 'orbit' ? 'ORBIT CAM' : 'CHASE CAM');

// ---------------------------------------------------------------------------
// Hangar model-view controls (orbit / zoom / auto-orbit / reset)
// ---------------------------------------------------------------------------
function syncModelControls() {
  const autoBtn = $('mc-auto');
  if (autoBtn) {
    autoBtn.classList.toggle('active', menuCam.auto);
    autoBtn.setAttribute('aria-pressed', menuCam.auto ? 'true' : 'false');
  }
  const zv = $('mc-zoom-val');
  if (zv) zv.textContent = `${Math.round((MENU_VIEW.dist / menuCam.distGoal) * 100)}%`;
}
function nudgeModel(dYaw, dPitch = 0) {
  menuCam.yawGoal += dYaw;
  menuCam.pitchGoal = clamp(menuCam.pitchGoal + dPitch, 0.02, 0.9);
}
function zoomModel(factor) {
  menuCam.distGoal = clamp(menuCam.distGoal * factor, 13, 48);
  syncModelControls();
}
function toggleAutoOrbit(force) {
  menuCam.auto = force === undefined ? !menuCam.auto : !!force;
  syncModelControls();
  audio.init(); audio.resume(); audio.click();
}
function resetModelView() {
  menuCam.spin = 0;
  menuCam.yawGoal = MENU_VIEW.yaw; menuCam.pitchGoal = MENU_VIEW.pitch; menuCam.distGoal = MENU_VIEW.dist;
  syncModelControls();
  audio.init(); audio.resume(); audio.click();
}

// ---------------------------------------------------------------------------
// Boot sequence
// ---------------------------------------------------------------------------
async function boot() {
  const prefs = loadPrefs();
  selected.env = clamp(Number.isInteger(prefs.env) ? prefs.env : 0, 0, ENVIRONMENTS.length - 1);
  selected.variant = clamp(Number.isInteger(prefs.variant) ? prefs.variant : 0, 0, VARIANTS.length - 1);
  selected.livery = clamp(Number.isInteger(prefs.livery) ? prefs.livery : 0, 0, LIVERIES_LIST.length - 1);
  selected.mission = clamp(Number.isInteger(prefs.mission) ? prefs.mission : 0, 0, MISSIONS.length - 1);

  const coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
  isSmall = Math.min(window.innerWidth, window.innerHeight) < 640 || /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent);
  const mobile = isSmall || coarse;

  // ----- renderer ---------------------------------------------------------
  setLoad(4, 'INITIALIZING RENDERER');
  await yieldFrame();
  renderer = new THREE.WebGLRenderer({
    canvas: $('game'), antialias: !mobile, powerPreference: 'high-performance', stencil: false,
  });
  let glInfo = '';
  try {
    const gl = renderer.getContext();
    const dbg = gl.getExtension('WEBGL_debug_renderer_info');
    glInfo = String(dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER) || '');
  } catch { /* ignore */ }
  softGPU = /swiftshader|llvmpipe|software/i.test(glInfo);
  let envQuality = mobile ? 'low' : 'high';
  let oceanQuality = mobile ? 'low' : 'high';
  let dpr = Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 2);
  if (softGPU) { envQuality = 'low'; dpr = 1; if (!mobile) oceanQuality = 'medium'; }

  renderer.setPixelRatio(dpr);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  // ----- camera, scene & shared uniforms ----------------------------------
  camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.5, 90000);
  camera.position.set(SHOWROOM.x + 15, SHOWROOM.y + 7, SHOWROOM.z + 24);
  scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0xb8d4ea, 0.00008);
  U = {
    uSunDir: { value: new THREE.Vector3(0, 1, 0) }, uSunColor: { value: new THREE.Color(0xffffff) },
    uZenith: { value: new THREE.Color(0x1e63c4) }, uHorizon: { value: new THREE.Color(0xb9daf3) },
    uFogColor: { value: new THREE.Color(0xb8d4ea) }, uAmbient: { value: new THREE.Color(0x888888) },
    uFogDensity: { value: 0.00008 }, uNight: { value: 0 }, uStorm: { value: 0 }, uCloud: { value: 0.3 },
    uStars: { value: 0 }, uLightning: { value: 0 }, uTime: { value: 0 }, uCameraPos: { value: new THREE.Vector3() },
  };

  // ----- atmosphere -------------------------------------------------------
  setLoad(12, 'BUILDING ATMOSPHERE');
  await yieldFrame();
  env = new Environment(scene, renderer, U, envQuality);
  env.applyPreset(selected.env);

  // ----- world ------------------------------------------------------------
  setLoad(26, 'SCULPTING TERRAIN');
  await yieldFrame();
  terrain = buildTerrain(scene);

  setLoad(42, 'CONSTRUCTING VANGUARD AIRBASE');
  await yieldFrame();
  airfield = buildAirfield(scene);

  setLoad(56, 'RAISING NEO-CYPRESS');
  await yieldFrame();
  city = createCity(scene, U);

  setLoad(66, 'FLOODING THE OCEAN');
  await yieldFrame();
  ocean = new Ocean(scene, U, oceanQuality);
  ocean.updateTerrainMap(SHOWROOM, true);

  // ----- effects, aircraft, systems ---------------------------------------
  setLoad(76, 'ASSEMBLING AIRFRAME');
  await yieldFrame();
  effects = new FlightEffects(scene);
  gates = new GateSystem(scene, 14);
  audio = new AudioEngine();
  input = new Input();
  flight = new FlightModel(VARIANTS[selected.variant].spec);
  if (prefs.sens) input.sens = clamp(Number(prefs.sens), 0.6, 1.5);
  if (typeof prefs.volume === 'number') audio.volume = clamp(prefs.volume, 0, 1);
  audio.muted = !!prefs.muted;
  rebuildJet();

  // soft showroom key light to lift the airframe out of the hangar at night
  showcaseLight = new THREE.PointLight(0xcfe9ff, 0, 80, 1.6);
  showcaseLight.position.set(SHOWROOM.x + 11, SHOWROOM.y + 9, SHOWROOM.z + 15);
  scene.add(showcaseLight);

  // ----- UI ---------------------------------------------------------------
  setLoad(88, 'CALIBRATING AVIONICS');
  await yieldFrame();
  hudCanvas = $('hud');
  hudCtx = hudCanvas.getContext('2d');
  buildMenu();
  bindUi();
  resize();
  window.addEventListener('resize', resize);
  window.addEventListener('orientationchange', () => setTimeout(resize, 120));

  // ----- preflight --------------------------------------------------------
  setLoad(96, 'RUNNING PRE-FLIGHT CHECKS');
  await yieldFrame();
  placeShowroomJet();
  syncAudioIcons();
  worldWarmup();
  updateCamera(0, true);
  camera.updateMatrixWorld(true);
  camera.matrixWorldInverse.copy(camera.matrixWorld).invert();

  setLoad(100, 'SYSTEMS NOMINAL');
  await yieldFrame();
  await new Promise((r) => setTimeout(r, 260));
  $('loading').classList.add('hidden');
  $('menu').classList.remove('hidden');
  state = 'menu';
  lastTs = 0;
  requestAnimationFrame(frame);
}

function worldWarmup() {
  // Populate instanced city / static state and ocean uniforms before first frame.
  airfield.update(0);
  city.update(0, 0.016);
  env.update(0.016, 0, camera, jet ? jet.root.position : SHOWROOM, false);
}

// ---------------------------------------------------------------------------
// Aircraft management
// ---------------------------------------------------------------------------
function disposeJet(model) {
  if (!model) return;
  model.root.traverse((o) => {
    if (o.isMesh) {
      if (o.geometry) o.geometry.dispose();
      if (o.material) {
        if (Array.isArray(o.material)) o.material.forEach((m) => m.dispose());
        else o.material.dispose();
      }
    }
  });
}

function rebuildJet() {
  const v = VARIANTS[selected.variant];
  const liv = LIVERIES_LIST[selected.livery];
  if (jet) {
    scene.remove(jet.root);
    disposeJet(jet);
  }
  jet = buildAircraft(v.id, liv.id);
  scene.add(jet.root);
  if (flight) flight.spec = v.spec;
  if (state === 'menu' || state === 'loading') placeShowroomJet();
}

function placeShowroomJet() {
  if (!jet) return;
  jet.root.visible = true;
  jet.root.position.set(SHOWROOM.x, SHOWROOM.y, SHOWROOM.z);
  jet.root.quaternion.identity();
  jet.root.updateMatrixWorld(true);
  jet.update(0.016, tNow, { gearT: 1, forceGear: 1, throttle: 0.06, ab: 0, landingLight: true });
}

function syncJetFromFlight(dt) {
  if (!jet || !flight) return;
  jet.root.visible = true;
  jet.root.position.copy(flight.position);
  jet.root.quaternion.copy(flight.quaternion);
  const tel = {
    speedKt: flight.speed * KT, altFt: flight.position.y * FT, heading: flight.heading || 0,
    throttle: flight.throttle, ab: flight.ab > 0.25, pitch: flight.pitchAngle || 0,
    roll: flight.bankAngle || 0, time: tNow,
  };
  jet.update(dt, tNow, {
    pitch: flight.crashed ? 0 : flight.ctl.pitch, roll: flight.crashed ? 0 : flight.ctl.roll, yaw: flight.crashed ? 0 : flight.ctl.yaw,
    gearT: flight.gearT, throttle: flight.crashed ? 0 : flight.throttle, ab: flight.crashed ? 0 : flight.ab,
    landingLight: !flight.crashed, telemetry: tel,
  });
  jet.root.updateMatrixWorld(true);
}

// ---------------------------------------------------------------------------
// Menu / UI construction
// ---------------------------------------------------------------------------
function buildMenu() {
  const ml = $('mission-list');
  ml.innerHTML = '';
  MISSIONS.forEach((m, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'mission-card' + (i === selected.mission ? ' selected' : '');
    b.dataset.diff = m.tag;
    b.dataset.index = String(i);
    b.setAttribute('role', 'option');
    b.setAttribute('aria-selected', i === selected.mission ? 'true' : 'false');
    b.innerHTML = `<span class="mc-num">${String(i + 1).padStart(2, '0')}</span>
      <span class="mc-head"><span class="mc-name">${m.name}</span><span class="mc-tag">${m.tag}</span></span>
      <span class="mc-desc">${m.desc}</span>
      <span class="mc-meta">${m.meta}</span>`;
    b.addEventListener('click', () => { selectMission(i); audio.init(); audio.resume(); audio.click(); audio.update(0, { active: false }); });
    ml.appendChild(b);
  });

  const el = $('env-list');
  el.innerHTML = '';
  ENVIRONMENTS.forEach((e, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'chip-btn' + (i === selected.env ? ' selected' : '');
    b.dataset.index = String(i);
    b.title = e.desc;
    b.innerHTML = `<span class="dot" style="--c1:${e.swatch[0]};--c2:${e.swatch[1]}"></span><span>${e.name}</span>`;
    b.addEventListener('click', () => selectEnv(i));
    el.appendChild(b);
  });

  const vl = $('variant-list');
  vl.innerHTML = '';
  VARIANTS.forEach((v, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'variant-btn' + (i === selected.variant ? ' selected' : '');
    b.dataset.index = String(i);
    b.innerHTML = `<span class="vb-main"><span class="vb-name">${v.name}</span><span class="vb-role">${v.role}</span></span>
      <span class="vb-bars">${v.bars.map((x) => `<i style="--v:${Math.round(x * 100)}%"></i>`).join('')}</span>`;
    b.addEventListener('click', () => selectVariant(i));
    vl.appendChild(b);
  });

  const ll = $('livery-list');
  ll.innerHTML = '';
  LIVERIES_LIST.forEach((liv, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'livery-btn' + (i === selected.livery ? ' selected' : '');
    b.dataset.index = String(i);
    b.title = liv.desc;
    b.innerHTML = `<span class="swatch" style="--a:${liv.camo[0]};--b:${liv.base};--c:${liv.camo[1]}"></span><span>${liv.name}</span>`;
    b.addEventListener('click', () => selectLivery(i));
    ll.appendChild(b);
  });

  updateMenuSelection();
}

function updateMenuSelection() {
  document.querySelectorAll('#mission-list .mission-card').forEach((b, i) => {
    const on = i === selected.mission;
    b.classList.toggle('selected', on);
    b.setAttribute('aria-selected', on ? 'true' : 'false');
  });
  document.querySelectorAll('#env-list .chip-btn').forEach((b, i) => b.classList.toggle('selected', i === selected.env));
  document.querySelectorAll('#variant-list .variant-btn').forEach((b, i) => b.classList.toggle('selected', i === selected.variant));
  document.querySelectorAll('#livery-list .livery-btn').forEach((b, i) => b.classList.toggle('selected', i === selected.livery));

  const m = MISSIONS[selected.mission];
  $('launch-sub').textContent = m.name;
  const e = ENVIRONMENTS[selected.env];
  $('env-desc').textContent = e.desc;
  const v = VARIANTS[selected.variant];
  $('variant-note').textContent = v.note;
  const liv = LIVERIES_LIST[selected.livery];
  $('livery-name').textContent = liv.name;
  $('cc-index').textContent = v.index;
  $('cc-name').textContent = v.short;
  $('cc-role').textContent = v.role;
  $('cc-stats').innerHTML = [
    ['SPEED', v.stats.speed], ['AGILITY', v.stats.agility], ['STABILITY', v.stats.stability], ['POWER', v.stats.power],
  ].map(([k, val]) => `<div class="cc-stat"><span class="cs-k">${k}</span><span class="cs-bar"><i style="--v:${Math.round(val * 100)}%"></i></span></div>`).join('');
}

function selectMission(i) {
  selected.mission = clamp(i, 0, MISSIONS.length - 1);
  updateMenuSelection();
  savePrefs();
}

function selectEnv(i) {
  selected.env = clamp(i, 0, ENVIRONMENTS.length - 1);
  env.applyPreset(selected.env);
  updateMenuSelection();
  audio.init(); audio.resume(); audio.click();
  savePrefs();
}

function selectVariant(i) {
  selected.variant = clamp(i, 0, VARIANTS.length - 1);
  rebuildJet();
  updateMenuSelection();
  audio.init(); audio.resume(); audio.click();
  savePrefs();
}

function selectLivery(i) {
  selected.livery = clamp(i, 0, LIVERIES_LIST.length - 1);
  rebuildJet();
  updateMenuSelection();
  audio.init(); audio.resume(); audio.click();
  savePrefs();
}

function syncAudioIcons() {
  if (!audio) return;
  $('menu-sound').classList.toggle('muted', audio.muted);
  $('btn-sound').classList.toggle('muted', audio.muted);
}

function toggleMute() {
  audio.init();
  audio.setMuted(!audio.muted);
  syncAudioIcons();
  savePrefs();
}

function bindUi() {
  $('launch-btn').addEventListener('click', () => launchMission(selected.mission));
  $('menu-sound').addEventListener('click', toggleMute);
  $('btn-sound').addEventListener('click', toggleMute);
  $('btn-cam').addEventListener('click', () => { if (state === 'playing') cycleCamera(); });
  $('btn-pause').addEventListener('click', () => { if (state === 'playing') pauseGame(); });

  $('pause-resume').addEventListener('click', () => resumeGame());
  $('pause-restart').addEventListener('click', () => { audio.click(); startMission(currentMission); });
  $('pause-menu').addEventListener('click', () => toMenu());

  $('res-retry').addEventListener('click', () => startMission(currentMission));
  $('res-next').addEventListener('click', () => {
    const id = $('res-next').dataset.id || MISSIONS[0].id;
    startMission(missionById(id));
  });
  $('res-menu').addEventListener('click', () => toMenu());

  const sens = $('sens-range'), vol = $('vol-range');
  sens.value = String(input.sens);
  $('sens-val').textContent = input.sens.toFixed(2);
  sens.addEventListener('input', () => {
    input.sens = clamp(parseFloat(sens.value) || 1, 0.6, 1.5);
    $('sens-val').textContent = input.sens.toFixed(2);
    savePrefs();
  });
  vol.value = String(audio.volume);
  $('vol-val').textContent = `${Math.round(audio.volume * 100)}%`;
  vol.addEventListener('input', () => {
    audio.setVolume(parseFloat(vol.value) || 0);
    $('vol-val').textContent = `${Math.round(audio.volume * 100)}%`;
    savePrefs();
  });

  // Menu orbit drag + zoom (ignore interactions on panels and buttons)
  const menu = $('menu');
  menu.addEventListener('pointerdown', (e) => {
    if (state !== 'menu') return;
    if (e.target.closest('.panel, button, .mission-list, .modal')) return;
    menuCam.dragging = true;
    menuCam.px = e.clientX; menuCam.py = e.clientY;
    try { menu.setPointerCapture(e.pointerId); } catch { /* ignore */ }
  });
  menu.addEventListener('pointermove', (e) => {
    if (!menuCam.dragging || state !== 'menu') return;
    const dx = e.clientX - menuCam.px, dy = e.clientY - menuCam.py;
    menuCam.px = e.clientX; menuCam.py = e.clientY;
    menuCam.yawGoal -= dx * 0.006;
    menuCam.pitchGoal = clamp(menuCam.pitchGoal + dy * 0.004, 0.02, 0.9);
    menuCam.yaw = menuCam.yawGoal; menuCam.pitch = menuCam.pitchGoal;
  });
  menu.addEventListener('pointerup', (e) => { menuCam.dragging = false; try { menu.releasePointerCapture(e.pointerId); } catch { /* ignore */ } });
  menu.addEventListener('pointercancel', () => { menuCam.dragging = false; });
  menu.addEventListener('wheel', (e) => {
    if (state !== 'menu') return;
    if (e.target.closest('.panel, .mission-list')) return;
    e.preventDefault();
    menuCam.distGoal = clamp(menuCam.distGoal * (1 + Math.sign(e.deltaY) * 0.08), 13, 48);
    syncModelControls();
  }, { passive: false });

  // Hangar model-view toolbar
  const bindRotate = (id, dir) => {
    const el = $(id);
    if (!el) return;
    el.addEventListener('pointerdown', (e) => { menuCam.spin = dir; try { el.setPointerCapture(e.pointerId); } catch { /* ignore */ } });
    const stop = () => { if (menuCam.spin === dir) menuCam.spin = 0; };
    el.addEventListener('pointerup', stop);
    el.addEventListener('pointercancel', stop);
    el.addEventListener('lostpointercapture', stop);
    el.addEventListener('click', (e) => { nudgeModel(dir * 0.32); audio.init(); audio.resume(); audio.click(); e.currentTarget.blur(); });
  };
  bindRotate('mc-rot-l', 1.9);
  bindRotate('mc-rot-r', -1.9);
  $('mc-auto').addEventListener('click', (e) => { toggleAutoOrbit(); e.currentTarget.blur(); });
  $('mc-zoom-in').addEventListener('click', (e) => { zoomModel(0.86); audio.init(); audio.resume(); audio.click(); e.currentTarget.blur(); });
  $('mc-zoom-out').addEventListener('click', (e) => { zoomModel(1 / 0.86); audio.init(); audio.resume(); audio.click(); e.currentTarget.blur(); });
  $('mc-reset').addEventListener('click', (e) => { resetModelView(); e.currentTarget.blur(); });
  syncModelControls();

  // Gameplay orbit drag on the 3D canvas
  const gameCanvas = $('game');
  gameCanvas.addEventListener('pointerdown', (e) => {
    if (state !== 'playing' || camMode !== 'orbit') return;
    playOrbit.dragging = true;
    playOrbit.px = e.clientX; playOrbit.py = e.clientY;
    try { gameCanvas.setPointerCapture(e.pointerId); } catch { /* ignore */ }
  });
  gameCanvas.addEventListener('pointermove', (e) => {
    if (!playOrbit.dragging || state !== 'playing') return;
    const dx = e.clientX - playOrbit.px, dy = e.clientY - playOrbit.py;
    playOrbit.px = e.clientX; playOrbit.py = e.clientY;
    playOrbit.yaw -= dx * 0.006;
    playOrbit.pitch = clamp(playOrbit.pitch + dy * 0.004, 0.02, 1.0);
  });
  const endOrbit = (e) => {
    if (!playOrbit.dragging) return;
    playOrbit.dragging = false;
    try { gameCanvas.releasePointerCapture(e.pointerId); } catch { /* ignore */ }
  };
  gameCanvas.addEventListener('pointerup', endOrbit);
  gameCanvas.addEventListener('pointercancel', endOrbit);
  gameCanvas.addEventListener('wheel', (e) => {
    if (state !== 'playing' || camMode !== 'orbit') return;
    e.preventDefault();
    playOrbit.dist = clamp(playOrbit.dist * (1 + Math.sign(e.deltaY) * 0.08), 15, 80);
  }, { passive: false });

  input.onPress = onKeyPress;
}

function onKeyPress(code) {
  if (code === 'KeyM') { toggleMute(); return; }
  if (state === 'menu') {
    if (code === 'Enter') launchMission(selected.mission);
    else if (code === 'ArrowDown' || code === 'ArrowUp') {
      const dir = code === 'ArrowDown' ? 1 : -1;
      selectMission((selected.mission + dir + MISSIONS.length) % MISSIONS.length);
      $('mission-list').children[selected.mission]?.scrollIntoView({ block: 'nearest' });
      audio.init(); audio.resume(); audio.click();
    } else if (code === 'Space') toggleAutoOrbit();
    else if (code === 'Equal' || code === 'NumpadAdd') zoomModel(0.86);
    else if (code === 'Minus' || code === 'NumpadSubtract') zoomModel(1 / 0.86);
    else if (code === 'KeyR') resetModelView();
    return;
  }
  if (state === 'paused') {
    if (code === 'KeyP' || code === 'Escape') resumeGame();
    else if (code === 'KeyR') startMission(currentMission);
    else if (code === 'KeyC') cycleCamera();
    return;
  }
  if (state === 'result') {
    if (code === 'KeyR') startMission(currentMission);
    else if (code === 'Escape') toMenu();
    return;
  }
  if (state !== 'playing') return;
  if (code === 'KeyC') cycleCamera();
  else if (code === 'KeyG') {
    audio.init(); audio.resume();
    flight.toggleGear();
  } else if (code === 'KeyP' || code === 'Escape') pauseGame();
  else if (code === 'KeyR') { audio.click(); startMission(currentMission); }
}

function cycleCamera() {
  camMode = camMode === 'chase' ? 'cockpit' : camMode === 'cockpit' ? 'orbit' : 'chase';
  playOrbit.dragging = false;
  audio.init(); audio.resume(); audio.click();
  toast(camLabel());
}

// ---------------------------------------------------------------------------
// Mission lifecycle
// ---------------------------------------------------------------------------
function launchMission(index) {
  audio.init(); audio.resume(); audio.click();
  selectMission(index);
  startMission(MISSIONS[selected.mission]);
}

function startMission(mission) {
  if (!mission) return;
  currentMission = mission;
  const v = VARIANTS[selected.variant];
  flight.spec = v.spec;

  const st = mission.start;
  if (st.type === 'runway') flight.placeOnRunway(st);
  else flight.placeInAir(st);

  // Prime derived flight data so the HUD has valid values on frame one.
  flight.update(0.016, { pitch: 0, roll: 0, yaw: 0, throttleDelta: 0, ab: false, brake: false, sens: input.sens },
    { turbulence: env.weather.turbulence, wind: env.weather.wind });
  flight.events.length = 0;

  input.releaseAll();
  input.pendingThrottle = null;
  input.throttleValue = flight.throttle;
  input.setThrottleUI(flight.throttle);

  effects.clear();
  gates.clear();
  if (mission.gates) gates.setCourse(mission.gates, { radius: mission.gateRadius, color: mission.gateColorHex });

  runtime = {
    time: 0, gateIndex: 0, landingSink: 0, landingOffset: 0, landed: false,
  };
  camMode = 'chase';
  playOrbit.yaw = 0.6; playOrbit.pitch = 0.2; playOrbit.dist = 34; playOrbit.dragging = false;
  pendingCrash = false; crashTimer = 0; flashV = 0; warnSig = ''; domClock = 0;
  $('warnings').innerHTML = '';
  $('toasts').innerHTML = '';

  $('menu').classList.add('hidden');
  $('pause').classList.add('hidden');
  $('result').classList.add('hidden');
  $('hud-ui').classList.remove('hidden');
  state = 'playing';

  $('mp-op').textContent = `OP // ${mission.op}`;
  $('mp-diff').textContent = mission.tag;
  $('mp-title').textContent = mission.name;
  $('mp-objective').textContent = mission.desc;
  $('mp-prog-k').textContent = mission.progKey;
  $('mp-time').textContent = mission.timeLimit ? fmtTime(mission.timeLimit, true) : '00:00';
  $('mp-prog-v').textContent = '—';
  $('mp-bar-fill').style.width = '0%';

  syncJetFromFlight(0.016);
  updateCamera(0, true);
  camera.updateMatrixWorld(true);
  camera.matrixWorldInverse.copy(camera.matrixWorld).invert();
  lastTs = 0;
  updateDomHud(0, true);
  drawGameHud();
}

function pauseGame() {
  if (state !== 'playing') return;
  state = 'paused';
  input.releaseAll();
  $('pause').classList.remove('hidden');
  audio.click();
}

function resumeGame() {
  if (state !== 'paused') return;
  state = 'playing';
  $('pause').classList.add('hidden');
  input.releaseAll();
  lastTs = 0;
  audio.init(); audio.resume(); audio.click();
}

function toMenu() {
  audio.init(); audio.resume(); audio.click();
  state = 'menu';
  gates.clear();
  effects.clear();
  $('menu').classList.remove('hidden');
  $('pause').classList.add('hidden');
  $('result').classList.add('hidden');
  $('hud-ui').classList.add('hidden');
  $('warnings').innerHTML = ''; $('toasts').innerHTML = '';
  warnSig = '';
  if (flight) flight.resetCommon();
  if (jet) jet.root.visible = true;
  placeShowroomJet();
  updateMenuSelection();
  syncAudioIcons();
  clearHudCanvas();
  lastTs = 0;
}

function nextMissionFor(m) {
  const i = MISSIONS.indexOf(m);
  return (i >= 0 && i + 1 < MISSIONS.length) ? MISSIONS[i + 1] : MISSIONS[0];
}

function completeMission() {
  if (state !== 'playing') return;
  const m = currentMission;
  const rank = m.rank ? m.rank(runtime, flight) : 'A';
  let sub = 'Objective complete.';
  if (m.progKind === 'gates') {
    const left = Math.max(0, m.timeLimit - runtime.time);
    sub = `All ${m.gates.length} gates cleared in ${fmtTime(runtime.time)} with ${fmtTime(left, true)} left on the clock.`;
  } else if (m.progKind === 'mach') {
    sub = `Mach ${flight.mach.toFixed(2)} reached in ${runtime.time.toFixed(1)} seconds — afterburner discipline pays off.`;
  } else if (m.progKind === 'landing') {
    sub = `Runway 36 secured — ${runtime.landingSink.toFixed(1)} m/s sink and ${runtime.landingOffset.toFixed(1)} m off centerline. Textbook recovery.`;
  }
  audio.success();
  showResult(true, 'MISSION COMPLETE', sub, rank);
}

function failMission(title, sub) {
  if (state !== 'playing') return;
  audio.fail();
  showResult(false, title || 'MISSION FAILED', sub || 'Sortie terminated. Regroup and try again.', null);
}

function buildResultStats(success) {
  const m = currentMission, f = flight, rt = runtime;
  const top = Math.round(f.topSpeed * KT);
  if (m.progKind === 'gates') {
    return [['TIME', fmtTime(rt.time), ''], ['TOP SPEED', top, 'KT'], ['PEAK G', f.maxG.toFixed(1), 'G'], ['GATES', `${rt.gateIndex}/${m.gates.length}`, '']];
  }
  if (m.progKind === 'mach') {
    return [['TIME', rt.time.toFixed(1), 'S'], ['TOP MACH', f.mach.toFixed(2), 'M'], ['TOP SPEED', top, 'KT'], ['PEAK G', f.maxG.toFixed(1), 'G']];
  }
  if (m.progKind === 'landing') {
    return [
      ['FLIGHT TIME', fmtTime(rt.time), ''],
      ['TOUCHDOWN', rt.landed ? rt.landingSink.toFixed(1) : '—', rt.landed ? 'M/S' : ''],
      ['CENTERLINE', rt.landed ? rt.landingOffset.toFixed(1) : '—', rt.landed ? 'M' : ''],
      ['TOP SPEED', top, 'KT'],
    ];
  }
  return [['FLIGHT TIME', fmtTime(rt.time), ''], ['DISTANCE', (f.distance / 1000).toFixed(1), 'KM'], ['TOP SPEED', top, 'KT'], ['PEAK G', f.maxG.toFixed(1), 'G']];
}

function showResult(success, title, sub, rank) {
  state = 'result';
  input.releaseAll();
  $('pause').classList.add('hidden');
  $('hud-ui').classList.add('hidden');
  $('result').classList.remove('hidden');
  $('warnings').innerHTML = ''; warnSig = '';
  const modal = $('result').querySelector('.result-modal');
  modal.classList.toggle('success', !!success);
  modal.classList.toggle('fail', !success);
  $('res-kicker').textContent = success ? 'AFTER ACTION REPORT' : 'AFTER ACTION REPORT // FAILED';
  $('res-title').textContent = title;
  $('res-sub').textContent = sub;
  const badge = $('res-rank');
  if (success && rank) {
    badge.classList.remove('hidden');
    $('res-rank-letter').textContent = rank;
    const col = rank === 'S' ? '#ffb347' : rank === 'A' ? '#5fe7ff' : rank === 'B' ? '#5cf2a4' : '#c2d4e0';
    badge.style.color = col; badge.style.borderColor = col;
    badge.style.background = `radial-gradient(circle at 50% 35%, ${hexA(col, 0.22)}, ${hexA(col, 0.03)} 70%)`;
    badge.style.boxShadow = `0 0 34px ${hexA(col, 0.25)}, inset 0 0 22px ${hexA(col, 0.15)}`;
  } else {
    badge.classList.add('hidden');
  }
  $('res-stats').innerHTML = buildResultStats(success)
    .map(([k, v, u]) => `<div class="rs-item"><span class="k">${k}</span><span class="v">${v}${u ? `<small>${u}</small>` : ''}</span></div>`).join('');
  const next = nextMissionFor(currentMission);
  $('res-next').textContent = next.name;
  $('res-next').dataset.id = next.id;
  clearHudCanvas();
  savePrefs();
}

function clearHudCanvas() {
  if (!hudCtx) return;
  hudCtx.setTransform(1, 0, 0, 1, 0, 0);
  hudCtx.clearRect(0, 0, hudCanvas.width, hudCanvas.height);
}

// ---------------------------------------------------------------------------
// Per-frame gameplay
// ---------------------------------------------------------------------------
function handleEvents() {
  for (const ev of flight.events) {
    if (ev.type === 'gear') {
      audio.gearSound(ev.down);
      toast(`LANDING GEAR ${ev.down ? 'DOWN' : 'UP'}`);
    } else if (ev.type === 'liftoff') {
      audio.chime();
      toast('AIRBORNE — POSITIVE RATE', 'good');
    } else if (ev.type === 'landing') {
      effects.emitTireSmoke(jet.root.position, ev.speed);
      audio.scrape();
      if (currentMission.progKind === 'landing') {
        runtime.landingSink = ev.sink;
        runtime.landingOffset = ev.offset;
        runtime.landed = true;
        if (ev.hard || ev.offset > 30) {
          failMission('UNSTABLE TOUCHDOWN', `Touchdown at ${ev.sink.toFixed(1)} m/s with ${ev.offset.toFixed(1)} m lateral error. Keep the wings level and flare gently over the centerline.`);
        } else {
          toast(`TOUCHDOWN · ${ev.sink.toFixed(1)} M/S · CENTERLINE ${ev.offset.toFixed(1)} M`, 'good', 3200);
          completeMission();
        }
      } else {
        toast(ev.hard ? `HARD LANDING · ${ev.sink.toFixed(1)} M/S` : `TOUCHDOWN · ${ev.sink.toFixed(1)} M/S`, ev.hard ? 'warn' : 'good');
      }
    } else if (ev.type === 'stall') {
      toast('STALL — LOWER THE NOSE', 'bad');
    } else if (ev.type === 'afterburner') {
      toast('AFTERBURNER IGNITED', 'warn', 1800);
    } else if (ev.type === 'denied') {
      toast(ev.text, 'warn');
    } else if (ev.type === 'crash') {
      pendingCrash = true;
      crashTimer = 1.7;
      flashV = 0.95;
      effects.emitExplosion(jet.root.position, flight.velocity);
      audio.boom();
      warnSig = ''; $('warnings').innerHTML = '';
    }
  }
  flight.events.length = 0;
}

function computeWarnings() {
  const list = [];
  if (!flight || flight.crashed) return list;
  const x = flight.position.x, z = flight.position.z;
  const agl = flight.position.y - Math.max(groundHeightAt(x, z), 0);
  if (flight.overspeed) list.push({ key: 'overspeed', text: 'OVERSPEED', cls: 'amber' });
  if (!flight.onGround) {
    if (flight.stalled) list.unshift({ key: 'stall', text: 'STALL — LOWER THE NOSE', cls: '' });
    const vx = flight.velocity.x, vy = flight.velocity.y, vz = flight.velocity.z;
    const speedH = Math.hypot(vx, vz);
    let pullup = false;
    if (vy < -4 && agl < 430) {
      const tti = agl / Math.max(1, -vy);
      if (tti < 4.2) pullup = true;
    }
    if (!pullup && speedH > 20 && agl < 560) {
      const look = clamp(900 / Math.max(speedH, 40), 1.2, 3.2);
      const ax = x + vx * look, az = z + vz * look;
      const py = flight.position.y + vy * look;
      const gh = Math.max(groundHeightAt(ax, az), 0);
      if (py < gh + 55 && vy < 4) pullup = true;
    }
    if (pullup) list.unshift({ key: 'pullup', text: 'TERRAIN — PULL UP', cls: '' });
    if (!flight.gearDown && agl < 150 && vy < -1) list.push({ key: 'gear', text: 'GEAR UP — LOW ALTITUDE', cls: 'amber' });
  }
  return list;
}

function syncWarnings(list) {
  const sig = list.map((w) => w.key).join(',');
  if (sig !== warnSig) {
    warnSig = sig;
    const box = $('warnings');
    box.innerHTML = '';
    for (const w of list) {
      const el = document.createElement('div');
      el.className = 'warning' + (w.cls ? ` ${w.cls}` : '');
      el.textContent = w.text;
      box.appendChild(el);
    }
  }
}

function updateDomHud() {
  const m = currentMission;
  if (!m || !runtime || !flight) return;

  const shownTime = m.timeLimit ? Math.max(0, m.timeLimit - runtime.time) : runtime.time;
  $('mp-time').textContent = fmtTime(shownTime, !!m.timeLimit);

  let prog = '—', pct = 0;
  const d = {};
  if (m.progKind === 'gates') {
    const done = Math.min(runtime.gateIndex, m.gates.length);
    prog = `${done} / ${m.gates.length}`;
    pct = (done / m.gates.length) * 100;
    if (done < m.gates.length) {
      const g = m.gates[done];
      d.nextGateM = Math.round(Math.hypot(flight.position.x - g.x, flight.position.y - g.y, flight.position.z - g.z));
    }
  } else if (m.progKind === 'mach') {
    prog = `M ${flight.mach.toFixed(2)}`;
    pct = clamp(flight.mach / m.targetMach, 0, 1) * 100;
  } else if (m.progKind === 'landing') {
    d.runwayDist = Math.hypot(flight.position.x - RUNWAY.x, flight.position.z - (RUNWAY.z + RUNWAY.halfLength));
    if (flight.onGround) prog = runtime.landed ? 'LANDED' : 'GROUND';
    else prog = d.runwayDist > 1000 ? `${(d.runwayDist / 1000).toFixed(1)} KM` : `${Math.round(d.runwayDist)} M`;
    pct = clamp(1 - d.runwayDist / 4200, 0, 1) * 100;
  } else {
    prog = `${flight.landings}`;
    pct = clamp(Math.hypot(flight.position.x, flight.position.z) / 6000, 0, 1) * 100;
  }
  $('mp-prog-k').textContent = m.progKey;
  $('mp-prog-v').textContent = prog;
  $('mp-bar-fill').style.width = `${pct.toFixed(1)}%`;
  $('mp-objective').textContent = m.objective(runtime, flight, d);

  const hp = Math.round(clamp(flight.health ?? 100, 0, 100));
  $('sp-health').textContent = `${hp}%`;
  const hf = $('sp-health-fill');
  hf.style.width = `${hp}%`;
  hf.style.background = hp > 70 ? 'var(--green)' : hp > 35 ? 'var(--amber)' : 'var(--red)';
  const gear = $('sp-gear');
  gear.textContent = flight.gearAnimating ? (flight.gearDown ? 'GEAR DN…' : 'GEAR UP…') : (flight.gearDown ? 'GEAR DN' : 'GEAR UP');
  gear.classList.toggle('warn', !flight.gearDown && flight.gearAnimating);
  $('sp-cam').textContent = camLabel();
}

function updateGame(dt) {
  const m = currentMission, rt = runtime;
  rt.time += dt;

  const inp = input.getFlight();
  const thrOverride = input.takeThrottleOverride();
  if (thrOverride !== null && thrOverride !== undefined) {
    flight.throttleTarget = thrOverride;
    flight.throttle = thrOverride;
  }
  flight.update(dt, inp, { turbulence: env.weather.turbulence, wind: env.weather.wind });
  handleEvents();
  if (state !== 'playing') return;

  syncJetFromFlight(dt);

  if (m.gates && !pendingCrash) {
    const gi = rt.gateIndex;
    if (gi < m.gates.length) {
      const g = m.gates[gi];
      const dist = Math.hypot(flight.position.x - g.x, flight.position.y - g.y, flight.position.z - g.z);
      if (dist < g.radius * 1.25) {
        rt.gateIndex++;
        audio.chime();
        flashV = Math.max(flashV, 0.14);
        toast(`GATE ${rt.gateIndex}/${m.gates.length} CLEARED`, 'good', 1900);
        if (rt.gateIndex >= m.gates.length) { completeMission(); return; }
      }
    }
  }

  if (m.progKind === 'mach' && !pendingCrash && flight.mach >= m.targetMach) {
    completeMission();
    return;
  }

  if (m.timeLimit && rt.time >= m.timeLimit && !pendingCrash) {
    failMission('TIME EXPIRED', `The ${m.timeLimit}-second window closed before the objective was met.`);
    return;
  }

  if (pendingCrash) {
    crashTimer -= dt;
    if (crashTimer <= 0) {
      failMission('AIRFRAME LOST', flight.crashReason || 'The aircraft was destroyed.');
      return;
    }
  }

  input.throttleValue = flight.throttle;
  if ((domFrame++ & 1) === 0) input.setThrottleUI(flight.throttle);

  const warnings = computeWarnings();
  syncWarnings(warnings);
  audio.update(dt, {
    active: true, throttle: flight.throttle, ab: flight.ab, speed: flight.speed,
    rain: env.weather.rain || 0, cockpit: camMode === 'cockpit', warning: warnings[0]?.key || '',
  });

  domClock += dt;
  if (domClock >= 0.08) { domClock = 0; updateDomHud(); }

  if (m.gates) gates.update(tNow, rt.gateIndex, flight.position, rt.gateIndex);
}

function drawGameHud() {
  if (!hudCtx || !flight || !runtime) return;
  if (state !== 'playing') { if (hudShown) { clearHudCanvas(); hudShown = false; } return; }
  hudShown = true;
  const m = currentMission;
  const x = flight.position.x, z = flight.position.z;
  const gh = Math.max(groundHeightAt(x, z), 0);
  const data = {
    flight, camera, cameraMode: camMode, camLabel: camLabel(),
    speedKt: flight.speed * KT, mach: flight.mach,
    altFt: flight.position.y * FT, aglFt: Math.max(0, flight.position.y - gh) * FT,
    gatePoints: m.gates || [], gateIndex: m.gates ? runtime.gateIndex : -1,
    gateColor: m.gateColor || '#5fe7ff', gateLabel: 'GATE',
    markers: m.markers || [], radarRange: 9000,
    touchMode: input.isTouch, radarNorthUp: false,
  };
  hudCtx.setTransform(hudDpr, 0, 0, hudDpr, 0, 0);
  drawHud(hudCtx, hudW, hudH, data);
}

// ---------------------------------------------------------------------------
// Cameras
// ---------------------------------------------------------------------------
function setLens(fov, near) {
  if (Math.abs(fov - LENS.fov) > 0.05 || Math.abs(near - LENS.near) > 0.001) {
    LENS.fov = fov; LENS.near = near;
    camera.fov = fov; camera.near = near;
    camera.updateProjectionMatrix();
  }
}

function updateCamera(dt, snap = false) {
  if (!jet || !camera) return;
  const jp = jet.root.position;

  if (state === 'menu' || state === 'loading') {
    if (snap) {
      menuCam.yaw = menuCam.yawGoal; menuCam.pitch = menuCam.pitchGoal; menuCam.dist = menuCam.distGoal;
    } else {
      if (!menuCam.dragging) {
        if (menuCam.auto) menuCam.yawGoal += dt * 0.1;
        if (menuCam.spin) menuCam.yawGoal += dt * menuCam.spin;
      }
      const k = 1 - Math.exp(-11 * dt);
      menuCam.yaw += (menuCam.yawGoal - menuCam.yaw) * k;
      menuCam.pitch += (menuCam.pitchGoal - menuCam.pitch) * k;
      menuCam.dist += (menuCam.distGoal - menuCam.dist) * (1 - Math.exp(-9 * dt));
    }
    const aspectBoost = clamp(1.2 / Math.max(camera.aspect, 0.3), 1, 2.2);
    const d = menuCam.dist * aspectBoost;
    const cp = Math.cos(menuCam.pitch);
    tmpV.set(jp.x, jp.y + 2.1, jp.z);
    tmpV2.set(
      tmpV.x + Math.sin(menuCam.yaw) * cp * d,
      tmpV.y + Math.sin(menuCam.pitch) * d,
      tmpV.z + Math.cos(menuCam.yaw) * cp * d
    );
    tmpV2.y = Math.max(tmpV2.y, groundHeightAt(tmpV2.x, tmpV2.z) + 1.8);
    camera.position.copy(tmpV2);
    camera.up.set(0, 1, 0);
    camera.lookAt(tmpV);
    setLens(42, 0.3);
    return;
  }

  if (!flight) return;

  if (camMode === 'cockpit') {
    tmpV.set(0, 1.07, -4.1).applyMatrix4(jet.root.matrixWorld);
    camera.position.copy(tmpV);
    camera.quaternion.copy(jet.root.quaternion);
    camera.up.set(0, 1, 0).applyQuaternion(jet.root.quaternion);
    setLens(68 + clamp((flight.speed - 120) / 400, 0, 1) * 6 + flight.ab * 2, 0.12);
    return;
  }

  if (camMode === 'orbit') {
    if (!playOrbit.dragging) playOrbit.yaw += dt * 0.14;
    const aspectBoost = clamp(1.15 / Math.max(camera.aspect, 0.35), 1, 1.6);
    const d = playOrbit.dist * aspectBoost;
    const cp = Math.cos(playOrbit.pitch);
    tmpV.set(jp.x, jp.y + 1.2, jp.z);
    tmpV2.set(
      tmpV.x + Math.sin(playOrbit.yaw) * cp * d,
      tmpV.y + Math.sin(playOrbit.pitch) * d,
      tmpV.z + Math.cos(playOrbit.yaw) * cp * d
    );
    tmpV2.y = Math.max(tmpV2.y, groundHeightAt(tmpV2.x, tmpV2.z) + 1.8, 1.5);
    if (snap) camera.position.copy(tmpV2);
    else camera.position.lerp(tmpV2, 1 - Math.exp(-7 * dt));
    camera.up.set(0, 1, 0);
    camera.lookAt(tmpV);
    setLens(52, 0.5);
    return;
  }

  // ----- chase camera ------------------------------------------------------
  const aspectBoost = clamp(1.2 / Math.max(camera.aspect, 0.35), 1, 1.75);
  const speedStretch = clamp((flight.speed - 180) / 120, 0, 1) * 2.2;
  tmpV.set(0, 4.3, 17.5 * aspectBoost + speedStretch).applyQuaternion(jet.root.quaternion).add(jp);
  tmpV.y = Math.max(tmpV.y, Math.max(groundHeightAt(tmpV.x, tmpV.z), 0) + 1.8);

  tmpFwd.set(0, 0, -1).applyQuaternion(jet.root.quaternion);
  tmpUp.set(0, 1, 0).applyQuaternion(jet.root.quaternion);
  tmpV2.copy(jp).addScaledVector(tmpFwd, 26).addScaledVector(tmpUp, 2.4);

  if (snap) {
    camera.position.copy(tmpV);
    camLook.copy(tmpV2);
  } else {
    camera.position.lerp(tmpV, 1 - Math.exp(-5.5 * dt));
    camera.position.y = Math.max(camera.position.y, Math.max(groundHeightAt(camera.position.x, camera.position.z), 0) + 1.5);
    camLook.lerp(tmpV2, 1 - Math.exp(-8 * dt));
  }
  camUp.set(0, 1, 0).lerp(tmpUp, 0.3).normalize();
  camera.up.copy(camUp);
  camera.lookAt(camLook);
  const targetFov = 56 + clamp((flight.speed - 100) / 420, 0, 1) * 13 + flight.ab * 7;
  setLens(snap ? targetFov : LENS.fov + (targetFov - LENS.fov) * (1 - Math.exp(-4 * dt)), 0.5);
}

// ---------------------------------------------------------------------------
// Resize
// ---------------------------------------------------------------------------
function resize() {
  if (!renderer || !camera) return;
  const w = Math.max(1, window.innerWidth), h = Math.max(1, window.innerHeight);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h, false);
  hudDpr = Math.min(window.devicePixelRatio || 1, 2);
  hudW = w; hudH = h;
  if (hudCanvas) {
    hudCanvas.width = Math.round(w * hudDpr);
    hudCanvas.height = Math.round(h * hudDpr);
  }
  clearHudCanvas();
}

// ---------------------------------------------------------------------------
// Main loop
// ---------------------------------------------------------------------------
function frame(ts) {
  requestAnimationFrame(frame);
  if (!lastTs) lastTs = ts;
  let dt = (ts - lastTs) / 1000;
  lastTs = ts;
  if (!isFinite(dt) || dt <= 0) dt = 0.016;
  dt = clamp(dt, 0.0001, 0.05);
  tNow += dt;

  if (state === 'playing') updateGame(dt);
  const playing = state === 'playing';

  // Aircraft idle / frozen animation for non-playing states
  if (state === 'menu' && jet) {
    jet.update(dt, tNow, {
      pitch: Math.sin(tNow * 0.7) * 0.1, roll: Math.sin(tNow * 0.9) * 0.06, yaw: Math.sin(tNow * 0.5) * 0.05,
      throttle: 0.06, ab: 0, gearT: 1, landingLight: true,
    });
    jet.root.updateMatrixWorld(true);
  }

  const focus = jet ? jet.root.position : camera.position;
  updateCamera(dt);
  camera.updateMatrixWorld(true);
  camera.matrixWorldInverse.copy(camera.matrixWorld).invert();

  if (showcaseLight) {
    const menuMode = state === 'menu' || state === 'loading';
    showcaseLight.intensity = menuMode ? 260 : 0;
    if (menuMode) showcaseLight.position.set(SHOWROOM.x + 11, SHOWROOM.y + 9, SHOWROOM.z + 15);
  }

  // World systems
  const lightning = env.update(dt, tNow, camera, focus, playing);
  airfield.update(tNow);
  city.update(tNow, dt);
  ocean.update(camera, dt);
  ocean.updateTerrainMap(focus);
  ocean.material.uniforms.uExposure.value = renderer.toneMappingExposure;

  // Flight effects
  const bufferH = renderer.domElement.height;
  if (playing && jet && flight) {
    const gh = Math.max(groundHeightAt(flight.position.x, flight.position.z), 0);
    effects.updateFlight(dt, jet, camera.position, {
      time: tNow, altitude: Math.max(0, flight.position.y - gh), throttle: flight.throttle,
      ab: flight.ab, speed: flight.speed, damage: flight.damage, gLoad: flight.gLoad, weather: env.weather,
    }, hudW, bufferH, camera.fov);
  } else {
    effects.updateAmbient(dt, camera.position, bufferH, camera.fov);
  }

  // Audio fades out outside of active flight
  if (!playing) {
    audio.update(dt, { active: false, throttle: 0, ab: 0, speed: 0, rain: env.weather.rain || 0, cockpit: false, warning: '' });
  }

  // HUD bitmap overlay
  drawGameHud();

  // Screen overlays: lightning / explosions and G vignette
  flashV = Math.max(0, flashV - dt * 2.4);
  const flashEl = $('flash');
  if (flashEl) flashEl.style.opacity = Math.min(1, Math.max(lightning * 0.55, flashV)).toFixed(3);
  const vig = $('vignette');
  if (vig) {
    let v = 0.42;
    if (playing && flight) {
      v += flight.stall * 0.22 + clamp((flight.gLoad - 6.5) / 5, 0, 1) * 0.16 + (flight.crashed ? 0.25 : 0);
    }
    v = Math.min(0.95, v);
    if (Math.abs(v - lastVignette) > 0.01) { vig.style.opacity = v.toFixed(2); lastVignette = v; }
  }

  // Ocean planar reflection + main scene render
  ocean.renderReflection(renderer, scene, camera);
  renderer.render(scene, camera);
}

// ---------------------------------------------------------------------------
// Entry
// ---------------------------------------------------------------------------
boot().catch((err) => {
  console.error('AEROSTRIKE boot failed:', err);
  showFatal(`Failed to initialize simulator: ${err && err.message ? err.message : err}`);
});
