// Hard Impact — main application: menu, hangar, HUD, input (keyboard + touch)
// and the render loop. Simulation logic lives in sim.js.
import '@fontsource/barlow-condensed/500.css';
import '@fontsource/barlow-condensed/600.css';
import '@fontsource/barlow-condensed/700.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/500.css';
import './style.css';
import { AIRCRAFT, SCENARIOS, buildManifest } from './data.js';
import { Simulation } from './sim.js';
import { AudioEngine } from './audio.js';

// ---------------------------------------------------------------------------
// DOM helpers & cached elements
// ---------------------------------------------------------------------------
const $ = (id) => document.getElementById(id);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const canvas = $('scene');
const loading = $('loading'), loadFill = $('load-fill'), loadStatus = $('load-status');
const menu = $('menu'), hud = $('hud');
const flashEl = $('flash');
const radioLog = $('radio-log');
const pauseModal = $('pause-modal'), helpModal = $('help-modal'), resultsModal = $('results-modal');
const manifestDrawer = $('manifest-drawer');
const toastsEl = $('toasts');
const compassStrip = $('compass-strip'), compassWin = document.querySelector('.compass-window');

let sim = null;
const audio = new AudioEngine();
const state = {
  screenName: 'menu', selAc: 3, selSc: 0, muted: false, paused: false,
  pendingResult: null, touchActive: false, lastScenarioIntro: ''
};
let quality = 'high';

// ---------------------------------------------------------------------------
// Loading helpers
// ---------------------------------------------------------------------------
function nextFrame(pct, text) {
  if (loadFill) loadFill.style.width = pct + '%';
  if (loadStatus) loadStatus.textContent = text;
  return new Promise(res => requestAnimationFrame(() => setTimeout(res, 0)));
}

// ---------------------------------------------------------------------------
// Menu: aircraft & scenario browsers
// ---------------------------------------------------------------------------
const GLYPH = `<svg viewBox="0 0 120 26" aria-hidden="true"><path d="M7 13 Q13 10.6 25 10.6 L47 10.6 L57 1.6 L63.5 1.6 L57 10.6 L86 10.6 L103 4 L107 4 L100.5 12.2 L114.5 12.4 Q118 12.8 117 14 Q112 15.2 100.5 15.4 L107 23.6 L103 23.6 L86 17 L57 17 L63.5 26 L57 26 L47 17 L25 17 Q13 17 7 14.4 Z"/></svg>`;
const SC_ICONS = {
  compass: `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2.2 4.8-4.8 2.2 2.2-4.8 4.8-2.2z"/></svg>`,
  warning: `<svg viewBox="0 0 24 24"><path d="M12 3.5 21.5 20h-19L12 3.5z"/><path d="M12 9.5v5M12 17.2v.2"/></svg>`,
  runway: `<svg viewBox="0 0 24 24"><path d="M5 21 9 3M19 21 15 3M12 5v3M12 11v3M12 17v3"/></svg>`,
  storm: `<svg viewBox="0 0 24 24"><path d="M6.5 15.5a4 4 0 0 1 .6-8 5.5 5.5 0 0 1 10.5 1.2 3.4 3.4 0 0 1-.4 6.8H6.5z"/><path d="m12.5 12-2.2 4h3.4l-2.2 4.5"/></svg>`,
  stress: `<svg viewBox="0 0 24 24"><path d="M3 12h4l2.2-6 3 12 2.4-8 1.8 4H21"/></svg>`,
  wave: `<svg viewBox="0 0 24 24"><path d="M2.5 13c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/><path d="M2.5 18c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/><path d="M12 4v5m-2.5-2.5L12 4l2.5 2.5"/></svg>`
};
const manifestCache = new Map();
function manifestFor(cfg) { if (!manifestCache.has(cfg.id)) manifestCache.set(cfg.id, buildManifest(cfg)); return manifestCache.get(cfg.id); }

const acStrip = $('aircraft-strip'), scStrip = $('scenario-strip');

function buildMenuLists() {
  acStrip.innerHTML = AIRCRAFT.map((a, i) => `
    <button class="ac-card" type="button" role="option" data-index="${i}" aria-label="${a.name}">
      <span class="ac-glyph">${GLYPH}</span>
      <span class="ac-code">${a.code}</span>
      <span class="ac-name">${a.name}</span>
      <span class="ac-seats">${manifestFor(a).length} SEATS · ${a.klass.split(' ').slice(-1)[0]}</span>
    </button>`).join('');
  scStrip.innerHTML = SCENARIOS.map((s, i) => `
    <button class="sc-card" type="button" role="option" data-index="${i}" aria-label="${s.name}">
      <span class="sc-top"><span class="sc-icon">${SC_ICONS[s.icon] || SC_ICONS.compass}</span><span class="sc-diff ${s.difficulty.toLowerCase()}">${s.difficulty}</span></span>
      <span class="sc-tag">${s.tag}</span>
      <span class="sc-name">${s.name}</span>
    </button>`).join('');
  acStrip.querySelectorAll('.ac-card').forEach(el => el.addEventListener('click', () => selectAircraft(+el.dataset.index)));
  scStrip.querySelectorAll('.sc-card').forEach(el => el.addEventListener('click', () => selectScenario(+el.dataset.index)));
}

function setText(id, value) {
  const el = $(id); if (!el) return;
  if (el.dataset.v !== String(value)) { el.dataset.v = String(value); el.textContent = value; }
}
function setStyle(el, prop, value) { if (el && el.style[prop] !== value) el.style[prop] = value; }

