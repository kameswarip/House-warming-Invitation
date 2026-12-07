/**
 * Pleasant Lord Ganesha (Vinayakudu) Music Engine
 * Plays "Vatapi Ganapatim Bhaje" in Raga Hamsadhwani on a warm Bansuri Flute
 * with soft Tanpura drone and gentle temple chime accents via Web Audio API.
 */

// Raga Hamsadhwani frequencies (Sa = D4 = 293.66 Hz)
const NOTES = {
  P_LOW: 220.0,   // Mandra Pa (A3)
  N_LOW: 277.18,  // Mandra Ni (C#4)
  S: 293.66,      // Sa (D4)
  R: 329.63,      // Ri (E4)
  G: 369.99,      // Ga (F#4)
  P: 440.0,       // Pa (A4)
  N: 554.37,      // Ni (C#5)
  S_HIGH: 587.33, // Tara Sa (D5)
  R_HIGH: 659.25, // Tara Ri (E5)
  G_HIGH: 739.99, // Tara Ga (F#5)
};

// "Vatapi Ganapatim Bhaje" (Raga Hamsadhwani) melody phrases: [freq | null, beats, chime?]
const VATAPI_MELODY = [
  // Pallavi: Vatapi Ganapatim Bhajeham
  [NOTES.G, 1.5, true], [NOTES.P, 0.75], [NOTES.G, 0.5], [NOTES.R, 0.5], [NOTES.S, 1.25],
  [NOTES.N_LOW, 0.75], [NOTES.P_LOW, 0.75], [NOTES.S, 1.5], [null, 0.5],

  [NOTES.S, 0.75], [NOTES.R, 0.75], [NOTES.G, 1.0], [NOTES.P, 1.0],
  [NOTES.N, 0.75], [NOTES.P, 0.75], [NOTES.G, 1.0], [NOTES.R, 0.75], [NOTES.S, 1.5], [null, 0.75],

  // Varanasyam Varapradam Sri
  [NOTES.G, 0.75, true], [NOTES.P, 0.75], [NOTES.N, 1.0], [NOTES.S_HIGH, 1.5],
  [NOTES.S_HIGH, 0.75], [NOTES.N, 0.75], [NOTES.P, 1.0], [NOTES.N, 0.75], [NOTES.S_HIGH, 1.25], [null, 0.5],

  // Anupallavi: Bhuta Sangha Sevita Caranam
  [NOTES.S_HIGH, 0.75], [NOTES.R_HIGH, 0.75], [NOTES.G_HIGH, 1.0], [NOTES.R_HIGH, 0.75], [NOTES.S_HIGH, 0.75],
  [NOTES.N, 1.0], [NOTES.P, 0.75], [NOTES.G, 0.75], [NOTES.P, 1.25], [null, 0.5],

  // Bhuta Bhautika Prapanca Bharanam
  [NOTES.G, 0.75, true], [NOTES.P, 0.75], [NOTES.N, 1.0], [NOTES.P, 0.75], [NOTES.G, 0.75],
  [NOTES.R, 0.75], [NOTES.G, 0.75], [NOTES.S, 1.5], [null, 0.75],

  // Gentle devotional resolution
  [NOTES.P_LOW, 0.75], [NOTES.N_LOW, 0.75], [NOTES.S, 1.0], [NOTES.R, 0.75],
  [NOTES.G, 0.75], [NOTES.P, 1.25], [NOTES.G, 0.75], [NOTES.R, 0.75], [NOTES.S, 2.25], [null, 1.25],
];

