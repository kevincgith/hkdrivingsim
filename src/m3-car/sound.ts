/** Engine, road and tyre sound, all made in the browser. Nothing is created until the first key press, tap or click. */
export interface Heard { rpm: number; load: number; speed: number; slip: number; inside: boolean; /** How hard the car was knocked, in m/s. */ thud?: number }
export class Sound {
  /** Set to false to silence it. */ on = true; /** From 0 to 1. */ volume = .2;
  private ctx: AudioContext | null = null; private osc: { o: OscillatorNode; k: number }[] = []; private g: Record<'out' | 'engine' | 'road' | 'tyre', GainNode> = null!; private f: Record<'cabin' | 'engine' | 'road' | 'tyre', BiquadFilterNode> = null!; private next = 0; private noise: AudioBuffer | null = null; private quiet = 0;
  constructor() { const go = () => { for (const t of ['pointerdown', 'keydown'] as const) removeEventListener(t, go); try { this.start(); } catch { /* No sound on this device. */ } }; for (const t of ['pointerdown', 'keydown'] as const) addEventListener(t, go); document.addEventListener('visibilitychange', () => { if (document.hidden) this.ctx?.suspend().catch(() => {}); else this.ctx?.resume().catch(() => {}); }); }
  private start() {
    const c = this.ctx = new AudioContext(), gain = (to: AudioNode, v = 0) => { const n = c.createGain(); n.gain.value = v; n.connect(to); return n; }, filter = (to: AudioNode, type: BiquadFilterType, hz: number, q = .7) => { const n = c.createBiquadFilter(); n.type = type; n.frequency.value = hz; n.Q.value = q; n.connect(to); return n; };
    const out = gain(c.destination), cabin = filter(out, 'lowpass', 6000), eg = gain(cabin), rg = gain(cabin), tg = gain(cabin), ef = filter(eg, 'lowpass', 400), rf = filter(rg, 'lowpass', 300), tf = filter(tg, 'bandpass', 1300, 5); this.g = { out, engine: eg, road: rg, tyre: tg }; this.f = { cabin, engine: ef, road: rf, tyre: tf };
    // Four cylinders fire twice a turn. The halves and doubles of that note give it body.
    for (const [k, type, v, off] of [[1, 'sawtooth', .42, 0], [.5, 'sawtooth', .26, 3], [2, 'triangle', .22, -4], [1.5, 'triangle', .1, 6]] as [number, OscillatorType, number, number][]) { const o = c.createOscillator(); o.type = type; o.detune.value = off; o.connect(gain(ef, v)); o.start(); this.osc.push({ o, k }); }
    const b = c.createBuffer(1, c.sampleRate * 2, c.sampleRate), d = b.getChannelData(0); let last = 0; for (let i = 0; i < d.length; i++) { last = last * .6 + (Math.random() * 2 - 1) * .4; d[i] = last; } this.noise = b; const n = c.createBufferSource(); n.buffer = b; n.loop = true; n.connect(rf); n.connect(tf); n.start();
  }
  /** A knock: a low thump, with a duller crunch on top when it is hard. */
  private knock(hard: number) {
    const c = this.ctx!, t = c.currentTime, k = Math.min(1, hard / 9); if (t < this.quiet) return; this.quiet = t + .18; const env = (v: number, len: number) => { const g = c.createGain(); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + len); g.connect(this.f.cabin); return g; };
    const o = c.createOscillator(); o.frequency.setValueAtTime(95 + 30 * k, t); o.frequency.exponentialRampToValueAtTime(38, t + .16); o.connect(env(.5 + 1.3 * k, .22)); o.start(t); o.stop(t + .25);
    const n = c.createBufferSource(), f = c.createBiquadFilter(); n.buffer = this.noise; f.type = 'lowpass'; f.frequency.value = 500 + 2200 * k; n.connect(f); f.connect(env(.4 + 1.8 * k, .1 + .25 * k)); n.start(t, Math.random()); n.stop(t + .4);
  }
  /** Call once a frame. If the calls stop, as in a menu, the sound fades out by itself. */
  hear(s: Heard) {
    const c = this.ctx; if (!c || c.state !== 'running') return; if (s.thud && this.on) this.knock(s.thud); if (c.currentTime < this.next) return; const t = c.currentTime; this.next = t + .03; const to = (p: AudioParam, v: number, k = .05) => p.setTargetAtTime(v, t, k), v = Math.abs(s.speed), out = this.g.out.gain;
    out.cancelScheduledValues(t); out.setTargetAtTime(this.on ? this.volume : 0, t, .08); out.setTargetAtTime(0, t + .3, .1); for (const { o, k } of this.osc) to(o.frequency, s.rpm / 30 * k, .03);
    to(this.f.engine.frequency, 180 + s.rpm * .09 + s.load * 900); to(this.g.engine.gain, .28 + s.load * .4 + s.rpm / 22000); to(this.f.road.frequency, 180 + v * 26); to(this.g.road.gain, Math.min(1.1, v * .035)); to(this.g.tyre.gain, v > 4 ? Math.min(.9, Math.max(0, s.slip - .85) * 1.4) : 0, .06); to(this.f.cabin.frequency, s.inside ? 1100 : 6500, .15);
  }
}
