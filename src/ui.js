// HUD, touch controls, minimap and all modal screens for Harris County Police Simulator.
import {
  fmtTime, fmtMoney, RANKS, DIVISIONS, VEHICLES, GARAGE_ORDER, UNIFORMS, EQUIPMENT_ITEMS, ACHIEVEMENTS,
  VEHICLE_CLASS, DISTRICT_LABELS, BLOCK, GRID_MIN, GRID_MAX, clamp,
} from './data.js';
import { rankInfo, divisionById, RANGE_INFO } from './state.js';
import { CITATIONS, POIS } from './calls.js';

const esc = (s = '') => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pct = (v, max) => Math.max(0, Math.min(100, (v / max) * 100));
const initials = (name = '') => name.split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase() || '??';

const STEP_KIND_LABEL = { arrest: 'ARREST', evidence: 'EVIDENCE', ems: 'EMS', done: 'REPORT', info: 'FIELD' };
const STEP_KIND_CLASS = { arrest: 'red', evidence: 'blue', ems: 'green', done: 'gold', info: '' };
const STEP_ACTION = { arrest: 'Detain Suspect', evidence: 'Collect Evidence', ems: 'Confirm EMS', done: 'Complete Final Step', info: 'Complete Step' };

const DISTRICT_COLORS = {
  station: '#274c7c', hospital: '#5b2b34', school: '#4a3d1d', park: '#1d4a33', riverpark: '#1d4a45',
  mall: '#3a3357', gas: '#3a3a2a', fastfood: '#4a3324', hotel: '#3c3350', apartments: '#2f3b50',
  construction: '#4a3b24', firestation: '#572b27', market: '#3a3357', autoshop: '#2f3f45',
  downtown: '#1e3452', residential: '#233448', suburban: '#253c4a', commercial: '#28394f',
  industrial: '#30363f', woodland: '#1d3b2b', rural: '#1d3b2b',
};

const MINIMAP_DISTRICT_LABEL = {
  'Police Headquarters': 'HQ', 'Memorial Medical Center': 'Medical Ctr', 'Sam Houston High School': 'High School',
  'Discovery Green Park': 'Park', 'Lone Star Mall': 'Mall', 'Lone Star Fuel': 'Fuel',
  'Downtown Houston': 'Downtown', 'Residential District': 'Residential', 'Suburban Heights': 'Suburban',
  'Commerce District': 'Commerce', 'Ship Channel Industrial': 'Ship Channel', 'Buffalo Bayou Park': 'Bayou Park',
  'Piney Woods': 'Woods', 'Harris County Rural': 'Rural',
};

export class UI {
  constructor(game) {
    this.game = game;
    this.modalStack = [];
    this.joy = { x: 0, y: 0, active: false, pointerId: null };
    this.look = { pointerId: null, lastX: 0, lastY: 0 };
    this.toasts = [];
    this.radioMessages = [];
    this._lastHud = {};
    this._range = null;
    this._rangeTimers = [];
    this._bound = false;
    this.$ = (id) => document.getElementById(id);
  }

