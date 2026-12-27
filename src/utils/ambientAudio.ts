/**
 * Celebratory Arabic Islamic Wedding Soundscape (Maqam Hijaz Oud + Soft Daf + Warm Choir Pad).
 * Uses pure Web Audio API for instant mobile autoplay unlock on user gesture,
 * zero external audio broken links, and zero CORS failures.
 */
class ArabicWeddingSoundscape {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private padNodes: OscillatorNode[] = [];
  private stepTimer: number | null = null;
  private playing = false;
  private step = 0;

  // Maqam Hijaz celebratory frequencies (Hz): D4, Eb4, F#4, G4, A4, Bb4, C#5, D5
  private readonly melPattern: (number | null)[] = [
    293.66, null, 369.99, 392.0, 440.0, null, 466.16, 440.0,
    392.0, 369.99, 311.13, null, 293.66, null, 369.99, null,
    440.0, null, 466.16, 554.37, 587.33, null, 554.37, 466.16,
    440.0, 392.0, 369.99, 311.13, 293.66, null, null, null,
  ];

  // Classic gentle Arabic Maqsum / Zaffa Daf groove across 8 eighth-notes per bar:
  // "D" = Dum (warm frame drum center), "T" = Tak (soft rim tap)
  private readonly dafPattern: ("D" | "T" | null)[] = [
    "D", null, "T", null, null, "T", "D", null,
    "T", null, null, "T", "D", null, "T", null,
  ];

  public isPlaying(): boolean {
    return this.playing;
  }

  public async start(): Promise<boolean> {
    if (typeof window === "undefined") return false;

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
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
    master.gain.exponentialRampToValueAtTime(0.22, now + 1.4);

    const warmthFilter = this.ctx.createBiquadFilter();
    warmthFilter.type = "lowpass";
    warmthFilter.frequency.setValueAtTime(2400, now);

    warmthFilter.connect(master);
    master.connect(this.ctx.destination);
    this.masterGain = master;

    this.ensureNoiseBuffer();
    this.startChoirPad(warmthFilter, now);

    this.playing = true;
    this.step = 0;

    // 104 BPM eighth-note grid (~288ms per step)
    const tick = () => {
      if (!this.playing || !this.ctx) return;

      const melFreq = this.melPattern[this.step % this.melPattern.length];
      if (melFreq !== null) {
        this.playOudPluck(warmthFilter, melFreq, this.step % 4 === 0 ? 0.28 : 0.21);
      }

      const dafHit = this.dafPattern[this.step % this.dafPattern.length];
      if (dafHit === "D") {
        this.playDafDum(warmthFilter);
      } else if (dafHit === "T") {
        this.playDafTak(warmthFilter);
      }

      this.step += 1;
      this.stepTimer = window.setTimeout(tick, 288);
    };

    tick();
    return true;
  }

  private ensureNoiseBuffer(): void {
    if (!this.ctx || this.noiseBuffer) return;
    const length = Math.floor(this.ctx.sampleRate * 0.12);
    const buffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i += 1) {
      data[i] = Math.random() * 2 - 1;
    }
    this.noiseBuffer = buffer;
  }

  private startChoirPad(destination: AudioNode, now: number): void {
    if (!this.ctx) return;
    const padGain = this.ctx.createGain();
    padGain.gain.setValueAtTime(0.08, now);

    const formant = this.ctx.createBiquadFilter();
    formant.type = "lowpass";
    formant.frequency.setValueAtTime(680, now);

    padGain.connect(formant);
    formant.connect(destination);

    // Warm D3 + A3 + F#4 choir-hum drone
    const freqs = [146.83, 220.0, 369.99];
    this.padNodes = freqs.map((f, idx) => {
      const osc = this.ctx!.createOscillator();
      osc.type = idx === 2 ? "sine" : "triangle";
      osc.frequency.setValueAtTime(f, now);
      const voiceGain = this.ctx!.createGain();
      voiceGain.gain.setValueAtTime(idx === 2 ? 0.25 : 0.45, now);
      osc.connect(voiceGain);
      voiceGain.connect(padGain);
      osc.start(now);
      return osc;
    });
  }

  private playOudPluck(destination: AudioNode, freq: number, level: number): void {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;

    // Double-course Oud strings (+/- 3.5 cents slight chorus detune)
    const oscA = this.ctx.createOscillator();
    const oscB = this.ctx.createOscillator();
    oscA.type = "triangle";
    oscB.type = "sawtooth";
    oscA.frequency.setValueAtTime(freq * 0.998, now);
    oscB.frequency.setValueAtTime(freq * 1.0025, now);

    const bodyFilter = this.ctx.createBiquadFilter();
    bodyFilter.type = "lowpass";
    bodyFilter.Q.setValueAtTime(2.2, now);
    bodyFilter.frequency.setValueAtTime(1750, now);
    bodyFilter.frequency.exponentialRampToValueAtTime(360, now + 0.65);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(level, now + 0.018);
    gain.gain.exponentialRampToValueAtTime(level * 0.35, now + 0.28);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.05);

    const oscBGain = this.ctx.createGain();
    oscBGain.gain.setValueAtTime(0.28, now);

    oscA.connect(bodyFilter);
    oscB.connect(oscBGain);
    oscBGain.connect(bodyFilter);
    bodyFilter.connect(gain);
    gain.connect(destination);

    oscA.start(now);
    oscB.start(now);
    oscA.stop(now + 1.1);
    oscB.stop(now + 1.1);
  }

  private playDafDum(destination: AudioNode): void {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(118, now);
    osc.frequency.exponentialRampToValueAtTime(52, now + 0.14);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.22, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);

    osc.connect(gain);
    gain.connect(destination);
    osc.start(now);
    osc.stop(now + 0.24);
  }

  private playDafTak(destination: AudioNode): void {
    if (!this.ctx || !this.noiseBuffer) return;
    const now = this.ctx.currentTime;

    const noise = this.ctx.createBufferSource();
    noise.buffer = this.noiseBuffer;

    const band = this.ctx.createBiquadFilter();
    band.type = "bandpass";
    band.frequency.setValueAtTime(2150, now);
    band.Q.setValueAtTime(2.6, now);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.09, now + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.075);

    noise.connect(band);
    band.connect(gain);
    gain.connect(destination);
    noise.start(now);
    noise.stop(now + 0.085);
  }

  public stop(): void {
    if (!this.playing || !this.ctx) return;
    this.playing = false;

    if (this.stepTimer !== null) {
      window.clearTimeout(this.stepTimer);
      this.stepTimer = null;
    }

    const now = this.ctx.currentTime;
    if (this.masterGain) {
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.001), now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
    }

    const activePads = this.padNodes;
    this.padNodes = [];

    window.setTimeout(() => {
      activePads.forEach((osc) => {
        try {
          osc.stop();
          osc.disconnect();
        } catch {
          // Already stopped
        }
      });
    }, 400);
  }
}

export const ambientAudio = new ArabicWeddingSoundscape();
