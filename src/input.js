// Unified keyboard + touch flight controls.
import { clamp } from './noise.js';

const PREVENT = new Set([
  'Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Tab',
]);

export class Input {
  constructor() {
    this.keys = new Set();
    this.onPress = null;
    this.sens = 1;
    this.pendingThrottle = null;
    this.throttleValue = 0.7;
    this.touch = { x: 0, y: 0, ab: false, brake: false, yawL: false, yawR: false };
    this.joy = { pointerId: null, cx: 0, cy: 0, radius: 46 };
    this.thrPointer = null;
    this.isTouch = false;

    this._onKeyDown = (e) => this.onKeyDown(e);
    this._onKeyUp = (e) => this.onKeyUp(e);
    this._onBlur = () => this.releaseAll();
    window.addEventListener('keydown', this._onKeyDown, { passive: false });
    window.addEventListener('keyup', this._onKeyUp);
    window.addEventListener('blur', this._onBlur);

    // Enable touch controls on coarse pointers or on the first real touch.
    if (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) this.enableTouch();
    window.addEventListener('touchstart', (e) => {
      if (e.touches && e.touches.length) this.enableTouch();
    }, { passive: true, capture: true });

    this._setupTouch();
  }

  enableTouch() {
    if (this.isTouch) return;
    this.isTouch = true;
    document.body.classList.add('touch');
  }

  onKeyDown(e) {
    const ae = document.activeElement;
    const tag = ae && ae.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    // Let Space activate focused hangar toolbar buttons natively instead of toggling auto-orbit.
    if (e.code === 'Space' && e.target && e.target.closest && e.target.closest('#model-controls')) return;
    if (PREVENT.has(e.code)) e.preventDefault();
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.repeat) return;
    this.keys.add(e.code);
    if (this.onPress) this.onPress(e.code, e);
  }

  onKeyUp(e) {
    this.keys.delete(e.code);
  }

  releaseAll() {
    this.keys.clear();
    this.touch.x = 0; this.touch.y = 0;
    this.touch.ab = false; this.touch.brake = false; this.touch.yawL = false; this.touch.yawR = false;
    const knob = document.getElementById('joystick-knob');
    if (knob) knob.style.transform = 'translate(0px, 0px)';
    document.querySelectorAll('#touch-ui .tbtn.active').forEach((el) => el.classList.remove('active'));
  }

  key(...codes) { return codes.some((c) => this.keys.has(c)) ? 1 : 0; }

  getFlight() {
    const t = this.touch;
    let pitch = this.key('KeyW', 'ArrowUp') - this.key('KeyS', 'ArrowDown') + t.y;
    let roll = this.key('KeyD', 'ArrowRight') - this.key('KeyA', 'ArrowLeft') + t.x;
    let yaw = this.key('KeyE') - this.key('KeyQ') + (t.yawR ? 1 : 0) - (t.yawL ? 1 : 0);
    const throttleDelta = this.key('ShiftLeft', 'ShiftRight') - this.key('KeyZ');
    const ab = this.key('KeyF') === 1 || t.ab;
    const brake = this.key('Space') === 1 || t.brake;
    return {
      pitch: clamp(pitch, -1, 1), roll: clamp(roll, -1, 1), yaw: clamp(yaw, -1, 1),
      throttleDelta, ab, brake, sens: this.sens,
    };
  }

  takeThrottleOverride() {
    const v = this.pendingThrottle;
    this.pendingThrottle = null;
    return v;
  }

  setThrottleUI(v) {
    const fill = document.getElementById('throttle-fill');
    const thumb = document.getElementById('throttle-thumb');
    const val = document.getElementById('throttle-val');
    if (fill) fill.style.height = `${Math.round(clamp(v, 0, 1) * 92 + 4)}%`;
    if (thumb) thumb.style.bottom = `${clamp(v, 0, 1) * 100}%`;
    if (val) val.textContent = `${Math.round(v * 100)}%`;
  }

  _setupTouch() {
    const joy = document.getElementById('joystick');
    const knob = document.getElementById('joystick-knob');
    const track = document.getElementById('throttle-track');
    if (!joy || !track || !knob) return;

    const moveJoy = (e) => {
      const dx = e.clientX - this.joy.cx, dy = e.clientY - this.joy.cy;
      const r = this.joy.radius;
      let x = dx / r, y = dy / r;
      const len = Math.hypot(x, y);
      if (len > 1) { x /= len; y /= len; }
      this.touch.x = x;
      this.touch.y = -y; // stick up = pull up
      // small dead-zone for cleaner inputs
      if (Math.abs(this.touch.x) < 0.06) this.touch.x = 0;
      if (Math.abs(this.touch.y) < 0.06) this.touch.y = 0;
      knob.style.transform = `translate(${(x * r).toFixed(1)}px, ${(y * r).toFixed(1)}px)`;
    };

    joy.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this.enableTouch();
      this.joy.pointerId = e.pointerId;
      try { joy.setPointerCapture(e.pointerId); } catch {}
      const r = joy.getBoundingClientRect();
      this.joy.cx = r.left + r.width / 2; this.joy.cy = r.top + r.height / 2;
      this.joy.radius = Math.max(30, r.width / 2 - 24);
      moveJoy(e);
    });
    joy.addEventListener('pointermove', (e) => {
      if (e.pointerId !== this.joy.pointerId) return;
      e.preventDefault();
      moveJoy(e);
    });
    const endJoy = (e) => {
      if (e.pointerId !== this.joy.pointerId) return;
      this.joy.pointerId = null;
      this.touch.x = 0; this.touch.y = 0;
      knob.style.transform = 'translate(0px, 0px)';
    };
    joy.addEventListener('pointerup', endJoy);
    joy.addEventListener('pointercancel', endJoy);
    joy.addEventListener('lostpointercapture', endJoy);

    const moveThr = (e) => {
      const r = track.getBoundingClientRect();
      const v = clamp(1 - (e.clientY - r.top) / r.height, 0, 1);
      this.throttleValue = v;
      this.pendingThrottle = v;
      this.setThrottleUI(v);
    };
    track.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this.enableTouch();
      this.thrPointer = e.pointerId;
      try { track.setPointerCapture(e.pointerId); } catch {}
      moveThr(e);
    });
    track.addEventListener('pointermove', (e) => {
      if (e.pointerId !== this.thrPointer) return;
      e.preventDefault();
      moveThr(e);
    });
    const endThr = (e) => { if (e.pointerId === this.thrPointer) this.thrPointer = null; };
    track.addEventListener('pointerup', endThr);
    track.addEventListener('pointercancel', endThr);

    // hold buttons (afterburner / brake / rudder)
    document.querySelectorAll('#touch-ui [data-act]').forEach((btn) => {
      const act = btn.dataset.act;
      const set = (on) => {
        this.touch[act] = on;
        btn.classList.toggle('active', on);
      };
      btn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        this.enableTouch();
        try { btn.setPointerCapture(e.pointerId); } catch {}
        set(true);
      });
      const off = () => set(false);
      btn.addEventListener('pointerup', off);
      btn.addEventListener('pointercancel', off);
      btn.addEventListener('lostpointercapture', off);
    });
  }
}
