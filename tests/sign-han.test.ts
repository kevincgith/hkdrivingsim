import { expect, test } from 'vitest'; import fs from 'node:fs'; import { flat, listed, meant, read, sure, type Ink } from '../scripts/sign-han'; import { trace, has } from '../src/m2-city/road-letters';
const real = fs.existsSync('data/raw/font/noto/glyphs.json') ? test : test.skip;
/** A line of characters set in the font, as a drawing would hold it. */
const line = (t: string): Ink[] => [...t].flatMap((c, i) => flat(c).map(l => { const p = [...l, l[0]].map(([x, y]) => [x / 500 + i * 2.2, y / 500] as [number, number]); return { l: p, b: [Math.min(...p.map(q => q[0])), Math.min(...p.map(q => q[1])), Math.max(...p.map(q => q[0])), Math.max(...p.map(q => q[1]))] as Ink['b'] }; }));
real('Chinese names are read, and anything not made of known names is refused', () => {
  for (const [t, en] of [['九龍', 'Kowloon'], ['元朗', 'Yuen Long'], ['沙田市中心', 'Sha Tin Central']]) { const r = read(line(t)); expect(r.length).toBe(1); expect(sure(r[0], [en])).toBe(t); }
  for (const t of ['朗龍沙', '馬洲']) expect(read(line(t)).map(h => sure(h, []))).toEqual([null]);
  expect(meant(['Sai Kung']).has('西貢')).toBe(true); expect(listed('大澳灣', ['Tai O'])).toBe(false); expect(listed('大浪灣', [])).toBe(true);
}, 60000);
real('the game holds the shape of every character the signs use', () => { expect(has('九龍（西）')).toBe(true); const x: number[] = []; trace('九龍', 10, 50, 2, 2, l => x.push(l[0]), 30); expect(Math.max(...x)).toBeGreaterThan(40); });
