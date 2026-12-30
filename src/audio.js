// Procedural WebAudio soundscape: engine, siren, radio, ambience, UI and music pad.
export class AudioSys {
  constructor() {
    this.ctx = null;
    this.ready = false;
    this.vol = { master: 0.8, sfx: 0.8, radio: 0.75, music: 0.35 };
    this.st = { engine: 0, speed: 0, siren: false, sirenMode: 0, rain: 0, wind: 0, horn: false };
    this._time = 0;
  }

  init() {
    if (this.ctx || typeof window === 'undefined') return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try { this.ctx = new AC(); } catch (e) { return; }
    const ctx = this.ctx;
    this.master = ctx.createGain(); this.master.connect(ctx.destination);
    this.sfx = ctx.createGain(); this.sfx.connect(this.master);
    this.radio = ctx.createGain(); this.radio.connect(this.master);
    this.music = ctx.createGain(); this.music.connect(this.master);
    this.applyVolumes();

    // reusable noise buffer
    const len = ctx.sampleRate * 2;
    this.noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = this.noiseBuf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;

    // engine
    this.engGain = ctx.createGain(); this.engGain.gain.value = 0;
    this.engFilter = ctx.createBiquadFilter(); this.engFilter.type = 'lowpass'; this.engFilter.frequency.value = 420; this.engFilter.Q.value = 1.4;
    this.engOsc1 = ctx.createOscillator(); this.engOsc1.type = 'sawtooth'; this.engOsc1.frequency.value = 55;
    this.engOsc2 = ctx.createOscillator(); this.engOsc2.type = 'triangle'; this.engOsc2.frequency.value = 27.5;
    const o2g = ctx.createGain(); o2g.gain.value = 0.7;
    this.engOsc1.connect(this.engFilter); this.engOsc2.connect(o2g); o2g.connect(this.engFilter);
    this.engFilter.connect(this.engGain); this.engGain.connect(this.sfx);
    this.engOsc1.start(); this.engOsc2.start();

    // siren
    this.sirenGain = ctx.createGain(); this.sirenGain.gain.value = 0;
    this.sirenFilter = ctx.createBiquadFilter(); this.sirenFilter.type = 'lowpass'; this.sirenFilter.frequency.value = 2600;
    this.sirenOsc = ctx.createOscillator(); this.sirenOsc.type = 'sawtooth'; this.sirenOsc.frequency.value = 700;
    this.sirenOsc2 = ctx.createOscillator(); this.sirenOsc2.type = 'square'; this.sirenOsc2.frequency.value = 350;
    const s2g = ctx.createGain(); s2g.gain.value = 0.25;
    this.sirenOsc.connect(this.sirenFilter); this.sirenOsc2.connect(s2g); s2g.connect(this.sirenFilter);
    this.sirenFilter.connect(this.sirenGain); this.sirenGain.connect(this.sfx);
    this.sirenOsc.start(); this.sirenOsc2.start();

    // rain
    const rain = ctx.createBufferSource(); rain.buffer = this.noiseBuf; rain.loop = true;
    this.rainFilter = ctx.createBiquadFilter(); this.rainFilter.type = 'highpass'; this.rainFilter.frequency.value = 900;
    this.rainGain = ctx.createGain(); this.rainGain.gain.value = 0;
    rain.connect(this.rainFilter); this.rainFilter.connect(this.rainGain); this.rainGain.connect(this.sfx); rain.start();
    // wind
    const wind = ctx.createBufferSource(); wind.buffer = this.noiseBuf; wind.loop = true;
    this.windFilter = ctx.createBiquadFilter(); this.windFilter.type = 'lowpass'; this.windFilter.frequency.value = 380;
    this.windGain = ctx.createGain(); this.windGain.gain.value = 0;
    wind.connect(this.windFilter); this.windFilter.connect(this.windGain); this.windGain.connect(this.sfx); wind.start();

    // music pad
    this.musicGain = ctx.createGain(); this.musicGain.gain.value = 0.06;
    this.musicFilter = ctx.createBiquadFilter(); this.musicFilter.type = 'lowpass'; this.musicFilter.frequency.value = 620; this.musicFilter.Q.value = 0.6;
    const freqs = [55, 110, 164.81, 220, 329.63];
    const gains = [0.5, 0.32, 0.22, 0.14, 0.07];
    freqs.forEach((f, i) => {
      const o = ctx.createOscillator(); o.type = i < 2 ? 'sawtooth' : 'triangle'; o.frequency.value = f;
      o.detune.value = (i % 2 ? 1 : -1) * (4 + i * 2);
      const g = ctx.createGain(); g.gain.value = gains[i]; o.connect(g); g.connect(this.musicFilter); o.start();
    });
    const lfo = ctx.createOscillator(); lfo.frequency.value = 0.06;
    const lfoGain = ctx.createGain(); lfoGain.gain.value = 0.018;
    lfo.connect(lfoGain); lfoGain.connect(this.musicGain.gain); lfo.start();
    this.musicFilter.connect(this.musicGain); this.musicGain.connect(this.music);
    this.ready = true;
  }