function selectAircraft(index, rebuild = true) {
  const n = AIRCRAFT.length;
  state.selAc = ((index % n) + n) % n;
  const cfg = AIRCRAFT[state.selAc];
  if (rebuild && sim) sim.buildMenuAircraft(cfg);
  acStrip.querySelectorAll('.ac-card').forEach(el => {
    const on = +el.dataset.index === state.selAc;
    el.classList.toggle('active', on); el.setAttribute('aria-selected', on ? 'true' : 'false');
    if (on) el.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
  });
  setText('ac-count', `${String(state.selAc + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')}`);
  setText('ha-code', cfg.code); setText('ha-maker', cfg.maker); setText('ha-name', cfg.name);
  setText('ha-klass', cfg.klass); setText('ha-tag', cfg.tagline);
  setText('ac-desc', cfg.description);
  const seats = manifestFor(cfg).length;
  const specs = [
    ['SEATS', seats], ['ENGINES', cfg.engines.count + (cfg.engines.type === 'prop' ? ' PROP' : cfg.engines.type === 'thruster' ? ' THR' : ' JET')],
    ['WINGSPAN', cfg.wing.span.toFixed(1) + ' m'], ['LENGTH', cfg.length.toFixed(1) + ' m'],
    ['STALL', Math.round(cfg.stallSpeed * 1.94384) + ' kt'], ['VNE', Math.round(cfg.vne * 1.94384) + ' kt'],
    ['LIMIT', '+' + cfg.gLimit.toFixed(1) + ' G'], ['MASS', cfg.mass >= 1000 ? (cfg.mass / 1000).toFixed(cfg.mass >= 100000 ? 0 : 1) + ' t' : cfg.mass + ' kg']
  ];
  $('ac-specs').innerHTML = specs.map(([k, v]) => `<div><label>${k}</label><b>${v}</b></div>`).join('');
  for (const key of ['speed', 'weight', 'agility', 'capacity']) {
    const val = cfg.stats[key];
    setStyle($('stat-' + key), 'width', val + '%');
    setText('stat-' + key + '-v', val);
  }
  updateCta();
}

function selectScenario(index) {
  const n = SCENARIOS.length;
  state.selSc = ((index % n) + n) % n;
  const sc = SCENARIOS[state.selSc];
  scStrip.querySelectorAll('.sc-card').forEach(el => {
    const on = +el.dataset.index === state.selSc;
    el.classList.toggle('active', on); el.setAttribute('aria-selected', on ? 'true' : 'false');
    if (on) el.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
  });
  setText('sc-blurb', sc.blurb); setText('sc-cond', sc.conditions);
  updateCta();
}
function updateCta() {
  const a = AIRCRAFT[state.selAc], s = SCENARIOS[state.selSc];
  setText('cta-sub', `${a.name} · ${s.name}`);
}

$('ac-prev').addEventListener('click', () => selectAircraft(state.selAc - 1));
$('ac-next').addEventListener('click', () => selectAircraft(state.selAc + 1));
$('btn-start').addEventListener('click', () => { audio.init(); audio.click(); startFlight(); });
acStrip.addEventListener('wheel', (e) => { if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) { e.preventDefault(); acStrip.scrollLeft += e.deltaY; } }, { passive: false });
scStrip.addEventListener('wheel', (e) => { if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) { e.preventDefault(); scStrip.scrollLeft += e.deltaY; } }, { passive: false });

// ---------------------------------------------------------------------------
// Sound & quality
// ---------------------------------------------------------------------------
function applyMuteUI() {
  document.querySelectorAll('#btn-mute-menu').forEach(b => b.classList.toggle('muted', state.muted));
  $('btn-mute-menu').setAttribute('aria-label', state.muted ? 'Unmute sound' : 'Mute sound');
}
function toggleMute() {
  state.muted = !state.muted;
  try { localStorage.setItem('hi_muted', state.muted ? '1' : '0'); } catch (e) { /* ignore */ }
  audio.init(); audio.setMuted(state.muted); applyMuteUI();
  if (!state.muted) audio.click();
}
$('btn-mute-menu').addEventListener('click', toggleMute);

function setQuality(q, save = true) {
  quality = q;
  if (sim) sim.setQuality(q);
  document.querySelectorAll('#quality-control button').forEach(b => b.classList.toggle('active', b.dataset.q === q));
  if (save) { try { localStorage.setItem('hi_quality', q); } catch (e) { /* ignore */ } }
}
document.querySelectorAll('#quality-control button').forEach(b => b.addEventListener('click', () => { setQuality(b.dataset.q); audio.init(); audio.click(); }));

// ---------------------------------------------------------------------------
// Modals
// ---------------------------------------------------------------------------
function openHelp() { helpModal.classList.remove('hidden'); audio.init(); audio.setMuted(state.muted); audio.click(); }
function closeHelp() { helpModal.classList.add('hidden'); }
$('btn-help').addEventListener('click', openHelp);
$('help-close').addEventListener('click', closeHelp);
$('help-ok').addEventListener('click', closeHelp);
helpModal.addEventListener('click', (e) => { if (e.target === helpModal) closeHelp(); });

