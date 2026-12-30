// ---------------------------------------------------------------------------
// Flight & destruction simulation: rigid-body flight model, ground contact,
// progressive component damage, debris physics, scenarios, camera direction,
// passenger evacuation and crash-site effects.
// ---------------------------------------------------------------------------
import * as THREE from 'three';
import { AIRCRAFT, SCENARIOS, LANDMARKS, buildManifest, mulberry32 } from './data.js';
import { World, AIRPORT, LAKE } from './world.js';
import { FX } from './particles.js';
import { buildAircraft, setAircraftXray, setCabinLighting, animatePropulsion, resetPropulsion } from './models.js';
import { makeCharacter, choosePhysical } from './characters.js';

const G = 9.81, RHO = 1.225, DEG = Math.PI / 180;
const Y_AXIS = new THREE.Vector3(0, 1, 0);
const SHOW = { x: -58, z: 143, yaw: -Math.PI / 2 + 0.06 };
const _v1 = new THREE.Vector3(), _v2 = new THREE.Vector3(), _v3 = new THREE.Vector3(), _v4 = new THREE.Vector3();
const _va = new THREE.Vector3(), _vb = new THREE.Vector3();
const _local = new THREE.Vector3(), _rw = new THREE.Vector3(), _cp = new THREE.Vector3();
const _pv = new THREE.Vector3(), _imp = new THREE.Vector3(), _tq = new THREE.Vector3();
const _vt = new THREE.Vector3(), _right = new THREE.Vector3();
const _cf = new THREE.Vector3(), _cu = new THREE.Vector3();
const _q1 = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _e1 = new THREE.Euler();
const clamp = THREE.MathUtils.clamp, lerp = THREE.MathUtils.lerp;

export class Simulation {
  constructor(canvas) {
    this.canvas = canvas;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance', stencil: false });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping; this.renderer.toneMappingExposure = 1.04;
    this.renderer.shadowMap.enabled = true; this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(34, 1, 0.25, 16000);
    this.fx = new FX(this.scene);
    this.world = new World(this.scene, this.renderer);
    this.quality = 'high'; this.forcedQuality = false;
    this.mode = 'menu'; this.paused = false; this.inspect = false; this.cameraMode = 'chase';
    this.time = 0; this.flightTime = 0; this.slowmo = 0; this.shake = 0; this.flash = 0;
    this.menuCfg = AIRCRAFT[3]; this.menuModel = null; this.model = null; this.cfg = null; this.scenario = null;
    this.camPos = new THREE.Vector3(); this.camLook = new THREE.Vector3(); this.camUp = new THREE.Vector3(0, 1, 0);
    this.menuPhase = 0; this.camFov = 34; this._snapCam = true;
    this.debris = []; this.chars = []; this.rescue = []; this.avatars = []; this.rings = []; this.effects = [];
    this.manifest = []; this.comp = {}; this.gearComp = []; this.gearDeployVis = 1;
    this.input = { pitch: 0, roll: 0, yaw: 0, throttle: 0, brake: false };
    this.throttle = 0; this.controls = { pitch: 0, roll: 0, yaw: 0, brake: false };
    this.events = { radio: () => {}, results: () => {}, alert: () => {}, flash: () => {}, toast: () => {} };
    this.state = this._blankState();
    this.crashLight = new THREE.PointLight(0xff7a2a, 0, 480, 1.35); this.crashLight.position.set(0, -100, 0); this.scene.add(this.crashLight);
    this.crashSite = new THREE.Vector3(); this.scorch = null; this.crashTimer = 0; this.result = null; this.wreckSeen = false;
    this.waypoints = []; this.waypointIndex = 0;
    this.timers = []; this.flags = {};
    this.touchdownFpm = 0; this.maxG = 1; this.maxSpeedKt = 0; this.peakAlt = 0; this.distanceFlown = 0;
    this.radioQueue = []; this.warnLatch = {};
    this.showcaseClear = false;
    this.buildMenuAircraft(this.menuCfg);
    this.world.setWeather('golden', true);
  }

  _blankState() {
    return {
      pos: new THREE.Vector3(), quat: new THREE.Quaternion(), vel: new THREE.Vector3(), omega: new THREE.Vector3(),
      throttle: 0, gearDown: true, flaps: 0, brakes: false, onGround: true, groundContacts: 0, airspeed: 0, alpha: 0,
      gForce: 1, liftY: 0, stalled: false, thrustTotal: 0, thrustFrac: 0, rollAngle: 0, pitchAngle: 0, heading: 90,
      wingLoad: 0, damageFxTimer: 0, sparkTimer: 0, subStepAcc: 0, flightTime: 0, wasAir: false, engineFailQueue: [],
      overstress: 0, stressWarn: 0, waterContact: false, groundType: 'paved', yawRate: 0, pitchRate: 0,
      groundSpeed: 0, agl: 0, bank: 0, pitch: 0
    };
  }

  // =========================================================================
  // Renderer / viewport
  // =========================================================================
  setQuality(q) {
    this.quality = q; this.forcedQuality = true;
    const dpr = window.devicePixelRatio || 1;
    const cap = q === 'high' ? 1.75 : q === 'medium' ? 1.2 : 0.8;
    this.renderer.setPixelRatio(Math.min(dpr, cap));
    this.renderer.shadowMap.enabled = q !== 'low';
    if (this._vw && this._vh) this.resize(this._vw, this._vh);
  }
  resize(w, h) {
    this._vw = w; this._vh = h;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h; this.camera.updateProjectionMatrix();
    this.fx.setViewport(h * this.renderer.getPixelRatio(), this.camera.fov);
  }

  // =========================================================================
  // Menu / hangar configuration
  // =========================================================================
  _disposeModel(model) {
    if (!model) return;
    this.scene.remove(model.root);
    model.root.traverse(o => { if (o.geometry) o.geometry.dispose(); });
    // dispose unique materials (textures are cached and shared across rebuilds)
    const mats = new Set();
    model.root.traverse(o => { if (o.material) { if (Array.isArray(o.material)) o.material.forEach(m => mats.add(m)); else mats.add(o.material); } });
    mats.forEach(m => { if (m.map && m.map.isCanvasTexture) { /* keep cached livery textures */ } m.dispose(); });
  }

  buildMenuAircraft(cfg) {
    if (this.menuModel) { this._disposeModel(this.menuModel); this.menuModel = null; }
    this.menuCfg = cfg;
    const m = buildAircraft(cfg); resetPropulsion(m);
    const gy = this.world.groundHeight(SHOW.x, SHOW.z);
    m.root.position.set(SHOW.x, gy + cfg.gear.height + 0.01, SHOW.z);
    m.root.rotation.set(0, SHOW.yaw, 0); m.root.updateMatrixWorld(true);
    this.scene.add(m.root); this.menuModel = m; this._snapCam = true;
  }

  updateMenuCamera(dt) {
    const cfg = this.menuCfg, m = this.menuModel; if (!m) return;
    this.menuPhase += dt;
    const t = this.time;
    const dist = Math.max(34, cfg.cameraDist * 1.22 + 12);
    const sway = Math.sin(t * 0.055) * 0.055;
    const local = new THREE.Vector3(-dist * (0.34 + sway), dist * 0.085 + cfg.radius * 0.55 + 1.4, -dist * 0.92);
    local.applyAxisAngle(Y_AXIS, SHOW.yaw);
    const target = new THREE.Vector3(SHOW.x, m.root.position.y + cfg.radius * 0.35 + cfg.gear.height * 0.25, SHOW.z);
    const desiredPos = target.clone().add(local);
    // aim slightly to the camera's left so the aircraft sits right of centre, clear of the hero copy
    const flatDir = target.clone().sub(desiredPos); flatDir.y = 0; flatDir.normalize();
    const camRight = new THREE.Vector3().crossVectors(flatDir, Y_AXIS).normalize();
    const desiredLook = target.clone().addScaledVector(camRight, -dist * 0.075).add(new THREE.Vector3(0, cfg.radius * 0.2 + 0.6, 0));
    if (this._snapCam) { this.camPos.copy(desiredPos); this.camLook.copy(desiredLook); this._snapCam = false; }
    else {
      const k = 1 - Math.exp(-dt * 2.6);
      this.camPos.lerp(desiredPos, k); this.camLook.lerp(desiredLook, k);
    }
    const camFloor = this.world.groundHeight(desiredPos.x, desiredPos.z) + 2.5;
    if (this.camPos.y < camFloor) this.camPos.y = camFloor;
    this.camFov = 33; this._applyCamera();
    // gentle engine/prop idle on display aircraft
    animatePropulsion(m, 0.07, dt);
    m.root.position.y = this.world.groundHeight(SHOW.x, SHOW.z) + 0.01 + cfg.gear.height;
  }

  _applyCamera() {
    if (Math.abs(this.camera.fov - this.camFov) > 0.01) { this.camera.fov = this.camFov; this.camera.updateProjectionMatrix(); this.fx.setViewport(this._vh * this.renderer.getPixelRatio(), this.camFov); }
    this.camera.position.copy(this.camPos);
    let up = Y_AXIS;
    if (this.mode === 'flight' && !this.inspect) up = this.camUp;
    if (this.mode !== 'menu' && this.shake > 0.001) {
      const s = this.shake;
      this.camera.position.x += (Math.random() - 0.5) * s; this.camera.position.y += (Math.random() - 0.5) * s; this.camera.position.z += (Math.random() - 0.5) * s;
    }
    this.camera.up.copy(up);
    this.camera.lookAt(this.camLook);
  }

  // =========================================================================
  // Scenario setup
  // =========================================================================
  startScenario(cfg, scenarioId) {
    this._clearRun();
    this.cfg = cfg; this.scenario = SCENARIOS.find(s => s.id === scenarioId) || SCENARIOS[0];
    this.world.setWeather(this.scenario.id === 'storm' ? 'storm' : 'golden', true);
    this.scene.fog.density = this.scene.fog.density; // updated by atmosphere below
    this.model = buildAircraft(cfg); resetPropulsion(this.model); this.scene.add(this.model.root);
    this.comp = {}; this.comp.fuselage = this.model.core; this.comp.cockpit = this.model.cockpit;
    for (const c of this.model.components) { this.comp[c.id] = c; c.health = c.maxHealth; c.attached = true; }
    this.gearComp = this.model.gearContacts.map(() => ({ pen: 0 }));
    this.gearDeployVis = 1; this.model.gearDeploy = 1; this.model.gearGroup.scale.y = 1; this.model.gearGroup.visible = true;
    this.manifest = buildManifest(cfg); this.avatars = []; this.manifestById = new Map(this.manifest.map(p => [p.id, p]));
    this.state = this._blankState(); this.result = null; this.crashSite.set(0, 0, 0); this.crashTimer = 0; this.wreckSeen = false;
    this.inspect = false; this.cameraMode = 'chase'; this.paused = false;
    this.time = 0; this.flightTime = 0; this.slowmo = 0; this.shake = 0; this.flash = 0; this.maxG = 1; this.maxSpeedKt = 0; this.peakAlt = 0; this.distanceFlown = 0; this.touchdownFpm = 0;
    this.timers = []; this.flags = {}; this.radioQueue = []; this.waypoints = []; this.waypointIndex = 0;
    this.warnLatch = {}; this.propSpin = 0;
    this.fx.clear(); if (this.scorch) { this.scene.remove(this.scorch); this.scorch = null; }
    this.crashLight.intensity = 0;
    this.mode = 'flight'; this._snapCam = true;
    this._setupScenarioStart();
    this.input.throttle = this.throttle; this.input.pitch = 0; this.input.roll = 0; this.input.yaw = 0; this.input.brake = false;
    this.controls = { pitch: 0, roll: 0, yaw: 0, brake: false };
    this._acc = 0; this.warnings = [];
    this._updateAttachedModel();
    this.model.root.position.copy(this.state.pos); this.model.root.quaternion.copy(this.state.quat);
    this._snapFlightCamera();
    this._buildSeatedAvatars();
    this._bumpTimers(0.01);
  }

  _clearRun() {
    if (this.model) { this._disposeModel(this.model); this.model = null; }
    for (const d of this.debris) { this.scene.remove(d.mesh); d.mesh.traverse?.(o => { if (o.geometry) o.geometry.dispose(); }); }
    this.debris = [];
    for (const c of [...this.chars, ...this.rescue]) this.scene.remove(c.group);
    this.chars = []; this.rescue = [];
    for (const a of this.avatars) this.scene.remove(a.group); this.avatars = [];
    for (const r of this.rings) this.scene.remove(r.mesh); this.rings = [];
    for (const e of this.effects) { this.scene.remove(e.mesh); }
    this.effects = [];
    if (this.scorch) { this.scene.remove(this.scorch); this.scorch.geometry.dispose(); this.scorch.material.map?.dispose(); this.scorch.material.dispose(); this.scorch = null; }
    if (this.raft) { this.scene.remove(this.raft); this.raft = null; }
    this.crashLight.intensity = 0;
    this.fx.clear(); this.manifest = []; this.pendingResult = null; this.resultsShown = false;
    this.warnings = [];
  }

