import type { Dir, Name, RoadMap } from '../m1-data/graph';
import { exitsAt, same, type Exit } from '../m4-guide/guide';
import type { Progress } from './store';
export type Question = { kind: 'name'; id: string; dir: Dir; s: number; answer: Name; options: Name[] } | { kind: 'exit'; id: string; dir: Dir; s: number; goal: Name; exits: Exit[]; right: Dir[] } | { kind: 'drive'; id: string; dir: Dir; s: number; goal: Name; far: number };
const label = (x: Exit) => (x.name.en ? x.name : x.to);
/** Questions are built only from recorded names, directions and turn bans. */
export class Quiz {
  private roads = new Map<string, number[]>(); private at = new Map<string, number[]>(); private exits: { id: string; dir: Dir; goal: string }[] = [];
  constructor(private map: RoadMap, private p: Progress, private rnd: () => number = Math.random) {
    for (const e of map.edges) { const n = map.name(e.i); if (!n.en || e.len < 40 || e.st === 2 || !(map.open(e.i * 2) || map.open(e.i * 2 + 1))) continue; const l = this.roads.get(n.en); if (l) l.push(e.i); else this.roads.set(n.en, [e.i]); }
    for (const [k, v] of this.roads) if (v.reduce((s, i) => s + map.edges[i].len, 0) < 150) this.roads.delete(k); else this.at.set(k, v.flatMap(i => [map.edges[i].pts[0], map.edges[i].pts[2]]));
    for (const e of map.edges) for (const d of [e.i * 2, e.i * 2 + 1]) { if (e.len < 45 || !map.open(d) || map.next(d).length < 2) continue; const x = exitsAt(map, d).filter(q => q.status !== 'no-entry'); const names = new Set(x.map(q => label(q).en)); if (x.length < 2 || names.has('') || names.size < 2) continue; const here = map.name(e.i).en; for (const n of names) if (n !== here && x.some(q => label(q).en === n && q.status === 'ok') && this.roads.has(n)) this.exits.push({ id: `exit:${e.id}:${d & 1}:${n}`, dir: d, goal: n }); }
  }
  get size() { return { roads: this.roads.size, exits: this.exits.length }; }
  private legal(e: number) { return this.map.open(e * 2) ? e * 2 : e * 2 + 1; }
  next(kind: Question['kind'], near?: { x: number; z: number }): Question {
    const { map, rnd } = this; let names = [...this.roads.keys()]; const dist = (n: string) => { const l = this.at.get(n)!; let b = 1e9; for (let i = 0; i < l.length; i += 2) b = Math.min(b, Math.hypot(l[i] - near!.x, l[i + 1] - near!.z)); return b; }; const local = (n: string) => !near || dist(n) < 2500 || this.p.weight('name:' + n) > 2; names = names.filter(local);
    if (kind === 'exit') { const pool = this.exits.filter(q => { if (!near) return true; const p = map.nodes[map.endOf(q.dir)]; return Math.hypot(p[0] - near.x, p[1] - near.z) < 2500 || this.p.weight(q.id) > 2; }); const q = this.p.pick(pool.length ? pool : this.exits, o => o.id, rnd), ex = exitsAt(map, q.dir); return { kind, id: q.id, dir: q.dir, s: Math.max(3, map.edges[q.dir >> 1].len - 45), goal: this.full(q.goal), exits: ex, right: ex.filter(x => x.status === 'ok' && label(x).en === q.goal).map(x => x.dir) }; }
    const n = this.p.pick(names, k => `${kind}:${k}`, rnd), es = this.roads.get(n)!, e = es.reduce((a, b) => (map.edges[b].len > map.edges[a].len ? b : a), es[Math.floor(rnd() * es.length)]);
    if (kind === 'name') { const d = this.legal(e), p = map.pose(d, 0), others = [...this.at].filter(([k]) => k !== n).map(([k, v]) => { return [Math.hypot(v[0] - p.x, v[1] - p.z) * (.6 + rnd() * .8), k] as [number, string]; }).sort((a, b) => a[0] - b[0]).slice(0, 3).map(o => this.full(o[1])); const options = [...others, this.full(n)].map(o => [rnd(), o] as const).sort((a, b) => a[0] - b[0]).map(o => o[1]); return { kind, id: `name:${n}`, dir: d, s: map.edges[e].len * .35, answer: this.full(n), options }; }
    const t = map.pose(e * 2, 0), c = map.near(t.x, t.z, 900).filter(h => h.d > 350 && map.edges[h.e].len > 40 && map.edges[h.e].st !== 2 && map.name(h.e).en && map.name(h.e).en !== n && (map.open(h.e * 2) || map.open(h.e * 2 + 1))), h = c[Math.floor(rnd() * c.length)] ?? map.near(t.x, t.z, 900)[0], d = this.legal(h.e); return { kind: 'drive', id: `drive:${n}`, dir: d, s: map.edges[h.e].len * .4, goal: this.full(n), far: h.d };
  }
  full(en: string): Name { return this.map.name(this.roads.get(en)![0]); }
  check(q: Question, a: string | Dir): boolean { return q.kind === 'name' ? a === q.answer.en : q.kind === 'exit' ? q.right.includes(a as Dir) : same(this.map.name((a as Dir) >> 1), q.goal); }
}
