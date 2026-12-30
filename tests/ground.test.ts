import { describe, expect, it } from 'vitest'; import { groundHeight, shifts } from '../src/m2-city/ground';
/** A bank rising 1 m a metre to the right, on a 5 m grid of 6 by 6 points. */ const N = 6, bank = () => Int16Array.from({ length: N * N }, (_, k) => (k % N) * 5 * 20);
describe('the ground under a car is the ground that is drawn', () => {
  it('follows a plain slope exactly', () => { for (const [u, v] of [[1, 1], [7.5, 12], [24, 3]]) expect(groundHeight(bank(), new Int8Array(0), u, v)).toBeCloseTo(u); });
  it('follows the points beside a wall to where they were shifted', () => { const on = new Uint8Array(N * N), x = new Float32Array(N * N), z = new Float32Array(N * N); for (let j = 0; j < N; j++) { on[j * N + 2] = 1; x[j * N + 2] = .5; } const sh = shifts({ on, x, z }), h = (u: number) => groundHeight(bank(), sh, u, 12)!; expect(h(12.5)).toBeCloseTo(10); expect(h(8.75)).toBeCloseTo(7.5); expect(h(13.75)).toBeCloseTo(12.5); expect(h(20)).toBeCloseTo(20); });
  it('has no ground over a hole or the sea', () => { for (const v of [-32768, -60]) { const g = bank(); g[2 * N + 2] = v; expect(groundHeight(g, new Int8Array(0), 10.5, 10.5)).toBeNull(); } });
});
