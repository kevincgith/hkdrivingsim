/** One smooth car skin, described by profile curves, then cut into panels, glass, lamps and openings. Front is -z, right is +x. Only the right half is worked out; the left is its mirror. */
import * as THREE from 'three';
export type Fn = (x: number, y: number, z: number) => number;
/** Round corner between two limits, k wide. Smooth to the second derivative, so reflections do not show the join. */
export const smax = (a: number, b: number, k: number) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.max(a, b) + h * h * h * k / 6; };
const smin = (a: number, b: number, k: number) => -smax(-a, -b, k), step = (t: number) => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }, bump = (t: number) => Math.exp(-t * t);
/** Natural cubic curve through points [at, value]. Straight beyond the ends. */
export function curve(pts: number[][]) {
  const n = pts.length, X = pts.map(p => p[0]), Y = pts.map(p => p[1]), m = new Array(n).fill(0), c = new Array(n).fill(0), d = new Array(n).fill(0);
  for (let i = 1; i < n - 1; i++) { const a = X[i] - X[i - 1], b = X[i + 1] - X[i], q = 2 * (a + b) - a * c[i - 1]; c[i] = b / q; d[i] = (6 * ((Y[i + 1] - Y[i]) / b - (Y[i] - Y[i - 1]) / a) - a * d[i - 1]) / q; } for (let i = n - 2; i > 0; i--) m[i] = d[i] - c[i] * m[i + 1];
  const s0 = (Y[1] - Y[0]) / (X[1] - X[0]) - (X[1] - X[0]) * m[1] / 6, s1 = (Y[n - 1] - Y[n - 2]) / (X[n - 1] - X[n - 2]) + (X[n - 1] - X[n - 2]) * m[n - 2] / 6;
  return (x: number) => { if (x <= X[0]) return Y[0] + s0 * (x - X[0]); if (x >= X[n - 1]) return Y[n - 1] + s1 * (x - X[n - 1]); let i = 1; while (X[i] < x) i++; const w = X[i] - X[i - 1], a = (X[i] - x) / w, b = 1 - a; return a * Y[i - 1] + b * Y[i] + ((a * a * a - a) * m[i - 1] + (b * b * b - b) * m[i]) * w * w / 6; };
}
/** Where f crosses from negative at a to positive at b. */
export function cross(f: (t: number) => number, a: number, b: number) { let u = f(a), v = f(b); if (!(u < 0)) return a; if (!(v > 0)) return b; for (let i = 0, was = 0; i < 40 && b - a > 1e-6; i++) { const m = i % 6 === 5 ? (a + b) / 2 : a + (b - a) * u / (u - v), w = f(m); if (Math.abs(w) < 1e-7) return m; if (w < 0) { a = m; u = w; if (was < 0) v /= 2; was = -1; } else { b = m; v = w; if (was > 0) u /= 2; was = 1; } } return (a + b) / 2; }
/** Signed distance to a convex outline with rounded corners: negative inside. */
export function outline(pts: number[][], k: number) {
  let area = 0; pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length]; area += p[0] * q[1] - q[0] * p[1]; }); const g = Math.sign(area), H = pts.map((p, i) => { const q = pts[(i + 1) % pts.length], dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy); return [dy / l * g, -dx / l * g, (dy * p[0] - dx * p[1]) / l * g]; });
  return (a: number, b: number) => { let d = -9; for (const h of H) d = smax(d, h[0] * a + h[1] * b - h[2], k); return d; };
}
export const AXLES = [-1.3, 1.3], ARCH = .366;
const plan = curve([[-2.1, .815], [-1.7, .862], [-1.2, .884], [-.4, .888], [.5, .891], [1.2, .889], [1.7, .868], [2.1, .815]]), sect = curve([[.17, -.085], [.3, -.036], [.45, -.01], [.6, 0], [.72, -.003], [.85, -.018], [1, -.05]]);
const top = curve([[-2.15, .765], [-1.95, .822], [-1.6, .898], [-1.2, .955], [-.9, .985], [-.5, .994], [.5, 1.005], [1.3, 1.02], [2, 1.0]]), nose = curve([[.17, -2.0], [.28, -2.065], [.42, -2.1], [.56, -2.105], [.7, -2.085], [.8, -2.045], [.92, -1.92]]), tail = curve([[.17, 1.97], [.3, 2.045], [.46, 2.085], [.6, 2.08], [.7, 2.05], [.85, 2.035], [1, 1.995], [1.12, 1.93]]);
const roof = curve([[-.7, 1.33], [-.1, 1.428], [.3, 1.46], [.8, 1.457], [1.3, 1.428], [1.8, 1.37]]), glassW = curve([[-1.2, .79], [-.3, .812], [.5, .817], [1.2, .8], [1.9, .742]]);
/** Height of the crease along the flank. */
export const crease = (z: number) => .812 + .018 * z;
/** Negative inside the car body, zero on its skin. */
export const body: Fn = (x, y, z) => {
  x = Math.abs(x); const px = x / .85, p2 = px * px, p6 = p2 * p2 * p2; let w = plan(z) + sect(y); w += .012 * (1 - step((y - crease(z) + .016) / .032)) - .008; w -= .013 * bump((y - .43) / .085) * step((.95 - Math.abs(z - .02)) / .22);
  for (const a of AXLES) { const d = Math.hypot(z - a, y - .33); if (d < .52) w += .017 * step((.52 - d) / .12); }
  const hood = step((-.9 - z) / .15), side = x - w, lid = y - (top(z) - .042 * p2 * hood + .010 * step((x - .40 - .06 * (z + 1.5)) / .2) * hood); let a = smax(side, lid * .97, .15);
  a = smax(a, nose(y) + .075 * p2 + .15 * p6 - z, .2); a = smax(a, z - tail(y) + .045 * p2 + .1 * p6, .17); a = smax(a, .17 - y, .05); if (y < .78) return a;
  const t = y - .95, g = x - (glassW(z) - .33 * t - .16 * t * t); let b = smax(g, y - roof(z) + .03 * p2, .15); b = smax(b, (-.99 + 1.84 * t + .17 * p2 + .1 * p6 - z) * .474, .13); b = smax(smax(b, (z - 1.965 + .5 * t + .55 * t * t + .1 * p2) * .84, .14), .9 - y, .08); return smin(a, b, .055);
};
export function normal(x: number, y: number, z: number, f: Fn = body): [number, number, number] { const e = 4e-4, a = f(x + e, y, z) - f(x - e, y, z), b = f(x, y + e, z) - f(x, y - e, z), c = f(x, y, z + e) - f(x, y, z - e), l = Math.hypot(a, b, c) || 1; return [x < 1e-6 ? 0 : a / l, b / l, c / l]; }
/** How far out the flank is at a height and distance along the car. */
export function flank(y: number, z: number) { let a = .3, b = 1.1; for (let i = 0; i < 24; i++) { const m = (a + b) / 2; if (body(m, y, z) < 0) a = m; else b = m; } return a; }
/** Height of the skin above a point, looking down. */
export function above(x: number, z: number) { let a = .5, b = 1.7; for (let i = 0; i < 24; i++) { const m = (a + b) / 2; if (body(x, m, z) < 0) a = m; else b = m; } return a; }
/** Where the skin is at a height and width, from the front (-1) or the back (1). */
export function end(x: number, y: number, s: number) { let a = 0, b = 2.5; for (let i = 0; i < 24; i++) { const m = (a + b) / 2; if (body(x, y, m * s) < 0) a = m; else b = m; } return a * s; }
export type Rim = [number, number][];
/** Triangles of the right half. Cutting along any curve keeps the pieces exactly touching. */
export class Skin {
  p: number[] = []; all: number[] = []; private seen = new Map<number, Float64Array>();
  private joins = new Map<number, number>();
  /** Without `grid` this is the player's car, with one row along its crease. With it, any shape: `q` are the angles around the middle line (0 is up), which runs at height `y` between z = -mid and mid, and `at` are the stops along it, each a z and how far out it reaches (1 at the sides, 0 in the middle of an end). */
  constructor(rows: number, cols: number, private inset = 0, private f: Fn = body, grid?: { y: number; mid: number; q: number[]; at: [number, number][] }) {
    if (grid) { const { y: Y, mid, q: Q, at } = grid; rows = Q.length - 1; cols = at.length - 1; for (const [zt, k] of at) { const oz = Math.max(-mid, Math.min(mid, zt)); Q.forEach((q, j) => { const sx = Math.sin(q), sy = Math.cos(q), cast = (x: number, y: number, z: number) => { let b = 1; const g = (t: number) => f(x * t, Y + y * t, oz + z * t); while (g(b) < 0) b *= 1.5; return cross(g, 0, b); }; const R = cast(sx, sy, 0), dx = sx * R * k, dy = sy * R * k, dz = zt - oz, t = cast(dx, dy, dz); this.p.push(j === 0 || j === rows || k === 0 ? 0 : dx * t, Y + dy * t, oz + dz * t); }); } this.link(rows, cols); return; }
    // One row follows the crease, with a close neighbour on each side, so that it shades cleanly.
    const up = Math.round(rows * .34);
    const Y = .62, Z = 1.5, c0 = Math.round(cols * .25), add = (x: number, y: number, z: number) => { this.p.push(x, y, z); };
    for (let i = 0; i <= cols; i++) { const e = i < c0 ? -(1 - i / c0) : i > cols - c0 ? (i - cols + c0) / c0 : 0, tilt = e * Math.PI / 2, oz = e < 0 ? -Z : e > 0 ? Z : -Z + 2 * Z * (i - c0) / (cols - 2 * c0), ct = Math.cos(tilt), st = Math.sin(tilt);
      for (let j = 0; j <= rows; j++) { const qc = Math.atan2(.87, crease(Math.max(-1.9, Math.min(1.9, oz + st * .6))) - Y), k0 = j - up, q = k0 === 0 ? qc : k0 < 0 ? (qc - .02) * j / (up - 1) : qc + .02 + (Math.PI - qc - .02) * (k0 - 1) / (rows - up - 1), dx = Math.sin(q) * ct, dy = Math.cos(q) * ct; let a = .02, b = 1.9; for (let k = 0; k < 24; k++) { const m = (a + b) / 2; if (body(dx * m, Y + dy * m, oz + st * m) < 0) a = m; else b = m; } a -= inset; add(j === 0 || j === rows ? 0 : dx * a, Y + dy * a, oz + st * a); } }
    this.link(rows, cols);
  }
  private link(rows: number, cols: number) {
    const W = rows + 1; for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) { const a = i * W + j, b = a + 1, c = a + W, d = c + 1; if (i < cols - 1) this.all.push(b, c, d); if (i > 0) this.all.push(a, c, b); }
  }
  /** Splits long edges where a shape will be cut or the surface bends sharply, and lays the new points on the skin. */
  refine(want: (x: number, y: number, z: number) => number, passes = 3) {
    const P = this.p; for (let n = 0; n < passes; n++) {
      const mid = new Map<number, number>(), size: number[] = [], len = (i: number) => (size[i] ??= want(P[i * 3], P[i * 3 + 1], P[i * 3 + 2])), cut = (a: number, b: number) => { const k = a < b ? a * 1048576 + b : b * 1048576 + a, o = mid.get(k); if (o !== undefined) return o; const l = Math.hypot(P[a * 3] - P[b * 3], P[a * 3 + 1] - P[b * 3 + 1], P[a * 3 + 2] - P[b * 3 + 2]); let r = -1; if (l > Math.min(len(a), len(b)) * 1.4) { let x = (P[a * 3] + P[b * 3]) / 2, y = (P[a * 3 + 1] + P[b * 3 + 1]) / 2, z = (P[a * 3 + 2] + P[b * 3 + 2]) / 2; const seam = x < 1e-6; for (let q = 0; q < 2; q++) { const f = this.f(x, y, z) + this.inset, g = normal(x, y, z, this.f); x -= g[0] * f; y -= g[1] * f; z -= g[2] * f; } r = P.length / 3; P.push(seam ? 0 : x, y, z); } mid.set(k, r); return r; };
      const T: number[] = [], A = this.all; for (let i = 0; i < A.length; i += 3) { let a = A[i], b = A[i + 1], c = A[i + 2], ab = cut(a, b), bc = cut(b, c), ca = cut(c, a); const k = +(ab >= 0) + +(bc >= 0) + +(ca >= 0); if (!k) { T.push(a, b, c); continue; } if (k === 3) { T.push(a, ab, ca, ab, b, bc, ca, bc, c, ab, bc, ca); continue; }
        while (k === 1 ? ab < 0 : ca >= 0) { [a, b, c] = [b, c, a]; [ab, bc, ca] = [bc, ca, ab]; } if (k === 1) T.push(a, ab, c, ab, b, c); else T.push(ab, b, bc, a, ab, bc, a, bc, c); }
      if (T.length === A.length) break; this.all = T;
    }
  }
  /** Splits triangles along f = 0. Returns those inside, those outside, and the edges between them. */
  cut(tri: number[], f: Fn): [number[], number[], Rim] {
    const P = this.p, val = new Map<number, number>(), v = (i: number) => { let q = val.get(i); if (q === undefined) { q = f(P[i * 3], P[i * 3 + 1], P[i * 3 + 2]); if (Math.abs(q) < 2e-5) q = 2e-5; val.set(i, q); } return q; }, at = new Map<number, number>(), inn: number[] = [], out: number[] = [], rim: Rim = [];
    const x = (a: number, b: number) => { const k = a < b ? a * 1048576 + b : b * 1048576 + a; let o = at.get(k); if (o === undefined) { const t = v(a) / (v(a) - v(b)); o = P.length / 3; for (let q = 0; q < 3; q++) P.push(P[a * 3 + q] + (P[b * 3 + q] - P[a * 3 + q]) * t); at.set(k, o); val.set(o, 2e-5); if (!this.joins.has(k)) this.joins.set(k, o); } return o; };
    for (let i = 0; i < tri.length; i += 3) { let a = tri[i], b = tri[i + 1], c = tri[i + 2]; const n = +(v(a) < 0) + +(v(b) < 0) + +(v(c) < 0); if (n === 3) { inn.push(a, b, c); continue; } if (!n) { out.push(a, b, c); continue; } const odd = n === 1; while (v(a) < 0 !== odd) [a, b, c] = [b, c, a]; const ab = x(a, b), ca = x(c, a), one = odd ? inn : out, two = odd ? out : inn; one.push(a, ab, ca); two.push(ab, b, c, ab, c, ca); rim.push(odd ? [ab, ca] : [ca, ab]); }
    return [inn, out, rim];
  }
  /** Adds the corners that a neighbour gained when it was cut, so that no pinholes show along the join. */
  weld(t: number[]) { const out: number[] = [], todo = t.slice(), J = this.joins; while (todo.length) { const c = todo.pop()!, b = todo.pop()!, a = todo.pop()!; let hit = false; for (const [p, q, r] of [[a, b, c], [b, c, a], [c, a, b]]) { const m = J.get(p < q ? p * 1048576 + q : q * 1048576 + p); if (m === undefined || m === r) continue; todo.push(p, m, r, m, q, r); hit = true; break; } if (!hit) out.push(a, b, c); } return out; }
  normal(i: number) { let n = this.seen.get(i); if (!n) this.seen.set(i, n = new Float64Array(normal(this.p[i * 3], this.p[i * 3 + 1], this.p[i * 3 + 2], this.f))); return n; }
}
/** Collects triangles for one material, with a colour at each corner. */
export class Parts {
  private P: number[] = []; private N: number[] = []; private C: number[] = []; private K: number[] = []; /** What the next pieces are made of. Traffic uses it to tell paint, glass and lamps apart in one material. */ kind = 0;
  private tri(p: number[][], n: number[][], c: THREE.Color) { for (let i = 0; i < 3; i++) { this.P.push(...p[i]); this.N.push(...n[i]); this.C.push(c.r, c.g, c.b); this.K.push(this.kind); } }
  /** Both halves of a piece of skin, pushed inwards by `deep` metres. */
  skin(s: Skin, t: number[], col: number, deep = 0) { t = s.weld(t); const c = new THREE.Color(col); for (let i = 0; i < t.length; i += 3) { const k = [t[i], t[i + 1], t[i + 2]], n = k.map(q => [...s.normal(q)]), p = k.map((q, j) => [0, 1, 2].map(a => s.p[q * 3 + a] - n[j][a] * deep)); this.tri(p, n, c); const f = (v: number[]) => [-v[0], v[1], v[2]]; this.tri([f(p[0]), f(p[2]), f(p[1])], [f(n[0]), f(n[2]), f(n[1])], c); } return this; }
  /** A wall from the edge of an opening to `to`, on both sides of the car, seen from inside the opening. */
  wall(s: Skin, rim: Rim, col: number, to: (p: number[], n: number[]) => number[]) { const c = new THREE.Color(col), f = (v: number[]) => [-v[0], v[1], v[2]]; for (const [a, b] of rim) { const p = [a, b].map(q => [s.p[q * 3], s.p[q * 3 + 1], s.p[q * 3 + 2]]), e = p.map((v, i) => to(v, [...s.normal([a, b][i])])), u = new THREE.Vector3().fromArray(p[1]).sub(new THREE.Vector3().fromArray(p[0])), w = new THREE.Vector3().fromArray(e[0]).sub(new THREE.Vector3().fromArray(p[0])), n = u.cross(w).normalize().toArray(); if (!isFinite(n[0])) continue; for (const [A, B, C] of [[p[0], p[1], e[1]], [p[0], e[1], e[0]]]) { this.tri([A, B, C], [n, n, n], c); const m = f(n); this.tri([f(A), f(C), f(B)], [m, m, m], c); } } return this; }
  /** One triangle, and its mirror image on the other side of the vehicle when `both` is set. */
  one(p: number[][], n: number[][], col: number, both = false) { const c = new THREE.Color(col); this.tri(p, n, c); if (both) { const f = (v: number[]) => [-v[0], v[1], v[2]]; this.tri([f(p[0]), f(p[2]), f(p[1])], [f(n[0]), f(n[2]), f(n[1])], c); } }
  /** Any other shape. */
  add(g: THREE.BufferGeometry, col: number) { const q = g.index ? g.toNonIndexed() : g, c = new THREE.Color(col), p = q.attributes.position, n = q.attributes.normal; for (let i = 0; i < p.count; i++) { this.P.push(p.getX(i), p.getY(i), p.getZ(i)); this.N.push(n.getX(i), n.getY(i), n.getZ(i)); this.C.push(c.r, c.g, c.b); this.K.push(this.kind); } return this; }
  /** The same shape on both sides. */
  both(g: THREE.BufferGeometry, col: number) { this.add(g, col); const m = (g.index ? g.toNonIndexed() : g.clone()), p = m.attributes.position, n = m.attributes.normal; for (let i = 0; i < p.count; i++) { p.setX(i, -p.getX(i)); n.setX(i, -n.getX(i)); } for (let i = 0; i < p.count; i += 3) for (const a of [p, n]) for (const k of ['X', 'Y', 'Z'] as const) { const b = a[`get${k}`](i + 1); a[`set${k}`](i + 1, a[`get${k}`](i + 2)); a[`set${k}`](i + 2, b); } return this.add(m, col); }
  get count() { return this.P.length / 9; }
  /** `y` lowers the finished shape, for parts that hang from a centre above the road. */
  done(y = 0) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.N, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(this.C, 3)); if (this.K.some(k => k)) g.setAttribute('kind', new THREE.Float32BufferAttribute(this.K, 1)); if (y) g.translate(0, -y, 0); return g; }
}
