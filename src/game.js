// Core game integration: renderer, player, patrol vehicle, shifts, CAD scenes, traffic stops and booking.
import * as THREE from 'three';
import { World } from './world.js';
import { TrafficSystem, disposeObject } from './traffic.js';
import { AmbientSystem } from './ambient.js';
import { AudioSys } from './audio.js';
import { UI } from './ui.js';
import { createVehicle, updateVehicleVisuals, civilianSpec } from './models-vehicle.js';
import { createHuman, animateHuman, randomCivilian } from './models-human.js';
import { createDog, animateDog, createCone, createHelicopter, animateHeli } from './models-extra.js';
import { createCall, scenePlan } from './dispatch.js';
import { POIS, CITATIONS } from './calls.js';
import { VEHICLES, GARAGE_ORDER, RANKS, DIVISIONS, DISTRICT_LABELS, clamp, lerp, angleLerp, fmtMoney, ROAD_Y, pick } from './data.js';
import * as State from './state.js';

const SIREN_NAMES = ['Wail', 'Yelp', 'Hi-Lo', 'Priority'];
const DISP_LABEL = { resolved: 'Resolved', advised: 'Advised & Cleared', unfounded: 'Unfounded', citation: 'Citation Issued' };
const WEATHER_BY_SHIFT = ['clear', 'clear', 'cloudy', 'rain', 'mist', 'fog', 'storm', 'wind'];
const HQ_POINTS = [{ x: -150, z: -196 }, { x: -168, z: -180 }];
const HQ_RADIUS = 26;
const SHIFT_MIN_PER_SEC = 0.75;

const _nextFrame = () => new Promise((resolve) => {
  if (typeof requestAnimationFrame === 'function') requestAnimationFrame(() => resolve());
  else setTimeout(resolve, 16);
});

const dateLabel = () => new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
const wrapAngle = (a) => { while (a > Math.PI) a -= Math.PI * 2; while (a < -Math.PI) a += Math.PI * 2; return a; };

export class Game {
  constructor() {
    this.mode = 'loading';
    this.profile = State.loadProfile();
    this.audio = new AudioSys();
    this.ui = new UI(this);

    this.scene = null; this.camera = null; this.renderer = null; this.world = null; this.traffic = null;
    this.player = null; this.carRoot = null; this.k9 = null; this.heli = null;
    this.calls = []; this.currentCall = null; this.currentStop = null; this.custody = null;
    this.context = null;
    this.keys = new Set();
    this.camYaw = Math.PI / 2; this.camPitch = 0.24; this.camZoom = 1; this.lastLookAt = -9999;
    this.camPos = new THREE.Vector3();
    this.rankUpText = '';
    this.dispatchTimer = 12; this.saveTimer = 0; this.hudTimer = 0; this.stepSoundT = 0;
    this.crashCooldown = 0; this.hornCooldown = 0;
    this._last = 0; this._menuT = 0; this._caseSeq = 0;
    this._tutorialShown = false;
    this._stopCaseSeq = 0;
    this._sceneCache = new Map();
    this._lastTime = performance.now();
  }

