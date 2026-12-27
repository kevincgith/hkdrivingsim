import { describe, expect, it } from 'vitest'; import { area, chevrons } from '../scripts/chevrons';
type L = [number, number][]; const V = (x: number): L => [[x, 0], [x + 1, 1], [x, 2]];
describe('chevrons', () => {
  it('fills closed outlines, also those in several pieces', () => {
    const one = chevrons([[[0, 0], [1, 1], [0, 2], [1.3, 2], [2.3, 1], [1.3, 0], [0, 0]]]); expect(one.fill.length).toBe(1); expect(one.rest.length).toBe(0); expect(area(one.fill[0])).toBeCloseTo(2.6);
    const two = chevrons([V(0), V(1.3), [[0, 0], [1.3, 0]], [[0, 2], [1.3, 2]]]); expect(two.fill.length).toBe(1); expect(two.rest.length).toBe(0); expect(area(two.fill[0])).toBeCloseTo(2.6);
  });
  it('fills between the front and back edge of each bar, not between bars', () => {
    const edge: L = [[-1, 0], [20, 0]], r = chevrons([0, 1.3, 3.3, 4.6, 6.6, 7.9].map(V).concat([edge])); expect(r.fill.length).toBe(3); expect(r.rest).toEqual([edge]); for (const f of r.fill) expect(area(f)).toBeCloseTo(2.6);
  });
  it('leaves single strokes and big areas alone', () => { expect(chevrons([0, 3, 6, 9, 12].map(V)).fill.length).toBe(0); expect(chevrons([[[0, 0], [30, 0], [30, 4], [0, 4], [0, 0]]]).fill.length).toBe(0); });
});
