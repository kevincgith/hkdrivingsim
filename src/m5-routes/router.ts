import type { Dir, Name, RoadMap } from '../m1-data/graph';
import { exitsAt, limit, same, turnAngle, turnOf, type Exit, type Turn } from '../m4-guide/guide';
export interface Goal { e: number; s?: number }
export interface Step { i: number; at: number; turn: Turn; dup?: boolean; name: Name; to: Name; st: 0 | 1 | 2; route?: number }
export interface Route { dirs: Dir[]; startS: number; endS: number; len: number; cum: number[]; steps: Step[]; goal: Goal }
class Heap { a: [number, number][] = []; push(k: number, v: number) { const a = this.a; let i = a.push([k, v]) - 1; while (i) { const p = (i - 1) >> 1; if (a[p][0] <= a[i][0]) break; [a[p], a[i]] = [a[i], a[p]]; i = p; } } pop() { const a = this.a, t = a[0], l = a.pop()!; if (a.length) { a[0] = l; let i = 0; for (;;) { let c = i * 2 + 1; if (c >= a.length) break; if (c + 1 < a.length && a[c + 1][0] < a[c][0]) c++; if (a[i][0] <= a[c][0]) break; [a[c], a[i]] = [a[i], a[c]]; i = c; } } return t; } }
/** Fastest legal way for a private car. Every step obeys one-way directions, prohibitions and banned turns. */
export function findRoute(map: RoadMap, from: Dir, startS: number, goal: Goal): Route | null {
  const G = map.edges[goal.e], gp = map.pose(goal.e * 2, goal.s ?? G.len / 2), H = (d: Dir) => { const p = map.nodes[map.endOf(d)]; return Math.hypot(p[0] - gp.x, p[1] - gp.z) / 22; }; const time = (d: Dir) => { const e = map.edges[d >> 1], v = limit(map, e.i).kmh / 3.6 * (e.sp ? .9 : e.n < 0 ? .5 : .7); return e.len / v + (e.pt ? 40 : 0); };
  const endS = (d: Dir) => { const s = goal.s ?? G.len / 2; return d & 1 ? G.len - s : s; };
  if (from >> 1 === goal.e && map.open(from) && endS(from) >= startS) return build(map, [from], startS, endS(from), goal);
  const best = new Map<Dir, number>([[from, 0]]), prev = new Map<Dir, Dir>(), done = new Set<Dir>(), h = new Heap(); h.push(H(from), from); let first = true;
  while (h.a.length) {
    const [, d] = h.pop(); if (done.has(d) && !first) continue; if (!first && d >> 1 === goal.e) { const o = [d]; let q = d; while (prev.has(q)) { q = prev.get(q)!; o.push(q); if (q === from) break; } o.reverse(); return build(map, o, startS, endS(d), goal); } first = false; done.add(d);
    for (const n of map.next(d)) { if (done.has(n)) continue; if (map.longBans.length) { const tail = [n, d]; let q: Dir | undefined = d; while (tail.length < 8 && (q = prev.get(q!)) !== undefined) tail.push(q); if (map.longBans.some(b => b.dirs.length <= tail.length && b.dirs.every((x, i) => x === tail[b.dirs.length - 1 - i]))) continue; } const a = Math.abs(turnAngle(map, d, n)), c = best.get(d)! + time(n) + (a > 150 ? 25 : a > 50 ? 5 : a > 20 ? 1 : 0); if (c < (best.get(n) ?? 1e9)) { best.set(n, c); prev.set(n, d); h.push(c + H(n), n); } }
  }
  return null;
}
export function build(map: RoadMap, dirs: Dir[], startS: number, endS: number, goal: Goal): Route {
  const cum = [0]; dirs.forEach((d, i) => { const L = map.edges[d >> 1].len, a = i ? 0 : startS, b = i === dirs.length - 1 ? endS : L; cum.push(cum[i] + Math.max(0, b - a)); }); const steps: Step[] = [];
  for (let i = 0; i + 1 < dirs.length; i++) { const ex = exitsAt(map, dirs[i]), me = ex.find(x => x.dir === dirs[i + 1]), can = ex.filter(x => x.status !== 'no-entry'); const angle = turnAngle(map, dirs[i], dirs[i + 1]); if (can.length < 2 && me) continue; const here = map.name(dirs[i] >> 1), nm = map.name(dirs[i + 1] >> 1), turn = me?.turn ?? turnOf(angle); const rival = can.some(x => x !== me && Math.abs(x.angle) < Math.abs(angle) + 12); const others = can.filter(x => x !== me); if (same(here, nm) && Math.abs(angle) < 12 && others.every(x => Math.abs(x.angle) > Math.abs(angle) + 8)) continue; if (turn === 'straight' && (same(here, nm) || !rival) ) continue; if (same(here, nm) && Math.abs(angle) < 30 && !can.some(x => x !== me && Math.abs(x.angle) < 40)) continue; steps.push({ i, at: cum[i + 1], turn, dup: me?.dup, name: nm, to: ahead(map, dirs, i + 1, nm.en ? nm : here), st: map.edges[dirs[i + 1] >> 1].st, route: map.edges[dirs[i + 1] >> 1].rt }); }
  return { dirs, startS, endS, len: cum[cum.length - 1], cum, steps, goal };
}
function ahead(map: RoadMap, dirs: Dir[], i: number, skip: Name): Name { for (let run = 0; i < dirs.length && run < 900; i++) { const n = map.name(dirs[i] >> 1); if (n.en && !same(n, skip)) return n; run += map.edges[dirs[i] >> 1].len; } return { en: '', zh: '' }; }
/** Lists every rule a route breaks. It reads the raw rules again and does not trust findRoute. */
export function violations(map: RoadMap, dirs: Dir[]): string[] {
  const o: string[] = []; dirs.forEach((d, i) => { const e = map.edges[d >> 1]; if (e.ow && d & 1) o.push(`wrong way on ${e.id}`); if (d & 1 ? e.pb : e.pf) o.push(`prohibited ${e.id}`); if (!i) return; const p = dirs[i - 1]; if (map.endOf(p) !== map.startOf(d)) o.push(`gap ${e.id}`); if (p === (d ^ 1) && map.outgoing(map.endOf(p)).some(x => x !== d && map.open(x))) o.push(`U-turn ${e.id}`); if (map.bans.has(p + '>' + d)) o.push(`banned turn ${map.bans.get(p + '>' + d)!.id}`); for (const b of map.longBans) if (b.dirs.every((x, k) => dirs[i - b.dirs.length + 1 + k] === x)) o.push(`banned turn ${b.t.id}`); }); return o;
}
export interface Missed { step: Step; took: Name }
/** Follows the car along a route, gives the next prompt, and re-plans when the driver goes another way. */
export class Navigator {
  i = 0; done = false; missed: Missed[] = []; private off = 0; onMissed: (m: Missed | null) => void = () => {}; onDone: () => void = () => {};
  constructor(private map: RoadMap, public route: Route) {}
  get progress() { return this.pos; } private pos = 0;
  /** Roads the car should be on now or next. */
  get window() { return new Set(this.route.dirs.slice(this.i, this.i + 5).map(d => d >> 1)); }
  update(d: Dir, along: number, dt: number, at?: { x: number; y: number; z: number; fx: number; fz: number }) {
    if (this.done) return; const r = this.route; let k = -1; for (let j = this.i; j < Math.min(r.dirs.length, this.i + 8); j++) if (r.dirs[j] === d) { k = j; break; }
    // Side-by-side roads overlap near splits. While the car is still on the planned road's surface, it has not left the route.
    if (k < 0 && at) for (let j = this.i; j < Math.min(r.dirs.length, this.i + 5); j++) { const e = this.map.edges[r.dirs[j] >> 1], q = this.map.near(at.x, at.z, (e.rw ?? e.w) + 4, at.y).find(o => o.e === e.i); if (!q) continue; /* lanes may lie to one side of the surveyed line */ const [lo, hi] = this.map.span(e.i * 2, q.s), o = q.d * q.side; if (q.d > (e.rw ?? e.w) / 2 + .2 && (o < lo - .3 || o > hi + .3)) continue; const s = r.dirs[j] & 1 ? e.len - q.s : q.s, p = this.map.pose(r.dirs[j], s); if (p.fx * at.fx + p.fz * at.fz > .75) { this.off = 0; return; } }
    if (k >= 0) { this.off = 0; this.i = k; this.pos = r.cum[k] + along - (k ? 0 : r.startS); if (k === r.dirs.length - 1 && along >= r.endS - 8) { this.done = true; this.onDone(); } return; }
    // Being nearer to a crossing road for a moment inside a junction is not a wrong turn.
    this.off += dt; if (this.off < 1.1 || !this.map.open(d)) return; this.off = 0; const s = r.steps.find(q => q.i >= this.i && q.i <= this.i + 3) ?? null, n = findRoute(this.map, d, along, r.goal); const m = s && { step: s, took: this.map.name(d >> 1) }; if (m) this.missed.push(m); if (n) { this.route = n; this.i = 0; this.pos = 0; } this.onMissed(m);
  }
  next(): { step: Step; dist: number } | null { const s = this.route.steps.find(q => q.at > this.pos - 2 && q.i >= this.i); return s ? { step: s, dist: Math.max(0, s.at - this.pos) } : null; }
  get left() { return Math.max(0, this.route.len - this.pos); }
}
/** Drives a route by itself, for watching. */
export class Preview {
  at = 0; speed = 0; rate = 1; paused = false; private pts: { x: number; y: number; z: number; d: Dir; s: number }[] = [];
  constructor(private map: RoadMap, public route: Route) {
    const raw: typeof this.pts = []; route.dirs.forEach((d, i) => { const L = map.edges[d >> 1].len, a = i ? 0 : route.startS, b = i === route.dirs.length - 1 ? route.endS : L, n = Math.max(1, Math.round((b - a) / 1.5)); for (let k = i ? 1 : 0; k <= n; k++) { const s = a + (b - a) * k / n, p = map.lanePose(d, s); raw.push({ x: p.x, y: p.y, z: p.z, d, s }); } });
    this.pts = raw.map((p, i) => { let x = 0, z = 0, w = 0; const R = Math.min(5, i, raw.length - 1 - i); for (let k = -R; k <= R; k++) { x += raw[i + k].x; z += raw[i + k].z; w++; } return { ...p, x: x / w, z: z / w }; });
  }
  get length() { return this.pts.length - 1; } get done() { return this.at >= this.length; }
  step(dt: number) { if (this.paused || this.done) { this.speed = 0; return this.pose(); } const i = Math.floor(this.at), A = this.pts[i], B = this.pts[Math.min(this.length, i + 6)], C = this.pts[Math.min(this.length, i + 12)]; const a = Math.abs(wrapA(Math.atan2(C.x - B.x, -(C.z - B.z)) - Math.atan2(B.x - A.x, -(B.z - A.z)))); const want = Math.min(limit(this.map, A.d >> 1).kmh / 3.6 * .9, a > .5 ? 5 : a > .2 ? 9 : 99, 3 + (this.length - this.at) * .6); this.speed += Math.max(-7 * dt, Math.min(3 * dt, want - this.speed)); const n = this.pts[Math.min(this.length, i + 1)], l = Math.max(.05, Math.hypot(n.x - A.x, n.z - A.z)); this.at = Math.min(this.length, this.at + Math.max(1, this.speed) * dt * this.rate / l); return this.pose(); }
  pose() { const i = Math.min(this.length - 1, Math.floor(this.at)), t = this.at - i, a = this.pts[Math.max(0, i)], b = this.pts[Math.min(this.length, i + 1)], p = this.pts[Math.max(0, i - 2)], q = this.pts[Math.min(this.length, i + 3)]; return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, z: a.z + (b.z - a.z) * t, h: Math.atan2(q.x - p.x, -(q.z - p.z)), pitch: Math.atan2(q.y - p.y, Math.hypot(q.x - p.x, q.z - p.z) || 1), d: a.d, s: a.s }; }
}
const wrapA = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));
export type { Exit };