function openPause() {
  if (state.screenName !== 'flight' || !sim) return;
  if (sim.mode !== 'flight' && sim.mode !== 'landed' && sim.mode !== 'ditched') return;
  sim.paused = true; state.paused = true;
  setText('pause-sub', `${sim.cfg.name} · ${sim.scenario.name}`);
  pauseModal.classList.remove('hidden');
  document.querySelectorAll('#quality-control button').forEach(b => b.classList.toggle('active', b.dataset.q === quality));
  clearKeys(); releaseTouch();
  audio.init(); audio.click();
}
function resumeFlight() {
  if (!state.paused) return;
  pauseModal.classList.add('hidden'); sim.paused = false; state.paused = false; lastTime = performance.now();
}
$('btn-resume').addEventListener('click', resumeFlight);
$('btn-restart').addEventListener('click', () => { pauseModal.classList.add('hidden'); sim.paused = false; state.paused = false; startFlight(); });
$('btn-hangar').addEventListener('click', () => { pauseModal.classList.add('hidden'); sim.paused = false; state.paused = false; goMenu(); });

// ---------------------------------------------------------------------------
// Radio, toasts, flash
// ---------------------------------------------------------------------------
function pushRadio(msg) {
  if (!msg) return;
  const el = document.createElement('div');
  el.className = `radio-msg ${msg.tone || 'info'}`;
  const sp = document.createElement('span'); sp.className = 'rm-speaker'; sp.textContent = msg.speaker || 'RADIO';
  const tx = document.createElement('span'); tx.className = 'rm-text'; tx.textContent = msg.text;
  el.append(sp, tx);
  radioLog.prepend(el);
  [...radioLog.children].forEach((c, i) => c.classList.toggle('old', i >= 2));
  while (radioLog.children.length > 5) radioLog.lastElementChild.remove();
}
function toast(text) {
  const el = document.createElement('div'); el.className = 'toast'; el.textContent = text;
  toastsEl.appendChild(el);
  while (toastsEl.children.length > 3) toastsEl.firstElementChild.remove();
  setTimeout(() => { el.style.opacity = '0'; el.style.transition = 'opacity .3s'; setTimeout(() => el.remove(), 320); }, 1600);
}
let flashTimer = 0;
function screenFlash(intensity) {
  flashEl.style.opacity = String(clamp(intensity, 0, 1));
  clearTimeout(flashTimer);
  flashTimer = setTimeout(() => { flashEl.style.opacity = '0'; }, 90);
}

// ---------------------------------------------------------------------------
// HUD: static builders
// ---------------------------------------------------------------------------
function buildCompass() {
  compassStrip.innerHTML = '';
  const CARDS = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  for (let copy = 0; copy < 3; copy++) for (let d = 0; d < 360; d += 5) {
    const x = copy * 1080 + d * 3;
    if (d % 45 === 0) {
      const el = document.createElement('span');
      el.className = 'c-item card' + (d % 90 === 0 ? ' major' : '');
      el.style.left = x + 'px'; el.textContent = CARDS[d / 45];
      compassStrip.appendChild(el);
    } else if (d % 15 === 0) {
      const t = document.createElement('i'); t.className = 'c-tick'; t.style.left = x + 'px';
      compassStrip.appendChild(t);
    }
  }
}
let compassHalf = 120;
function updateCompassHalf() { compassHalf = compassWin ? compassWin.clientWidth / 2 : 120; }

function buildCompList() {
  const list = $('comp-list'); if (!sim) return;
  const entries = [
    ['fuselage', 'Fuselage & Cabin'], ['cockpit', 'Cockpit & Glazing'],
    ['wingL', 'Left Wing'], ['wingR', 'Right Wing'],
    ['tailFin', 'Vertical Fin'], ['tailStab', 'Horizontal Stab'],
    ['gear', sim.cfg.gear.type === 'floats' ? 'Pontoons' : 'Landing Gear']
  ];
  for (const e of sim.model.engines) entries.push([`engine${e.index}`, e.name || (sim.model.engines.length === 1 ? 'Engine' : `Engine ${e.index + 1}`)]);
  list.innerHTML = entries.map(([id, label]) => `
    <div class="comp-row" data-comp="${id}">
      <span class="cr-name">${label}</span><span class="cr-val">100%</span>
      <span class="cr-bar"><i style="width:100%"></i></span>
    </div>`).join('');
  $('hr-souls').textContent = String(sim.manifest.length);
}

function updateCompList() {
  if (!sim || !sim.comp) return;
  const rows = $('comp-list').children;
  for (const row of rows) {
    const id = row.dataset.comp; const comp = sim.comp[id]; if (!comp) continue;
    const attached = comp.attached !== false;
    const frac = attached ? clamp(comp.health / comp.maxHealth, 0, 1) : 0;
    const pct = Math.round(frac * 100);
    const bar = row.querySelector('.cr-bar i'), val = row.querySelector('.cr-val');
    const w = pct + '%';
    if (bar.style.width !== w) bar.style.width = w;
    const text = attached ? pct + '%' : 'LOST';
    if (val.textContent !== text) val.textContent = text;
    const cls = 'comp-row' + (!attached ? ' lost' : pct < 30 ? ' danger' : pct < 62 ? ' warn' : '');
    if (row.className !== cls) row.className = cls;
  }
  const hull = sim.comp.fuselage;
  const hp = Math.max(0, Math.round((hull.attached === false ? 0 : hull.health / hull.maxHealth) * 100));
  setText('hr-hull', hp + '%');
}

