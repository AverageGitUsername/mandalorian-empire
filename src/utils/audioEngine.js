/* ==========================================================================
   VEKSIS KYR'AN · TACTICAL DATAPLATE AUDIO ENGINE (WEB AUDIO API)
   Dry Star Wars tactical hardware synthesis: datapad clicks, rangefinder
   pings, decryption cascades, alert pulses, and optional ambient.mp3 loop.
   ========================================================================== */

const SFX_MUTE_KEY = 'mamba_sfx_muted';
const BGM_VOL_KEY = 'kodashi_bgm_vol';
const DEFAULT_BGM_VOL = 16;
const MAX_BGM_GAIN = 0.28;

const HAS_AMBIENT = typeof __HAS_AMBIENT_AUDIO__ !== 'undefined' && __HAS_AMBIENT_AUDIO__;
const AMBIENT_FILE = typeof __AMBIENT_AUDIO_FILE__ !== 'undefined' && __AMBIENT_AUDIO_FILE__ ? __AMBIENT_AUDIO_FILE__ : 'ambient.mp3';

function readStoredMute() {
  try {
    return localStorage.getItem(SFX_MUTE_KEY) === '1';
  } catch {
    return false;
  }
}

function readStoredBgmVol() {
  try {
    const raw = localStorage.getItem(BGM_VOL_KEY);
    if (raw === null) return DEFAULT_BGM_VOL;
    const n = parseInt(raw, 10);
    return Number.isFinite(n) ? Math.max(0, Math.min(100, n)) : DEFAULT_BGM_VOL;
  } catch {
    return DEFAULT_BGM_VOL;
  }
}

class TacticalAudioEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.muted = readStoredMute();
    this.bgmVol = readStoredBgmVol();
    this.bgmAudio = null;
    this.bgmWanted = false;
    this.bgmFailed = !HAS_AMBIENT;
    this.fadeTimer = 0;
    this.lastHoverAt = 0;
    this.lastChipHoverAt = 0;
    this.noiseBuf = null;
    this.listeners = new Set();
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  notify() {
    const state = { muted: this.muted, bgmVol: this.bgmVol, hasAmbient: !this.bgmFailed };
    this.listeners.forEach(fn => fn(state));
  }

  isMuted() {
    return this.muted;
  }

  getBgmVolume() {
    return this.bgmVol;
  }

  ensureCtx() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return false;
      this.ctx = new AudioCtx();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.muted ? 0 : 0.72;

      const comp = this.ctx.createDynamicsCompressor();
      comp.threshold.value = -16;
      comp.ratio.value = 3.5;
      comp.attack.value = 0.002;
      comp.release.value = 0.12;

      this.master.connect(comp);
      comp.connect(this.ctx.destination);

      // Short crisp white noise buffer for tactile switch transients
      const sr = this.ctx.sampleRate;
      const len = Math.floor(sr * 0.4);
      this.noiseBuf = this.ctx.createBuffer(1, len, sr);
      const data = this.noiseBuf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        data[i] = Math.random() * 2 - 1;
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return Boolean(this.ctx);
  }

  canPlay() {
    if (this.muted) return false;
    if (!this.ctx) this.ensureCtx();
    if (!this.ctx) return false;
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return true;
  }

  tone({ freq = 520, freqEnd = null, type = 'sine', dur = 0.04, delay = 0, gain = 0.08, filterFreq = null }) {
    if (!this.canPlay()) return;
    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(Math.max(40, freq), now);
    if (freqEnd) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + dur);
    }

    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(gain, now + 0.003);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    if (filterFreq) {
      const flt = this.ctx.createBiquadFilter();
      flt.type = 'bandpass';
      flt.frequency.setValueAtTime(filterFreq, now);
      flt.Q.setValueAtTime(2.2, now);
      osc.connect(flt);
      flt.connect(g);
    } else {
      osc.connect(g);
    }

    g.connect(this.master);
    osc.start(now);
    osc.stop(now + dur + 0.015);
  }

  noiseBurst({ freq = 2200, dur = 0.012, delay = 0, gain = 0.04, q = 2.6 }) {
    if (!this.canPlay() || !this.noiseBuf) return;
    const now = this.ctx.currentTime + delay;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuf;

    const flt = this.ctx.createBiquadFilter();
    flt.type = 'bandpass';
    flt.frequency.setValueAtTime(freq, now);
    flt.Q.setValueAtTime(q, now);

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(gain, now + 0.002);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    src.connect(flt);
    flt.connect(g);
    g.connect(this.master);
    src.start(now, Math.random() * 0.25, dur + 0.01);
  }

  /* ── PUBLIC INTERACTION SOUND VOCABULARY ── */
  hover() {
    const t = performance.now();
    if (t - this.lastHoverAt < 48) return;
    this.lastHoverAt = t;
    this.noiseBurst({ freq: 2400 + Math.random() * 220, dur: 0.008, gain: 0.016, q: 3.4 });
  }

  chipHover(variant = 0) {
    const t = performance.now();
    if (t - this.lastChipHoverAt < 72) return;
    this.lastChipHoverAt = t;
    const base = 980 + (variant % 6) * 55;
    this.noiseBurst({ freq: 3100, dur: 0.006, gain: 0.015, q: 3.2 });
    this.tone({ freq: base, freqEnd: base * 1.32, type: 'sine', dur: 0.038, gain: 0.026, filterFreq: 1800 });
    this.tone({ freq: base * 1.65, type: 'triangle', dur: 0.028, delay: 0.012, gain: 0.014 });
  }

  cmdTick() {
    this.noiseBurst({ freq: 2800 + Math.random() * 500, dur: 0.007, gain: 0.018, q: 2.8 });
    this.tone({ freq: 620 + Math.random() * 140, type: 'square', dur: 0.012, gain: 0.012, filterFreq: 1400 });
  }

  wipeSequence() {
    [480, 390, 310, 230, 165].forEach((f, idx) => {
      this.tone({ freq: f, freqEnd: f * 0.72, type: 'sawtooth', dur: 0.11, delay: idx * 0.14, gain: 0.055, filterFreq: 880 });
      this.noiseBurst({ freq: 1400 - idx * 180, dur: 0.05, delay: idx * 0.14, gain: 0.032, q: 1.5 });
    });
  }

  click() {
    this.noiseBurst({ freq: 1950, dur: 0.012, gain: 0.045, q: 2.2 });
    this.tone({ freq: 290, freqEnd: 130, type: 'triangle', dur: 0.025, gain: 0.05 });
  }

  tabSwitch() {
    this.noiseBurst({ freq: 1650, dur: 0.016, gain: 0.055, q: 2.0 });
    this.tone({ freq: 440, freqEnd: 620, type: 'triangle', dur: 0.042, gain: 0.045 });
    this.tone({ freq: 880, freqEnd: 660, type: 'sine', dur: 0.055, delay: 0.022, gain: 0.028 });
  }

  ping(variant = 0) {
    const base = 740 + (variant % 5) * 65;
    this.noiseBurst({ freq: 2600, dur: 0.01, gain: 0.032 });
    this.tone({ freq: base, freqEnd: base * 1.18, type: 'sine', dur: 0.055, gain: 0.045 });
    this.tone({ freq: base * 1.5, type: 'sine', dur: 0.04, delay: 0.035, gain: 0.022 });
  }

  decrypt(opening = true) {
    const steps = opening ? [520, 680, 860, 1080] : [880, 620, 440];
    steps.forEach((f, idx) => {
      this.tone({ freq: f, type: 'triangle', dur: 0.032, delay: idx * 0.035, gain: 0.042 });
      this.noiseBurst({ freq: 2100 + idx * 300, dur: 0.01, delay: idx * 0.035, gain: 0.02 });
    });
  }

  alertPulse() {
    this.tone({ freq: 340, freqEnd: 260, type: 'sawtooth', dur: 0.14, gain: 0.065, filterFreq: 950 });
    this.tone({ freq: 340, freqEnd: 240, type: 'sawtooth', dur: 0.14, delay: 0.18, gain: 0.065, filterFreq: 950 });
  }

  transmit() {
    [660, 880, 1180].forEach((f, idx) => {
      this.tone({ freq: f, type: 'sine', dur: 0.05, delay: idx * 0.055, gain: 0.05 });
    });
  }

  bootUnlock() {
    this.ensureCtx();
    [392, 523.25, 784].forEach((f, idx) => {
      this.tone({ freq: f, type: 'triangle', dur: 0.09, delay: idx * 0.065, gain: 0.055 });
    });
    this.startAmbient();
  }

  toggleMute() {
    this.ensureCtx();
    this.muted = !this.muted;
    try {
      localStorage.setItem(SFX_MUTE_KEY, this.muted ? '1' : '0');
    } catch {}
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(this.muted ? 0 : 0.72, this.ctx.currentTime, 0.03);
    }
    if (this.muted) {
      this.fadeAmbient(0, 180, true);
    } else {
      if (this.bgmWanted) this.startAmbient();
      this.ping(0);
    }
    this.notify();
    return this.muted;
  }

  /* ── OPTIONAL AMBIENT LOOP (/media/ambient.*) ── */
  ensureBgmAudio() {
    if (this.bgmAudio || this.bgmFailed || typeof Audio === 'undefined' || !AMBIENT_FILE) return null;
    const base = import.meta.env.BASE_URL || '/';
    const audio = new Audio(`${base}media/${AMBIENT_FILE}`);
    audio.loop = true;
    audio.preload = 'metadata';
    audio.volume = 0;
    audio.addEventListener('error', () => {
      this.bgmFailed = true;
      this.bgmAudio = null;
      this.notify();
    });
    this.bgmAudio = audio;
    return audio;
  }

  fadeAmbient(target, ms = 600, pauseOnZero = false) {
    const audio = this.bgmAudio;
    if (!audio) return;
    if (this.fadeTimer) clearInterval(this.fadeTimer);
    const start = audio.volume;
    const delta = target - start;
    const t0 = performance.now();
    this.fadeTimer = setInterval(() => {
      const p = Math.min(1, (performance.now() - t0) / ms);
      audio.volume = Math.max(0, Math.min(1, start + delta * p));
      if (p >= 1) {
        clearInterval(this.fadeTimer);
        this.fadeTimer = 0;
        if (pauseOnZero && target <= 0.001) audio.pause();
      }
    }, 30);
  }

  startAmbient() {
    this.bgmWanted = true;
    if (this.muted || this.bgmVol <= 0 || this.bgmFailed) return;
    const audio = this.ensureBgmAudio();
    if (!audio) return;
    if (!audio.paused) return;
    const target = (this.bgmVol / 100) * MAX_BGM_GAIN;
    audio.play().then(() => {
      if (!this.muted && this.bgmVol > 0 && this.bgmWanted) this.fadeAmbient(target, 900);
    }).catch(() => {});
  }

  stopAmbient() {
    this.bgmWanted = false;
    this.fadeAmbient(0, 260, true);
  }

  setBgmVolume(pct) {
    const val = Math.max(0, Math.min(100, Math.round(Number(pct) || 0)));
    this.bgmVol = val;
    try {
      localStorage.setItem(BGM_VOL_KEY, String(val));
    } catch {}
    if (!this.bgmFailed) {
      if (val <= 0) {
        if (this.bgmAudio) {
          this.bgmAudio.volume = 0;
          this.bgmAudio.pause();
        }
      } else {
        const audio = this.bgmAudio || this.ensureBgmAudio();
        if (audio) {
          audio.volume = (val / 100) * MAX_BGM_GAIN;
          if (this.bgmWanted && !this.muted && audio.paused) {
            audio.play().catch(() => {});
          }
        }
      }
    }
    this.notify();
    return val;
  }
}

export const audioEngine = new TacticalAudioEngine();
