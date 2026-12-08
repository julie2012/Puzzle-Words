class SoundEngine {
  private ctx: AudioContext | null = null;
  private musicTimer: number | null = null;
  private stepIndex = 0;

  private getContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    volume = 0.08,
    delay = 0
  ) {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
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

  playTap(enabled: boolean) {
    if (!enabled) return;
    this.playTone(540, 0.08, 'triangle', 0.07);
  }

  playConnectNote(enabled: boolean, step: number) {
    if (!enabled) return;
    const scale = [523.25, 587.33, 659.25, 698.46, 783.99, 880.0, 987.77, 1046.5];
    const freq = scale[Math.min(scale.length - 1, Math.max(0, step))];
    this.playTone(freq, 0.11, 'triangle', 0.085);
  }

  playSnap(enabled: boolean) {
    if (!enabled) return;
    this.playTone(659.25, 0.1, 'sine', 0.09);
    this.playTone(880, 0.14, 'sine', 0.08, 0.06);
  }

  playPuzzleComplete(enabled: boolean) {
    if (!enabled) return;
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
      this.playTone(freq, 0.18, 'triangle', 0.08, i * 0.07);
    });
  }

  playWin(enabled: boolean) {
    if (!enabled) return;
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((freq, i) => {
      this.playTone(freq, 0.24, 'triangle', 0.09, i * 0.08);
    });
  }

  playError(enabled: boolean) {
    if (!enabled) return;
    this.playTone(260, 0.14, 'sawtooth', 0.05);
    this.playTone(210, 0.18, 'sawtooth', 0.05, 0.09);
  }

  playCoin(enabled: boolean) {
    if (!enabled) return;
    this.playTone(987.77, 0.09, 'sine', 0.08);
    this.playTone(1318.5, 0.18, 'sine', 0.09, 0.07);
  }

  setMusicEnabled(enabled: boolean) {
    if (typeof window === 'undefined') return;
    if (!enabled) {
      if (this.musicTimer !== null) {
        window.clearInterval(this.musicTimer);
        this.musicTimer = null;
      }
      return;
    }

    if (this.musicTimer !== null) return;

    // Gentle lullaby-style music box loop
    const melody = [523.25, 659.25, 783.99, 659.25, 587.33, 659.25, 523.25, 392.0];
    this.musicTimer = window.setInterval(() => {
      const ctx = this.ctx;
      if (!ctx || ctx.state !== 'running') return;
      const note = melody[this.stepIndex % melody.length];
      this.stepIndex += 1;
      this.playTone(note, 0.35, 'sine', 0.025);
    }, 650);
  }
}

export const soundEngine = new SoundEngine();
