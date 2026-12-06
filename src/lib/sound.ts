/**
 * BGM and sound effects (same approach as いろこころ / てのひら日和).
 *
 * - BGM: three looping tracks, crossfaded by screen. Volume runs through a WebAudio GainNode
 *   (iOS ignores audio.volume). Playback can only begin inside a user gesture.
 * - Effects: small synthesized chimes on a pentatonic scale; the BGM dips briefly under them.
 * - One ON/OFF switch for both, remembered on this device.
 *
 * Music: 「こもれびの手紙」「謎解きをしよう」「あの日の風景」 BGMer (フリーBGM)
 */

export type TrackId = 'komorebi' | 'nazotoki' | 'anohi';

const TRACKS: Record<TrackId, string> = {
  komorebi: './audio/komorebi.mp3',
  nazotoki: './audio/nazotoki.mp3',
  anohi: './audio/anohi.mp3',
};

const STORAGE_KEY = 'anima-flora:sound';
const MUSIC_LEVEL = 0.5;
const PENTATONIC = [0, 2, 4, 7, 9];

interface Channel {
  el: HTMLAudioElement;
  gain: GainNode | null;
}

class SoundEngine {
  enabled = true;
  private ctx: AudioContext | null = null;
  private channels = new Map<TrackId, Channel>();
  private current: TrackId | null = null;
  private wanted: TrackId | null = null;
  private listeners = new Set<(on: boolean) => void>();

  constructor() {
    try {
      this.enabled = window.localStorage.getItem(STORAGE_KEY) !== 'off';
    } catch {
      this.enabled = true;
    }
    document.addEventListener('visibilitychange', () => {
      const ch = this.current ? this.channels.get(this.current) : null;
      if (!ch) return;
      if (document.hidden) ch.el.pause();
      else if (this.enabled) ch.el.play().catch(() => {});
    });
  }

  subscribe(fn: (on: boolean) => void): () => void {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  /** Create / resume the AudioContext. Call inside a user gesture. */
  ensure(): AudioContext | null {
    if (!this.ctx) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
    }
    if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
    return this.ctx;
  }

  setEnabled(on: boolean): void {
    this.enabled = on;
    try {
      window.localStorage.setItem(STORAGE_KEY, on ? 'on' : 'off');
    } catch {
      // ignore
    }
    if (on) {
      this.ensure();
      if (this.wanted) this.playTrack(this.wanted, true);
    } else {
      this.channels.forEach((_, id) => this.fadeOut(id, 0.8));
      this.current = null;
    }
    this.listeners.forEach((fn) => fn(on));
  }

  // ---------- BGM ----------
  private channel(id: TrackId): Channel {
    let ch = this.channels.get(id);
    if (ch) return ch;
    const el = new Audio();
    el.src = TRACKS[id];
    el.loop = true;
    el.preload = 'none';
    let gain: GainNode | null = null;
    const ctx = this.ensure();
    if (ctx && location.protocol.startsWith('http')) {
      const node = ctx.createMediaElementSource(el);
      gain = ctx.createGain();
      gain.gain.value = 0;
      node.connect(gain).connect(ctx.destination);
    } else {
      el.volume = 0;
    }
    ch = { el, gain };
    this.channels.set(id, ch);
    return ch;
  }

  private ramp(ch: Channel, to: number, sec: number): void {
    if (ch.gain && this.ctx) {
      const t = this.ctx.currentTime;
      const g = ch.gain.gain;
      g.cancelScheduledValues(t);
      g.setValueAtTime(g.value, t);
      g.linearRampToValueAtTime(to, t + sec);
    } else {
      const from = ch.el.volume;
      const steps = Math.max(1, Math.round(sec * 30));
      let i = 0;
      const timer = window.setInterval(() => {
        i += 1;
        ch.el.volume = Math.min(1, Math.max(0, from + (to - from) * (i / steps)));
        if (i >= steps) window.clearInterval(timer);
      }, 1000 / 30);
    }
  }