  /* ============================ SETUP / BINDINGS ============================ */
  init() {
    if (this._bound) return;
    this._bound = true;
    const $ = this.$;

    // --- main menu ---
    $('menuStart')?.addEventListener('click', () => this.game.startOrResumeShift());
    const openCareer = () => this.openModal('career');
    const openGarage = () => this.openModal('garage');
    const openSettings = () => this.openModal('settings');
    $('menuCareer')?.addEventListener('click', openCareer);
    $('menuCareerTop')?.addEventListener('click', openCareer);
    $('menuGarage')?.addEventListener('click', openGarage);
    $('menuSettings')?.addEventListener('click', openSettings);
    $('menuSettingsTop')?.addEventListener('click', openSettings);

    // --- HUD ---
    $('btnPause')?.addEventListener('click', () => this.game.pauseGame());
    $('btnPrimary')?.addEventListener('click', () => this.game.usePrimary());
    $('btnSiren')?.addEventListener('click', () => this.game.cycleSiren());
    $('btnLights')?.addEventListener('click', () => this.game.toggleLights());
    $('btnTStop')?.addEventListener('click', () => this.game.trafficStopAction());
    $('btnHorn')?.addEventListener('click', () => this.game.horn());
    $('btnCad')?.addEventListener('click', () => this.game.openCAD());
    $('hudCallCard')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-act]');
      if (!btn) return;
      const act = btn.dataset.act;
      const call = this.game.currentCall || this.game.nearestOpenCall();
      if (!call) return;
      if (act === 'respond') this.game.respondToCall(call);
      else if (act === 'work') this.game.openCallPanel(call);
      else if (act === 'mdt') this.game.openCAD();
    });
    $('hudCustody')?.addEventListener('click', () => this.game.openBooking());

    // --- modal delegation ---
    $('modalPanel')?.addEventListener('click', (e) => {
      const el = e.target.closest('[data-act]');
      if (!el || el.disabled) return;
      e.preventDefault();
      e.stopPropagation();
      this.handleAction(el.dataset.act, el.dataset, el, e);
    });
    $('modalBackdrop')?.addEventListener('click', () => this.closeModal());

    // --- joystick ---
    const joyZone = $('joyZone');
    if (joyZone) {
      const updateJoy = (e) => {
        if (!this.joy.active || e.pointerId !== this.joy.pointerId) return;
        const rect = joyZone.getBoundingClientRect();
        const cx = rect.left + rect.width / 2, cy = rect.top + rect.height / 2;
        let dx = e.clientX - cx, dy = e.clientY - cy;
        const maxR = rect.width * 0.34;
        const len = Math.hypot(dx, dy);
        if (len > maxR) { dx = (dx / len) * maxR; dy = (dy / len) * maxR; }
        this.joy.x = dx / maxR; this.joy.y = dy / maxR;
        const knob = this.$('joyKnob');
        if (knob) knob.style.transform = `translate(${dx}px, ${dy}px)`;
      };
      const endJoy = (e) => {
        if (e.pointerId !== this.joy.pointerId) return;
        this.joy.active = false; this.joy.pointerId = null; this.joy.x = 0; this.joy.y = 0;
        joyZone.classList.remove('active');
        const knob = this.$('joyKnob');
        if (knob) knob.style.transform = 'translate(0px, 0px)';
      };
      joyZone.addEventListener('pointerdown', (e) => {
        e.preventDefault(); e.stopPropagation();
        this.joy.active = true; this.joy.pointerId = e.pointerId;
        joyZone.classList.add('active');
        try { joyZone.setPointerCapture(e.pointerId); } catch (_) { /* ignore */ }
        updateJoy(e);
      });
      joyZone.addEventListener('pointermove', (e) => { e.preventDefault(); updateJoy(e); });
      joyZone.addEventListener('pointerup', endJoy);
      joyZone.addEventListener('pointercancel', endJoy);
      joyZone.addEventListener('lostpointercapture', endJoy);
    }

    // --- touch prevent double-tap zoom / context menus ---
    const pad = $('touchPad');
    if (pad) {
      pad.addEventListener('contextmenu', (e) => e.preventDefault());
      pad.addEventListener('pointerdown', (e) => e.stopPropagation());
      // add pressed feedback while touched
      pad.addEventListener('pointerdown', (e) => { const b = e.target.closest('.tbtn'); if (b) b.classList.add('pressed'); });
      const clearPressed = () => pad.querySelectorAll('.pressed').forEach(b => b.classList.remove('pressed'));
      pad.addEventListener('pointerup', clearPressed);
      pad.addEventListener('pointercancel', clearPressed);
      pad.addEventListener('pointerleave', clearPressed);
    }

    // --- camera look drag on canvas ---
    const canvas = this.$('game');
    if (canvas) {
      canvas.addEventListener('contextmenu', (e) => e.preventDefault());
      canvas.addEventListener('pointerdown', (e) => {
        if (this.game.mode !== 'play' || this.hasModal()) return;
        if (e.button !== undefined && e.button !== 0) return;
        this.look.pointerId = e.pointerId; this.look.lastX = e.clientX; this.look.lastY = e.clientY;
        try { canvas.setPointerCapture(e.pointerId); } catch (_) { /* ignore */ }
      });
      canvas.addEventListener('pointermove', (e) => {
        if (this.look.pointerId !== e.pointerId) return;
        const dx = e.clientX - this.look.lastX, dy = e.clientY - this.look.lastY;
        this.look.lastX = e.clientX; this.look.lastY = e.clientY;
        this.game.onLookDelta(dx, dy);
      });
      const endLook = (e) => { if (this.look.pointerId === e.pointerId) this.look.pointerId = null; };
      canvas.addEventListener('pointerup', endLook);
      canvas.addEventListener('pointercancel', endLook);
      canvas.addEventListener('lostpointercapture', endLook);
      canvas.addEventListener('wheel', (e) => { e.preventDefault(); this.game.onWheelDelta(e.deltaY); }, { passive: false });
    }

    window.addEventListener('resize', () => this.game.onResize());
    this.applyTouchMode();
  }

  /* ============================ LOADING / SCREENS ============================ */
  setLoading(progress, text) {
    const fill = this.$('loadingFill'), label = this.$('loadingText');
    if (fill) fill.style.width = `${Math.round(clamp(progress, 0, 1) * 100)}%`;
    if (label && text) label.textContent = text;
  }
  hideLoading() {
    const el = this.$('loading');
    if (!el) return;
    el.classList.add('fade-out');
    setTimeout(() => el.classList.add('hidden'), 520);
  }
  showMenu() {
    const menu = this.$('menu');
    if (menu) menu.classList.remove('hidden');
    this.$('hud')?.classList.add('hidden');
    this.refreshMenu();
  }
  hideMenu() { this.$('menu')?.classList.add('hidden'); }
  refreshMenu() {
    const g = this.game, p = g.profile;
    const r = rankInfo(p.xp);
    const active = !!p.shift.active;
    const label = this.$('menuStartLabel');
    if (label) label.textContent = active ? 'RESUME SHIFT' : (p.stats.shifts > 0 ? 'START NEXT SHIFT' : 'START SHIFT');
    const prof = this.$('menuProfile');
    if (prof) {
      const div = divisionById(p.division);
      const veh = VEHICLES[p.vehicleId];
      prof.innerHTML = `
        <span class="mp-chip gold">★ <b>${esc(r.rank.name)}</b></span>
        <span class="mp-chip">Shift <b>${p.shift.number}</b>${active ? ' • In Progress' : ''}</span>
        <span class="mp-chip">${esc(div.name)}</span>
        <span class="mp-chip">Unit <b>${esc(veh?.unit || '2A-14')}</b></span>
        <span class="mp-chip">${fmtMoney(p.money)}</span>
        <span class="mp-chip">${p.stats.calls} Calls • ${p.stats.stops} Stops</span>
        ${g.ambient?.manifest ? `<span class="mp-chip">City Life <b>${g.ambient.manifest.total}</b> live details</span>` : ''}`;
    }
  }
  showHud() {
    this.$('hud')?.classList.remove('hidden');
    this.$('menu')?.classList.add('hidden');
  }
  setHudVisible(v) { this.$('hud')?.classList.toggle('hidden', !v); }

  useTouch() { return !!this.touchMode; }
  applyTouchMode() {
    const setting = this.game.profile.settings.touch || 'auto';
    let touch;
    if (setting === 'on') touch = true;
    else if (setting === 'off') touch = false;
    else touch = (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) || (navigator.maxTouchPoints || 0) > 0;
    this.touchMode = touch;
    const hud = this.$('hud');
    if (hud) hud.classList.toggle('touch-mode', touch);
    this.$('joyZone')?.classList.toggle('hidden', !touch);
    this.$('touchPad')?.classList.toggle('hidden', !touch);
    this.$('joyZone')?.classList.toggle('lefty', !!this.game.profile.settings.leftHanded);
    document.documentElement.style.setProperty('--hud-scale', this.game.profile.settings.hudScale || 1);
    if (this.game.player) this.game.onTouchModeChanged?.(touch);
  }

  /* ============================ TOASTS / RADIO / PROMPT ============================ */
  toast(text, type = 'info', ms = 3200) {
    const stack = this.$('toastStack');
    if (!stack) return;
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.textContent = text;
    stack.appendChild(el);
    while (stack.children.length > 4) stack.firstChild.remove();
    setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 320); }, ms);
  }
  radio(text) {
    this.radioMessages.unshift({ text, t: Date.now() });
    if (this.radioMessages.length > 4) this.radioMessages.pop();
    const ticker = this.$('radioTicker'), txt = this.$('radioTickerText');
    if (ticker && txt) { ticker.classList.remove('hidden'); txt.textContent = text; }
  }
  setPrompt(context) {
    const prompt = this.$('prompt');
    if (!prompt) return;
    if (!context) { prompt.classList.add('hidden'); return; }
    const sig = context.key + '|' + context.text + '|' + (this.touchMode ? 't' : 'd');
    if (this._lastHud.promptSig === sig) return;
    this._lastHud.promptSig = sig;
    prompt.innerHTML = this.touchMode ? `<span>${esc(context.text)}</span>` : `<b>${esc(context.key || 'E')}</b><span>${esc(context.text)}</span>`;
    prompt.classList.remove('hidden');
  }

  /* ============================ MODALS ============================ */
  hasModal() { return this.modalStack.length > 0; }
  topModal() { return this.modalStack[this.modalStack.length - 1] || null; }
  openModal(kind, data = {}, opts = {}) {
    if (opts.replace && this.modalStack.length) this.modalStack[this.modalStack.length - 1] = { kind, data };
    else this.modalStack.push({ kind, data });
    this.renderModal();
    this.game.onModalChange?.();
  }
  closeModal() {
    if (!this.modalStack.length) return;
    this.modalStack.pop();
    this.renderModal();
    this.game.onModalChange?.();
  }
  clearModals() {
    this.modalStack.length = 0;
    this.renderModal();
    this.game.onModalChange?.();
  }
  updateModal() {
    if (!this.modalStack.length) return;
    // Preserve scroll position of the modal body across re-renders
    const body = this.$('modalPanel')?.querySelector('.m-body');
    const scroll = body ? body.scrollTop : 0;
    this.renderModal(scroll);
  }
  cleanupTransient() {
    for (const t of this._rangeTimers) { clearTimeout(t); clearInterval(t); }
    this._rangeTimers = [];
    this._range = null;
  }
  renderModal(keepScroll = 0) {
    this.cleanupTransient();
    const root = this.$('modalRoot'), panel = this.$('modalPanel');
    if (!root || !panel) return;
    if (!this.modalStack.length) {
      root.classList.add('hidden');
      panel.innerHTML = '';
      panel.className = 'modal-panel';
      return;
    }
    const top = this.topModal();
    const out = this.renderModalContent(top.kind, top.data);
    panel.className = `modal-panel ${out.panelClass || ''}`;
    panel.innerHTML = out.html;
    root.classList.remove('hidden');
    if (out.after) out.after(panel);
    const body = panel.querySelector('.m-body');
    if (body && keepScroll) body.scrollTop = keepScroll;
  }

  hideModalForGameplay() { this.clearModals(); }

  renderModalContent(kind, data) {
    switch (kind) {
      case 'pause': return this.renderPause();
      case 'mdt': return this.renderMDT();
      case 'call': return this.renderCall(data);
      case 'stop': return this.renderStop();
      case 'booking': return this.renderBooking();
      case 'career': return this.renderCareer();
      case 'garage': return this.renderGarage();
      case 'settings': return this.renderSettings();
      case 'summary': return this.renderSummary(data);
      case 'tutorial': return this.renderTutorial();
      case 'range': return this.renderRange();
      case 'confirm': return this.renderConfirm(data);
      default: return { html: this.head('', 'ERROR', 'Unknown panel') + '<div class="m-body"><p class="muted">Panel unavailable.</p></div>' };
    }
  }

  head(icon, kicker, title, sub = '', closable = true) {
    return `<div class="m-head">
      <div class="m-head-icon">${icon || '★'}</div>
      <div class="m-title-wrap">
        <div class="m-kicker">${esc(kicker)}</div>
        <div class="m-title">${esc(title)}</div>
        ${sub ? `<div class="m-sub">${esc(sub)}</div>` : ''}
      </div>
      ${closable ? '<button class="m-close" data-act="modal-close" aria-label="Close">✕</button>' : ''}
    </div>`;
  }

  /* ---------------------------- PAUSE ---------------------------- */
  renderPause() {
    const g = this.game, p = g.profile;
    const r = rankInfo(p.xp);
    return {
      panelClass: 'narrow',
      html: `
        ${this.head('≡', 'COMMAND MENU', 'Paused', `Shift ${p.shift.number} • ${fmtTime(g.clockMin() / 60)} • ${r.rank.name}`)}
        <div class="m-body">
          <div class="pause-grid">
            <button class="pause-btn full" data-act="pause-resume"><span class="pb-ico">▶</span><span>Resume Patrol<small>Back to the streets</small></span></button>
            <button class="pause-btn" data-act="pause-mdt"><span class="pb-ico">▤</span><span>CAD / MDT<small>Active calls & records</small></span></button>
            <button class="pause-btn" data-act="pause-career"><span class="pb-ico">★</span><span>Career<small>Rank, stats & division</small></span></button>
            <button class="pause-btn" data-act="pause-garage"><span class="pb-ico">▰</span><span>Garage<small>Choose your patrol unit</small></span></button>
            <button class="pause-btn" data-act="pause-settings"><span class="pb-ico">⚙</span><span>Settings<small>Audio, controls & quality</small></span></button>
            <button class="pause-btn" data-act="pause-tutorial"><span class="pb-ico">?</span><span>How to Play<small>Controls & field guide</small></span></button>
            <button class="pause-btn" data-act="pause-endshift"><span class="pb-ico">⏻</span><span>End Shift<small>Finish & collect salary</small></span></button>
            <button class="pause-btn full" data-act="pause-mainmenu"><span class="pb-ico">⌂</span><span>Save & Return to Main Menu<small>Progress is saved automatically</small></span></button>
          </div>
        </div>`,
    };
  }

  /* ---------------------------- MDT / CAD ---------------------------- */
  renderMDT() {
    const g = this.game, p = g.profile;
    const calls = g.calls.slice().sort((a, b) => a.priority - b.priority);
    const unitState = g.unitStatus();
    const statusClass = unitState.code === 'on_scene' ? 'on' : unitState.code === 'enroute' || unitState.code === 'transporting' ? 'busy' : '';
    const callCards = calls.length ? calls.map(c => {
      const dist = g.distanceToCall(c);
      const isCur = g.currentCall && g.currentCall.id === c.id;
      const work = c.state === 'on_scene';
      return `<div class="cad-call p${c.priority} ${isCur ? 'current' : ''}">
        <div class="row">
          <span class="pill ${c.priority === 1 ? 'red' : c.priority === 2 ? 'orange' : 'blue'}">P${c.priority}</span>
          <span class="pill">${esc(c.code)}</span>
          <span class="pill">${esc(c.number)}</span>
          ${isCur ? '<span class="pill gold">CURRENT</span>' : ''}
          <span class="grow"></span>
          <span class="tiny muted">${c.state === 'on_scene' ? 'ON SCENE' : `~${Math.round(dist)} m`}</span>
        </div>
        <div class="cad-call-title">${esc(c.title)}</div>
        <div class="cad-call-desc">${esc(c.desc)}</div>
        <div class="tiny muted">${esc(c.address)} • Caller: ${esc(c.caller)} • ${esc(c.timeLabel)}</div>
        <div class="row">
          <button class="btn btn-sm ${isCur ? 'btn-ghost' : 'btn-primary'}" data-act="cad-respond" data-id="${c.id}">${isCur ? 'UPDATE ROUTE' : 'RESPOND'}</button>
          ${work ? `<button class="btn btn-sm btn-blue" data-act="cad-work" data-id="${c.id}">WORK SCENE</button>` : ''}
        </div>
      </div>`;
    }).join('') : `<div class="cad-empty">No active calls in queue.<br>Request an assignment or continue patrol.</div>`;

    const recCalls = (p.records.calls || []).slice(0, 5);
    const recCites = (p.records.citations || []).slice(0, 4);
    const recordsHtml = [
      ...recCalls.map(r => `<div class="rec-item"><span class="pill ${r.priority === 1 ? 'red' : 'gold'}">${esc(r.code || 'CALL')}</span><b>${esc(r.title)}</b><span class="rec-meta">${esc(r.disposition || 'Resolved')} • ${esc(r.date || '')}</span></div>`),
      ...recCites.map(r => `<div class="rec-item"><span class="pill blue">CITE</span><b>${esc(r.label)}</b><span class="rec-meta">${fmtMoney(r.fine || 0)} • ${esc(r.date || '')}</span></div>`),
    ].join('');
    return {
      panelClass: 'wide',
      html: `
        ${this.head('▤', 'MOBILE DATA TERMINAL', 'Computer-Aided Dispatch', `Unit ${VEHICLES[p.vehicleId]?.unit || '2A-14'} • ${p.name}`)}
        <div class="m-body">
          <div class="mdt-status ${statusClass}"><span class="st-dot"></span><b>${esc(unitState.label)}</b><span class="grow"></span><span class="muted tiny">Shift ${p.shift.number} • ${fmtTime(this.game.clockMin() / 60)}</span></div>
          <div class="m-section">
            <div class="sec-title"><span>Active Calls <b>(${calls.length})</b></span>
              <button class="btn btn-sm btn-blue" data-act="cad-request" ${calls.length >= 4 ? 'disabled' : ''}>+ REQUEST ASSIGNMENT</button>
            </div>
            <div style="display:flex;flex-direction:column;gap:8px;">${callCards}</div>
          </div>
          <div class="m-section">
            <div class="sec-title"><span>Recent Records</span></div>
            ${recordsHtml ? `<div class="rec-list">${recordsHtml}</div>` : '<div class="cad-empty">No reports filed yet this career.</div>'}
          </div>
        </div>
        <div class="m-foot"><button class="btn btn-ghost" data-act="modal-close">CLOSE</button></div>`,
    };
  }

  /* ---------------------------- CALL PANEL ---------------------------- */
  renderCall(data) {
    const g = this.game, p = g.profile;
    const call = g.findCall(data?.id) || g.currentCall;
    if (!call) return { panelClass: '', html: this.head('!', 'CAD', 'Call Unavailable') + `<div class="m-body"><div class="cad-empty">This call is no longer active.</div></div><div class="m-foot"><button class="btn btn-ghost" data-act="modal-close">CLOSE</button></div>` };
    const dist = g.distanceToCall(call);
    const onScene = call.state === 'on_scene';
    const stepsHtml = call.steps.map((s, i) => {
      const done = !!s.done;
      const isNext = i === call.stepIndex && !done;
      const locked = i > call.stepIndex && !done;
      const cls = done ? 'done' : isNext ? 'next' : 'locked';
      let desc = '';
      if (s.kind === 'arrest') desc = 'Take the suspect into custody and apply handcuffs. The suspect must then be transported to HCP HQ Intake for booking.';
      else if (s.kind === 'evidence') desc = call.evidenceLabel ? `Photograph, document and secure potential evidence: ${call.evidenceLabel}.` : 'Photograph and document the scene for the report.';
      else if (s.kind === 'ems') desc = 'Confirm EMS is on scene, assist with patient care and transfer patient custody.';
      else if (s.kind === 'done') desc = 'Complete this final field action, then choose a disposition to clear the call and file the report.';
      else desc = 'Complete this field action and document the details in the incident log.';
      return `<div class="step ${cls}">
        <div class="step-num">${done ? '✓' : i + 1}</div>
        <div class="step-main">
          <div class="row" style="gap:6px;align-items:center;">
            <div class="step-label grow">${esc(s.label)}</div>
            <span class="pill ${STEP_KIND_CLASS[s.kind] || ''} step-tag">${STEP_KIND_LABEL[s.kind] || 'FIELD'}</span>
          </div>
          <div class="step-desc">${esc(desc)}</div>
          ${done && s.log ? `<div class="step-log">✓ ${esc(s.log)}</div>` : ''}
          ${isNext && onScene ? `<button class="btn btn-sm ${s.kind === 'arrest' ? 'btn-danger' : 'btn-primary'} step-btn" data-act="call-step">${esc(STEP_ACTION[s.kind] || 'Complete Step')}</button>` : ''}
        </div>
      </div>`;
    }).join('');

    const evidenceHtml = call.evidence.length ? `<div class="m-section"><div class="sec-title"><span>Evidence Logged <b>(${call.evidence.length})</b></span></div>
      <div class="evidence-list">${call.evidence.map(e => `<div class="evidence-item"><span>◆</span><span><b>${esc(e.number)}</b> — ${esc(e.label)}</span></div>`).join('')}</div></div>` : '';

    const allDone = call.stepIndex >= call.steps.length;
    const custodyHere = call.arrested && g.custody && g.custody.callId === call.id;
    let resolveHtml = '';
    if (!onScene) {
      resolveHtml = `<div class="m-section"><div class="arrest-banner"><span>🚔</span><span>${call.state === 'enroute' ? 'You are en route. Arrive on scene to begin working the call.' : 'Respond to the call to stage the scene and unlock field actions.'}</span></div>
        <div class="row" style="margin-top:8px;"><button class="btn btn-primary btn-block" data-act="cad-respond" data-id="${call.id}">RESPOND — ${Math.round(dist)} m AWAY</button></div></div>`;
    } else if (!allDone) {
      resolveHtml = `<div class="m-section"><div class="arrest-banner"><span>📍</span><span>Complete each field action in order. The next available action is highlighted above.</span></div></div>`;
    } else {
      resolveHtml = `<div class="m-section ${custodyHere ? 'red' : 'green'}">
        <div class="sec-title"><span>Disposition <b>— Clear the call</b></span></div>
        ${custodyHere ? `<div class="arrest-banner" style="margin-bottom:9px;"><span>⛓</span><span><b>${esc(g.custody.person.name)}</b> is in custody. You can clear this call now, then transport and book the suspect at HCP HQ Intake (front plaza or patrol lot).</span></div>` : ''}
        <div class="resolve-grid">
          <button class="btn btn-success" data-act="call-resolve" data-disp="resolved">CLEAR — RESOLVED</button>
          <button class="btn btn-blue" data-act="call-resolve" data-disp="advised">ADVISED & CLEARED</button>
          <button class="btn btn-ghost" data-act="call-resolve" data-disp="unfounded">UNFOUNDED</button>
          <button class="btn btn-ghost" data-act="call-resolve" data-disp="citation">CITATION ISSUED</button>
        </div>
      </div>`;
    }

    return {
      panelClass: '',
      html: `
        ${this.head('☎', `CAD CALL ${call.number} • ${call.code}`, call.title, `${call.address} • ${call.timeLabel}`)}
        <div class="m-body">
          <div class="m-section">
            <div class="row" style="margin-bottom:7px;">
              <span class="pill ${call.priority === 1 ? 'red' : call.priority === 2 ? 'orange' : 'blue'}">PRIORITY ${call.priority}</span>
              <span class="pill ${onScene ? 'gold' : ''}">${onScene ? 'ON SCENE' : call.state === 'enroute' ? 'EN ROUTE' : 'PENDING'}</span>
              ${call.cctv > 0 ? `<span class="pill blue">CCTV ${Math.round(call.cctv * 100)}%</span>` : ''}
              ${call.ems ? '<span class="pill green">EMS</span>' : ''}
              ${call.fire ? '<span class="pill red">FIRE</span>' : ''}
              ${call.caseId ? `<span class="pill">${esc(call.caseId)}</span>` : ''}
            </div>
            <div class="call-summary">${esc(call.desc)}</div>
            <div class="call-meta-grid" style="margin-top:9px;">
              <div class="kv"><small>Caller</small><b>${esc(call.caller)}</b></div>
              <div class="kv"><small>Distance</small><b>${Math.round(dist)} m</b></div>
              <div class="kv gold"><small>Value</small><b>${Math.round(call.xp * g.divisionBonusFor(call))} XP • ${fmtMoney(g.callPayFor(call))}</b></div>
            </div>
          </div>
          ${evidenceHtml}
          <div class="m-section">
            <div class="sec-title"><span>Field Actions <b>(${call.steps.filter(s => s.done).length}/${call.steps.length})</b></span>${onScene ? '' : '<span class="pill">LOCKED UNTIL ON SCENE</span>'}</div>
            <div class="steps">${stepsHtml}</div>
          </div>
          ${resolveHtml}
        </div>
        <div class="m-foot">
          <button class="btn btn-ghost" data-act="modal-close">RETURN TO PATROL</button>
        </div>`,
    };
  }

  /* ---------------------------- TRAFFIC STOP ---------------------------- */
  renderStop() {
    const g = this.game, stop = g.currentStop;
    if (!stop) return { panelClass: '', html: this.head('▣', 'TRAFFIC STOP', 'No Active Stop') + `<div class="m-body"><div class="cad-empty">No vehicle is currently pulled over.</div></div><div class="m-foot"><button class="btn btn-ghost" data-act="modal-close">CLOSE</button></div>` };
    const rec = stop.record;
    const veh = rec.vehicle, drv = rec.driver;
    const vehTitle = `${veh.year} ${veh.make || ''} ${veh.model || ''}`.trim();
    const flagsHtml = [
      ['Registration', rec.queried ? rec.flags.registration : 'Not queried'],
      ['Insurance', rec.queried ? rec.flags.insurance : 'Not queried'],
      ['License status', rec.queried ? rec.flags.license : 'Not queried'],
      ['Warrants', rec.queried ? (rec.flags.warrants || 'None found') : 'Not queried'],
    ].map(([k, v]) => {
      const bad = rec.queried && v !== 'Valid' && v !== 'None found' && v !== 'Not queried';
      return `<div class="flag-row"><span>${k}</span><b class="${bad ? 'red' : rec.queried ? 'green' : 'muted'}">${esc(v)}</b></div>`;
    }).join('');
    const logHtml = rec.notes.length ? `<div class="stop-log">${rec.notes.map(n => `<div class="stop-log-item">${esc(n)}</div>`).join('')}</div>` : '';
    const citeHtml = rec.queried || rec.docs ? `<div class="m-section">
        <div class="sec-title"><span>Enforcement — Issue Citation</span><span class="tiny muted">Fine paid to county</span></div>
        <div class="cite-list">${CITATIONS.map(c => `<button class="cite-btn" data-act="stop-cite" data-id="${c.id}"><b>${esc(c.label)}</b><small>${fmtMoney(c.fine)} • ${c.points} pt${c.points === 1 ? '' : 's'}</small></button>`).join('')}</div>
      </div>` : `<div class="m-section"><div class="arrest-banner"><span>📋</span><span>Request the driver's documents or run the plates to unlock citations and enforcement options.</span></div></div>`;
    const deltas = (rec.violations || []).map(v => v.label).join(', ');
    return {
      panelClass: '',
      html: `
        ${this.head('▣', 'TRAFFIC STOP', vehTitle || 'Vehicle Stop', `${veh.plate} • ${rec.location}`)}
        <div class="m-body">
          <div class="m-section accent">
            <div class="stop-driver">
              <div class="stop-avatar">${esc(initials(drv.name))}</div>
              <div class="grow">
                <div class="stop-driver-name">${esc(drv.name)}</div>
                <div class="stop-driver-sub">${rec.docs ? `DOB ${esc(drv.dob)} • Lic ${esc(drv.license)}` : 'Driver license not yet requested'}</div>
                ${rec.docs ? `<div class="stop-driver-sub">${esc(drv.address)}</div>` : ''}
              </div>
              ${!rec.docs ? `<button class="btn btn-sm btn-primary" data-act="stop-docs">REQUEST DOCS</button>` : '<span class="pill green">DOCS RECEIVED</span>'}
            </div>
          </div>
          <div class="m-section">
            <div class="sec-title"><span>Vehicle & Observed Violations</span><span class="pill blue">${esc(veh.color)}</span></div>
            <div class="call-meta-grid" style="margin-bottom:8px;">
              <div class="kv"><small>Plate</small><b class="mono">${esc(veh.plate)}</b></div>
              <div class="kv"><small>Make / Model</small><b>${esc(veh.make || '')} ${esc(veh.model || '')}</b></div>
              <div class="kv"><small>Year / Color</small><b>${esc(String(veh.year || ''))} ${esc(veh.color || '')}</b></div>
            </div>
            <div class="violation-chips">${(rec.violations || []).map(v => `<span class="violation-chip">${esc(v.label)}</span>`).join('') || '<span class="tiny muted">No violations recorded</span>'}</div>
            <div class="row" style="margin-top:8px;">
              <button class="btn btn-sm btn-blue" data-act="stop-query" ${rec.queried ? 'disabled' : ''}>${rec.queried ? 'QUERY COMPLETE' : 'RUN PLATES & WARRANT CHECK'}</button>
              <button class="btn btn-sm btn-ghost" data-act="stop-backup">REQUEST BACKUP</button>
            </div>
          </div>
          <div class="m-section">
            <div class="sec-title"><span>Records Check</span>${rec.queried ? '<span class="pill gold">NCIC / TLETS</span>' : ''}</div>
            ${flagsHtml}
          </div>
          ${logHtml}
          ${citeHtml}
          <div class="m-section red">
            <div class="sec-title"><span>Resolution</span>${rec.queried && rec.flags.warrants ? '<span class="pill red">ACTIVE WARRANT</span>' : ''}</div>
            <div class="row">
              <button class="btn btn-sm btn-danger grow" data-act="stop-arrest">ARREST DRIVER</button>
              <button class="btn btn-sm btn-ghost grow" data-act="stop-release">RELEASE DRIVER</button>
            </div>
            <div class="tiny muted" style="margin-top:6px;">Arresting places the driver in your custody for transport to HCP HQ Intake. Releasing returns the vehicle to traffic.</div>
          </div>
        </div>
        <div class="m-foot"><button class="btn btn-ghost" data-act="modal-close">STEP AWAY</button></div>`,
    };
  }

  /* ---------------------------- BOOKING ---------------------------- */
  renderBooking() {
    const g = this.game, c = g.custody;
    if (!c) {
      return {
        panelClass: 'narrow',
        html: `${this.head('⛓', 'HCP INTAKE', 'Booking', 'Harris County Police Headquarters')}
          <div class="m-body"><div class="cad-empty">No suspect is currently in custody.<br>Make an arrest during a call or traffic stop to bring them here.</div></div>
          <div class="m-foot"><button class="btn btn-ghost" data-act="modal-close">CLOSE</button></div>`,
      };
    }
    const near = g.nearHQ();
    const dist = g.distanceToHQ();
    const charges = c.charges?.length ? c.charges : ['Pending review'];
    const vehicle = c.vehicle;
    return {
      panelClass: '',
      html: `
        ${this.head('⛓', 'HCP INTAKE & BOOKING', `Book ${c.person.name}`, near ? 'You are at HCP Headquarters — ready to process.' : `Drive to HCP HQ Intake (${Math.round(dist)} m away) to complete booking.`)}
        <div class="m-body">
          <div class="m-section red">
            <div class="arrest-person">
              <div class="arrest-avatar">${esc(initials(c.person.name))}</div>
              <div class="grow">
                <div class="stop-driver-name">${esc(c.person.name)}</div>
                <div class="stop-driver-sub">DOB ${esc(c.person.dob)} • ${esc(c.person.height || '5\'9"')} • ${esc(c.person.eyes || 'Brown')} eyes</div>
                <div class="stop-driver-sub">${esc(c.person.address || '')}</div>
              </div>
              <span class="pill red">IN CUSTODY</span>
            </div>
          </div>
          <div class="call-meta-grid">
            <div class="kv"><small>Source</small><b>${c.source === 'stop' ? 'Traffic Stop' : 'CAD Call'}</b></div>
            <div class="kv"><small>Reference</small><b>${esc(c.ref || '—')}</b></div>
            <div class="kv"><small>Case File</small><b>${esc(c.caseId || 'Pending')}</b></div>
            <div class="kv"><small>Arresting Officer</small><b>${esc(g.profile.name.replace(/^Officer\s+/i, ''))} #4417</b></div>
          </div>
          <div class="m-section">
            <div class="sec-title"><span>Charges</span></div>
            <ul class="charge-list">${charges.map(ch => `<li>${esc(ch)}</li>`).join('')}</ul>
          </div>
          ${vehicle ? `<div class="m-section">
            <div class="sec-title"><span>Vehicle / Property</span></div>
            <div class="call-meta-grid">
              <div class="kv"><small>Vehicle</small><b>${esc(`${vehicle.year || ''} ${vehicle.make || ''} ${vehicle.model || ''}`.trim())}</b></div>
              <div class="kv"><small>Plate</small><b class="mono">${esc(vehicle.plate || '—')}</b></div>
              <div class="kv"><small>Color</small><b>${esc(vehicle.color || '—')}</b></div>
            </div>
          </div>` : ''}
          <div class="m-section ${near ? 'green' : ''}">
            <div class="arrest-banner">
              <span>${near ? '✅' : '🧭'}</span>
              <span>${near ? 'Intake is ready. Confirm booking to process fingerprints, photographs and charges. The suspect will be transferred to county custody.' : `Intake intake is located at HCP Headquarters (1201 Justice Way). You are <b>${Math.round(dist)} m</b> away — drive to the front plaza or patrol lot and open the panel again.`}</span>
            </div>
          </div>
        </div>
        <div class="m-foot">
          <button class="btn btn-ghost" data-act="modal-close">NOT YET</button>
          <button class="btn btn-primary" data-act="book-confirm" ${near ? '' : 'disabled'}>CONFIRM BOOKING${near ? '' : ` — ${Math.round(dist)} m TO HQ`}</button>
        </div>`,
    };
  }

  /* ---------------------------- CAREER ---------------------------- */
  renderCareer() {
    const g = this.game, p = g.profile, r = rankInfo(p.xp), s = p.stats;
    const rankIndex = r.index;
    const k9 = p.k9;
    const divisions = DIVISIONS.map(d => {
      const unlocked = rankIndex >= d.req;
      const current = p.division === d.id;
      return `<div class="div-card ${current ? 'current' : ''} ${unlocked ? '' : 'locked'}">
        <div class="row between"><h4>${esc(d.name)}</h4>${current ? '<span class="pill gold">CURRENT</span>' : ''}</div>
        <p>${esc(d.desc)}</p>
        <div class="row between" style="margin-top:2px;"><span class="tiny gold">${esc(d.bonus)}</span>
          ${current ? '' : unlocked ? `<button class="btn btn-sm btn-outline-blue" data-act="career-division" data-id="${d.id}">ASSIGN</button>` : `<span class="pill">REQ ${esc(RANKS[d.req]?.name || '—')}</span>`}
        </div>
      </div>`;
    }).join('');
    const achs = ACHIEVEMENTS.map(a => {
      const on = p.achievements.includes(a.id);
      return `<div class="ach ${on ? 'on' : ''}"><div class="ach-ico">${on ? '★' : '☆'}</div><div><b>${esc(a.name)}</b><small>${esc(a.desc)}</small></div></div>`;
    }).join('');
    const cases = p.cases.slice().sort((a, b) => (b.id || 0) - (a.id || 0)).slice(0, 8);
    const casesHtml = cases.length ? `<div class="case-list">${cases.map(c => `<div class="case-item"><div><b>${esc(c.number)} — ${esc(c.title)}</b><small>${esc(c.opened || '')}${c.closed ? ` • Closed ${esc(c.closed)}` : ''} • ${c.evidence?.length || 0} evidence item(s)</small></div><span class="pill ${c.status === 'closed' ? 'green' : 'gold'}">${c.status === 'closed' ? 'CLOSED' : 'OPEN'}</span></div>`).join('')}</div>` : '<div class="cad-empty">No investigation cases opened yet.</div>';
    const history = (p.history || []).slice(0, 6);
    const historyHtml = history.length ? `<div class="rec-list">${history.map(h => `<div class="rec-item"><span class="pill ${h.type === 'shift' ? 'gold' : h.type === 'arrest' ? 'red' : 'blue'}">${esc((h.type || 'LOG').toUpperCase())}</span><b>${esc(h.text)}</b><span class="rec-meta">${esc(h.date || '')}</span></div>`).join('')}</div>` : '';
    const k9Html = k9.adopted ? `<div class="k9-box">
        <div class="row between"><div><b style="font-size:15px;">${esc(k9.name)}</b> <span class="muted small">• ${esc(k9.breed === 'malinois' ? 'Belgian Malinois' : k9.breed === 'lab' ? 'Labrador Retriever' : 'German Shepherd')}</span><div class="tiny muted">Bond ${k9.bond}% • Mood ${k9.mood}% • Energy ${k9.energy}%</div></div><span class="pill gold">K9 PARTNER</span></div>
        <div class="tiny muted">Your K9 partner follows you on foot and assists with searches on scene.</div>
      </div>` : `<div class="k9-box">
        <div class="small muted">Adopt a trained K9 partner to accompany you on patrol and accelerate searches. One-time adoption fee: <b class="gold">$350</b>.</div>
        <div class="row">
          <input class="inline-input grow" id="k9Name" maxlength="14" placeholder="Partner name" value="Rex" />
          <select class="inline-select" id="k9Breed">
            <option value="shepherd">German Shepherd</option>
            <option value="malinois">Belgian Malinois</option>
            <option value="lab">Labrador Retriever</option>
          </select>
          <button class="btn btn-sm btn-primary" data-act="career-k9" ${p.money < 350 ? 'disabled' : ''}>${p.money < 350 ? 'NEED $350' : 'ADOPT K9'}</button>
        </div>
      </div>`;
    const equip = EQUIPMENT_ITEMS.map(it => `<div class="equip-card"><b>${esc(it.name)}</b><small>${esc(it.cat)} • ${esc(it.auth)}${it.qty ? ` • Qty ${it.qty}` : ''}</small><span class="pill ${it.fictional ? 'red' : 'blue'}">${it.fictional ? 'FICTIONAL TRAINING ITEM' : `COND ${it.cond}%`}</span></div>`).join('');
    return {
      panelClass: 'wide',
      html: `
        ${this.head('★', 'PERSONNEL FILE', 'Career & Records', `${p.name} • Badge #4417 • ${divisionById(p.division).name}`)}
        <div class="m-body">
          <div class="m-section accent">
            <div class="rank-card">
              <div class="rank-insignia">${esc(r.rank.insignia)}<small>HCP</small></div>
              <div class="grow">
                <div class="rank-name">${esc(r.rank.name)}</div>
                <div class="rank-sub">${r.next ? `${Math.max(0, r.next.minXp - p.xp)} XP to ${esc(r.next.name)}` : 'Highest rank achieved — Chief of Police'} • Salary ${fmtMoney(r.rank.salary)} / shift</div>
                <div class="progress"><i style="width:${Math.round(r.progress * 100)}%"></i></div>
                <div class="row between tiny muted" style="margin-top:4px;"><span>${p.xp} XP total</span><span>${Math.round(r.progress * 100)}%</span></div>
              </div>
            </div>
          </div>
          <div class="stat-grid">
            <div class="stat-card"><b>${s.calls}</b><small>Calls Cleared</small></div>
            <div class="stat-card"><b>${s.stops}</b><small>Traffic Stops</small></div>
            <div class="stat-card"><b>${s.citations}</b><small>Citations</small></div>
            <div class="stat-card"><b>${s.arrests}</b><small>Bookings</small></div>
            <div class="stat-card"><b>${s.evidence}</b><small>Evidence</small></div>
            <div class="stat-card"><b>${s.casesClosed}</b><small>Cases Closed</small></div>
            <div class="stat-card"><b>${s.shifts}</b><small>Shifts Worked</small></div>
            <div class="stat-card"><b>${(s.distance / 1609.34).toFixed(1)}</b><small>Miles Driven</small></div>
          </div>
          <div class="m-section">
            <div class="sec-title"><span>K9 Unit</span><span class="tiny muted">K9 Division bonus: search speed +25%</span></div>
            ${k9Html}
          </div>
          <div class="m-section">
            <div class="sec-title"><span>Firearms & Training</span><span class="pill ${s.rangePassed > 0 ? 'green' : ''}">${s.rangePassed > 0 ? `QUALIFIED ×${s.rangePassed}` : 'NOT QUALIFIED'}</span></div>
            <div class="row between">
              <div class="small muted grow">Complete the HCP range qualification course on the fictional training range. Hit 4 of 5 targets to qualify and earn <b class="gold">${RANGE_INFO.xp} XP</b>.</div>
              <button class="btn btn-sm btn-primary" data-act="career-range">${s.rangePassed > 0 ? 'REQUALIFY' : 'START RANGE COURSE'}</button>
            </div>
          </div>
          <div class="m-section">
            <div class="sec-title"><span>Divisions</span><span class="tiny muted">Assignments unlocked by rank</span></div>
            <div class="div-grid">${divisions}</div>
          </div>
          <div class="m-section">
            <div class="sec-title"><span>Achievements <b>(${p.achievements.length}/${ACHIEVEMENTS.length})</b></span></div>
            <div class="ach-grid">${achs}</div>
          </div>
          <div class="m-section">
            <div class="sec-title"><span>Investigation Cases</span></div>
            ${casesHtml}
          </div>
          <div class="m-section">
            <div class="sec-title"><span>Duty Equipment</span></div>
            <div class="equip-grid">${equip}</div>
          </div>
          ${historyHtml ? `<div class="m-section"><div class="sec-title"><span>Recent Activity</span></div>${historyHtml}</div>` : ''}
        </div>
        <div class="m-foot"><button class="btn btn-ghost" data-act="modal-close">CLOSE</button></div>`,
    };
  }

  /* ---------------------------- GARAGE ---------------------------- */
  renderGarage() {
    const g = this.game, p = g.profile, rankIndex = rankInfo(p.xp).index;
    const cards = GARAGE_ORDER.map(id => {
      const v = VEHICLES[id];
      const locked = rankIndex < v.req;
      const selected = p.vehicleId === id;
      const cls = VEHICLE_CLASS[v.cls] || { label: v.cls, handling: '' };
      return `<div class="veh-card ${selected ? 'selected' : ''} ${locked ? 'locked' : ''}">
        <div class="row between"><div><div class="veh-name">${esc(v.name)}</div><div class="veh-unit">${esc(v.short)} • ${esc(v.agency)}</div></div>${selected ? '<span class="pill gold">ACTIVE</span>' : ''}</div>
        <div class="veh-desc">${esc(v.desc)}</div>
        <div class="veh-stat"><span>SPEED</span><div class="bar"><i style="width:${pct(v.maxSpeed, 60)}%"></i></div></div>
        <div class="veh-stat"><span>ACCEL</span><div class="bar"><i style="width:${pct(v.accel, 13)}%"></i></div></div>
        <div class="veh-stat"><span>GRIP</span><div class="bar"><i style="width:${pct(v.grip, 8)}%"></i></div></div>
        <div class="row between" style="margin-top:4px;">
          <span class="tiny muted">${esc(cls.label)} • ${esc(cls.handling)}</span>
          ${selected ? '<span class="pill gold">SELECTED</span>' : locked ? `<span class="pill">REQ ${esc(RANKS[v.req]?.name || '—')}</span>` : `<button class="btn btn-sm btn-primary" data-act="garage-select" data-id="${id}">SELECT</button>`}
        </div>
      </div>`;
    }).join('');
    return {
      panelClass: 'wide',
      html: `
        ${this.head('▰', 'HCP MOTOR POOL', 'Garage', `Select your patrol unit • ${rankInfo(p.xp).rank.name}`)}
        <div class="m-body">
          <div class="veh-grid">${cards}</div>
          <div class="m-section"><div class="tiny muted">Vehicles unlock as you are promoted. Walk to your current unit to enter it. Swapping units while seated requires you to exit the vehicle first.</div></div>
        </div>
        <div class="m-foot"><button class="btn btn-ghost" data-act="modal-close">CLOSE</button></div>`,
    };
  }

  /* ---------------------------- SETTINGS ---------------------------- */
  renderSettings() {
    const st = this.game.profile.settings;
    const slider = (key, label, desc, min, max, step, val, fmt) => `
      <div class="set-row"><div class="set-label"><b>${label}</b><small>${desc}</small></div>
        <div class="set-control"><input type="range" min="${min}" max="${max}" step="${step}" value="${val}" data-set="${key}" /><span class="set-val" id="setVal-${key}">${fmt(val)}</span></div></div>`;
    const toggle = (key, label, desc) => `
      <div class="set-row"><div class="set-label"><b>${label}</b><small>${desc}</small></div>
        <button class="toggle ${st[key] ? 'on' : ''}" data-act="toggle" data-key="${key}" aria-label="${label}"></button></div>`;
    const seg = (key, label, desc, options) => `
      <div class="set-row"><div class="set-label"><b>${label}</b><small>${desc}</small></div>
        <div class="set-control"><div class="seg">${options.map(o => `<button class="${st[key] === o.v ? 'on' : ''}" data-act="seg" data-key="${key}" data-val="${o.v}">${o.t}</button>`).join('')}</div></div></div>`;
    const pctFmt = (v) => `${Math.round(v * 100)}%`;
    return {
      panelClass: '',
      html: `
        ${this.head('⚙', 'SYSTEM', 'Settings', 'Settings save automatically to your profile')}
        <div class="m-body">
          <div class="m-section">
            <div class="sec-title"><span>Audio</span></div>
            ${slider('master', 'Master Volume', 'Overall game loudness', 0, 1, 0.05, st.master, pctFmt)}
            ${slider('sfx', 'Sound Effects', 'Engine, siren, horn and world effects', 0, 1, 0.05, st.sfx, pctFmt)}
            ${slider('radio', 'Police Radio', 'Dispatch tones and radio traffic', 0, 1, 0.05, st.radio, pctFmt)}
            ${slider('music', 'Music Pad', 'Background ambient score', 0, 1, 0.05, st.music, pctFmt)}
          </div>
          <div class="m-section">
            <div class="sec-title"><span>Controls</span></div>
            ${slider('sensitivity', 'Look Sensitivity', 'Camera rotation speed for mouse and touch', 0.4, 2, 0.1, st.sensitivity, (v) => v.toFixed(1) + '×')}
            ${toggle('invertY', 'Invert Camera Y', 'Pull down to look up')}
            ${toggle('cameraShake', 'Camera Shake', 'Impact and siren rumble effects')}
            ${seg('touch', 'Touch Controls', 'Auto shows touch controls on phones and tablets', [{ v: 'auto', t: 'AUTO' }, { v: 'on', t: 'ON' }, { v: 'off', t: 'OFF' }])}
            ${toggle('leftHanded', 'Left-Handed Touch Layout', 'Mirror the joystick and action pad')}
            ${slider('hudScale', 'HUD Scale', 'Size of the on-screen interface', 0.85, 1.15, 0.05, st.hudScale, (v) => Math.round(v * 100) + '%')}
          </div>
          <div class="m-section">
            <div class="sec-title"><span>Gameplay & Display</span></div>
            ${toggle('showRoute', 'Show Navigation Route', 'Draw a route line to your active call')}
            ${toggle('tutorial', 'Show Tutorial on New Career', 'Display the field guide at the start of your first shift')}
            ${seg('quality', 'Graphics Quality', 'Higher settings render sharper shadows and lighting (reload to fully apply)', [{ v: 'low', t: 'LOW' }, { v: 'medium', t: 'MED' }, { v: 'high', t: 'HIGH' }])}
          </div>
          <div class="m-section red">
            <div class="sec-title"><span>Save Data</span></div>
            <div class="row between">
              <div class="small muted grow">Progress is saved automatically on this device. Reset to start a brand new career.</div>
              <button class="btn btn-sm btn-outline-danger" data-act="settings-reset">RESET CAREER</button>
            </div>
          </div>
        </div>
        <div class="m-foot"><button class="btn btn-ghost" data-act="modal-close">DONE</button></div>`,
      after: (panel) => {
        panel.querySelectorAll('input[data-set]').forEach(inp => {
          const key = inp.dataset.set;
          inp.addEventListener('input', () => {
            const val = parseFloat(inp.value);
            this.game.setSetting(key, val);
            const out = panel.querySelector(`#setVal-${key}`);
            if (out) {
              const isPctVol = ['master', 'sfx', 'radio', 'music', 'hudScale'].includes(key);
              out.textContent = isPctVol ? `${Math.round(val * 100)}%` : key === 'sensitivity' ? val.toFixed(1) + '×' : String(val);
            }
          });
        });
      },
    };
  }

  /* ---------------------------- SUMMARY ---------------------------- */
  renderSummary(data) {
    const p = this.game.profile;
    const s = data.stats || {};
    return {
      panelClass: '',
      html: `
        ${this.head('★', 'SHIFT COMPLETE', data.title || 'Tour of Duty Ended', `Shift ${data.shiftNumber} • ${data.date}`, false)}
        <div class="m-body">
          <div class="summary-hero">
            <div class="sh-kicker">${esc(data.subtitle || 'HARRIS COUNTY POLICE • PATROL DIVISION')}</div>
            <div class="sh-title">SHIFT ${data.shiftNumber} COMPLETE</div>
            <div class="sh-sub">${esc(p.name)} • ${esc(rankInfo(p.xp).rank.name)}</div>
          </div>
          <div class="pay-box">
            <div><small>Shift Salary Paid</small><b>${fmtMoney(data.salary || 0)}</b></div>
            <div style="text-align:right;"><small>XP Earned This Shift</small><b class="gold">+${data.xpEarned || 0} XP</b></div>
          </div>
          <div class="stat-grid">
            <div class="stat-card"><b>${s.calls || 0}</b><small>Calls Cleared</small></div>
            <div class="stat-card"><b>${s.stops || 0}</b><small>Traffic Stops</small></div>
            <div class="stat-card"><b>${s.citations || 0}</b><small>Citations</small></div>
            <div class="stat-card"><b>${s.arrests || 0}</b><small>Bookings</small></div>
            <div class="stat-card"><b>${s.evidence || 0}</b><small>Evidence</small></div>
            <div class="stat-card"><b>${s.distance || 0}</b><small>Miles Driven</small></div>
          </div>
          ${data.unbooked ? `<div class="m-section red"><div class="arrest-banner"><span>⛓</span><span>A suspect was still in custody when your shift ended. They were transferred to county intake by the oncoming shift.</span></div></div>` : ''}
          ${data.unresolved ? `<div class="m-section"><div class="arrest-banner"><span>📻</span><span>${data.unresolved} open call${data.unresolved === 1 ? ' was' : 's were'} handed over to the next shift.</span></div></div>` : ''}
          <div class="m-section accent"><div class="small muted">Salary is deposited to your account. Next shift begins at <b class="gold">2:00 PM</b> — ${esc(this.game.rankUpText || 'keep building your career.')}</div></div>
        </div>
        <div class="m-foot">
          <button class="btn btn-ghost" data-act="summary-menu">MAIN MENU</button>
          <button class="btn btn-primary" data-act="summary-next">START NEXT SHIFT →</button>
        </div>`,
    };
  }

  /* ---------------------------- TUTORIAL ---------------------------- */
  renderTutorial() {
    return {
      panelClass: '',
      html: `
        ${this.head('?', 'FIELD GUIDE', 'How to Play', 'Harris County Police Simulator — patrol basics')}
        <div class="m-body">
          <div class="m-section accent">
            <div class="sec-title"><span>Your Shift</span></div>
            <div class="small muted" style="line-height:1.5;">You work a 2:00 PM – 8:00 PM patrol shift. Calls arrive on CAD, your unit is parked at HCP Headquarters, and you may end your shift any time from the pause menu to collect your salary and bank your XP.</div>
          </div>
          <div class="m-section">
            <div class="sec-title"><span>Controls</span></div>
            <div class="tut-grid">
              <div class="tut-item"><span class="tut-key">WASD</span><span><b>Drive / Move</b>Drive with W/S, steer with A/D. On foot move relative to the camera.</span></div>
              <div class="tut-item"><span class="tut-key">DRAG</span><span><b>Look Around</b>Drag on the game view to orbit the camera. Scroll to zoom.</span></div>
              <div class="tut-item"><span class="tut-key">F / E</span><span><b>Enter & Interact</b>Get in or out of your unit and interact with scenes, drivers and intake.</span></div>
              <div class="tut-item"><span class="tut-key">T</span><span><b>Traffic Stop</b>In your vehicle, pull over the nearest traffic car ahead of you.</span></div>
              <div class="tut-item"><span class="tut-key">Q / G</span><span><b>Lights & Siren</b>Toggle emergency lights and cycle siren tones. H uses the horn.</span></div>
              <div class="tut-item"><span class="tut-key">C / Esc</span><span><b>CAD & Pause</b>Open the mobile data terminal or pause the game.</span></div>
            </div>
            <div class="tiny muted" style="margin-top:8px;">On phones and tablets, use the left joystick to move and drag the right side of the screen to look. Action buttons mirror the keyboard shortcuts.</div>
          </div>
          <div class="m-section">
            <div class="sec-title"><span>Working a CAD Call</span></div>
            <div class="small muted" style="line-height:1.5;">1. Tap <b class="gold">RESPOND</b> on the call card or MDT to set a waypoint and route.<br>2. Drive (or run) to the gold marker to stage the scene.<br>3. Tap <b class="gold">WORK SCENE</b> to complete field actions in order — collect evidence, confirm EMS and detain suspects when required.<br>4. Choose a disposition to clear the call. Reports and evidence are filed automatically.</div>
          </div>
          <div class="m-section">
            <div class="sec-title"><span>Traffic Stops & Booking</span></div>
            <div class="small muted" style="line-height:1.5;">Press <b class="gold">STOP</b> while in your unit to pull over a nearby car. Exit and approach the driver (or tap the prompt) to open the stop panel. Request documents, run plates and warrants, then cite, arrest or release. After any arrest, drive the suspect to HCP Headquarters front plaza or patrol lot and tap <b class="gold">BOOK</b> to complete intake and close the case.</div>
          </div>
        </div>
        <div class="m-foot"><button class="btn btn-primary" data-act="modal-close">GOT IT</button></div>`,
    };
  }

  /* ---------------------------- RANGE MINI-GAME ---------------------------- */
  renderRange() {
    const st = this._range;
    const shots = st ? `${st.hits}/${st.shot}` : '0/5';
    const html = `
      ${this.head('◎', 'HCP TRAINING RANGE', 'Firearms Qualification', 'Fictional training simulator — hit at least 4 of 5 targets')}
      <div class="m-body">
        <div class="range-hud"><span>TARGETS HIT <b id="rangeHits">${st ? st.hits : 0}</b> / 5</span><span>SHOT <b id="rangeShot">${st ? Math.min(st.shot, 5) : 0}</b> / 5</span><span>RESULT <b id="rangeStatus">${st && st.done ? (st.passed ? 'QUALIFIED' : 'FAILED') : 'LIVE'}</b></span></div>
        <div class="range-stage" id="rangeStage"></div>
        <div class="range-result" id="rangeResult">${st && st.done ? (st.passed ? '★ Qualified — excellent shooting. Reward: 120 XP' : 'Not qualified. Hit at least 4 targets to pass.') : 'Tap the red targets before they disappear.'}</div>
        <div class="m-section"><div class="tiny muted">This is a fictional, non-graphic training exercise. Passing awards <b class="gold">${RANGE_INFO.xp} XP</b> and counts toward your Range Qualification record.</div></div>
      </div>
      <div class="m-foot">
        <button class="btn btn-ghost" data-act="modal-close">CLOSE</button>
        <button class="btn btn-primary" data-act="range-retry" id="rangeRetry">${st && st.done ? 'TRY AGAIN' : 'RESTART'}</button>
      </div>`;
    return { panelClass: '', html, after: () => this.initRangeGame() };
  }
  initRangeGame() {
    const stage = this.$('rangeStage');
    if (!stage) return;
    if (!this._range || this._range.done) {
      this._range = { hits: 0, shot: 0, done: false, passed: false };
    }
    const st = this._range;
    const updateHud = () => {
      const h = this.$('rangeHits'), s = this.$('rangeShot'), r = this.$('rangeResult'), status = this.$('rangeStatus'), retry = this.$('rangeRetry');
      if (h) h.textContent = st.hits;
      if (s) s.textContent = Math.min(st.shot, 5);
      if (st.done) {
        if (status) status.textContent = st.passed ? 'QUALIFIED' : 'FAILED';
        if (r) r.textContent = st.passed ? '★ Qualified — excellent shooting. Reward: 120 XP' : 'Not qualified. Hit at least 4 targets to pass.';
        if (retry) retry.textContent = 'TRY AGAIN';
      }
    };
    updateHud();
    if (st.done) return;
    const nextTarget = () => {
      if (!this._range || this._range.done) return;
      const cur = this._range;
      if (cur.shot >= 5) { this.finishRange(); return; }
      cur.shot++;
      const left = 14 + Math.random() * 72, top = 18 + Math.random() * 62;
      const btn = document.createElement('button');
      btn.className = 'range-target';
      btn.style.left = left + '%'; btn.style.top = top + '%';
      btn.setAttribute('aria-label', 'Target');
      let resolved = false;
      const finishShot = (hit) => {
        if (resolved) return; resolved = true;
        if (hit) cur.hits++;
        btn.remove();
        updateHud();
        if (cur.shot >= 5) { this.finishRange(); }
        else { const t = setTimeout(nextTarget, 220); this._rangeTimers.push(t); }
      };
      btn.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); if (!btn.dataset.hit) { btn.dataset.hit = '1'; finishShot(true); } });
      stage.innerHTML = '';
      stage.appendChild(btn);
      const t = setTimeout(() => finishShot(false), 1650);
      this._rangeTimers.push(t);
    };
    const t0 = setTimeout(nextTarget, 380);
    this._rangeTimers.push(t0);
  }
  finishRange() {
    const st = this._range;
    if (!st || st.done) return;
    st.done = true;
    st.passed = st.hits >= 4;
    this.game.grantRangeResult(st.passed, st.hits);
    const h = this.$('rangeHits'), s = this.$('rangeShot'), r = this.$('rangeResult'), status = this.$('rangeStatus'), retry = this.$('rangeRetry'), stage = this.$('rangeStage');
    if (stage) stage.innerHTML = '';
    if (h) h.textContent = st.hits;
    if (s) s.textContent = 5;
    if (status) status.textContent = st.passed ? 'QUALIFIED' : 'FAILED';
    if (r) r.textContent = st.passed ? '★ Qualified — excellent shooting. Reward: 120 XP' : 'Not qualified. Hit at least 4 targets to pass.';
    if (retry) retry.textContent = 'TRY AGAIN';
  }

  /* ---------------------------- CONFIRM ---------------------------- */
  renderConfirm(data) {
    return {
      panelClass: 'narrow',
      html: `
        ${this.head('!', data.kicker || 'CONFIRM', data.title || 'Are you sure?', data.sub || '', true)}
        <div class="m-body"><div class="confirm-box"><div class="cb-ico">!</div><p>${esc(data.text || '')}</p></div></div>
        <div class="m-foot">
          <button class="btn btn-ghost" data-act="modal-close">CANCEL</button>
          <button class="btn ${data.danger ? 'btn-danger' : 'btn-primary'}" data-act="confirm-yes">${esc(data.confirmLabel || 'CONFIRM')}</button>
        </div>`,
    };
  }

  /* ============================ MODAL ACTIONS ============================ */
  handleAction(act, ds, el, ev) {
    const g = this.game;
    switch (act) {
      case 'modal-close': this.closeModal(); break;
      // pause
      case 'pause-resume': this.closeModal(); break;
      case 'pause-mdt': this.openModal('mdt'); break;
      case 'pause-career': this.openModal('career'); break;
      case 'pause-garage': this.openModal('garage'); break;
      case 'pause-settings': this.openModal('settings'); break;
      case 'pause-tutorial': this.openModal('tutorial'); break;
      case 'pause-endshift': g.confirmEndShift(); break;
      case 'pause-mainmenu': g.goMainMenu(); this.clearModals(); break;
      // CAD
      case 'cad-request': g.requestAssignment(); this.updateModal(); break;
      case 'cad-respond': {
        const call = g.findCall(parseInt(ds.id, 10));
        if (call) { g.respondToCall(call); this.clearModals(); }
        break;
      }
      case 'cad-work': {
        const call = g.findCall(parseInt(ds.id, 10));
        if (call) {
          if (call.state === 'on_scene') { g.openCallPanel(call); }
          else { g.respondToCall(call); this.clearModals(); }
        }
        break;
      }
      // call panel
      case 'call-step': g.completeStep(); this.updateModal(); break;
      case 'call-resolve': {
        const ok = g.resolveCall(ds.disp);
        if (ok) this.clearModals();
        break;
      }
      // traffic stop
      case 'stop-docs': g.stopRequestDocs(); this.updateModal(); break;
      case 'stop-query': g.stopQuery(); this.updateModal(); break;
      case 'stop-backup': g.stopRequestBackup(); this.updateModal(); break;
      case 'stop-cite': g.stopCite(ds.id); this.updateModal(); break;
      case 'stop-arrest': { const ok = g.stopArrest(); if (ok) this.clearModals(); break; }
      case 'stop-release': { const ok = g.stopRelease(); if (ok) this.clearModals(); break; }
      // booking
      case 'book-confirm': { const ok = g.confirmBooking(); if (ok) this.clearModals(); break; }
      // career
      case 'career-division': g.switchDivision(ds.id); this.updateModal(); break;
      case 'career-k9': {
        const name = this.$('k9Name')?.value?.trim() || 'Rex';
        const breed = this.$('k9Breed')?.value || 'shepherd';
        g.adoptK9(name, breed); this.updateModal();
        break;
      }
      case 'career-range': this.openModal('range'); break;
      // garage
      case 'garage-select': g.selectVehicle(ds.id); this.updateModal(); break;
      // settings
      case 'toggle': {
        const key = ds.key;
        const val = !g.profile.settings[key];
        g.setSetting(key, val);
        el.classList.toggle('on', val);
        break;
      }
      case 'seg': {
        const key = ds.key, val = ds.val;
        g.setSetting(key, val);
        el.parentElement?.querySelectorAll('button').forEach(b => b.classList.toggle('on', b === el));
        break;
      }
      case 'settings-reset': {
        this.openModal('confirm', { kicker: 'RESET CAREER', title: 'Reset all progress?', text: 'This permanently deletes your officer profile, rank, records, vehicles and achievements on this device. This cannot be undone.', confirmLabel: 'ERASE & START OVER', danger: true, onConfirm: () => g.resetSave() });
        break;
      }
      // summary
      case 'summary-next': g.startNextShift(); break;
      case 'summary-menu': g.goMainMenu(); this.clearModals(); break;
      // range
      case 'range-retry': {
        if (this._range) this._range.done = true;
        this._range = null;
        this.updateModal();
        break;
      }
      // confirm
      case 'confirm-yes': {
        const top = this.topModal();
        const cb = top?.data?.onConfirm;
        this.closeModal();
        if (cb) cb();
        break;
      }
      default: break;
    }
  }

  /* ============================ HUD UPDATE ============================ */
  updateHud(dt) {
    const g = this.game, p = g.profile, $ = this.$;
    const r = rankInfo(p.xp);
    const sig = {
      rank: r.rank.name, xp: p.xp, money: Math.round(p.money), unit: VEHICLES[p.vehicleId]?.unit, name: p.name,
      clock: Math.floor(g.clockMin()), shift: p.shift.number, district: g.currentDistrict(),
    };
    const key = Object.values(sig).join('|');
    if (this._lastHud.key !== key) {
      this._lastHud.key = key;
      if ($('hudRank')) $('hudRank').textContent = r.rank.name;
      if ($('hudName')) $('hudName').textContent = p.name.replace(/^Officer\s+/i, '');
      if ($('hudXpFill')) $('hudXpFill').style.width = `${Math.round(r.progress * 100)}%`;
      if ($('hudXpText')) $('hudXpText').textContent = r.next ? `${Math.round(r.into)} / ${Math.round(r.span)} XP` : 'MAX RANK';
      if ($('hudMoney')) $('hudMoney').textContent = Math.round(p.money).toLocaleString('en-US');
      if ($('hudUnit')) $('hudUnit').textContent = `UNIT ${VEHICLES[p.vehicleId]?.unit || '2A-14'}`;
      if ($('hudClock')) $('hudClock').textContent = fmtTime(g.clockMin() / 60);
      if ($('hudDate')) $('hudDate').textContent = `SHIFT ${p.shift.number}`;
      if ($('hudDistrict')) $('hudDistrict').textContent = sig.district;
      if ($('minimapDistrict')) $('minimapDistrict').textContent = MINIMAP_DISTRICT_LABEL[sig.district] || sig.district;
    }

    // ---- call card ----
    const call = g.currentCall || g.nearestOpenCall();
    const card = $('hudCallCard');
    if (card) {
      if (!call) {
        if (!card.classList.contains('hidden')) { card.classList.add('hidden'); this._lastHud.callSig = ''; }
      } else {
        const dist = g.distanceToCall(call);
        const st = call.state === 'on_scene' ? 'ON SCENE' : call.state === 'enroute' ? 'EN ROUTE' : `PENDING • ${Math.round(dist)} m`;
        const callSig = [call.id, call.state, Math.round(dist / 5), call.priority].join('|');
        if (this._lastHud.callSig !== callSig) {
          this._lastHud.callSig = callSig;
          card.className = `call-card p${call.priority}`;
          card.innerHTML = `
            <div class="cc-top"><span class="cc-prio p${call.priority}">P${call.priority}</span><span>${esc(call.code)}</span><span>${esc(call.number)}</span><span class="cc-status">${esc(st)}</span></div>
            <div class="cc-title">${esc(call.title)}</div>
            <div class="cc-addr">${esc(call.address)}</div>
            <div class="cc-actions">
              ${call.state === 'on_scene'
                ? `<button class="btn btn-primary" data-act="work">WORK SCENE</button><button class="btn btn-ghost" data-act="mdt">MDT</button>`
                : `<button class="btn btn-primary" data-act="respond">${call.state === 'enroute' ? `EN ROUTE • ${Math.round(dist)} m` : 'RESPOND'}</button><button class="btn btn-ghost" data-act="mdt">MDT</button>`}
            </div>`;
        }
      }
    }

    // ---- custody chip ----
    const cust = $('hudCustody');
    if (cust) {
      if (!g.custody) cust.classList.add('hidden');
      else {
        const near = g.nearHQ();
        const txt = near ? `IN CUSTODY: ${g.custody.person.name} — TAP TO BOOK AT INTAKE` : `IN CUSTODY: ${g.custody.person.name} — ${Math.round(g.distanceToHQ())} m TO HQ INTAKE`;
        if (this._lastHud.custodySig !== txt) {
          this._lastHud.custodySig = txt;
          cust.innerHTML = `<span class="cc-red-dot"></span><span>${esc(txt)}</span>`;
          cust.classList.remove('hidden');
        }
      }
    }

    // ---- prompt & primary button ----
    const ctx = g.context;
    this.setPrompt(ctx);
    const prim = $('btnPrimaryText');
    if (prim) {
      const short = ctx?.short || (g.player?.inVehicle ? 'EXIT' : 'ACTION');
      if (this._lastHud.primary !== short) { this._lastHud.primary = short; prim.textContent = short; }
    }
    const btnPrimary = $('btnPrimary');
    if (btnPrimary) btnPrimary.classList.toggle('active', !!ctx && ctx.type !== 'exit');

    // ---- speedo ----
    const sp = $('speedo');
    if (sp) {
      const inV = !!g.player?.inVehicle;
      sp.classList.toggle('hidden', !inV);
      if (inV) {
        const mph = Math.round(Math.abs(g.player.vehicle.speed) * 2.237);
        if (this._lastHud.mph !== mph) { this._lastHud.mph = mph; if ($('speedValue')) $('speedValue').textContent = mph; }
        const gear = g.player.vehicle.speed < -0.4 ? 'R' : mph < 1 && !g.player.vehicle.throttle ? 'P' : 'D';
        const gearEl = $('speedGear'); if (gearEl && gearEl.textContent !== gear) gearEl.textContent = gear;
        const indL = $('indLights'), indS = $('indSiren');
        indL?.classList.toggle('on', !!g.player.vehicle.lightsOn);
        indS?.classList.toggle('on', !!g.player.vehicle.sirenOn);
      }
    }
    // ---- touch button state ----
    const inV = !!g.player?.inVehicle;
    const btnL = $('btnLights'), btnS = $('btnSiren'), btnT = $('btnTStop');
    btnL?.classList.toggle('active', inV && !!g.player.vehicle.lightsOn);
    btnS?.classList.toggle('siren-on', inV && !!g.player.vehicle.sirenOn);
    btnS?.classList.toggle('active', inV && !!g.player.vehicle.sirenOn);
    if (btnT) btnT.classList.toggle('active', !!g.currentStop);

    // ---- minimap ----
    this.drawMinimap();
  }

  drawMinimap() {
    const canvas = this.$('minimap');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const g = this.game, w = g.world, p = g.player;
    if (!w || !p) return;
    const W = canvas.width, H = canvas.height, cx = W / 2, cy = H / 2;
    const range = 185, sc = (W / 2 - 10) / range;
    const px = p.pos.x, pz = p.pos.z;
    const sx = (x) => cx + (x - px) * sc, sy = (z) => cy + (z - pz) * sc;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = '#081426'; ctx.fillRect(0, 0, W, H);
    // river
    ctx.strokeStyle = 'rgba(46, 102, 138, 0.75)'; ctx.lineWidth = 20 * sc; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath();
    let first = true;
    for (let x = px - range - 40; x <= px + range + 40; x += 40) { const z = w.riverZ(x); const X = sx(x), Y = sy(z); if (first) { ctx.moveTo(X, Y); first = false; } else ctx.lineTo(X, Y); }
    ctx.stroke();
    // blocks
    for (const b of w.blocks) {
      const x0 = sx(b.x0), z0 = sy(b.z0), x1 = sx(b.x1), z1 = sy(b.z1);
      if (x1 < -20 || z1 < -20 || x0 > W + 20 || z0 > H + 20) continue;
      ctx.fillStyle = DISTRICT_COLORS[b.district] || '#22364f';
      ctx.fillRect(x0, z0, x1 - x0, z1 - z0);
      ctx.strokeStyle = 'rgba(120, 160, 210, 0.12)'; ctx.lineWidth = 1; ctx.strokeRect(x0, z0, x1 - x0, z1 - z0);
    }
    // roads
    ctx.strokeStyle = '#1d314c'; ctx.lineWidth = 17 * sc; ctx.lineCap = 'butt';
    for (let i = GRID_MIN; i <= GRID_MAX; i++) {
      const lineX = i * BLOCK;
      if (Math.abs(lineX - px) < range + 20) { ctx.beginPath(); ctx.moveTo(sx(lineX), 0); ctx.lineTo(sx(lineX), H); ctx.stroke(); }
      if (Math.abs(lineX - pz) < range + 20) { ctx.beginPath(); ctx.moveTo(0, sy(lineX)); ctx.lineTo(W, sy(lineX)); ctx.stroke(); }
    }
    // outer roads
    for (const lineX of [-(GRID_MAX + 2) * BLOCK, (GRID_MAX + 2) * BLOCK]) {
      if (Math.abs(lineX - px) < range + 20) { ctx.beginPath(); ctx.moveTo(sx(lineX), 0); ctx.lineTo(sx(lineX), H); ctx.stroke(); }
      if (Math.abs(lineX - pz) < range + 20) { ctx.beginPath(); ctx.moveTo(0, sy(lineX)); ctx.lineTo(W, sy(lineX)); ctx.stroke(); }
    }
    ctx.strokeStyle = 'rgba(229, 181, 63, 0.35)'; ctx.lineWidth = 1.4; ctx.setLineDash([5, 6]);
    for (let i = GRID_MIN; i <= GRID_MAX; i++) {
      const lineX = i * BLOCK;
      if (Math.abs(lineX - px) < range + 20) { ctx.beginPath(); ctx.moveTo(sx(lineX), 0); ctx.lineTo(sx(lineX), H); ctx.stroke(); }
      if (Math.abs(lineX - pz) < range + 20) { ctx.beginPath(); ctx.moveTo(0, sy(lineX)); ctx.lineTo(W, sy(lineX)); ctx.stroke(); }
    }
    ctx.setLineDash([]);
    // HQ marker
    const hq = POIS[0];
    const hx = sx(hq.x), hz = sy(hq.z);
    if (hx > -10 && hx < W + 10 && hz > -10 && hz < H + 10) {
      ctx.fillStyle = '#e5b53f'; ctx.strokeStyle = '#081426'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.rect(hx - 5, hz - 5, 10, 10); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#e5b53f'; ctx.font = 'bold 13px Barlow, sans-serif'; ctx.textAlign = 'center'; ctx.fillText('HQ', hx, hz - 9);
    }
    // traffic stop marker
    if (g.currentStop?.car) {
      const tx = sx(g.currentStop.car.x), tz = sy(g.currentStop.car.z);
      const dx = tx - cx, dz = tz - cy, d = Math.hypot(dx, dz), lim = W / 2 - 12;
      const mx = d > lim ? cx + dx / d * lim : tx, mz = d > lim ? cy + dz / d * lim : tz;
      ctx.fillStyle = '#46b4ff'; ctx.beginPath(); ctx.arc(mx, mz, 5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(70, 180, 255, 0.5)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(mx, mz, 9 + Math.sin(performance.now() * 0.006) * 2, 0, Math.PI * 2); ctx.stroke();
    }
    // active call markers
    for (const call of g.calls) {
      if (call.state === 'cleared') continue;
      const tx = sx(call.x), tz = sy(call.z);
      let dx = tx - cx, dz = tz - cy; const d = Math.hypot(dx, dz), lim = W / 2 - 14;
      let mx = tx, mz = tz, off = false;
      if (d > lim) { mx = cx + dx / d * lim; mz = cy + dz / d * lim; off = true; }
      const pulse = 1 + Math.sin(performance.now() * 0.007) * 0.18;
      const col = call.priority === 1 ? '#ef4c52' : call.priority === 2 ? '#ff9f43' : '#5c9dff';
      ctx.save(); ctx.translate(mx, mz); ctx.scale(pulse, pulse); ctx.rotate(Math.PI / 4);
      ctx.fillStyle = col; ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.fillRect(-6, -6, 12, 12); ctx.strokeRect(-6, -6, 12, 12);
      ctx.restore();
      if (off) { ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(mx, mz, 11, 0, Math.PI * 2); ctx.stroke(); }
    }
    // player arrow
    const yaw = p.inVehicle ? p.vehicle.yaw : p.yaw;
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(Math.atan2(Math.sin(yaw), -Math.cos(yaw)));
    ctx.fillStyle = '#ffd166'; ctx.strokeStyle = '#0a1424'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(0, -11); ctx.lineTo(7.5, 8); ctx.lineTo(0, 4); ctx.lineTo(-7.5, 8); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
    // view ring
    ctx.strokeStyle = 'rgba(157, 176, 202, 0.18)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(cx, cy, W / 2 - 1, 0, Math.PI * 2); ctx.stroke();
  }
}
