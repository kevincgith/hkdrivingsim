import { describe, expect, it } from 'vitest'; import { readGround } from '../scripts/ground';
const kind = (x: number, z: number) => { const X = Math.floor(x / 500), Z = Math.floor(z / 500), b = readGround(`public/data/t/${X}_${Z}.bin`), N = b.readInt32LE(0); return b[8 + N * N * 2 + b.readInt32LE(4) * 2 + Math.round((z - Z * 500) / 5) * N + Math.round((x - X * 500) / 5)]; };
describe('harbour', () => {
  it('has water where the bypass works once stood', () => { for (const [x, z] of [[1700, -1050], [1760, -1060], [1960, -1050], [2000, -1080], [2030, -1120]]) expect([3, 7], `${x},${z}`).toContain(kind(x, z)); });
  it('keeps the yacht club, its pier and Victoria Park Road on land', () => { for (const [x, z] of [[1880, -1140], [1870, -1050], [2130, -960]]) expect([3, 7], `${x},${z}`).not.toContain(kind(x, z)); });
  it('does not plant breakwaters', () => { for (const [x, z] of [[2250, -1430], [2300, -1440]]) expect(kind(x, z), `${x},${z}`).not.toBe(1); for (const [x, z] of [[6680, -1380], [6960, -1260]]) expect(kind(x, z), `${x},${z}`).toBe(5); });
});
