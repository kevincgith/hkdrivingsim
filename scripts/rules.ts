/** Shapes and line styles that the Transport Department stores inside the Traffic Aids Drawings database (metres, tip or centre at 0,0). */
import fs from 'node:fs'; import { ShapeUtils, Vector2 } from 'three';
const PT = .352778; // one map point at 1:1000, in metres
export interface Sym { size: number; p: number[]; i: number[] }
export interface Line { w: number; dash?: [number, number]; off: number }
export function readRules(zipDir: string) {
  const f = fs.readdirSync(zipDir).filter(f => f.endsWith('.gdbtable')).map(f => `${zipDir}/${f}`).find(f => fs.statSync(f).size > 1e6 && fs.readFileSync(f).includes('RepresentationRuleInfo')); if (!f) throw new Error('no drawing rules found');
  const t = fs.readFileSync(f).toString('utf8'), syms: Record<string, Sym> = {}, ids: Record<number, string> = {}, lines: Record<string, Line[]> = {}, seen = new Set<string>();
  for (const m of t.matchAll(/<RepresentationRuleInfo\b[\s\S]*?<\/RepresentationRuleInfo>/g)) {
    const x = m[0], name = /<RuleName>([^<]*)/.exec(x)![1], id = Number(/<RuleID>(\d+)/.exec(x)![1]); if (seen.has(name)) continue; seen.add(name); const val = (s: string, n: string) => new RegExp(`<Name>${n}</Name><Value[^>]*>([^<]*)`).exec(s)?.[1];
    if (/^RM1/.test(name)) { lines[name] = x.split('<BasicSymbol ').slice(1).filter(b => b.includes('BasicLineSymbol')).map(b => { const d = val(b, 'Pattern')?.split(' ').map(v => Number(v) * PT); return { w: Number(val(b, 'Width') ?? .283) * PT, dash: d?.length === 2 ? [d[0], d[1]] : undefined, off: Number(val(b, 'Offset') ?? 0) * PT }; }); continue; }
    if (!/^(1\d{3}|AUTOLA)/.test(name)) continue; ids[id] = name; const S: Sym = { size: Number(val(x, 'Size') ?? 1), p: [], i: [] };
    const tri = (rings: Vector2[][]) => { const o = S.p.length / 2; for (const r of rings) for (const p of r) S.p.push(p.x, p.y); for (const [a, b, c] of ShapeUtils.triangulateShape(rings[0], rings.slice(1))) S.i.push(o + a, o + b, o + c); };
    const stroke = (l: Vector2[], w: number) => { for (let k = 1; k < l.length; k++) { const a = l[k - 1], b = l[k], d = b.clone().sub(a), L = d.length(); if (L < .01) continue; d.multiplyScalar(w / 2 / L); const o = S.p.length / 2; S.p.push(a.x - d.y - d.x, a.y + d.x - d.y, a.x + d.y - d.x, a.y - d.x - d.y, b.x + d.y + d.x, b.y - d.x + d.y, b.x - d.y + d.x, b.y + d.x + d.y); S.i.push(o, o + 1, o + 2, o, o + 2, o + 3); } };
    const done = new Set<string>();
    for (const c of x.split('<MarkerComponent ').slice(1)) {
      const g = /<Geometry xsi:type='typens:(\w+)'>([\s\S]*?)<\/Geometry>/.exec(c); if (!g) continue; const rings = [...g[2].matchAll(/<(?:Ring|Path) xsi[\s\S]*?<\/(?:Ring|Path)>/g)].map(r => [...r[0].matchAll(/<X>([^<]*)<\/X><Y>([^<]*)<\/Y>/g)].map(q => new Vector2(Number(q[1]) * PT, Number(q[2]) * PT))).filter(r => r.length > 1); if (!rings.length) continue;
      const k = rings[0].slice(0, 3).map(p => `${p.x.toFixed(2)},${p.y.toFixed(2)}`).join(' ') + rings.length, solid = g[1] === 'PolygonN' && c.includes('SolidColorPattern'); if (done.has(k)) continue; if (solid) done.add(k);
      if (!solid) { for (const r of rings) stroke(r, .1); continue; }
      // Letters: rings inside another ring are the holes.
      const R = rings.map(r => { const q = r.filter((p, i) => !i || p.distanceTo(r[i - 1]) > .012); if (q[0].distanceTo(q[q.length - 1]) < .012) q.pop(); return q; }).filter(r => r.length > 2 && Math.abs(ShapeUtils.area(r)) > .0004); const inside = (p: Vector2, r: Vector2[]) => { let c = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) if (r[i].y > p.y !== r[j].y > p.y && p.x < (r[j].x - r[i].x) * (p.y - r[i].y) / (r[j].y - r[i].y) + r[i].x) c = !c; return c; };
      if (/^(10(1[7-9]|2\d|30)|11(1[6-9]|2[2-6]|4[78]|6[7-9]))$/.test(name)) { R.forEach((r, i) => { if (!R.some((q, j) => j !== i && inside(r[0], q))) tri([r]); }); continue; } // arrows are solid; the inner ring is only their outline
      const depth = R.map((r, i) => R.filter((q, j) => j !== i && inside(r[0], q)).length); R.forEach((r, i) => { if (depth[i] % 2) return; tri([r, ...R.filter((q, j) => depth[j] === depth[i] + 1 && inside(q[0], r))]); });
    }
    if (S.i.length) syms[name] = { size: S.size, p: S.p.map(v => Math.round(v * 1000) / 1000), i: S.i };
  }
  return { syms, ids, lines };
}
