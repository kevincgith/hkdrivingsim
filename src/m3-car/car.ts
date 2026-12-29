import type { Dir, Hit, RoadMap } from '../m1-data/graph'; import type { Mark } from './dents'; import { WEDGE, wedge } from '../m1-data/wedge'; import { BREAK, type Touch, type World } from './solid';
export interface Input { gas: number; brake: number; steer: number; /** Handbrake, which locks the rear wheels. */ hand?: number } // steer: -1 left, 1 right
/** Highest speed the car is allowed, top speed in reverse, distance between the axles, and tyre radius. */
export const CAP = 130 / 3.6, REVERSE = 15 / 3.6, BASE = 2.6, TYRE = .322;
/** A 1.3 tonne hatchback. F and R are the distances from its centre of mass to the front and rear axles. */
const MASS = 1300, G = 9.81, F = 1.2, R = BASE - F, SPIN = 1900, GRIP = [1.04, 1.3], STIFF = 11, SUB = 1 / 120, HAND = .58, HALF = .9, /** A step between two streets, in metres, that a wall holds up. */ LEDGE = 1.6;
/** Gearbox: overall ratios with the final drive, first to sixth. */
const GEARS = [13.2, 8, 5.6, 4.3, 3.5, 2.9], IDLE = 850, SHIFT = .22;
/** Engine torque in newton metres at a given speed: rises to a flat middle and falls away near the limit. */
const torque = (rpm: number) => 122 * Math.max(0, 1 - ((rpm - 3700) / 4300) ** 2) * (rpm > 6300 ? 0 : 1);
/** Sideways grip against slip angle: rises steeply, peaks near 8 degrees, then fades a little. */
const tyre = (slip: number) => Math.sin(1.45 * Math.atan(STIFF * slip));
const wrap = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));
/** A light driving model: engine, gears, brakes, and front and rear tyres with limited grip. The car follows the road surface and stays inside road edges. */
export class Car {
  x = 0; y = 0; z = 0; h = 0; v = 0; steer = 0; pitch = 0; edge = -1; s = 0; side = 0; assist = true; touching = false; /** Roads on the planned route. Where roads overlap, these win. */ prefer: Set<number> | null = null;
  /** Sideways speed to the right, and turning speed. */ u = 0; r = 0; gear = 1; rpm = IDLE; /** Pedals after a foot's worth of delay. */ gas = 0; brake = 0; hand = 0; /** Share of tyre grip in use, over 1 when sliding. */ slip = 0; /** Body movement on its springs: lean to the right, nose up, and height. */ roll = 0; dive = 0; heave = 0; reversing = false;
  /** The ground and solid things beside the road. Without it the car keeps to the roads. */ world: World | null = null; /** Whether the car is on open ground, outside every road. */ off = false;
  /** About what the car itself can reach. Set lower to hold it back. */ cap = CAP;
  private last = 0; private shift = 0; private wait = 0; private rollV = 0; private diveV = 0; private heaveV = 0; private ax = 0; private ay = 0; /** Turn left over from a knock, in radians a second. */ private spin = 0; /** Time for which a touch counts as the same one. */ private knock = 0;
  constructor(public map: RoadMap) {}
  get fx() { return Math.sin(this.h); } get fz() { return -Math.cos(this.h); }
  get dir(): Dir { const p = this.map.pose(this.edge * 2, this.s); return this.edge * 2 + (p.fx * this.fx + p.fz * this.fz >= 0 ? 0 : 1); }
  /** Distance travelled along the current direction. */
  get along() { return this.dir & 1 ? this.map.edges[this.edge].len - this.s : this.s; }
  place(d: Dir, s: number) { this.marks = []; this.wear = 0; this.mended++; const p = this.map.lanePose(d, s); this.x = p.x; this.y = p.y; this.z = p.z; this.h = Math.atan2(p.fx, -p.fz); this.still(); this.steer = 0; this.roll = this.dive = this.heave = this.rollV = this.diveV = this.heaveV = 0; this.off = false; this.edge = d >> 1; this.s = d & 1 ? this.map.edges[d >> 1].len - s : s; this.pitch = Math.atan(p.slope); this.side = 0; }
  /** Back to the closest road a private car may use, facing the legal way. */
  reset(x = this.x, z = this.z, y: number | undefined = this.y) { const ok = (e: { i: number }) => this.map.open(e.i * 2) || this.map.open(e.i * 2 + 1); const any = this.map.nearest(x, z, undefined, ok), same = this.map.nearest(x, z, y, ok), n = same && any && same.d < any.d + 60 ? same : any; /* the same height counts only close by */ if (!n) return; const p = this.map.pose(n.e * 2, n.s), fwd = p.fx * this.fx + p.fz * this.fz >= 0; let d = n.e * 2 + (fwd ? 0 : 1); if (!this.map.open(d)) d ^= 1; const L = this.map.edges[n.e].len, s = d & 1 ? L - n.s : n.s; this.place(d, Math.max(Math.min(2, L / 2), Math.min(L - Math.min(2, L / 2), s))); }
  /** Faces the other way: in the opposite lane where the road has one, else on the spot. Damage stays. */
  turn() { const n = this.map.near(this.x, this.z, 12, this.y).find(h => h.e === this.edge) ?? this.map.near(this.x, this.z, 12, this.y)[0]; if (n) { const p = this.map.pose(n.e * 2, n.s), d = n.e * 2 + (p.fx * this.fx + p.fz * this.fz >= 0 ? 1 : 0); if (this.map.open(d) && this.map.out(n) < 1) { const w = this.wear, m = this.mended, L = this.map.edges[n.e].len; this.place(d, d & 1 ? L - n.s : n.s); this.wear = w; this.mended = m; return; } } this.h = Math.atan2(-Math.sin(this.h), -Math.cos(this.h)); this.still(); this.steer = 0; }
  private still() { this.v = this.last = this.u = this.r = this.ax = this.ay = this.gas = this.brake = this.hand = 0; this.gear = 1; this.reversing = false; this.spin = this.pressed = 0; }
  /** Moves in equal steps of at most 1/120 s, so the frame rate makes no real difference and no motion is left over between frames. */
  update(dt: number, i: Input) {
    dt = Math.min(dt, .1); if (!(dt > 0)) return; if (this.v !== this.last) { this.u = this.r = this.ax = this.ay = 0; } // Something else stopped or moved the car.
    this.knock -= dt; if (this.spin) { this.h = wrap(this.h + this.spin * dt); this.spin = Math.abs(this.spin) < .02 ? 0 : this.spin * Math.exp(-dt * 6); }
    const n = Math.max(1, Math.ceil(dt / SUB - 1e-6)); for (let k = 0; k < n; k++) this.sub(dt / n, i); this.last = this.v;
  }
  /** Force from the engine at the road, choosing the gear on the way. */
  private engine(dt: number) {
    const v = Math.abs(this.v), at = (g: number) => v / TYRE * GEARS[g - 1] * 9.549; this.shift = Math.max(0, this.shift - dt);
    if (!this.shift) { const up = 3000 + 2700 * this.gas, down = 1300 + 1500 * this.gas; if (this.gear < 6 && at(this.gear) > up && at(this.gear + 1) > down + 150) { this.gear++; this.shift = SHIFT; } else if (this.gear > 1 && at(this.gear) < down && at(this.gear - 1) < up - 300) { this.gear--; this.shift = SHIFT / 2; } }
    const want = Math.max(IDLE + this.gas * 1300 * Math.max(0, 1 - v / 5), at(this.gear)); this.rpm += (want - this.rpm) * (1 - Math.exp(-dt * 14)); const cut = this.shift ? .25 : 1, g = GEARS[this.gear - 1];
    return this.gas * torque(want) * g * .9 / TYRE * cut * Math.max(0, Math.min(1, (this.cap - v) / .6)) - (1 - this.gas) * Math.min(1, v / 3) * (12 + want * .006) * g / TYRE * .75;
  }
  /** Turning along a wall the car is pressed against, in radians a second, and for how much longer. */ private swing = 0; private pressed = 0;
  private sub(dt: number, i: Input) {
    if (this.pressed > 0) { this.pressed -= dt; this.h = wrap(this.h + this.swing * dt); }
    const v = this.v, a = Math.abs(v), back = v < -.3, ease = (now: number, want: number, up: number, down: number) => now + Math.max(-down * dt, Math.min(up * dt, want - now));
    // The down key brakes, and after a moment at rest it reverses. The up key does the opposite when rolling back.
    if (a < .05) this.wait += dt; else if (!this.reversing) this.wait = 0; if (i.gas > 0 && v > -.3) this.reversing = false; else if (i.brake > 0 && !(i.gas > 0) && a < .05 && this.wait > .15) this.reversing = true; else if (!(i.brake > 0) && a < .05) this.reversing = false;
    const go = this.reversing ? 0 : back ? 0 : i.gas, stop = this.reversing ? i.gas : back ? Math.max(i.gas, i.brake) : i.brake; this.gas = ease(this.gas, go, 6, 9); this.brake = ease(this.brake, stop, 6, 10); this.hand = ease(this.hand, this.reversing ? 0 : i.hand ?? 0, 10, 5);
    const hill = -G * Math.sin(this.pitch), drive = this.reversing ? -(i.brake > 0 ? 2.6 * i.brake * Math.max(0, 1 + v / REVERSE) + hill : 0) - (i.brake > 0 ? 0 : v * 1.2) : this.engine(dt) / MASS, drag = (.5 * 1.2 * 1.25 * v * a) / MASS + Math.min(1, a) * Math.sign(v) * .12, bite = Math.max(7 * this.brake, 3.4 * this.hand + 4.5 * this.brake);
    if (this.reversing) this.rpm += (IDLE + a * 520 - this.rpm) * Math.min(1, dt * 8);
    let nv = v + (drive + hill - drag + this.u * this.r) * dt; const b = bite * dt; nv = Math.min(this.cap, Math.abs(nv) <= b ? 0 : nv - Math.sign(nv) * b);
    // Pulling away uphill, the brakes let go only once the engine can carry the car.
    if (go && v <= 0 && v > -.3 && nv < v) nv = 0;
    // At rest, or as good as, without a pedal: the brakes hold the car, on any hill.
    if (a < .35 && !go && !this.reversing) nv = Math.abs(nv) < .02 || Math.sign(nv) !== Math.sign(v) ? 0 : nv - nv * Math.min(1, dt * 12) - Math.sign(nv) * Math.min(Math.abs(nv), .4 * dt);
    if (!v && !nv) this.u = this.r = 0; const most = Math.min(.6, BASE * 10.4 / Math.max(1, v * v) + .025);
    let want = i.steer * most, auto = false; if (this.assist && !this.off && !i.steer && !this.hand && Math.abs(this.u) < Math.max(1, a * .12) && this.edge >= 0 && a > 1) { const { map } = this, d = this.dir, L = map.edges[this.edge].len, p = map.pose(d, Math.min(L, this.along + Math.max(2, v * .35))), q = wrap(Math.atan2(p.fx, -p.fz) - this.h); if (Math.abs(q) < .7) { auto = true; want = Math.max(-most, Math.min(most, Math.atan(BASE * q * 2.8 / v) + (v > 0 ? this.r * v * .0035 : 0))); } }
    // Hands turn the wheel at a limited rate. Let go, and it centres itself.
    /* in a slide they also turn towards where the car is really going, which is what catches it */ const beta = v > 4 ? Math.atan2(this.u, a) : 0, over = Math.abs(beta) - .1; if (over > 0) want = Math.max(-.62, Math.min(.62, want * Math.max(.25, 1 - over * 2) + beta * Math.min(1, over / .1))); const home = Math.abs(want) < Math.abs(this.steer) || want * this.steer < 0, rate = over > 0 ? 4 : auto || home ? (auto ? 1.6 : 2.6) * (1 - .45 * Math.min(1, a / 30)) : /* a key or button is all or nothing, so the wheel takes its time to full lock: longer at speed, where a tap must only nudge the car */ Math.min(2.1, most / (.1 + .3 * Math.min(1, Math.max(0, a - 6) / 24))); this.steer = ease(this.steer, this.steer + (want - this.steer) * Math.min(1, dt * 14), rate, rate);
    // Tyres. Below walking pace slip angles mean little, so the car simply rolls along its wheels; between 2 and 5 m/s the two are blended.
    const roll = v * Math.tan(this.steer) / BASE, k = Math.max(0, Math.min(1, (v - 2) / 3)); let u = roll * R, r = roll, ay = v * roll; this.slip = 0;
    if (k > 0) {
      const long = this.ax * .6, wf = MASS * (G * R - long * .5) / BASE, wr = MASS * (G * F + long * .5) / BASE, sf = Math.atan2(this.u + F * this.r, v) - this.steer, sr = Math.atan2(this.u - R * this.r, v), used = Math.min(.8, Math.abs(long) / G), left = Math.sqrt(1 - used * used), ff = -GRIP[0] * wf * left * tyre(sf), locked = Math.max(0, this.hand - .25 * Math.max(0, Math.abs(sr) - .45) * 10), fr = -GRIP[1] * wr * left * tyre(sr) * (1 - HAND * Math.max(.45, Math.min(1, 1.35 - v * .022)) * Math.min(1, locked)); /* a body thrown sideways also damps its own turning */ if (Math.abs(sr) > .3) this.r *= 1 - Math.min(.5, (Math.abs(sr) - .3) * 5) * dt * 2.4;
      this.slip = Math.max(Math.abs(sf) / .14, Math.abs(sr) / .14, this.hand * 1.4) * k; const du = this.u + ((ff * Math.cos(this.steer) + fr) / MASS - v * this.r) * dt, dr = this.r + (F * ff * Math.cos(this.steer) - R * fr) / SPIN * dt; nv -= Math.abs(ff * Math.sin(this.steer)) / MASS * dt * k; u += (du - u) * k; r += (dr - r) * k; ay = (ff + fr) / MASS * k + ay * (1 - k);
    }
    this.u = u; this.r = r; this.v = nv; const move = (v + nv) / 2, turn = r * dt, h = this.h + turn / 2, ox = this.x, oz = this.z; this.x += (Math.sin(h) * move + Math.cos(h) * u) * dt; this.z += (-Math.cos(h) * move + Math.sin(h) * u) * dt; this.h = wrap(this.h + turn); this.follow(dt, ox, oz);
    // The body leans and dips on its springs. Only what is drawn uses this.
    const e = 1 - Math.exp(-dt * 12), ax = (nv - v) / dt; this.ax += (Math.max(-10, Math.min(6, ax)) - this.ax) * e; this.ay += (Math.max(-11, Math.min(11, ay)) - this.ay) * e; const spring = (x: number, w: number, to: number, f: number, c: number) => w + ((to - x) * f * f - 2 * c * f * w) * dt;
    this.rollV = spring(this.roll, this.rollV, -this.ay * .0062, 11, .42); this.roll += this.rollV * dt; this.diveV = spring(this.dive, this.diveV, this.ax * .0042, 10, .38); this.dive += this.diveV * dt; this.heaveV = spring(this.heave, this.heaveV, 0, 12, .35); this.heave = Math.max(-.06, Math.min(.06, this.heave + this.heaveV * dt));
  }
  /** Hits not yet shown on the body, and how battered the car is: 0 is new, from about 0.7 a hard hit makes it smoke for a few seconds. It never drives worse for it. Being put back on a road repairs it. */ marks: Mark[] = []; wear = 0; mended = 0;
  /** Notes a hit at a place on the body, `x` to the right and `f` ahead, from something that lies towards n. */
  mark(x: number, f: number, nx: number, nz: number, hard: number) { if (hard < 1.1 || this.marks.length > 8) return; this.marks.push({ x, f, nx: nz * this.fx - nx * this.fz, nf: nx * this.fx + nz * this.fz, hard }); this.wear = Math.min(1.6, this.wear + hard * hard / 420); }
  /** The hardest contact since the sound last asked, in m/s. */ thud = 0;
  /** A person hit at this speed: a thump and a little speed lost. */ struck(v: number) { this.v *= .955; this.thud = Math.max(this.thud, Math.min(9, 1.2 + v * .3)); this.diveV -= Math.min(.12, v * .006); }
  /** Something soft under the wheels. */ over(n: number) { const k = Math.min(1, n / 4); this.heaveV += .22 + k * .35; this.rollV += (Math.random() - .5) * .35 * k; this.v *= 1 - .02 * k; this.thud = Math.max(this.thud, 1 + k * 1.6); }
  /** Contact with a kerb or wall that lies towards n. The speed into it is lost, rubbing costs a share of it more, and the nose is turned along it so that the car slides on. */
  private rub(nx: number, nz: number, dt: number, a?: number) {
    const { fx, fz } = this; let vx = fx * this.v - fz * this.u, vz = fz * this.v + fx * this.u; const into = vx * nx + vz * nz; if (into > 0) { const back = into * (into > 3 && Math.abs(fx * nx + fz * nz) > .9 ? 1.1 : 1); /* a hard hit head on throws the car back a little */ vx -= nx * back; vz -= nz * back; const s = Math.hypot(vx, vz), t = Math.max(.6, 1 - .35 * Math.max(0, into - .5) / (s || 1)); vx *= t; vz *= t; if (into > .8) { this.heaveV += Math.min(.35, into * .08); this.thud = Math.max(this.thud, into); { const l = nz * fx - nx * fz, f = nx * fx + nz * fz; this.mark(l * .86, (a ?? Math.sign(f) * 1.22) + f * .84, nx, nz, into); } } }
    const f = Math.max(0, 1 - .22 * dt), out = fx * nx + fz * nz; this.v = (vx * fx + vz * fz) * f; this.u = (vz * fx - vx * fz) * f; if (out * Math.sign(this.v || 1) > 0) { const way = Math.sign(this.v || 1), side = Math.sign(fx * nz - fz * nx) || 1, left = Math.asin(Math.min(1, Math.abs(out))); this.r = 0; /* Pressed slowly against a wall, a car touches it only every few steps, so it is swung round evenly between touches. Close to square on it stays, unless the driver steers away. */ const square = Math.abs(out) > .97, away = square && Math.abs(this.steer) > .08; if (Math.abs(this.v) < 4 && (!square || away)) { this.swing = away ? Math.sign(this.steer) * 1.4 : -side * way * Math.min(1.4, left * 5); this.pressed = .15; } else { this.pressed = 0; this.h = wrap(this.h - side * Math.min(left, dt * (.4 + Math.min(2.2, Math.abs(this.v) * .5))) * way); } }
  }
  /** Knock against another vehicle that lies towards n and moves that way at `other` m/s. The speed into it goes, with a slight bounce, scraping along costs some more, and the nose is turned to slide past unless the two are square on and in line; `aside` is how far the other vehicle's middle lies to the right, and `share` how much of the blow the car takes; a lighter vehicle gives way. Returns how hard it was in m/s. */
  bump(nx: number, nz: number, other: number, dt: number, aside = 0, share = 1) {
    const { fx, fz } = this, out = fx * nx + fz * nz; let vx = fx * this.v - fz * this.u, vz = fz * this.v + fx * this.u; const into = vx * nx + vz * nz - other; if (into <= 0) return 0; const back = into * (into > 1 ? 1.12 : 1) * share; vx -= nx * back; vz -= nz * back;
    const tx = -nz, tz = nx, along = vx * tx + vz * tz, drag = Math.min(Math.abs(along), into * .2 + .8 * dt) * Math.sign(along); vx -= tx * drag; vz -= tz * drag; const was = this.v, held = this.knock > 0; this.knock = .15; this.v = vx * fx + vz * fz; if (Math.abs(out) < .97 && Math.abs(along) > 1) this.v += (Math.sign(this.v || 1) * Math.hypot(vx, vz) - this.v) * .5; if (held && Math.abs(out) < .97) this.v = was + (this.v - was) * Math.min(1, dt * 5); /* already sliding: being pushed off along the contact each step does the rest */ this.u = vz * fx - vx * fz; const right = fx * nz - fz * nx, side = Math.abs(out) > .97 ? (Math.abs(aside) > .7 ? Math.sign(aside) : 0) : Math.sign(right);
    const turn = dt * (.7 + Math.min(1.6, Math.abs(this.v) * .4)), way = -side * Math.sign(out); this.r = 0; this.h = wrap(this.h + way * Math.min(Math.asin(Math.min(1, Math.abs(out))), turn)); if (into > .8) this.spin = way * Math.min(2, into * .25);
    if (into > .8) { this.thud = Math.max(this.thud, into); const k = Math.min(1, into / 8); this.diveV -= out * k * .5; this.rollV += (fx * nz - fz * nx) * k * .6; this.heaveV += k * .2; } this.last = this.v; return into;
  }
  /** Seconds spent pushing against something that can break. It gives way in the end, so a thin rail never holds the car for good. */ private push = 0; private near = 0;
  /** Breaks what was hit if the hit is hard enough. The car keeps going and loses only the energy that took. */
  private smash(t: Touch): boolean {
    const { fx, fz } = this, B = BREAK[t.thing!.kind], loose = t.thing!.loose; let vx = fx * this.v - fz * this.u, vz = fz * this.v + fx * this.u; const into = Math.max(0, vx * t.x + vz * t.z); if (!loose && into < B.hold && this.push < .6) return false;
    this.world!.smash!(t, vx, vz, into); this.push = 0; const lx = t.z * fx - t.x * fz, lf = t.x * fx + t.z * fz, lost = into - Math.max(into * .4, Math.sqrt(Math.max(0, into * into - B.cost * (loose ? .4 : 1)))); vx -= t.x * lost; vz -= t.z * lost; this.v = vx * fx + vz * fz; this.u = (vz * fx - vx * fz) * .8;
    this.mark(lx * .86, (t.a ?? 0) + lf * .84, t.x, t.z, Math.min(into, 1.2 + into * .12 + lost * 1.6)); const right = fx * t.z - fz * t.x, k = Math.min(1, lost / 3); this.diveV -= (fx * t.x + fz * t.z) * k * .35; this.rollV += right * k * .5; this.heaveV += k * .22; if (Math.abs(right) > .25) this.spin += Math.sign(right) * k * .5; return true;
  }
  /** Driving on open ground, or anywhere at street level where something solid may stand. */
  private bounds(dt: number) {
    const w = this.world!; let held = false; for (let k = 0, n = 0; k < 3 && n < 8; n++) { const t = w.hit(this.x, this.z, this.h, this.y); if (!t) break; if (t.thing && w.smash) { if (this.smash(t)) continue; held = true; } k++; this.x -= t.x * (t.g + .002); this.z -= t.z * (t.g + .002); this.touching = true; this.rub(t.x, t.z, dt, t.a); }
    this.near = held ? .15 : this.near - dt; this.push = this.near > 0 && Math.abs(this.v) < 1.5 && (this.gas > .3 || this.reversing) ? this.push + dt : 0;
  }
  /** Steep banks, drops and water stop the car. Returns the ground height here, or null if the car may not be here. */
  private bank(dt: number, ox: number, oz: number): number | null {
    const w = this.world!, here = w.ground(this.x, this.z, this.y), way = Math.sign(this.v || 1), at = (x: number, z: number) => w.ground(x, z, this.y), px = this.x + this.fx * way * 2.2, pz = this.z + this.fz * way * 2.2, next = at(px, pz);
    if (here !== null && next !== null && Math.abs(next - here) < 1.5) return here;
    this.touching = true; const rise = (dx: number, dz: number) => Math.abs((at(px + dx, pz + dz) ?? 1e3) - (here ?? this.y)); let nx = rise(1, 0) - rise(-1, 0), nz = rise(0, 1) - rise(0, -1); const l = Math.hypot(nx, nz); if (l < .05 || (nx * this.fx + nz * this.fz) * way <= 0) { nx = this.fx * way; nz = this.fz * way; } else { nx /= l; nz /= l; }
    const back = (this.x - ox) * nx + (this.z - oz) * nz; if (back > 0) { this.x -= nx * back; this.z -= nz * back; } this.rub(nx, nz, dt); return at(this.x, this.z);
  }
  private follow(dt: number, ox: number, oz: number) {
    const { map } = this, hits = map.near(this.x, this.z, 16, this.y, 3); this.touching = false; let best: Hit | undefined, bc = 1e9; const cur = this.edge >= 0 ? map.edges[this.edge] : undefined;
    // Distances count from the tarmac as surveyed, which can lie well to one side of the recorded line. The car may use the surveyed and the recorded width.
    const strip = (h: Hit) => { const H = (map.edges[h.e].rw ?? map.edges[h.e].w) / 2, st = map.edges[h.e].st, [a, b] = st === 0 && map.span ? map.span(h.e * 2, h.s) : st === 1 && map.deck ? map.deck(h.e, h.s) : st === 2 && WEDGE.has(map.edges[h.e].id!) ? [-H - (wedge(map as RoadMap, h.e, h.s, -1)?.by ?? 0), H + (wedge(map as RoadMap, h.e, h.s, 1)?.by ?? 0)] : [-H, H], o = h.d * h.side; if (st === 1) return { off: Math.abs(o - (a + b) / 2), half: (b - a) / 2, lim: o > 0 ? b : -a }; return { off: Math.abs(o - (a + b) / 2), half: (b - a) / 2, lim: o > 0 ? Math.max(H, b) : Math.max(H, -a) }; };
    const cost = (h: Hit) => { const e = map.edges[h.e], p = map.pose(h.e * 2, h.s), al = Math.abs(p.fx * this.fx + p.fz * this.fz), joined = !cur || cur.i === e.i || e.a === cur.a || e.b === cur.b || e.a === cur.b || e.b === cur.a; const t = strip(h); return Math.max(0, t.off - t.half) * 3 + t.off * .5 + (1 - al) * 7 + (cur?.i === e.i ? -.8 : 0) + (joined ? 0 : 6) - (this.prefer?.has(e.i) ? 5 : 0); };
    // From the street, a ramp or tunnel road at another height is entered only at its end, never through its side.
    const street = !!this.world && (this.off || cur?.st === 0), aside = (h: Hit) => street && map.edges[h.e].st !== 0 && Math.abs(h.y - this.y) > .6;
    const inside = hits.filter(h => h.d <= strip(h).lim + .1 && !aside(h)); for (const h of inside.length ? inside : hits) { const c = cost(h); if (c < bc) { bc = c; best = h; } }
    if (street) for (const h of hits) { const e = map.edges[h.e], q = HALF - map.out(h); if (e.st !== 1 || !aside(h) || h.y < this.y || h.y > this.y + 2.4 || q <= 0 || q > 2 || h.d < .01) continue; const nx = (h.x - this.x) / h.d, nz = (h.z - this.z) / h.d; this.x -= nx * q; this.z -= nz * q; this.touching = true; this.rub(nx, nz, dt); }
    const was0 = this.off; this.off = false;
    if (!inside.length && this.world && (street || (best && (map.edges[best.e].st === 0 || map.gap?.(best.e, best.s, best.side)) && Math.abs(best.y - this.y) < .6))) {
      // Open ground: pavements, forecourts, car parks and grass. The nearest street is remembered, for the map and the way back.
      const g = this.bank(dt, ox, oz); if (g === null) { this.x = ox; this.z = oz; this.v = this.u = this.r = 0; } this.bounds(dt); this.off = true; const y = g ?? this.y, road = hits.filter(h => map.edges[h.e].st === 0).sort((a, b) => a.d - b.d)[0] ?? map.nearest(this.x, this.z, undefined, e => e.st === 0); if (road) { this.edge = road.e; this.s = road.s; const p = map.pose(road.e * 2, road.s); this.side = road.d * road.side * (p.fx * this.fx + p.fz * this.fz >= 0 ? 1 : -1); }
      const F1 = this.world.ground(this.x + this.fx * 1.3, this.z + this.fz * 1.3, y) ?? y, R1 = this.world.ground(this.x - this.fx * 1.3, this.z - this.fz * 1.3, y) ?? y, was = this.pitch; this.y += (y - this.y) * (1 - Math.exp(-dt * 14)); this.pitch += (Math.atan(Math.max(-.5, Math.min(.5, (F1 - R1) / 2.6))) - this.pitch) * (1 - Math.exp(-dt * 7)); this.heaveV -= (this.pitch - was) * Math.abs(this.v) * .12; return;
    }
    if (!best) { this.still(); return; } if (was0) this.y += (best.y - this.y) * .02;
    if (!inside.length) {
      const k = strip(best).lim / best.d, nx = (this.x - best.x) / best.d, nz = (this.z - best.z) / best.d; this.x = best.x + (this.x - best.x) * k; this.z = best.z + (this.z - best.z) * k; best = { ...best, d: best.d * k }; /* where it stands now, not where it was before */ this.touching = true; this.rub(nx, nz, dt);
    } else if (map.edges[best.e].st !== 0) {
      // Bridges and tunnels have a wall at the edge, so there the whole width of the car has to fit, not just its middle.
      for (const w of [-HALF, HALF]) { let over = 9, nx = 0, nz = 0; for (const h of hits) { const e = map.edges[h.e], p = map.pose(h.e * 2, h.s), dx = this.x - h.x, dz = this.z - h.z; if (Math.abs(dx * p.fx + dz * p.fz) > e.w / 2) continue; const o = dz * p.fx - dx * p.fz + w * (p.fx * this.fx + p.fz * this.fz), [a, b] = map.deck(h.e, h.s), q = map.gap?.(h.e, h.s, o) ? -1 : Math.abs(o) - Math.max(o > 0 ? b : -a, HALF + .2); if (q < over) { over = q; nx = -p.fz * Math.sign(o); nz = p.fx * Math.sign(o); } } if (over > 0 && over < 9) { const k = Math.min(over, 1.5 * dt + .02); this.x -= nx * k; this.z -= nz * k; this.touching = true; this.rub(nx, nz, dt); } }
    }
    /* An upper street beside a lower one ends at its retaining wall, even where the recorded width reaches past it: the whole width of the car stays on its own level. */
    if (this.world?.street && map.edges[best.e].st === 0 && inside.length) { const rx = -this.fz, rz = this.fx, away = (o: number) => { const y = this.world!.street!(this.x + rx * o, this.z + rz * o); return Math.abs(y - best!.y) > LEDGE && Math.abs(y - this.y) > LEDGE; }, l = away(-HALF), q = away(HALF); if (l !== q) { const g = l ? 1 : -1, k = away(0) ? .12 : 1.5 * dt + .02; this.x += rx * g * k; this.z += rz * g * k; this.touching = true; this.rub(-rx * g, -rz * g, dt); }
      /* and so does its nose, or its tail when it backs up, unless a road at this height goes on there */ const w = Math.sign(this.v || 1), drop = (x: number, z: number) => { const y = this.world!.street!(x, z); return Math.abs(y - best!.y) > LEDGE && Math.abs(y - this.y) > LEDGE; }, px = this.x + this.fx * w * 2.1, pz = this.z + this.fz * w * 2.1;
      if (drop(px, pz) && !map.near(px, pz, 16, this.y, LEDGE).some(h => map.out(h) < 0)) { let nx = 0, nz = 0; for (let k = 0; k < 12; k++) { const t = k * Math.PI / 6, u = Math.cos(t), v = Math.sin(t); if (drop(px + u * 1.2, pz + v * 1.2)) { nx += u; nz += v; } } const l = Math.hypot(nx, nz); if (l < .5 || (nx * this.fx + nz * this.fz) * w <= 0) { nx = this.fx * w; nz = this.fz * w; } else { nx /= l; nz /= l; } const back = Math.max(0, (this.x - ox) * nx + (this.z - oz) * nz) + .02; this.x -= nx * back; this.z -= nz * back; this.touching = true; this.rub(nx, nz, dt); } }
    if (this.world && map.edges[best.e].st === 0) this.bounds(dt);
    this.edge = best.e; this.s = best.s; const p = map.pose(best.e * 2, best.s), g = p.fx * this.fx + p.fz * this.fz >= 0 ? 1 : -1; this.side = best.d * best.side * g;
    const slope = p.slope * (p.fx * this.fx + p.fz * this.fz), was = this.pitch; this.y += slope * this.v * dt; this.y += (best.y - this.y) * (1 - Math.exp(-dt * 14)); this.pitch += (Math.atan(slope) - this.pitch) * (1 - Math.exp(-dt * 7)); this.heaveV -= (this.pitch - was) * Math.abs(this.v) * .12;
  }
}