const CARD8 = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
const HUD_IDS = ['inst-kt', 'inst-mach', 'inst-alt', 'inst-agl', 'inst-vs', 'inst-g', 'inst-thr', 'inst-stall', 'hud-hdg', 'hud-card', 'hud-status'];
const hudCache = {};
function setHud(id, value) { if (hudCache[id] !== value) { hudCache[id] = value; $(id).textContent = value; } }

let lastWarnKey = '';
function updateWarnings(warn) {
  const key = (warn || []).join('|');
  if (key === lastWarnKey) return;
  lastWarnKey = key;
  $('warnings').innerHTML = (warn || []).map(w => {
    const amber = w === 'LOW SPEED' || w === 'AIRFRAME STRESS' || w === 'ALTITUDE';
    return `<span class="warn-chip${amber ? ' amber' : ''}">${w}</span>`;
  }).join('');
}

function updateHud() {
  if (!sim || !sim.state || !sim.cfg) return;
  const s = sim.state, c = sim.cfg;
  const kt = Math.round(s.airspeed * 1.94384);
  const gs = Math.round((s.groundSpeed || 0) * 1.94384);
  const alt = Math.round(s.pos.y * 3.28084);
  const agl = Math.max(0, Math.round((s.agl || 0) * 3.28084));
  const vs = Math.round(s.vel.y * 196.85);
  const thr = Math.round(sim.throttle * 100);
  const stallKt = Math.round(c.stallSpeed * 1.94384);
  setHud('inst-kt', String(kt));
  setHud('inst-mach', `GS ${gs} KT`);
  setHud('inst-alt', alt.toLocaleString('en-US'));
  setHud('inst-agl', `AGL ${agl.toLocaleString('en-US')} FT`);
  setHud('inst-vs', (vs > 0 ? '+' : '') + vs.toLocaleString('en-US'));
  setHud('inst-g', (s.gForce >= 0 ? '' : '-') + Math.abs(s.gForce).toFixed(1));
  setHud('inst-thr', String(thr));
  setHud('inst-stall', String(stallKt));
  setStyle($('inst-kt-bar'), 'width', clamp(kt / (c.vne * 1.94384), 0, 1) * 100 + '%');
  setStyle($('inst-alt-bar'), 'width', clamp(s.pos.y / 1400, 0, 1) * 100 + '%');
  setStyle($('inst-thr-bar'), 'width', clamp(thr, 0, 100) + '%');
  const hdg = ((s.heading % 360) + 360) % 360;
  setHud('hud-hdg', String(Math.round(hdg) % 360).padStart(3, '0') + '°');
  setHud('hud-card', CARD8[Math.round(hdg / 45) % 8]);
  setStyle(compassStrip, 'transform', `translateX(${(compassHalf - 1080 - hdg * 3).toFixed(1)}px)`);
  updateWarnings(sim.warnings || []);

  // status pill
  const pill = $('hud-status');
  let pillText = 'ON GROUND', pillCls = 'status-pill';
  if (sim.mode === 'crashed') { pillText = 'CRASHED'; pillCls += ' danger'; }
  else if (sim.mode === 'landed') { pillText = 'LANDED — SAFE'; pillCls += ''; }
  else if (sim.mode === 'ditched') { pillText = 'DITCHED — SAFE'; pillCls += ' air'; }
  else if (s.onGround) {
    if ((sim.warnings || []).some(w => w === 'AIRFRAME STRESS') || s.stalled) { pillText = 'GROUND — DAMAGED'; pillCls += ' warn'; }
    else { pillText = sim.flags.brakingToStop ? 'ROLLOUT' : 'ON GROUND'; pillCls += ''; }
  } else if ((sim.warnings || []).length) { pillText = 'AIRBORNE — ALERT'; pillCls += ' warn'; }
  else { pillText = 'AIRBORNE'; pillCls += ' air'; }
  if (pill.textContent !== pillText) pill.textContent = pillText;
  if (pill.className !== pillCls) pill.className = pillCls;

  // leds & active buttons
  const gearLed = $('led-gear');
  const gearComp = comp_(sim, 'gear');
  const gearCls = 'led' + (!gearComp || gearComp.attached === false ? ' off' : s.gearDown ? '' : ' off');
  if (gearLed.className !== gearCls) gearLed.className = gearCls;
  $('led-gear').parentElement.classList.toggle('active', !!s.gearDown && !!gearComp?.attached);
  const flapsLed = $('led-flaps');
  const flapsCls = 'led' + (s.flaps === 0 ? ' off' : s.flaps === 1 ? ' amber' : ' active');
  if (flapsLed.className !== flapsCls) flapsLed.className = flapsCls;
  $('led-flaps').parentElement.classList.toggle('active', s.flaps > 0);

  const inspectBtn = document.querySelector('.hud-btn[data-act="inspect"]');
  if (inspectBtn) inspectBtn.classList.toggle('active', !!sim.inspect);
  const camBtn = document.querySelector('.hud-btn[data-act="camera"]');
  if (camBtn) camBtn.classList.toggle('active', sim.inspect || sim.cameraMode !== 'chase');

  updateCompList();

  // touch throttle visuals
  if (state.touchActive) updateTouchThrottleVisual();
}
function comp_(sim, id) { return sim.comp ? sim.comp[id] : null; }

