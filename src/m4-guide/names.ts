/** Names and outlines of buildings for the full map, fetched only once the map is close enough to show them. */
import { get } from '../m2-city/store'; import { outlines, prints, type Print } from '../m2-city/prints'; import { TILE } from '../config/areas';
/** Kind (0 building, 1 shops, 2 park, 3 public place, 4 hotel), middle, size in metres, English, Chinese. Largest first. */
export type Name = [number, number, number, number, string, string];
const unzip = (r: Response) => new Response(r.body!.pipeThrough(new DecompressionStream('gzip')));
export class Buildings {
  names: Name[] = []; private asked = false; private squares = new Map<string, Print[] | null>(); private busy = 0;
  constructor(private base: string, private tiles: Set<string>) {}
  load(done: () => void) { if (this.asked) return void (this.names.length && done()); this.asked = true; get(this.base + 's/names.bin').then(async r => { if (!r.ok) throw 0; this.names = await unzip(r).json(); done(); }).catch(() => { this.asked = false; }); }
  /** Bilingual search: exact and leading matches first, then the larger place. */
  find(q: string, max = 10): Name[] { const s = q.trim().toLowerCase(); if (s.length < 2 && !/[\u3400-\u9fff]/.test(s)) return []; const hit: [number, Name][] = []; for (const n of this.names) { const en = n[4].toLowerCase(), k = en === s || n[5] === s ? 0 : en.startsWith(s) || n[5].startsWith(s) ? 1 : en.includes(' ' + s) ? 2 : en.includes(s) || n[5].includes(s) ? 3 : 9; if (k < 9) hit.push([k, n]); } return hit.sort((a, b) => a[0] - b[0] || b[1][3] - a[1][3]).slice(0, max).map(h => h[1]); }
  /** Outlines around a point; squares not read yet follow a few at a time, nearest first. */
  around(x: number, z: number, rx: number, rz: number, done: () => void) {
    const out: Print[][] = [], want: [number, string, number, number][] = []; for (let i = Math.floor((x - rx) / TILE); i <= Math.floor((x + rx) / TILE); i++) for (let j = Math.floor((z - rz) / TILE); j <= Math.floor((z + rz) / TILE); j++) { const k = `${i}_${j}`; if (!this.tiles.has(k)) continue; const s = this.squares.get(k); if (s) { out.push(s); this.squares.delete(k); this.squares.set(k, s); } else if (s === undefined) want.push([Math.hypot((i + .5) * TILE - x, (j + .5) * TILE - z), k, i, j]); }
    want.sort((a, b) => a[0] - b[0]); for (const [, k, i, j] of want) { if (this.busy >= 4) break; this.busy++; this.squares.set(k, null); get(`${this.base}t/${k}.bin`).then(async r => { if (!r.ok) throw 0; const b = await unzip(r).arrayBuffer(), [N, L] = new Int32Array(b, 0, 2), at = 8 + N * N * 2; this.squares.set(k, outlines(prints(new Int16Array(b.slice(at, at + L * 2)), i * TILE, j * TILE))); }).catch(() => this.squares.set(k, [])).finally(() => { this.busy--; done(); }); }
    for (const [k, s] of this.squares) { if (this.squares.size <= 160) break; if (s) this.squares.delete(k); } return out;
  }
}