  _setupScenarioStart() {
    const s = this.state, c = this.cfg, id = this.scenario.id;
    const gy = this.world.groundHeight(-460, 0);
    const placeRunway = () => {
      const pitch = c.gear.type === 'taildragger' ? (c.gear.spawnPitch || 0.13) : 0;
      s.pos.set(-462, gy + c.gear.height * Math.cos(pitch) + (c.gear.mainZ || 0) * Math.sin(pitch) + 0.02, 0);
      s.quat.setFromEuler(new THREE.Euler(pitch, -Math.PI / 2, 0, 'YXZ'));
      s.vel.set(0, 0, 0); s.omega.set(0, 0, 0); s.throttle = 0; s.gearDown = true; s.flaps = 0; s.onGround = true;
    };
    const airborne = (x, z, alt, yaw, speedMul, throttle, gearDown, flaps) => {
      s.pos.set(x, alt, z); s.quat.setFromEuler(new THREE.Euler(0, yaw, 0, 'YXZ'));
      s.vel.set(-Math.sin(yaw), 0, -Math.cos(yaw)).multiplyScalar(c.stallSpeed * speedMul);
      s.omega.set(0, 0, 0); s.throttle = throttle; s.gearDown = gearDown; s.flaps = flaps; s.onGround = false; s.wasAir = true;
      this.gearDeployVis = gearDown ? 1 : 0; this.model.gearDeploy = this.gearDeployVis;
    };
    this.throttle = 0;
    if (id === 'free') {
      placeRunway(); this.flags.freeStarted = false;
      const radii = [40, 44, 42, 40, 46];
      LANDMARKS.forEach((l, i) => {
        const radius = Math.max(l.radius, c.wing.span * 0.82);
        const gy2 = Math.max(this.world.groundHeight(l.x, l.z), 0);
        const y = gy2 + l.h + (c.wing.span > 30 ? 40 : 26);
        this._addRing(new THREE.Vector3(l.x, y, l.z), radius, i, l.name);
      });
    } else if (id === 'engine') {
      const stall = c.stallSpeed;
      airborne(-1250, 30, 28 + 235 + stall * 1.15, -Math.PI / 2, 1.38, 0.55, false, 1);
      this.throttle = 0.55;
      this._after(0.9, () => {
        const left = this.model.engines.filter(e => e.side < 0); const targets = left.length ? left : [this.model.engines[0]];
        targets.forEach(e => this.failEngine(e.index, { silent: true }));
        this.radio('MAYDAY, MAYDAY, MAYDAY. Engine failure — we are gliding toward Runway 09.', 'CABIN PA', 'danger');
        this.audio?.explosion(0.5);
      });
      this._after(10.5, () => {
        const alive = this.model.engines.filter(e => e.alive);
        if (alive.length > 1) { alive.forEach(e => this.failEngine(e.index, { silent: true })); this.radio('Second engine just flamed out. We are a glider now. Brace for impact.', 'CABIN PA', 'danger'); }
      });
    } else if (id === 'approach') {
      const stall = c.stallSpeed, speed = stall * 1.38, dist = clamp(speed * 19, 620, 1950);
      const alt = 28 + dist * 0.052 + 20 + c.radius;
      airborne(-dist, -9, alt, -Math.PI / 2, 1.38, 0.3, true, 2);
      this.throttle = 0.3;
      s.vel.y = -speed * 0.052;
      this.touchdownGate = { fpm: 400, onRunway: true };
      this._after(0.6, () => this.radio('Meridian Tower, on final Runway 09, crosswind is gusting. Cleared to land.', 'TOWER', 'info'));
    } else if (id === 'storm') {
      aerial: {
        const stall = c.stallSpeed;
        // Extra entry speed and power to offset the strong tailwind so the
        // squall is challenging without stalling the instant it begins.
        airborne(-980, 330, 460, -Math.PI / 2 + 0.19, 2.08, 0.85, false, 0);
        this.throttle = 0.85;
        this._after(0.8, () => this.radio('Meridian Tower: severe squall line over the field. Extreme turbulence reported. Good luck.', 'TOWER', 'warn'));
      }
    } else if (id === 'stress') {
      const stall = c.stallSpeed;
      airborne(-780, 250, 520, -Math.PI / 2, 2.05, 1.0, false, 0);
      this.throttle = 1.0;
      this.flags.stress = true;
      this._after(0.8, () => this.radio('Test control: corridor is clear. Pull back hard and hold it — let us see where the wing gives up.', 'TEST CTL', 'warn'));
    } else if (id === 'ditch') {
      const stall = c.stallSpeed;
      airborne(-820, 248, 88 + stall * 2.35, Math.PI / 2, 1.25, 0.2, false, 2);
      this.throttle = 0.2;
      this._after(0.5, () => {
        this.model.engines.forEach(e => this.failEngine(e.index, { silent: true }));
        this.radio('Both engines out! We are over the bay. Keep her level — we are ditching!', 'CABIN PA', 'danger');
      });
      this._after(2.2, () => this.radio('Brace, brace, brace! Heads down, stay down!', 'CABIN PA', 'danger'));
    }
    // weather parameters
    const w = this.scenario.id === 'storm' ? { x: 15, z: 7, gust: 8, turb: 1.0 } :
      this.scenario.id === 'approach' ? { x: 0.5, z: -10.5, gust: 6.5, turb: 0.42 } :
      this.scenario.id === 'engine' || this.scenario.id === 'ditch' ? { x: 3.4, z: 1.5, gust: 2.5, turb: 0.15 } :
      { x: 3.0, z: 2.0, gust: 1.8, turb: 0.16 };
    this.wind = w;
    s.wind = new THREE.Vector3(w.x, 0, w.z);
  }

  _addRing(pos, radius, index, name) {
    const geo = new THREE.TorusGeometry(radius, Math.max(0.8, radius * 0.035), 8, 48);
    const mat = new THREE.MeshBasicMaterial({ color: 0x6fe4ff, transparent: true, opacity: 0.0, side: THREE.DoubleSide, depthWrite: false });
    const mesh = new THREE.Mesh(geo, mat); mesh.position.copy(pos); mesh.visible = false; this.scene.add(mesh);
    // clean gate orientation: upright hoop facing the likely approach direction
    mesh.rotation.y = -Math.PI / 2 + (index % 2 ? 0.4 : -0.2);
    this.rings.push({ mesh, pos, radius, index, name, passed: false });
  }

  _after(delay, fn) { this.timers.push({ t: delay, fn, done: false }); }
  _bumpTimers(dt) {
    for (const tm of this.timers) {
      if (tm.done) continue; tm.t -= dt;
      if (tm.t <= 0 && this.mode === 'flight') { tm.done = true; tm.fn(); }
    }
  }

  radio(text, speaker = 'CABIN PA', tone = 'info') { this.events.radio({ text, speaker, tone }); }

  // =========================================================================
  // Passenger avatars in the cabin (X-ray cutaway)
  // =========================================================================
  _buildSeatedAvatars() {
    const rows = this.cfg.seats.rows, letters = this.cfg.seats.letters, cols = letters.length;
    if (!rows || !cols) return;
    const rng = mulberry32(this.cfg.id.length * 991 + 7);
    const choose = choosePhysical(this.manifest, Math.min(10, this.manifest.length), rng);
    const l = this.cfg.length, R = this.cfg.radius;
    const cabinLen = Math.min(l * 0.58, rows * 1.25 + 1.2), cabinZ = -l * 0.08 + cabinLen * 0.12;
    const deckY = -R * 0.34;
    const pitch = Math.min(1.18, (cabinLen * 0.86) / Math.max(rows, 1)), spacing = (R * 1.12) / Math.max(cols, 1);
    const added = new Set();
    choose.forEach((mi) => {
      const p = this.manifest[mi]; if (p.row < 1 || p.row > rows) return;
      const col = Math.min(cols - 1, p.col);
      const kind = p.kind === 'crew' ? 'flightcrew' : 'passenger';
      const ch = makeCharacter(kind, rng, { scale: 0.78 + rng() * 0.1 });
      let px = (col - (cols - 1) / 2) * spacing + (cols > 4 && col >= cols / 2 ? spacing * 0.22 : 0) - (cols > 4 ? spacing * 0.11 : 0);
      const pz = cabinZ - cabinLen * 0.42 + pitch * (p.row - 1 + 0.6);
      ch.sitAt(px, deckY + 0.56, pz, 0); // facing -Z (forward)
      ch.manifestId = p.id; p.active = true; added.add(p.id);
      ch.baseSeat = { x: px, y: deckY + 0.56, z: pz };
      this.model.interiorGroup.add(ch.group); this.avatars.push(ch);
    });
    // pilots in the cockpit for the X-ray view
    for (const side of [-1, 1]) {
      if (this.avatars.filter(a => a.kind === 'pilot' || a.kind === 'flightcrew').length >= 2) break;
      const ch = makeCharacter('pilot', rng, { scale: 0.8 });
      ch.sitAt(side * R * 0.3, R * 0.06 + 0.55, -l * 0.235, 0);
      this.model.interiorGroup.add(ch.group); this.avatars.push(ch);
    }
  }

  // =========================================================================
  // Cameras
  // =========================================================================
  _chaseTargets(outPos, outLook, outUp) {
    const s = this.state, c = this.cfg;
    const q = s.quat, R = c.radius, L = c.length, dist = c.cameraDist;
    // Dedicated temps: callers pass _v1/_v2/_v3 as outPos/outLook/outUp.
    const fwd = _cf.set(0, 0, -1).applyQuaternion(q);
    const up = _cu.set(0, 1, 0).applyQuaternion(q);
    const speedFrac = clamp(s.airspeed / (c.stallSpeed * 3.2), 0, 1.2);
    if (this.inspect) {
      // X-ray inspection orbit, slightly above and to the side
      const ang = this.time * 0.35 + 0.9;
      const rad = Math.max(R * 3.4, dist * 0.62) + L * 0.12;
      outPos.set(s.pos.x + Math.cos(ang) * rad, s.pos.y + R * 1.25 + rad * 0.26, s.pos.z + Math.sin(ang) * rad);
      outLook.copy(s.pos).addScaledVector(up, R * 0.1);
      outUp.copy(Y_AXIS); return 38;
    }
    if (this.cameraMode === 'cockpit') {
      outPos.copy(s.pos).addScaledVector(q ? _v3.set(0, R * 0.56 + 0.2, -L * 0.145).applyQuaternion(q) : Y_AXIS);
      outPos.addScaledVector(fwd, 0.15);
      outLook.copy(outPos).addScaledVector(fwd, 200).addScaledVector(up, R * 0.3);
      outUp.copy(up).lerp(Y_AXIS, 0.55).normalize(); return 66;
    }
    if (this.cameraMode === 'wing') {
      outPos.set(R * 2.6 + c.wing.span * 0.13, R * 0.9 + 1.0, dist * 0.62).applyQuaternion(q).add(s.pos);
      outLook.copy(s.pos).addScaledVector(fwd, dist * 0.42).addScaledVector(up, R * 0.35);
      outUp.copy(Y_AXIS).lerp(up, 0.22).normalize(); return 57;
    }
    // classic chase camera
    const far = dist * (1 + speedFrac * 0.1);
    outPos.set(0, R * 1.55 + 0.8 + far * 0.15, far).applyQuaternion(q).add(s.pos);
    // Keep the camera above the aircraft even in steep climbs (the offset
    // rotates with pitch, which would otherwise swing it underneath).
    outPos.y = Math.max(outPos.y, s.pos.y + R * 1.2 + far * 0.1);
    outLook.copy(s.pos).addScaledVector(fwd, far * 0.5).addScaledVector(up, R * 0.45 + 0.4);
    outUp.copy(Y_AXIS).lerp(up, 0.27 + speedFrac * 0.08).normalize(); return 54 + speedFrac * 7;
  }

  _snapFlightCamera() {
    const p = new THREE.Vector3(), l = new THREE.Vector3(), u = new THREE.Vector3(0, 1, 0);
    const fov = this._chaseTargets(p, l, u);
    this.camPos.copy(p); this.camLook.copy(l); this.camUp.copy(u); this.camFov = fov; this._snapCam = false;
  }

  _updateFlightCamera(dt) {
    let p = _v1, l = _v2, u = _v3;
    let fov = 54, k = 5.5, lk = 7;
    if (this.mode === 'crashed') {
      const c = this.cfg, core = this.debris.find(d => d.isCore);
      const focus = core ? core.mesh.position : this.crashSite;
      const dist = Math.max(34, c.cameraDist * 0.85 + c.radius * 5.5);
      const ang = (this.crashOrbitBase ?? 0) + this.crashTimer * 0.19;
      p.set(focus.x + Math.cos(ang) * dist, focus.y + dist * 0.27 + c.radius * 1.6 + 3, focus.z + Math.sin(ang) * dist);
      l.copy(focus).add(_v4.set(0, c.radius * 0.5 + 1, 0));
      u.copy(Y_AXIS); fov = 48; k = 1.8; lk = 2.8;
    } else if (this.mode === 'landed' || this.mode === 'ditched') {
      p = new THREE.Vector3(); l = new THREE.Vector3(); u = new THREE.Vector3();
      fov = this._chaseTargets(p, l, u);
      if (this.inspect) { k = 3.5; lk = 4.5; } else { k = 1.6; lk = 2.4; }
      if (!this.inspect && this._orbitLanding) {
        const dist = Math.max(32, this.cfg.cameraDist * 0.95);
        p.set(this.state.pos.x + Math.cos(this.time * 0.18) * dist, this.state.pos.y + dist * 0.3 + 4, this.state.pos.z + Math.sin(this.time * 0.18) * dist);
        l.copy(this.state.pos).add(_v4.set(0, this.cfg.radius * 0.4 + 1, 0)); u.copy(Y_AXIS); fov = 46;
      }
    } else {
      const r = this._chaseTargets(p, l, u); fov = r;
      k = this.inspect ? 3.4 : this._snapCam ? 999 : this.cameraMode === 'cockpit' ? 14 : 5.8;
      lk = this.inspect ? 4.5 : this._snapCam ? 999 : this.cameraMode === 'cockpit' ? 16 : 8;
    }
    if (this._snapCam || k > 500) { this.camPos.copy(p); this.camLook.copy(l); this.camUp.copy(u); this._snapCam = false; }
    else {
      this.camPos.lerp(p, 1 - Math.exp(-dt * k)); this.camLook.lerp(l, 1 - Math.exp(-dt * lk));
      this.camUp.lerp(u, 1 - Math.exp(-dt * 4)).normalize();
    }
    this.camFov += (fov - this.camFov) * Math.min(1, dt * 3.2);
    // keep the lens above terrain
    const minY = this.world.groundHeight(this.camPos.x, this.camPos.z) + (this.mode === 'crashed' ? 1.6 : 1.2);
    if (this.camPos.y < minY) this.camPos.y = minY;
    if (this.shake > 0) this.shake = Math.max(0, this.shake - dt * (1.6 + this.shake * 1.2));
    this._applyCamera();
  }