// ---------------------------------------------------------------------------
// Manifest drawer
// ---------------------------------------------------------------------------
const COND_LABEL = { ok: 'OK', injured: 'INJURED', critical: 'CRITICAL' };
function buildManifestDrawer() {
  if (!sim || !sim.manifest) return;
  const man = sim.manifest;
  setText('man-total', String(man.length));
  let ok = 0, inj = 0, crit = 0;
  for (const p of man) { if (p.condition === 'injured') inj++; else if (p.condition === 'critical') crit++; else ok++; }
  $('man-summary').innerHTML = `
    <span class="man-chip">TOTAL<b>${man.length}</b></span>
    <span class="man-chip ok">OK<b>${ok}</b></span>
    <span class="man-chip injured">INJURED<b>${inj}</b></span>
    <span class="man-chip critical">CRITICAL<b>${crit}</b></span>`;
  $('man-list').innerHTML = man.map(p => {
    const cond = p.condition === 'injured' ? 'injured' : p.condition === 'critical' ? 'critical' : 'ok';
    return `<div class="man-row">
      <span class="man-seat">${p.seat}</span>
      <span class="man-name">${p.name}<small>${p.kind === 'crew' ? (p.title || 'Crew') : 'Passenger'}</small></span>
      <span class="man-cond ${cond}">${COND_LABEL[cond]}</span>
    </div>`;
  }).join('');
}
function toggleManifest(force) {
  if (!sim) return;
  const show = force !== undefined ? force : manifestDrawer.classList.contains('hidden');
  if (show) { buildManifestDrawer(); manifestDrawer.classList.remove('hidden'); audio?.click(); }
  else manifestDrawer.classList.add('hidden');
}
$('manifest-close').addEventListener('click', () => toggleManifest(false));

// ---------------------------------------------------------------------------
// Starting, ending & results
// ---------------------------------------------------------------------------
function introLine(sc, cfg) {
  switch (sc.id) {
    case 'free': return `Runway 09 cleared for takeoff. ${cfg.name}, the coast is yours.`;
    case 'engine': return 'Meridian Tower: radar shows you low and losing altitude. Runway 09 is ahead.';
    case 'approach': return 'Meridian Tower: cleared to land Runway 09. Watch the crosswind on short final.';
    case 'storm': return 'Squall line directly ahead. Heavy turbulence and wind shear on the approach.';
    case 'stress': return 'Test corridor active. Pull past the limit and find out what this airframe is made of.';
    case 'ditch': return 'Mayday, mayday — both engines out over the bay. Prepare for ditching.';
    default: return '';
  }
}

function startFlight() {
  if (!sim) return;
  audio.init(); audio.setMuted(state.muted);
  pauseModal.classList.add('hidden'); helpModal.classList.add('hidden'); resultsModal.classList.add('hidden');
  toggleManifest(false);
  menu.classList.add('hidden'); hud.classList.remove('hidden');
  radioLog.innerHTML = ''; toastsEl.innerHTML = ''; state.pendingResult = null; state.paused = false;
  state.touchActive = document.body.classList.contains('touch');
  clearKeys(); releaseTouch();
  const cfg = AIRCRAFT[state.selAc], sc = SCENARIOS[state.selSc];
  sim.paused = false;
  sim.startScenario(cfg, sc.id);
  buildCompList(); buildManifestDrawer();
  setText('hud-sc-tag', sc.label); setText('hud-ac-name', cfg.name); setText('hud-sc-name', sc.name);
  hudCache.inst_kt = null; // force refresh not needed but harmless
  lastWarnKey = '__';
  updateTouchThrottleVisual();
  state.screenName = 'flight';
  sim.events.radio({ text: introLine(sc, cfg), speaker: 'TOWER', tone: 'info' });
  lastTime = performance.now();
}

function goMenu() {
  if (!sim) return;
  pauseModal.classList.add('hidden'); resultsModal.classList.add('hidden'); helpModal.classList.add('hidden');
  toggleManifest(false);
  hud.classList.add('hidden'); menu.classList.remove('hidden');
  sim.paused = false; state.paused = false;
  sim.exitToMenu();
  sim.buildMenuAircraft(AIRCRAFT[state.selAc]);
  state.screenName = 'menu';
  clearKeys(); releaseTouch();
  radioLog.innerHTML = ''; toastsEl.innerHTML = '';
  lastTime = performance.now();
}

