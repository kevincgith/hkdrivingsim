import { describe, expect, it } from 'vitest'; import { notice, shy, type Shy } from '../src/m3-car/shy'; import { stride } from '../src/m3-car/figure';
const who = (x: number, wake: number, slow = false): Shy => ({ x, z: 0, h: 0, v: 1.2, step: 0, run: 0, stand: 0, tall: 1.7, slow, wake, dash: 0, to: 0 });
/** Drives north at `v` towards someone standing `x` to the right of the car's middle. */
const drive = (p: Shy, v: number) => { const c = { x: 0, z: 40, fx: 0, fz: -1, v }; let slid = 0; for (let t = 0; t < 60 / v; t += 1 / 60) { const x = p.x, z = p.z, s = p.step, r = shy(p, c, 1 / 60); if (r === 'hit') return { hit: true, slid }; const went = Math.hypot(p.x - x, p.z - z), legs = (p.step - s) * stride(p.v + (3.4 - p.v) * p.run) * p.tall / (Math.PI * 2), side = Math.abs((p.x - x) * Math.cos(p.h) + (p.z - z) * Math.sin(p.h)); slid = Math.max(slid, Math.abs(went - legs), side); c.z -= v / 60; } return { hit: false, slid }; };
describe('people in front of the car', () => {
  it('never slide: they move only the way they face, as far as their legs carry them', () => { for (const v of [1.5, 4, 9, 14, 25]) for (let k = 0; k < 40; k++) expect(drive(who((k % 8 - 3.5) * .4, notice(k / 40)), v).slid).toBeLessThan(.002); });
  it('get away less than half of the time in town, but not never', () => { for (const v of [9, 14]) { let hit = 0, n = 0; for (let k = 0; k < 40; k++) for (let j = 0; j < 10; j++) { n++; if (drive(who((k % 8 - 3.5) * .3, notice(j / 9.99), j < 3), v).hit) hit++; } expect(hit / n, `${v} m/s`).toBeGreaterThan(.5); expect(hit / n, `${v} m/s`).toBeLessThan(.85); } });
  it('leave someone off to the side alone', () => { const p = who(2.4, .7); expect(drive(p, 12).hit).toBe(false); expect(p.x).toBe(2.4); });
});
