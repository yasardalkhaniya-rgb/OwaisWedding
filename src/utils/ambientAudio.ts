/**
 * Pure Web Audio API tranquil ambient soundscape generator.
 * Produces soft, low-volume Hijaz/Raga-inspired pentatonic harp plucks
 * layered over a warm breathy pad — zero external audio URLs or CORS failures.
 */
class AmbientSoundscape {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private droneOsc1: OscillatorNode | null = null;
  private droneOsc2: OscillatorNode | null = null;
  private noteTimer: number | null = null;
  private playing = false;
  private noteIndex = 0;

  // Soft Hijaz / serene modal frequencies (D4, Eb4, F#4, G4, A4, Bb4, C#5, D5)
  private readonly scale = [293.66, 311.13, 369.99, 392.0, 440.0, 466.16, 554.37, 587.33];
  private readonly motif = [0, 2, 4, 3, 2, 1, 0, 4, 5, 4, 2, 0];

  public isPlaying(): boolean {
    return this.playing;
  }

  public async start(): Promise<boolean> {
    if (typeof window === "undefined") return false;

    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return false;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }

    if (this.ctx.state === "suspended") {
      try {
        await this.ctx.resume();
      } catch {
        return false;
      }
    }

    if (this.playing) return true;

    const now = this.ctx.currentTime;
    const master = this.ctx.createGain();
    master.gain.setValueAtTime(0.0001, now);
    master.gain.exponentialRampToValueAtTime(0.14, now + 2.2);

    const lowpass = this.ctx.createBiquadFilter();
    lowpass.type = "lowpass";
    lowpass.frequency.setValueAtTime(1400, now);

    lowpass.connect(master);
    master.connect(this.ctx.destination);
    this.masterGain = master;

    // Warm meditative tanpura-like soft harmonic pad (D3 + A3)
    const padGain = this.ctx.createGain();
    padGain.gain.setValueAtTime(0.18, now);
    padGain.connect(lowpass);

    const osc1 = this.ctx.createOscillator();
    osc1.type = "sine";
    osc1.frequency.setValueAtTime(146.83, now); // D3
    osc1.connect(padGain);
    osc1.start(now);

    const osc2 = this.ctx.createOscillator();
    osc2.type = "triangle";
    osc2.frequency.setValueAtTime(220.0, now); // A3
    const osc2Gain = this.ctx.createGain();
    osc2Gain.gain.setValueAtTime(0.08, now);
    osc2.connect(osc2Gain);
    osc2Gain.connect(padGain);
    osc2.start(now);

    this.droneOsc1 = osc1;
    this.droneOsc2 = osc2;
    this.playing = true;

    // Schedule delicate harp-like plucks
    const playNextPluck = () => {
      if (!this.playing || !this.ctx || !this.masterGain) return;
      this.triggerPluck(lowpass);
      const nextDelay = 1650 + (this.noteIndex % 3) * 450;
      this.noteTimer = window.setTimeout(playNextPluck, nextDelay);
    };

    this.noteTimer = window.setTimeout(playNextPluck, 600);
    return true;
  }

  private triggerPluck(destination: AudioNode): void {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const notePos = this.motif[this.noteIndex % this.motif.length];
    this.noteIndex += 1;
    const freq = this.scale[notePos];

    const osc = this.ctx.createOscillator();
    const harmonic = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);

    harmonic.type = "sine";
    harmonic.frequency.setValueAtTime(freq * 2, now);
    const harmonicGain = this.ctx.createGain();
    harmonicGain.gain.setValueAtTime(0.18, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.24, now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.6);

    osc.connect(gain);
    harmonic.connect(harmonicGain);
    harmonicGain.connect(gain);
    gain.connect(destination);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + 2.7);
    harmonic.stop(now + 2.7);
  }

  public stop(): void {
    if (!this.playing || !this.ctx) return;
    this.playing = false;

    if (this.noteTimer !== null) {
      window.clearTimeout(this.noteTimer);
      this.noteTimer = null;
    }

    const now = this.ctx.currentTime;
    if (this.masterGain) {
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.001), now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
    }

    const o1 = this.droneOsc1;
    const o2 = this.droneOsc2;
    this.droneOsc1 = null;
    this.droneOsc2 = null;

    window.setTimeout(() => {
      try {
        o1?.stop();
        o2?.stop();
        o1?.disconnect();
        o2?.disconnect();
      } catch {
        // Ignore already stopped oscillators
      }
    }, 500);
  }
}

export const ambientAudio = new AmbientSoundscape();