function fmtTime(sec) {
  const s = Math.max(0, Math.round(sec));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function showResults(res) {
  if (!res) return;
  state.pendingResult = null; state.screenName = 'results';
  toggleManifest(false);
  const crash = res.outcome === 'crashed';
  const st = res.stats;
  const cfg = res.aircraft;
  const kicker = crash ? 'FLIGHT TERMINATED' : res.outcome === 'ditched' ? 'DITCHING COMPLETE' : 'FLIGHT COMPLETE';
  $('res-kicker').textContent = kicker;
  $('res-title').textContent = res.title;
  $('res-sub').textContent = `${cfg.name} · ${res.scenario.name} · ${res.scenario.tag}`;
  const badge = $('res-badge');
  badge.className = 'res-badge' + (crash ? ' bad' : (st.hard || st.belly ? ' warn' : ''));
  badge.textContent = crash ? (res.water ? 'DITCHED' : 'WRECKED') : (st.hard ? 'HARD' : st.belly ? 'ROUGH' : 'SAFE');
  $('res-reason').textContent = `${res.reason}. ${res.lines.join(' ')}`;

  const fpmAbs = Math.abs(st.touchdownFpm || 0);
  const fpmCls = crash && fpmAbs > 800 ? 'bad' : fpmAbs <= 180 ? 'good' : fpmAbs <= 480 ? 'warn' : 'bad';
  const gLimit = cfg.gLimit;
  const gCls = st.maxG <= gLimit * 0.8 ? 'good' : st.maxG <= gLimit * 1.03 ? 'warn' : 'bad';
  const hullCls = st.hull >= 85 ? 'good' : st.hull >= 45 ? 'warn' : 'bad';
  const m = st.manifest;
  const cards = [
    ['TOUCHDOWN', fpmAbs ? fpmAbs.toLocaleString('en-US') + '<small>FPM</small>' : '—', fpmCls],
    ['PEAK LOAD', st.maxG.toFixed(1) + `<small>G / +${gLimit.toFixed(1)}</small>`, gCls],
    ['TOP SPEED', st.maxSpeedKt + '<small>KT</small>', ''],
    ['AIRBORNE', fmtTime(st.flightTime), ''],
    ['DISTANCE', st.distanceKm.toFixed(1) + '<small>KM</small>', ''],
    ['HULL INTEGRITY', st.hull + '<small>%</small>', hullCls]
  ];
  $('res-stats').innerHTML = cards.map(([label, val, cls]) => `<div class="res-stat ${cls}"><label>${label}</label><b>${val}</b></div>`).join('');

  $('res-counts').innerHTML = `
    <span class="man-chip">ABOARD<b>${m.total}</b></span>
    <span class="man-chip ok">OK<b>${m.ok}</b></span>
    <span class="man-chip injured">INJURED<b>${m.injured}</b></span>
    <span class="man-chip critical">CRITICAL<b>${m.critical}</b></span>`;
  const man = sim.manifest || [];
  $('res-man-list').innerHTML = man.map(p => {
    const cond = p.condition === 'injured' ? 'injured' : p.condition === 'critical' ? 'critical' : 'ok';
    return `<div class="man-row">
      <span class="man-seat">${p.seat}</span>
      <span class="man-name">${p.name}<small>${p.kind === 'crew' ? (p.title || 'Crew') : 'Passenger'}</small></span>
      <span class="man-cond ${cond}">${COND_LABEL[cond]}</span>
    </div>`;
  }).join('');
  resultsModal.classList.remove('hidden');
  clearKeys(); releaseTouch();
  if (!crash) audio.chime();
  lastTime = performance.now();
}
$('btn-again').addEventListener('click', () => { audio.init(); audio.click(); startFlight(); });
$('btn-results-hangar').addEventListener('click', () => { audio.init(); audio.click(); goMenu(); });

// ---------------------------------------------------------------------------
// Input: keyboard
// ---------------------------------------------------------------------------
const keys = new Set();
const THR_UP = ['KeyR', 'ShiftLeft', 'ShiftRight', 'Equal', 'NumpadAdd'];
const THR_DN = ['KeyF', 'ControlLeft', 'ControlRight', 'Minus', 'NumpadSubtract'];
function clearKeys() { keys.clear(); }
function releaseTouch() {
  stick.active = false; stick.x = 0; stick.y = 0; stick.id = null;
  if (stickNub) stickNub.style.transform = '';
  touchYaw.left = false; touchYaw.right = false; touchBrake = false;
  document.querySelectorAll('.touch-btn.held').forEach(b => b.classList.remove('held'));
}

window.addEventListener('keydown', (e) => {
  const tag = (e.target && e.target.tagName) || '';
  if (tag === 'INPUT' || tag === 'TEXTAREA') return;
  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) e.preventDefault();
  keys.add(e.code);
  if (e.repeat) return;
  const flightUI = state.screenName === 'flight' && sim;
  if (e.code === 'Enter' && state.screenName === 'menu' && !helpModal.classList.contains('hidden') === false) {
    if (helpModal.classList.contains('hidden') && !$('btn-start').disabled) { startFlight(); return; }
  }
  if (e.code === 'Escape') {
    if (!helpModal.classList.contains('hidden')) { closeHelp(); return; }
    if (state.screenName === 'flight') { if (state.paused) resumeFlight(); else openPause(); return; }
  }
  if (!flightUI) return;
  if (state.paused) { if (e.code === 'KeyP') resumeFlight(); return; }
  if (sim.mode === 'crashed' || sim.mode === 'landed' || sim.mode === 'ditched') return;
  if (e.code === 'KeyP') { openPause(); return; }
  if (e.code === 'KeyC') { const mode = sim.toggleCamera(); toast(`CAMERA · ${mode.toUpperCase()}`); audio.click(); }
  else if (e.code === 'KeyX') { const on = sim.setInspect(!sim.inspect); toast(on ? 'X-RAY INSPECTION ON' : 'X-RAY INSPECTION OFF'); audio.click(); }
  else if (e.code === 'KeyG') { const down = sim.toggleGear(); audio.click(); }
  else if (e.code === 'KeyV') { sim.toggleFlaps(); audio.click(); }
  else if (e.code === 'KeyM') { toggleMute(); }
});
window.addEventListener('keyup', (e) => { keys.delete(e.code); });
window.addEventListener('blur', () => { clearKeys(); if (state.screenName === 'flight' && !state.paused && sim && sim.mode === 'flight') openPause(); });
document.addEventListener('visibilitychange', () => { if (document.hidden && state.screenName === 'flight' && !state.paused && sim && sim.mode === 'flight') openPause(); });