  setInspect(on) {
    if (this.mode !== 'flight' && this.mode !== 'landed' && this.mode !== 'ditched') return false;
    this.inspect = !!on;
    if (this.model) {
      setAircraftXray(this.model, this.inspect);
      setCabinLighting(this.model, this.flags.emergencyLight ? '#ff5a4a' : '#ffe2b4', this.inspect ? 2.0 : 0.0);
    }
    return this.inspect;
  }
  toggleCamera() {
    const modes = ['chase', 'wing', 'cockpit'];
    this.cameraMode = modes[(modes.indexOf(this.cameraMode) + 1) % modes.length];
    return this.cameraMode;
  }
  toggleGear() {
    if (this.mode !== 'flight') return this.state.gearDown;
    if (!this.cfg.gear.retract) { this.events.toast?.('Fixed gear — cannot retract'); return this.state.gearDown; }
    if (!this.comp.gear.attached) return false;
    this.state.gearDown = !this.state.gearDown;
    this.audio?.click();
    this.radio(this.state.gearDown ? 'Gear down.' : 'Gear up.', 'COCKPIT', 'info');
    return this.state.gearDown;
  }
  toggleFlaps() {
    if (this.mode !== 'flight') return this.state.flaps;
    this.state.flaps = (this.state.flaps + 1) % 3; this.audio?.click();
    this.radio(this.state.flaps === 0 ? 'Flaps up.' : this.state.flaps === 1 ? 'Flaps 1.' : 'Flaps full.', 'COCKPIT', 'info');
    return this.state.flaps;
  }

  _updateAttachedModel() {
    if (!this.model) return;
    this.model.core.attached = true;
    setAircraftXray(this.model, false); this.inspect = false;
    this.model.interiorGroup.visible = false;
    for (const m of this.model.crackMeshes) m.visible = false;
    this._buildHardPoints();
    const c = this.cfg, m = c.mass, span = c.wing.span, H = 2 * c.radius;
    this.inertia = {
      x: m * (span * span + H * H) / 12 * 0.92,
      y: m * (c.length * c.length + span * span) / 12 * 0.92,
      z: m * (c.length * c.length + H * H) / 12 * 0.92
    };
    this.invI = { x: 1 / this.inertia.x, y: 1 / this.inertia.y, z: 1 / this.inertia.z };
    this.wingArea = 2 * m * G / (RHO * c.stallSpeed * c.stallSpeed * c.CLmax);
    this.stressLimit = c.gLimit;
  }

  _buildHardPoints() {
    const c = this.cfg, L = c.length, R = c.radius, W = c.wing, M = this.model, T = c.tail;
    const pts = [];
    const add = (x, y, z, comp, name) => pts.push({ local: new THREE.Vector3(x, y, z), comp, name, cd: 0 });
    add(0, -R * 0.15, -L / 2 + 0.15, 'fuselage', 'Nose');
    add(0, -R * 0.98, -L * 0.1, 'fuselage', 'Forward Belly');
    add(0, -R * 0.96, L * 0.2, 'fuselage', 'Aft Belly');
    const tailY = M.tailShiftAt(L / 2 - 0.3);
    add(0, tailY - R * 0.1, L / 2 - 0.35, 'tailStab', 'Tail Cone');
    const di = Math.tan(W.dihedral * DEG), sw = Math.tan(W.sweep * DEG);
    for (const side of [-1, 1]) {
      const id = side < 0 ? 'wingL' : 'wingR';
      for (const frac of [0.52, 0.93]) {
        const x = side * W.span * 0.5 * frac;
        add(x, W.y + di * W.span * 0.5 * frac, W.z - sw * W.span * 0.5 * frac + THREE.MathUtils.lerp(W.rootChord, W.tipChord, frac) * 0.05, id, frac < 0.8 ? 'Wing' : 'Wingtip');
      }
    }
    // vertical fin tip
    const finZ = L / 2 - T.finRoot * 1.06;
    add(0, M.tailShiftAt(finZ) + R * 0.82 + T.finHeight * 0.92, finZ - Math.tan(T.finSweep * DEG) * T.finHeight * 0.9, 'tailFin', 'Fin');
    for (const e of M.engines) add(e.x, e.y - e.radius * 0.85, e.z, `engine${e.index}`, 'Engine');
    this.hardPoints = pts;
  }

  // =========================================================================
  // Flight model
  // =========================================================================
  _readControls(dt) {
    const inp = this.input, ctl = this.controls;
    const k = Math.min(1, dt * 10);
    ctl.pitch += (clamp(inp.pitch, -1, 1) - ctl.pitch) * k;
    ctl.roll += (clamp(inp.roll, -1, 1) - ctl.roll) * k;
    ctl.yaw += (clamp(inp.yaw, -1, 1) - ctl.yaw) * k;
    ctl.brake = !!inp.brake;
    const target = clamp(inp.throttle, 0, 1);
    if (this.mode !== 'crashed' && this.mode !== 'landed' && this.mode !== 'ditched') {
      const rate = target > this.throttle ? 0.8 : 1.35;
      const d = target - this.throttle;
      this.throttle += Math.sign(d) * Math.min(Math.abs(d), rate * dt);
    }
    this.state.throttle = this.throttle; this.state.brakes = ctl.brake;
  }

  _wingLiftFactor(id) {
    const w = this.comp[id]; if (!w || !w.attached) return 0;
    const h = w.health / w.maxHealth;
    return 0.45 + 0.55 * h;
  }

  _physicsStep(dt) {
    const s = this.state, c = this.cfg, m = c.mass, ctl = this.controls;
    if (this.mode !== 'flight') return;
    const t = this.time;
    // ---- wind, gusts and turbulence -----------------------------------------
    const w = this.wind;
    const turb = w.turb * (1 + Math.min(1.5, s.overstress * 0.8));
    let wx = w.x, wz = w.z, wy = 0;
    if (turb > 0.001) {
      wx += (Math.sin(t * 1.63 + 1.2) + Math.sin(t * 0.47 + 0.3) * 1.4) * w.gust * turb * 0.55;
      wz += (Math.cos(t * 1.31) + Math.cos(t * 0.39 + 2.1) * 1.4) * w.gust * turb * 0.55;
      wy += Math.sin(t * 2.05 + 4) * w.gust * turb * 0.35;
    }
    const va = _va.copy(s.vel); va.x -= wx; va.y -= wy; va.z -= wz;
    const v = va.length();
    const qInv = _q1.copy(s.quat).invert();
    const vb = _vb.copy(va).applyQuaternion(qInv);
    const fwd = _v3.set(0, 0, -1).applyQuaternion(s.quat);
    const up = new THREE.Vector3(0, 1, 0).applyQuaternion(s.quat);
    const right = new THREE.Vector3(1, 0, 0).applyQuaternion(s.quat);
    const u = -vb.z;
    const alpha = v > 0.6 ? clamp(Math.atan2(-vb.y, Math.max(0.2, Math.abs(u))), -1.1, 1.1) : 0;
    const beta = v > 0.6 ? clamp(Math.atan2(vb.x, Math.max(0.2, Math.abs(u))), -1.2, 1.2) : 0;

    // ---- lift -----------------------------------------------------------------
    const wingL = this.comp.wingL.attached, wingR = this.comp.wingR.attached;
    const fL = this._wingLiftFactor('wingL'), fR = this._wingLiftFactor('wingR');
    const liftFactor = 0.5 * (fL + fR);
    const flaps = s.flaps | 0;
    const clFlap = flaps * 0.2;
    const aStall = 0.285;
    const absA = Math.abs(alpha), sgnA = alpha >= 0 ? 1 : -1;
    const clPeak = c.CLmax + clFlap;
    let cl;
    if (absA <= aStall) cl = (alpha / aStall) * clPeak;
    else cl = sgnA * clPeak * (0.68 + 0.32 * Math.exp(-(absA - aStall) * 1.5));
    const qDyn = 0.5 * RHO * v * v;
    const S = this.wingArea;
    let lift = qDyn * S * cl * liftFactor;
    if (!this.comp.tailStab.attached) lift *= 0.55; // stabiliser gone: nose-heavy tumble
    const stalled = absA > aStall || (u < c.stallSpeed * 1.03 && !s.onGround);
    if (stalled) lift *= 0.86;
    s.stalled = stalled && !s.onGround; s.alpha = alpha;
    const liftDir = _v4.copy(right).cross(va).normalize();
    const liftL = lift * 0.5 * fL * 2 * (wingL ? 1 : 0), liftR = lift * 0.5 * fR * 2 * (wingR ? 1 : 0);

    // ---- drag & side force ------------------------------------------------------
    const AR = (c.wing.span * c.wing.span) / S;
    const gearDownNow = s.gearDown && this.comp.gear.attached;
    let cd = c.CD0 + (cl * cl) / (Math.PI * AR * 0.82) + flaps * 0.02 + (gearDownNow ? 0.017 : 0);
    if (stalled) cd += 0.14;
    cd += Math.abs(beta) * 0.14;
    if (this.model.engines.some(e => !e.alive)) cd += 0.012; // windmilling dead engines
    if (!wingL || !wingR) cd += 0.05;
    const drag = qDyn * S * cd;
    const side = -qDyn * S * 1.15 * beta * (this.comp.tailFin.attached ? 1 : 0.4);

    // ---- thrust -----------------------------------------------------------------
    const alive = [];
    let thrust = 0, yawTorque = 0, rollTorque = 0;
    const perEngine = this.model.engines.length ? c.maxThrust / this.model.engines.length : 0;
    // Thrust is scaled up so every aircraft can get airborne inside the
    // 1,080 m coastal runway (real airliners need 2.5–3 km at MTOW). Heavy
    // jets get a little extra so their long takeoff rolls still fit.
    const THRUST_SCALE = c.mass > 60000 ? 2.0 : 1.5;
    for (const e of this.model.engines) {
      if (!e.alive) continue;
      const comp = this.comp[`engine${e.index}`];
      const eff = comp ? clamp(comp.health / 60, 0.25, 1) : 1;
      const te = perEngine * this.throttle * eff * THRUST_SCALE;
      alive.push(te); thrust += te;
      yawTorque += e.x * te;
      rollTorque += -e.y * te;
    }
    s.thrustTotal = thrust; s.thrustFrac = c.maxThrust > 0 ? thrust / c.maxThrust : 0;
    s.airspeed = v; s.groundSpeed = Math.hypot(s.vel.x, s.vel.z);

    // ---- aerodynamic force & load factor -----------------------------------------
    _v1.set(0, 0, 0);
    _v1.addScaledVector(liftDir, lift);
    if (v > 0.01) _v1.addScaledVector(va, -drag / v);
    _v1.addScaledVector(right, side);
    _v1.addScaledVector(fwd, thrust);
    const gForce = _v1.dot(up) / (m * G);
    s.gForce += (gForce - s.gForce) * Math.min(1, dt * 8);
    s.liftY = lift * liftDir.y;

    const acc = _v2.copy(_v1).multiplyScalar(1 / m); acc.y -= G;
    // ground effect cushion
    const ghNow = this.world.groundHeight(s.pos.x, s.pos.z);
    const height = s.pos.y - ghNow;
    if (height > 0 && height < c.wing.span * 0.55 && !s.onGround) {
      const ge = 1 - height / (c.wing.span * 0.55);
      acc.y += G * 0.12 * ge * ge * Math.min(1, lift / (m * G));
    }
    s.vel.addScaledVector(acc, dt);

    // ---- angular dynamics ---------------------------------------------------------
    const auth = clamp((u * u) / Math.pow(c.stallSpeed * 1.62, 2), 0, 1.55) * (stalled ? 0.42 : 1);
    const tailStab = this.comp.tailStab.attached, tailFin = this.comp.tailFin.attached;
    const elevAuth = tailStab ? 1 : 0.12, rudAuth = tailFin ? 1 : 0.1;
    const om = s.omega;
    let pa = ctl.pitch * c.pitchRate * 2.0 * auth * elevAuth;
    let ra = -ctl.roll * c.rollRate * 2.5 * auth * (wingL || wingR ? 1 : 0.05);
    let ya = -ctl.yaw * c.yawRate * 1.9 * auth * rudAuth;

    // damping
    pa -= om.x * (1.7 + 1.9 * Math.min(1.2, qDyn / Math.max(1, m * 0.8)));
    ra -= om.z * 2.1;
    ya -= om.y * 1.75;

    // static stability
    const qFactor = clamp(qDyn / Math.max(1, m * G / Math.max(1, c.wing.span) * 2.5), 0, 1.4);
    pa -= (alpha - (s.onGround ? 0 : 0.03)) * 2.2 * qFactor * elevAuth;
    ya -= beta * 2.0 * qFactor * rudAuth;
    ra += beta * 0.85 * qFactor;
    // asymmetric wing lift rolls the aircraft toward the damaged / missing side
    const asym = (liftR - liftL) / (m * G);
    ra += asym * 5.2;
    if (!wingL && wingR) { pa += (ctl.pitch) * 0.2; ra -= (1 - Math.min(1, v / 80)) * 0.5; }
    if (!wingR && wingL) { pa += (ctl.pitch) * 0.2; ra += (1 - Math.min(1, v / 80)) * 0.5; }
    // thrust asymmetry
    const invIy = this.invI ? this.invI.y : 1 / 50000;
    ya += yawTorque * invIy * 1.0;
    ra += rollTorque * (this.invI ? this.invI.z : 1 / 20000) * 0.6;

    // nose drop / wing drop at the stall
    if (stalled) {
      pa -= clamp(alpha, 0, 1) * 0.9 + 0.25;
      ra += Math.sin(this.time * 3.1 + 1.4) * 0.55 * (0.4 + Math.min(1, Math.abs(alpha - aStall) * 4));
    }
    // turbulence bumps
    if (turb > 0.05) {
      const tb = turb * (0.25 + 0.5 * clamp((v - c.stallSpeed) / (c.stallSpeed * 2), 0.2, 1.2));
      pa += (Math.sin(t * 2.3 + 0.7) + Math.sin(t * 5.1) * 0.5) * tb * 0.5;
      ra += (Math.cos(t * 2.7) + Math.sin(t * 4.3 + 1) * 0.5) * tb * 0.65;
      ya += Math.sin(t * 1.9 + 2.2) * tb * 0.35;
    }
    // ground steering (nosewheel) + wheel damping
    if (s.onGround) {
      const gs = s.groundSpeed;
      ya += -ctl.yaw * Math.min(1, gs / 12) * 1.5 * (gs > 1 ? 1 : 0);
      pa -= om.x * 2.5; ra -= om.z * 3.5; ya -= om.y * 2.5;
      // keep wings level & tail/nose settle on the gear
      const bank = Math.atan2(right.y, up.y);
      ra -= bank * 2.4; pa -= Math.atan2(fwd.y, Math.max(0.2, Math.hypot(fwd.x, fwd.z))) * 1.6;
      if (s.brakes) { /* applied in contact friction */ }
    }
    om.x += pa * dt; om.y += ya * dt; om.z += ra * dt;
    // safety clamp
    const omMax = 4.2; if (om.length() > omMax) om.setLength(omMax);

    // overstress damage
    const gAbs = Math.abs(s.gForce);
    if (!s.onGround && gAbs > c.gLimit) {
      const excess = gAbs - c.gLimit;
      s.overstress = Math.min(3, s.overstress + excess * dt);
      s.stressWarn = Math.min(1, excess / (c.gLimit * 0.35));
      if (excess > c.gLimit * 0.16) {
        const dmg = excess * 26 * dt * (this.scenario?.id === 'stress' ? 1.25 : 1);
        // spend damage across wings
        this._damageWing(dmg, liftL, liftR, 'overstress');
      }
    } else {
      s.overstress = Math.max(0, s.overstress - dt * 0.5);
      s.stressWarn = Math.max(0, s.stressWarn - dt * 2);
    }
    if (!s.onGround && u > c.vne * 1.01) {
      const od = (u / c.vne - 1);
      s.overstress = Math.max(s.overstress, 0.4);
      if (od > 0.03) this._damageWing(od * 55 * dt, liftL, liftR, 'overspeed');
    }

    // ---- integrate orientation & position ---------------------------------------
    const ang = om.length() * dt;
    if (ang > 1e-7) {
      _q2.setFromAxisAngle(_v1.copy(om).normalize(), ang);
      s.quat.multiply(_q2).normalize();
    }
    s.pos.addScaledVector(s.vel, dt);

    // world bounds
    const lim = 4600;
    if (Math.abs(s.pos.x) > lim || Math.abs(s.pos.z) > lim || s.pos.y > 1800) {
      this.radio('Leaving the operations area — turning back.', 'TOWER', 'warn');
      s.pos.x = clamp(s.pos.x, -lim, lim); s.pos.z = clamp(s.pos.z, -lim, lim); s.pos.y = Math.min(s.pos.y, 1800);
      if (Math.hypot(s.vel.x, s.vel.z) > 20) { s.vel.x *= 0.3; s.vel.z *= 0.3; }
    }

    // ---- ground contacts ----------------------------------------------------------
    this._contactStep(dt);
    if (this.mode !== 'flight') return;

    // ---- collisions with structures & breakables -----------------------------------
    this._checkCollisions(dt);
  }

