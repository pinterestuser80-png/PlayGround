// Procedural WebAudio soundscape: turbofan whine, jet roar, afterburner,
// wind, rain, warning tones, gate chimes, explosions and thunder. No audio files.
import { clamp } from './noise.js';

export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.volume = 0.6;
    this.muted = false;
    this.ready = false;
    this.warnTimer = 0;
    this.warnKey = '';
    this.noiseBuffer = null;
    this.n = {};
  }

  init() {
    if (this.ready) { this.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      const ctx = new AC();
      this.ctx = ctx;
      const master = ctx.createGain();
      master.gain.value = this.muted ? 0 : this.volume * 0.9;
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -16; comp.knee.value = 22; comp.ratio.value = 5; comp.attack.value = 0.006; comp.release.value = 0.22;
      master.connect(comp); comp.connect(ctx.destination);
      this.master = master;
      this.comp = comp;

      // white noise buffer (2.2 s, stereo-ish)
      const len = Math.floor(ctx.sampleRate * 2.2);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      let last = 0;
      for (let i = 0; i < len; i++) {
        const w = Math.random() * 2 - 1;
        last = (last + 0.08 * w) / 1.08; // slightly pink-tilted noise
        data[i] = (w * 0.62 + last * 2.6) * 0.8;
      }
      this.noiseBuffer = buf;

      const mkNoise = () => { const src = ctx.createBufferSource(); src.buffer = buf; src.loop = true; src.start(); return src; };

      // --- turbofan core -------------------------------------------------
      this.n.engOsc = ctx.createOscillator(); this.n.engOsc.type = 'sawtooth'; this.n.engOsc.frequency.value = 55;
      this.n.engFilter = ctx.createBiquadFilter(); this.n.engFilter.type = 'lowpass'; this.n.engFilter.frequency.value = 240; this.n.engFilter.Q.value = 1.2;
      this.n.engGain = ctx.createGain(); this.n.engGain.gain.value = 0;
      this.n.engOsc.connect(this.n.engFilter); this.n.engFilter.connect(this.n.engGain); this.n.engGain.connect(master); this.n.engOsc.start();

      this.n.whineOsc = ctx.createOscillator(); this.n.whineOsc.type = 'triangle'; this.n.whineOsc.frequency.value = 420;
      this.n.whineOsc2 = ctx.createOscillator(); this.n.whineOsc2.type = 'sine'; this.n.whineOsc2.frequency.value = 840;
      this.n.whineGain = ctx.createGain(); this.n.whineGain.gain.value = 0;
      this.n.whineOsc.connect(this.n.whineGain); this.n.whineOsc2.connect(this.n.whineGain); this.n.whineGain.connect(master);
      this.n.whineOsc.start(); this.n.whineOsc2.start();

      // jet roar (band-passed noise)
      mkNoise();
      this.n.jetSrc = ctx.createBufferSource(); this.n.jetSrc.buffer = buf; this.n.jetSrc.loop = true;
      this.n.jetFilter = ctx.createBiquadFilter(); this.n.jetFilter.type = 'bandpass'; this.n.jetFilter.frequency.value = 260; this.n.jetFilter.Q.value = 0.7;
      this.n.jetGain = ctx.createGain(); this.n.jetGain.gain.value = 0;
      this.n.jetSrc.connect(this.n.jetFilter); this.n.jetFilter.connect(this.n.jetGain); this.n.jetGain.connect(master); this.n.jetSrc.start();

      // afterburner growl (low-passed noise + sub rumble)
      this.n.abSrc = ctx.createBufferSource(); this.n.abSrc.buffer = buf; this.n.abSrc.loop = true; this.n.abSrc.playbackRate.value = 0.72;
      this.n.abFilter = ctx.createBiquadFilter(); this.n.abFilter.type = 'lowpass'; this.n.abFilter.frequency.value = 420; this.n.abFilter.Q.value = 1.4;
      this.n.abGain = ctx.createGain(); this.n.abGain.gain.value = 0;
      this.n.abSrc.connect(this.n.abFilter); this.n.abFilter.connect(this.n.abGain); this.n.abGain.connect(master); this.n.abSrc.start();
      this.n.abRumble = ctx.createOscillator(); this.n.abRumble.type = 'sine'; this.n.abRumble.frequency.value = 46;
      this.n.abRumbleGain = ctx.createGain(); this.n.abRumbleGain.gain.value = 0;
      this.n.abRumble.connect(this.n.abRumbleGain); this.n.abRumbleGain.connect(master); this.n.abRumble.start();

      // wind rush
      this.n.windSrc = ctx.createBufferSource(); this.n.windSrc.buffer = buf; this.n.windSrc.loop = true; this.n.windSrc.playbackRate.value = 1.25;
      this.n.windFilter = ctx.createBiquadFilter(); this.n.windFilter.type = 'bandpass'; this.n.windFilter.frequency.value = 950; this.n.windFilter.Q.value = 0.45;
      this.n.windGain = ctx.createGain(); this.n.windGain.gain.value = 0;
      this.n.windSrc.connect(this.n.windFilter); this.n.windFilter.connect(this.n.windGain); this.n.windGain.connect(master); this.n.windSrc.start();

      // rain hiss
      this.n.rainSrc = ctx.createBufferSource(); this.n.rainSrc.buffer = buf; this.n.rainSrc.loop = true; this.n.rainSrc.playbackRate.value = 1.6;
      this.n.rainFilter = ctx.createBiquadFilter(); this.n.rainFilter.type = 'highpass'; this.n.rainFilter.frequency.value = 1700;
      this.n.rainGain = ctx.createGain(); this.n.rainGain.gain.value = 0;
      this.n.rainSrc.connect(this.n.rainFilter); this.n.rainFilter.connect(this.n.rainGain); this.n.rainGain.connect(master); this.n.rainSrc.start();

      this.ready = true;
    } catch (err) {
      console.warn('Audio init failed', err);
      this.ctx = null; this.ready = false;
    }
  }

  resume() { if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume().catch(() => {}); }

  setMuted(m) {
    this.muted = !!m;
    if (this.master) this.master.gain.setTargetAtTime(this.muted ? 0 : this.volume * 0.9, this.ctx.currentTime, 0.04);
  }
  setVolume(v) {
    this.volume = clamp(v, 0, 1);
    if (this.master && !this.muted) this.master.gain.setTargetAtTime(this.volume * 0.9, this.ctx.currentTime, 0.05);
  }

  _set(node, value, tc = 0.12) {
    if (node) node.setTargetAtTime(value, this.ctx.currentTime, tc);
  }

  // s: { active, throttle, ab, speed, rain, cockpit, warning }
  update(dt, s) {
    if (!this.ctx || !this.ready) return;
    const n = this.n, active = s.active ? 1 : 0;
    const thr = clamp(s.throttle || 0, 0, 1);
    const ab = clamp(s.ab || 0, 0, 1);
    const speed = s.speed || 0;
    const cockpit = s.cockpit ? 0.72 : 1;

    this._set(n.engOsc.frequency, 48 + thr * 74 + ab * 12, 0.2);
    this._set(n.engFilter.frequency, 180 + thr * 520 + ab * 240, 0.2);
    this._set(n.engGain.gain, active * (0.035 + thr * 0.075) * cockpit, 0.15);
    this._set(n.whineOsc.frequency, 360 + thr * 900 + ab * 180, 0.22);
    this._set(n.whineOsc2.frequency, 722 + thr * 1780 + ab * 360, 0.22);
    this._set(n.whineGain.gain, active * (0.004 + thr * 0.014 + ab * 0.01) * (0.5 + 0.5 * cockpit), 0.2);
    this._set(n.jetFilter.frequency, 220 + thr * 340 + ab * 160, 0.2);
    this._set(n.jetGain.gain, active * (0.03 + Math.pow(thr, 1.3) * 0.24) * cockpit, 0.15);
    this._set(n.abGain.gain, active * ab * 0.34 * cockpit, 0.1);
    this._set(n.abFilter.frequency, 360 + ab * 420, 0.15);
    this._set(n.abRumbleGain.gain, active * ab * 0.16, 0.1);
    const wind = clamp((speed - 30) / 480, 0, 1);
    this._set(n.windGain.gain, active * (0.015 + wind * wind * 0.24 + wind * 0.03) * cockpit, 0.2);
    this._set(n.windFilter.frequency, 780 + wind * 900, 0.25);
    this._set(n.rainGain.gain, (s.rain || 0) * 0.11, 0.3);

    // periodic master warning tones
    if (s.active && s.warning) {
      this.warnTimer -= dt;
      if (this.warnKey !== s.warning) { this.warnKey = s.warning; this.warnTimer = 0; }
      if (this.warnTimer <= 0) {
        this.warnTimer = 0.3;
        const freq = s.warning === 'stall' ? 620 : s.warning === 'pullup' ? 880 : s.warning === 'overspeed' ? 980 : 740;
        this._tone(freq, 0.075, 'square', 0.055);
      }
    } else {
      this.warnKey = '';
      this.warnTimer = 0;
    }
  }

  _tone(freq, dur, type = 'sine', vol = 0.12, when = 0, slideTo = null) {
    if (!this.ctx || !this.ready) return;
    const t0 = this.ctx.currentTime + when;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = type; osc.frequency.setValueAtTime(freq, t0);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol, t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g); g.connect(this.master);
    osc.start(t0); osc.stop(t0 + dur + 0.03);
  }

  _noiseBurst(dur, vol, filterType, f0, f1, when = 0) {
    if (!this.ctx || !this.ready) return;
    const ctx = this.ctx, t0 = ctx.currentTime + when;
    const src = ctx.createBufferSource(); src.buffer = this.noiseBuffer; src.loop = true;
    const f = ctx.createBiquadFilter(); f.type = filterType; f.frequency.setValueAtTime(f0, t0);
    if (f1 && f1 !== f0) f.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t0 + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol, t0 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(f); f.connect(g); g.connect(this.master);
    src.start(t0); src.stop(t0 + dur + 0.05);
  }

  click() { this._tone(1320, 0.045, 'triangle', 0.035); }
  gearSound(down) { this._tone(down ? 160 : 210, 0.35, 'sawtooth', 0.03, 0, down ? 95 : 130); this._noiseBurst(0.3, 0.04, 'bandpass', 520, 300); }
  chime() {
    this._tone(880, 0.11, 'sine', 0.13);
    this._tone(1318.5, 0.16, 'sine', 0.12, 0.075);
  }
  bonus() { this._tone(1174.7, 0.12, 'triangle', 0.11, 0); this._tone(1568, 0.2, 'triangle', 0.1, 0.08); }
  success() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => this._tone(f, 0.34, 'triangle', 0.11, i * 0.11));
    this._tone(1046.5, 0.7, 'sine', 0.06, 0.44);
  }
  fail() {
    this._tone(311, 0.35, 'sawtooth', 0.06, 0, 196);
    this._tone(233, 0.5, 'sawtooth', 0.055, 0.26, 130);
  }
  boom() {
    this._noiseBurst(1.1, 0.62, 'lowpass', 900, 70);
    this._tone(96, 0.85, 'sine', 0.34, 0, 28);
    this._tone(55, 0.6, 'triangle', 0.22, 0.02, 22);
  }
  thunder() {
    if (!this.ctx || !this.ready) return;
    const delay = 0.25 + Math.random() * 1.3;
    this._noiseBurst(2.4, 0.3, 'lowpass', 190, 48, delay);
    this._noiseBurst(0.7, 0.2, 'bandpass', 340, 120, delay + 0.02);
  }
  scrape() { this._noiseBurst(0.35, 0.12, 'bandpass', 1400, 600); }
}