// ---------------------------------------------------------------------------
// Input: touch controls
// ---------------------------------------------------------------------------
const stickEl = $('stick'), stickNub = $('stick-nub');
const stick = { active: false, id: null, x: 0, y: 0 };
const touchYaw = { left: false, right: false };
let touchBrake = false;
const thrSlider = $('thr-slider'), thrFill = $('thr-fill'), thrKnob = $('thr-knob');
let thrDrag = false, thrId = null;

function stickStart(e) {
  if (state.screenName !== 'flight' || state.paused) return;
  e.preventDefault(); stick.active = true; stick.id = e.pointerId;
  try { stickEl.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
  stickMove(e);
}
function stickMove(e) {
  if (!stick.active || e.pointerId !== stick.id) return;
  const r = stickEl.getBoundingClientRect();
  const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
  const maxR = r.width / 2 - 10;
  let dx = (e.clientX - cx) / maxR, dy = (e.clientY - cy) / maxR;
  const len = Math.hypot(dx, dy); if (len > 1) { dx /= len; dy /= len; }
  // small dead zone
  if (Math.abs(dx) < 0.06) dx = 0; if (Math.abs(dy) < 0.06) dy = 0;
  stick.x = dx; stick.y = dy;
  if (stickNub) stickNub.style.transform = `translate(${(dx * maxR * 0.78).toFixed(1)}px, ${(dy * maxR * 0.78).toFixed(1)}px)`;
}
function stickEnd(e) {
  if (e.pointerId !== stick.id) return;
  stick.active = false; stick.x = 0; stick.y = 0; stick.id = null;
  if (stickNub) stickNub.style.transform = '';
}
stickEl.addEventListener('pointerdown', stickStart);
stickEl.addEventListener('pointermove', stickMove);
stickEl.addEventListener('pointerup', stickEnd);
stickEl.addEventListener('pointercancel', stickEnd);
stickEl.addEventListener('lostpointercapture', stickEnd);

function bindHold(id, onDown, onUp) {
  const el = $(id); if (!el) return;
  el.addEventListener('pointerdown', (e) => { e.preventDefault(); try { el.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ } el.classList.add('held'); onDown(); });
  const up = (e) => { el.classList.remove('held'); onUp(); };
  el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up); el.addEventListener('lostpointercapture', up);
}
bindHold('yaw-left', () => { touchYaw.left = true; }, () => { touchYaw.left = false; });
bindHold('yaw-right', () => { touchYaw.right = true; }, () => { touchYaw.right = false; });
bindHold('touch-brake', () => { touchBrake = true; }, () => { touchBrake = false; });

function setThrottleFromEvent(e) {
  if (!sim) return;
  const r = thrSlider.getBoundingClientRect();
  const top = 26, bottom = 16;
  const y = clamp((e.clientY - r.top - top) / Math.max(20, r.height - top - bottom), 0, 1);
  sim.input.throttle = clamp(1 - y, 0, 1);
}
thrSlider.addEventListener('pointerdown', (e) => {
  if (state.screenName !== 'flight' || state.paused) return;
  e.preventDefault(); thrDrag = true; thrId = e.pointerId;
  try { thrSlider.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
  setThrottleFromEvent(e);
});
thrSlider.addEventListener('pointermove', (e) => { if (thrDrag && e.pointerId === thrId) setThrottleFromEvent(e); });
const thrUp = (e) => { if (e.pointerId === thrId) { thrDrag = false; thrId = null; } };
thrSlider.addEventListener('pointerup', thrUp); thrSlider.addEventListener('pointercancel', thrUp); thrSlider.addEventListener('lostpointercapture', thrUp);

function updateTouchThrottleVisual() {
  if (!sim) return;
  const H = thrSlider.clientHeight || 150;
  const topPad = 22, bottomPad = 14;
  const usable = Math.max(20, H - topPad - bottomPad);
  const thr = clamp(sim.throttle, 0, 1);
  if (thrKnob) thrKnob.style.bottom = `${bottomPad + thr * usable}px`;
  if (thrFill) thrFill.style.height = `${thr * 100}%`;
}

// HUD action buttons (pointerdown gives instant touch feedback)
document.querySelectorAll('.hud-btn').forEach(btn => {
  const act = btn.dataset.act;
  btn.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); });
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    if (!sim || state.screenName !== 'flight' || state.paused) return;
    if (act === 'inspect') { if (sim.mode === 'crashed') return; const on = sim.setInspect(!sim.inspect); toast(on ? 'X-RAY INSPECTION ON' : 'X-RAY INSPECTION OFF'); audio.click(); }
    else if (act === 'camera') { const m = sim.toggleCamera(); toast(`CAMERA · ${m.toUpperCase()}`); audio.click(); }
    else if (act === 'gear') { sim.toggleGear(); audio.click(); }
    else if (act === 'flaps') { sim.toggleFlaps(); audio.click(); }
    else if (act === 'brake') { /* handled by hold binding via keyboard/touch class */ sim.input.brake = true; }
    else if (act === 'manifest') { toggleManifest(); }
    else if (act === 'pause') { openPause(); }
  });
});
// the in-topbar brake button acts as a hold button on touch
(() => {
  const b = document.querySelector('.hud-btn[data-act="brake"]');
  if (!b) return;
  let held = false;
  const set = (v) => { held = v; b.classList.toggle('active', v); };
  b.addEventListener('pointerdown', (e) => { e.preventDefault(); set(true); });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(ev => b.addEventListener(ev, () => set(false)));
  b.addEventListener('click', () => { held = false; b.classList.remove('active'); });
})();
// touch brake in topbar drives the same brake state via a flag on input.brake
let topBrakeHeld = false;
(() => {
  const b = document.querySelector('.hud-btn[data-act="brake"]');
  if (b) {
    b.addEventListener('pointerdown', () => { topBrakeHeld = true; });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(ev => b.addEventListener(ev, () => { topBrakeHeld = false; }));
  }
})();