  _damageWing(amount, liftL, liftR, cause) {
    const s = this.state; if (amount <= 0) return;
    const wl = this.comp.wingL, wr = this.comp.wingR;
    const aL = wl.attached ? wl.health : 0, aR = wr.attached ? wr.health : 0;
    // higher loaded wing takes more
    const loadL = Math.max(0.1, liftL), loadR = Math.max(0.1, liftR);
    const sh = Math.min(1, loadL / (loadL + loadR));
    if (wl.attached) wl.health = Math.max(0, wl.health - amount * (0.6 + 0.8 * sh) / Math.max(0.5, 0.5 * (wl.health + wr.health) / 50 + 0.75));
    if (wr.attached) wr.health = Math.max(0, wr.health - amount * (1.4 - 0.8 * sh) / Math.max(0.5, 0.5 * (wl.health + wr.health) / 50 + 0.75));
    wl.health = Math.max(0, wl.health); wr.health = Math.max(0, wr.health);
    if (!this.warnLatch.stressRadio && s.overstress > 0.05) {
      this.warnLatch.stressRadio = true;
      this.radio(cause === 'overspeed' ? 'Overspeed! Structural damage — slow down!' : 'Over-G! The airframe is creaking — ease off the stick!', 'COCKPIT', 'warn');
      this.audio?.alert();
    }
    if (wl.attached && wl.health <= 0) { this.detachComponent(wl, { kick: 4 }); }
    if (wr.attached && wr.health <= 0) { this.detachComponent(wr, { kick: 4 }); }
    if (!wl.attached && !wr.attached) this._crash('Both wings failed', 1);
  }

  _contactStep(dt) {
    const s = this.state, c = this.cfg, m = c.mass;
    const gearWorks = this.comp.gear.attached && s.gearDown && this.model.gearDeploy > 0.82;
    let pts;
    if (gearWorks) pts = this.model.gearContacts.map(g => ({ x: g.x, y: g.y, z: g.z, kind: g.kind, float: g.kind === 'float' }));
    else pts = [
      { x: 0, y: -c.radius * 0.94, z: -c.length * 0.32, belly: true },
      { x: c.wing.span * 0.22, y: c.wing.y - c.radius * 0.25, z: c.wing.z, belly: true, engine: true },
      { x: -c.wing.span * 0.22, y: c.wing.y - c.radius * 0.25, z: c.wing.z, belly: true, engine: true },
      { x: 0, y: -c.radius * 0.9, z: c.length * 0.28, belly: true }
    ];
    const invI = this.invI, qInv = _q1.copy(s.quat).invert();
    const active = [];
    for (const p of pts) {
      _local.set(p.x, p.y, p.z);
      const rw = _rw.copy(_local).applyQuaternion(s.quat);
      const cp = _cp.copy(s.pos).add(rw);
      const water = this.world.isWaterSurface(cp.x, cp.z);
      const isFloat = p.float || (c.gear.type === 'floats' && p.kind === 'float');
      const gh = this.world.groundHeight(cp.x, cp.z) + (isFloat && water ? 0.1 : 0);
      const pen = gh - cp.y;
      if (pen <= 0) continue;
      active.push({ p, rw: rw.clone(), cp: cp.clone(), water, pen, isFloat });
    }
    if (!active.length) {
      if (s.onGround) {
        s.onGround = false; s.groundContacts = 0;
        if (this.mode === 'flight' && this.flags.landingTouchdown && this.flags.brakingToStop) { /* took off again */ }
      }
      s.groundContacts = 0; return;
    }
    if (!s.onGround) {
      // first contact this step — evaluate the touchdown only if we have
      // actually been airborne since the last ground contact (not just the
      // initial 2 cm settling bounce when spawning on the runway)
      if (s.wasAir) {
        this._touchdown(active);
        if (this.mode !== 'flight') return;
      }
      s.onGround = true;
    }
    s.groundContacts = active.length;
    let sinks = 0;
    for (const a of active) {
      const { rw, p, pen } = a;
      _pv.copy(s.omega).applyQuaternion(s.quat).cross(rw).add(s.vel);
      const vn = _pv.y;
      let fn = Math.max(0, m * 260 * Math.min(pen, 3) - m * 26 * vn);
      // divide normal load across contacts so the spring constants stay comparable
      const fnShare = fn / Math.max(1, active.length * 0.65);
      const jn = Math.min(fnShare * dt, m * 30);
      _imp.set(0, jn, 0);
      s.vel.addScaledVector(_imp, 1 / m);
      // Wheel normal forces are applied through the CG rather than as a rigid
      // point torque: this lets the elevator pivot the aircraft about its main
      // gear for rotation at takeoff (the ground stability terms below keep
      // the wings level and the tail/nose settled while taxiing).
      // friction
      const vt = _vt.set(_pv.x, 0, _pv.z); const vtLen = vt.length();
      if (vtLen > 0.02) {
        let mu;
        if (p.belly) mu = 0.42;
        else if (a.water) mu = 0.16;
        else if (s.brakes) mu = p.kind === 'nose' || p.kind === 'tail' ? 0.25 : 0.62;
        else mu = p.kind === 'nose' || p.kind === 'tail' ? 0.008 : 0.015;
        const fj = Math.min(mu * fnShare * dt, m * vtLen * 0.55);
        _imp.copy(vt).multiplyScalar(-fj / vtLen);
        s.vel.addScaledVector(_imp, 1 / m);
      }
      // lateral tyre grip
      if (!p.belly) {
        const right = _right.set(1, 0, 0).applyQuaternion(s.quat);
        const lat = _pv.dot(right);
        if (Math.abs(lat) > 0.04) {
          const grip = Math.min(0.55 * fnShare * dt, Math.abs(lat) * m * 0.3);
          _imp.copy(right).multiplyScalar(-Math.sign(lat) * grip);
          s.vel.addScaledVector(_imp, 1 / m);
        }
      }
      // sparks / dust on hard scraping
      const scrape = vtLen > 8 ? vtLen : 0;
      if (scrape > 0 && (p.belly || this._touchedHard)) {
        s.sparkTimer -= dt;
        if (s.sparkTimer <= 0) {
          s.sparkTimer = 0.045;
          this.fx.sparks(a.cp.x, a.cp.y + 0.2, a.cp.z, 4, 5, s.vel.clone().multiplyScalar(0.25));
          if (!a.water) this.fx.dust(a.cp.x, a.cp.y, a.cp.z, 0.5, 2); else this.fx.splash(a.cp.x, a.cp.y, a.cp.z, 0.4);
        }
      }
      sinks++;
    }
    s.onGround = sinks > 0;
    if (s.onGround) {
      // if rolling slowly after a touchdown, finish the landing
      if (this.mode === 'flight' && this.flags.landingTouchdown && s.groundSpeed < 1.6) {
        this._completeLanding(this.flags.ditchKind ? 'ditched' : 'landed');
        return;
      }
      // roof / upside-down check
      const upW = new THREE.Vector3(0, 1, 0).applyQuaternion(s.quat);
      if (upW.y < 0.35 && s.groundSpeed > 6) this._crash('Rolled over on the ground', 0.9);
    }
  }

  _touchdown(active) {
    const s = this.state, c = this.cfg;
    let worst = 0;
    for (const a of active) {
      _pv.copy(s.omega).applyQuaternion(s.quat).cross(a.rw).add(s.vel);
      worst = Math.min(worst, _pv.y);
    }
    const fpm = -worst * 196.85;
    const water = active.some(a => a.water);
    const isFloat = c.gear.type === 'floats';
    const gearWorks = this.comp.gear.attached && s.gearDown && this.model.gearDeploy > 0.82;
    const onRunway = !water && Math.abs(s.pos.x) < 560 && Math.abs(s.pos.z) < 42;
    const fwd = _v1.set(0, 0, -1).applyQuaternion(s.quat);
    const up = _v2.set(0, 1, 0).applyQuaternion(s.quat);
    const right = _v3.set(1, 0, 0).applyQuaternion(s.quat);
    const bank = Math.asin(clamp(right.y, -1, 1)) * 180 / Math.PI;
    const pitch = Math.asin(clamp(fwd.y, -1, 1)) * 180 / Math.PI;
    const kt = s.airspeed * 1.94384;
    this.touchdownFpm = Math.round(fpm);
    this._touchedHard = false;

    const limits = { light: 430, mid: 560, heavy: 640 };
    const fpmLimit = c.mass > 60000 ? limits.heavy : c.mass > 12000 ? limits.mid : limits.light;

    // water landing without floats
    if (water && !isFloat) {
      if (fpm < 170 && Math.abs(bank) < 9 && Math.abs(pitch) < 14 && s.airspeed < c.stallSpeed * 1.7) {
        this.flags.landingTouchdown = true; this.flags.ditchKind = true; this._touched = { fpm, water: true, onRunway: false };
        this.fx.splash(s.pos.x, this.world.groundHeight(s.pos.x, s.pos.z), s.pos.z, 1.6);
        this.slowmo = 0.5; this.shake = Math.max(this.shake, 0.8); this.audio?.thud(0.8);
        this.radio('Water contact — she is holding together! Everyone into the life rafts!', 'CABIN PA', 'warn');
        return;
      }
      this._crash('Water impact', clamp(0.5 + fpm / 1600 + Math.abs(bank) / 40, 0.5, 1.6), { water: true });
      return;
    }
    // belly landing (gear up / destroyed)
    if (!gearWorks && !isFloat) {
      const bellyOk = onRunway && fpm < 330 && Math.abs(bank) < 8 && Math.abs(pitch) < 13 && s.airspeed < c.stallSpeed * 1.95;
      if (bellyOk) {
        this.flags.landingTouchdown = true; this._touched = { fpm, water, onRunway, belly: true }; this._touchedHard = true;
        this.fx.sparks(s.pos.x, s.pos.y - c.radius, s.pos.z, 24, 9, s.vel.clone().multiplyScalar(0.3));
        this._damageCore(16); this.shake = Math.max(this.shake, 1.1); this.audio?.thud(1.1);
        this.radio('Belly landing on the runway! Sparks are flying — keep her straight!', 'COCKPIT', 'warn');
        return;
      }
      this._crash(water ? 'Water impact' : 'Belly impact', clamp(0.6 + fpm / 1400, 0.6, 1.7), { water });
      return;
    }

    const gentle = fpm < fpmLimit && Math.abs(bank) < 11 && Math.abs(pitch) < 16;
    if (gentle) {
      this.flags.landingTouchdown = true; this._touched = { fpm, water, onRunway };
      this.audio?.thud(Math.min(1, 0.35 + fpm / 900));
      if (water) {
        this.fx.splash(s.pos.x, this.world.groundHeight(s.pos.x, s.pos.z), s.pos.z, 1.0);
        if (!this.flags.ditchRadio) { this.flags.ditchRadio = true; this.radio('Smooth water touchdown. Pontoons are holding — well done.', 'CABIN PA', 'info'); }
      } else {
        if (onRunway) this.fx.dust(s.pos.x, this.world.groundHeight(s.pos.x, s.pos.z), s.pos.z, 0.9, 5);
        this.radio(`Touchdown at ${Math.max(0, Math.round(fpm))} feet per minute. ${onRunway ? 'Right on the centreline.' : 'Off-airport strip.'}`, 'CABIN PA', fpm > fpmLimit * 0.7 ? 'warn' : 'info');
      }
    } else {
      // hard landing
      this._touchedHard = true;
      const veryHard = fpm > fpmLimit * 1.85 || Math.abs(bank) > 16 || Math.abs(pitch) > 20;
      if (veryHard || (water && isFloat && fpm > 700)) {
        this._crash(water ? 'Water impact' : 'Hard impact', clamp(0.7 + fpm / 1200 + Math.abs(bank) / 35, 0.7, 1.8), { water });
        return;
      }
      // survivable but brutal
      this.flags.landingTouchdown = true; this._touched = { fpm, water, onRunway, hard: true };
      this.shake = Math.max(this.shake, 1.8); this.audio?.thud(1.5);
      this.fx.sparks(s.pos.x, s.pos.y - c.radius, s.pos.z, 16, 8, s.vel.clone().multiplyScalar(0.25));
      if (!water) this.fx.dust(s.pos.x, this.world.groundHeight(s.pos.x, s.pos.z), s.pos.z, 1.3, 10);
      this._damageCore(20 + Math.min(25, fpm / 45));
      const gearComp = this.comp.gear;
      gearComp.health = Math.max(0, gearComp.health - 55);
      if (fpm > fpmLimit * 1.4 && gearComp.attached) {
        this.detachComponent(gearComp, { kick: 3 });
        s.gearDown = false;
        this.radio('Gear collapsed! We are sliding on the belly — brace!', 'COCKPIT', 'danger');
      } else {
        this.radio('HARD LANDING! The gear took a beating — bring her to a stop!', 'CABIN PA', 'warn');
      }
    }
    // stage timers for landing evaluation
    this.flags.touchTime = this.time; this.flags.brakingToStop = true;
  }