  unlock() { this.init(); if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume().catch(() => {}); }

  setVolumes(s) {
    if (!s) return;
    this.vol = { master: s.master ?? 0.8, sfx: s.sfx ?? 0.8, radio: s.radio ?? 0.75, music: s.music ?? 0.35 };
    this.applyVolumes();
  }
  applyVolumes() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.master.gain.setTargetAtTime(this.vol.master, t, 0.05);
    this.sfx.gain.setTargetAtTime(this.vol.sfx, t, 0.05);
    this.radio.gain.setTargetAtTime(this.vol.radio, t, 0.05);
    this.music.gain.setTargetAtTime(this.vol.music, t, 0.05);
  }
  setMusicLevel(v) { if (this.ready) this.music.gain.setTargetAtTime(this.vol.music * v, this.ctx.currentTime, 0.4); }

  tone(freq, dur, { type = 'sine', gain = 0.15, dest = null, when = 0, slideTo = null, attack = 0.008 } = {}) {
    if (!this.ready) return;
    const ctx = this.ctx, t0 = ctx.currentTime + when;
    const o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(freq, t0);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), t0 + dur);
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, gain), t0 + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(dest || this.sfx); o.start(t0); o.stop(t0 + dur + 0.03);
  }
  noise(dur, { gain = 0.2, dest = null, when = 0, type = 'lowpass', freq = 800, q = 0.8, slideTo = null } = {}) {
    if (!this.ready) return;
    const ctx = this.ctx, t0 = ctx.currentTime + when;
    const s = ctx.createBufferSource(); s.buffer = this.noiseBuf; s.loop = true;
    const f = ctx.createBiquadFilter(); f.type = type; f.frequency.setValueAtTime(freq, t0); f.Q.value = q;
    if (slideTo) f.frequency.exponentialRampToValueAtTime(Math.max(30, slideTo), t0 + dur);
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, gain), t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    s.connect(f); f.connect(g); g.connect(dest || this.sfx); s.start(t0, Math.random()); s.stop(t0 + dur + 0.03);
  }

  play(name) {
    if (!this.ready) { this.init(); if (!this.ready) return; }
    switch (name) {
      case 'click': this.tone(680, 0.05, { type: 'triangle', gain: 0.09 }); break;
      case 'confirm': this.tone(660, 0.07, { type: 'triangle', gain: 0.11 }); this.tone(990, 0.1, { type: 'triangle', gain: 0.1, when: 0.07 }); break;
      case 'open': this.tone(520, 0.06, { type: 'sine', gain: 0.1 }); this.tone(780, 0.08, { type: 'sine', gain: 0.09, when: 0.05 }); break;
      case 'close': this.tone(600, 0.06, { type: 'sine', gain: 0.09 }); this.tone(400, 0.08, { type: 'sine', gain: 0.08, when: 0.05 }); break;
      case 'error': this.tone(180, 0.16, { type: 'square', gain: 0.07 }); this.tone(140, 0.2, { type: 'square', gain: 0.06, when: 0.09 }); break;
      case 'radio': this.noise(0.07, { gain: 0.08, type: 'bandpass', freq: 1800, q: 1.2, dest: this.radio }); this.tone(1180, 0.06, { type: 'square', gain: 0.045, dest: this.radio, when: 0.05 }); this.tone(1180, 0.06, { type: 'square', gain: 0.045, dest: this.radio, when: 0.14 }); break;
      case 'dispatch': this.tone(980, 0.09, { type: 'square', gain: 0.045, dest: this.radio }); this.tone(1320, 0.12, { type: 'square', gain: 0.045, dest: this.radio, when: 0.13 }); this.noise(0.14, { gain: 0.05, type: 'bandpass', freq: 2000, dest: this.radio, when: 0.28 }); break;
      case 'success': [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => this.tone(f, 0.16, { type: 'triangle', gain: 0.09, when: i * 0.07 })); break;
      case 'cash': this.tone(1318, 0.08, { type: 'triangle', gain: 0.09 }); this.tone(1760, 0.16, { type: 'triangle', gain: 0.08, when: 0.07 }); break;
      case 'evidence': this.noise(0.05, { gain: 0.16, type: 'highpass', freq: 1400 }); this.noise(0.08, { gain: 0.1, type: 'bandpass', freq: 900, when: 0.06 }); break;
      case 'horn': this.tone(415, 0.42, { type: 'square', gain: 0.07 }); this.tone(523, 0.42, { type: 'square', gain: 0.06 }); break;
      case 'crash': this.noise(0.36, { gain: 0.34, type: 'lowpass', freq: 900, slideTo: 160 }); this.tone(72, 0.32, { type: 'sine', gain: 0.25, slideTo: 38 }); break;
      case 'thunder': this.noise(1.6, { gain: 0.24, type: 'lowpass', freq: 220, slideTo: 60 }); this.tone(46, 1.3, { type: 'sine', gain: 0.16, when: 0.1 }); break;
      case 'step': this.noise(0.04, { gain: 0.025, type: 'lowpass', freq: 500 }); break;
      case 'promotion': [392, 523.25, 659.25, 783.99, 1046.5].forEach((f, i) => this.tone(f, 0.24, { type: 'triangle', gain: 0.1, when: i * 0.11 })); break;
      case 'siren': this.tone(700, 0.12, { type: 'square', gain: 0.05, slideTo: 1400 }); break;
      default: break;
    }
  }

  update(dt, st) {
    if (!this.ready) return;
    Object.assign(this.st, st);
    const ctx = this.ctx, t = ctx.currentTime;
    const drive = this.st.engine || 0, spd = Math.abs(this.st.speed || 0);
    const targetEng = this.st.inVehicle ? 0.04 + drive * 0.06 + Math.min(1, spd / 26) * 0.04 : 0;
    this.engGain.gain.setTargetAtTime(targetEng, t, 0.08);
    const f = 48 + spd * 2.6 + Math.max(0, drive) * 16 + (this.st.throttleBack ? 8 : 0);
    this.engOsc1.frequency.setTargetAtTime(f, t, 0.06);
    this.engOsc2.frequency.setTargetAtTime(f * 0.5, t, 0.06);
    this.engFilter.frequency.setTargetAtTime(320 + spd * 26 + drive * 180, t, 0.1);

    const sirenOn = this.st.siren ? 1 : 0;
    this.sirenGain.gain.setTargetAtTime(sirenOn * 0.075, t, 0.05);
    if (sirenOn) {
      this._time += dt;
      const tt = this._time, mode = this.st.sirenMode || 0;
      let sf = 700;
      if (mode === 0) sf = 620 + (Math.sin(tt * 2.4) * 0.5 + 0.5) * 880;            // wail
      else if (mode === 1) sf = 880 + (Math.sin(tt * 11) * 0.5 + 0.5) * 720;         // yelp
      else if (mode === 2) sf = (tt % 0.8) < 0.4 ? 700 : 1350;                       // hi-lo
      else sf = 1040 + Math.sin(tt * 5.5) * 180;                                     // priority
      this.sirenOsc.frequency.setTargetAtTime(sf, t, 0.015);
      this.sirenOsc2.frequency.setTargetAtTime(sf * 0.5, t, 0.015);
    }
    this.rainGain.gain.setTargetAtTime((this.st.rain || 0) * 0.16, t, 0.4);
    this.windGain.gain.setTargetAtTime(0.012 + (this.st.wind || 0) * 0.025, t, 0.5);
  }
}
