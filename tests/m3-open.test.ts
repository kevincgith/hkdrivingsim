import { describe, expect, it } from 'vitest'; import { Car, type Input } from '../src/m3-car/car'; import { Solids, type World } from '../src/m3-car/solid'; import type { RoadMap } from '../src/m1-data/graph';
/** One straight street heading north, 6 m wide, with open ground beside it. */
const pose = (d: number, s: number) => ({ x: 0, y: 0, z: -s, fx: 0, fz: d & 1 ? 1 : -1, slope: 0 }), hit = (x: number, z: number) => ({ e: 0, s: -z, d: Math.abs(x), side: Math.sign(x) || 1, x: 0, y: 0, z });
const street = () => ({ edges: [{ i: 0, len: 1e5, w: 6, a: 0, b: 1, st: 0 }], pose, lanePose: pose, deck: () => [-3, 3], out: (h: { d: number }) => h.d - 3, near: (x: number, z: number, r: number) => (Math.abs(x) <= r ? [hit(x, z)] : []), nearest: (x: number, z: number) => hit(x, z), open: () => true }) as unknown as RoadMap;
const world = (l: number[], ground: World['ground'] = () => 0): World => { const s = new Solids(); s.add('a', new Float32Array(l)); return { ground, hit: (x, z, h, y) => s.hit(x, z, h, y) }; };
const start = (w: World | null) => { const c = new Car(street()); c.place(0, 1000); c.assist = false; c.world = w; return c; }, I = (gas = 0, brake = 0, steer = 0): Input => ({ gas, brake, steer }), run = (c: Car, sec: number, i: Input) => { for (let k = 0; k < sec * 60; k++) c.update(1 / 60, i); return c; };
/** One thing that can break, 15 m to the right of the street. */
const thin = (kind: number, loose = false) => { const s = new Solids(), broke: number[] = []; s.add('a', new Float32Array([15, -1002, 15, -998, 0, 1]), [{ kind, a: 0, b: 1, loose }]); const w: World = { ground: () => 0, hit: (x, z, h, y) => s.hit(x, z, h, y), smash: (t, _x, _z, into) => { broke.push(into); s.drop(t.thing!.set, 0, 1); } }; return { w, broke }; };
describe('things that break', () => {
  const at = (kind: number, v: number, loose = false, x = 8) => { const { w, broke } = thin(kind, loose), c = start(w); c.h = Math.PI / 2; c.x = x; c.v = v; const from = c.v; run(c, 1.5, I(.3)); return { c, broke, from }; };
  it('drives on through a railing, a little slower', () => { const { c, broke } = at(0, 12); expect(broke.length).toBe(1); expect(c.x).toBeGreaterThan(20); expect(c.v).toBeGreaterThan(10); });
  it('loses more speed to a street lamp than to a railing', () => { expect(at(5, 12).c.v).toBeLessThan(at(0, 12).c.v - .3); });
  it('is stopped by a crash barrier at walking pace, which gives way when pushed', () => { const { w, broke } = thin(1), c = start(w); c.h = Math.PI / 2; c.x = 12.5; c.v = 2; run(c, .4, I(0)); expect(broke.length).toBe(0); expect(c.x).toBeLessThan(15); run(c, 3, I(1)); expect(broke.length).toBe(1); expect(c.x).toBeGreaterThan(15); });
  it('is never held by a loose thing standing on the road', () => { expect(at(1, 1.2, true, 12).broke.length).toBe(1); });
});
describe('open ground', () => {
  it('lets the car leave the street with nothing in the way, and lose no speed to it', () => { const c = start(world([])); c.h = Math.PI / 2; run(c, 6, I(1)); expect(c.x).toBeGreaterThan(40); expect(c.off).toBe(true); expect(c.v).toBeGreaterThan(13); expect(c.touching).toBe(false); });
  it('comes back onto the street', () => { const c = start(world([])); c.h = Math.PI / 2; run(c, 3, I(1)); c.h = -Math.PI / 2; c.v = 5; let on = false; for (let k = 0; k < 600 && !on; k++) { c.update(1 / 60, I(.4)); on = !c.off; } expect(on).toBe(true); });
  it('stops at a wall, touching it with its nose, and can back away', () => { const c = start(world([15, -1100, 15, -900, -1, 20])); c.h = Math.PI / 2; run(c, 6, I(1)); expect(c.x).toBeLessThan(15 - .8); expect(c.x).toBeGreaterThan(11); const x = c.x; run(c, 4, I(0, 1)); expect(c.x).toBeLessThan(x - 1); });
  it('slides along a wall met at an angle', () => { const c = start(world([10, -3000, 10, 0, -1, 20])); c.h = .35; c.v = 12; run(c, 4, I(.6)); expect(c.x).toBeLessThan(10); expect(c.v).toBeGreaterThan(6); expect(-c.z).toBeGreaterThan(1030); });
  it('never passes through a wall at top speed', () => { for (let a = .1; a < 1.6; a += .1) { const c = start(world([15, -3000, 15, 0, -1, 20])); c.h = a; c.v = 22; run(c, 3, I(1)); expect(c.x).toBeLessThan(15); } });
  it('hits a post in its path and misses one a metre and a half to the side', () => { const go = (z: number) => { const c = start(world([10, z, 10, z, 0, 6])); c.h = Math.PI / 2; return run(c, 5, I(1)).x; }; expect(go(-1000)).toBeLessThan(10); expect(go(-1001.5)).toBeGreaterThan(20); });
  it('passes under things overhead and over things below', () => { for (const [a, b] of [[4, 9], [-5, -1]]) { const c = start(world([15, -1100, 15, -900, a, b])); c.h = Math.PI / 2; expect(run(c, 6, I(1)).x).toBeGreaterThan(25); } });
  it('stops at water and at a steep bank, and climbs a gentle one', () => { const go = (g: World['ground']) => { const c = start(world([], g)); c.h = Math.PI / 2; return run(c, 8, I(1)); }; expect(go(x => (x > 20 ? null : 0)).x).toBeLessThan(20); expect(go(x => Math.max(0, (x - 20) * 1.5)).x).toBeLessThan(22); const c = go(x => Math.max(0, (x - 20) * .2)); expect(c.x).toBeGreaterThan(40); expect(c.y).toBeCloseTo((c.x - 20) * .2, 0); });
  it('keeps to the road where there is no world, as before', () => { const c = start(null); c.h = Math.PI / 2; run(c, 4, I(1)); expect(Math.abs(c.x)).toBeLessThan(3.2); });
});

describe('camera and walls', () => {
  it('sees how far the line to the camera is clear', () => {
    const s = new Solids(); s.add('w', new Float32Array([-5, 4, 5, 4, 0, 10, 0, 2, 0, 2, 0, 10])); // a wall across, and a post in front of it
    expect(s.sight(0, 0, 1.4, 0, 8, 2.75)).toBeCloseTo(.5, 3); expect(s.sight(0, 0, 1.4, 0, -8, 2.75)).toBe(1); expect(s.sight(0, 0, 12, 0, 8, 12)).toBe(1);
  });
});
describe('a street above another', () => {
  it('keeps the whole width of the car on the upper street, on either side', () => { for (const g of [1, -1]) { const w = world([]); let c!: Car; w.street = (x, z) => { const h = c.map.near(x, z, 16)[0], p = c.map.pose(0, h.s), o = (z - h.z) * p.fx - (x - h.x) * p.fz; return h.y - (o * g > 2 ? 5 : 0); }; c = start(w); c.s = 0; c.place(0, 20); let far = -9; for (let k = 0; k < 240; k++) { c.update(1 / 60, I(.5, 0, g * .3)); far = Math.max(far, c.side * g); } expect(far).toBeLessThan(1.6); } });
});