  _checkCollisions(dt) {
    const s = this.state, c = this.cfg, m = this.model;
    if (!m || this.mode !== 'flight') return;
    // check a handful of hull points against boxes / cylinders
    const speed = s.vel.length();
    const q = s.quat;
    const testPts = [
      [0, 0, 0], [0, 0, -c.length * 0.42], [0, 0, c.length * 0.42],
      [c.wing.span * 0.46, c.wing.y, c.wing.z], [-c.wing.span * 0.46, c.wing.y, c.wing.z],
      [0, c.radius, 0], [0, -c.radius, 0]
    ];
    for (const col of this.world.colliders) {
      // broad phase
      const dx = s.pos.x - col.x, dz = s.pos.z - col.z;
      const reach = (col.type === 'box' ? Math.hypot(col.hx, col.hz) : col.r) + c.wing.span * 0.55 + 4;
      if (Math.abs(dx) > reach || Math.abs(dz) > reach) continue;
      if (s.pos.y > col.top + c.radius + 3 || s.pos.y < col.baseY - c.length * 0.6) continue;
      for (const tp of testPts) {
        _v1.set(tp[0], tp[1], tp[2]).applyQuaternion(q).add(s.pos);
        let inside = false;
        if (col.type === 'box') inside = Math.abs(_v1.x - col.x) < col.hx + 0.5 && Math.abs(_v1.z - col.z) < col.hz + 0.5 && _v1.y < col.top && _v1.y > col.baseY;
        else inside = Math.hypot(_v1.x - col.x, _v1.z - col.z) < col.r + 0.5 && _v1.y < col.top && _v1.y > col.baseY;
        if (inside) {
          this.crashSite.set(_v1.x, Math.max(_v1.y, col.baseY), _v1.z);
          this._crash(`Collided with ${col.label}`, clamp(0.7 + speed / 70, 0.7, 1.7));
          return;
        }
      }
    }
    // breakable props
    for (const b of this.world.breakables) {
      if (b.broken) continue;
      const dx = s.pos.x - b.x, dz = s.pos.z - b.z;
      const hitR = b.r + Math.max(c.radius * 1.2, c.wing.span * 0.2);
      if (dx * dx + dz * dz > hitR * hitR) continue;
      if (s.pos.y + c.radius < b.y - b.h * 0.5 || s.pos.y - c.radius > b.y + b.h * 0.5 + 2) continue;
      this._hitBreakable(b);
      if (this.mode !== 'flight') return;
    }
    // terrain ridge impact (aircraft flying into steep mountainside)
    const gh = this.world.groundHeight(s.pos.x, s.pos.z);
    if (s.pos.y - c.radius * 0.6 < gh - 0.5) {
      this.crashSite.set(s.pos.x, gh, s.pos.z);
      this._crash('Terrain impact', clamp(0.7 + speed / 60, 0.7, 1.8));
    }
  }

  _hitBreakable(b) {
    if (b.broken) return;
    this.world.breakObject(b);
    const s = this.state;
    if (b.explode) {
      this.fx.explosion(b.x, b.y + b.h * 0.3, b.z, 2.0, s.vel.clone().multiplyScalar(0.25));
      this.fx.crashPlume(b.x, b.y + b.h * 0.3, b.z, 1.1, null);
      this.audio?.explosion(1.0); this.shake = Math.max(this.shake, 2.2);
      this.events.flash?.(0.55);
      this._damageCore(30);
      // chain reaction with nearby fuel tanks
      if (!this._chainGuard) {
        this._chainGuard = true;
        for (const o of this.world.breakables) {
          if (!o.broken && o.explode && Math.hypot(o.x - b.x, o.z - b.z) < 46) {
            this._after(0.25 + Math.random() * 0.3, () => this._hitBreakable(o));
          }
        }
        this._after(1.2, () => { this._chainGuard = false; });
      }
      if (this.mode === 'flight') this.radio('Fuel tank detonation! Shockwave has damaged the airframe!', 'COCKPIT', 'danger');
    } else {
      this.fx.dust(b.x, b.y, b.z, 1.0, 8);
      this.fx.sparks(b.x, b.y, b.z, 12, 9, s.vel.clone().multiplyScalar(0.2));
      this.audio?.thud(0.6);
      this._damageCore(4);
    }
  }

  _damageCore(amount) {
    if (!this.comp) return;
    const core = this.comp.fuselage, ck = this.comp.cockpit;
    if (core) core.health = Math.max(0, core.health - amount);
    if (ck) ck.health = Math.max(0, ck.health - amount * 0.7);
    if (core && core.health <= 0 && this.mode === 'flight') this._crash('Airframe destroyed', 1.1);
  }

  failEngine(index, opts = {}) {
    const m = this.model; if (!m) return;
    const e = m.engines[index]; if (!e || !e.alive) return;
    e.alive = false; e.rpm = 0;
    const comp = this.comp[`engine${index}`];
    if (comp) { comp.health = 0; comp.failed = true; }
    if (e.blur) e.blur.material.opacity = 0;
    if (e.glow && e.type !== 'thruster') e.glow.material.opacity = 0;
    const wp = new THREE.Vector3(); e.group.getWorldPosition(wp);
    this.fx.smoke(wp.x, wp.y, wp.z, this.state.vel.x * 0.2, 1.5, this.state.vel.z * 0.2, { dark: 0.03, light: 0.22, size0: 2.5, size1: 14, alpha: 0.6, life: 3.2 });
    this.fx.sparks(wp.x, wp.y, wp.z, 16, 9, this.state.vel.clone().multiplyScalar(0.2));
    this.shake = Math.max(this.shake, 0.55);
    this.audio?.explosion?.(0.42);
    if (!opts.silent) {
      this.radio(`Engine ${index + 1} failure!`, 'COCKPIT', 'danger');
      this.events.toast?.(`ENGINE ${index + 1} FAILED`);
    }
    this.audio?.alert();
  }

  applyDamage(target, amount, opts = {}) {
    const comp = typeof target === 'string' ? this.comp[target] : target;
    if (!comp || comp.attached === false) return;
    if (comp.id === 'fuselage') { this._damageCore(amount); return; }
    if (comp.id === 'cockpit') { comp.health = Math.max(0, comp.health - amount); return; }
    comp.health = Math.max(0, comp.health - amount);
    if (comp.type === 'engine' && comp.health < 30 && comp.engine?.alive) this.failEngine(comp.engine.index, { silent: false });
    if (comp.health <= 0 && comp.detachable && comp.attached) this.detachComponent(comp, opts);
  }

  detachComponent(comp, opts = {}) {
    if (!comp || !comp.attached) return;
    comp.attached = false; comp.health = 0;
    const s = this.state, c = this.cfg;
    const grp = comp.group;
    grp.updateWorldMatrix(true, false);
    const wp = new THREE.Vector3(), wq = new THREE.Quaternion();
    grp.getWorldPosition(wp); grp.getWorldQuaternion(wq);
    const clone = grp.clone(true);
    clone.position.copy(wp); clone.quaternion.copy(wq);
    this.scene.add(clone);
    grp.visible = false;
    if (comp.type === 'engine' && comp.engine) {
      const e = comp.engine; e.alive = false; e.rpm = 0;
      if (e.blur) e.blur.material.opacity = 0;
      if (e.glow && e.type !== 'thruster') e.glow.material.opacity = 0;
    }
    if (comp.type === 'gear') { this.model.gearGroup.visible = false; s.gearDown = false; }
    const radial = wp.clone().sub(s.pos); if (radial.lengthSq() < 0.01) radial.set(Math.random() - .5, 0.4, Math.random() - .5); radial.normalize();
    const vel = s.vel.clone().multiplyScalar(0.7).addScaledVector(radial, (opts.kick ?? 7) * (0.5 + Math.random() * 0.7));
    vel.y += 2.5 + Math.random() * 4;
    const omega = new THREE.Vector3((Math.random() - .5) * 3.6, (Math.random() - .5) * 2.4, (Math.random() - .5) * 4.2);
    const rad = Math.max(1, comp.radius || 1.5);
    this.debris.push({ mesh: clone, vel, omega, radius: rad, rest: Math.max(0.5, rad * 0.42), kind: comp.type, fire: comp.type === 'wing' ? 0.45 : comp.type === 'engine' ? 0.8 : 0.25, smoke: 0.7, emitterT: 0, alive: true, label: comp.label, isCore: false });
    this.fx.explosion(wp.x, wp.y, wp.z, 0.45 + rad * 0.12, s.vel.clone().multiplyScalar(0.3));
    this.audio?.explosion?.(0.62);
    this.shake = Math.max(this.shake, 1.0);
    this.events.toast?.(`${String(comp.label).toUpperCase()} DETACHED`);
    if (comp.type === 'wing') this.radio(`Wing failure! ${comp.side < 0 ? 'Left' : 'Right'} wing has separated!`, 'COCKPIT', 'danger');
    else if (comp.type === 'tail') this.radio('Tail surface failure — loss of control!', 'COCKPIT', 'danger');
    else if (comp.type === 'gear') this.radio('Landing gear torn away!', 'COCKPIT', 'danger');
  }

  // =========================================================================
  // Crash sequence
  // =========================================================================
  _crash(reason, severity = 1, opts = {}) {
    if (this.mode !== 'flight') return;
    const s = this.state, c = this.cfg;
    const water = opts.water ?? this.world.isWaterSurface(s.pos.x, s.pos.z);
    const gh = this.world.groundHeight(s.pos.x, s.pos.z);
    const impact = new THREE.Vector3(s.pos.x, Math.max(s.pos.y, gh + 0.6), s.pos.z);
    this.mode = 'crashed'; this.slowmo = 0.32; this.shake = Math.min(3.2, 1.3 + severity * 0.55);
    this.flags.crashReason = reason; this.flags.crashWater = water; this.flags.crashSeverity = severity;
    this.crashSite.copy(impact); this.crashTimer = 0; this.resultTimer = 0; this.resultsShown = false;
    this.crashOrbitBase = Math.atan2(this.camPos.z - impact.z, this.camPos.x - impact.x);
    this.inspect = false;
    const vSpeed = s.vel.length();
    const scaleBase = clamp(1.0 + Math.min(1.2, vSpeed / 70) + c.radius * 0.12, 0.9, 3.4);

    // break up the aircraft into physics debris
    this._breakApart(impact, water, severity);

    // fire, smoke, flash, sound
    if (water) {
      this.fx.splash(impact.x, gh, impact.z, 2.6 + scaleBase * 0.5);
      this.fx.crashPlume(impact.x, gh + 1, impact.z, scaleBase * 0.7, null);
    } else {
      this.fx.explosion(impact.x, gh + c.radius * 0.6, impact.z, scaleBase, s.vel.clone().multiplyScalar(0.2));
      this.fx.crashPlume(impact.x, gh + 1.2, impact.z, scaleBase, null);
      this._makeScorch(impact.x, gh, impact.z, c.wing.span * 0.55 + 8);
    }
    this.audio?.explosion(Math.min(1.4, 0.8 + severity * 0.35));
    this.events.flash?.(0.9);
    this.events.resultPending?.(true);

    // turn the seated passengers into physical survivors
    this._spawnCrashCharacters(impact, water, severity);
    this._spawnRescueCrew(impact, water);

    const lines = [
      'Impact! Brace, brace, brace!',
      'We have lost the aircraft — emergency services are on the way.',
      'Mayday! Mayday! We are down!'
    ];
    this.radio(lines[Math.floor(Math.random() * lines.length)], 'CABIN PA', 'danger');
    this._buildCrashResult(reason, severity, water);
  }

