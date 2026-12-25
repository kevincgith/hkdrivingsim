import fs from 'node:fs'; import { gunzipSync } from 'node:zlib'; import { describe, expect, it } from 'vitest';
import { JOINTS, bend, gait, pose, sole, stand, type Cast } from '../src/m3-car/figure'; import { Rag } from '../src/m3-car/rag';
const b = gunzipSync(fs.readFileSync('public/data/people.bin')), head = JSON.parse(b.subarray(4, 4 + b.readUInt32LE(0)).toString()) as { parents: number[]; cast: Cast[]; corners: number; indices: number }, all = head.cast;
describe('people', () => {
  it('the file is whole and every person has three levels of detail', () => { expect(all.length).toBeGreaterThan(5); expect(b.length).toBe(4 + b.readUInt32LE(0) + head.corners * 24 + head.indices * 2); for (const c of all) { expect(c.lod.length).toBe(3); expect(c.lod[0][1]).toBeGreaterThan(c.lod[1][1]); expect(c.lod[1][1]).toBeGreaterThan(c.lod[2][1]); expect(c.joints.length).toBe(JOINTS); } });
  it('walking keeps one foot near the ground all the way through a step', () => { const a = new Float32Array(JOINTS * 3), m = pose(); for (const c of all) for (let s = 0; s < 6.3; s += .2) { gait(a, s, 1, 0); bend(m, c, head.parents, a, 0, 0, 0, 0, 1.7, 1); expect(Math.abs(sole(m, c))).toBeLessThan(.14); } });
  it('someone hit at 14 m/s flies, lands on the road and comes to rest in one piece', () => {
    const c = all[0], a = new Float32Array(JOINTS * 3), m = pose(); stand(a, 1, false, true); bend(m, c, head.parents, a, 0, 0, 0, .7, 1.7, 1); const car = { x: 0, y: 0, z: 2.4, fx: 0, fz: -1, v: 14 }, r = new Rag(c, 1.7, 1, m, 0, 0, car); let far = 0;
    for (let i = 0; i < 900; i++) { car.z -= car.v / 60; car.v = Math.max(0, car.v - 7 / 60); r.update(1 / 60, () => 0, () => null, car); for (let k = 0; k < 45; k += 3) { expect(Number.isFinite(r.p[k])).toBe(true); expect(r.p[k + 1]).toBeGreaterThan(-.02); expect(r.p[k + 1]).toBeLessThan(6); far = Math.max(far, Math.hypot(r.p[k] - r.x, r.p[k + 1] - r.y, r.p[k + 2] - r.z)); } }
    expect(r.still).toBeGreaterThan(1); expect(far).toBeLessThan(1.5); expect(Math.hypot(r.x, r.z)).toBeGreaterThan(3); expect(r.wheel(r.x, r.z, 0, 0, -1)).toBeGreaterThan(0); for (const v of r.pose(pose())) expect(Number.isFinite(v)).toBe(true);
  });
});