  /* ============================================================ BOOT */
  async init() {
    this.ui.init();
    this.ui.setLoading(0.06, 'Initializing radio systems…');
    await _nextFrame();

    const canvas = document.getElementById('game');
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: this.profile.settings.quality !== 'low', powerPreference: 'high-performance' });
    this.applyQuality();
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 0.8;
    this.renderer.shadowMap.enabled = this.profile.settings.quality !== 'low';
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.1, 2600);
    this.camera.position.set(-150, 24, -140);

    this.ui.setLoading(0.16, 'Surveying Harris County…');
    await _nextFrame();
    this.world = new World(this.scene, this.renderer);
    this.world.quality = this.profile.settings.quality || 'high';
    this.world.onThunder = () => { this.audio.play('thunder'); };
    this.ui.setLoading(0.3, 'Building streets and districts…');
    await _nextFrame();
    this.world.build();
    this.ui.setLoading(0.62, 'Opening the roads…');
    await _nextFrame();

    this.audio.setVolumes(this.profile.settings);
    this.ui.applyTouchMode();

    this.traffic = new TrafficSystem(this.world, this.scene);
    this.ui.setLoading(0.74, 'Deploying units and city life…');
    await _nextFrame();
    this.ambient = new AmbientSystem(this.world, this.scene, this.traffic);
    this.traffic.ambient = this.ambient;
    console.info('[Ambient] city life manifest', this.ambient.manifest);
    this.ui.setLoading(0.82, 'Deploying units and pedestrians…');
    await _nextFrame();

    this.initPlayer();
    this.initAmbientHeli();
    this.syncK9();
    this.restoreSession();
    this.bindEvents();

    this.ui.setLoading(0.94, 'Going in service…');
    await _nextFrame();

    this.camYaw = Math.PI / 2;
    this.camPos.copy(this.camera.position);
    this.mode = 'menu';
    this.world.setWeather('clear', true);
    this.ui.setLoading(1, 'Ready');
    setTimeout(() => this.ui.hideLoading(), 180);
    this.ui.showMenu();
    this.ui.refreshMenu();
    this._last = performance.now();
    requestAnimationFrame((t) => this.loop(t));
  }

  applyQuality() {
    const q = this.profile.settings.quality || 'high';
    const dpr = window.devicePixelRatio || 1;
    const ratio = q === 'low' ? 1 : q === 'medium' ? Math.min(dpr, 1.5) : Math.min(dpr, 2);
    this.renderer.setPixelRatio(ratio);
    this.renderer.setSize(window.innerWidth, window.innerHeight, false);
  }

  /* ============================================================ PLAYER / VEHICLE */
  initPlayer() {
    const human = createHuman({ uniform: this.profile.uniform, accessories: this.profile.accessories || {} });
    this.scene.add(human);
    this.player = {
      pos: new THREE.Vector3(-150, 0.19, -198.3),
      yaw: Math.PI / 2, inVehicle: false, speed: 0, human, vehicle: null,
    };

    this.carRoot = createVehicle(VEHICLES[this.profile.vehicleId] || VEHICLES.patrol_sedan, { npc: false });
    this.scene.add(this.carRoot);
    this.player.vehicle = {
      pos: new THREE.Vector3(-150, ROAD_Y, -196), yaw: Math.PI / 2,
      speed: 0, throttle: 0, steer: 0, braking: false, accelVis: 0,
      lightsOn: false, sirenOn: false, sirenMode: 0, spec: VEHICLES[this.profile.vehicleId] || VEHICLES.patrol_sedan,
      root: this.carRoot, doorOpen: false, roll: 0,
    };
    this.placeCarAt(this.player.vehicle.pos.x, this.player.vehicle.pos.z, this.player.vehicle.yaw);
    this.placeHumanAt(this.player.pos.x, this.player.pos.z, this.player.yaw);
  }

  placeCarAt(x, z, yaw) {
    const v = this.player.vehicle;
    if (!v) return;
    v.pos.set(x, ROAD_Y, z); v.yaw = yaw;
    v.root.position.copy(v.pos); v.root.rotation.y = yaw;
  }

  placeHumanAt(x, z, yaw) {
    const p = this.player;
    p.pos.set(x, 0.19, z); p.yaw = yaw;
    p.human.position.copy(p.pos); p.human.rotation.set(0, yaw, 0);
  }

  rebuildVehicle() {
    const v = this.player.vehicle;
    const x = v ? v.pos.x : -150, z = v ? v.pos.z : -196, yaw = v ? v.yaw : Math.PI / 2;
    if (this.carRoot) { disposeObject(this.carRoot); }
    const spec = VEHICLES[this.profile.vehicleId] || VEHICLES.patrol_sedan;
    const root = createVehicle(spec, { npc: false });
    this.scene.add(root);
    this.carRoot = root;
    this.player.vehicle = {
      pos: new THREE.Vector3(x, ROAD_Y, z), yaw, speed: 0, throttle: 0, steer: 0, braking: false, accelVis: 0,
      lightsOn: false, sirenOn: false, sirenMode: 0, spec, root, doorOpen: false, roll: 0,
    };
    root.position.set(x, ROAD_Y, z); root.rotation.y = yaw;
  }

  initAmbientHeli() {
    this.heli = createHelicopter({ paint: 0xf1f3f5, paint2: 0x14305a });
    this.heli.position.set(150, 95, 60);
    this.scene.add(this.heli);
  }

  syncK9() {
    const k = this.profile.k9;
    if (k?.adopted) {
      if (!this.k9) {
        this.k9 = createDog(k.breed || 'shepherd', k.name || 'Rex');
        this.scene.add(this.k9);
        this.k9.position.set(this.player.pos.x + 1.2, 0.16, this.player.pos.z + 0.8);
      }
      this.k9.visible = !this.player.inVehicle;
    } else if (this.k9) {
      disposeObject(this.k9);
      this.k9 = null;
    }
  }

  /* ============================================================ EVENT BINDINGS */
  bindEvents() {
    window.addEventListener('keydown', (e) => {
      const tag = (e.target && e.target.tagName) || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.code === 'Escape') {
        if (this.ui.hasModal()) {
          const top = this.ui.topModal();
          if (top && (top.kind === 'summary' || top.kind === 'range')) return;
          this.ui.closeModal();
        } else if (this.mode === 'play') {
          this.pauseGame();
        }
        return;
      }
      if (this.mode !== 'play' || this.ui.hasModal()) return;
      if (['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
        e.preventDefault();
        this.keys.add(e.code);
      }
      if (e.repeat) return;
      switch (e.code) {
        case 'KeyF': this.toggleEnterVehicle(); break;
        case 'KeyE': this.usePrimary(); break;
        case 'KeyQ': this.toggleLights(); break;
        case 'KeyG': this.cycleSiren(); break;
        case 'KeyT': this.trafficStopAction(); break;
        case 'KeyH': this.horn(); break;
        case 'KeyC': this.openCAD(); break;
        default: break;
      }
    });
    window.addEventListener('keyup', (e) => { this.keys.delete(e.code); });
    window.addEventListener('blur', () => { this.keys.clear(); });

    document.addEventListener('pointerdown', () => {
      this.audio.unlock();
    }, { capture: true, passive: true });
    document.addEventListener('click', (e) => {
      const btn = e.target && e.target.closest ? e.target.closest('button') : null;
      if (btn && !btn.disabled) { this.audio.unlock(); this.audio.play('click'); }
    }, true);

    window.addEventListener('resize', () => this.onResize());
    window.addEventListener('beforeunload', () => this.saveState());
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) this.saveState();
    });
  }

  onResize() {
    if (!this.renderer || !this.camera) return;
    this.renderer.setSize(window.innerWidth, window.innerHeight, false);
    this.camera.aspect = window.innerWidth / Math.max(1, window.innerHeight);
    this.camera.updateProjectionMatrix();
  }

  onLookDelta(dx, dy) {
    if (this.mode !== 'play') return;
    const sens = this.profile.settings.sensitivity || 1;
    this.camYaw = wrapAngle(this.camYaw - dx * 0.0045 * sens);
    const inv = this.profile.settings.invertY ? -1 : 1;
    this.camPitch = clamp(this.camPitch + inv * dy * 0.0034 * sens, -0.12, 0.9);
    this.lastLookAt = performance.now();
  }

  onWheelDelta(delta) {
    if (this.mode !== 'play') return;
    this.camZoom = clamp(this.camZoom + delta * 0.0008, 0.62, 1.55);
  }

  onModalChange() {
    // Keep input state clean whenever a modal opens or closes.
    this.keys.clear();
    if (!this.ui.hasModal() && this.mode === 'play') this.audio.unlock();
  }

  onTouchModeChanged() { /* layout hook */ }

  /* ============================================================ SAVE / PROFILE */
  saveState() {
    if (!this.profile) return;
    if (this.player && this.profile.shift?.active) this.profile.session = this.captureSession();
    else if (this.mode === 'menu' && !this.profile.shift?.active) this.profile.session = null;
    State.saveProfile(this.profile);
  }

  // Serializes the active patrol (position, custody, calls) into the profile so a reload resumes the shift.
  captureSession() {
    const p = this.player, v = p.vehicle;
    const round = (n) => Math.round(n * 100) / 100;
    return {
      x: round(p.pos.x), z: round(p.pos.z), yaw: round(p.yaw), inVehicle: !!p.inVehicle,
      vehicle: v ? { x: round(v.pos.x), z: round(v.pos.z), yaw: round(v.yaw), lightsOn: !!v.lightsOn, sirenOn: !!v.sirenOn, sirenMode: v.sirenMode || 0 } : null,
      camYaw: round(this.camYaw), camPitch: round(this.camPitch), camZoom: round(this.camZoom),
      custody: this.custody ? JSON.parse(JSON.stringify(this.custody)) : null,
      currentCallId: this.currentCall?.id ?? null,
      calls: this.calls.filter((c) => c.state !== 'cleared').map((c) => ({
        id: c.id, number: c.number, templateId: c.templateId, code: c.code, title: c.title, priority: c.priority, kind: c.kind,
        desc: c.desc, caller: c.caller, xp: c.xp, theme: c.theme, evidenceLabel: c.evidenceLabel, cctv: c.cctv, ems: !!c.ems, fire: !!c.fire,
        poi: c.poi, address: c.address, x: c.x, z: c.z, anchor: c.anchor, state: c.state, stepIndex: c.stepIndex,
        steps: (c.steps || []).map((s) => ({ label: s.label, kind: s.kind, done: !!s.done, log: s.log, completedAt: s.completedAt || null })),
        evidence: (c.evidence || []).map((e) => ({ ...e })), caseId: c.caseId || null, willArrest: !!c.willArrest,
        arrested: !!c.arrested, booked: !!c.booked, hasSubject: !!c.hasSubject, timeLabel: c.timeLabel,
        officer: c.officer, badge: c.badge, logs: (c.logs || []).slice(-20),
      })),
    };
  }

  restoreSession() {
    const s = this.profile?.session;
    if (!s || !this.profile.shift?.active || !this.player) return;
    try {
      const p = this.player, v = p.vehicle;
      const num = (n, fallback = 0) => (typeof n === 'number' && Number.isFinite(n) ? n : fallback);
      if (s.vehicle && typeof s.vehicle.x === 'number') {
        this.placeCarAt(num(s.vehicle.x, -150), num(s.vehicle.z, -196), num(s.vehicle.yaw, Math.PI / 2));
        v.lightsOn = !!s.vehicle.lightsOn; v.sirenOn = !!s.vehicle.sirenOn; v.sirenMode = num(s.vehicle.sirenMode, 0);
      }
      if (typeof s.x === 'number') this.placeHumanAt(num(s.x, -150), num(s.z, -198.3), num(s.yaw, Math.PI / 2));
      if (s.inVehicle && s.vehicle) {
        p.inVehicle = true; p.human.visible = false;
        p.pos.set(v.pos.x, ROAD_Y, v.pos.z); p.yaw = v.yaw;
        if (this.k9) this.k9.visible = false;
      }
      this.camYaw = num(s.camYaw, Math.PI / 2); this.camPitch = clamp(num(s.camPitch, 0.24), -0.12, 0.9); this.camZoom = clamp(num(s.camZoom, 1), 0.62, 1.55);
      this.camPos.set(p.pos.x - Math.sin(this.camYaw) * 4, 3.2, p.pos.z - Math.cos(this.camYaw) * 4);
      this.custody = s.custody && s.custody.person ? s.custody : null;

      this.clearAllCalls();
      for (const raw of Array.isArray(s.calls) ? s.calls : []) {
        if (!raw || typeof raw.x !== 'number' || typeof raw.z !== 'number' || !Array.isArray(raw.steps) || !raw.steps.length) continue;
        const call = { ...raw, scene: null, stepIndex: Math.min(raw.steps.length, Math.max(0, num(raw.stepIndex, 0))), evidence: Array.isArray(raw.evidence) ? raw.evidence : [], logs: Array.isArray(raw.logs) ? raw.logs : [] };
        if (call.state === 'on_scene') {
          this.stageCallScene(call);
          if (call.arrested && call.scene?.suspect) { call.scene.suspect.mode = 'cuffed'; call.scene.suspect.root.userData.mode = 'cuffed'; }
        } else if (call.state !== 'enroute') call.state = 'pending';
        this.calls.push(call);
      }
      this.currentCall = this.calls.find((c) => c.id === s.currentCallId) || null;
      if (this.currentCall) {
        const col = this.currentCall.priority === 1 ? 0xef4c52 : 0xffc247;
        this.world.setWaypoint(this.currentCall.x, this.currentCall.z, col);
        if (this.currentCall.state === 'enroute' && this.profile.settings.showRoute) this.world.setRoute(this.player.pos, { x: this.currentCall.x, z: this.currentCall.z });
      }
      if (this.currentStop) this.endCurrentStop(false);
    } catch (err) {
      console.warn('Could not restore patrol session', err);
      this.profile.session = null;
      this.calls = []; this.currentCall = null; this.custody = null;
    }
  }

  clockMin() {
    return this.profile?.shift?.active ? (this.profile.shift.clock || State.SHIFT_START_MIN) : State.SHIFT_START_MIN;
  }

  currentDistrict() {
    const pos = this.player?.pos || { x: -150, z: -196 };
    const key = this.world?.districtAt(pos.x, pos.z);
    return DISTRICT_LABELS[key] || 'Harris County';
  }

  giveXp(amount) {
    const res = State.addXp(this.profile, amount);
    if (res.promoted.length) {
      const last = res.promoted[res.promoted.length - 1];
      this.rankUpText = `Promoted to ${last.name}!`;
      this.ui.toast(`PROMOTED — ${last.name}`, 'gold', 5200);
      this.ui.radio(`Command: Congratulations, you are promoted to ${last.name}.`);
      this.audio.play('promotion');
    }
    return res;
  }

  giveMoney(amount, sound = false) {
    const g = State.addMoney(this.profile, amount);
    if (g > 0 && sound) this.audio.play('cash');
    return g;
  }

  awardStats() {
    const newly = State.checkStatAchievements(this.profile);
    for (const a of newly) {
      this.ui.toast(`Achievement unlocked — ${a.name}`, 'gold', 4200);
      this.audio.play('confirm');
    }
    if (newly.length) this.saveState();
    return newly;
  }

  /* ============================================================ SHIFT FLOW */
  startOrResumeShift() {
    if (this.mode === 'play') return;
    if (this.mode === 'summary') { this.startNextShift(); return; }
    this.audio.unlock();
    const p = this.profile;
    if (p.shift.active) this.resumeShift(); else this.beginNewShift();
  }

  beginNewShift() {
    const p = this.profile, s = p.shift;
    s.active = true;
    s.clock = State.SHIFT_START_MIN;
    s.elapsed = 0; s.earned = 0; s.xpEarned = 0; s.callsDone = 0; s.stopsDone = 0;
    s.citations = 0; s.arrests = 0; s.evidence = 0; s.distance = 0;
    this.resetRuntimeForShift();
    this.setupShiftWeather();
    this.placePlayerAtHQ();
    this.enterPlayMode(true);
    this.ui.toast(`Shift ${s.number} started — 2:00 PM to 8:00 PM`, 'gold', 3600);
    this.ui.radio('Dispatch: All units, shift is in service. Units clear for calls.');
    if (p.settings.tutorial && p.stats.shifts === 0 && !this._tutorialShown) {
      this._tutorialShown = true;
      this.ui.openModal('tutorial');
    }
    this.saveState();
  }

  resumeShift() {
    if (!this.player) return;
    this.setupShiftWeather();
    this.enterPlayMode(false);
    this.ui.toast(`Shift ${this.profile.shift.number} resumed — welcome back`, 'info', 3000);
    this.dispatchTimer = Math.min(this.dispatchTimer, 8);
  }

  resetRuntimeForShift() {
    this.clearAllCalls();
    this.endCurrentStop(false);
    this.custody = null;
    this.currentCall = null;
    this.currentStop = null;
    this.dispatchTimer = 11;
    this.world.clearRoute();
    this.world.clearWaypoint();
  }

  setupShiftWeather() {
    const key = WEATHER_BY_SHIFT[(Math.max(1, this.profile.shift.number) - 1) % WEATHER_BY_SHIFT.length] || 'clear';
    this.world.setWeather(key, true);
  }

  placePlayerAtHQ() {
    const p = this.player, v = p.vehicle;
    p.inVehicle = false;
    p.human.visible = true;
    p.speed = 0;
    if (v) {
      v.lightsOn = false; v.sirenOn = false; v.sirenMode = 0; v.speed = 0; v.throttle = 0; v.steer = 0;
      this.placeCarAt(-150, -196, Math.PI / 2);
    }
    this.placeHumanAt(-150, -198.3, Math.PI / 2);
    this.camYaw = Math.PI / 2; this.camPitch = 0.24; this.camZoom = 1;
    if (this.camPos) this.camPos.set(-157, 3.2, -198.3);
    if (this.k9) { this.k9.visible = p.k9?.adopted; this.k9.position.set(-148.6, 0.16, -197.4); }
  }

  enterPlayMode(fresh) {
    this.mode = 'play';
    this.ui.clearModals();
    this.ui.showHud();
    this.ui.hideMenu();
    this.audio.unlock();
    this.audio.play('confirm');
    this.dispatchTimer = fresh ? 11 : Math.min(this.dispatchTimer || 8, 8);
    this._last = performance.now();
    if (this.world && this.world.weatherKey === 'clear' && !fresh) {
      // weather stays whatever was selected for this shift
    }
  }

  pauseGame() {
    if (this.mode !== 'play') return;
    this.ui.openModal('pause');
  }

  goMainMenu() {
    if (!this.profile) return;
    this.world?.clearRoute();
    this.world?.clearWaypoint();
    this.saveState();
    this.mode = 'menu';
    this.keys.clear();
    this.ui.showMenu();
  }

  confirmEndShift() {
    if (!this.profile.shift.active) { this.ui.toast('No active shift.', 'info'); return; }
    const s = this.profile.shift;
    this.ui.openModal('confirm', {
      kicker: 'END SHIFT', title: `End Shift ${s.number}?`,
      sub: `${Math.round(State.SHIFT_END_MIN - (s.clock || State.SHIFT_START_MIN))} game minutes remaining`,
      text: 'End your patrol now, file your reports and collect your salary. Any open calls will be handed to the next shift.',
      confirmLabel: 'END SHIFT & COLLECT SALARY',
      onConfirm: () => this.endShift(false),
    });
  }

  endShift(auto = false) {
    const p = this.profile, s = p.shift;
    if (!s.active) return;
    const rank = State.rankInfo(p.xp).rank;
    const salary = rank?.salary || 980;
    const shiftNumber = s.number;
    const dateStr = dateLabel();
    const stats = {
      calls: s.callsDone || 0, stops: s.stopsDone || 0, citations: s.citations || 0,
      arrests: s.arrests || 0, evidence: s.evidence || 0,
      distance: +(((s.distance || 0) / 1609.34).toFixed(1)),
    };
    const xpEarned = s.xpEarned || 0;
    const unbooked = !!this.custody;
    const unresolved = this.calls.filter((c) => c.state !== 'cleared').length;

    p.money = (p.money || 0) + salary;
    p.stats.shifts = (p.stats.shifts || 0) + 1;
    p.history = p.history || [];
    p.history.unshift({
      type: 'shift',
      text: `Shift ${shiftNumber} complete — ${fmtMoney(salary)} salary • ${stats.calls} call${stats.calls === 1 ? '' : 's'} cleared`,
      date: dateStr,
    });
    if (unbooked) p.history.unshift({ type: 'arrest', text: `Custody transfer — ${this.custody.person.name} handed to oncoming shift`, date: dateStr });

    this.clearAllCalls();
    this.endCurrentStop(false);
    this.custody = null;
    this.currentCall = null;
    this.currentStop = null;
    p.session = null;
    this.world.clearRoute();
    this.world.clearWaypoint();
    if (this.player) {
      this.player.inVehicle = false;
      this.player.human.visible = true;
      this.player.speed = 0;
      if (this.player.vehicle) { this.player.vehicle.speed = 0; this.player.vehicle.sirenOn = false; this.player.vehicle.lightsOn = false; }
    }

    // Advance to the next shift while inactive.
    const nextNumber = shiftNumber + 1;
    p.shift = {
      number: nextNumber, active: false, clock: State.SHIFT_START_MIN, elapsed: 0, earned: 0, xpEarned: 0,
      callsDone: 0, stopsDone: 0, citations: 0, arrests: 0, evidence: 0, distance: 0,
    };

    this.awardStats();
    this.saveState();
    this.mode = 'summary';
    this.ui.setHudVisible(false);
    this.ui.clearModals();
    this.ui.openModal('summary', {
      title: auto ? 'End of Shift — Tour Complete' : 'Tour of Duty Ended',
      shiftNumber, date: State.shiftDateLabel({ shift: { number: shiftNumber } }),
      subtitle: 'HARRIS COUNTY POLICE • PATROL DIVISION',
      salary, xpEarned, stats, unbooked, unresolved,
    });
    this.audio.play('success');
  }

  startNextShift() {
    this.ui.clearModals();
    this.mode = 'menu';
    this.beginNewShift();
  }

  resetSave() {
    this.clearAllCalls();
    this.endCurrentStop(false);
    this.custody = null;
    this.currentCall = null; this.currentStop = null;
    if (this.k9) { disposeObject(this.k9); this.k9 = null; }
    this.profile = State.resetProfile();
    State.saveProfile(this.profile);
    this.audio.setVolumes(this.profile.settings);
    this.rankUpText = '';
    this._tutorialShown = false;
    if (this.world) { this.world.clearRoute(); this.world.clearWaypoint(); }
    if (this.player) {
      this.player.inVehicle = false; this.player.human.visible = true; this.player.speed = 0;
      if (this.carRoot) disposeObject(this.carRoot);
      this.carRoot = createVehicle(VEHICLES[this.profile.vehicleId], { npc: false });
      this.scene.add(this.carRoot);
      this.player.vehicle = {
        pos: new THREE.Vector3(-150, ROAD_Y, -196), yaw: Math.PI / 2, speed: 0, throttle: 0, steer: 0, braking: false, accelVis: 0,
        lightsOn: false, sirenOn: false, sirenMode: 0, spec: VEHICLES[this.profile.vehicleId], root: this.carRoot, doorOpen: false, roll: 0,
      };
      this.placeCarAt(-150, -196, Math.PI / 2);
      this.placeHumanAt(-150, -198.3, Math.PI / 2);
      this.camYaw = Math.PI / 2; this.camPitch = 0.24; this.camZoom = 1;
    }
    this.mode = 'menu';
    this.keys.clear();
    this.ui.clearModals();
    this.ui.applyTouchMode();
    this.ui.showMenu();
    this.ui.refreshMenu();
    this.ui.toast('Career reset — new officer profile created', 'info', 3200);
  }

  /* ============================================================ EMERGENCY CONTROLS */
  toggleLights() {
    if (this.mode !== 'play') return;
    if (!this.player?.inVehicle) { this.ui.toast('Emergency lights are controlled from your patrol unit.', 'info', 2200); return; }
    const v = this.player.vehicle;
    v.lightsOn = !v.lightsOn;
    if (!v.lightsOn) v.sirenOn = false;
    this.ui.toast(v.lightsOn ? 'Emergency lights ON' : 'Emergency lights OFF', v.lightsOn ? 'info' : 'info', 1600);
    this.audio.play('click');
  }

  cycleSiren() {
    if (this.mode !== 'play') return;
    if (!this.player?.inVehicle) { this.ui.toast('Siren is controlled from your patrol unit.', 'info', 2200); return; }
    const v = this.player.vehicle;
    if (!v.sirenOn) {
      v.sirenOn = true; v.sirenMode = 0; v.lightsOn = true;
      this.ui.toast('Siren ON — Wail', 'info', 1600);
      this.audio.play('siren');
    } else if (v.sirenMode >= SIREN_NAMES.length - 1) {
      v.sirenOn = false;
      this.ui.toast('Siren OFF', 'info', 1500);
      this.audio.play('click');
    } else {
      v.sirenMode++;
      this.ui.toast(`Siren — ${SIREN_NAMES[v.sirenMode]}`, 'info', 1600);
      this.audio.play('siren');
    }
  }

  horn() {
    if (this.mode !== 'play' || !this.player?.inVehicle) return;
    const now = performance.now();
    if (now - this.hornCooldown < 550) return;
    this.hornCooldown = now;
    this.audio.play('horn');
  }

  toggleEnterVehicle() {
    if (this.mode !== 'play' || this.ui.hasModal()) return;
    if (this.player.inVehicle) this.exitVehicle();
    else this.tryEnterVehicle();
  }

  tryEnterVehicle() {
    const p = this.player, v = p.vehicle;
    if (!v) return false;
    const d = Math.hypot(p.pos.x - v.pos.x, p.pos.z - v.pos.z);
    if (d > 5.2) { this.ui.toast('Walk to your patrol unit to enter it.', 'info', 1800); return false; }
    p.inVehicle = true;
    p.human.visible = false;
    p.pos.set(v.pos.x, ROAD_Y, v.pos.z);
    p.yaw = v.yaw;
    this.camYaw = v.yaw;
    if (this.k9) this.k9.visible = false;
    this.audio.play('confirm');
    this.ui.toast(`${v.spec.name || 'Patrol unit'} — lights Q, siren G, stop T`, 'info', 2400);
    return true;
  }

  exitVehicle() {
    const p = this.player, v = p.vehicle;
    if (!p.inVehicle) return;
    if (Math.abs(v.speed) > 6) { this.ui.toast('Slow down before exiting the vehicle.', 'info', 2000); return; }
    // step out on the driver side (left of forward vector)
    const lx = Math.cos(v.yaw), lz = -Math.sin(v.yaw);
    const target = { x: v.pos.x + lx * 2.2, z: v.pos.z + lz * 2.2 };
    this.world.resolveCircle(target, 0.5);
    p.inVehicle = false;
    v.speed = 0; v.throttle = 0; v.braking = false;
    v.doorOpen = true;
    setTimeout(() => { if (p.vehicle) p.vehicle.doorOpen = false; }, 900);
    this.placeHumanAt(target.x, target.z, v.yaw);
    this.camYaw = v.yaw;
    if (this.k9) { this.k9.visible = true; this.k9.position.set(target.x + 1, 0.16, target.z + 0.8); }
    this.audio.play('click');
  }

  /* ============================================================ PRIMARY INTERACTION */
  usePrimary() {
    if (this.mode !== 'play' || this.ui.hasModal()) return;
    if (this.context && typeof this.context.act === 'function') { this.context.act(); return; }
    if (this.player.inVehicle) { this.exitVehicle(); return; }
  }

  updateContext() {
    if (this.mode !== 'play' || this.ui.hasModal()) { this.context = null; return; }
    const p = this.player, pos = p.pos;
    let best = null;
    const consider = (c) => {
      if (!best || c.priority > best.priority || (c.priority === best.priority && c.dist < best.dist)) best = c;
    };

    if (this.custody && this.nearHQ()) {
      consider({
        key: 'E', short: 'BOOK', type: 'book', priority: 10, dist: 0,
        text: `Book ${this.custody.person.name} at HCP HQ Intake`,
        act: () => this.openBooking(),
      });
    }

    if (!p.inVehicle) {
      if (this.currentStop?.car) {
        const d = Math.hypot(pos.x - this.currentStop.car.x, pos.z - this.currentStop.car.z);
        if (d < 13) {
          consider({
            key: 'E', short: 'TALK', type: 'stop', priority: 8, dist: d,
            text: `Talk to driver — ${this.currentStop.record.driver.name}`,
            act: () => this.openStopPanel(),
          });
        }
      }
      for (const call of this.calls) {
        if (call.state !== 'on_scene') continue;
        const d = Math.hypot(pos.x - call.x, pos.z - call.z);
        if (d < 16) {
          consider({
            key: 'E', short: 'WORK', type: 'call', priority: 7, dist: d,
            text: `Work scene — ${call.title}`,
            act: () => this.openCallPanel(call),
          });
        }
      }
      if (this.player.vehicle) {
        const d = Math.hypot(pos.x - p.vehicle.pos.x, pos.z - p.vehicle.pos.z);
        if (d < 5.0) {
          consider({
            key: 'E', short: 'ENTER', type: 'enter', priority: 3, dist: d,
            text: `Enter ${p.vehicle.spec.name || 'patrol unit'} (F)`,
            act: () => this.tryEnterVehicle(),
          });
        }
      }
      if (this.ambient) {
        const ped = this.ambient.findNearbyPed(pos, 2.8);
        if (ped) {
          const d = Math.hypot(pos.x - ped.x, pos.z - ped.z);
          consider({
            key: 'E', short: 'TALK', type: 'ped', priority: 2, dist: d,
            text: `Talk to ${ped.name}`,
            act: () => {
              const line = this.ambient.talkTo(ped);
              this.ui.toast(line, 'info', 4600);
              this.audio.play('radio');
            },
          });
        }
      }
    } else if (this.currentStop) {
      const d = Math.hypot(pos.x - this.currentStop.car.x, pos.z - this.currentStop.car.z);
      if (d < 16) {
        consider({
          key: 'E', short: 'STOP', type: 'stop', priority: 8, dist: d,
          text: 'Pull over — exit and approach the driver (F)',
          act: () => { this.exitVehicle(); },
        });
      }
    }
    this.context = best;
  }

  /* ============================================================ CALLS / CAD */
  findCall(id) {
    return this.calls.find((c) => c.id === id) || null;
  }

  nearestOpenCall() {
    let best = null, score = Infinity;
    const p = this.player?.pos || { x: -150, z: -196 };
    for (const c of this.calls) {
      if (c.state === 'cleared') continue;
      const d = Math.hypot(c.x - p.x, c.z - p.z);
      const s = d + (c.priority - 1) * 140;
      if (s < score) { score = s; best = c; }
    }
    return best;
  }

  distanceToCall(call) {
    const p = this.player?.pos || { x: -150, z: -196 };
    return Math.hypot(call.x - p.x, call.z - p.z);
  }

  divisionBonusFor(call) {
    try { return State.divisionBonus(call, this.profile); } catch (e) { return 1; }
  }

  callPayFor(call) {
    const base = call.priority === 1 ? 95 : call.priority === 2 ? 60 : 35;
    const bonus = this.profile.division === 'traffic' && ['traffic', 'accident', 'major'].includes(call.kind) ? 1.15 : 1;
    return Math.round((base + call.xp * 0.12) * bonus);
  }

  createNewCall() {
    if (this.calls.filter((c) => c.state !== 'cleared').length >= 4) return null;
    const call = createCall(this.profile, this.clockMin(), this.calls.map((c) => c.poi.id));
    call.id = call.id; // provisional id from counter
    this.calls.push(call);
    this.ui.radio(`ALL UNITS: ${call.code} — ${call.title} at ${call.poi.name}. Priority ${call.priority}.`);
    this.audio.play('dispatch');
    const pri = call.priority === 1 ? 'danger' : call.priority === 2 ? 'warn' : 'info';
    this.ui.toast(`New CAD call — ${call.code} ${call.title}`, pri, 3600);
    return call;
  }

  requestAssignment() {
    if (this.mode !== 'play' || !this.profile.shift.active) return;
    if (this.calls.length >= 4) { this.ui.toast('CAD queue is full — clear an active call first.', 'warn'); this.audio.play('error'); return; }
    const call = this.createNewCall();
    if (call) this.ui.toast(`Assignment received — ${call.number}`, 'info', 2400);
    this.saveState();
  }

  openCAD() {
    if (this.mode !== 'play' || this.ui.hasModal()) return;
    this.ui.openModal('mdt');
    this.audio.play('open');
  }

  respondToCall(call) {
    if (!call || call.state === 'cleared') return;
    if (this.currentCall && this.currentCall !== call && this.currentCall.state === 'enroute') {
      this.currentCall.state = 'pending';
    }
    this.currentCall = call;
    if (call.state !== 'on_scene') call.state = 'enroute';
    if (call.state === 'on_scene') { this.world.setWaypoint(call.x, call.z, 0xffc247); this.world.clearRoute(); }
    else {
      this.world.setWaypoint(call.x, call.z, call.priority === 1 ? 0xef4c52 : 0xffc247);
      if (this.profile.settings.showRoute) this.world.setRoute(this.player.pos, { x: call.x, z: call.z });
      else this.world.clearRoute();
    }
    this.ui.toast(`En route — ${call.number} ${call.title} (${Math.round(this.distanceToCall(call))} m)`, 'info', 2600);
    this.ui.radio(`Unit responding to ${call.code} at ${call.poi.name}.`);
    this.audio.play('radio');
  }

  openCallPanel(call) {
    if (this.mode !== 'play') return;
    if (!call) return;
    this.currentCall = call;
    if (call.state === 'on_scene') {
      if (!call.scene) this.stageCallScene(call);
      this.ui.openModal('call', { id: call.id });
      this.audio.play('open');
    } else {
      this.respondToCall(call);
    }
  }

  arriveOnCall(call) {
    if (!call || call.state === 'on_scene' || call.state === 'cleared') return;
    call.state = 'on_scene';
    call.arrivedAt = Date.now();
    this.currentCall = call;
    this.stageCallScene(call);
    this.world.clearRoute();
    this.world.setWaypoint(call.x, call.z, 0xffc247);
    this.ui.toast(`On scene — ${call.title}`, 'gold', 3000);
    this.ui.radio(`Unit on scene at ${call.poi.name}.`);
    this.audio.play('radio');
    this.openCallPanel(call);
  }

  stageCallScene(call) {
    if (!call || call.scene) return;
    const plan = scenePlan(call);
    const anchor = { x: call.x, z: call.z };
    const objects = [];
    const actors = [];
    const scene = { objects, actors, anchor, suspect: null };
    const surfaceY = 0.17;

    const addRoot = (root) => { this.scene.add(root); objects.push(root); return root; };
    const place = (x, z, radius = 0.55) => {
      const pos = { x: anchor.x + x, z: anchor.z + z };
      this.world.resolveCircle(pos, radius);
      return pos;
    };
    const faceAnchor = (x, z) => Math.atan2(anchor.x - x, anchor.z - z);

    for (const a of plan.actors) {
      const baseLook = randomCivilian();
      const opts = { ...baseLook, role: a.role === 'suspect' ? 'suspect' : a.role === 'ems' ? 'ems' : a.role === 'fire' ? 'fire' : 'civilian' };
      const root = createHuman(opts);
      const pos = place(a.dx, a.dz, 0.55);
      root.position.set(pos.x, a.lying ? 0.34 : surfaceY, pos.z);
      root.rotation.y = faceAnchor(pos.x, pos.z);
      if (a.lying) root.rotation.x = -Math.PI / 2;
      addRoot(root);
      const entry = { root, mode: a.mode || 'idle', role: a.role, lying: !!a.lying, baseX: pos.x, baseZ: pos.z };
      actors.push(entry);
      if (a.role === 'suspect') {
        entry.person = State.randomPerson();
        scene.suspect = entry;
      }
    }

    // Civilian / involved vehicles for the scene.
    const carSpecs = [];
    if (plan.cars) {
      carSpecs.push({ dx: -4.2, dz: 4.0, yaw: 0.7, cls: 'sedan' });
      carSpecs.push({ dx: 4.4, dz: -4.6, yaw: -0.5, cls: 'suv' });
    }
    if (['disabled', 'parking', 'obstruction'].includes(call.theme) || (call.theme === 'reckless' && !plan.cars)) {
      carSpecs.push({ dx: 2.4, dz: -3.6, yaw: 0.25, cls: call.theme === 'parking' ? 'pickup' : 'sedan' });
    }
    for (const cs of carSpecs) {
      const spec = civilianSpec({ cls: cs.cls, paint: pick([0xcfd2d6, 0x23272d, 0x8a1f24, 0x1c3e66, 0x6d737b, 0xe8e5df]) });
      const car = createVehicle(spec, { npc: true });
      const pos = place(cs.dx, cs.dz, 2.0);
      car.position.set(pos.x, ROAD_Y, pos.z);
      car.rotation.y = cs.yaw;
      addRoot(car);
    }

    // Emergency service vehicles.
    if (call.ems) {
      const amb = createVehicle(VEHICLES.ambulance, { npc: true });
      const pos = place(6.4, 3.6, 2.0);
      amb.position.set(pos.x, ROAD_Y, pos.z);
      amb.rotation.y = faceAnchor(pos.x, pos.z);
      addRoot(amb);
    }
    if (call.fire) {
      const fire = createVehicle(VEHICLES.fire, { npc: true });
      const pos = place(-7.2, -4.4, 2.4);
      fire.position.set(pos.x, ROAD_Y, pos.z);
      fire.rotation.y = faceAnchor(pos.x, pos.z);
      addRoot(fire);
    }

    // Cones / perimeter.
    if (plan.cones) {
      const count = 10;
      for (let i = 0; i < count; i++) {
        const ang = (i / count) * Math.PI * 2 + 0.3;
        const r = 7.4 + (i % 2) * 1.6;
        const pos = place(Math.cos(ang) * r, Math.sin(ang) * r, 0.35);
        const cone = createCone();
        cone.position.set(pos.x, 0.07, pos.z);
        addRoot(cone);
      }
    }

    // Small evidence marker when the call expects evidence.
    if (call.evidenceLabel) {
      const mark = createCone();
      const pos = place(2.1, 0.6, 0.35);
      mark.position.set(pos.x, 0.08, pos.z);
      mark.scale.setScalar(0.55);
      addRoot(mark);
    }

    call.scene = scene;
    this._sceneCache.set(call.id, scene);
  }

  unstageCallScene(call) {
    if (!call?.scene) return;
    for (const root of call.scene.objects) disposeObject(root);
    call.scene = null;
    this._sceneCache.delete(call.id);
  }

  clearAllCalls() {
    for (const c of this.calls) {
      this.unstageCallScene(c);
      c.state = 'cleared';
    }
    this.calls.length = 0;
    this.currentCall = null;
    this.world?.clearRoute();
    this.world?.clearWaypoint();
  }

  completeStep() {
    if (this.mode !== 'play') return;
    const call = this.currentCall;
    if (!call || call.state !== 'on_scene') return;
    const step = call.steps[call.stepIndex];
    if (!step || step.done) return;
    if (step.kind === 'arrest' && this.custody) {
      this.ui.toast('You are already transporting a suspect — book them at HQ first.', 'warn', 3000);
      this.audio.play('error');
      return;
    }
    step.done = true;
    step.completedAt = Date.now();
    call.logs.push({ t: Date.now(), label: step.label, text: step.log });
    call.stepIndex++;

    if (step.kind === 'evidence') this.collectCallEvidence(call, step);
    else if (step.kind === 'arrest') this.arrestSuspectFromCall(call);
    else if (step.kind === 'ems') { this.ui.toast('EMS on scene — patient care transferred.', 'info', 2400); this.audio.play('confirm'); }
    else this.audio.play('click');

    if (call.stepIndex >= call.steps.length) {
      this.ui.toast('Field actions complete — choose a disposition to clear the call.', 'gold', 3200);
    }
    this.awardStats();
    this.saveState();
  }

  ensureCallCase(call) {
    const p = this.profile;
    let kase = call.caseId ? p.cases.find((c) => c.number === call.caseId) : null;
    if (kase) return kase;
    call.caseId = State.makeCaseNumber(p);
    this._caseSeq++;
    kase = {
      id: Date.now() + this._caseSeq, number: call.caseId, title: call.title, status: 'open',
      opened: dateLabel(), closed: null, callNumber: call.number, poi: call.poi?.name || '',
      evidence: [], disposition: null,
    };
    p.cases.unshift(kase);
    return kase;
  }

  collectCallEvidence(call, step) {
    const p = this.profile;
    if (call.evidence.length > 0) { this.audio.play('evidence'); return; }
    const kase = this.ensureCallCase(call);
    const number = State.makeEvidenceNumber(p);
    const label = call.evidenceLabel || 'Scene photograph and documentation';
    const ev = { number, label, time: Date.now(), date: dateLabel(), call: call.number, caseNumber: kase.number };
    call.evidence.push(ev);
    kase.evidence.push({ number, label, date: ev.date });
    p.records.evidence.unshift(ev);
    p.stats.evidence = (p.stats.evidence || 0) + 1;
    p.shift.evidence = (p.shift.evidence || 0) + 1;
    this.giveXp(20);
    this.ui.toast(`Evidence logged — ${number}: ${label}`, 'info', 3200);
    this.ui.radio(`Evidence ${number} logged to ${kase.number}.`);
    this.audio.play('evidence');
    this.awardStats();
  }

  arrestSuspectFromCall(call) {
    const p = this.profile;
    const kase = this.ensureCallCase(call);
    const person = call.scene?.suspect?.person || State.randomPerson();
    const charge = this.chargeForCall(call);
    this.custody = {
      person, charges: [charge], source: 'call', ref: call.number, callId: call.id,
      caseId: kase.number, vehicle: null, createdAt: Date.now(),
    };
    call.arrested = true;
    if (call.scene?.suspect) { call.scene.suspect.mode = 'cuffed'; call.scene.suspect.root.userData.mode = 'cuffed'; }
    this.giveXp(25);
    this.ui.toast(`${person.name} detained — transport to HCP HQ Intake for booking.`, 'gold', 3800);
    this.ui.radio(`Unit: One in custody, transporting to HCP HQ Intake.`);
    this.audio.play('confirm');
  }

  chargeForCall(call) {
    const map = {
      shoplift: 'Theft by shoplifting — Class B misdemeanor', domestic: 'Assault (family violence) — Class A misdemeanor',
      reckless: 'Reckless driving — Class B misdemeanor', accident: 'Duty upon striking attended vehicle', alarm: 'Burglary of a building',
      carthief: 'Unauthorized use of a motor vehicle', suspicious: 'Criminal trespass / suspicious activity',
      disturbance: 'Disorderly conduct — Class C misdemeanor', noise: 'Disorderly conduct — unreasonable noise',
      wasted: 'Public intoxication', traffic: 'Reckless driving', public_disturbance: 'Disorderly conduct — riot',
      lostchild: 'Endangering a child', officer: 'Interference with public duties', major: 'Failure to stop and render aid',
    };
    return map[call.theme] || map[call.kind] || `${call.title} — Class A misdemeanor`;
  }

  resolveCall(disp) {
    if (this.mode !== 'play') return false;
    const call = this.currentCall;
    if (!call || call.state !== 'on_scene') return false;
    if (call.stepIndex < call.steps.length) {
      this.ui.toast('Complete all field actions before clearing the call.', 'warn');
      this.audio.play('error');
      return false;
    }
    if (!DISP_LABEL[disp]) return false;
    const p = this.profile;
    const label = DISP_LABEL[disp];
    const dateStr = dateLabel();
    const xp = Math.max(10, Math.round(call.xp * this.divisionBonusFor(call)));
    const pay = this.callPayFor(call);
    const xpRes = this.giveXp(xp);
    this.giveMoney(pay, true);

    p.stats.calls = (p.stats.calls || 0) + 1;
    p.shift.callsDone = (p.shift.callsDone || 0) + 1;

    if (disp === 'citation') {
      p.stats.citations = (p.stats.citations || 0) + 1;
      p.shift.citations = (p.shift.citations || 0) + 1;
      p.records.citations.unshift({
        label: `${call.title} — citation issued at scene`, fine: 150, points: 1, date: dateStr,
        driver: call.scene?.suspect?.person?.name || 'Involved party', plate: '—', location: call.poi?.name || call.address,
      });
    }

    const kase = call.caseId ? p.cases.find((c) => c.number === call.caseId) : null;
    if (kase) {
      const wasClosed = kase.status === 'closed';
      kase.status = 'closed'; kase.closed = kase.closed || dateStr;
      if (!wasClosed) {
        kase.disposition = label;
        p.stats.casesClosed = (p.stats.casesClosed || 0) + 1;
      } else if (!String(kase.disposition || '').startsWith('Arrest')) {
        kase.disposition = label;
      }
    }

    const narrative = State.buildNarrative({
      ...call,
      steps: call.steps,
      evidence: call.evidence,
      arrested: call.arrested,
    }, disp, '', p);
    const record = {
      id: call.id, number: call.number, code: call.code, title: call.title, priority: call.priority,
      disposition: label, date: dateStr, xp, pay, address: call.address, evidence: call.evidence.map((e) => e.number),
      arrest: !!call.arrested, caseId: call.caseId || null, narrative,
      subject: call.scene?.suspect?.person?.name || null,
    };
    p.records.calls.unshift(record);
    p.history = p.history || [];
    p.history.unshift({ type: 'call', text: `${call.number} ${call.title} — ${label} (+${xp} XP, ${fmtMoney(pay)})`, date: dateStr });

    this.ui.toast(`Call ${call.number} cleared — ${label} • +${xp} XP • ${fmtMoney(pay)}`, 'success', 3600);
    this.ui.radio(`Dispatch: ${call.number} cleared, ${label.toLowerCase()}.`);
    this.audio.play('success');

    this.unstageCallScene(call);
    call.state = 'cleared';
    this.calls = this.calls.filter((c) => c !== call);
    this.currentCall = null;
    this.world.clearRoute();
    this.world.clearWaypoint();

    if (xpRes.promoted.length) this.saveState();
    this.awardStats();
    this.saveState();
    return true;
  }

  /* ============================================================ TRAFFIC STOPS */
  trafficStopAction() {
    if (this.mode !== 'play' || this.ui.hasModal()) return;
    if (this.currentStop) {
      const car = this.currentStop.car;
      const d = Math.hypot(this.player.pos.x - car.x, this.player.pos.z - car.z);
      if (!this.player.inVehicle && d < 14) this.openStopPanel();
      else if (this.player.inVehicle) this.ui.toast('Exit your unit and approach the driver to continue the stop.', 'info', 2600);
      else this.ui.toast(`Return to the stopped vehicle (${Math.round(d)} m away).`, 'info', 2400);
      return;
    }
    if (!this.player.inVehicle) { this.ui.toast('Get in your patrol vehicle to initiate a traffic stop.', 'info', 2400); return; }
    const v = this.player.vehicle;
    const target = this.traffic.findStopCandidate(v.pos.x, v.pos.z, v.yaw, 42);
    if (!target) { this.ui.toast('No traffic nearby — pull in behind a vehicle to stop it.', 'warn', 2600); return; }
    const ok = this.traffic.startPullOver(target, v.pos, v.yaw);
    if (!ok) { this.ui.toast('That vehicle is already stopped.', 'info'); return; }
    const record = this.traffic.makeStopRecord(target);
    const stopId = `ST-${String((this._stopCaseSeq = (this._stopCaseSeq || 0) + 1)).padStart(4, '0')}`;
    this.currentStop = { id: stopId, car: target, record, startedAt: Date.now(), stage: 'pulling', driverNpc: null, cited: [] };
    v.lightsOn = true;
    this.world.setWaypoint(target.x, target.z, 0x46b4ff);
    this.world.clearRoute();
    this.ui.toast(`Traffic stop — ${record.vehicle.plate} (${record.violations.map((x) => x.label).join(', ')})`, 'info', 3600);
    this.ui.radio(`Unit: Traffic stop, ${record.location}.`);
    this.audio.play('siren');
    return this.currentStop;
  }

  openStopPanel() {
    if (!this.currentStop) { this.ui.toast('No active traffic stop.', 'info'); return; }
    if (this.player.inVehicle) { this.ui.toast('Exit your unit to contact the driver.', 'info', 2200); return; }
    this.ui.openModal('stop');
    this.audio.play('open');
  }

  stopRequestDocs() {
    const stop = this.currentStop;
    if (!stop) return;
    const rec = stop.record;
    if (!rec.docs) {
      rec.docs = true;
      rec.notes.unshift(`Received Texas driver license from ${rec.driver.name}; address on file: ${rec.driver.address}.`);
      this.ui.toast('Driver documents received', 'info', 2000);
      this.audio.play('click');
    }
  }

  stopQuery() {
    const stop = this.currentStop;
    if (!stop) return;
    const rec = stop.record;
    if (rec.queried) return;
    rec.queried = true;
    const f = rec.flags;
    rec.notes.unshift(`NCIC / TLETS query — Reg: ${f.registration}; Insurance: ${f.insurance}; License: ${f.license}; Warrants: ${f.warrants || 'None found'}.`);
    if (f.warrants) {
      this.ui.toast(`ACTIVE WARRANT — ${f.warrants}`, 'danger', 3800);
      this.ui.radio(`Records: ${rec.vehicle.plate} returns an active warrant. Use caution.`);
      this.audio.play('radio');
    } else {
      this.ui.toast('Records check complete — no warrants.', 'info', 2400);
      this.audio.play('confirm');
    }
    this.saveState();
  }

  stopRequestBackup() {
    const stop = this.currentStop;
    if (!stop) return;
    stop.record.notes.unshift('Backup unit advised and en route (ETA 2 minutes).');
    this.ui.toast('Backup requested — Unit 2A-19 en route', 'info', 2600);
    this.ui.radio('Unit 2A-19: En route as backup to your traffic stop.');
    this.audio.play('radio');
  }

  stopCite(id) {
    const stop = this.currentStop;
    if (!stop) return null;
    const rec = stop.record;
    if (!rec.docs && !rec.queried) { this.ui.toast('Request documents or run the plates before citing.', 'warn', 2400); this.audio.play('error'); return null; }
    const cit = CITATIONS.find((c) => c.id === id);
    if (!cit) return null;
    if (stop.cited.includes(id)) { this.ui.toast('That citation has already been issued for this stop.', 'info', 2200); return null; }
    stop.cited.push(id);
    const p = this.profile;
    p.stats.citations = (p.stats.citations || 0) + 1;
    p.shift.citations = (p.shift.citations || 0) + 1;
    const dateStr = dateLabel();
    p.records.citations.unshift({
      label: cit.label, fine: cit.fine, points: cit.points, date: dateStr,
      driver: rec.driver.name, plate: rec.vehicle.plate, location: rec.location, stopId: stop.id,
    });
    p.history = p.history || [];
    p.history.unshift({ type: 'citation', text: `${cit.label} — ${rec.driver.name} (${fmtMoney(cit.fine)})`, date: dateStr });
    rec.notes.unshift(`Citation issued to ${rec.driver.name}: ${cit.label} — ${fmtMoney(cit.fine)} fine, ${cit.points} point(s).`);
    this.giveXp(25);
    this.ui.toast(`Citation issued — ${cit.label} (${fmtMoney(cit.fine)})`, 'success', 3000);
    this.audio.play('click');
    this.awardStats();
    this.saveState();
    return cit;
  }

  endCurrentStop(count = true, outcome = null) {
    const stop = this.currentStop;
    if (!stop) return;
    if (stop.car) this.traffic.releaseCar(stop.car);
    if (stop.driverNpc) { disposeObject(stop.driverNpc); stop.driverNpc = null; }
    if (count) {
      stop.record.resolved = true;
      stop.record.outcome = outcome || 'released';
    }
    this.currentStop = null;
    if (this.world) this.world.clearWaypoint();
  }

  finishStopRecord(outcome) {
    const stop = this.currentStop;
    if (!stop) return;
    const p = this.profile;
    const rec = stop.record;
    rec.resolved = true; rec.outcome = outcome;
    const dateStr = dateLabel();
    if (!stop._counted) {
      stop._counted = true;
      p.stats.stops = (p.stats.stops || 0) + 1;
      p.shift.stopsDone = (p.shift.stopsDone || 0) + 1;
    }
    p.history = p.history || [];
    p.history.unshift({
      type: 'stop',
      text: `Traffic stop ${stop.id} — ${rec.vehicle.plate} (${rec.driver.name}) — ${outcome}${stop.cited.length ? `, ${stop.cited.length} citation(s)` : ''}`,
      date: dateStr,
    });
    const stored = p.records.bookings; // ensure records object exists (no-op read)
    void stored;
    p.records.stops = p.records.stops || [];
    p.records.stops.unshift({
      id: stop.id, date: dateStr, plate: rec.vehicle.plate, driver: rec.driver.name, outcome,
      citations: stop.cited.slice(), violations: rec.violations.map((v) => v.label), location: rec.location,
    });
    // Keep the stored stop list bounded.
    if (p.records.stops.length > 80) p.records.stops.length = 80;
  }

  stopArrest() {
    if (this.mode !== 'play') return false;
    const stop = this.currentStop;
    if (!stop) return false;
    if (this.custody) { this.ui.toast('You are already transporting a suspect — book them at HQ first.', 'warn', 2800); this.audio.play('error'); return false; }
    const rec = stop.record;
    const p = this.profile;
    const charges = rec.violations.map((v) => `${v.label} — traffic offense`);
    if (rec.flags.warrants) charges.unshift(`Warrant — ${rec.flags.warrants} (${rec.driver.name})`);
    if (rec.flags.license === 'Suspended') charges.push('Driving while license suspended');
    if (!charges.length) charges.push('Traffic offense');
    this.ensureStopCase(stop);
    this.finishStopRecord('arrested');
    this.giveXp(70);
    this.custody = {
      person: rec.driver, charges, source: 'stop', ref: stop.id, callId: null,
      caseId: stop.caseId, vehicle: { ...rec.vehicle }, createdAt: Date.now(),
    };
    this.ui.toast(`${rec.driver.name} arrested — transport to HCP HQ Intake for booking.`, 'gold', 3800);
    this.ui.radio('Unit: One under arrest from traffic stop, transporting to intake.');
    this.audio.play('confirm');
    this.endCurrentStop(true, 'arrested');
    this.awardStats();
    this.saveState();
    return true;
  }

  ensureStopCase(stop) {
    const p = this.profile;
    if (stop.caseId && p.cases.some((c) => c.number === stop.caseId)) return;
    stop.caseId = State.makeCaseNumber(p);
    this._caseSeq++;
    p.cases.unshift({
      id: Date.now() + this._caseSeq, number: stop.caseId, title: `Arrest — ${stop.record.driver.name}`,
      status: 'open', opened: dateLabel(), closed: null, callNumber: stop.id,
      poi: stop.record.location, evidence: [], disposition: null,
    });
  }

  stopRelease() {
    if (this.mode !== 'play') return false;
    const stop = this.currentStop;
    if (!stop) return false;
    this.finishStopRecord('released');
    this.giveXp(35);
    this.ui.toast(`Driver released — stop ${stop.id} complete`, 'info', 2800);
    this.ui.radio(`Unit: Traffic stop ${stop.id} cleared.`);
    this.audio.play('click');
    this.endCurrentStop(true, 'released');
    this.awardStats();
    this.saveState();
    return true;
  }

  /* ============================================================ BOOKING */
  distanceToHQ() {
    const pos = this.player?.pos || { x: -150, z: -196 };
    let best = Infinity;
    for (const h of HQ_POINTS) best = Math.min(best, Math.hypot(pos.x - h.x, pos.z - h.z));
    return best;
  }

  nearHQ() {
    return this.distanceToHQ() <= HQ_RADIUS;
  }

  openBooking() {
    if (this.mode !== 'play' || this.ui.hasModal()) return;
    this.ui.openModal('booking');
    this.audio.play('open');
  }

  confirmBooking() {
    if (this.mode !== 'play') return false;
    const c = this.custody;
    if (!c) return false;
    if (!this.nearHQ()) {
      this.ui.toast(`Drive to HCP HQ Intake — ${Math.round(this.distanceToHQ())} m away.`, 'warn', 2600);
      this.audio.play('error');
      return false;
    }
    const p = this.profile;
    const dateStr = dateLabel();
    const caseNumber = c.caseId || (c.callId ? this.calls.find((x) => x.id === c.callId)?.caseId : null) || null;
    p.stats.arrests = (p.stats.arrests || 0) + 1;
    p.shift.arrests = (p.shift.arrests || 0) + 1;
    const booking = {
      id: `BK-${String((p.records.bookings?.length || 0) + 1).padStart(4, '0')}`,
      date: dateStr, name: c.person.name, dob: c.person.dob, charges: c.charges.slice(), source: c.source,
      ref: c.ref, caseId: caseNumber, vehicle: c.vehicle || null, officer: p.name,
    };
    p.records.bookings.unshift(booking);
    p.records.arrests.unshift({ ...booking, arrestDate: dateStr });
    if (caseNumber) {
      const kase = p.cases.find((k) => k.number === caseNumber);
      if (kase) {
        const wasClosed = kase.status === 'closed';
        kase.status = 'closed'; kase.closed = kase.closed || dateStr;
        kase.disposition = 'Arrest — booked at HCP Intake';
        if (!wasClosed) p.stats.casesClosed = (p.stats.casesClosed || 0) + 1;
      }
    }
    if (c.callId) {
      const call = this.calls.find((x) => x.id === c.callId);
      if (call) call.booked = true;
    }
    p.history = p.history || [];
    p.history.unshift({ type: 'arrest', text: `Booked ${c.person.name} — ${c.charges[0] || 'charges filed'} (${c.ref})`, date: dateStr });
    const xp = 120 + Math.max(0, c.charges.length - 1) * 15;
    this.giveXp(xp);
    this.ui.toast(`${c.person.name} booked at HCP Intake — +${xp} XP`, 'success', 3800);
    this.ui.radio(`Intake: ${c.person.name} processed and transferred to county custody.`);
    this.audio.play('success');
    this.custody = null;
    this.awardStats();
    this.saveState();
    return true;
  }

  /* ============================================================ CAREER / GARAGE / SETTINGS */
  selectVehicle(id) {
    const v = VEHICLES[id];
    if (!v || !GARAGE_ORDER.includes(id)) return;
    if (this.player?.inVehicle) { this.ui.toast('Exit your current unit before swapping vehicles.', 'warn', 2600); this.audio.play('error'); return; }
    const rankIndex = State.rankInfo(this.profile.xp).index;
    if (rankIndex < v.req) { this.ui.toast(`Requires rank: ${RANKS[v.req]?.name || '—'}`, 'warn', 2600); this.audio.play('error'); return; }
    if (this.profile.vehicleId === id) return;
    this.profile.vehicleId = id;
    this.rebuildVehicle();
    this.ui.toast(`${v.name} assigned — Unit ${v.unit || v.short}`, 'success', 2600);
    this.audio.play('confirm');
    this.saveState();
  }

  switchDivision(id) {
    const d = DIVISIONS.find((x) => x.id === id);
    if (!d) return;
    const rankIndex = State.rankInfo(this.profile.xp).index;
    if (rankIndex < d.req) { this.ui.toast(`Requires rank: ${RANKS[d.req]?.name || '—'}`, 'warn', 2600); this.audio.play('error'); return; }
    if (this.profile.division === id) return;
    this.profile.division = id;
    this.profile.history = this.profile.history || [];
    this.profile.history.unshift({ type: 'career', text: `Assigned to ${d.name} — ${d.bonus}`, date: dateLabel() });
    this.ui.toast(`Assigned to ${d.name}`, 'success', 2600);
    this.audio.play('confirm');
    this.saveState();
  }

  adoptK9(name, breed) {
    const p = this.profile;
    if (p.k9.adopted) return;
    if (p.money < 350) { this.ui.toast('Not enough funds — K9 adoption costs $350.', 'warn', 2600); this.audio.play('error'); return; }
    p.money -= 350;
    p.k9 = { adopted: true, name: (name || 'Rex').slice(0, 14), breed: breed || 'shepherd', bond: 40, mood: 80, energy: 80 };
    p.history = p.history || [];
    p.history.unshift({ type: 'career', text: `Adopted K9 partner ${p.k9.name}`, date: dateLabel() });
    this.syncK9();
    this.ui.toast(`K9 ${p.k9.name} joined your patrol`, 'success', 3200);
    this.audio.play('success');
    this.awardStats();
    this.saveState();
  }

  grantRangeResult(passed, hits) {
    const p = this.profile;
    if (passed) {
      p.stats.rangePassed = (p.stats.rangePassed || 0) + 1;
      this.giveXp(State.RANGE_INFO?.xp || 120);
      p.history = p.history || [];
      p.history.unshift({ type: 'training', text: `Range qualification passed (${hits}/5 targets)`, date: dateLabel() });
      this.ui.toast('Range qualified — +120 XP', 'success', 3200);
      this.audio.play('success');
    } else {
      this.ui.toast(`Range qualification failed (${hits}/5) — 4 hits required`, 'warn', 3000);
      this.audio.play('error');
    }
    this.awardStats();
    this.saveState();
  }

  setSetting(key, val) {
    const s = this.profile.settings;
    s[key] = val;
    this.audio.setVolumes(s);
    if (['touch', 'leftHanded', 'hudScale'].includes(key)) this.ui.applyTouchMode();
    if (key === 'showRoute' && !val) this.world?.clearRoute();
    if (key === 'showRoute' && val && this.currentCall && this.currentCall.state === 'enroute') {
      this.world?.setRoute(this.player.pos, { x: this.currentCall.x, z: this.currentCall.z });
    }
    this.saveState();
  }

  /* ============================================================ FRAME UPDATE */
  loop(now) {
    requestAnimationFrame((t) => this.loop(t));
    const dt = clamp((now - this._last) / 1000, 0, 0.05);
    this._last = now;
    if (!this.world || !this.player) return;

    const pausedModal = this.mode === 'play' && this.ui.hasModal();
    const simActive = this.mode === 'play' && this.profile.shift.active && !pausedModal;

    if (this.mode === 'play') {
      if (simActive) {
        this.updateShift(dt);
        this.updatePlayer(dt);
        this.updateCalls(dt);
        this.updateTrafficStop(dt);
        this.updateK9(dt);
        this.updateHeli(dt);
        this.updateContext();
        this.updateDispatch(dt);
        this.saveTimer += dt;
        if (this.saveTimer > 8) { this.saveTimer = 0; this.saveState(); }
      } else {
        this.context = null;
      }
      this.updateWorld(dt, simActive);
      this.updatePlayerCamera(dt, simActive);
      this.audio.update(dt, simActive ? {
        inVehicle: this.player.inVehicle, engine: this.player.inVehicle ? Math.max(0, this.player.vehicle.throttle) : 0,
        speed: this.player.inVehicle ? Math.abs(this.player.vehicle.speed) : 0,
        siren: this.player.inVehicle && this.player.vehicle.sirenOn,
        sirenMode: this.player.inVehicle ? this.player.vehicle.sirenMode : 0,
        rain: this.world.weather.rain, wind: this.world.weather.wind, throttleBack: false,
      } : { inVehicle: false, engine: 0, speed: 0, siren: false, sirenMode: 0, rain: this.world.weather.rain, wind: this.world.weather.wind });
      this.hudTimer += dt;
      if (this.hudTimer >= 0.08) {
        this.hudTimer = 0;
        if (!pausedModal) this.ui.updateHud(dt);
        else this.ui.updateHud(0);
      }
    } else {
      // Menu / loading / summary: cinematic orbit with living ambient traffic.
      this._menuT += dt;
      this.world.update(dt, 17.55, { x: -150, z: -180 }, this.camera);
      this.traffic.update(dt, { pos: { x: -150, z: -196 }, inVehicle: true, yaw: 0, speed: 0 }, { night: this.world.nightFactor > 0.3, wet: this.world.wet > 0.5 });
      this.updateMenuCamera(dt);
      this.updateK9(dt);
      this.updateHeli(dt);
      this.audio.update(dt, { inVehicle: false, engine: 0, speed: 0, siren: false, sirenMode: 0, rain: this.world.weather.rain, wind: this.world.weather.wind });
    }

    this.renderer.render(this.scene, this.camera);
  }

  updateShift(dt) {
    const s = this.profile.shift;
    s.clock = (s.clock || State.SHIFT_START_MIN) + dt * SHIFT_MIN_PER_SEC;
    s.elapsed = (s.elapsed || 0) + dt;
    if (s.clock >= State.SHIFT_END_MIN) {
      s.clock = State.SHIFT_END_MIN;
      this.endShift(true);
    }
  }

  updateDispatch(dt) {
    if (!this.profile.shift.active || this.mode !== 'play') return;
    this.dispatchTimer -= dt;
    if (this.dispatchTimer <= 0) {
      const open = this.calls.filter((c) => c.state !== 'cleared').length;
      if (open < 4) this.createNewCall();
      this.dispatchTimer = 34 + Math.random() * 22;
      this.ui.refreshMenu();
    }
  }

  updatePlayer(dt) {
    const p = this.player;
    if (p.inVehicle) this.updateVehicle(dt);
    else this.updateOnFoot(dt);
  }

  inputAxes() {
    const k = this.keys, joy = this.ui.joy || { x: 0, y: 0 };
    let fwd = 0, strafe = 0;
    if (k.has('KeyW') || k.has('ArrowUp')) fwd += 1;
    if (k.has('KeyS') || k.has('ArrowDown')) fwd -= 1;
    if (k.has('KeyD') || k.has('ArrowRight')) strafe += 1;
    if (k.has('KeyA') || k.has('ArrowLeft')) strafe -= 1;
    if (Math.abs(joy.x) > 0.12) strafe += joy.x;
    if (Math.abs(joy.y) > 0.12) fwd += -joy.y;
    return { fwd: clamp(fwd, -1, 1), strafe: clamp(strafe, -1, 1), brake: k.has('Space') };
  }

  updateOnFoot(dt) {
    const p = this.player, human = p.human;
    const { fwd, strafe } = this.inputAxes();
    const mag = Math.hypot(fwd, strafe);
    let speed = 0;
    if (mag > 0.06) {
      const norm = mag > 1 ? 1 / mag : 1;
      const fx = Math.sin(this.camYaw), fz = Math.cos(this.camYaw);
      const rx = -Math.cos(this.camYaw), rz = Math.sin(this.camYaw);
      const dx = fx * fwd * norm + rx * strafe * norm;
      const dz = fz * fwd * norm + rz * strafe * norm;
      const dl = Math.hypot(dx, dz) || 1;
      const moveSpeed = 5.4;
      const nx = p.pos.x + (dx / dl) * moveSpeed * dt;
      const nz = p.pos.z + (dz / dl) * moveSpeed * dt;
      const pos = { x: nx, z: nz };
      this.world.resolveCircle(pos, 0.45);
      // Soft collision with traffic cars and own unit.
      this.pushOutOfCars(pos, 0.45);
      p.pos.x = pos.x; p.pos.z = pos.z;
      p.pos.y = 0.19;
      p.yaw = Math.atan2(dx, dz);
      speed = moveSpeed;
      human.position.set(p.pos.x, 0.19, p.pos.z);
      human.rotation.set(0, p.yaw, 0);
      this.stepSoundT += dt;
      if (this.stepSoundT > 0.34) { this.stepSoundT = 0; this.audio.play('step'); }
      animateHuman(human, dt, speed, 'walk');
    } else {
      animateHuman(human, dt, 0, 'idle');
    }
    p.speed = speed;
    p.human.visible = true;
  }

  pushOutOfCars(pos, radius) {
    // own vehicle
    if (this.player?.vehicle) {
      const v = this.player.vehicle;
      const dx = pos.x - v.pos.x, dz = pos.z - v.pos.z, d = Math.hypot(dx, dz);
      const minD = 1.55 + radius;
      if (d < minD && d > 0.001) { pos.x = v.pos.x + (dx / d) * minD; pos.z = v.pos.z + (dz / d) * minD; }
    }
    if (!this.traffic) return;
    for (const car of this.traffic.cars) {
      const dx = pos.x - car.x, dz = pos.z - car.z, d = Math.hypot(dx, dz);
      const minD = 1.5 + radius;
      if (d < minD && d > 0.001) { pos.x = car.x + (dx / d) * minD; pos.z = car.z + (dz / d) * minD; }
    }
  }

  updateVehicle(dt) {
    const p = this.player, v = p.vehicle, spec = v.spec;
    const { fwd, brake } = this.inputAxes();
    const k = this.keys, joy = this.ui.joy || { x: 0, y: 0 };
    let steerIn = 0;
    if (k.has('KeyA') || k.has('ArrowLeft')) steerIn += 1;
    if (k.has('KeyD') || k.has('ArrowRight')) steerIn -= 1;
    if (Math.abs(joy.x) > 0.12) steerIn -= joy.x;
    steerIn = clamp(steerIn, -1, 1);

    v.throttle = fwd > 0.1 ? 1 : 0;
    v.braking = false;
    const maxF = spec.maxSpeed * 0.44704 * 1.06;
    const maxR = 9.5;
    let accelVis = 0;
    if (fwd > 0.1) {
      if (v.speed < -0.3) { v.speed += spec.brake * dt; v.braking = true; }
      else { const prev = v.speed; v.speed += spec.accel * dt * fwd; accelVis = v.speed - prev; }
    } else if (fwd < -0.1) {
      if (v.speed > 0.4) { v.speed -= spec.brake * dt; v.braking = true; }
      else { const prev = v.speed; v.speed += spec.accel * 0.55 * dt * fwd; accelVis = v.speed - prev; }
    } else {
      // coasting drag
      const dec = (1.4 + Math.abs(v.speed) * 0.22) * dt;
      if (Math.abs(v.speed) <= dec) v.speed = 0; else v.speed -= Math.sign(v.speed) * dec;
    }
    if (brake) {
      const dec = spec.brake * dt;
      v.braking = true;
      if (Math.abs(v.speed) <= dec) v.speed = 0; else v.speed -= Math.sign(v.speed) * dec;
    }
    v.speed = clamp(v.speed, -maxR, maxF);
    // Slight off-road slowdown (grass / dirt)
    v.accelVis = accelVis;

    // steering — scales with speed, reverses when backing up.
    const speedAbs = Math.abs(v.speed);
    const speedFactor = clamp(speedAbs / 5.5, 0, 1);
    const highDamp = 1 - clamp(speedAbs / maxF, 0, 1) * 0.42;
    const turnRate = spec.steer * 0.82 * highDamp;
    if (speedAbs > 0.05) v.yaw += steerIn * turnRate * speedFactor * Math.sign(v.speed) * dt;
    v.steer = lerp(v.steer || 0, steerIn, Math.min(1, dt * 9));
    const rollTarget = steerIn * clamp(speedAbs / maxF, 0, 1) * 0.045;
    v.roll = lerp(v.roll || 0, rollTarget, Math.min(1, dt * 4));

    // integrate position with collisions
    const dx = Math.sin(v.yaw) * v.speed * dt, dz = Math.cos(v.yaw) * v.speed * dt;
    const pos = { x: v.pos.x + dx, z: v.pos.z + dz };
    const hit = this.world.resolveCircle(pos, 1.45);
    let collided = hit.hit;
    if (collided) {
      const impact = Math.abs(v.speed);
      v.speed *= Math.max(0, 1 - Math.min(0.85, 0.25 + hit.pen * 0.35));
      if (impact > 6 && this.crashCooldown <= 0) { this.audio.play('crash'); this.crashCooldown = 0.7; }
    }
    // traffic car collisions (soft)
    for (const car of this.traffic.cars) {
      if (car === this.currentStop?.car) continue;
      const ddx = pos.x - car.x, ddz = pos.z - car.z, d = Math.hypot(ddx, ddz);
      const minD = 3.2;
      if (d < minD && d > 0.001) {
        pos.x = car.x + (ddx / d) * minD; pos.z = car.z + (ddz / d) * minD;
        collided = true;
        if (Math.abs(v.speed) > 4) {
          v.speed *= 0.55;
          if (this.crashCooldown <= 0) { this.audio.play('crash'); this.crashCooldown = 0.7; }
        } else v.speed = 0;
      }
    }
    this.crashCooldown = Math.max(0, this.crashCooldown - dt);
    v.pos.set(pos.x, ROAD_Y, pos.z);
    p.pos.set(pos.x, ROAD_Y, pos.z);
    p.yaw = v.yaw;
    p.speed = Math.abs(v.speed);

    // distance driven
    const dist = Math.hypot(dx, dz);
    if (dist > 0) {
      this.profile.stats.distance = (this.profile.stats.distance || 0) + dist;
      this.profile.shift.distance = (this.profile.shift.distance || 0) + dist;
    }

    // visuals & lights
    const night = this.world.nightFactor > 0.32;
    v.root.position.copy(v.pos);
    v.root.rotation.y = v.yaw;
    updateVehicleVisuals(v.root, dt, {
      speed: v.speed, steer: v.steer, braking: v.braking, accelVis: v.accelVis, roll: v.roll,
      night: night || this.world.wet > 0.55, emergency: v.lightsOn, sirenMode: v.sirenMode,
      doorOpen: !!v.doorOpen, trunkOpen: false, turnL: false, turnR: false,
    });
    const info = v.root.userData.vehicle;
    if (info) info.lights.on = v.lightsOn || night || this.world.wet > 0.6;
    p.human.visible = false;
  }

  updateTrafficStop(dt) {
    const stop = this.currentStop;
    if (!stop) return;
    const car = stop.car;
    // Update waypoint at the stop location.
    if (!this.currentCall) this.world.setWaypoint(car.x, car.z, 0x46b4ff);
    if (!stop.driverNpc) {
      const npc = createHuman({ ...randomCivilian(), role: 'civilian' });
      this.scene.add(npc);
      stop.driverNpc = npc;
      npc.visible = false;
    }
    if (car.pullDone) {
      if (!stop.driverNpc.visible) stop.driverNpc.visible = true;
      const lx = Math.cos(car.yaw), lz = -Math.sin(car.yaw);
      const pos = { x: car.x + lx * 2.3 + Math.sin(car.yaw) * 0.4, z: car.z + lz * 2.3 + Math.cos(car.yaw) * 0.4 };
      this.world.resolveCircle(pos, 0.4);
      stop.driverNpc.position.set(pos.x, 0.2, pos.z);
      stop.driverNpc.rotation.y = Math.atan2(car.x - pos.x, car.z - pos.z);
      animateHuman(stop.driverNpc, dt, 0, stop.driverNpc.userData.mode && stop.driverNpc.userData.mode !== 'idle' ? stop.driverNpc.userData.mode : 'talk');
    }
  }

  updateCalls(dt) {
    // Arrival check
    for (const call of this.calls) {
      if (call.state === 'on_scene' || call.state === 'cleared') continue;
      const d = this.distanceToCall(call);
      if (d < 17) { this.arriveOnCall(call); break; }
      if (call.state === 'enroute' && this.profile.settings.showRoute && call === this.currentCall) {
        // route is drawn once; keep it fresh if player moves far off-road origin.
      }
    }
    // Animate scene actors
    for (const call of this.calls) {
      const sc = call.scene;
      if (!sc) continue;
      for (const a of sc.actors) {
        animateHuman(a.root, dt, 0, a.mode || 'idle');
      }
    }
  }

  updateK9(dt) {
    if (!this.k9 || !this.profile.k9.adopted) { if (this.k9) this.k9.visible = false; return; }
    const p = this.player;
    if (p.inVehicle) { this.k9.visible = false; return; }
    this.k9.visible = true;
    const dx = p.pos.x - this.k9.position.x, dz = p.pos.z - this.k9.position.z;
    const d = Math.hypot(dx, dz);
    let sp = 0;
    if (d > 32) {
      this.k9.position.set(p.pos.x + 1.2, 0.16, p.pos.z + 1.0);
    } else if (d > 2.6) {
      sp = Math.min(6.4, d * 2.2);
      const nx = this.k9.position.x + (dx / d) * sp * dt;
      const nz = this.k9.position.z + (dz / d) * sp * dt;
      const pos = { x: nx, z: nz };
      this.world.resolveCircle(pos, 0.35);
      this.k9.position.set(pos.x, 0.16, pos.z);
      this.k9.rotation.y = Math.atan2(dx, dz);
    }
    animateDog(this.k9, dt, sp, sp > 0.3 ? 'follow' : 'sit');
  }

  updateHeli(dt) {
    if (!this.heli) return;
    const t = performance.now() * 0.00004;
    const cx = 40, cz = -20, r = 250;
    const x = cx + Math.cos(t) * r, z = cz + Math.sin(t) * r;
    const nx = cx + Math.cos(t + 0.02) * r, nz = cz + Math.sin(t + 0.02) * r;
    this.heli.position.set(x, 86 + Math.sin(t * 3.1) * 6, z);
    this.heli.rotation.y = Math.atan2(nx - x, nz - z);
    animateHeli(this.heli, dt, 0.45, true);
  }

  updateWorld(dt, simActive) {
    const timeHours = this.clockMin() / 60;
    const pos = this.player?.pos || { x: -150, z: -196 };
    this.world.update(simActive ? dt : Math.min(dt, 0.02), timeHours, pos, this.camera);
    this.traffic.update(simActive ? dt : 0, {
      pos, inVehicle: this.player.inVehicle, yaw: this.player.inVehicle ? this.player.vehicle.yaw : this.player.yaw,
      speed: this.player.inVehicle ? Math.abs(this.player.vehicle.speed) : 0,
    }, {
      night: this.world.nightFactor > 0.35, wet: this.world.wet > 0.5,
      emergency: !!(this.player.inVehicle && this.player.vehicle.sirenOn && simActive),
    });
  }

  updateMenuCamera(dt) {
    const a = this._menuT * 0.045 + 0.9;
    const cx = -140, cz = -182, r = 46, h = 26 + Math.sin(this._menuT * 0.11) * 3;
    this.camera.position.set(cx + Math.cos(a) * r, h, cz + Math.sin(a) * r);
    this.camera.lookAt(-162, 5, -184);
  }

  updatePlayerCamera(dt, simActive) {
    const p = this.player;
    const inV = p.inVehicle;
    // slowly re-center behind vehicle when driving and the player isn't dragging.
    if (inV && performance.now() - this.lastLookAt > 1300) {
      this.camYaw = angleLerp(this.camYaw, p.vehicle.yaw, Math.min(1, dt * (simActive ? 2.4 : 0.4)));
    }
    const targetX = p.pos.x, targetZ = p.pos.z;
    const targetY = p.pos.y + (inV ? 1.42 : 1.48);
    const baseDist = inV ? 6.9 + Math.min(2.4, Math.abs(p.vehicle.speed) * 0.045) : 4.5;
    const dist = baseDist * this.camZoom;
    const horiz = Math.cos(this.camPitch) * dist;
    const height = Math.sin(this.camPitch) * dist + 0.55;
    const desired = new THREE.Vector3(
      targetX - Math.sin(this.camYaw) * horiz,
      Math.max(0.7, targetY + height),
      targetZ - Math.cos(this.camYaw) * horiz,
    );
    // keep camera out of solid buildings
    const probe = { x: desired.x, z: desired.z };
    this.world.resolveCircle(probe, 0.5);
    desired.x = probe.x; desired.z = probe.z;

    const k = 1 - Math.exp(-dt * 11);
    this.camPos.lerp(desired, simActive ? k : Math.min(1, k * 3 || 0.12));
    this.camera.position.copy(this.camPos);
    if (this.profile.settings.cameraShake && inV && p.vehicle.lightsOn) {
      const t = performance.now() * 0.02;
      this.camera.position.x += Math.sin(t * 1.7) * 0.018;
      this.camera.position.y += Math.sin(t * 2.3) * 0.012;
    }
    const lookAhead = inV ? 2.2 : 0.6;
    const lx = targetX + Math.sin(this.camYaw) * lookAhead;
    const lz = targetZ + Math.cos(this.camYaw) * lookAhead;
    this.camera.lookAt(lx, targetY, lz);
  }

  unitStatus() {
    if (this.custody) return { code: 'transporting', label: `Transporting ${this.custody.person.name} — proceed to HQ Intake` };
    if (this.currentCall && this.currentCall.state === 'on_scene') return { code: 'on_scene', label: `On Scene — ${this.currentCall.number} ${this.currentCall.title}` };
    if (this.currentCall && this.currentCall.state === 'enroute') return { code: 'enroute', label: `En Route — ${this.currentCall.number} ${this.currentCall.title}` };
    if (this.currentStop) return { code: 'busy', label: `Traffic Stop — ${this.currentStop.record.vehicle.plate}` };
    return { code: 'available', label: 'Available — Patrol' };
  }
}
