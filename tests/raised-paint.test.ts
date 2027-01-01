import fs from 'node:fs'; import { gunzipSync } from 'node:zlib'; import { expect, it } from 'vitest'; import { nodeRoads } from '../scripts/roads-node';
it('has no paint or railing at the height of a bridge where no bridge is near', () => {
  const map = nodeRoads(), bad: string[] = [], none = (x: number, z: number) => !map.near(x, z, 24).some(h => map.edges[h.e].st === 1 && map.out(h) < 6); let raised = 0;
  for (const f of fs.readdirSync('public/data/s')) { const q = f.match(/^(-?\d+)_(-?\d+)\.bin$/); if (!q) continue; const X = +q[1] * 500, Z = +q[2] * 500, D = JSON.parse(gunzipSync(fs.readFileSync(`public/data/s/${f}`)).toString());
    for (const [k, i] of [['lines', 5], ['fills', 2], ['rails', 2]] as const) for (const [n, l] of (D[k] ?? []).entries()) { if (l[1] !== 1) continue; raised++; let x = X, z = Z, off = true; for (let j = 0; j < l[i].length && off; j += 2) { x += l[i][j] / 100; z += l[i][j + 1] / 100; off = none(x, z); } if (off) bad.push(`${f} ${k} ${n}`); }
    for (const [n, s] of (D.syms ?? []).entries()) if (s[5] === 1 && none(X + s[1] / 100, Z + s[2] / 100)) bad.push(`${f} syms ${n}`); }
  expect(raised).toBeGreaterThan(5000); expect(bad).toEqual([]);
}, 120000);
