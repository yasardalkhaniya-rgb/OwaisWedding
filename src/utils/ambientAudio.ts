import weddingNasheedUrl from "../assets/wedding-nasheed.mp3";

/**
 * Plays Muhammad Al Muqit's Wedding Nasheed using HTML5 Audio.
 * Supports synchronous playback trigger on tap, optional smooth volume fade-in,
 * continuous looping, seamless mute/unmute resumption, and tab-visibility pausing.
 */
class WeddingNasheedPlayer {
  private audio: HTMLAudioElement | null = null;
  private playing = false;
  private fadeRafId: number | null = null;

  private ensureAudio(): HTMLAudioElement | null {
    if (typeof window === "undefined") return null;
    if (!this.audio) {
      const el = new Audio(weddingNasheedUrl);
      el.loop = true;
      el.preload = "auto";
      el.volume = 0.85;
      this.audio = el;
    }
    return this.audio;
  }

  private cancelFade(): void {
    if (this.fadeRafId !== null && typeof window !== "undefined") {
      window.cancelAnimationFrame(this.fadeRafId);
      this.fadeRafId = null;
    }
  }

  public isPlaying(): boolean {
    return this.playing && Boolean(this.audio && !this.audio.paused);
  }

  public async start(fadeInMs = 0): Promise<boolean> {
    const el = this.ensureAudio();
    if (!el) return false;

    this.cancelFade();
    const targetVolume = 0.85;

    if (fadeInMs > 0) {
      try {
        el.volume = 0.04;
      } catch {
        // Some mobile browsers treat HTMLAudioElement.volume as read-only
      }
    } else {
      try {
        el.volume = targetVolume;
      } catch {
        // Ignore read-only volume
      }
    }

    try {
      const playPromise = el.play();
      this.playing = true;

      if (fadeInMs > 0 && typeof window !== "undefined") {
        const startTime = performance.now();
        const step = (now: number) => {
          if (!this.playing || !this.audio || this.audio.paused) {
            this.fadeRafId = null;
            return;
          }
          const progress = Math.min(1, (now - startTime) / fadeInMs);
          const nextVol = 0.04 + (targetVolume - 0.04) * progress;
          try {
            this.audio.volume = nextVol;
          } catch {
            this.fadeRafId = null;
            return;
          }
          if (progress < 1) {
            this.fadeRafId = window.requestAnimationFrame(step);
          } else {
            this.fadeRafId = null;
          }
        };
        this.fadeRafId = window.requestAnimationFrame(step);
      }

      await playPromise;
      return true;
    } catch {
      this.cancelFade();
      this.playing = false;
      return false;
    }
  }

  public stop(): void {
    this.cancelFade();
    this.playing = false;
    if (this.audio && !this.audio.paused) {
      this.audio.pause();
    }
  }

  public reset(): void {
    this.stop();
    if (this.audio) {
      try {
        this.audio.currentTime = 0;
      } catch {
        // Ignore if metadata not yet loaded
      }
    }
  }
}

export const ambientAudio = new WeddingNasheedPlayer();
