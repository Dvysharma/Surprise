/**
 * Bespoke Web Audio API romantic music box & warm pad engine.
 * Zero external audio assets needed; starts strictly after user gesture.
 */
class RomanticMusicEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.delayNode = null;
    this.isPlaying = false;
    this.isMuted = false;
    this.stepIndex = 0;
    this.timerId = null;

    // Gentle Fmaj7 -> G6 -> Em7 -> Am9 progression (frequencies in Hz)
    this.progression = [
      {
        bass: 174.61, // F3
        pad: [261.63, 329.63, 440.0], // C4 E4 A4
        melody: [523.25, 659.25, 587.33, 440.0], // C5 E5 D5 A4
      },
      {
        bass: 196.0, // G3
        pad: [293.66, 329.63, 493.88], // D4 E4 B4
        melody: [587.33, 659.25, 783.99, 659.25], // D5 E5 G5 E5
      },
      {
        bass: 164.81, // E3
        pad: [246.94, 329.63, 392.0], // B3 E4 G4
        melody: [493.88, 587.33, 659.25, 493.88], // B4 D5 E5 B4
      },
      {
        bass: 220.0, // A3
        pad: [261.63, 329.63, 493.88], // C4 E4 B4
        melody: [523.25, 659.25, 880.0, 783.99], // C5 E5 A5 G5
      },
    ];
  }

  ensureContext() {
    if (this.ctx) return true;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;

    this.ctx = new AudioCtx();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = 0.0001;

    // Gentle stereo-like echo for dreamy music-box atmosphere
    this.delayNode = this.ctx.createDelay(1.0);
    this.delayNode.delayTime.value = 0.38;

    const feedback = this.ctx.createGain();
    feedback.gain.value = 0.28;

    const delayFilter = this.ctx.createBiquadFilter();
    delayFilter.type = 'lowpass';
    delayFilter.frequency.value = 1800;

    this.delayNode.connect(delayFilter);
    delayFilter.connect(feedback);
    feedback.connect(this.delayNode);
    delayFilter.connect(this.masterGain);

    this.masterGain.connect(this.ctx.destination);
    return true;
  }

  playNote(freq, duration, volume, type = 'sine', useEcho = true, delayOffset = 0) {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime + delayOffset;

    const osc = this.ctx.createOscillator();
    const noteGain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(type === 'triangle' ? 1400 : 2400, now);

    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.linearRampToValueAtTime(volume, now + 0.045);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(filter);
    filter.connect(noteGain);
    noteGain.connect(this.masterGain);

    if (useEcho && this.delayNode) {
      const echoSend = this.ctx.createGain();
      echoSend.gain.value = 0.32;
      noteGain.connect(echoSend);
      echoSend.connect(this.delayNode);
    }

    osc.start(now);
    osc.stop(now + duration + 0.08);
  }

  scheduleNextBar() {
    if (!this.isPlaying) return;

    const chordIdx = Math.floor(this.stepIndex / 4) % this.progression.length;
    const noteInBar = this.stepIndex % 4;
    const bar = this.progression[chordIdx];

    if (noteInBar === 0) {
      // Soft warm bass & sustained pad chord at start of each 4-beat bar
      this.playNote(bar.bass, 3.6, 0.06, 'sine', false);
      bar.pad.forEach((freq, idx) => {
        this.playNote(freq, 3.4, 0.028, 'triangle', false, idx * 0.06);
      });
    }

    // Music-box / harp bell note on each beat
    const melodyFreq = bar.melody[noteInBar];
    this.playNote(melodyFreq, 1.55, 0.045, 'sine', true);

    this.stepIndex += 1;
    this.timerId = window.setTimeout(() => this.scheduleNextBar(), 780);
  }

  async start() {
    if (!this.ensureContext()) return false;
    if (this.ctx.state === 'suspended') {
      await this.ctx.resume();
    }

    if (!this.isPlaying) {
      this.isPlaying = true;
      this.scheduleNextBar();
    }

    this.isMuted = false;
    this.fadeTo(0.85, 1.1);
    return true;
  }

  fadeTo(target, seconds = 0.45) {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(
      Math.max(this.masterGain.gain.value, 0.0001),
      now
    );
    this.masterGain.gain.linearRampToValueAtTime(Math.max(target, 0.0001), now + seconds);
  }

  async toggleMute() {
    if (!this.isPlaying) {
      await this.start();
      return false; // unmuted
    }

    if (this.isMuted) {
      if (this.ctx && this.ctx.state === 'suspended') {
        await this.ctx.resume();
      }
      this.isMuted = false;
      this.fadeTo(0.85, 0.5);
    } else {
      this.isMuted = true;
      this.fadeTo(0.0001, 0.35);
    }
    return this.isMuted;
  }

  playCelebrationChime() {
    if (!this.ctx || this.isMuted) return;
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51];
    notes.forEach((n, i) => {
      this.playNote(n, 1.8, 0.055, 'sine', true, i * 0.09);
    });
  }

  destroy() {
    this.isPlaying = false;
    if (this.timerId) {
      clearTimeout(this.timerId);
      this.timerId = null;
    }
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
    }
  }
}

export const musicEngine = new RomanticMusicEngine();
