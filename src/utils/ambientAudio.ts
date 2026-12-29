/**
 * Leading-silence trim offset in seconds for `wedding-nasheed.mp3`.
 * Verified via audio inspection: vocals begin immediately at 00:00.
 */
export const START_OFFSET_SECONDS = 0;

const INITIAL_TAP_VOLUME = 0.45;
const TARGET_VOLUME = 0.85;

/**
 * Controls the single persistent root-mounted `<audio>` element for
 * Muhammad Al Muqit's Wedding Nasheed:
 * - Buffers audio immediately on mount (`attachElement` calls `.load()` once)
 * - Plays synchronously inside the user tap gesture (zero delay)
 * - Starts audibly at `0.45` and ramps smoothly to `0.85` over `500ms`
 * - Supports seamless mute/unmute, replay reset, and visibility pause/resume
 */
class WeddingNasheedPlayer {
  private audio: HTMLAudioElement | null = null;
  private playing = false;
  private fadeRafId: number | null = null;

  public attachElement(el: HTMLAudioElement | null): void {
    if (this.audio === el) return;
    this.audio = el;
    if (el) {
      el.loop = true;
      el.preload = "auto";
      try {
        el.volume = TARGET_VOLUME;
      } catch {
        // Ignore read-only volume on restricted mobile browsers
      }
      // Pre-buffer first frames immediately on mount before user taps
      if (el.readyState === 0) {
        try {
          el.load();
        } catch {
          // Ignore load errors during teardown
        }
      }
    }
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

  /**
   * Must be called synchronously on the very first line of the tap/click handler.
   * Starts `el.play()` immediately at `0.45` volume (or `0.85` when `fadeInMs === 0`)
   * without deferring behind React state updates, timers, or video playback.
   */
  public start(fadeInMs = 0): Promise<boolean> {
    const el = this.audio;
    if (!el) return Promise.resolve(false);

    if (!el.paused && this.playing) {
      return Promise.resolve(true);
    }

    this.cancelFade();

    if (START_OFFSET_SECONDS > 0 && el.currentTime < START_OFFSET_SECONDS) {
      try {
        el.currentTime = START_OFFSET_SECONDS;
      } catch {
        // Ignore if seekable metadata isn't ready yet
      }
    }

    const startVol = fadeInMs > 0 ? INITIAL_TAP_VOLUME : TARGET_VOLUME;
    try {
      el.volume = startVol;
    } catch {
      // Some mobile browsers treat HTMLAudioElement.volume as read-only
    }

    let playPromise: Promise<void> | undefined;
    try {
      playPromise = el.play();
      this.playing = true;
    } catch {
      this.playing = false;
      return Promise.resolve(false);
    }

    if (fadeInMs > 0 && typeof window !== "undefined") {
      const startTime = performance.now();
      const step = (now: number) => {
        if (!this.playing || !this.audio || this.audio.paused) {
          this.fadeRafId = null;
          return;
        }
        const progress = Math.min(1, (now - startTime) / fadeInMs);
        const nextVol = INITIAL_TAP_VOLUME + (TARGET_VOLUME - INITIAL_TAP_VOLUME) * progress;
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

    if (!playPromise) {
      return Promise.resolve(true);
    }

    return playPromise
      .then(() => {
        this.playing = true;
        return true;
      })
      .catch(() => {
        this.cancelFade();
        this.playing = false;
        return false;
      });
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
        this.audio.currentTime = START_OFFSET_SECONDS;
      } catch {
        // Ignore if metadata not yet loaded
      }
    }
  }
}

export const ambientAudio = new WeddingNasheedPlayer();