  _breakApart(impact, water, severity) {
    const s = this.state, c = this.cfg, M = this.model, m = c.mass;
    M.root.visible = false;
    M.root.updateMatrixWorld(true);
    const gh = this.world.groundHeight(impact.x, impact.z);
    const parts = [];
    const addPart = (grp, id, label, opts = {}) => {
      if (!grp) return;
      grp.updateWorldMatrix(true, false);
      const wp = new THREE.Vector3(), wq = new THREE.Quaternion();
      grp.getWorldPosition(wp); grp.getWorldQuaternion(wq);
      const clone = grp.clone(true);
      clone.visible = true;
      clone.position.copy(wp); clone.quaternion.copy(wq);
      clone.traverse(o => { if (o.isSprite) o.visible = false; });
      this.scene.add(clone);
      const radial = wp.clone().sub(impact); radial.y = Math.abs(radial.y) * 0.5 + 0.3;
      if (radial.lengthSq() < 0.01) radial.set(Math.random() - .5, 1, Math.random() - .5);
      radial.normalize();
      const kick = (opts.kick ?? 8) * (0.55 + severity * 0.45) * (0.6 + Math.random() * 0.7);
      const vel = s.vel.clone().multiplyScalar(opts.carry ?? 0.52);
      vel.addScaledVector(radial, kick); vel.y += (opts.lift ?? 3.5) * (0.4 + severity * 0.5) * (0.5 + Math.random());
      if (water) vel.y *= 0.55;
      const omega = new THREE.Vector3((Math.random() - .5) * 4.2, (Math.random() - .5) * 3.2, (Math.random() - .5) * 4.6);
      const rad = Math.max(1.2, opts.radius || 2);
      const d = { mesh: clone, vel, omega, radius: rad, rest: opts.rest ?? Math.max(0.5, c.radius * 0.75), kind: opts.kind || id, fire: opts.fire ?? 0.35, smoke: 0.8, emitterT: Math.random() * 0.2, alive: true, label, isCore: !!opts.isCore, inWater: false, massFrac: opts.massFrac || 0.1 };
      this.debris.push(d); parts.push(d);
      return d;
    };
    // core fuselage (visible wreck)
    addPart(M.fuselageGroup, 'fuselage', 'Fuselage', { isCore: true, kick: 3.2, lift: 1.2, carry: 0.56, fire: 1.0, rest: c.radius * 0.82, radius: c.radius * 1.6, kind: 'core', massFrac: 0.5 });
    if (M.canardGroup) addPart(M.canardGroup, 'canard', 'Canard', { kick: 9, lift: 5, radius: 2 });
    for (const comp of M.components) {
      if (!comp.attached) continue;
      const opts = { kick: comp.type === 'wing' ? 7 : 9, lift: comp.type === 'wing' ? 3 : 5, radius: comp.radius || 1.6, fire: comp.type === 'engine' ? 1.0 : comp.type === 'wing' ? 0.45 : 0.25, kind: comp.type, massFrac: comp.type === 'wing' ? 0.16 : 0.08 };
      if (comp.type === 'wing') opts.rest = Math.max(0.6, c.radius * 0.4);
      if (comp.type === 'engine') opts.rest = Math.max(0.6, comp.engine?.radius || 1.1);
      if (comp.type === 'gear') { opts.kick = 5; opts.lift = 2; opts.fire = 0.1; opts.rest = Math.max(0.4, c.radius * 0.35); }
      addPart(comp.group, comp.id, comp.label, opts);
    }
    // loose panels, skin fragments & cargo
    const matWing = M.matWing, matAccent = M.matAccent, matFus = M.matFus, matDark = M.materials.matEngine;
    const shardMats = [matWing, matAccent, matFus, matDark];
    const shardCount = 12 + Math.round(severity * 5);
    for (let i = 0; i < shardCount; i++) {
      const r = 0.25 + Math.random() * 0.6 * (c.radius > 2 ? 2.2 : 1);
      const geo = Math.random() < 0.5 ? new THREE.BoxGeometry(r * (1.2 + Math.random()), r * 0.12, r * (0.9 + Math.random() * 1.4)) : new THREE.TetrahedronGeometry(r * 0.9, 0);
      const mesh = new THREE.Mesh(geo, shardMats[i % shardMats.length]);
      mesh.position.set(impact.x + (Math.random() - .5) * c.radius * 2.4, impact.y + (Math.random() - .2) * c.radius * 1.6 + 0.4, impact.z + (Math.random() - .5) * c.length * 0.6);
      mesh.rotation.set(Math.random() * 6, Math.random() * 6, Math.random() * 6);
      this.scene.add(mesh);
      const a = Math.random() * Math.PI * 2, rsp = 4 + Math.random() * 12 * severity;
      const vel = new THREE.Vector3(Math.cos(a) * rsp, 4 + Math.random() * 11 * severity, Math.sin(a) * rsp).addScaledVector(s.vel, 0.35);
      if (water) vel.y *= 0.5;
      this.debris.push({ mesh, vel, omega: new THREE.Vector3((Math.random() - .5) * 9, (Math.random() - .5) * 9, (Math.random() - .5) * 9), radius: r, rest: r * 0.35, kind: 'shard', fire: Math.random() < 0.2 ? 0.5 : 0, smoke: 0.2, emitterT: 0.3, alive: true, label: 'Debris', isCore: false, inWater: false, small: true });
    }
    // bring the camera orbit reference onto the wreck
    const core = this.debris.find(d => d.isCore);
    if (core) { core.mesh.updateMatrixWorld(true); }
    this.crashOrbitBase = Math.atan2(this.camPos.z - impact.z, this.camPos.x - impact.x);
  }

