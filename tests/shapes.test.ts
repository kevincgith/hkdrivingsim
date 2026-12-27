import { describe, expect, it } from 'vitest'; import 'jsts/org/locationtech/jts/monkey.js'; import GeometryFactory from 'jsts/org/locationtech/jts/geom/GeometryFactory.js'; import Coordinate from 'jsts/org/locationtech/jts/geom/Coordinate.js'; import BufferOp from 'jsts/org/locationtech/jts/operation/buffer/BufferOp.js'; import { cut, cutLines, join, near } from '../scripts/shapes';
const gf = new (GeometryFactory as any)(), co = (l: number[][]) => l.map(p => new (Coordinate as any)(p[0], p[1])), area = (l: number[][], ...holes: number[][][]) => gf.createPolygon(gf.createLinearRing(co([...l, l[0]])), holes.map(h => gf.createLinearRing(co([...h, h[0]])))), line = (l: number[][]) => gf.createLineString(co(l)), box = (x: number, z: number, w: number, d = w) => area([[x, z], [x + w, z], [x + w, z + d], [x, z + d]]);
describe('cutting shapes for the streets', () => {
  it('what is kept and what is cut away make up the whole, holes included', () => {
    const ring = area([[0, 0], [100, 0], [100, 100], [0, 100]], [[40, 40], [60, 40], [60, 60], [40, 60]]), b = box(50, 50, 100); expect(cut(ring, b, true).getArea()).toBeCloseTo(2400, 3); expect(cut(ring, b, false).getArea()).toBeCloseTo(7200, 3); expect(join([ring, b]).getArea()).toBeCloseTo(17200, 3);
  });
  it('outlines that all but coincide are cut cleanly, wherever they lie', () => {
    for (let i = 0; i < 300; i++) { const x = -40000 + i * 211.37, z = 9000 - i * 97.13, t = i * 1e-6, a = area([[x, z], [x + 30 + t, z + 7], [x + 28, z + 31 - t], [x - 3, z + 22]]), b = area([[x + t, z - t], [x + 30, z + 7 + t], [x + 14, z + 40]]), k = cut(a, b, true).getArea() + cut(a, b, false).getArea(); expect(Math.abs(k - a.getArea())).toBeLessThan(.2); }
  });
  it('shapes that lie apart are left as they are', () => { expect(cut(box(0, 0, 10), box(50, 50, 10), true).getArea()).toBe(0); expect(cut(box(0, 0, 10), box(50, 50, 10), false).getArea()).toBeCloseTo(100, 6); });
  it('a hole stays open when its edge touches the outline', () => {
    // Four bars around a square. Two meet in a single point, so the outline touches itself.
    const g = join([box(0, 0, 30, 10), box(0, 10, 10, 20), box(10, 20, 20, 10), area([[30, 10], [25, 15], [30, 20], [40, 20], [40, 10]])]); expect(g.isValid()).toBe(true); expect(g.getArea()).toBeCloseTo(300 + 200 + 200 + 125, 3); expect((BufferOp as any).bufferOp(g, .01, 2).getArea()).toBeLessThan(830);
  });
  it('lines are cut at the edge of an area and widened as a whole', () => {
    const l = gf.createMultiLineString([line([[-10, 5], [20, 5]]), line([[5, -10], [5, 20]])]); expect(cutLines(l, box(0, 0, 10), true).getLength()).toBeCloseTo(20, 2); expect(cutLines(l, box(0, 0, 10), false).getLength()).toBeCloseTo(40, 2);
    /* thousands of strokes across a ragged area: both parts together are the whole, and along the edge counts as inside */ const wild = area(Array.from({ length: 400 }, (_, i) => { const a = i / 400 * Math.PI * 2, r = 60 + 25 * Math.sin(i * 7.3); return [r * Math.cos(a), r * Math.sin(a)]; })), many = gf.createMultiLineString(Array.from({ length: 3000 }, (_, i) => line([[Math.sin(i) * 90, Math.cos(i * 1.7) * 90], [Math.sin(i * 2.1) * 90, Math.cos(i * .3) * 90]])));
    expect(cutLines(many, wild, true).getLength() + cutLines(many, wild, false).getLength()).toBeCloseTo(many.getLength(), 3); expect(cutLines(line([[0, 0], [10, 0]]), box(0, 0, 10), true).getLength()).toBeCloseTo(10, 6); expect(cutLines(line([[0, 0], [10, 0]]), box(0, 0, 10), false).getLength()).toBe(0);
    const one = (BufferOp as any).bufferOp(l, 4, 2).getArea(); expect(Math.abs(near(l, 4, (g, d) => (BufferOp as any).bufferOp(g, d, 2)).getArea() - one)).toBeLessThan(.5);
  });
});