function applyInput(dt) {
  if (!sim || state.screenName !== 'flight' || state.paused) return;
  if (sim.mode !== 'flight') {
    sim.input.pitch = 0; sim.input.roll = 0; sim.input.yaw = 0; sim.input.brake = false;
    return;
  }
  const down = (...codes) => codes.some(c => keys.has(c));
  let pitch = (down('KeyS', 'ArrowDown') ? 1 : 0) - (down('KeyW', 'ArrowUp') ? 1 : 0);
  let roll = (down('KeyD', 'ArrowRight') ? 1 : 0) - (down('KeyA', 'ArrowLeft') ? 1 : 0);
  let yaw = (down('KeyE') ? 1 : 0) - (down('KeyQ') ? 1 : 0);
  if (down(...THR_UP)) sim.input.throttle = clamp(sim.input.throttle + dt * 0.68, 0, 1);
  if (down(...THR_DN)) sim.input.throttle = clamp(sim.input.throttle - dt * 0.9, 0, 1);
  if (stick.active) { pitch += stick.y; roll += stick.x; }
  if (touchYaw.left) yaw -= 1;
  if (touchYaw.right) yaw += 1;
  if (state.touchActive) updateTouchThrottleVisual();
  sim.input.pitch = clamp(pitch, -1, 1);
  sim.input.roll = clamp(roll, -1, 1);
  sim.input.yaw = clamp(yaw, -1, 1);
  sim.input.brake = down('Space', 'KeyB') || touchBrake || topBrakeHeld;
}

// ---------------------------------------------------------------------------
// Resize & frame loop
// ---------------------------------------------------------------------------
let lastTime = performance.now();
let running = false;

function onResize() {
  if (!sim) return;
  const w = window.innerWidth, h = window.innerHeight;
  sim.resize(w, h);
  updateCompassHalf();
  updateTouchThrottleVisual();
}
window.addEventListener('resize', onResize);
window.addEventListener('orientationchange', () => setTimeout(onResize, 250));

function frame(now) {
  if (!running) return;
  const dt = clamp((now - lastTime) / 1000 || 0.016, 0.001, 0.05);
  lastTime = now;
  if (sim) {
    if (!sim.paused) {
      if (state.screenName === 'flight' || state.screenName === 'results') {
        applyInput(dt);
        sim.update(dt);
        if (state.screenName === 'flight') updateHud();
      } else {
        sim.update(dt);
      }
    }
    sim.renderer.render(sim.scene, sim.camera);
  }
  requestAnimationFrame(frame);
}

// ---------------------------------------------------------------------------
// Boot
// ---------------------------------------------------------------------------
async function boot() {
  document.addEventListener('touchstart', () => {
    if (!document.body.classList.contains('touch')) {
      document.body.classList.add('touch');
      state.touchActive = true;
      onResize();
    }
  }, { passive: true, once: true });
  const coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
  if (coarse || 'ontouchstart' in window) document.body.classList.add('touch');

  // restore preferences
  try {
    state.muted = localStorage.getItem('hi_muted') === '1';
    const q = localStorage.getItem('hi_quality');
    quality = q && ['high', 'medium', 'low'].includes(q) ? q : (coarse ? 'medium' : 'high');
  } catch (e) { quality = coarse ? 'medium' : 'high'; }
  applyMuteUI();

  buildMenuLists();
  selectAircraft(state.selAc, false);
  selectScenario(state.selSc);
  buildCompass();

  await nextFrame(12, 'CARVING THE COASTLINE…');

  sim = new Simulation(canvas);
  sim.audio = audio;
  window.__game = { sim, state, startFlight, goMenu, openPause, selectAircraft, selectScenario, toggleMute, setQuality };

  // events → UI
  sim.events.radio = pushRadio;
  sim.events.toast = toast;
  sim.events.flash = screenFlash;
  sim.events.resultPending = (on) => { if (on) { toggleManifest(false); state.pendingResult = true; } };
  sim.events.results = (res) => { showResults(res); };

  onResize();
  setQuality(quality, false);

  await nextFrame(58, 'PAVING RUNWAY 09…');
  sim.buildMenuAircraft(AIRCRAFT[state.selAc]);
  await nextFrame(82, 'BOARDING PASSENGERS…');
  await nextFrame(96, 'WARMING UP THE ENGINES…');

  // warm up renderer (shader compile + shadows) behind the loader
  sim.update(0.016);
  sim.renderer.render(sim.scene, sim.camera);

  updateHud();
  await new Promise(res => requestAnimationFrame(() => requestAnimationFrame(res)));
  loading.classList.add('done');
  menu.classList.remove('hidden');
  state.screenName = 'menu';
  lastTime = performance.now();
  running = true;
  requestAnimationFrame(frame);
}

boot().catch(err => {
  console.error(err);
  if (loadStatus) loadStatus.textContent = 'FAILED TO START — ' + (err && err.message ? err.message : err);
});
