// Tiny procedural WebAudio soundscape: engines, wind, GPWS chirps, chimes,
// touchdown thuds and impact explosions. No external audio assets required.
export class AudioEngine {
  constructor() {
    this.ctx = null; this.muted = false; this.ready = false; this.engineTarget = { rpm: 0, speed: 0, crashed: false };
  }
  init() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {}); return; }
    try {
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      const ctx = new AC(); this.ctx = ctx;
      this.master = ctx.createGain(); this.master.gain.value = this.muted ? 0 : 0.55; this.master.connect(ctx.destination);
      // noise buffer shared by wind / explosions
      const len = ctx.sampleRate * 2; const buf = ctx.createBuffer(1, len, ctx.sampleRate); const data = buf.getChannelData(0);
      let last = 0; for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; last = (last + 0.02 * w) / 1.02; data[i] = last * 3.2; }
      this.noiseBuf = buf;
      // engines
      this.engGain = ctx.createGain(); this.engGain.gain.value = 0;
      this.engFilter = ctx.createBiquadFilter(); this.engFilter.type = 'lowpass'; this.engFilter.frequency.value = 380; this.engFilter.Q.value = 0.8;
      this.engGain.connect(this.engFilter); this.engFilter.connect(this.master);
      this.osc1 = ctx.createOscillator(); this.osc1.type = 'sawtooth'; this.osc1.frequency.value = 46;
      this.osc2 = ctx.createOscillator(); this.osc2.type = 'triangle'; this.osc2.frequency.value = 92;
      const g1 = ctx.createGain(); g1.gain.value = 0.38; const g2 = ctx.createGain(); g2.gain.value = 0.24;
      this.osc1.connect(g1); g1.connect(this.engGain); this.osc2.connect(g2); g2.connect(this.engGain);
      this.engNoise = ctx.createBufferSource(); this.engNoise.buffer = buf; this.engNoise.loop = true;
      const g3 = ctx.createGain(); g3.gain.value = 0.55; this.engNoise.connect(g3); g3.connect(this.engGain); this.engNoise.start();
      this.osc1.start(); this.osc2.start();
      // wind
      this.windSrc = ctx.createBufferSource(); this.windSrc.buffer = buf; this.windSrc.loop = true;
      this.windFilter = ctx.createBiquadFilter(); this.windFilter.type = 'bandpass'; this.windFilter.frequency.value = 650; this.windFilter.Q.value = 0.7;
      this.windGain = ctx.createGain(); this.windGain.gain.value = 0;
      this.windSrc.connect(this.windFilter); this.windFilter.connect(this.windGain); this.windGain.connect(this.master); this.windSrc.start();
      this.ready = true;
    } catch (e) { this.ready = false; }
  }
  setMuted(m) { this.muted = m; if (this.master) this.master.gain.setTargetAtTime(m ? 0 : 0.55, this.ctx.currentTime, 0.05); }
  update(en) {
    if (!this.ready) return;
    const t = this.ctx.currentTime, crisis = en.crashed ? 0 : 1;
    const rpm = Number.isFinite(en.rpm) ? Math.max(0, Math.min(1.2, en.rpm)) : 0;
    const speed = Number.isFinite(en.speed) ? Math.max(0, en.speed) : 0;
    const freq = 38 + rpm * 64;
    this.osc1.frequency.setTargetAtTime(freq, t, 0.15); this.osc2.frequency.setTargetAtTime(freq * 2.02 + 1.5, t, 0.15);
    this.engFilter.frequency.setTargetAtTime(260 + rpm * 900, t, 0.2);
    this.engGain.gain.setTargetAtTime((0.045 + rpm * 0.16) * crisis, t, 0.15);
    const sp = Math.min(1, speed / 180);
    this.windGain.gain.setTargetAtTime(sp * sp * 0.42, t, 0.25);
    this.windFilter.frequency.setTargetAtTime(480 + sp * 900, t, 0.25);
  }
  _env(node, peak, attack, decay, when = 0) {
    const t = this.ctx.currentTime + when; node.gain.setValueAtTime(0.0001, t); node.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), t + attack); node.gain.exponentialRampToValueAtTime(0.0001, t + attack + decay);
  }
  tone(freq, dur = 0.14, type = 'sine', gain = 0.16, when = 0, slideTo = null) {
    if (!this.ready) return; const t = this.ctx.currentTime + when; const o = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t); if (slideTo) o.frequency.linearRampToValueAtTime(slideTo, t + dur);
    this._env(g, gain, 0.01, dur, when); o.connect(g); g.connect(this.master); o.start(t); o.stop(t + dur + 0.08);
  }
  chime() { this.tone(880, 0.3, 'sine', 0.13); this.tone(1174, 0.42, 'sine', 0.12, 0.18); }
  alert() { this.tone(1040, 0.1, 'square', 0.06); this.tone(1040, 0.1, 'square', 0.06, 0.16); }
  gpws() { this.tone(760, 0.11, 'square', 0.055); }
  click() { this.tone(420, 0.045, 'triangle', 0.05); }
  thud(str = 1) {
    if (!this.ready) return; const t = this.ctx.currentTime; const o = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(95, t); o.frequency.exponentialRampToValueAtTime(32, t + 0.3);
    this._env(g, 0.5 * Math.min(2, str), 0.008, 0.35); o.connect(g); g.connect(this.master); o.start(t); o.stop(t + 0.5);
    const src = this.ctx.createBufferSource(); src.buffer = this.noiseBuf; const f = this.ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 320; const ng = this.ctx.createGain(); this._env(ng, 0.35 * Math.min(2, str), 0.01, 0.25); src.connect(f); f.connect(ng); ng.connect(this.master); src.start(t); src.stop(t + 0.35);
  }
  explosion(str = 1) {
    if (!this.ready) return; const t = this.ctx.currentTime;
    const src = this.ctx.createBufferSource(); src.buffer = this.noiseBuf;
    const f = this.ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.setValueAtTime(1400, t); f.frequency.exponentialRampToValueAtTime(90, t + 1.4);
    const g = this.ctx.createGain(); this._env(g, Math.min(0.95, 0.55 * str), 0.015, 1.6);
    src.connect(f); f.connect(g); g.connect(this.master); src.start(t); src.stop(t + 1.9);
    const o = this.ctx.createOscillator(), og = this.ctx.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(70, t); o.frequency.exponentialRampToValueAtTime(24, t + 0.8);
    this._env(og, 0.7 * Math.min(1.4, str), 0.008, 0.9); o.connect(og); og.connect(this.master); o.start(t); o.stop(t + 1.2);
  }
}