  private fadeOut(id: TrackId, sec: number): void {
    const ch = this.channels.get(id);
    if (!ch) return;
    this.ramp(ch, 0, sec);
    window.setTimeout(() => {
      if (this.current !== id) ch.el.pause();
    }, sec * 1000 + 80);
  }

  /** Crossfade to a track. Safe to call repeatedly; audio only starts after a user gesture. */
  playTrack(id: TrackId, force = false): void {
    this.wanted = id;
    if (!this.enabled || !this.ctx) return;
    if (this.current === id && !force) return;
    const prev = this.current;
    this.current = id;
    if (prev && prev !== id) this.fadeOut(prev, 1.6);
    const ch = this.channel(id);
    ch.el
      .play()
      .then(() => this.ramp(ch, MUSIC_LEVEL, 2.4))
      .catch(() => {
        if (this.current === id) this.current = null;
      });
  }

  /** First user gesture: unlock audio and start whatever track the screen wants. */
  unlock(): void {
    if (!this.enabled) return;
    this.ensure();
    if (this.wanted && !this.current) this.playTrack(this.wanted);
  }

  private duck(): void {
    const ch = this.current ? this.channels.get(this.current) : null;
    if (!ch?.gain || !this.ctx) return;
    const t = this.ctx.currentTime;
    const g = ch.gain.gain;
    g.cancelScheduledValues(t);
    g.setValueAtTime(g.value, t);
    g.linearRampToValueAtTime(MUSIC_LEVEL * 0.55, t + 0.08);
    g.linearRampToValueAtTime(MUSIC_LEVEL, t + 1.2);
  }

  // ---------- effects ----------
  private tone(freq: number, gainMul = 1, delay = 0, length = 1.5): void {
    const ctx = this.ctx;
    if (!ctx) return;
    const t = ctx.currentTime + delay;
    [1, 2.01, 3].forEach((m, i) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = i === 0 ? 'sine' : 'triangle';
      o.frequency.value = freq * m;
      const peak = [0.08, 0.022, 0.01][i] * gainMul;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(peak, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + length - i * 0.3);
      o.connect(g).connect(ctx.destination);
      o.start(t);
      o.stop(t + length + 0.1);
    });
  }

  private note(step: number): number {
    const octave = Math.floor(step / 5);
    const semis = PENTATONIC[((step % 5) + 5) % 5] + 12 * octave;
    return 261.63 * 2 ** (semis / 12);
  }

  /** Answer chosen: higher note for "agree", lower for "disagree" (value −2..+2). */
  answer(value: number): void {
    if (!this.enabled || !this.ensure()) return;
    this.duck();
    this.tone(this.note(5 + value), 0.8);
  }

  /** Soft click for buttons / page turns. */
  tap(): void {
    if (!this.enabled || !this.ensure()) return;
    this.tone(this.note(7), 0.35, 0, 0.6);
  }

  /** Rising arpeggio while matching against the 99 animals. */
  shimmer(): void {
    if (!this.enabled || !this.ensure()) return;
    this.duck();
    [0, 2, 4, 5, 7, 9].forEach((s, i) => this.tone(this.note(s + 3), 0.45, i * 0.22, 1.4));
  }

  /** Result revealed: a gentle chord. */
  reveal(): void {
    if (!this.enabled || !this.ensure()) return;
    this.duck();
    [5, 7, 9, 10].forEach((s, i) => this.tone(this.note(s), 0.6, i * 0.12, 2.2));
  }
}

export const sound = new SoundEngine();

/** Which BGM belongs to each screen. */
export function trackForView(view: string): TrackId {
  if (view === 'quiz' || view === 'analyzing' || view === 'breath' || view === 'profile') return 'nazotoki';
  if (view === 'result' || view === 'compatibility' || view === 'encyclopedia') return 'anohi';
  return 'komorebi';
}
