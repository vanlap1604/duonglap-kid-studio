// Pure Web Audio API sound synthesizer — works 100% offline inside the portable .exe
// with zero external audio assets required.

class SoundEngine {
  private ctx: AudioContext | null = null;
  public enabled = true;

  private ensureContext(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private playTone(
    freq: number,
    startOffset: number,
    duration: number,
    type: OscillatorType = 'sine',
    volume = 0.14,
  ) {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  public click() {
    this.playTone(540, 0, 0.055, 'triangle', 0.08);
  }

  public correct() {
    // Cheerful C5 -> E5 -> G5 arpeggio
    this.playTone(523.25, 0, 0.12, 'triangle', 0.14);
    this.playTone(659.25, 0.08, 0.14, 'triangle', 0.15);
    this.playTone(783.99, 0.16, 0.22, 'sine', 0.16);
  }

  public combo() {
    // Sparkling high chord for combo streaks
    this.playTone(587.33, 0, 0.1, 'triangle', 0.13);
    this.playTone(739.99, 0.07, 0.1, 'triangle', 0.14);
    this.playTone(880.0, 0.14, 0.14, 'triangle', 0.15);
    this.playTone(1174.66, 0.21, 0.28, 'sine', 0.16);
  }

  public wrong() {
    // Gentle, non-harsh downward boop
    this.playTone(310, 0, 0.14, 'sine', 0.11);
    this.playTone(255, 0.12, 0.2, 'sine', 0.1);
  }

  public victory() {
    // Joyful fanfare when finishing a lesson or unlocking a badge
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      this.playTone(n, idx * 0.11, idx === notes.length - 1 ? 0.42 : 0.16, 'triangle', 0.15);
    });
  }
}

export const sound = new SoundEngine();