class IndianMusicPlayer {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.reverbSend = null;
    this.droneNodes = [];
    this.isPlaying = false;
    this.schedulerTimer = null;
    this.phraseIndex = 0;
  }

  _initContext() {
    if (this.ctx) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    this.ctx = new AudioCtx();

    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = 0.0001;
    this.masterGain.connect(this.ctx.destination);

    // Soft temple-hall echo / reverb network
    const delay = this.ctx.createDelay(1.0);
    delay.delayTime.value = 0.36;

    const feedback = this.ctx.createGain();
    feedback.gain.value = 0.3;

    const dampFilter = this.ctx.createBiquadFilter();
    dampFilter.type = 'lowpass';
    dampFilter.frequency.value = 1350;

    this.reverbSend = this.ctx.createGain();
    this.reverbSend.gain.value = 0.28;

    this.reverbSend.connect(delay);
    delay.connect(dampFilter);
    dampFilter.connect(feedback);
    feedback.connect(delay);
    dampFilter.connect(this.masterGain);
  }

  _startTanpuraDrone() {
    this._stopDrone();
    const droneFreqs = [
      { freq: 146.83, gain: 0.036 }, // D3 (Mandra Sa)
      { freq: 220.0, gain: 0.024 },  // A3 (Mandra Pa)
      { freq: 293.66, gain: 0.018 }, // D4 (Madhya Sa)
    ];

    droneFreqs.forEach(({ freq, gain }, idx) => {
      const osc = this.ctx.createOscillator();
      osc.type = idx === 0 ? 'triangle' : 'sine';
      osc.frequency.value = freq;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 680;

      const droneGain = this.ctx.createGain();
      droneGain.gain.value = gain;

      const lfo = this.ctx.createOscillator();
      lfo.frequency.value = 0.14 + idx * 0.05;
      const lfoGain = this.ctx.createGain();
      lfoGain.gain.value = gain * 0.2;
      lfo.connect(lfoGain);
      lfoGain.connect(droneGain.gain);

      osc.connect(filter);
      filter.connect(droneGain);
      droneGain.connect(this.masterGain);

      osc.start();
      lfo.start();
      this.droneNodes.push(osc, lfo, droneGain, filter, lfoGain);
    });
  }

  _stopDrone() {
    this.droneNodes.forEach((node) => {
      try {
        if (typeof node.stop === 'function') node.stop();
        node.disconnect();
      } catch {
        // ignore already stopped nodes
      }
    });
    this.droneNodes = [];
  }

  _playSoftTempleChime() {
    if (!this.ctx || !this.isPlaying) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1760, now); // Soft A6 chime

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.018, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.85);

    osc.connect(gain);
    gain.connect(this.masterGain);
    gain.connect(this.reverbSend);

    osc.start(now);
    osc.stop(now + 0.9);
  }

  _playFluteNote(freq, durationSec) {
    if (!this.ctx || !this.isPlaying) return;
    const now = this.ctx.currentTime;

    const osc1 = this.ctx.createOscillator();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(freq, now);

    const osc2 = this.ctx.createOscillator();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, now);

    const harmGain = this.ctx.createGain();
    harmGain.gain.value = 0.12;

    const vibrato = this.ctx.createOscillator();
    vibrato.frequency.value = 4.4;
    const vibDepth = this.ctx.createGain();
    vibDepth.gain.setValueAtTime(0, now);
    vibDepth.gain.linearRampToValueAtTime(freq * 0.007, now + Math.min(0.3, durationSec * 0.4));
    vibrato.connect(vibDepth);
    vibDepth.connect(osc1.frequency);

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 1600;

    const env = this.ctx.createGain();
    const attack = Math.min(0.15, durationSec * 0.25);
    const release = Math.min(0.32, durationSec * 0.35);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.13, now + attack);
    env.gain.setValueAtTime(0.12, now + Math.max(attack, durationSec - release));
    env.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    osc1.connect(filter);
    osc2.connect(harmGain);
    harmGain.connect(filter);
    filter.connect(env);

    env.connect(this.masterGain);
    env.connect(this.reverbSend);

    osc1.start(now);
    osc2.start(now);
    vibrato.start(now);

    const stopAt = now + durationSec + 0.05;
    osc1.stop(stopAt);
    osc2.stop(stopAt);
    vibrato.stop(stopAt);
  }

  _scheduleNextNote() {
    if (!this.isPlaying) return;
    const [freq, beats, chime] = VATAPI_MELODY[this.phraseIndex];
    const beatSec = 0.56;
    const durationSec = beats * beatSec;

    if (chime) {
      this._playSoftTempleChime();
    }
    if (freq) {
      this._playFluteNote(freq, durationSec * 0.94);
    }

    this.phraseIndex = (this.phraseIndex + 1) % VATAPI_MELODY.length;
    this.schedulerTimer = setTimeout(() => {
      this._scheduleNextNote();
    }, durationSec * 1000);
  }

  async start() {
    this._initContext();
    if (this.ctx.state === 'suspended') {
      await this.ctx.resume();
    }
    if (this.isPlaying) return true;

    this.isPlaying = true;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
    this.masterGain.gain.linearRampToValueAtTime(0.85, now + 0.8);

    this._startTanpuraDrone();
    this._scheduleNextNote();
    return true;
  }

  stop() {
    if (!this.isPlaying) return;
    this.isPlaying = false;
    if (this.schedulerTimer) {
      clearTimeout(this.schedulerTimer);
      this.schedulerTimer = null;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.4);
    }
    setTimeout(() => {
      if (!this.isPlaying) {
        this._stopDrone();
      }
    }, 450);
  }
}

export const indianMusicPlayer = new IndianMusicPlayer();
