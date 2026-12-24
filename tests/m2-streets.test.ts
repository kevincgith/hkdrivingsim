import fs from 'node:fs'; import { describe, expect, it } from 'vitest'; import { map } from './data'; import { TILE } from '../src/config/areas';
describe('real streets', () => {
  it('every square with a road above ground has its streets', () => {
    const have = new Set<string>(JSON.parse(fs.readFileSync('public/data/s/index.json', 'utf8'))), want = new Set<string>(); for (const e of map.edges) if (e.st !== 2) for (let i = 0; i < e.pts.length; i += 3) want.add(`${Math.floor(e.pts[i] / TILE)}_${Math.floor(e.pts[i + 2] / TILE)}`);
    expect([...want].filter(k => !have.has(k))).toEqual([]);
  });
});
