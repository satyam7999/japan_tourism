"use client";

/**
 * Lightweight Web Audio API Japanese pentatonic (Insen/Hirajoshi) ambient soundscape.
 * Plays gently when the user enables Folk Audio and no native <video> audio track is audible.
 */
export class JapaneseAmbientSynth {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private droneOsc: OscillatorNode | null = null;
  private chimeTimer: number | null = null;
  private running = false;

  // D Hirajoshi scale frequencies (Hz)
  private readonly scale = [146.83, 164.81, 174.61, 220.0, 233.08, 293.66, 329.63, 440.0];

  public start() {
    if (this.running || typeof window === "undefined") return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.setValueAtTime(0.001, this.ctx.currentTime);
    this.masterGain.gain.exponentialRampToValueAtTime(0.16, this.ctx.currentTime + 1.8);
    this.masterGain.connect(this.ctx.destination);

    // Subtle warm wind/drone base (D2)
    const drone = this.ctx.createOscillator();
    const droneFilter = this.ctx.createBiquadFilter();
    const droneGain = this.ctx.createGain();

    drone.type = "sine";
    drone.frequency.setValueAtTime(73.42, this.ctx.currentTime);
    droneFilter.type = "lowpass";
    droneFilter.frequency.setValueAtTime(220, this.ctx.currentTime);
    droneGain.gain.setValueAtTime(0.22, this.ctx.currentTime);

    drone.connect(droneFilter);
    droneFilter.connect(droneGain);
    droneGain.connect(this.masterGain);
    drone.start();
    this.droneOsc = drone;
    this.running = true;

    const triggerNote = () => {
      if (!this.running || !this.ctx || !this.masterGain) return;
      const now = this.ctx.currentTime;
      const freq = this.scale[Math.floor(Math.random() * this.scale.length)];

      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const env = this.ctx.createGain();

      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, now);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(1100, now);
      filter.frequency.exponentialRampToValueAtTime(280, now + 3.2);

      env.gain.setValueAtTime(0.001, now);
      env.gain.linearRampToValueAtTime(0.18, now + 0.04);
      env.gain.exponentialRampToValueAtTime(0.0008, now + 3.6);

      osc.connect(filter);
      filter.connect(env);
      env.connect(this.masterGain);

      osc.start(now);
      osc.stop(now + 3.7);

      const nextDelay = 1600 + Math.random() * 2400;
      this.chimeTimer = window.setTimeout(triggerNote, nextDelay);
    };

    triggerNote();
  }

  public stop() {
    this.running = false;
    if (this.chimeTimer !== null) {
      clearTimeout(this.chimeTimer);
      this.chimeTimer = null;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.setValueAtTime(
        Math.max(this.masterGain.gain.value, 0.001),
        now
      );
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
      const oldCtx = this.ctx;
      const oldDrone = this.droneOsc;
      setTimeout(() => {
        try {
          oldDrone?.stop();
          oldCtx.close();
        } catch {
          // ignore cleanup errors
        }
      }, 500);
    }
    this.ctx = null;
    this.masterGain = null;
    this.droneOsc = null;
  }
}
