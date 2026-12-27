/** How far the ground stays level to either side of a road, in metres left and right. A street beside a ramp shares its tarmac but not its height: lanes end at that step as at a kerb. */
import { nodeRoads } from './roads-node'; import { Heights } from '../src/m1-data/height';
let ground: Heights | null = null; const STEP = .3, REACH = .4;
export function flat(p: { x: number; z: number; fx: number; fz: number }, far: number): [number, number] {
  const g = (ground ??= new Heights(nodeRoads(true), 0)), high = (o: number) => g.at(p.x - p.fz * o, p.z + p.fx * o), end = (d: number) => { let o = 0; while (Math.abs(o) < far && !(Math.abs(high(o + d * REACH) - high(o)) > STEP)) o += d * .2; return o; };
  return [end(-1), end(1)];
}
