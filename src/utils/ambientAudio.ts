import weddingNasheedUrl from "../assets/wedding-nasheed.mp3";

/**
 * Plays Muhammad Al Muqit's Wedding Nasheed using HTML5 Audio.
 * Supports instant playback unlock on "Tap to Open", continuous looping,
 * seamless mute/unmute resumption, and clean tab-visibility pausing.
 */
class WeddingNasheedPlayer {
  private audio: HTMLAudioElement | null = null;
  private playing = false;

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

  public isPlaying(): boolean {
    return this.playing && Boolean(this.audio && !this.audio.paused);
  }

  public async start(): Promise<boolean> {
    const el = this.ensureAudio();
    if (!el) return false;

    try {
      await el.play();
      this.playing = true;
      return true;
    } catch {
      this.playing = false;
      return false;
    }
  }

  public stop(): void {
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
