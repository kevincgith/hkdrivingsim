/** Pedestrians on the pavements, following lines set back from the real kerbs. Some walk in twos and threes, some stand near a street corner. How many there are, and what they look like, is made up. */
import * as THREE from 'three'; import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'; import { softShadow } from '../m2-city/textures'; import type { RoadMap } from '../m1-data/graph'; import type { Heights } from '../m1-data/height';
export type Crowd = 'off' | 'few' | 'normal' | 'many';
const N = 190, FAR = 120, NEW = 75, MOST: Record<Crowd, [number, number]> = { off: [0, 1], few: [42, 16], normal: [100, 9], many: [N, 6] }; // the most at once, and the metres of pavement for each
const TOP = [0xf2f1ec, 0xe4e6e8, 0x22252a, 0x2c3038, 0x3a4a63, 0x5b7186, 0x8a9399, 0x6d7564, 0xb3a68f, 0x7a3b3a, 0xc9b9a6, 0x4f6b5e, 0xa9bccb, 0xd8c4c4], LEG = [0x23262c, 0x2f3a4d, 0x3b4a60, 0x57534c, 0x75716a, 0x1b1c1f, 0x8d8573], HAIR = [0x17130f, 0x17130f, 0x1e1712, 0x2b1d14, 0x3d2a1c, 0x8d8a86], SKIN = [0xf0c8a8, 0xe6b896, 0xeccdb0, 0xdcaa84, 0xf0c8a8, 0xb98560], BAG = [0x1d2024, 0x3b3f45, 0x51443a, 0x33465c, 0x8b8f92];
interface Person { l: Float32Array; i: number; t: number; d: number; v: number; x: number; y: number; z: number; h: number; step: number; on: boolean; seen: boolean; late: number; stand: number; side: number; turn: number; size: number; wide: number; top: THREE.Color; leg: THREE.Color; shin: THREE.Color; sleeve: THREE.Color; skin: THREE.Color; hair: THREE.Color; long: boolean; skirt: boolean; bag: THREE.Color | null; phone: boolean }
const any = <T,>(l: T[]) => l[Math.floor(Math.random() * l.length)], lin = (l: number[]) => l.map(c => new THREE.Color(c)), wrap = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));
const TOPS = lin(TOP), LEGS = lin(LEG), HAIRS = lin(HAIR), SKINS = lin(SKIN), BAGS = lin(BAG);
const paint = (g: THREE.BufferGeometry, c = 0xffffff) => { g = g.index ? g.toNonIndexed() : g; g.deleteAttribute('uv'); const k = new THREE.Color(c), a = new Float32Array(g.attributes.position.count * 3); for (let i = 0; i < a.length; i += 3) k.toArray(a, i); g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g; };
/** A round body from rings of [radius, height], flattened front to back. */
const turned = (r: [number, number][], n: number, deep: number) => paint(new THREE.LatheGeometry(r.map(q => new THREE.Vector2(...q)), n).scale(1, 1, deep));
/** Darkens a shape towards chosen heights, as cloth does in its own shade. */
const shaded = (g: THREE.BufferGeometry, f: (y: number, x: number, z: number) => number) => { const p = g.attributes.position, c = g.attributes.color; for (let i = 0; i < p.count; i++) { const k = f(p.getY(i), p.getX(i), p.getZ(i)); c.setXYZ(i, c.getX(i) * k, c.getY(i) * k, c.getZ(i) * k); } return g; };
const spot = (r: number, sx: number, sy: number, sz: number, x: number, y: number, z: number, c: number) => paint(new THREE.SphereGeometry(r, 7, 5).scale(sx, sy, sz).translate(x, y, z), c);
const limb = (a: number, b: number, len: number) => new THREE.CylinderGeometry(a, b, len, 7, 1, true).translate(0, -len / 2, 0), ball = (r: number, y: number) => new THREE.SphereGeometry(r, 7, 5).translate(0, y, 0);
/** Lengths in metres for a person 1.72 m tall. */
const HIP = .89, THIGH = .43, NECK = 1.355, UPPER = .29;
const enum Part { body, hips, head, cap, long, skirt, bag, thigh, shin, upper, fore, hand, shade }
function shapes(): THREE.BufferGeometry[] {
  return [
    mergeGeometries([shaded(turned([[.168, .87], [.166, .9], [.158, .97], [.15, 1.05], [.164, 1.18], [.184, 1.3], [.186, 1.35], [.172, 1.395], [.128, 1.435], [.066, 1.462]], 18, .62), (y, x) => (y < .885 ? .72 : .84 + .16 * Math.min(1, (y - .87) / .35)) * (1 - .14 * Math.max(0, Math.abs(x) / .18 - .7))), paint(new THREE.TorusGeometry(.058, .011, 5, 14).rotateX(Math.PI / 2 - .25).scale(1, 1, .95).translate(0, 1.458, -.002), 0xd2d2d2)]), turned([[.02, .775], [.11, .785], [.152, .84], [.15, .92], [.12, .97]], 14, .62),
    mergeGeometries([paint(new THREE.SphereGeometry(.1, 10, 8).scale(.86, 1.18, 1).translate(0, 1.6, 0)), paint(new THREE.CylinderGeometry(.048, .055, .14, 7, 1, true).translate(0, 1.47, .008)), spot(.017, .8, 1.35, 1, 0, 1.588, -.1, 0xf4ece8),
      ...[-1, 1].flatMap(s => [spot(.0125, 1.25, .62, .5, s * .034, 1.615, -.094, 0x2a211d), spot(.016, 1.25, .22, .5, s * .035, 1.638, -.093, 0x4a3a32), spot(.024, .4, 1.2, .8, s * .086, 1.595, .004, 0xf0dcd4)]), spot(.021, 1.1, .3, .5, 0, 1.543, -.09, 0xc07a70), spot(.046, 1, .55, .8, 0, 1.513, -.043, 0xfaf4f2)]),
    paint(new THREE.SphereGeometry(.104, 12, 7, 0, 6.3, 0, 1.55).scale(.93, 1.21, 1.1).rotateX(.46).translate(0, 1.612, .012)),
    paint(new THREE.SphereGeometry(.105, 8, 7).scale(.98, 1.75, .62).translate(0, 1.53, .055)),
    turned([[.15, .98], [.19, .84], [.225, .56]], 11, .8),
    paint(new THREE.BoxGeometry(.27, .38, .13, 1, 1, 1).translate(0, 1.2, .18)),
    shaded(mergeGeometries([paint(limb(.08, .057, THIGH)), paint(ball(.076, -.02))]), y => .86 + .14 * Math.min(1, -y / .3)),
    mergeGeometries([paint(ball(.056, 0)), paint(limb(.056, .04, .4)), spot(.05, .88, .8, 1.35, 0, -.415, -.012, 0x55555a), spot(.05, .92, .58, 1.75, 0, -.425, -.085, 0x55555a), paint(new THREE.CylinderGeometry(.05, .05, .018, 12).scale(.95, 1, 2.45).translate(0, -.451, -.05), 0xb9b6b0)]),
    shaded(mergeGeometries([paint(new THREE.SphereGeometry(.055, 10, 7).scale(.92, 1, .95).translate(0, -.012, 0)), paint(limb(.055, .044, UPPER))]), y => 1 - .12 * Math.min(1, -Math.min(0, y) / UPPER)),
    mergeGeometries([paint(ball(.041, 0)), paint(limb(.04, .031, .24))]), paint(new THREE.SphereGeometry(.042, 6, 5).scale(.7, 1.35, 1).translate(0, -.275, 0)),
    new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2),
  ];
}
export class People {
  group = new THREE.Group(); all: Person[]; private lines: Float32Array[] = []; private parts: THREE.InstancedMesh[]; private n: number[]; private M = new THREE.Matrix4(); private Q = new THREE.Quaternion(); private E = new THREE.Euler(0, 0, 0, 'YXZ'); private P = new THREE.Vector3(); private S = new THREE.Vector3(); private D = new THREE.Vector3(); private wait = 0; private tick = 0; private most = MOST.few; private fresh = true; private cx = 1e9; private cz = 1e9;
  constructor(private level: Heights, private map: RoadMap) {
    const m = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }), flat = new THREE.MeshBasicMaterial({ map: softShadow(), transparent: true, opacity: .8, depthWrite: false });
    this.parts = shapes().map((g, k) => { const two = k >= Part.thigh && k <= Part.hand, o = new THREE.InstancedMesh(g, k === Part.shade ? flat : m, two ? N * 2 : N); o.frustumCulled = false; o.count = 0; o.setColorAt(0, new THREE.Color(1, 1, 1)); o.instanceMatrix.setUsage(THREE.DynamicDrawUsage); this.group.add(o); return o; }); this.n = this.parts.map(() => 0);
    this.all = Array.from({ length: N }, (_, i) => this.dress({ l: new Float32Array(), i: 1, t: 0, d: 1, v: 1, x: 1e9, y: 0, z: 1e9, h: 0, step: i, on: false, seen: false, late: 0, stand: 0, side: 0, turn: 0 } as Person));
  }
  /** A new look for everyone who arrives. */
  private dress(p: Person) {
    const r = Math.random, woman = r() < .5, warm = r() < .45, short = r() < .28; p.size = (woman ? .9 : .955) + r() * .1; p.wide = .9 + r() * r() * .36; p.top = any(TOPS); p.skin = any(SKINS); p.hair = any(HAIRS); p.long = woman && r() < .62; p.skirt = woman && r() < .26; p.leg = p.skirt ? any(TOPS) : any(LEGS); p.shin = p.skirt || short ? p.skin : p.leg; p.sleeve = warm ? p.top : p.skin; p.bag = r() < .3 ? any(BAGS) : null; p.phone = r() < .5; return p;
  }
  get live() { return this.all.reduce((s, p) => s + (p.on ? 1 : 0), 0); }
  /** Fewer or more people, at once. Those out of sight go first, then the farthest. New ones only ever arrive far off or out of sight. */
  density(k: Crowd) { this.most = MOST[k]; const l = this.all.filter(p => p.on).sort((a, b) => (a.seen === b.seen ? Math.hypot(b.x - this.cx, b.z - this.cz) - Math.hypot(a.x - this.cx, a.z - this.cz) : a.seen ? 1 : -1)); for (const p of l.slice(0, Math.max(0, l.length - this.most[0]))) p.on = false; }
  /** Walking lines of the squares now loaded. */
  paths(l: Float32Array[]) { this.lines = l; this.nx = 1e9; for (const p of this.all) if (p.on && !l.includes(p.l)) p.on = false; }
  /** Stretches of pavement near the car, with their running total length, so long streets get more people than small islands. `corner` marks those beside a junction. */
  private near: { l: Float32Array; i: number; to: number; corner: boolean }[] = []; private nx = 1e9; private nz = 1e9;
  private gather(x: number, z: number) { this.nx = x; this.nz = z; this.near = []; const M = this.map; let to = 0; for (const l of this.lines) { let whole = 0; for (let i = 2; i < l.length; i += 2) whole += Math.hypot(l[i] - l[i - 2], l[i + 1] - l[i - 1]); if (whole < 40) continue; for (let i = 1; i < l.length / 2; i++) { const a = l[i * 2 - 2], b = l[i * 2 - 1], c = l[i * 2], d = l[i * 2 + 1]; if (Math.hypot((a + c) / 2 - x, (b + d) / 2 - z) > FAR) continue; const q = M.near((a + c) / 2, (b + d) / 2, 16)[0], e = q && M.edges[q.e]; if (e && ((e.sp ?? 0) >= 70 || e.rt)) continue; to += Math.hypot(c - a, d - b); this.near.push({ l, i, to, corner: !!e && ((q.s < 16 && M.at[e.a].length > 2) || (q.s > e.len - 16 && M.at[e.b].length > 2)) }); } } }
  private put(p: Person, x: number, z: number, room: number) {
    const L = this.near, all = L[L.length - 1]?.to; if (!all) return 0;
    for (let k = 0; k < 6; k++) {
      const r = Math.random() * all; let lo = 0, hi = L.length - 1; while (lo < hi) { const m = (lo + hi) >> 1; if (L[m].to < r) lo = m + 1; else hi = m; } const { l, i, corner } = L[lo], t = Math.random(), a = l[i * 2 - 2] + (l[i * 2] - l[i * 2 - 2]) * t, b = l[i * 2 - 1] + (l[i * 2 + 1] - l[i * 2 - 1]) * t, D = Math.hypot(a - x, b - z); if (D > FAR || D < (this.fresh ? 8 : this.sees(a, b) ? NEW : 32)) continue; if (this.all.some(o => o.on && (o.x - a) ** 2 + (o.z - b) ** 2 < 3.2)) continue; // nobody appears on top of someone else
      const len = Math.hypot(l[i * 2] - l[i * 2 - 2], l[i * 2 + 1] - l[i * 2 - 1]) || 1, stand = Math.random() < (corner ? .45 : .05) ? 12 + Math.random() * 50 : 0, group = Math.random() < .3 && room > 1 ? (Math.random() < .25 && room > 2 ? 3 : 2) : 1, v = .85 + Math.random() * (group > 1 ? .3 : .65), d = Math.random() < .5 ? 1 : -1, q = stand ? this.map.near(a, b, 16)[0] : undefined, face = q ? Math.atan2(q.x - a, -(q.z - b)) : Math.random() * 6.28;
      let n = 0; for (const o of [p, ...this.all.filter(o => !o.on && o !== p).slice(0, group - 1)]) { this.dress(o); Object.assign(o, { l, i, t: Math.max(0, Math.min(1, t + (n === 2 ? .85 : n * .12) / len)), d, v, stand, side: group > 1 ? [-.33, .33, 0][n] : (Math.random() - .5) * .7, turn: stand ? face + (group > 1 ? [.7, -.8, 0][n] : (Math.random() - .5) * .9) : 0, x: a, z: b, y: this.level.at(a, b) + .13, on: true, seen: false, late: 0, step: Math.random() * 6 }); o.h = stand ? o.turn : Math.atan2((l[i * 2] - l[i * 2 - 2]) * d, -(l[i * 2 + 1] - l[i * 2 - 1]) * d); n++; } return n;
    } return 0;
  }
  /** The camera's place, its level direction and how wide it sees. */
  private eye = { x: 0, z: 0, fx: 0, fz: -1, wide: 1 };
  private sees(x: number, z: number, extra = 3) { const e = this.eye, u = x - e.x, w = z - e.z, a = u * e.fx + w * e.fz; return a > -extra && Math.abs(w * e.fx - u * e.fz) < Math.max(0, a) * e.wide + extra; }
  /** People out of the picture only move along now and then. Those just behind the camera are drawn too, for the mirrors. */
  update(dt: number, x: number, z: number, cam: THREE.PerspectiveCamera, car?: { h: number; v: number }) {
    this.car = car ? { x, z, fx: Math.sin(car.h), fz: -Math.cos(car.h), v: car.v } : null;
    const f = this.D.set(0, 0, -1).applyQuaternion(cam.quaternion), fl = Math.hypot(f.x, f.z) || 1; this.eye = { x: cam.position.x, z: cam.position.z, fx: f.x / fl, fz: f.z / fl, wide: Math.tan(cam.fov * Math.PI / 360) * cam.aspect }; this.tick++;
    if (Math.hypot(x - this.cx, z - this.cz) > 40) this.fresh = true; this.cx = x; this.cz = z; this.wait -= dt; if (this.wait < 0) { this.wait = .25; if (Math.hypot(x - this.nx, z - this.nz) > 25) this.gather(x, z); let room = Math.min(this.most[0], Math.round((this.near[this.near.length - 1]?.to ?? 0) / this.most[1])) - this.live; const full = room; for (const p of this.all) { if (room <= 0) break; if (!p.on) room -= this.put(p, x, z, room); } if (this.near.length && (full <= 0 || room < full)) this.fresh = false; }
    this.n.fill(0); for (let k = 0; k < N; k++) {
      const p = this.all[k]; if (!p.on) continue; const D = Math.hypot(p.x - x, p.z - z); if (D > FAR + 15) { p.on = false; continue; } p.seen = this.sees(p.x, p.z); const back = !p.seen && Math.hypot(p.x - this.eye.x, p.z - this.eye.z) < 32; if (!p.seen && !back && (this.tick + k) % 10) { p.late += dt; continue; }
      this.walk(p, dt + p.late); p.late = 0; if ((p.seen || back) && !isNaN(p.y)) this.draw(p, D < 60);
    }
    this.parts.forEach((o, i) => { o.count = this.n[i]; for (const a of [o.instanceMatrix, o.instanceColor!]) { a.clearUpdateRanges(); a.addUpdateRange(0, o.count * a.itemSize); a.needsUpdate = true; } });
  }
  private car: { x: number; z: number; fx: number; fz: number; v: number } | null = null;
  /** People step out of the way of the car, sooner when it comes fast, and wait until it has gone. */
  private dodge(p: Person, dt: number): boolean {
    const c = this.car; if (!c) return false; const dx = p.x - c.x, dz = p.z - c.z, a = dx * c.fx + dz * c.fz, s = dz * c.fx - dx * c.fz, way = Math.sign(c.v) || 1, ahead = 2.7 + Math.min(14, Math.abs(c.v) * 1.3); if (a * way > ahead || a * way < -2.7 || Math.abs(s) > 1.75) return false;
    const g = (s < 0 ? -1 : 1) * Math.min(1.8 - Math.abs(s), dt * (Math.abs(a) < 2.8 ? 9 : 3.6)); p.x -= c.fz * g; p.z += c.fx * g; p.step += dt * 9; const y = this.level.at(p.x, p.z); if (!isNaN(y)) p.y = y + .13; return true;
  }
  private walk(p: Person, dt: number) {
    if (this.dodge(p, dt)) return;
    const l = p.l; if (p.stand > 0) { p.stand -= dt; p.step += dt * .8; } const go = p.stand > 0 ? 0 : p.v; let ax = l[p.i * 2 - 2], az = l[p.i * 2 - 1], bx = l[p.i * 2], bz = l[p.i * 2 + 1], L = Math.hypot(bx - ax, bz - az) || .01; p.t += p.d * go * dt / L;
    if (p.t > 1 || p.t < 0) { const j = p.i + p.d; if (j < 1 || j >= l.length / 2) { p.d = -p.d; p.t = Math.max(0, Math.min(1, p.t)); } else { p.i = j; p.t = p.d > 0 ? 0 : 1; ax = l[j * 2 - 2]; az = l[j * 2 - 1]; bx = l[j * 2]; bz = l[j * 2 + 1]; L = Math.hypot(bx - ax, bz - az) || .01; } }
    const ux = (bx - ax) / L, uz = (bz - az) / L, tx = ax + (bx - ax) * p.t - uz * p.side, tz = az + (bz - az) * p.t + ux * p.side, e = Math.hypot(tx - p.x, tz - p.z) > 3 ? 1 : Math.min(1, dt * 5); p.x += (tx - p.x) * e; p.z += (tz - p.z) * e; const g = this.level.at(p.x, p.z); if (!isNaN(g)) p.y = g + .13;
    p.h += wrap((p.stand > 0 ? p.turn : Math.atan2(ux * p.d, -uz * p.d)) - p.h) * Math.min(1, dt * 4); if (go) p.step += dt * go * 4.5 / p.size;
  }
  private set(k: Part, x: number, y: number, z: number, tilt: number, h: number, w: number, s: number, c: THREE.Color) { const o = this.parts[k], j = this.n[k]++; this.Q.setFromEuler(this.E.set(tilt, -h, 0, 'YXZ')); o.setMatrixAt(j, this.M.compose(this.P.set(x, y, z), this.Q, this.S.set(w, s, w))); o.setColorAt(j, c); }
  private draw(p: Person, fine: boolean) {
    const s = p.size, w = s * p.wide, c = Math.cos(p.h), q = Math.sin(p.h), idle = p.stand > 0, sway = idle ? Math.sin(p.step) * .012 : 0, y = p.y + (idle ? 0 : Math.abs(Math.cos(p.step)) * .025 - .012), x = p.x + c * sway, z = p.z + q * sway, lean = idle ? 0 : -.03, limbs = Math.sqrt(p.wide) * s;
    this.set(Part.body, x, y, z, lean, p.h, w, s, p.top); this.set(Part.hips, x, y, z, 0, p.h, w, s, p.leg); this.set(Part.head, x, y, z, lean, p.h, s, s, p.skin); this.set(Part.cap, x, y, z, lean, p.h, s, s, p.hair); if (p.long) this.set(Part.long, x, y, z, lean, p.h, s, s, p.hair); if (p.skirt) this.set(Part.skirt, x, y, z, 0, p.h, w, s, p.leg); if (p.bag) this.set(Part.bag, x, y, z, lean, p.h, s, s, p.bag);
    if (fine) { this.set(Part.shade, p.x, p.y + .03, p.z, 0, p.h, 1, 1, p.top); this.parts[Part.shade].setMatrixAt(this.n[Part.shade] - 1, this.M.compose(this.P.set(p.x, p.y + .03, p.z), this.Q, this.S.set(.75 * w, 1, .8 * w))); }
    const pace = idle ? 0 : Math.min(1.15, p.v / 1.2);
    for (const e of [-1, 1]) {
      const ph = p.step + (e > 0 ? Math.PI : 0), a = Math.sin(ph) * .42 * pace, bend = idle ? 0 : (.08 + Math.max(0, Math.cos(ph)) * .85) * pace, o = e * .076 * w, hx = x + c * o, hz = z + q * o, hy = y + HIP * s; if (!p.skirt || pace) this.set(Part.thigh, hx, hy, hz, a, p.h, limbs, s, p.skirt ? p.skin : p.leg); const f = Math.sin(a) * THIGH * s; this.set(Part.shin, hx + q * f, hy - Math.cos(a) * THIGH * s, hz - c * f, a - bend, p.h, limbs, s, p.shin);
      const up = idle && p.phone && e > 0, b = up ? .35 : idle ? .04 : -Math.sin(ph) * .4 * pace, k = up ? 1.75 : idle ? .16 : .3 + Math.max(0, -Math.sin(ph)) * .25, m = e * .173 * w, sx = x + c * m, sz = z + q * m, sy = y + NECK * s, g = Math.sin(b) * UPPER * s; this.set(Part.upper, sx, sy, sz, b, p.h, limbs, s, p.top); for (const [part, col] of [[Part.fore, p.sleeve], [Part.hand, p.skin]] as const) this.set(part, sx + q * g, sy - Math.cos(b) * UPPER * s, sz - c * g, b + k, p.h, limbs, s, col);
    }
  }
}
