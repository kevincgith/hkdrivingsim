import type { Dir, Name, RoadMap } from '../m1-data/graph';
import type { RawNsr, RawTurn } from '../m1-data/types';
export type Turn = 'straight' | 'slight-left' | 'left' | 'sharp-left' | 'slight-right' | 'right' | 'sharp-right' | 'u-turn' | 'keep-left' | 'keep-right' | 'middle';
export type Status = 'ok' | 'banned' | 'no-entry' | 'prohibited';
export interface Exit { dir: Dir; angle: number; turn: Turn; status: Status; name: Name; to: Name; route?: number; st: 0 | 1 | 2; ban?: RawTurn; note?: string; dup?: boolean }
export interface Junction { node: number; from: Dir; dist: number; exits: Exit[]; path: Dir[] }
const wrap = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));
export const same = (a: Name, b: Name) => !!a.en && a.en === b.en;
/** Degrees turned from road a to road b, positive to the right, measured a few metres either side of the junction. */
export function turnAngle(map: RoadMap, a: Dir, b: Dir): number { const la = map.edges[a >> 1].len, lb = map.edges[b >> 1].len, p = map.pose(a, la), p0 = map.pose(a, Math.max(0, la - 12)), q0 = map.pose(b, 0), q = map.pose(b, Math.min(lb, 14)); const h = (x: number, z: number) => Math.atan2(x, -z); const A = la > 1 ? h(p.x - p0.x, p.z - p0.z) : h(p.fx, p.fz), B = lb > 1 ? h(q.x - q0.x, q.z - q0.z) : h(q0.fx, q0.fz); return wrap(B - A) * 180 / Math.PI; }
export function turnOf(a: number): Turn { const m = Math.abs(a), s = a < 0 ? 'left' : 'right'; return m > 165 ? 'u-turn' : m < 18 ? 'straight' : m < 45 ? (`slight-${s}` as Turn) : m < 125 ? (s as Turn) : (`sharp-${s}` as Turn); }
export function status(map: RoadMap, from: Dir, to: Dir): Status { return !map.flows(to) ? 'no-entry' : !map.open(to) ? 'prohibited' : map.ban(from, to) ? 'banned' : 'ok'; }
/** The first named road reached by carrying on, for slip roads and unnamed links. */
export function leadsTo(map: RoadMap, d: Dir, skip: Name, max = 900): Name {
  let run = 0; const seen = new Set<Dir>();
  while (run < max && !seen.has(d)) { seen.add(d); const n = map.name(d >> 1); if (n.en && !same(n, skip)) return n; run += map.edges[d >> 1].len; const o = map.next(d); if (!o.length) break; d = o.length === 1 ? o[0] : o.map(q => [Math.abs(turnAngle(map, d, q)), q]).sort((a, b) => a[0] - b[0])[0][1]; }
  return { en: '', zh: '' };
}
export function exitsAt(map: RoadMap, from: Dir): Exit[] {
  const here = map.name(from >> 1), v = map.endOf(from);
  const o = map.outgoing(v).filter(d => d !== (from ^ 1)).map((dir): Exit => { const e = map.edges[dir >> 1], angle = turnAngle(map, from, dir), st = status(map, from, dir), name = map.name(dir >> 1); const x: Exit = { dir, angle, turn: turnOf(angle), status: st, name, to: { en: '', zh: '' }, st: e.st }; if (e.rt) x.route = e.rt; const ban = map.ban(from, dir); if (st === 'banned') x.ban = ban; if (st === 'prohibited') x.note = e.pn; if (st !== 'no-entry') { const t = leadsTo(map, dir, name.en ? name : here); if (!name.en || map.alias(dir >> 1).en.toLowerCase() === 'slip road' || same(name, here)) x.to = t; } return x; }).sort((a, b) => a.angle - b.angle);
  // Two forward roads close together are a split: say keep left or keep right.
  const f = o.filter(x => x.status !== 'no-entry' && Math.abs(x.angle) < 45); if (f.length === 2 && f[1].angle - f[0].angle < 70) { f[0].turn = 'keep-left'; f[1].turn = 'keep-right'; }
  if (f.length === 3 && f[2].angle - f[0].angle < 80) { f[0].turn = 'keep-left'; f[1].turn = 'middle'; f[2].turn = 'keep-right'; }
  for (const x of o) x.dup = x.status !== 'no-entry' && !!x.to.en && o.some(y => y !== x && y.status === 'ok' && same(y.name, x.name));
  return o;
}
/** Walks ahead to the next place where the driver has a choice. */
export function nextJunction(map: RoadMap, d: Dir, along: number, max = 700): Junction | null {
  let dist = map.edges[d >> 1].len - along; const path = [d], seen = new Set([d]);
  while (dist < max) { const o = map.outgoing(map.endOf(d)).filter(q => q !== (d ^ 1) && map.flows(q)); if (!o.length) return null; if (o.length > 1) return { node: map.endOf(d), from: d, dist, exits: exitsAt(map, d), path }; d = o[0]; if (seen.has(d)) return null; seen.add(d); path.push(d); dist += map.edges[d >> 1].len; }
  return null;
}
export interface Limit { kmh: number; recorded: boolean }
/** Hong Kong's general limit is 50 km/h unless signs say otherwise. The data lists only the exceptions. */
export const limit = (map: RoadMap, e: number): Limit => { const s = map.edges[e].sp; return s ? { kmh: s, recorded: true } : { kmh: 50, recorded: false }; };
/** No-stopping record on the driver's left kerb at this point. */
export function noStopping(map: RoadMap, d: Dir, along: number): RawNsr | undefined { const e = map.edges[d >> 1], s = d & 1 ? e.len - along : along, side = d & 1 ? 1 : -1, l = (map.nsrOf.get(e.i) ?? []).filter(n => n.s === side && s >= n.f - 1 && s <= n.t + 1); return l.find(n => n.tz === 1) ?? l[0]; }
export type Warning = { kind: 'wrong-way' | 'prohibited' | 'keep-left' | 'no-stopping' | 'speed'; nsr?: RawNsr; note?: string };
export function warnings(map: RoadMap, d: Dir, along: number, side: number, v: number): Warning[] {
  const e = map.edges[d >> 1], o: Warning[] = []; if (!map.flows(d)) o.push({ kind: 'wrong-way' }); else if (!map.open(d)) o.push({ kind: 'prohibited', note: e.pn }); else if (!e.ow && side > .9 && Math.min(along, e.len - along) > e.w) o.push({ kind: 'keep-left' });
  if (Math.abs(v) < 1.2) { const n = noStopping(map, d, along); if (n) o.push({ kind: 'no-stopping', nsr: n }); } const l = limit(map, d >> 1); if (v * 3.6 > l.kmh + 3) o.push({ kind: 'speed' }); return o;
}
