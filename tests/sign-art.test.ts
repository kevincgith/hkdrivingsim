import { expect, test } from 'vitest'; import { pack, unpack, type Sheet } from '../src/m2-city/sign-art';
test('sign shapes come back as they were packed, to half a pixel', () => {
  const s: Sheet = { W: 300, H: 200, styles: [['#fff', '', 0, 1, 0], ['', '#123456', 2.5, 0, 1]], names: [{ at: [6, 150, 172, 83], en: "QUEEN'S ROAD", zh: '皇后大道' }], plates: [{ at: [6, 6, 200, 120], paths: [{ style: 0, lines: [{ shut: true, p: [0, 0, 200, 0, 200, 120, 0, 120] }, { shut: true, p: [10.2, 10.3, 50, 10, 50, 40] }] }, { style: 1, lines: [{ shut: false, p: [-3.5, 4, 180.5, 90, 20, 5] }] }], words: [[4, 40, 2.1, 2.2, 0, 'Wan Chai (N)']] }] };
  const r = unpack(pack(s)); expect(r.names).toEqual(s.names); expect(r.plates[0].words).toEqual(s.plates[0].words); expect(r.styles).toEqual(s.styles); expect([r.W, r.H, r.plates.length]).toEqual([300, 200, 1]); expect(r.plates[0].paths.map(p => [p.style, p.lines.map(l => l.shut)])).toEqual([[0, [true, true]], [1, [false]]]);
  s.plates[0].paths.forEach((p, i) => p.lines.forEach((l, j) => { const q = r.plates[0].paths[i].lines[j].p; expect(q.length).toBe(l.p.length); q.forEach((v, k) => expect(Math.abs(v - l.p[k])).toBeLessThanOrEqual(.25)); }));
});
