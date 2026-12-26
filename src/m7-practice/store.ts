/** Progress kept in this browser only. */
export interface Card { right: number; wrong: number; streak: number; due: number }
/** Choices made on the settings screen. */
export interface Settings { people: 'off' | 'few' | 'normal' | 'many'; traffic: 'off' | 'light' | 'normal'; blood: boolean; hour: 'day' | 'dusk' | 'night'; rain: boolean; camera: 'chase' | 'driver'; assist: boolean; mirrors: boolean; junctions: boolean; sound: boolean; picture: 'auto' | 'low' | 'high' }
export const DEFAULTS: Settings = { people: 'few', traffic: 'normal', blood: true, hour: 'day', rain: false, camera: 'chase', assist: true, mirrors: true, junctions: true, sound: true, picture: 'auto' };
export interface Saved { v: 1; cards: Record<string, Card>; driven: Record<string, number>; roads: Record<string, 1>; n: number; right: number; total: number; lang?: 'en' | 'zh'; set?: Partial<Settings> }
export interface Box { getItem(k: string): string | null; setItem(k: string, v: string): void }
const KEY = 'hk-driving-sim';
export class Progress {
  d: Saved; private t = 0;
  constructor(private box: Box) { this.d = { v: 1, cards: {}, driven: {}, roads: {}, n: 0, right: 0, total: 0 }; try { const s = JSON.parse(box.getItem(KEY) ?? 'null'); if (s?.v === 1) this.d = { ...this.d, ...s }; } catch { /* damaged save: start fresh */ } }
  /** Saved choices over the defaults. Anything of the wrong type is ignored. */
  get set(): Settings { const o = { ...DEFAULTS } as any, s = (this.d.set ?? {}) as any; for (const k in o) if (typeof s[k] === typeof o[k]) o[k] = s[k]; return o; }
  choose<K extends keyof Settings>(k: K, v: Settings[K]) { this.d.set = { ...this.d.set, [k]: v }; this.save(); }
  save() { try { this.box.setItem(KEY, JSON.stringify(this.d)); } catch { /* storage full or blocked */ } }
  soon() { if (this.t) return; this.t = setTimeout(() => { this.t = 0; this.save(); }, 1500) as unknown as number; }
  answer(id: string, ok: boolean) { const c = this.d.cards[id] ??= { right: 0, wrong: 0, streak: 0, due: 0 }; this.d.n++; this.d.total++; if (ok) { c.right++; c.streak++; this.d.right++; c.due = this.d.n + 4 * 2 ** Math.min(c.streak, 5); } else { c.wrong++; c.streak = 0; c.due = this.d.n + 2; } this.save(); }
  /** Two right answers in a row count as known; a wrong one takes it back. */
  known(id: string) { return (this.d.cards[id]?.streak ?? 0) >= 2; }
  /** How likely a question is to come up. Wrong answers come back about every second question, known ones rarely. */
  weight(id: string) { const c = this.d.cards[id]; if (!c) return 1; if (c.streak === 0) return this.d.n + 1 >= c.due ? 8 + Math.min(c.wrong, 4) * 2 : .2; return this.d.n >= c.due ? 1.5 : .15 / c.streak; }
  pick<T>(items: T[], id: (t: T) => string, rnd: () => number = Math.random): T { const w = items.map(i => this.weight(id(i))); let r = rnd() * w.reduce((a, b) => a + b, 0); for (let i = 0; i < items.length; i++) if ((r -= w[i]) <= 0) return items[i]; return items[items.length - 1]; }
  drive(edge: number, len: number, metres: number, road: string) { const had = this.d.driven[edge] ?? 0; if (had >= 1) return; const v = Math.min(1, had + metres / Math.max(10, len * .6)); this.d.driven[edge] = Math.round(v * 100) / 100; if (v >= 1 && road) this.d.roads[road] = 1; this.soon(); }
  drove(edge: number) { return (this.d.driven[edge] ?? 0) >= 1; }
}