  _makeScorch(x, y, z, radius) {
    if (this.scorch) { this.scene.remove(this.scorch); this.scorch.geometry.dispose(); this.scorch.material.map?.dispose(); this.scorch.material.dispose(); }
    const S = 256, cv = document.createElement('canvas'); cv.width = cv.height = S; const ctx = cv.getContext('2d');
    const g = ctx.createRadialGradient(S / 2, S / 2, S * 0.05, S / 2, S / 2, S * 0.5);
    g.addColorStop(0, 'rgba(10,8,6,0.86)'); g.addColorStop(0.45, 'rgba(18,14,10,0.62)'); g.addColorStop(0.8, 'rgba(25,20,15,0.22)'); g.addColorStop(1, 'rgba(25,20,15,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, S, S);
    for (let i = 0; i < 70; i++) {
      const a = Math.random() * Math.PI * 2, r = Math.random() * S * 0.34;
      ctx.fillStyle = `rgba(8,7,6,${0.2 + Math.random() * 0.3})`;
      ctx.beginPath(); ctx.arc(S / 2 + Math.cos(a) * r, S / 2 + Math.sin(a) * r, 2 + Math.random() * 9, 0, Math.PI * 2); ctx.fill();
    }
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
    const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
    const mesh = new THREE.Mesh(new THREE.CircleGeometry(radius, 28), mat);
    mesh.rotation.x = -Math.PI / 2; mesh.position.set(x, y + 0.09, z); mesh.renderOrder = 1;
    mesh.scale.set(1.25, 0.85, 1);
    this.scene.add(mesh); this.scorch = mesh;
  }

  // =========================================================================
  // Characters: crash survivors, rescue crew, evacuees
  // =========================================================================
  _spawnCrashCharacters(impact, water, severity) {
    // remove the cabin avatars (they lived inside the model)
    for (const a of this.avatars) { if (a.group.parent) a.group.parent.remove(a.group); }
    this.avatars = [];
    const manifest = this.manifest;
    if (!manifest.length) return;
    const rng = mulberry32(4242 + Math.floor(severity * 100));
    const maxPhys = Math.min(14, manifest.length);
    const chosen = choosePhysical(manifest, maxPhys, rng);
    const s = this.state, c = this.cfg, q = s.quat;
    const gh = this.world.groundHeight(impact.x, impact.z);
    const cL = this.world.colliders;
    const hasCrew = manifest.some(p => p.kind === 'crew');
    chosen.forEach((mi, idx) => {
      const p = manifest[mi];
      const isCrew = p.kind === 'crew';
      const r = rng();
      let cond;
      const hard = clamp((severity - 0.6) * 0.7, 0, 0.55);
      if (r < 0.42 - hard * 0.5) cond = 'ok';
      else if (r < 0.86 - hard * 0.15) cond = 'injured';
      else cond = 'critical';
      p.condition = cond;
      const kind = isCrew ? 'flightcrew' : 'passenger';
      const ch = makeCharacter(kind, rng, { dotColor: cond === 'ok' ? '#5ee06e' : cond === 'injured' ? '#ffb347' : '#ff5a4a' });
      ch.manifestId = p.id; ch.condition = cond; ch.name = p.name; ch.seat = p.seat;
      const local = new THREE.Vector3((rng() - 0.5) * c.radius * 1.2, -c.radius * 0.15 + rng() * c.radius * 0.5, (rng() - 0.5) * c.length * 0.42);
      const wp = local.applyQuaternion(q).add(impact);
      wp.y = Math.max(wp.y, gh + 1.2 + rng() * 2.2 * severity);
      const sv = new THREE.Vector3(s.vel.x * 0.42, 0, s.vel.z * 0.42);
      const ang = Math.atan2(wp.z - impact.z, wp.x - impact.x) + (rng() - 0.5) * 0.8;
      const burst = (2.5 + rng() * 5) * (0.6 + severity * 0.5);
      sv.x += Math.cos(ang) * burst; sv.z += Math.sin(ang) * burst; sv.y = 3.5 + rng() * 6 * severity;
      if (water) sv.multiplyScalar(0.55);
      ch.group.position.copy(wp);
      this.scene.add(ch.group);
      ch.beginRagdoll(sv, new THREE.Vector3((rng() - .5) * 6, (rng() - .5) * 4, (rng() - .5) * 6), wp.x, wp.y, wp.z);
      ch.setDot(cond, cond === 'ok' ? '#5ee06e' : cond === 'injured' ? '#ffb347' : '#ff5a4a');
      ch.dot.scale.set(0.5, 0.5, 1);
      this.chars.push(ch);
    });
    // manifest entries that don't have physical characters still get conditions
    for (const p of manifest) {
      if (p.condition === 'ok' || p.condition === 'injured' || p.condition === 'critical') continue;
      const r = rng();
      p.condition = r < 0.6 - severity * 0.15 ? 'ok' : r < 0.9 - severity * 0.1 ? 'injured' : 'critical';
    }
  }

  _spawnRescueCrew(impact, water) {
    if (water) return; // coast guard handled by results text
    const gh = this.world.groundHeight(impact.x, impact.z);
    const ang = this.crashOrbitBase + 0.7;
    const bx = impact.x + Math.cos(ang) * 42, bz = impact.z + Math.sin(ang) * 42;
    const rng = mulberry32(7711);
    for (let i = 0; i < 3; i++) {
      const ch = makeCharacter('rescue', rng);
      const ox = bx + (i - 1) * 4.5, oz = bz + (i % 2) * 4;
      ch.group.position.set(ox, this.world.groundHeight(ox, oz) + ch.standY, oz);
      this.scene.add(ch.group);
      ch.setDot('rescuer', '#6fd3ff'); ch.dot.scale.set(0.46, 0.46, 1);
      ch.speed = 4.6 + rng() * 0.8;
      this.rescue.push(ch);
      // head for the nearest non-ok survivor, or the wreck
      this._assignRescueTarget(ch, rng);
    }
  }

  _assignRescueTarget(ch, rng = Math.random) {
    const victims = this.chars.filter(v => v.state === 'down' && !v.rescued && v.condition !== 'ok');
    if (victims.length) {
      victims.sort((a, b) => a.group.position.distanceToSquared(ch.group.position) - b.group.position.distanceToSquared(ch.group.position));
      const v = victims[0];
      ch.walkTo(v.group.position.x, v.group.position.z, 'rescueWalk', ch.speed || 4.4);
    } else {
      const a = Math.random() * Math.PI * 2, r = 9 + Math.random() * 10;
      ch.walkTo(this.crashSite.x + Math.cos(a) * r, this.crashSite.z + Math.sin(a) * r, 'rescueWalk', ch.speed || 4.4);
    }
  }

  _spawnEvacuation(kind) {
    // remove cabin avatars
    for (const a of this.avatars) { if (a.group.parent) a.group.parent.remove(a.group); }
    this.avatars = [];
    const s = this.state, c = this.cfg, q = s.quat;
    const gh = this.world.groundHeight(s.pos.x, s.pos.z);
    const fwd = new THREE.Vector3(0, 0, -1).applyQuaternion(q);
    const right = new THREE.Vector3(1, 0, 0).applyQuaternion(q);
    const rng = mulberry32(9021);
    const manifest = this.manifest;
    const chosen = choosePhysical(manifest, Math.min(10, Math.max(1, manifest.length)), rng);
    // safe assembly point beside the aircraft
    const side = new THREE.Vector3(right.x, 0, right.z); if (side.lengthSq() < 0.01) side.set(1, 0, 0); side.normalize();
    const safeX = s.pos.x + side.x * (c.wing.span * 0.75 + 18) - fwd.x * 6;
    const safeZ = s.pos.z + side.z * (c.wing.span * 0.75 + 18) - fwd.z * 6;
    const doorBase = new THREE.Vector3(c.radius * 1.0, -c.radius * 0.45, -c.length * 0.2).applyQuaternion(q).add(s.pos);

    if (kind === 'ditched') {
      // orange life raft drifting beside the aircraft
      const raftX = s.pos.x + side.x * (c.wing.span * 0.42 + 5.5), raftZ = s.pos.z + side.z * (c.wing.span * 0.42 + 5.5);
      const wy = this.world.groundHeight(raftX, raftZ);
      const raft = new THREE.Group();
      const torus = new THREE.Mesh(new THREE.TorusGeometry(2.1, 0.55, 10, 18), new THREE.MeshStandardMaterial({ color: 0xf26b2a, roughness: 0.7 }));
      torus.rotation.x = Math.PI / 2; raft.add(torus);
      const floor = new THREE.Mesh(new THREE.CylinderGeometry(1.8, 1.8, 0.15, 18), new THREE.MeshStandardMaterial({ color: 0x2e3840, roughness: 0.8 })); floor.position.y = -0.25; raft.add(floor);
      raft.position.set(raftX, wy + 0.35, raftZ); this.scene.add(raft);
      this.raft = raft;
      chosen.forEach((mi, i) => {
        const p = manifest[mi]; const ch = makeCharacter(p.kind === 'crew' ? 'flightcrew' : 'passenger', rng, { dotColor: '#5ee06e' });
        ch.manifestId = p.id; ch.name = p.name; ch.seat = p.seat; ch.condition = 'ok';
        const a = (i / chosen.length) * Math.PI * 2;
        const x = raftX + Math.cos(a) * 1.25, z = raftZ + Math.sin(a) * 1.25;
        ch.place(x, wy + 0.12, z, Math.atan2(-Math.cos(a), -Math.sin(a)));
        ch.state = 'safe'; ch.setPose('wave'); ch.phase = rng() * 6; ch.bob = true;
        ch.setDot('ok', '#5ee06e'); ch.dot.scale.set(0.5, 0.5, 1);
        this.scene.add(ch.group); this.chars.push(ch);
      });
      for (const p of manifest) p.condition = 'ok';
      return;
    }

    chosen.forEach((mi, i) => {
      const p = manifest[mi];
      const ch = makeCharacter(p.kind === 'crew' ? 'flightcrew' : 'passenger', rng, { dotColor: '#5ee06e' });
      ch.manifestId = p.id; ch.name = p.name; ch.seat = p.seat;
      const hard = this._touched?.hard;
      const cond = hard && rng() < 0.25 ? 'injured' : 'ok';
      p.condition = cond; ch.condition = cond;
      ch.setDot(cond, cond === 'ok' ? '#5ee06e' : '#ffb347'); ch.dot.scale.set(0.5, 0.5, 1);
      const dx = doorBase.x + side.x * (i * 1.1) - fwd.x * (i * 1.4), dz = doorBase.z + side.z * (i * 1.1) - fwd.z * (i * 1.4);
      const gy = this.world.groundHeight(dx, dz);
      ch.place(dx, gy + ch.standY, dz, Math.atan2(side.x, side.z));
      const tx = safeX + side.x * (i * 1.15) + (rng() - .5) * 2, tz = safeZ + side.z * (i * 1.15) + (rng() - .5) * 2;
      ch.walkTo(tx, tz, 'evac', 2.5 + rng() * 0.9);
      this.scene.add(ch.group); this.chars.push(ch);
    });
    for (const p of manifest) if (p.condition !== 'injured') p.condition = 'ok';
    // two rescue crew waiting near the assembly point
    for (let i = 0; i < 2; i++) {
      const ch = makeCharacter('rescue', rng);
      const x = safeX + side.x * 7 + (i ? 2.4 : -2.2), z = safeZ + side.z * 7 + (i ? 2.4 : -2.2);
      ch.place(x, this.world.groundHeight(x, z) + ch.standY, z, Math.atan2(-side.x, -side.z));
      ch.state = 'safe'; ch.setPose('wave'); ch.phase = rng() * 5;
      ch.setDot('rescuer', '#6fd3ff'); ch.dot.scale.set(0.46, 0.46, 1);
      this.scene.add(ch.group); this.rescue.push(ch);
    }
  }

  _manifestStats() {
    let ok = 0, injured = 0, critical = 0;
    for (const p of this.manifest) {
      if (p.condition === 'injured') injured++;
      else if (p.condition === 'critical') critical++;
      else ok++;
    }
    const total = this.manifest.length;
    return { total, ok, injured, critical, accounted: ok + injured + critical };
  }

  _buildCrashResult(reason, severity, water) {
    const stats = this._manifestStats();
    const c = this.cfg;
    const label = water ? 'DITCHED — WRECKED' : 'CRASHED';
    this.pendingResult = {
      outcome: 'crashed', title: label, reason, severity, water,
      scenario: this.scenario, aircraft: c,
      stats: {
        touchdownFpm: this.touchdownFpm, maxG: this.maxG, maxSpeedKt: Math.round(this.maxSpeedKt),
        flightTime: this.flightTime, distanceKm: this.distanceFlown / 1000, manifest: stats,
        hull: 0, wingsLost: (!this.comp.wingL.attached || !this.comp.wingR.attached)
      },
      lines: [
        `${c.name} broke up on impact — ${stats.total} souls were aboard.`,
        water ? 'Wreckage settled in the water; survivors are being recovered.' : 'Emergency crews reached the wreck within minutes.'
      ]
    };
  }

  _completeLanding(kind) {
    if (this.mode !== 'flight') return;
    const s = this.state, c = this.cfg;
    const hard = !!this._touched?.hard, belly = !!this._touched?.belly;
    this.mode = kind === 'ditched' ? 'ditched' : 'landed';
    this.slowmo = 0.4; this.resultTimer = 0; this.resultsShown = false;
    this.flags.landingTouchdown = false;
    this.events.resultPending?.(true);
    this.audio?.chime();
    const stats = this._manifestStats();
    // all aboard are safe; hard landing may leave a few bumps and bruises
    if (!hard) for (const p of this.manifest) p.condition = 'ok';
    else for (const p of this.manifest) if (p.condition !== 'injured') p.condition = 'ok';
    const st = this._manifestStats();
    const fpm = this.touchdownFpm;
    let title = kind === 'ditched' ? 'DITCHED — ALL ABOARD SAFE' : hard ? 'LANDED — HARD BUT SAFE' : belly ? 'BELLY LANDING — SAFE' : 'LANDED — ALL ABOARD SAFE';
    if (kind === 'ditched') title = 'DITCHED — ALL ABOARD SAFE';
    if (this.scenario.id === 'approach' && fpm < 180 && !hard) title = 'BUTTER! — PERFECT LANDING';
    if (this.scenario.id === 'engine' && !hard) title = 'DEADSTICK LANDING — UNBELIEVABLE';
    this.pendingResult = {
      outcome: kind, title, reason: hard ? 'Hard touchdown' : belly ? 'Belly landing' : 'Safe landing',
      severity: 0, water: kind === 'ditched', scenario: this.scenario, aircraft: c,
      stats: {
        touchdownFpm: fpm, maxG: this.maxG, maxSpeedKt: Math.round(this.maxSpeedKt), flightTime: this.flightTime,
        distanceKm: this.distanceFlown / 1000, manifest: st, hull: Math.round(this.comp.fuselage.health), hard, belly
      },
      lines: [
        `${c.name} came to rest ${hard ? 'after a punishing touchdown' : 'smoothly'} with ${st.accounted} of ${st.total} aboard.`,
        `Touchdown rate ${Math.abs(fpm)} ft/min · peak load ${this.maxG.toFixed(1)} G · ${Math.round(this.flightTime)} s airborne.`
      ]
    };
    this._spawnEvacuation(kind);
    this.radio(kind === 'ditched' ? 'Everyone is out and in the raft. Coast guard is on station.' : 'Everyone is off the aircraft. Emergency services are with you. Well done.', 'CABIN PA', 'info');
  }

  // =========================================================================
  // Rings, debris, effects & systems
  // =========================================================================
  _updateRings(dt) {
    if (!this.rings.length) return;
    const s = this.state;
    for (const r of this.rings) {
      if (r.passed) { r.mesh.material.opacity *= Math.exp(-dt * 3.5); if (r.mesh.material.opacity < 0.02) r.mesh.visible = false; continue; }
      const isNext = r.index === this.waypointIndex;
      r.mesh.visible = true;
      r.mesh.material.opacity += ((isNext ? 0.72 : 0.28) - r.mesh.material.opacity) * Math.min(1, dt * 4);
      r.mesh.material.color.setHex(isNext ? 0x6fe4ff : 0xffd36b);
      r.mesh.rotation.z += dt * 0.25;
      if (this.mode === 'flight' && r.index === this.waypointIndex) {
        const n = new THREE.Vector3(0, 0, 1).applyQuaternion(r.mesh.quaternion);
        const rel = _v1.copy(s.pos).sub(r.pos);
        const along = rel.dot(n), radial = Math.sqrt(Math.max(0, rel.lengthSq() - along * along));
        if (Math.abs(along) < Math.max(5, s.groundSpeed * 0.035) && radial < r.radius * 1.02) {
          r.passed = true; this.waypointIndex++;
          this.audio?.chime(); this.events.toast?.(`GATE ${r.index + 1} — ${r.name.toUpperCase()}`);
          const left = this.rings.filter(x => !x.passed).length;
          this.radio(left > 0 ? `Gate ${r.index + 1} clear. ${left} landmark gate${left > 1 ? 's' : ''} remaining.` : 'All five landmark gates complete. Outstanding flying!', 'TOWER', 'info');
        }
      }
    }
  }

  _updateDebris(dt) {
    if (!this.debris.length) return;
    for (const d of this.debris) {
      if (!d.alive) continue;
      d.vel.y -= G * dt;
      const dragK = d.inWater ? 2.4 : 0.1;
      d.vel.multiplyScalar(Math.exp(-dragK * dt * (d.isCore ? 1.3 : 0.9)));
      d.mesh.position.addScaledVector(d.vel, dt);
      const wl = d.omega.length();
      if (wl > 1e-4) {
        _q2.setFromAxisAngle(_v1.copy(d.omega).normalize(), Math.min(wl * dt, 0.35));
        d.mesh.quaternion.premultiply(_q2);
      }
      const px = d.mesh.position.x, py = d.mesh.position.y, pz = d.mesh.position.z;
      const gh = this.world.groundHeight(px, pz);
      const water = this.world.isWaterSurface(px, pz);
      const floor = gh + d.rest * (water ? (d.isCore ? 0.6 : 0.42) : 0.5);
      if (py < floor) {
        const vn = d.vel.y;
        d.mesh.position.y = floor;
        if (vn < -2.5) {
          if (!d._bounced) {
            d._bounced = true;
            if (water) this.fx.splash(px, gh, pz, clamp(0.6 + d.radius * 0.18, 0.6, 2)); else this.fx.dust(px, gh, pz, clamp(0.5 + d.radius * 0.15, 0.5, 1.8), 4);
            this.audio?.thud(clamp(0.3 + d.radius * 0.12, 0.3, 0.9));
            d._bounced = true;
          }
        }
        d.vel.y = vn < -1.5 ? -vn * (water ? 0.08 : 0.2) : 0;
        const fr = Math.exp(-(water ? 2.1 : 4.2) * dt);
        d.vel.x *= fr; d.vel.z *= fr;
        d.omega.multiplyScalar(Math.exp(-(water ? 2.4 : 4.6) * dt));
        d.inWater = water;
        if (d.vel.lengthSq() < 0.12) { d.vel.set(0, 0, 0); d.omega.multiplyScalar(0.86); d.settled = true; }
        // smother fires under water
        if (water) { d.fire = Math.max(0, d.fire - dt * 0.6); }
        // hitting a fuel tank?
        for (const b of this.world.breakables) {
          if (b.broken) continue;
          if (Math.hypot(px - b.x, pz - b.z) < b.r + d.radius * 0.5 && py < b.y + b.h * 0.6 + d.radius) this._hitBreakable(b);
        }
      } else { d.inWater = false; }
      // ongoing fire / smoke from burning debris
      if ((d.fire > 0.08 || d.smoke > 0) && !d.inWater) {
        d.emitterT -= dt;
        if (d.emitterT <= 0) {
          const core = d.isCore;
          d.emitterT = core ? 0.045 : (d.fire > 0.5 ? 0.16 : 0.3);
          const hx = px + (Math.random() - .5) * d.radius, hz = pz + (Math.random() - .5) * d.radius, hy = py + Math.random() * (core ? this.cfg.radius : d.radius * 0.5);
          if (d.fire > 0.3 && Math.random() < d.fire) {
            this.fx.fire(hx, hy, hz, (Math.random() - .5) * 2, 2.5 + Math.random() * 4, (Math.random() - .5) * 2, { size0: (0.9 + Math.random() * 1.4) * Math.max(0.7, this.cfg.radius * 0.5), size1: 4 + Math.random() * 5, life: 0.5 + Math.random() * 0.5 });
          }
          if (Math.random() < 0.75) {
            const scloth = core ? 1.1 : 0.6;
            this.fx.smoke(hx, hy + 1.5, hz, (Math.random() - .5) * 2 + 1.2, 3.5 + Math.random() * 4.5, (Math.random() - .5) * 2 + 0.6,
              { dark: 0.03, light: 0.26, size0: (3 + Math.random() * 3) * scloth * Math.max(0.8, this.cfg.radius * 0.55), size1: (16 + Math.random() * 16) * scloth * Math.max(0.8, this.cfg.radius * 0.5), life: 5 + Math.random() * 5, alpha: 0.62, buoy: 2.2, drag: 0.42, grav: -0.2 });
          }
        }
      }
    }
  }

  _updateCharacters(dt) {
    const obstacles = [...this.debris.map(d => ({ x: d.mesh.position.x, z: d.mesh.position.z, r: Math.max(0.6, d.radius * 0.45) }))];
    // survivors / evacuees
    for (const ch of this.chars) {
      if (ch.bob) {
        const gh = this.world.groundHeight(ch.group.position.x, ch.group.position.z);
        ch.phase += dt; ch.group.position.y = gh + 0.12 + Math.sin(this.time * 1.6 + ch.phase) * 0.08;
        ch.armR.rotation.z = -2.4 + Math.sin(this.time * 3 + ch.phase) * 0.22;
        continue;
      }
      const ev = ch.update(dt, this.world, obstacles);
      if (ev) {
        if (ev.water) this.fx.splash(ev.x, ev.y, ev.z, 0.5); else this.fx.dust(ev.x, ev.y, ev.z, 0.45, 3);
        if (ev.speed > 4) this.audio?.thud(clamp(ev.speed * 0.06, 0.1, 0.35));
      }
      // organic dots float above each character
      if (ch.dot) { ch.dot.position.y = 1.26 + Math.sin(this.time * 2.2 + ch.phase) * 0.04; }
    }
    // rescue crew behaviour
    for (const ch of this.rescue) {
      if (ch.state === 'safe') {
        const gh = this.world.groundHeight(ch.group.position.x, ch.group.position.z);
        ch.group.position.y += (gh + ch.standY - ch.group.position.y) * Math.min(1, dt * 8);
        ch.armR.rotation.z = -2.4 + Math.sin(this.time * 3 + ch.phase) * 0.22; ch.armR.rotation.x = 0.1;
        if (ch.dot) ch.dot.position.y = 1.26 + Math.sin(this.time * 2.2 + ch.phase) * 0.04;
        continue;
      }
      if (ch.state === 'rescuing') {
        const was = ch.rescueTimer;
        const ev = ch.update(dt, this.world, obstacles);
        if (ch.rescueTimer > 2.3 && was <= 2.3 && ch.victim && !ch.victim.rescued) {
          ch.victim.rescued = true; ch.victim.setDot('rescued', '#6fd3ff');
          ch.victim.state = 'down';
          this.events.toast?.(`${ch.victim.name || 'Survivor'} reached by rescue crew`);
          ch.victim = null; ch.state = 'evacDone'; ch._idle = 0;
        }
        continue;
      }
      if (ch.state === 'evacDone') {
        ch._idle = (ch._idle || 0) + dt;
        if (ch._idle > 1.2) { this._assignRescueTarget(ch); }
        continue;
      }
      // walking toward victim/wreck — check overlap with a downed victim
      const ev = ch.update(dt, this.world, obstacles);
      if (ch.state === 'rescuing') {
        // attach nearest downed non-ok victim
        const victims = this.chars.filter(v => v.state === 'down' && !v.rescued && v.condition !== 'ok');
        if (victims.length) {
          victims.sort((a, b) => a.group.position.distanceToSquared(ch.group.position) - b.group.position.distanceToSquared(ch.group.position));
          ch.victim = victims[0]; ch.victim.rescued = true; // reserved
        }
      } else if (ch.state === 'rescueWalk' && !ch.target) { this._assignRescueTarget(ch); }
      if (ch.dot) ch.dot.position.y = 1.26 + Math.sin(this.time * 2.2 + ch.phase) * 0.04;
    }
  }

  _updateFlightFx(dt) {
    const s = this.state, c = this.cfg, M = this.model;
    if (!M || this.mode !== 'flight') return;
    const q = s.quat;
    // engine smoke & fire
    for (const e of M.engines) {
      const comp = this.comp[`engine${e.index}`];
      if (!comp) continue;
      const f = comp.health / comp.maxHealth;
      if (!e.alive || f < 0.55) {
        if (Math.random() < (e.alive ? 0.55 : 0.7)) {
          const wp = _v1.set(e.x, e.y, e.z).applyQuaternion(q).add(s.pos);
          const back = _v2.copy(s.vel).multiplyScalar(0.22);
          this.fx.smoke(wp.x, wp.y, wp.z, back.x + (Math.random() - .5) * 2, 1.2 + Math.random() * 2, back.z + (Math.random() - .5) * 2,
            { dark: e.alive ? 0.2 : 0.03, light: e.alive ? 0.5 : 0.24, size0: 1.5 + c.radius, size1: 6 + c.radius * 5, alpha: e.alive ? 0.35 : 0.62, life: 2 + Math.random() * 2 });
        }
        if ((!e.alive || f < 0.2) && Math.random() < 0.65) {
          const wp = _v1.set(e.x, e.y + 0.1, e.z).applyQuaternion(q).add(s.pos);
          this.fx.fire(wp.x, wp.y, wp.z, s.vel.x * 0.35, s.vel.y * 0.35 + 1.5, s.vel.z * 0.35, { size0: 0.6 + c.radius * 0.55, size1: 3 + c.radius * 2.6, life: 0.35 + Math.random() * 0.3 });
        }
      }
    }
    // damaged fuselage smoke
    const hullFrac = this.comp.fuselage.health / this.comp.fuselage.maxHealth;
    if (hullFrac < 0.55 && Math.random() < 0.5) {
      const wp = _v1.set((Math.random() - .5) * c.radius, -c.radius * 0.2 + Math.random() * c.radius, (Math.random() - .5) * c.length * 0.6).applyQuaternion(q).add(s.pos);
      this.fx.smoke(wp.x, wp.y, wp.z, s.vel.x * 0.2, 1, s.vel.z * 0.2, { dark: 0.06, light: 0.3, size0: 1.4 + c.radius * 0.6, size1: 5 + c.radius * 4, alpha: 0.42, life: 2.2 });
    }
    // high-G wingtip vapour
    if (s.gForce > c.gLimit * 0.62 && s.airspeed > c.stallSpeed * 1.7 && Math.random() < 0.6) {
      for (const side of [-1, 1]) {
        const id = side < 0 ? 'wingL' : 'wingR';
        if (!this.comp[id].attached) continue;
        const wp = _v1.set(side * c.wing.span * 0.47, c.wing.y + Math.tan(c.wing.dihedral * DEG) * c.wing.span * 0.47, c.wing.z).applyQuaternion(q).add(s.pos);
        this.fx.glow(wp.x, wp.y, wp.z, 0, 0, 0, { rgb: [0.85, 0.93, 1.0], size0: 0.5 + c.radius * 0.4, size1: 0.2, life: 0.22, alpha: 0.4, grav: 0, drag: 2 });
      }
    }
    // water spray when skimming waves
    const gh = this.world.groundHeight(s.pos.x, s.pos.z);
    if (this.world.isWaterSurface(s.pos.x, s.pos.z) && s.pos.y - gh < c.radius + 3 && s.groundSpeed > 8 && Math.random() < 0.5) {
      this.fx.smoke(s.pos.x + (Math.random() - .5) * c.wing.span * 0.5, gh + 0.5, s.pos.z + (Math.random() - .5) * c.length * 0.5, s.vel.x * 0.15, 2, s.vel.z * 0.15, { dark: 0.6, light: 0.92, tint: [0.82, 0.92, 1.0], size0: 1.5, size1: 8, alpha: 0.4, life: 1.2, buoy: -0.1, grav: 5 });
    }
  }

  _updateSystems(dt) {
    const s = this.state, c = this.cfg, M = this.model;
    if (!M) return;
    const warn = [];
    const up = _v1.set(0, 1, 0).applyQuaternion(s.quat), fwd = _v2.set(0, 0, -1).applyQuaternion(s.quat), right = _v3.set(1, 0, 0).applyQuaternion(s.quat);
    s.bank = Math.asin(clamp(right.y, -1, 1)) * 180 / Math.PI;
    s.pitch = Math.asin(clamp(fwd.y, -1, 1)) * 180 / Math.PI;
    s.heading = (Math.atan2(fwd.x, -fwd.z) * 180 / Math.PI + 360) % 360;
    s.rollAngle = s.bank; s.pitchAngle = s.pitch;
    const gh = this.world.groundHeight(s.pos.x, s.pos.z);
    s.agl = Math.max(0, s.pos.y - gh - c.gear.height * 0.8);
    // remember that we have genuinely left the ground (enables touchdown scoring)
    if (!s.onGround && s.pos.y - gh > c.gear.height + 2.5) s.wasAir = true;
    const kt = s.airspeed * 1.94384;
    const t = this.time, latch = this.warnLatch;
    if (this.mode === 'flight' && !s.onGround) {
      if (s.stalled && s.agl > 1.5) warn.push('STALL');
      else if (kt > 4 && s.agl > 1.5 && kt < c.stallSpeed * 1.94384 * 1.08) warn.push('LOW SPEED');
      const look = Math.max(45, s.airspeed * 3.2);
      const tAhead = this.world.groundHeight(s.pos.x + fwd.x * look, s.pos.z + fwd.z * look);
      const futureY = s.pos.y + s.vel.y * 2.0;
      if ((tAhead + 18 > futureY && s.airspeed > c.stallSpeed * 0.75) || (s.agl < 28 && s.vel.y < -7 && s.airspeed > c.stallSpeed)) {
        warn.push('TERRAIN — PULL UP');
        if (!(latch.gpws > t - 0.85)) { latch.gpws = t; this.audio?.gpws(); }
      }
      if (kt > c.vne * 1.94384 * 1.01) warn.push('OVERSPEED');
      if (Math.abs(s.gForce) > c.gLimit) warn.push('G LIMIT');
      if (s.overstress > 0.25) warn.push('AIRFRAME STRESS');
    }
    this.warnings = warn;
    for (const w of ['STALL', 'OVERSPEED', 'G LIMIT']) {
      if (warn.includes(w) && !(latch[w] > t - 0.6)) { latch[w] = t; this.audio?.alert(); }
    }
    if (warn.includes('STALL') && !(latch.stallRadio > t - 6)) { latch.stallRadio = t; this.radio('STALL, STALL! Lower the nose and add power!', 'COCKPIT', 'danger'); }
    if (warn.includes('OVERSPEED') && !(latch.overspeedRadio > t - 8)) { latch.overspeedRadio = t; this.radio('Overspeed! Pull back the throttles!', 'COCKPIT', 'danger'); }
    if (this._touched?.hard && this.mode === 'flight' && !s.onGround === false && !(latch.hardLatch)) { /* handled at touchdown */ }

    // crack decals
    const ck = this.comp.cockpit, hull = this.comp.fuselage;
    const crackAmt = clamp(1 - ck.health / 70, 0, 1);
    for (const m of M.crackMeshes) { m.visible = crackAmt > 0.15 && !this.inspect; m.material.opacity = 0.45 + crackAmt * 0.5; }
    // cabin emergency lighting
    const em = this.flags.emergencyLight;
    if (em) setCabinLighting(M, '#ff5a4a', this.inspect ? 2.2 : 1.2);
    M.navLights[2].visible = this.mode !== 'menu' && (Math.sin(t * 4.2) > 0.2);
    // gear animation
    if (M.gearGroup.visible) {
      const target = s.gearDown ? 1 : 0;
      this.gearDeployVis += clamp(target - this.gearDeployVis, -dt * 0.75, dt * 0.75);
      M.gearDeploy = this.gearDeployVis;
      M.gearGroup.scale.y = 0.12 + 0.88 * this.gearDeployVis;
    }
    if (this._orbitLanding === undefined) this._orbitLanding = true;
  }

  // =========================================================================
  // Main per-frame update
  // =========================================================================
  update(dtRaw) {
    const dt = Math.min(0.05, Math.max(0.0001, dtRaw));
    this.time += dt;
    if (this.mode === 'menu') {
      this.world.update(dt, this.camera.position, this.time);
      this.updateMenuCamera(dt);
      this.fx.update(dt);
      return;
    }
    if (this.paused) return;

    const s = this.state, c = this.cfg, M = this.model;
    const slow = this.slowmo > 0.001 ? this.slowmo : 1;
    this.slowmo = Math.max(0, this.slowmo - dt * 0.55);
    const sdt = dt * slow;

    if (this.mode === 'flight') {
      this.flightTime += sdt;
      this._readControls(sdt);
      this._acc = (this._acc || 0) + sdt;
      const step = 1 / 120; let it = 0;
      while (this._acc >= step && it < 6 && this.mode === 'flight') {
        this._physicsStep(step); this._acc -= step; it++;
      }
      if (it >= 6) this._acc = 0;
      // stats
      this.maxG = Math.max(this.maxG, Math.abs(s.gForce));
      this.maxSpeedKt = Math.max(this.maxSpeedKt, s.airspeed * 1.94384);
      this.peakAlt = Math.max(this.peakAlt, s.pos.y);
      this.distanceFlown += s.groundSpeed * sdt;
      // control feel & chase camera shake from turbulence
      if (this.wind.turb > 0.3) this.shake = Math.max(this.shake, this.wind.turb * 0.16);
    }

    // timers (scenario callouts) run while airborne or rolling
    for (const tm of this.timers) {
      if (tm.done) continue; tm.t -= sdt;
      if (tm.t <= 0) { tm.done = true; tm.fn(); }
    }

    if (M) {
      if (this.mode === 'flight' || this.mode === 'landed' || this.mode === 'ditched') {
        M.root.position.copy(s.pos); M.root.quaternion.copy(s.quat);
      }
      const windmill = this.mode === 'flight' && s.airspeed > c.stallSpeed * 0.7;
      animatePropulsion(M, this.mode === 'flight' ? this.throttle : 0, sdt, windmill);
      // fade thrusters when crashed
    }
    if (this.mode === 'flight') this._updateFlightFx(sdt);
    this._updateSystems(dt);
    this._updateRings(dt);
    this._updateDebris(sdt);
    this._updateCharacters(sdt);

    // free-flight landing stability check
    if (this.mode === 'flight' && this.flags.landingTouchdown && !s.onGround) {
      // bounced back into the air; reset the touch flag only if well clear
      if (s.agl > 6) { this.flags.landingTouchdown = false; this.flags.ditchKind = false; }
    }

    // mode timers → results
    if (this.mode === 'crashed' || this.mode === 'landed' || this.mode === 'ditched') {
      this.resultTimer += dt;
      if (this.mode === 'crashed') {
        this.crashTimer += dt;
        // flickering fire light over the wreck
        const core = this.debris.find(d => d.isCore);
        const focus = core ? core.mesh.position : this.crashSite;
        const water = this.flags.crashWater;
        const flick = 0.75 + 0.25 * Math.sin(this.time * 13.7) + 0.12 * Math.sin(this.time * 31);
        this.crashLight.position.set(focus.x, Math.max(focus.y, this.world.groundHeight(focus.x, focus.z)) + 4 + c.radius, focus.z);
        this.crashLight.intensity = water ? 0 : (1 - Math.min(1, this.crashTimer / 30)) * (c.radius > 2 ? 900 : 300) * flick;
        this.crashLight.distance = 200 + c.length * 6;
        // initial extra bursts
        if (this.crashTimer < 2.2 && Math.random() < 0.08) {
          this.fx.explosion(focus.x + (Math.random() - .5) * c.radius * 2, Math.max(focus.y, this.world.groundHeight(focus.x, focus.z)) + 1, focus.z + (Math.random() - .5) * c.radius * 2, 0.7 + Math.random() * 0.5, null);
          this.audio?.explosion(0.5);
        }
        if (this.flags.emergencyLight !== true) this.flags.emergencyLight = true;
        if (this.resultTimer > 5.4 && !this.resultsShown) { this.resultsShown = true; if (this.pendingResult) this.events.results(this.pendingResult); }
      } else {
        this.crashLight.intensity *= Math.exp(-dt * 2);
        if (this.resultTimer > 6.0 && !this.resultsShown) { this.resultsShown = true; if (this.pendingResult) this.events.results(this.pendingResult); }
      }
    }

    // world / fx / audio
    this.world.update(dt, this.camera.position, this.time);
    this.fx.update(sdt);
    if (this.shake > 0) this.shake = Math.max(0, this.shake - dt * (1.2 + this.shake * 0.9));
    this.audio?.update({ rpm: this.throttle, speed: s.groundSpeed, crashed: this.mode === 'crashed' });
    this._updateFlightCamera(dt);
  }

  exitToMenu() {
    this._clearRun();
    if (this.raft) { this.scene.remove(this.raft); this.raft = null; }
    this.crashLight.intensity = 0;
    this.mode = 'menu'; this.paused = false; this.inspect = false; this.slowmo = 0; this.shake = 0;
    this.warnings = []; this.throttle = 0; this._snapCam = true;
    this.world.setWeather('golden', true);
    this.buildMenuAircraft(this.menuCfg);
  }
}
