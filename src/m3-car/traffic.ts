/** Other vehicles: they keep to lanes, follow one-way streets and turn bans, and wait at red lights.
 * No vehicle may make a move that would overlap another, so they queue instead of passing through. Trams run on their real tracks; parked cars stand in real marked bays. */
import * as THREE from 'three'; import { fleet, lacquer, LOOKS, wheel, type Model } from './fleet'; import { softShadow } from '../m2-city/textures'; import type { RoadMap } from '../m1-data/graph'; import type { Car, Input } from './car'; import type { Heights } from '../m1-data/height';
export interface Mover { kind: number; dir: number; s: number; lane: number; v: number; top: number; x: number; y: number; z: number; h: number; p: number; next: number; col: THREE.Color; live: boolean; still: number; room: number; /** Shape, distance rolled, angle of the front wheels, brake light from 0 to 1, and whether the full shape is in use. */ look: number; run: number; turn: number; stop: number; near: boolean }
interface Parked extends Body { look: number; near: boolean; m: Float32Array; col: THREE.Color }
export interface Track { p: number[]; n: number[]; c: number[]; len: number }
export interface Body { x: number; y: number; z: number; h: number; L: number; W: number }
export const KINDS = [{ len: 4.5, wid: 1.74, share: 5 }, { len: 4.3, wid: 1.74, share: 6 }, { len: 11.5, wid: 2.5, share: 2 }, { len: 6.8, wid: 2.05, share: 2 }, { len: 5.4, wid: 1.85, share: 3 }, { len: 8.7, wid: 2, share: 0 }], PAINT = [0xf2f2f0, 0xd8dadc, 0x1b1d20, 0x2a3f66, 0x8c8f93, 0x5a1820, 0xe9e6da, 0x33464a], CARS = 58, TRAMS = 8, TOTAL = CARS + TRAMS, PARK = 160, FAR = 330, /** The full shape is used up to here, and the light one from a little farther, so that nothing flickers between the two. */ NEAR = 70, WHEELS = 640;
/** How deep two vehicles overlap, in metres. 0 when they are apart. */
export function overlap(a: Body, b: Body, m = 0, tall = 3): number {
  const dx = b.x - a.x, dz = b.z - a.z, R = (a.L + b.L) / 2 + 2; if (dx * dx + dz * dz > R * R || Math.abs(a.y - b.y) > tall) return 0; const as = Math.sin(a.h), ac = -Math.cos(a.h), bs = Math.sin(b.h), bc = -Math.cos(b.h); let pen = 9;
  for (const [u, v] of [[as, ac], [-ac, as], [bs, bc], [-bc, bs]]) { const g = (a.L / 2 + m) * Math.abs(as * u + ac * v) + (a.W / 2 + m) * Math.abs(as * v - ac * u) + b.L / 2 * Math.abs(bs * u + bc * v) + b.W / 2 * Math.abs(bs * v - bc * u) - Math.abs(dx * u + dz * v); if (g <= 0) return 0; if (g < pen) pen = g; } return pen;
}
/** Where two vehicles touch: the direction from a to b that parts them soonest, and how deep they are. */
export function contact(a: Body, b: Body, m = 0) {
  const pen = overlap(a, b, m); if (!pen) return null; const dx = b.x - a.x, dz = b.z - a.z, as = Math.sin(a.h), ac = -Math.cos(a.h), bs = Math.sin(b.h), bc = -Math.cos(b.h); let x = 0, z = 0, least = 9;
  for (const [u, v] of [[as, ac], [-ac, as], [bs, bc], [-bc, bs]]) { const d = dx * u + dz * v, g = (a.L / 2 + m) * Math.abs(as * u + ac * v) + (a.W / 2 + m) * Math.abs(as * v - ac * u) + b.L / 2 * Math.abs(bs * u + bc * v) + b.W / 2 * Math.abs(bs * v - bc * u) - Math.abs(d); if (g < least - 1e-6) { least = g; x = d < 0 ? -u : u; z = d < 0 ? -v : v; } } return { pen, x, z };
}
const wrap = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));
/** Traffic on two decks counts as meeting below this height difference, since decks can close up while vehicles pass. */
const HIGH = 4.5;
const CABS = [0xb5161b, 0x2f8f4e, 0x4aa3d6];
export class Traffic {
  group = new THREE.Group(); movers: Mover[] = []; parked: Parked[] = []; enabled = true; tracks: Track[] = []; private bodies: Body[] = []; private me: Body = { x: 0, y: 0, z: 0, h: 0, L: 4.1, W: 1.75 }; /** The shapes, their full and light meshes, and the two kinds of wheel. */ models: Model[] = fleet(); private near3: THREE.InstancedMesh[]; private far3: THREE.InstancedMesh[]; private rims: THREE.InstancedMesh[]; private shade: THREE.InstancedMesh; private M = new THREE.Matrix4(); private Q = new THREE.Quaternion(); private E = new THREE.Euler(0, 0, 0, 'YXZ'); private P = new THREE.Vector3(); private S = new THREE.Vector3(1, 1, 1); private wait = 0; private tick = 0; private seen = -1;
  /** Width taken by parked cars on each side of a road, measured from its edge. */
  private taken = new Map<number, [number, number]>(); private piers = new Map<number, [number, number]>(); posts: Body[] = [];
  /** Footbridge pillars: lanes move over to pass beside them. A pillar that would close the road is left alone and counted in `tight`. */
  tight = 0; pillars(l: number[]) {
    const M = this.map; for (let i = 0; i < l.length; i += 2) { const x = l[i], z = l[i + 1]; let set = false, bad = false;
      for (const q of M.near(x, z, 14)) { const e = M.edges[q.e], mouth = (n: number) => M.at[n].some(k => M.edges[k].st === 0); if (e.st === 1 || (e.st === 2 && !(q.s < 15 && mouth(e.a)) && !(q.s > e.len - 15 && mouth(e.b)))) continue; const p = M.pose(q.e * 2, q.s), a = (x - p.x) * p.fx + (z - p.z) * p.fz, r = (z - p.z) * p.fx - (x - p.x) * p.fz; if (Math.abs(r) > e.w / 2 + 2) continue; const n = this.near.get(q.e); if (n) n.push([q.s + a, r]); else this.near.set(q.e, [[q.s + a, r]]); }
      for (const q of M.near(x, z, 14)) { const e = M.edges[q.e]; if (e.st !== 0 || q.d > e.w / 2 + .3) continue; const s = q.side < 0 ? 0 : 1, t = this.piers.get(q.e) ?? [0, 0], u = Math.max(t[s], e.w / 2 - q.d + .5), free = e.ow ? e.w - u - t[1 - s] : e.w / 2 - u; if (free < 2.6) { bad = true; continue; } t[s] = u; this.piers.set(q.e, t); set = true; } if (bad) this.tight++; if (set || bad) this.posts.push({ x, y: this.map.pose(M.near(x, z, 14)[0].e * 2, M.near(x, z, 14)[0].s).y, z, h: 0, L: .4, W: .4 }); }
    for (const [e, t] of this.piers) this.taken.set(e, [...t]);
  }
  /** `red` says whether a vehicle on this approach must stop at the end of its road. */
  constructor(private map: RoadMap, private level: Heights, private red: (dir: number) => boolean, sky: THREE.Texture | null = null) {
    const m = lacquer(sky), room = (i: number) => (LOOKS[5].includes(i) ? TRAMS : LOOKS[1].includes(i) || LOOKS[4].includes(i) ? CARS + PARK : CARS), add = (g: THREE.BufferGeometry, n: number, body = true) => { const o = new THREE.InstancedMesh(g, m, n); o.frustumCulled = false; o.count = 0; if (body) { o.setColorAt(0, new THREE.Color(1, 1, 1)); g.setAttribute('brake', new THREE.InstancedBufferAttribute(new Float32Array(n), 1)); } this.group.add(o); return o; }; this.near3 = this.models.map((g, i) => add(g.near, room(i))); this.far3 = this.models.map((g, i) => add(g.far, room(i))); this.rims = [wheel(false), wheel(true)].map(g => add(g, WHEELS, false));
    this.shade = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: softShadow(), transparent: true, depthWrite: false }), TOTAL + PARK); this.shade.frustumCulled = false; this.shade.count = 0; this.group.add(this.shade);
  }
  /** Tram tracks: directed lines, each naming the tracks that follow it. */
  rails(T: { p: number[]; n: number[] }[]) { this.tracks = T.map(t => { const c = [0]; for (let i = 2; i < t.p.length; i += 2) c.push(c[c.length - 1] + Math.hypot(t.p[i] - t.p[i - 2], t.p[i + 1] - t.p[i - 1])); return { ...t, c, len: c[c.length - 1] }; }); }
  /** The part of the road this direction may use. Where cars are parked along one side only, both directions move over and share what is left. */
  private room(d: number): [number, number] { const e = this.map.edges[d >> 1], t = this.taken.get(d >> 1) ?? [0, 0], [l, r] = d & 1 ? [t[1], t[0]] : t; return [-e.w / 2 + l, e.ow ? e.w / 2 - r : (l - r) / 2]; }
  private lanes(d: number) { const e = this.map.edges[d >> 1], [a, b] = this.room(d), n = Math.floor((b - a) / 2.9); return Math.max(1, Math.min(5, e.ow && e.ln ? Math.min(e.ln, n) : n)); }
  private offset(d: number, lane: number, s: number) {
    const e = this.map.edges[d >> 1], n = this.lanes(d); let [a, b] = this.map.span(d, s); const t = this.taken.get(d >> 1) ?? [0, 0], [l, r] = d & 1 ? [t[1], t[0]] : t; if (l) a = Math.max(a, l - e.w / 2); if (r) b = Math.min(b, e.w / 2 - r); if (!e.ow) b = (a + b) / 2; return a + (Math.min(lane, n - 1) + .5) * (b - a) / n;
  }
  /** Two-way lanes too narrow for two cars to pass, by the survey. */
  private slim = new Map<number, boolean>();
  private narrow(e: number) { let v = this.slim.get(e); if (v === undefined) { const E = this.map.edges[e], l = this.map.spans[e]; let w = E.w; if (l) for (let i = 0; i < l.length; i += 2) w = Math.min(w, E.w + (l[i + 1] - l[i]) / 10); v = !E.ow && w < 4.6; this.slim.set(e, v); } return v; }
  /** Red urban taxis, green ones for the New Territories and blue ones for Lantau. Red ones may not serve south Lantau. How many of each is a guess. */
  private cab(e: number, at: { x: number; z: number }) { const w = this.map.place(e).den, r = Math.random(), lantau = /^Islands/.test(w) && at.x < -11500; if (lantau) return at.z > 400 || r < .3 ? CABS[2] : r < .6 ? CABS[1] : CABS[0]; return CABS[/^(North|Tai Po|Yuen Long|Tuen Mun)/.test(w) ? +(r < .75) : /^Sai Kung/.test(w) ? +(r < .3) : 0]; }
  private fits(d: number, kind: number) { const e = this.map.edges[d >> 1], [a, b] = this.room(d); return b - a > (kind === 2 ? 3 : 2.25) && !this.narrow(d >> 1) && (kind !== 2 || e.w > 6); }
  /** The strip between the following camera and the car. Vehicles in it are not drawn, so none can block the whole view. They still drive on. */
  private sight: Body | null = null;
  hideNear(eye: { x: number; y: number; z: number } | null, car: Car) { if (!eye) { this.sight = null; return; } const L = Math.max(1, Math.hypot(eye.x - car.x, eye.z - car.z) - 2.2), h = Math.atan2(car.x - eye.x, eye.z - car.z), k = L / 2; this.sight = { x: eye.x + Math.sin(h) * k, y: car.y, z: eye.z - Math.cos(h) * k, h, L: L + 1, W: 1.4 }; }
  /** Pillars beside or on each road: distance along it and distance to its right. Vehicles ease over to pass through the nearest gap. */
  private near = new Map<number, [number, number][]>();
  private dodge(d: number, s: number, o: number, kind: number) {
    const l = this.near.get(d >> 1); if (!l) return o; const e = this.map.edges[d >> 1], back = d & 1, S = back ? e.len - s : s, O = back ? -o : o, need = KINDS[kind].wid / 2 + .32, c = l.filter(q => Math.abs(q[0] - S) < 13); if (!c.length || c.every(q => Math.abs(q[1] - O) >= need)) return o;
    const ok = c.flatMap(q => [q[1] - need, q[1] + need]).filter(v => Math.abs(v) < e.w / 2 + .5 && c.every(q => Math.abs(q[1] - v) > need - .01)).sort((a, b) => Math.abs(a - O) - Math.abs(b - O))[0]; if (ok === undefined) return o;
    const t = Math.min(...c.filter(q => Math.abs(q[1] - O) < need).map(q => Math.max(0, Math.abs(q[0] - S) - 5) / 8)), w = 1 - Math.min(1, t), v = O + (ok - O) * w * w * (3 - 2 * w); return back ? -v : v;
  }
  private pick(d: number, kind: number) { if (kind === 5) { const n = this.tracks[d].n; return n.length ? n[Math.floor(Math.random() * n.length)] : -1; } const n = this.map.next(d), g = n.filter(x => x !== (d ^ 1) && this.fits(x, kind)), k = g.length ? g : n.filter(x => { const [a, b] = this.room(x); return b - a > KINDS[kind].wid + .1; }); return k.length ? k[Math.floor(Math.random() * k.length)] : -1; }
  private len(d: number, kind: number) { return kind === 5 ? this.tracks[d].len : this.map.edges[d >> 1].len; }
  private pose(kind: number, d: number, s: number, lane: number) {
    if (kind === 5) { const t = this.tracks[d]; s = Math.max(0, Math.min(t.len, s)); let i = 1; while (i < t.c.length - 1 && t.c[i] < s) i++; const a = i * 2 - 2, k = (s - t.c[i - 1]) / (t.c[i] - t.c[i - 1] || 1), dx = t.p[a + 2] - t.p[a], dz = t.p[a + 3] - t.p[a + 1]; return { x: t.p[a] + dx * k, z: t.p[a + 1] + dz * k, y: NaN, h: Math.atan2(dx, -dz), p: 0 }; }
    const e = this.map.edges[d >> 1], q = this.map.pose(d, Math.max(0, Math.min(e.len, s))), o = this.dodge(d, s, this.offset(d, lane, s), kind); return { x: q.x - q.fz * o, z: q.z + q.fx * o, y: q.y, h: Math.atan2(q.fx, -q.fz), p: Math.atan(q.slope) };
  }
  private floor(m: Mover, y: number) { if (m.kind !== 5 && this.map.edges[m.dir >> 1].st !== 0) return y; const g = this.level.at(m.x, m.z); return isNaN(g) ? (isNaN(y) ? m.y : y) : g; }
  private body(m: Mover): Body { return { x: m.x, y: m.y, z: m.z, h: m.h, L: KINDS[m.kind].len, W: KINDS[m.kind].wid }; }
  private nextLane(m: Mover) { if (m.kind === 5 || m.next < 0) return 0; const a = this.lanes(m.dir), b = this.lanes(m.next); return Math.min(b - 1, Math.round(m.lane * (b - 1) / Math.max(1, a - 1))); }
  private spawn(m: Mover, i: number, car: Car, near: number) {
    m.live = false; const tram = i >= CARS; let kind = 5, d = 0, L = 0;
    if (tram) { if (!this.tracks.length) return; d = Math.floor(Math.random() * this.tracks.length); L = this.tracks[d].len; if (L < 12) return; }
    else { const a = Math.random() * 6.283, r = near + Math.random() * (FAR - 40 - near), h = this.map.near(car.x + Math.cos(a) * r, car.z + Math.sin(a) * r, 40).filter(q => this.map.edges[q.e].len > 25); if (!h.length) return; const e = h[Math.floor(Math.random() * Math.min(3, h.length))].e; d = this.map.open(e * 2 + 1) && Math.random() < .5 ? e * 2 + 1 : e * 2; if (!this.map.open(d)) return; L = this.map.edges[e].len; let k = Math.random() * KINDS.reduce((s, q) => s + q.share, 0); kind = 0; while ((k -= KINDS[kind].share) > 0) kind++; if (!this.fits(d, kind)) { kind = 1; if (!this.fits(d, 1)) return; } }
    m.kind = kind; m.dir = d; m.lane = tram ? 0 : Math.floor(Math.random() * this.lanes(d)); m.s = 6 + Math.random() * (L - 12); const p = this.pose(kind, d, m.s, m.lane), D = Math.hypot(p.x - car.x, p.z - car.z), ahead = ((p.x - car.x) * car.fx + (p.z - car.z) * car.fz) / (D || 1); if (D < near || D > FAR - 20 || (near > 60 && ahead > .55 && D < 230)) return;
    Object.assign(m, p); m.y = this.floor(m, isNaN(p.y) ? 0 : p.y); const b = this.body(m); if (overlap(b, this.me, 3) || this.movers.some(o => o !== m && o.live && overlap(b, this.body(o), 1.5))) return;
    m.look = LOOKS[kind][kind === 4 ? +(Math.random() < .35) : Math.floor(Math.random() * LOOKS[kind].length)]; m.run = m.turn = m.stop = 0; m.near = false; m.v = 5; m.top = tram ? 8 : 8.5 + Math.random() * 5; m.next = this.pick(d, kind); m.still = 0; m.room = 20; m.live = true; m.col = new THREE.Color(kind === 0 ? this.cab(d >> 1, m) : kind === 2 ? [0xf0b81c, 0xb01c22][Math.random() < .6 ? 0 : 1] : kind === 3 ? [0x1e7d45, 0xb5201f][Math.random() < .7 ? 0 : 1] : kind === 4 ? [0xf0f0ee, 0xf0f0ee, 0x4a6fa5][Math.floor(Math.random() * 3)] : kind === 5 ? 0x1c5a3c : PAINT[Math.floor(Math.random() * PAINT.length)]); this.bodies[i] = b;
  }
  /** Clear road ahead along the vehicle's own path, so bends and turns are seen properly. */
  private look(m: Mover, i: number) {
    const K = KINDS[m.kind], left = this.len(m.dir, m.kind) - m.s, reach = Math.min(34, m.v * m.v / 5 + 7), near = this.bodies.filter((b, j) => j !== i && b && Math.abs(b.y - m.y) < HIGH && Math.hypot(b.x - m.x, b.z - m.z) < reach + K.len / 2 + 8 && !overlap(this.bodies[i], b, 0, HIGH)); let room = reach + 2;
    const nl = this.nextLane(m); for (let q = 1.5; q <= reach && near.length; q += q < 7 ? 1.8 : 3.5) { const over = q > left, p = over && m.next >= 0 ? this.pose(m.kind, m.next, q - left, nl) : this.pose(m.kind, m.dir, m.s + q, m.lane), b: Body = { x: p.x, y: m.y, z: p.z, h: p.h, L: K.len, W: K.wid }; if (near.some(o => overlap(b, o, .12, HIGH))) { room = Math.max(0, q - 3); break; } }
    if (m.kind === 5) { const h = this.map.near(m.x, m.z, 9).find(h => { const e = this.map.edges[h.e], p = this.map.pose(h.e * 2, h.s); return e.st === 0 && Math.abs(p.fx * Math.sin(m.h) - p.fz * Math.cos(m.h)) > .9; }); if (h) { const p = this.map.pose(h.e * 2, h.s), f = p.fx * Math.sin(m.h) - p.fz * Math.cos(m.h) > 0, d = h.e * 2 + (f ? 0 : 1), l = f ? this.map.edges[h.e].len - h.s : h.s; if (l > 10 && l < 40 && this.red(d)) room = Math.min(room, l - 8 - K.len / 2); } }
    else { const e = this.map.edges[m.dir >> 1]; if (left > e.w / 2 + K.len / 2 && left < 60 && this.red(m.dir)) room = Math.min(room, left - Math.min(9, e.len * .4) - K.len / 2); } return Math.max(0, room);
  }
  /** Parked cars for the squares now on screen. A bay is left empty where a parked car would not leave a lane free. */
  bays(list: Float32Array[]) {
    this.parked = []; this.taken.clear(); for (const [e, t] of this.piers) this.taken.set(e, [...t]); let n = 0; for (const l of list) for (let i = 0; i < l.length; i += 4) { const x = l[i], z = l[i + 1], h0 = l[i + 2], L = l[i + 3], r = Math.abs(Math.sin(x * 12.9898 + z * 78.233) * 43758.5453) % 1; if (r > .78 || n >= PARK) continue; const near = this.map.near(x, z, 14).filter(h => this.map.edges[h.e].st === 0), k = near[0]; if (!k) continue;
      let ok = true; const put: [number, 0 | 1, number][] = []; for (const q of near) { const e = this.map.edges[q.e], p = this.map.pose(q.e * 2, q.s), al = Math.abs(p.fx * Math.sin(h0) - p.fz * Math.cos(h0)), half = al * .95 + Math.sqrt(1 - Math.min(1, al * al)) * L / 2, inner = q.d - half; if (inner >= e.w / 2 || q.s < .5 || q.s > e.len - .5) continue; const s = q.side < 0 ? 0 : 1, t = this.taken.get(q.e) ?? [0, 0], u = Math.max(t[s], e.w / 2 - inner + .15), free = e.w - u - t[1 - s]; if (free < (e.ow ? 2.5 : 5) || inner < 1) { ok = false; break; } put.push([q.e, s as 0 | 1, u]); } if (!ok) continue;
      for (const [e, s, u] of put) { const t = this.taken.get(e) ?? [0, 0]; t[s] = u; this.taken.set(e, t); } const p = this.map.pose(k.e * 2, k.s), e = this.map.edges[k.e], f = (p.fx * Math.sin(h0) - p.fz * Math.cos(h0)) * (e.ow || k.side < 0 ? 1 : -1), h = f >= 0 ? h0 : h0 + Math.PI, y = this.level.at(x, z); if (isNaN(y)) continue; const van = r < .16 ? 1 : 0, K = KINDS[van ? 4 : 1]; this.Q.setFromEuler(this.E.set(0, -h, 0, 'YXZ')); const at = new Float32Array(this.M.compose(this.P.set(x, y, z), this.Q, this.S.set(1, 1, 1)).elements), k2 = Math.floor(r * 7919); this.shade.setMatrixAt(TOTAL + n++, this.M.compose(this.P.set(x, y + .05, z), this.Q, this.S.set(K.wid + .35, 1, K.len + .3))); this.parked.push({ x, y, z, h, L: K.len, W: K.wid, look: van ? LOOKS[4][k2 % 5 ? 0 : 1] : LOOKS[1][k2 % 3], near: false, m: at, col: new THREE.Color(PAINT[Math.floor(r * 997) % PAINT.length]) }); }
    // Parked cars arrive with their square. A vehicle already on the move there that no longer fits beside them goes.
    this.movers.forEach((m, i) => { if (m.live && m.kind !== 5 && this.parked.some(p => overlap(this.body(m), p, .2))) { m.live = false; this.bodies[i] = { x: 1e9, y: 0, z: 1e9, h: 0, L: 1, W: 1 }; } });
  }
  /** Most cars and trams on the move at once. Parked cars are scenery and stay. */
  private most = [CARS, TRAMS]; private calm = false;
  /** Fewer or more vehicles, at once. Those behind the car go first, then the farthest. New ones only ever arrive far off. */
  density(k: 'off' | 'light' | 'normal', car: Car) {
    this.most = k === 'off' ? [0, 0] : k === 'light' ? [22, 3] : [CARS, TRAMS]; this.calm = true; const score = (m: Mover) => { const a = (m.x - car.x) * car.fx + (m.z - car.z) * car.fz, D = Math.hypot(m.x - car.x, m.z - car.z); return (a < -6 ? 1e4 : 0) + D; };
    for (const t of [0, 1]) { const l = this.movers.map((m, i) => ({ m, i })).filter(o => o.m.live && (o.i < CARS ? 0 : 1) === t).sort((a, b) => score(b.m) - score(a.m)); for (const { m, i } of l.slice(0, Math.max(0, l.length - this.most[t]))) { m.live = false; this.bodies[i].x = 1e9; } }
  }
  update(dt: number, car: Car) {
    this.group.visible = this.enabled; if (!this.enabled) return; dt = Math.min(dt, .05); this.tick++; const me = this.me, jump = Math.hypot(car.x - me.x, car.z - me.z) > 12; me.x = car.x; me.y = car.y; me.z = car.z; me.h = car.h; this.bodies[TOTAL] = me;
    if (!this.movers.length) for (let i = 0; i < TOTAL; i++) { const m: Mover = { kind: 0, dir: 0, s: 0, lane: 0, v: 0, top: 10, x: 0, y: 0, z: 0, h: 0, p: 0, next: -1, col: new THREE.Color(), live: false, still: 0, room: 0, look: 0, run: 0, turn: 0, stop: 0, near: false }; this.movers.push(m); this.bodies[i] = { x: 1e9, y: 0, z: 1e9, h: 0, L: 1, W: 1 }; }
    const drop = (i: number) => { this.movers[i].live = false; this.bodies[i].x = 1e9; }; if (jump) this.movers.forEach((m, i) => { if (m.live && (Math.hypot(m.x - car.x, m.z - car.z) > FAR || overlap(this.bodies[i], me, 2))) drop(i); });
    this.wait -= dt; if (this.wait < 0 || jump) { this.wait = .1; if (jump) this.calm = false; const first = jump || (!this.calm && this.movers.every(m => !m.live)), n = [0, 0]; this.movers.forEach((m, i) => { if (m.live) n[i < CARS ? 0 : 1]++; }); this.movers.forEach((m, i) => { const D = Math.hypot(m.x - car.x, m.z - car.z), hid = D > 45 && (m.x - car.x) * car.fx + (m.z - car.z) * car.fz < 0; if (m.live && (D > FAR || m.still > 50 || (m.still > 25 && hid))) drop(i); const t = i < CARS ? 0 : 1; if (!m.live && n[t] < this.most[t]) { for (let k = 0; k < (first ? 8 : 1) && !m.live; k++) this.spawn(m, i, car, first ? 14 : 105); if (m.live) n[t]++; } }); }
    this.movers.forEach((m, i) => {
      if (!m.live) return; const K = KINDS[m.kind], len = this.len(m.dir, m.kind), left = len - m.s; if ((this.tick + i) % 3 === 0) m.room = this.look(m, i); else m.room = Math.max(0, m.room - m.v * dt); let room = m.room, top = m.top;
      if (m.next < 0) room = Math.min(room, left - K.len / 2 - .5); else if (left < 22) { const a = this.pose(m.kind, m.dir, len, m.lane).h, b = this.pose(m.kind, m.next, 0, 0).h; top = Math.min(top, Math.max(3.4, top * (1 - (1 - Math.cos(a - b)) * .75))); } if (m.next < 0 && left < K.len / 2 + 2) { drop(i); return; }
      const before = m.v, want = Math.min(top, room < .4 ? 0 : Math.sqrt(2 * 2.8 * room)); m.v = Math.max(0, m.v + Math.max(-7.5 * dt, Math.min((m.kind === 5 ? 1.2 : 2.3) * dt, want - m.v))); if (room < .4) m.v = Math.max(0, m.v - 10 * dt); m.still = m.v < .2 ? m.still + dt : 0; if (dt) m.stop = m.v < .15 || (m.v - before) / dt < -.9 ? 1 : Math.max(0, m.stop - dt * 5); if (m.v < .02) return;
      const was = { x: m.x, z: m.z, h: m.h, s: m.s, dir: m.dir, next: m.next, lane: m.lane, p: m.p }; m.s += m.v * dt; if (m.s >= len && m.next >= 0) { const l = this.nextLane(m); m.s -= len; m.dir = m.next; m.lane = l; m.next = this.pick(m.dir, m.kind); }
      const t = this.pose(m.kind, m.dir, m.s, m.lane), k = m.kind === 5 ? Math.min(1, dt * 9) : 1 - Math.exp(-dt * Math.min(5, .6 + m.v * .5)); m.x += Math.sin(t.h) * m.v * dt; m.z -= Math.cos(t.h) * m.v * dt; m.x += (t.x - m.x) * k; m.z += (t.z - m.z) * k; m.h += wrap(t.h - m.h) * k; m.p += (t.p - m.p) * k;
      const b = this.body(m), old = this.bodies[i]; for (let j = 0; j <= TOTAL; j++) { const o = this.bodies[j]; if (j === i || Math.abs(o.x - m.x) > 14 || Math.abs(o.z - m.z) > 14) continue; const g = overlap(b, o, .08, HIGH); if (g > .02 && g > overlap(old, o, .08, HIGH) + 1e-4) { Object.assign(m, was); m.v = 0; m.room = 0; return; } }
      m.y += (this.floor(m, t.y) - m.y) * Math.min(1, dt * 12); b.y = m.y; this.bodies[i] = b; const go = m.v * dt; m.run += go; if (go > .001) m.turn += (Math.max(-.6, Math.min(.6, Math.atan(this.models[m.look].base * wrap(m.h - was.h) / go))) - m.turn) * Math.min(1, dt * 6);
    });
    this.draw(car);
  }
  private W = new THREE.Matrix4(); private R = new THREE.Quaternion(); private U = new THREE.Euler(0, 0, 0, 'YXZ');
  /** Puts every vehicle in its mesh: full shape and turning wheels close by, light shape farther off. */
  private draw(car: Car) {
    const c = this.near3.map(() => 0), f = this.far3.map(() => 0), w = [0, 0], pick = (o: { x: number; z: number; near: boolean; look: number }, L: number) => { const D = Math.hypot(o.x - car.x, o.z - car.z) - L * 1.5; o.near = D < (o.near ? NEAR + 2 : NEAR - 6) && w[0] < WHEELS - 6 && w[1] < WHEELS - 6; };
    const put = (o: { look: number; near: boolean; col: THREE.Color }, at: THREE.Matrix4, run: number, turn: number, stop: number) => {
      const mesh = (o.near ? this.near3 : this.far3)[o.look], n = o.near ? c : f, j = n[o.look]++; if (j >= mesh.instanceMatrix.count) { n[o.look]--; return; } mesh.setMatrixAt(j, at); mesh.setColorAt(j, o.col); (mesh.geometry.attributes.brake as THREE.InstancedBufferAttribute).setX(j, stop); if (!o.near) return;
      for (const q of this.models[o.look].wheels) { const k = +q.heavy, l = q.x < 0; this.R.setFromEuler(this.U.set((l ? 1 : -1) * run / q.r, (l ? Math.PI : 0) - (q.steer ? turn : 0), 0, 'YXZ')); this.rims[k].setMatrixAt(w[k]++, this.W.compose(this.P.set(q.x, q.r, q.z), this.R, this.S.set(q.w, q.r, q.r)).premultiply(at)); }
    };
    for (let i = 0; i < TOTAL; i++) { const m = this.movers[i], K = KINDS[m.kind], seen = m.live && !(this.sight && overlap(this.sight, this.body(m), .3)), q = seen ? 1 : 0; this.P.set(m.x, m.y, m.z); this.Q.setFromEuler(this.E.set(m.p, -m.h, 0, 'YXZ')); this.M.compose(this.P, this.Q, this.S.set(1, 1, 1)); if (seen) { pick(m, K.len); put(m, this.M, m.run, m.turn, m.stop); } this.P.set(m.x, m.y + .05, m.z); this.shade.setMatrixAt(i, this.M.compose(this.P, this.Q, this.S.set((K.wid + .35) * q, q, (K.len + .3) * q))); }
    for (const p of this.parked) { pick(p, p.L); put(p, this.M.fromArray(p.m), 0, 0, 0); }
    const send = (o: THREE.InstancedMesh, n: number) => { o.count = n; for (const a of [o.instanceMatrix, o.instanceColor, o.geometry.attributes.brake as THREE.InstancedBufferAttribute]) if (a && n) { a.clearUpdateRanges(); a.addUpdateRange(0, n * a.itemSize); a.needsUpdate = true; } }; this.near3.forEach((o, i) => send(o, c[i])); this.far3.forEach((o, i) => send(o, f[i])); this.rims.forEach((o, i) => send(o, w[i])); this.shade.count = TOTAL + this.parked.length; this.shade.instanceMatrix.needsUpdate = true;
  }
  /** Moves the player. Touching another vehicle takes away the speed into it and pushes the car off along the contact; the two never overlap. */
  drive(car: Car, dt: number, input: Input) {
    const was = { x: car.x, y: car.y, z: car.z, h: car.h, s: car.s, edge: car.edge, side: car.side, pitch: car.pitch }, own = (): Body => ({ x: car.x, y: car.y, z: car.z, h: car.h, L: 4.1, W: 1.75 }), a = own(); car.update(dt, input); if (!this.enabled) return;
    const close = [...this.bodies.slice(0, TOTAL).map((o, i) => ({ o, m: this.movers[i] as Mover | null })), ...this.parked.map(o => ({ o: o as Body, m: null }))].filter(({ o }) => Math.abs(o.x - car.x) < 10 && Math.abs(o.z - car.z) < 10), deep = ({ o }: { o: Body }) => overlap(own(), o, .05) - overlap(a, o, .05);
    for (let k = 0; k < 4; k++) { let hit = false; for (const q of close) { const g = deep(q); if (g <= 1e-4) continue; const n = contact(own(), q.o, .05); if (!n) continue; hit = true; const ahead = q.m ? Math.sin(q.m.h) * n.x - Math.cos(q.m.h) * n.z : 0, hard = car.bump(n.x, n.z, q.m ? q.m.v * ahead : 0, dt, (q.o.z - car.z) * car.fx - (q.o.x - car.x) * car.fz); car.x -= n.x * (g + .002); car.z -= n.z * (g + .002); if (q.m && ahead > .7 && q.m.kind < 5 && hard > .5) q.m.v += hard * (q.m.kind === 2 ? .08 : .3); } if (!hit) return; }
    if (close.some(q => deep(q) > 1e-4)) { Object.assign(car, was); car.v = 0; }
  }
}
